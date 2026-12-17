// Mom's private Atomy dashboard: a small JSON API over a D1 database.
// The page files in public/ are served by Cloudflare's static assets.
// Every /api request must carry a valid Cloudflare Access login for an allowed email.

const MEMBER_FIELDS = ["name", "member_number", "parent_id", "leg", "joined_on", "grade", "center", "needs_check", "notes"];
const CONTACT_FIELDS = ["name", "grp", "phone", "email", "kakao_name", "preferred", "lang", "member_id", "notes"];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);

    const email = await authorize(request, env);
    if (!email) return json({ error: "Not signed in" }, 401);

    try {
      return await route(request, env, url, email);
    } catch (e) {
      console.error(e);
      return json({ error: "Something went wrong" }, 500);
    }
  },
};

async function route(request, env, url, email) {
  const db = env.DB;
  const method = request.method;
  const parts = url.pathname.split("/").filter(Boolean); // ["api", "members", "3"]
  const [, resource, idRaw] = parts;
  const id = idRaw ? Number(idRaw) : null;

  if (resource === "me") return json({ email });

  if (resource === "members" || resource === "contacts") {
    const table = resource;
    const fields = table === "members" ? MEMBER_FIELDS : CONTACT_FIELDS;
    if (method === "GET" && !id) {
      const { results } = await db.prepare(`SELECT * FROM ${table} ORDER BY id`).all();
      return json(results);
    }
    if (method === "POST" && !id) {
      const body = pick(await request.json(), fields);
      if (!body.name) return json({ error: "Name is required" }, 400);
      const cols = Object.keys(body);
      const row = await db
        .prepare(`INSERT INTO ${table} (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")}) RETURNING *`)
        .bind(...cols.map((c) => body[c]))
        .first();
      return json(row, 201);
    }
    if (method === "PUT" && id) {
      const body = pick(await request.json(), fields);
      const cols = Object.keys(body);
      if (!cols.length) return json({ error: "Nothing to update" }, 400);
      const row = await db
        .prepare(`UPDATE ${table} SET ${cols.map((c) => `${c} = ?`).join(",")} WHERE id = ? RETURNING *`)
        .bind(...cols.map((c) => body[c]), id)
        .first();
      return row ? json(row) : json({ error: "Not found" }, 404);
    }
    if (method === "DELETE" && id) {
      await db.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run();
      return json({ ok: true });
    }
  }

  if (resource === "contacts-bulk" && method === "POST") {
    // Import many contacts at once (from an iPhone vCard export).
    const list = (await request.json()).contacts || [];
    const stmts = list
      .map((c) => pick(c, CONTACT_FIELDS))
      .filter((c) => c.name)
      .map((c) => {
        const cols = Object.keys(c);
        return db
          .prepare(`INSERT INTO contacts (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`)
          .bind(...cols.map((k) => c[k]));
      });
    if (stmts.length) await db.batch(stmts);
    return json({ added: stmts.length });
  }

  if (resource === "settings") {
    if (method === "GET") {
      const { results } = await db.prepare("SELECT key, value FROM settings").all();
      return json(Object.fromEntries(results.map((r) => [r.key, r.value])));
    }
    if (method === "PUT") {
      const body = await request.json();
      const stmts = Object.entries(body).map(([k, v]) =>
        db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(k, String(v ?? "")),
      );
      if (stmts.length) await db.batch(stmts);
      return json({ ok: true });
    }
  }

  if (resource === "messages") {
    if (method === "GET" && !id) {
      const { results } = await db
        .prepare("SELECT m.*, (SELECT COUNT(*) FROM sends s WHERE s.message_id = m.id) AS sent_count FROM messages m ORDER BY m.id DESC LIMIT 50")
        .all();
      return json(results);
    }
    if (method === "POST" && !id) {
      const { body, audience } = await request.json();
      if (!body) return json({ error: "Message is empty" }, 400);
      const row = await db.prepare("INSERT INTO messages (body, audience) VALUES (?, ?) RETURNING *").bind(body, audience || "all").first();
      return json(row, 201);
    }
    if (method === "GET" && id && parts[3] === "sends") {
      const { results } = await db.prepare("SELECT contact_id, channel, sent_at FROM sends WHERE message_id = ?").bind(id).all();
      return json(results);
    }
    if (method === "POST" && id && parts[3] === "sends") {
      const { contact_id, channel } = await request.json();
      await db
        .prepare("INSERT INTO sends (message_id, contact_id, channel) VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET channel = excluded.channel, sent_at = datetime('now')")
        .bind(id, contact_id, channel || "")
        .run();
      return json({ ok: true });
    }
    if (method === "DELETE" && id) {
      await db.prepare("DELETE FROM messages WHERE id = ?").bind(id).run();
      return json({ ok: true });
    }
  }

  return json({ error: "Not found" }, 404);
}

function pick(obj, fields) {
  const out = {};
  for (const f of fields) {
    if (obj && f in obj) out[f] = obj[f] === "" ? null : obj[f];
  }
  return out;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

// ---- Cloudflare Access login check ----
// Access puts a signed token in the Cf-Access-Jwt-Assertion header. We verify its
// signature against the team's public keys, its audience, expiry and the email.
let certCache = { at: 0, keys: [] };

async function authorize(request, env) {
  if (env.DEV_BYPASS_EMAIL) return env.DEV_BYPASS_EMAIL; // local testing only, never set in production
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return null;
  try {
    const [h, p, s] = token.split(".");
    const header = JSON.parse(b64urlText(h));
    const payload = JSON.parse(b64urlText(p));
    const keys = await accessKeys(env.ACCESS_TEAM_DOMAIN);
    const jwk = keys.find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlBytes(s), new TextEncoder().encode(`${h}.${p}`));
    if (!valid) return null;
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!aud.includes(env.ACCESS_AUD)) return null;
    if (payload.exp * 1000 < Date.now()) return null;
    const allowed = (env.ALLOWED_EMAILS || "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
    const email = (payload.email || "").toLowerCase();
    if (allowed.length && !allowed.includes(email)) return null;
    return email;
  } catch {
    return null;
  }
}

async function accessKeys(team) {
  if (Date.now() - certCache.at < 3600_000 && certCache.keys.length) return certCache.keys;
  const r = await fetch(`https://${team}/cdn-cgi/access/certs`);
  const { keys } = await r.json();
  certCache = { at: Date.now(), keys };
  return keys;
}

function b64urlBytes(s) {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}
function b64urlText(s) {
  return new TextDecoder().decode(b64urlBytes(s));
}
