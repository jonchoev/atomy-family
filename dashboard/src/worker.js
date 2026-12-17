// Mom's private Atomy dashboard: a small JSON API over a D1 database.
// The page files in public/ are served by Cloudflare's static assets.
// Every /api request must carry a valid Cloudflare Access login for an allowed email.

const MEMBER_FIELDS = ["name", "member_number", "parent_id", "leg", "joined_on", "grade", "center", "needs_check", "notes"];
const CONTACT_FIELDS = ["name", "grp", "phone", "email", "kakao_name", "preferred", "lang", "member_id", "notes", "member_number", "source", "is_new"];
const NOTE_FIELDS = ["title", "body", "pinned"];
// Business-card fields from settings that the public /hi page may show.
const CARD_KEYS = ["card_first", "card_last", "card_phone", "card_email", "card_kakao", "card_org"];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // /hi is the public page people reach by scanning Mom's QR code: no login there.
    if (url.pathname.startsWith("/hi/api/")) {
      try { return await publicRoute(request, env, url); } catch (e) { console.error(e); return json({ error: "Something went wrong" }, 500); }
    }
    // The public page's logo is the dashboard's own logo file.
    if (url.pathname === "/hi/logo.webp") return env.ASSETS.fetch(new Request(new URL("/logo.webp", url), request));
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

  if (resource === "news" && method === "GET") return json(await atomyNews(url.searchParams.has("fresh"), db));
  if (resource === "seminars" && method === "GET") return atomySeminars(url, idRaw === "day");

  if (resource === "members" || resource === "contacts" || resource === "notes") {
    const table = resource;
    const fields = { members: MEMBER_FIELDS, contacts: CONTACT_FIELDS, notes: NOTE_FIELDS }[table];
    if (method === "GET" && !id) {
      const { results } = await db.prepare(`SELECT * FROM ${table} ORDER BY id`).all();
      return json(results);
    }
    if (method === "POST" && !id) {
      const body = pick(await request.json(), fields);
      if (table !== "notes" && !body.name) return json({ error: "Name is required" }, 400);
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
      const touch = table === "notes" ? ", updated_at = datetime('now')" : "";
      const row = await db
        .prepare(`UPDATE ${table} SET ${cols.map((c) => `${c} = ?`).join(",")}${touch} WHERE id = ? RETURNING *`)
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
      const { results } = await db.prepare("SELECT key, value FROM settings WHERE substr(key, 1, 6) != 'cache_'").all();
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

// ---- public page (/hi): her business card, and a form where people leave their details ----
async function publicRoute(request, env, url) {
  const db = env.DB;
  const what = url.pathname.slice("/hi/api/".length);
  if ((what === "card" || what === "card.vcf") && request.method === "GET") {
    const { results } = await db.prepare(`SELECT key, value FROM settings WHERE key IN (${CARD_KEYS.map(() => "?").join(",")})`).bind(...CARD_KEYS).all();
    const card = Object.fromEntries(results.map((r) => [r.key, r.value]));
    if (what === "card") return json(card);
    // A contact file: opening it on an iPhone or Android phone offers "Add to Contacts".
    const esc = (v) => String(v || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
    const full = [card.card_first, card.card_last].filter(Boolean).join(" ");
    const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${esc(card.card_last)};${esc(card.card_first)};;;`, `FN:${esc(full)}`];
    if (card.card_org) lines.push(`ORG:${esc(card.card_org)}`);
    if (card.card_phone) lines.push(`TEL;TYPE=CELL:${card.card_phone}`);
    if (card.card_email) lines.push(`EMAIL:${card.card_email}`);
    if (card.card_kakao) lines.push(`X-KAKAOTALK:${esc(card.card_kakao)}`, `NOTE:${esc("KakaoTalk ID: " + card.card_kakao)}`);
    lines.push("END:VCARD");
    return new Response(lines.join("\r\n") + "\r\n", { headers: { "content-type": "text/vcard; charset=utf-8", "content-disposition": `attachment; filename="contact.vcf"`, "cache-control": "no-store" } });
  }
  if (what === "hello" && request.method === "POST") {
    const b = await request.json().catch(() => ({}));
    if (b.website) return json({ ok: true }); // hidden field only bots fill in
    const clean = (v, n) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
    const first = clean(b.first, 60), last = clean(b.last, 60);
    const phone = clean(b.phone, 40), email = clean(b.email, 120), kakao = clean(b.kakao, 60), atomy = clean(b.atomy, 30);
    if (!first && !last) return json({ error: "name" }, 400);
    if (!phone && !email && !kakao) return json({ error: "contact" }, 400);
    // Korean names read family name first, without a space.
    const korean = /[가-힣]/.test(first + last);
    const name = korean ? `${last}${first}` : [first, last].filter(Boolean).join(" ");
    // Simple flood guard: at most 30 sign-ups in any 10 minutes.
    const recent = await db.prepare("SELECT COUNT(*) AS n FROM contacts WHERE source = 'qr' AND created_at > datetime('now', '-10 minutes')").first();
    if (recent.n >= 30) return json({ error: "busy" }, 429);
    const interest = ["products", "business", "both"].includes(b.interest) ? b.interest : "";
    const lang = ["ko", "en", "zh", "es", "ja"].includes(b.lang) ? b.lang : "ko";
    const notes = [interest && `관심: ${{ products: "제품", business: "사업", both: "제품+사업" }[interest]}`, clean(b.note, 500)].filter(Boolean).join("\n") || null;
    await db
      .prepare("INSERT INTO contacts (name, grp, phone, email, kakao_name, preferred, lang, notes, member_number, source, is_new) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'qr', 1)")
      .bind(name, interest === "business" || interest === "both" ? "partner" : "consumer", phone || null, email || null, kakao || null,
        kakao ? "kakao" : phone ? "imessage" : "email", lang, notes, atomy || null)
      .run();
    return json({ ok: true });
  }
  return json({ error: "Not found" }, 404);
}

// ---- Atomy news from Google News (English worldwide + Korean), cached for 30 minutes ----
// Google News sometimes refuses requests from one Cloudflare data center but not another (that is why it could
// work on a phone and fail on a computer). Failures are never cached, each feed is tried twice, and the last
// good result is kept in D1 so the news box is never empty just because Google said no this time.
// Each try gives up after 5 seconds, because from some data centers Google just never answers.
async function atomyNews(fresh, db) {
  const feeds = [
    ["en", "https://news.google.com/rss/search?q=Atomy&hl=en-US&gl=US&ceid=US:en"],
    ["ko", "https://news.google.com/rss/search?q=%EC%95%A0%ED%84%B0%EB%AF%B8&hl=ko&gl=KR&ceid=KR:ko"],
  ];
  const get = async (feed) => {
    for (let i = 0; i < 2; i++) {
      try {
        const r = await fetch(feed, { signal: AbortSignal.timeout(5000), cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": fresh || i ? 0 : 1800, "300-599": 0 } } });
        if (r.ok) { const items = parseRss(await r.text()).slice(0, 25); if (items.length) return items; }
      } catch {}
    }
    return null;
  };
  const got = await Promise.all(feeds.map(([, feed]) => get(feed)));
  let saved = {};
  try { const row = await db.prepare("SELECT value FROM settings WHERE key = 'cache_news'").first(); if (row) saved = JSON.parse(row.value); } catch {}
  const out = {}; let changed = false;
  feeds.forEach(([key], i) => {
    if (got[i]) { out[key] = got[i]; if (JSON.stringify(got[i]) !== JSON.stringify(saved[key])) changed = true; }
    else out[key] = saved[key] || [];
  });
  if (changed) {
    try { await db.prepare("INSERT INTO settings (key, value) VALUES ('cache_news', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(JSON.stringify(out)).run(); } catch {}
  }
  return out;
}
// ---- Atomy seminar schedule (the same public data global.atomy.com's seminar calendar uses), cached 3 hours ----
async function atomySeminars(url, day) {
  const q = url.searchParams, region = (q.get("region") || "US").toUpperCase();
  const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
  if (!/^[A-Z]{2}$/.test(region)) return json({ error: "region" }, 400);
  const body = day ? { startDate: q.get("date"), schType: region } : { startDate: q.get("start"), endDate: q.get("end"), schType: region };
  if (!isDate(body.startDate) || (!day && !isDate(body.endDate))) return json({ error: "date" }, 400);
  const api = "https://global.atomy.com/api/" + (day ? "FullCalendarView.es" : "FullCalendar.es");
  const key = new Request(api + "?" + new URLSearchParams(body));
  const cache = caches.default;
  let hit = await cache.match(key);
  if (!hit) {
    const r = await fetch(api, { method: "POST", body: new URLSearchParams(body), headers: { "content-type": "application/x-www-form-urlencoded; charset=UTF-8" } });
    if (!r.ok) return json({ error: "atomy " + r.status }, 502);
    let data; try { data = JSON.parse(await r.text()); } catch { return json({ error: "atomy format" }, 502); }
    const list = day
      ? data.map((x) => ({ id: x.seminarId, name: x.name, start: x.seminarStart, end: x.seminarEnd, place: x.locationDesc || x.engLocationDesc || "", jisa: x.systemJisa, ln: x.systemLang }))
      : data.map((x) => ({ id: x.seq, title: x.title, start: x.start, end: x.end }));
    hit = new Response(JSON.stringify(list), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "max-age=10800" } });
    await cache.put(key, hit.clone());
  }
  return new Response(hit.body, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

function parseRss(xml) {
  const tag = (s, t) => { const m = s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? decodeXml(m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "")).trim() : ""; };
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => {
    const source = tag(it, "source");
    let title = tag(it, "title");
    if (source && title.endsWith(" - " + source)) title = title.slice(0, -(source.length + 3));
    return { title, link: tag(it, "link"), date: tag(it, "pubDate"), source };
  }).filter((x) => x.title && /^https?:\/\//.test(x.link));
}
function decodeXml(s) {
  return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&amp;/g, "&");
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
