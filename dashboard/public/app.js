// Mom's Atomy dashboard. Korean first, with an English switch.
"use strict";

const TEXT = {
  ko: {
    tree: "가계도", contacts: "연락처", send: "메시지", other: "English",
    signupNow: "지금 신규 가입 번호", noSignup: "아직 설정되지 않았어요. 아래 가계도에서 사람을 골라 '가입 번호로 지정'을 눌러주세요.",
    addTop: "맨 위 사람 추가", addUnder: "아래에 추가", edit: "수정", del: "삭제", makeCurrent: "가입 번호로 지정", current: "현재 가입 번호",
    name: "이름", memberNo: "회원번호", leg: "위치", left: "왼쪽", right: "오른쪽", none: "없음", joined: "가입일", notes: "메모",
    save: "저장", cancel: "취소", confirmDel: "정말 삭제할까요?", emptyTree: "아직 가계도가 비어 있어요. 엄마부터 추가해보세요.",
    addContact: "연락처 추가", importContacts: "아이폰 연락처 가져오기", search: "이름 검색", all: "전체", partner: "사업 파트너", consumer: "소비자",
    phone: "전화번호", email: "이메일", kakaoName: "카카오톡 이름", preferred: "보내는 방법", kakao: "카카오톡", imessage: "문자(iMessage)", lang: "언어", group: "그룹",
    emptyContacts: "연락처가 없어요.", imported: "명을 가져왔어요", importHelp: "아이폰 연락처 앱에서 연락처를 선택 → 공유 → 파일(.vcf)로 저장한 뒤 여기서 선택하세요.",
    compose: "메시지 쓰기", to: "받는 사람", writeHere: "여기에 메시지를 쓰세요", start: "보내기 시작", history: "지난 메시지",
    sendKakao: "복사 후 카톡 열기", sendText: "문자 보내기", sendEmailAll: "이메일 한 번에 보내기 (숨은참조)", markDone: "보냄 표시",
    progress: "보냄", copied: "메시지를 복사했어요. 카톡에서 붙여넣기 하세요.", back: "뒤로", noPhone: "전화번호 없음", noEmail: "이메일 없음",
    signedInAs: "로그인:", error: "문제가 생겼어요. 잠시 후 다시 시도해주세요.", kakaoTip: "카톡: 버튼을 누르면 메시지가 복사돼요. 카톡에서 그 사람을 찾아 붙여넣기 → 전송.",
  },
  en: {
    tree: "Family tree", contacts: "Contacts", send: "Send message", other: "한국어",
    signupNow: "Current sign-up number", noSignup: "Not set yet. Pick a person in the tree below and tap “Use for sign-ups”.",
    addTop: "Add top person", addUnder: "Add below", edit: "Edit", del: "Delete", makeCurrent: "Use for sign-ups", current: "Sign-up number",
    name: "Name", memberNo: "Member number", leg: "Side", left: "Left", right: "Right", none: "None", joined: "Joined", notes: "Notes",
    save: "Save", cancel: "Cancel", confirmDel: "Delete this?", emptyTree: "The tree is empty. Start by adding Mom.",
    addContact: "Add contact", importContacts: "Import iPhone contacts", search: "Search names", all: "All", partner: "Business partners", consumer: "Consumers",
    phone: "Phone", email: "Email", kakaoName: "KakaoTalk name", preferred: "Send by", kakao: "KakaoTalk", imessage: "Text (iMessage)", lang: "Language", group: "Group",
    emptyContacts: "No contacts yet.", imported: "contacts imported", importHelp: "In the iPhone Contacts app, select contacts → Share → save as a file (.vcf), then choose it here.",
    compose: "Write a message", to: "To", writeHere: "Write your message here", start: "Start sending", history: "Past messages",
    sendKakao: "Copy & open KakaoTalk", sendText: "Send text", sendEmailAll: "Email everyone at once (BCC)", markDone: "Mark sent",
    progress: "sent", copied: "Message copied. Paste it in KakaoTalk.", back: "Back", noPhone: "No phone", noEmail: "No email",
    signedInAs: "Signed in:", error: "Something went wrong. Please try again.", kakaoTip: "KakaoTalk: the button copies the message. Find the person in KakaoTalk, paste, send.",
  },
};
let lang = localStorage.getItem("dash-lang") || "ko";
const T = (k) => TEXT[lang][k] ?? k;

const state = { tab: location.hash.slice(1) || localStorage.getItem("dash-tab") || "tree", members: [], contacts: [], settings: {}, filter: "all", q: "", activeMessage: null };

// ---------- helpers ----------
const $ = (s) => document.querySelector(s);
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
  return el;
}
async function api(path, opts = {}) {
  const r = await fetch("/api/" + path, {
    method: opts.method || "GET",
    headers: opts.body ? { "content-type": "application/json" } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    credentials: "same-origin",
  });
  if (r.status === 401) { location.reload(); throw new Error("signed out"); }
  if (!r.ok) { toast(T("error")); throw new Error(await r.text()); }
  return r.json();
}
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => (t.hidden = true), 2600);
}
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
function smsLink(phone, body) {
  const num = (phone || "").replace(/[^\d+]/g, "");
  return `sms:${num}${isIOS ? "&" : "?"}body=${encodeURIComponent(body)}`;
}

// A simple form in a dialog. fields: [{key, label, type, options}]
function formDialog(title, fields, values = {}) {
  return new Promise((resolve) => {
    const dlg = $("#dlg"), form = $("#dlgForm");
    form.innerHTML = "";
    form.append(h("h2", {}, title));
    for (const f of fields) {
      form.append(h("label", { for: "f_" + f.key }, f.label));
      let input;
      if (f.options) {
        input = h("select", { id: "f_" + f.key, name: f.key },
          f.options.map(([v, l]) => h("option", { value: v, selected: String(values[f.key] ?? "") === String(v) }, l)));
      } else if (f.type === "textarea") {
        input = h("textarea", { id: "f_" + f.key, name: f.key }); input.value = values[f.key] ?? "";
      } else {
        input = h("input", { id: "f_" + f.key, name: f.key, type: f.type || "text", value: values[f.key] ?? "" });
      }
      form.append(input);
    }
    form.append(h("div", { class: "row", style: "margin-top:16px" },
      h("span", { class: "spacer" }),
      h("button", { value: "cancel", type: "submit" }, T("cancel")),
      h("button", { value: "ok", type: "submit", class: "primary" }, T("save"))));
    dlg.onclose = () => {
      if (dlg.returnValue !== "ok") return resolve(null);
      const out = {};
      for (const f of fields) out[f.key] = form.elements[f.key].value.trim();
      resolve(out);
    };
    dlg.showModal();
  });
}

// ---------- data ----------
async function loadAll() {
  [state.members, state.contacts, state.settings] = await Promise.all([api("members"), api("contacts"), api("settings")]);
}

// ---------- family tree ----------
const memberFields = () => [
  { key: "name", label: T("name") },
  { key: "member_number", label: T("memberNo") },
  { key: "leg", label: T("leg"), options: [["", T("none")], ["left", T("left")], ["right", T("right")]] },
  { key: "joined_on", label: T("joined"), type: "date" },
  { key: "notes", label: T("notes"), type: "textarea" },
];

function renderTree() {
  const main = $("#main");
  const currentId = Number(state.settings.signup_member_id || 0);
  const current = state.members.find((m) => m.id === currentId);

  main.append(h("div", { class: "card hero" },
    h("div", { class: "muted" }, T("signupNow")),
    current
      ? [h("div", { class: "num" }, current.member_number || "—"), h("div", { class: "who" }, current.name),
         h("button", { class: "small", style: "margin-top:8px", onclick: () => { navigator.clipboard?.writeText(current.member_number || ""); toast("✓"); } }, "Copy")]
      : h("p", { class: "muted" }, T("noSignup"))));

  const byParent = new Map();
  for (const m of state.members) {
    const k = m.parent_id || 0;
    if (!byParent.has(k)) byParent.set(k, []);
    byParent.get(k).push(m);
  }
  const legOrder = { left: 0, null: 1, right: 2 };
  const kids = (id) => (byParent.get(id) || []).sort((a, b) => (legOrder[a.leg] ?? 1) - (legOrder[b.leg] ?? 1) || a.id - b.id);

  const nodeEl = (m) => h("li", {},
    h("div", { class: "node" + (m.id === currentId ? " current" : "") },
      h("span", { class: "name" }, m.name),
      m.member_number && h("span", { class: "muted" }, "#" + m.member_number),
      m.leg && h("span", { class: "badge gray" }, T(m.leg)),
      m.id === currentId && h("span", { class: "badge" }, T("current")),
      h("span", { class: "spacer" }),
      h("button", { class: "small", onclick: () => addMember(m.id) }, "+ " + T("addUnder")),
      m.id !== currentId && h("button", { class: "small", onclick: () => setCurrent(m.id) }, T("makeCurrent")),
      h("button", { class: "small ghost", onclick: () => editMember(m) }, T("edit"))),
    kids(m.id).length ? h("ul", {}, kids(m.id).map(nodeEl)) : null);

  const roots = state.members.filter((m) => !m.parent_id || !state.members.some((x) => x.id === m.parent_id));
  main.append(h("div", { class: "row", style: "margin-bottom:8px" }, h("h2", {}, T("tree")), h("span", { class: "spacer" }),
    h("button", { class: "small", onclick: () => addMember(null) }, "+ " + T("addTop"))));
  main.append(roots.length ? h("ul", { class: "tree" }, roots.map(nodeEl)) : h("p", { class: "muted" }, T("emptyTree")));
}

async function addMember(parentId) {
  const v = await formDialog(T("addUnder"), memberFields());
  if (!v || !v.name) return;
  const row = await api("members", { method: "POST", body: { ...v, parent_id: parentId } });
  state.members.push(row);
  // A newly added person usually becomes the next sign-up number; offer it.
  if (row.member_number && confirm(`${row.name}: ${T("makeCurrent")}?`)) await setCurrent(row.id);
  else render();
}
async function editMember(m) {
  const fields = memberFields();
  const v = await formDialogWithDelete(T("edit"), fields, m, async () => {
    await api("members/" + m.id, { method: "DELETE" });
    state.members = state.members.filter((x) => x.id !== m.id);
  });
  if (!v) return render();
  const row = await api("members/" + m.id, { method: "PUT", body: v });
  Object.assign(m, row); render();
}
async function setCurrent(id) {
  await api("settings", { method: "PUT", body: { signup_member_id: id } });
  state.settings.signup_member_id = String(id); render();
}
async function formDialogWithDelete(title, fields, values, onDelete) {
  const p = formDialog(title, fields, values);
  const form = $("#dlgForm");
  form.lastChild.prepend(h("button", { type: "button", class: "danger", onclick: async () => {
    if (!confirm(T("confirmDel"))) return;
    await onDelete(); $("#dlg").close("cancel");
  } }, T("del")));
  return p;
}

// ---------- contacts ----------
const contactFields = () => [
  { key: "name", label: T("name") },
  { key: "grp", label: T("group"), options: [["partner", T("partner")], ["consumer", T("consumer")]] },
  { key: "preferred", label: T("preferred"), options: [["kakao", T("kakao")], ["imessage", T("imessage")], ["email", T("email")]] },
  { key: "kakao_name", label: T("kakaoName") },
  { key: "phone", label: T("phone"), type: "tel" },
  { key: "email", label: T("email"), type: "email" },
  { key: "lang", label: T("lang"), options: [["ko", "한국어"], ["en", "English"], ["zh", "中文"], ["es", "Español"], ["ja", "日本語"]] },
  { key: "notes", label: T("notes"), type: "textarea" },
];
const groupLabel = (g) => (g === "partner" ? T("partner") : T("consumer"));

function filterBar(onChange) {
  return h("div", { class: "seg" }, ["all", "partner", "consumer"].map((g) =>
    h("button", { class: state.filter === g ? "on" : "", onclick: () => { state.filter = g; onChange(); } }, T(g))));
}
const inFilter = (c) => state.filter === "all" || c.grp === state.filter;

function renderContacts() {
  const main = $("#main");
  const fileInput = h("input", { type: "file", accept: ".vcf,text/vcard", style: "display:none", onchange: (e) => importVcf(e.target.files[0]) });
  main.append(h("div", { class: "row", style: "margin-bottom:12px" },
    h("h2", {}, T("contacts")), h("span", { class: "spacer" }),
    h("button", { class: "small", onclick: () => fileInput.click() }, T("importContacts")), fileInput,
    h("button", { class: "small primary", onclick: addContact }, "+ " + T("addContact"))));
  const search = h("input", { placeholder: T("search"), value: state.q, oninput: (e) => { state.q = e.target.value; drawList(); } });
  main.append(h("div", { class: "row", style: "margin-bottom:12px" }, filterBar(render), h("div", { style: "flex:1;min-width:160px" }, search)));
  const list = h("div", { class: "list" }); main.append(list);
  function drawList() {
    list.innerHTML = "";
    const q = state.q.toLowerCase();
    const items = state.contacts.filter(inFilter).filter((c) => !q || (c.name + " " + (c.kakao_name || "")).toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name, "ko"));
    if (!items.length) list.append(h("p", { class: "muted" }, T("emptyContacts")));
    for (const c of items) list.append(h("div", { class: "item" },
      h("div", { class: "main" }, h("div", { style: "font-weight:600" }, c.name),
        h("div", { class: "muted" }, [groupLabel(c.grp), T(c.preferred), c.phone, c.email].filter(Boolean).join(" · "))),
      h("button", { class: "small ghost", onclick: () => editContact(c) }, T("edit"))));
  }
  drawList();
}
async function addContact() {
  const v = await formDialog(T("addContact"), contactFields(), { grp: state.filter === "partner" ? "partner" : "consumer", preferred: "kakao", lang: "ko" });
  if (!v || !v.name) return;
  state.contacts.push(await api("contacts", { method: "POST", body: v })); render();
}
async function editContact(c) {
  const v = await formDialogWithDelete(T("edit"), contactFields(), c, async () => {
    await api("contacts/" + c.id, { method: "DELETE" });
    state.contacts = state.contacts.filter((x) => x.id !== c.id);
  });
  if (!v) return render();
  Object.assign(c, await api("contacts/" + c.id, { method: "PUT", body: v })); render();
}

// Minimal vCard parser: name, first phone, first email.
function parseVcf(text) {
  const unfolded = text.replace(/\r?\n[ \t]/g, "");
  const cards = unfolded.split(/BEGIN:VCARD/i).slice(1);
  return cards.map((card) => {
    const get = (re) => { const m = card.match(re); return m ? m[1].trim() : ""; };
    let name = get(/^FN[^:\n]*:(.+)$/im);
    if (!name) { const n = get(/^N[^:\n]*:(.+)$/im).split(";"); name = [n[1], n[0]].filter(Boolean).join(" "); }
    const phone = get(/^(?:item\d+\.)?TEL[^:\n]*:(.+)$/im);
    const email = get(/^(?:item\d+\.)?EMAIL[^:\n]*:(.+)$/im);
    return { name, phone, email, grp: "consumer", preferred: phone ? "kakao" : "email", lang: /[가-힣]/.test(name) ? "ko" : "en" };
  }).filter((c) => c.name);
}
async function importVcf(file) {
  if (!file) return;
  const found = parseVcf(await file.text());
  const known = new Set(state.contacts.map((c) => (c.phone || "").replace(/\D/g, "") || c.name));
  const fresh = found.filter((c) => !known.has((c.phone || "").replace(/\D/g, "") || c.name));
  if (fresh.length) await api("contacts-bulk", { method: "POST", body: { contacts: fresh } });
  state.contacts = await api("contacts");
  toast(`${fresh.length} ${T("imported")}`); render();
}

// ---------- sending ----------
function renderSend() {
  const main = $("#main");
  if (state.activeMessage) return renderSending(main);
  const body = h("textarea", { placeholder: T("writeHere") });
  body.value = localStorage.getItem("dash-draft") || "";
  body.oninput = () => localStorage.setItem("dash-draft", body.value);
  main.append(h("h2", {}, T("compose")),
    h("div", { class: "card" },
      h("label", {}, T("to")), filterBar(render),
      h("label", {}, T("compose")), body,
      h("div", { class: "row", style: "margin-top:12px" }, h("span", { class: "spacer" }),
        h("button", { class: "primary", onclick: async () => {
          if (!body.value.trim()) return body.focus();
          const msg = await api("messages", { method: "POST", body: { body: body.value.trim(), audience: state.filter } });
          localStorage.removeItem("dash-draft");
          state.activeMessage = { ...msg, sent: new Set() }; render();
        } }, T("start")))));
  const hist = h("div", { class: "list" }); main.append(h("h2", { style: "margin-top:24px" }, T("history")), hist);
  api("messages").then((rows) => rows.forEach((m) => hist.append(h("div", { class: "item" },
    h("div", { class: "main" }, h("div", {}, m.body.length > 80 ? m.body.slice(0, 80) + "…" : m.body),
      h("div", { class: "muted" }, `${m.created_at.slice(0, 10)} · ${T(m.audience)} · ${m.sent_count} ${T("progress")}`)),
    h("button", { class: "small", onclick: async () => {
      const sends = await api(`messages/${m.id}/sends`);
      state.filter = m.audience; state.activeMessage = { ...m, sent: new Set(sends.map((s) => s.contact_id)) }; render();
    } }, T("send"))))));
}

function renderSending(main) {
  const m = state.activeMessage;
  const people = state.contacts.filter((c) => m.audience === "all" || c.grp === m.audience).sort((a, b) => a.name.localeCompare(b.name, "ko"));
  const mark = async (c, channel) => {
    m.sent.add(c.id); await api(`messages/${m.id}/sends`, { method: "POST", body: { contact_id: c.id, channel } });
    render();
  };
  const emails = people.filter((c) => c.preferred === "email" && c.email && !m.sent.has(c.id));
  main.append(h("div", { class: "row", style: "margin-bottom:10px" },
    h("button", { class: "small", onclick: () => { state.activeMessage = null; render(); } }, "← " + T("back")),
    h("span", { class: "spacer" }), h("span", { class: "muted" }, `${m.sent.size} / ${people.length} ${T("progress")}`)));
  main.append(h("div", { class: "card", style: "white-space:pre-wrap" }, m.body));
  main.append(h("p", { class: "muted" }, T("kakaoTip")));
  if (emails.length) main.append(h("a", {
    class: "btn primary", style: "display:block;text-align:center;margin-bottom:12px",
    href: `mailto:?bcc=${encodeURIComponent(emails.map((c) => c.email).join(","))}&body=${encodeURIComponent(m.body)}`,
    onclick: () => setTimeout(() => emails.forEach((c) => mark(c, "email")), 500),
  }, `${T("sendEmailAll")} (${emails.length})`));

  const list = h("div", { class: "list" }); main.append(list);
  // Unsent first, so the next person is always at the top.
  people.sort((a, b) => m.sent.has(a.id) - m.sent.has(b.id));
  for (const c of people) {
    const done = m.sent.has(c.id);
    const actions = [];
    if (c.preferred === "kakao") actions.push(h("button", { class: done ? "small" : "small primary", onclick: async () => {
      try { await navigator.clipboard.writeText(m.body); toast(T("copied")); } catch { toast(T("error")); }
      if (isIOS) location.href = "kakaotalk://";
      mark(c, "kakao");
    } }, T("sendKakao")));
    if (c.preferred === "imessage" || (c.preferred === "kakao" && c.phone)) actions.push(c.phone
      ? h("a", { class: "btn small" + (c.preferred === "imessage" && !done ? " primary" : ""), href: smsLink(c.phone, m.body), onclick: () => setTimeout(() => mark(c, "imessage"), 500) }, T("sendText"))
      : h("span", { class: "muted" }, T("noPhone")));
    if (c.preferred === "email") actions.push(c.email
      ? h("a", { class: "btn small", href: `mailto:${encodeURIComponent(c.email)}?body=${encodeURIComponent(m.body)}`, onclick: () => setTimeout(() => mark(c, "email"), 500) }, T("email"))
      : h("span", { class: "muted" }, T("noEmail")));
    if (!done) actions.push(h("button", { class: "small ghost", onclick: () => mark(c, "manual") }, T("markDone")));
    list.append(h("div", { class: "item" + (done ? " done" : "") },
      h("div", { class: "main" }, h("div", { style: "font-weight:600" }, (done ? "✓ " : "") + c.name),
        h("div", { class: "muted" }, [c.kakao_name && `카톡: ${c.kakao_name}`, groupLabel(c.grp)].filter(Boolean).join(" · "))),
      actions));
  }
}

// ---------- shell ----------
function render() {
  document.documentElement.lang = lang;
  $("#langBtn").textContent = T("other");
  document.querySelectorAll("#tabs button").forEach((b) => {
    b.textContent = T(b.dataset.tab); b.classList.toggle("active", b.dataset.tab === state.tab);
  });
  const main = $("#main"); main.innerHTML = "";
  ({ tree: renderTree, contacts: renderContacts, send: renderSend })[state.tab]();
}
document.querySelectorAll("#tabs button").forEach((b) => b.addEventListener("click", () => {
  state.tab = b.dataset.tab; localStorage.setItem("dash-tab", state.tab); render();
}));
$("#langBtn").addEventListener("click", () => { lang = lang === "ko" ? "en" : "ko"; localStorage.setItem("dash-lang", lang); render(); });

loadAll().then(render).catch((e) => { console.error(e); $("#main").textContent = T("error"); });
