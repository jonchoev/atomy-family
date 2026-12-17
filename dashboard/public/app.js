// Mom's Atomy dashboard. Korean first, with an English switch.
"use strict";

const TEXT = {
  ko: {
    tree: "가계도", contacts: "연락처", send: "메시지", other: "English", brandSub: "패밀리 대시보드",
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
    topPerson: "맨 위", leftEndShort: "왼쪽 끝", rightEndShort: "오른쪽 끝", openSpot: "빈 자리", goUp: "위로", levels: "단계", fit: "맞춤", viewFromHere: "여기서부터 보기", more: "자세히 / 수정", leftTeam: "왼쪽 팀", rightTeam: "오른쪽 팀", checkShort: "확인 필요", moreBelow: "아래 더 있음 (누르면 이동)", viewDiagram: "그림", wholeTree: "전체", copyNo: "번호 복사", zoomOutAll: "전체 트리 보기", sideL: "왼", sideR: "오", viewList: "목록", signedInAs: "로그인:", branch: "갈래", copy: "복사", showInTree: "가계도에서 보기", leftEnd: "왼쪽 가장 긴 줄의 맨 끝", rightEnd: "오른쪽 가장 긴 줄의 맨 끝", searchTree: "이름이나 회원번호로 찾기", people: "명", needsCheck: "PDF에서 위치가 겹쳐 보여 확인이 필요해요", under: "위:", below: "아래", grade: "등급", advanced: "새 사람이 가입 번호가 됐어요", error: "문제가 생겼어요. 잠시 후 다시 시도해주세요.", signedOut: "로그인이 필요해요. 아래 버튼을 누르고 이메일로 받은 코드를 입력해주세요.", signIn: "로그인", kakaoTip: "카톡: 버튼을 누르면 메시지가 복사돼요. 카톡에서 그 사람을 찾아 붙여넣기 → 전송.",
  },
  en: {
    tree: "Family tree", contacts: "Contacts", send: "Send message", other: "한국어", brandSub: "Family dashboard",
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
    topPerson: "Top", leftEndShort: "Left end", rightEndShort: "Right end", openSpot: "Open spot", goUp: "Up", levels: "Levels", fit: "Fit", viewFromHere: "View from here", more: "Details / edit", leftTeam: "Left team", rightTeam: "Right team", checkShort: "Needs a check", moreBelow: "More below (tap to go)", viewDiagram: "Diagram", wholeTree: "All", copyNo: "Copy number", zoomOutAll: "Zoom out to whole tree", sideL: "L", sideR: "R", viewList: "List", signedInAs: "Signed in:", branch: "branch", copy: "Copy", showInTree: "Show in tree", leftEnd: "Bottom of the longest left line", rightEnd: "Bottom of the longest right line", searchTree: "Find by name or member number", people: " people", needsCheck: "Position overlapped in the PDF; please double-check", under: "Under", below: "Below:", grade: "Grade", advanced: "The new person is now the sign-up number", error: "Something went wrong. Please try again.", signedOut: "Please sign in. Tap the button, then enter the code we email you.", signIn: "Sign in", kakaoTip: "KakaoTalk: the button copies the message. Find the person in KakaoTalk, paste, send.",
  },
};
let lang = localStorage.getItem("dash-lang") || "ko";
const T = (k) => TEXT[lang][k] ?? k;

const state = { treeView: localStorage.getItem("dash-tree-view") || "diagram", tab: location.hash.slice(1) || localStorage.getItem("dash-tab") || "tree", members: [], contacts: [], settings: {}, filter: "all", q: "", activeMessage: null };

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
  if (r.status === 401) { signedOut(); throw new Error("signed out"); }
  if (!r.ok) { toast(T("error")); throw new Error(await r.text()); }
  return r.json();
}
function signedOut() {
  const main = $("#main"); main.innerHTML = "";
  const box = document.createElement("div"); box.className = "card";
  const p = document.createElement("p"); p.textContent = T("signedOut");
  const b = document.createElement("button"); b.textContent = T("signIn");
  b.addEventListener("click", () => location.reload());
  box.append(p, b); main.append(box);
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
  let me;
  [state.members, state.contacts, state.settings, me] = await Promise.all([api("members"), api("contacts"), api("settings"), api("me")]);
  state.me = me.email;
}

// ---------- family tree ----------
const memberFields = () => [
  { key: "name", label: T("name") },
  { key: "member_number", label: T("memberNo") },
  { key: "leg", label: T("leg"), options: [["", T("none")], ["left", T("left")], ["right", T("right")]] },
  { key: "joined_on", label: T("joined"), type: "date" },
  { key: "grade", label: T("grade") },
  { key: "notes", label: T("notes"), type: "textarea" },
];

function treeIndex() {
  const byId = new Map(state.members.map((m) => [m.id, m]));
  const byParent = new Map();
  for (const m of state.members) {
    const k = m.parent_id && byId.has(m.parent_id) ? m.parent_id : 0;
    if (!byParent.has(k)) byParent.set(k, []);
    byParent.get(k).push(m);
  }
  const legOrder = { left: 0, right: 2 };
  const kids = (id) => (byParent.get(id) || []).sort((a, b) => (legOrder[a.leg] ?? 1) - (legOrder[b.leg] ?? 1) || a.id - b.id);
  const sizeMemo = new Map();
  const size = (id) => {
    if (sizeMemo.has(id)) return sizeMemo.get(id);
    // iterative to cope with very deep lines
    let n = 0; const stack = [id];
    while (stack.length) { const x = stack.pop(); n++; for (const k of byParent.get(x) || []) stack.push(k.id); }
    sizeMemo.set(id, n); return n;
  };
  const roots = byParent.get(0) || [];
  // Height of each person's sub-tree (iterative; lines can be 150+ people long).
  const depthMemo = new Map();
  const depth = (id) => {
    if (depthMemo.has(id)) return depthMemo.get(id);
    const order = []; const stack = [id];
    while (stack.length) { const x = stack.pop(); order.push(x); for (const k of byParent.get(x) || []) stack.push(k.id); }
    for (let i = order.length - 1; i >= 0; i--) {
      const x = order[i];
      depthMemo.set(x, 1 + Math.max(0, ...(byParent.get(x) || []).map((k) => depthMemo.get(k.id) || 0)));
    }
    return depthMemo.get(id);
  };
  // The child that carries the longest line down.
  const mainChild = (id) => kids(id).reduce((best, k) => (!best || depth(k.id) > depth(best.id) ? k : best), null);
  // Bottom of the longest line on one side of the top person: where new people usually go.
  const lineEnd = (side) => {
    const top = roots[0]; if (!top) return null;
    let cur = kids(top.id).find((k) => k.leg === side); if (!cur) return null;
    for (let next; (next = mainChild(cur.id)); ) cur = next;
    return cur;
  };
  const ancestors = (id) => { const out = []; let m = byId.get(id); while (m && m.parent_id && byId.has(m.parent_id)) { m = byId.get(m.parent_id); out.push(m.id); } return out; };
  return { byId, kids, size, roots, lineEnd, ancestors, mainChild };
}

function renderTree() {
  const main = $("#main");
  const ix = treeIndex();
  const currentId = Number(state.settings.signup_member_id || 0);
  const current = ix.byId.get(currentId);
  if (!state.treeOpen) state.treeOpen = new Set();

  main.append(h("div", { class: "card hero" },
    h("div", { class: "muted" }, T("signupNow")),
    current
      ? [h("div", { class: "num" }, current.member_number || "—"), h("div", { class: "who" }, current.name),
         h("div", { class: "row", style: "justify-content:center;margin-top:8px" },
           h("button", { class: "small", onclick: () => { navigator.clipboard?.writeText(current.member_number || ""); toast("✓"); } }, T("copy")),
           h("button", { class: "small", onclick: () => showInTree(current.id) }, T("showInTree")))]
      : h("p", { class: "muted" }, T("noSignup"))));

  // The ends of the far-left and far-right lines, where new people usually go.
  const ends = [["left", T("leftEnd")], ["right", T("rightEnd")]].map(([side, label]) => [label, ix.lineEnd(side)]).filter(([, m]) => m);
  if (ends.length) main.append(h("div", { class: "card" }, ends.map(([label, m]) => h("div", { class: "row", style: "padding:4px 0" },
    h("div", { style: "flex:1" }, h("div", { class: "muted" }, label), h("b", {}, m.name), " ", h("span", { class: "muted" }, "#" + (m.member_number || "—"))),
    m.id === currentId ? h("span", { class: "badge" }, T("current")) : h("button", { class: "small", onclick: () => setCurrent(m.id) }, T("makeCurrent"))))));

  const view = state.treeView || "diagram";
  main.append(h("div", { class: "row", style: "margin:18px 0 8px" }, h("h2", { style: "margin:0" }, T("tree")), h("span", { class: "muted" }, `${state.members.length}${T("people")}`),
    h("span", { class: "spacer" }),
    ix.roots.length > 0 && h("div", { class: "seg" }, ["diagram", "list"].map((v) => h("button", { class: v === view ? "on" : "", onclick: () => { state.treeView = v; localStorage.setItem("dash-tree-view", v); render(); } }, T(v === "diagram" ? "viewDiagram" : "viewList")))),
    !ix.roots.length && h("button", { class: "small", onclick: () => addMember(null) }, "+ " + T("addTop"))));
  if (!ix.roots.length) { main.append(h("p", { class: "muted" }, T("emptyTree"))); return; }
  if (view === "diagram") { main.classList.add("wide"); renderDiagram(main, ix, currentId); return; }

  // Search
  const results = h("div", { class: "list", style: "margin-top:8px" });
  const search = h("input", { placeholder: T("searchTree"), value: state.treeQuery || "", oninput: (e) => { state.treeQuery = e.target.value; drawResults(); } });
  function drawResults() {
    results.innerHTML = "";
    const q = (state.treeQuery || "").trim().toLowerCase(); if (!q) return;
    state.members.filter((m) => (m.name + " " + (m.member_number || "")).toLowerCase().includes(q)).slice(0, 15).forEach((m) =>
      results.append(h("div", { class: "item" }, h("div", { class: "main" }, h("b", {}, m.name), " ", h("span", { class: "muted" }, "#" + (m.member_number || ""))),
        h("button", { class: "small", onclick: () => showInTree(m.id) }, T("showInTree")))));
  }
  main.append(search, results); drawResults();


  const nodeEl = (m, label) => h("button", { class: "tnode" + (m.id === currentId ? " current" : "") + (m.id === state.treeFocus ? " focus" : ""), id: "m" + m.id, onclick: () => memberActions(m) },
    label && h("span", { class: "badge gray" }, label),
    h("span", { class: "name" }, m.name), h("span", { class: "muted" }, " #" + (m.member_number || "—")),
    m.needs_check ? h("span", { class: "badge warn", title: T("needsCheck") }, "?") : null,
    m.id === currentId && h("span", { class: "badge" }, T("current")));

  // Draw a line of people top to bottom. At a split, the side branches are tucked in (tap to open)
  // and the longest line carries on at the same indent, so 150-person lines stay readable on a phone.
  function chain(start, container, label) {
    let m = start, lab = label;
    for (;;) {
      container.append(nodeEl(m, lab)); lab = null;
      const ks = ix.kids(m.id);
      if (!ks.length) return;
      const main = ks.length === 1 ? ks[0] : ix.mainChild(m.id);
      const others = ks.filter((k) => k !== main);
      if (others.length) {
        const open = state.treeOpen.has(m.id), id = m.id;
        container.append(h("button", { class: "split", onclick: () => { open ? state.treeOpen.delete(id) : state.treeOpen.add(id); render(); } },
          (open ? "▾ " : "▸ ") + others.map((k) => `${T(k.leg || "none")} ${T("branch")} ${ix.size(k.id)}${T("people")}`).join(" · ")));
        if (open) for (const k of others) { const sub = h("div", { class: "branch" }); container.append(sub); chain(k, sub, T(k.leg || "none")); }
        lab = T(main.leg || "none");
      }
      m = main;
    }
  }
  const wrap = h("div", { class: "treewrap" });
  ix.roots.forEach((r) => chain(r, wrap, null));
  main.append(wrap);
  if (state.treeFocus) setTimeout(() => document.getElementById("m" + state.treeFocus)?.scrollIntoView({ block: "center", behavior: "smooth" }), 50);
}

// ---------- tree diagram ----------
// Shows one part of the tree at a time as a real diagram: a starting person and a few levels below.
// Tap a person to see their details; tap "+N" at the bottom to keep going down that line.
const DG = { W: 112, H: 34, GX: 10, GY: 30, GHOST_W: 56 };
const SVGNS = "http://www.w3.org/2000/svg";
function s(tag, attrs = {}, ...kids) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) el.setAttribute(k, v);
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return el;
}
function teamOf(ix) {
  // Which side of the top person each member belongs to, so the two teams get their own colour.
  const team = new Map(); const top = ix.roots[0]; if (!top) return team;
  for (const k of ix.kids(top.id)) {
    const stack = [k.id];
    while (stack.length) { const x = stack.pop(); team.set(x, k.leg || "left"); for (const c of ix.kids(x)) stack.push(c.id); }
  }
  return team;
}
// Shorten each box's name until it fits inside the box (names are measured, since letter widths vary).
function fitNames(root) {
  for (const t of root.querySelectorAll("text.dn")) {
    const node = t.firstChild; if (!node || node.nodeType !== 3) continue;
    let full = node.data.replace(/…$/, "");
    while (t.getBBox().width > DG.W - 10 && full.length > 2) { full = full.slice(0, -1).trimEnd(); node.data = full + "…"; }
  }
}
function clip(str, n) { str = String(str || ""); return str.length > n ? str.slice(0, n - 1) + "…" : str; }

function diagramJump(id, ix) {
  // Start the view a couple of levels above the person so you can see who they are under.
  const anc = ix.ancestors(id);
  // With the whole tree showing, keep the whole tree and just move to the person.
  if (state.dLevels !== "all") state.dRoot = anc[Math.min(1, anc.length - 1)] ?? id;
  else state.dZoom = 0.9; // on the whole tree, zoom in on the person
  state.dSel = id; state.dScrollTo = id; state.treeQuery = "";
}

// ---- hover card: full details and quick actions for one person
function contactFor(m) {
  const byMember = state.contacts.find((c) => c.member_id === m.id);
  if (byMember) return byMember;
  const n = m.name.trim().toLowerCase();
  return state.contacts.find((c) => (c.name || "").trim().toLowerCase() === n) || null;
}
function personActions(m, ix, currentId, compact) {
  const c = contactFor(m);
  const btns = [
    h("button", { class: "small", onclick: () => { navigator.clipboard?.writeText(m.member_number || ""); toast("✓ " + (m.member_number || "")); } }, T("copyNo")),
  ];
  if (c && c.phone) btns.push(h("a", { class: "btn small primary", href: smsLink(c.phone, "") }, T("sendText")));
  if (c && c.email) btns.push(h("a", { class: "btn small", href: "mailto:" + c.email }, T("email")));
  if (c && c.kakao_name) btns.push(h("span", { class: "muted" }, `${T("kakao")}: ${c.kakao_name}`));
  if (!c) btns.push(h("button", { class: "small", onclick: () => addContactFor(m) }, "+ " + T("addContact")));
  if (m.id !== currentId) btns.push(h("button", { class: "small", onclick: () => { hideCard(); setCurrent(m.id); } }, T("makeCurrent")));
  if (compact) btns.push(h("button", { class: "small", onclick: () => { hideCard(); memberActions(m); } }, T("more")));
  return btns;
}
async function addContactFor(m) {
  hideCard();
  const v = await formDialog(T("addContact"), contactFields(), { name: m.name, grp: "partner", preferred: "kakao", lang: /[가-힣]/.test(m.name) ? "ko" : "en" });
  if (!v || !v.name) return;
  const row = await api("contacts", { method: "POST", body: { ...v, member_id: m.id } });
  state.contacts.push(row); toast("✓"); render();
}
let cardTimer = null;
function hideCard() { clearTimeout(cardTimer); const c = document.getElementById("hovercard"); if (c) c.hidden = true; }
function hideCardSoon() { clearTimeout(cardTimer); cardTimer = setTimeout(hideCard, 250); }
function showCard(m, anchor, ix, currentId) {
  if (matchMedia("(hover: none)").matches) return; // phones use the details panel instead
  clearTimeout(cardTimer);
  let card = document.getElementById("hovercard");
  if (!card) {
    card = h("div", { id: "hovercard", class: "hovercard", onmouseenter: () => clearTimeout(cardTimer), onmouseleave: hideCardSoon });
    document.body.append(card);
  }
  const parent = ix.byId.get(m.parent_id), currentIdN = currentId;
  card.innerHTML = "";
  card.append(...[
    h("div", { class: "hc-name" }, m.name),
    h("div", { class: "hc-no" }, "#" + (m.member_number || "—"), m.id === currentIdN ? h("span", { class: "badge", style: "margin-left:6px" }, T("current")) : null),
    h("div", { class: "muted" }, [m.grade, m.joined_on && `${T("joined")} ${m.joined_on}`].filter(Boolean).join(" · ")),
    h("div", { class: "muted" }, [parent && `${T("under")} ${parent.name} (${T(m.leg || "none")})`, `${T("below")} ${ix.size(m.id) - 1}${T("people")}`].filter(Boolean).join(" · ")),
    m.needs_check ? h("div", { class: "badge warn", style: "display:inline-block;margin-top:4px" }, T("needsCheck")) : null,
    h("div", { class: "row hc-actions" }, personActions(m, ix, currentId, true))].filter(Boolean));
  card.hidden = false;
  const r = anchor.getBoundingClientRect(), cw = card.offsetWidth, ch = card.offsetHeight;
  let x = r.right + 8, y = r.top - 6;
  if (x + cw > innerWidth - 8) x = r.left - cw - 8;
  if (x < 8) x = Math.min(innerWidth - cw - 8, Math.max(8, r.left));
  if (y + ch > innerHeight - 8) y = innerHeight - ch - 8;
  card.style.left = x + "px"; card.style.top = Math.max(8, y) + "px";
}

function renderDiagram(main, ix, currentId) {
  hideCard();
  const team = teamOf(ix);
  let canvas = null, posNow = null;
  // Hovering a name in the list lights the person up on the tree and brings them into view.
  function hoverNode(id, on) {
    const el = document.getElementById("d" + id); if (!el) return;
    el.classList.toggle("hover", on);
    const ring = document.getElementById("dring");
    if (ring) ring.style.display = "none";
    if (!on || !canvas || !posNow) return;
    const n = posNow.get(id); if (!n) return;
    const zoomNow = state.dZoom || 1;
    // A big ring that stays easy to spot even when the whole tree is zoomed out.
    if (ring) { const r = Math.max(DG.W * 0.75, 34 / zoomNow); ring.setAttribute("cx", n.x); ring.setAttribute("cy", n.y + DG.H / 2); ring.setAttribute("r", r); ring.style.strokeWidth = Math.max(4, 4 / zoomNow); ring.style.display = ""; }
    const cr = canvas.getBoundingClientRect();
    if (cr.top < 60 || cr.bottom > innerHeight) scrollTo({ top: scrollY + cr.top - 70, behavior: "smooth" });
    const x = (n.x + 12) * zoomNow, y = (n.y + 12) * zoomNow;
    const pad = 60, vx = canvas.scrollLeft, vy = canvas.scrollTop, vw = canvas.clientWidth, vh = canvas.clientHeight;
    if (x < vx + pad || x > vx + vw - pad || y < vy + pad || y > vy + vh - pad)
      canvas.scrollTo({ left: x - vw / 2, top: y - vh / 3, behavior: "smooth" });
  }
  if (!state.dRoot || !ix.byId.has(state.dRoot)) state.dRoot = ix.roots[0].id;
  const all = state.dLevels === "all";
  const levels = all ? Infinity : Number(state.dLevels || 4);
  const root = ix.byId.get(state.dRoot);
  const sel = ix.byId.get(state.dSel);

  // ---- jump buttons
  const top = ix.roots[0], le = ix.lineEnd("left"), re = ix.lineEnd("right"), cur = ix.byId.get(currentId);
  const jumps = h("div", { class: "row jumps" },
    h("button", { class: "small", onclick: () => { state.dRoot = top.id; state.dSel = top.id; state.dScrollTo = top.id; render(); } }, "⌂ " + T("topPerson")),
    le && h("button", { class: "small", onclick: () => { diagramJump(le.id, ix); render(); } }, "↙ " + T("leftEndShort")),
    re && h("button", { class: "small", onclick: () => { diagramJump(re.id, ix); render(); } }, "↘ " + T("rightEndShort")),
    cur && h("button", { class: "small", onclick: () => { diagramJump(cur.id, ix); render(); } }, "★ " + T("current")),
    h("button", { class: "small primary", onclick: () => { state.dLevels = "all"; state.dRoot = top.id; state.dFit = true; render(); } }, "⤢ " + T("zoomOutAll")));

  // ---- name list (sidebar on a laptop, search results on a phone)
  const listBox = h("div", { class: "namelist", onscroll: (e) => { state.dListScroll = e.target.scrollTop; } });
  const search = h("input", { type: "search", placeholder: T("searchTree"), value: state.treeQuery || "", oninput: (e) => { state.treeQuery = e.target.value; state.dListScroll = 0; listBox.scrollTop = 0; drawList(); } });
  const sorted = [...state.members].sort((a, b) => a.name.localeCompare(b.name, lang));
  function drawList() {
    listBox.innerHTML = "";
    const q = (state.treeQuery || "").trim().toLowerCase();
    listBox.classList.toggle("has-q", !!q);
    const hits = q ? sorted.filter((m) => (m.name + " " + (m.member_number || "")).toLowerCase().includes(q)) : sorted;
    const item = (m) => h("button", { class: "nl" + (m.id === state.dSel ? " on" : ""),
        onclick: () => { diagramJump(m.id, ix); render(); },
        onmouseenter: () => hoverNode(m.id, true), onmouseleave: () => hoverNode(m.id, false) },
      h("span", { class: "nm", title: m.name }, m.needs_check ? h("span", { class: "nl-check", title: T("needsCheck") }, "★ ") : null, m.name), h("span", { class: "no" }, m.member_number || ""));
    // The top person, then the left and right teams in two columns side by side.
    hits.filter((m) => !team.get(m.id)).forEach((m) => listBox.append(item(m)));
    const cols = h("div", { class: "nl-cols" });
    for (const [key, label] of [["left", T("leftTeam")], ["right", T("rightTeam")]]) {
      const ms = hits.filter((m) => team.get(m.id) === key);
      const col = h("div", { class: "nl-col" }, h("div", { class: "nl-head " + key }, h("span", { class: "dot " + key }), label, h("span", { class: "muted" }, ` ${ms.length}${T("people")}`)));
      ms.forEach((m) => col.append(item(m)));
      cols.append(col);
    }
    listBox.append(cols);
    if (!hits.length) listBox.append(h("div", { class: "muted count" }, `0${T("people")}`));
  }
  drawList();

  // ---- path from the top person down to where the view starts
  const anc = ix.ancestors(root.id).reverse();
  const crumbs = h("div", { class: "crumbs" });
  const chip = (m) => h("button", { class: "crumb", onclick: () => { state.dRoot = m.id; state.dSel = m.id; render(); } }, clip(m.name, 16));
  if (anc.length) {
    const shown = anc.length > 4 ? [anc[0], null, ...anc.slice(-3)] : anc;
    shown.forEach((id) => { crumbs.append(id == null ? h("span", { class: "muted" }, `… ${anc.length - 4}${T("people")} …`) : chip(ix.byId.get(id))); crumbs.append(h("span", { class: "muted" }, "›")); });
    crumbs.append(h("b", {}, clip(root.name, 18)));
  }

  // ---- layout: each person sits centred over the people below them, left side on the left.
  // Branches are packed as close as they can go without overlapping (so the whole tree stays compact).
  const nodes = [], edges = [], pos = new Map(); const ROW = DG.H + DG.GY;
  function lay(m, depth) {
    // An empty side: a full "open spot" box normally; in the whole-tree view just a nudge to show the side.
    if (!m) { const gw = all ? 0 : DG.GHOST_W / 2; return { ghost: true, cont: [[-gw, gw]], kids: [] }; }
    const ks = depth < levels - 1 ? ix.kids(m.id) : [];
    let slots = ks;
    // One person below: show an "open spot" box on the other side, except in the whole-tree view,
    // where the line goes straight down (labelled with its side) so long lines don't drift sideways.
    if (ks.length === 1 && !all) slots = ks[0].leg === "right" ? [null, ks[0]] : [ks[0], null];
    const kids = slots.map((k) => lay(k, depth + 1));
    const offs = []; const merged = [];
    kids.forEach((c, i) => {
      let off = 0;
      if (i) for (let d = 0; d < Math.min(merged.length, c.cont.length); d++) off = Math.max(off, merged[d][1] - c.cont[d][0] + DG.GX);
      offs.push(off);
      c.cont.forEach(([l, r], d) => { if (merged[d]) { merged[d][0] = Math.min(merged[d][0], l + off); merged[d][1] = Math.max(merged[d][1], r + off); } else merged[d] = [l + off, r + off]; });
    });
    // Whole-tree view: keep each long line as a straight vertical column (the person sits right above
    // whoever carries their longest line), with side branches hanging off it. Otherwise centre the parent.
    let mid = kids.length ? (offs[0] + offs[offs.length - 1]) / 2 : 0;
    if (all && depth > 0 && kids.length > 1) { const deep = kids.reduce((bi, c, i) => (c.cont.length > kids[bi].cont.length ? i : bi), 0); mid = offs[deep]; }
    return { m, depth, kids, offs: offs.map((o) => o - mid), more: depth === levels - 1 ? ix.size(m.id) - 1 : 0,
      cont: [[-DG.W / 2, DG.W / 2], ...merged.map(([l, r]) => [l - mid, r - mid])] };
  }
  function assign(t, x, depth) {
    if (t.ghost) { if (!all) nodes.push({ ghost: true, depth, x, y: depth * ROW }); return; }
    const node = { m: t.m, depth, x, y: depth * ROW, more: t.more }; nodes.push(node); pos.set(t.m.id, node);
    t.kids.forEach((c, i) => { const cx = x + t.offs[i]; edges.push({ x1: x, y1: node.y + DG.H, x2: cx, y2: (depth + 1) * ROW, ghost: !!c.ghost, side: t.kids.length === 1 ? c.m.leg : null }); assign(c, cx, depth + 1); });
  }
  const tree = lay(root, 0);
  const minX = Math.min(...tree.cont.map((c) => c[0])), maxX = Math.max(...tree.cont.map((c) => c[1]));
  assign(tree, -minX, 0);
  const width = maxX - minX + 24, height = (1 + Math.max(...nodes.map((n) => n.depth))) * ROW + 30;

  const zoom = state.dZoom || 1;
  const svg = s("svg", { viewBox: `-12 -12 ${width} ${height}`, width: width * zoom, height: height * zoom, class: "dsvg", role: "img" });
  for (const e of edges) {
    const my = (e.y1 + e.y2) / 2;
    svg.append(s("path", { d: `M${e.x1},${e.y1} V${my} H${e.x2} V${e.y2}`, class: "dedge" + (e.ghost ? " ghost" : "") }));
    if (e.side === "left" || e.side === "right") svg.append(s("text", { x: e.x2 + 7, y: my + 5, class: "dside-t " + e.side }, T(e.side === "left" ? "sideL" : "sideR")));
  }
  for (const n of nodes) {
    if (n.ghost) {
      svg.append(s("g", { transform: `translate(${n.x - DG.GHOST_W / 2},${n.y})` },
        s("rect", { width: DG.GHOST_W, height: DG.H, rx: 10, class: "dghost" }),
        s("text", { x: DG.GHOST_W / 2, y: DG.H / 2 + 5, "text-anchor": "middle", class: "dghost-t" }, T("openSpot"))));
      continue;
    }
    const m = n.m, t = team.get(m.id) || "top";
    const cls = ["dnode", t, m.needs_check && "check", m.id === currentId && "current", m.id === state.dSel && "sel"].filter(Boolean).join(" ");
    const g = s("g", { transform: `translate(${n.x - DG.W / 2},${n.y})`, class: cls, id: "d" + m.id, tabindex: 0 },
      s("rect", { width: DG.W, height: DG.H, rx: 7 }),
      s("text", { x: DG.W / 2, y: 22, "text-anchor": "middle", class: "dn" },
        m.name,
        m.needs_check ? s("tspan", { class: "dcheck" }, " ★") : null,
        m.id === currentId ? s("tspan", { class: "dstar" }, " ★") : null));
    g.addEventListener("mouseenter", () => showCard(m, g, ix, currentId));
    g.addEventListener("mouseleave", hideCardSoon);
    g.addEventListener("click", () => {
      if (dragged) return;
      // On a zoomed-out tree, the first tap zooms in on that spot.
      // (Not on phones: there a tap only picks the person and the tree stays exactly where it is.)
      if ((state.dZoom || 1) < 0.5 && !matchMedia("(hover: none)").matches) { state.dSel = m.id; state.dZoom = 0.9; state.dScrollTo = m.id; render(); return; }
      state.dSel = m.id; state.dKeepView = { l: canvas.scrollLeft, t: canvas.scrollTop, y: scrollY }; render();
    });
    svg.append(g);
    if (n.more > 0) {
      const pg = s("g", { transform: `translate(${n.x - 32},${n.y + DG.H + 5})`, class: "dmore", tabindex: 0 },
        s("rect", { width: 64, height: 20, rx: 10 }), s("text", { x: 32, y: 14, "text-anchor": "middle" }, `▼ ${n.more}${T("people")}`));
      pg.addEventListener("click", () => { state.dRoot = m.id; state.dSel = m.id; state.dScrollTo = m.id; render(); });
      svg.append(pg);
    }
  }
  svg.append(s("circle", { id: "dring", class: "dring", r: 1, style: "display:none" }));
  // Keep the selected person easy to find when the tree is zoomed out.
  const selPos = pos.get(state.dSel);
  const selRing = selPos ? s("circle", { class: "dselring", cx: selPos.x, cy: selPos.y + DG.H / 2 }) : null;
  if (selRing) svg.append(selRing);
  function sizeSelRing() {
    if (!selRing) return; const z = state.dZoom || 1;
    selRing.style.display = z < 0.5 ? "" : "none";
    selRing.setAttribute("r", Math.max(DG.W * 0.75, 30 / z)); selRing.style.strokeWidth = Math.max(4, 4 / z);
  }
  sizeSelRing();
  canvas = h("div", { class: "dcanvas" + (all ? " all" : "") }); canvas.append(svg); posNow = pos;
  // Zoom without redrawing, keeping the point under the cursor (or the middle) where it is.
  function liveZoom(z, cx, cy) {
    const old = state.dZoom || 1; z = Math.max(0.08, Math.min(1.6, z)); if (z === old) return;
    const r = canvas.getBoundingClientRect();
    if (cx == null) { cx = r.left + canvas.clientWidth / 2; cy = r.top + canvas.clientHeight / 2; }
    const px = (canvas.scrollLeft + cx - r.left) / old, py = (canvas.scrollTop + cy - r.top) / old;
    state.dZoom = z; svg.setAttribute("width", width * z); svg.setAttribute("height", height * z); sizeSelRing();
    canvas.scrollLeft = px * z - (cx - r.left); canvas.scrollTop = py * z - (cy - r.top);
  }
  // Pinch on a trackpad (or Ctrl + scroll) zooms; dragging with the mouse moves the tree around.
  canvas.addEventListener("wheel", (e) => { if (!e.ctrlKey) return; e.preventDefault(); liveZoom((state.dZoom || 1) * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY); }, { passive: false });
  let drag = null, dragged = false;
  canvas.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button) return; drag = { x: e.clientX, y: e.clientY, l: canvas.scrollLeft, t: canvas.scrollTop }; dragged = false; });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!dragged && Math.abs(dx) + Math.abs(dy) > 4) { dragged = true; canvas.classList.add("dragging"); canvas.setPointerCapture(e.pointerId); }
    if (dragged) { canvas.scrollLeft = drag.l - dx; canvas.scrollTop = drag.t - dy; }
  });
  const endDrag = () => { drag = null; canvas.classList.remove("dragging"); setTimeout(() => (dragged = false), 0); };
  canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);

  // ---- controls
  const setZoom = (z) => liveZoom(z);
  const controls = h("div", { class: "row dcontrols" },
    anc.length > 0 && h("button", { class: "small", onclick: () => { state.dRoot = anc[anc.length - 1]; render(); } }, "↑ " + T("goUp")),
    h("span", { class: "spacer" }),
    h("label", { class: "inline" }, T("levels"),
      h("select", { onchange: (e) => {
          state.dLevels = e.target.value;
          if (e.target.value === "all") { state.dRoot = ix.roots[0].id; state.dFit = true; }
          else state.dZoom = 1;
          render(); } },
        [3, 4, 5, 6, 8].map((n) => h("option", { value: n, selected: n === levels }, n)),
        h("option", { value: "all", selected: all }, T("wholeTree")))),
    h("div", { class: "seg" },
      h("button", { onclick: () => setZoom((state.dZoom || 1) / 1.3), "aria-label": "zoom out" }, "−"),
      h("button", { onclick: () => { setZoom(Math.min(1, (canvas.clientWidth - 20) / width)); canvas.scrollTo({ left: 0, top: 0 }); } }, T("fit")),
      h("button", { onclick: () => setZoom((state.dZoom || 1) * 1.3), "aria-label": "zoom in" }, "+")));

  // ---- details of the selected person
  let info = null;
  if (sel) {
    const parent = ix.byId.get(sel.parent_id);
    info = h("div", { class: "card dinfo" },
      h("div", { class: "row" }, h("span", { class: "dot " + (team.get(sel.id) || "top") }), h("b", { style: "font-size:19px" }, sel.name),
        h("span", { class: "muted" }, "#" + (sel.member_number || "—")),
        h("button", { class: "small", onclick: () => { navigator.clipboard?.writeText(sel.member_number || ""); toast("✓"); } }, T("copy")),
        sel.id === currentId && h("span", { class: "badge" }, T("current"))),
      h("div", { class: "muted" }, [sel.grade, sel.joined_on && `${T("joined")} ${sel.joined_on}`, parent && `${T("under")} ${parent.name} (${T(sel.leg || "none")})`, `${T("below")} ${ix.size(sel.id) - 1}${T("people")}`].filter(Boolean).join(" · ")),
      sel.needs_check ? h("div", { class: "badge warn", style: "display:inline-block;margin-top:6px" }, T("needsCheck")) : null,
      h("div", { class: "row", style: "margin-top:10px" },
        sel.id !== state.dRoot && ix.size(sel.id) > 1 && h("button", { class: "small", onclick: () => { state.dRoot = sel.id; state.dScrollTo = sel.id; render(); } }, "▼ " + T("viewFromHere")),
        personActions(sel, ix, currentId, false),
        h("button", { class: "small", onclick: () => memberActions(sel) }, T("more"))));
  }

  // ---- legend
  const legend = h("div", { class: "legend muted" },
    h("span", {}, h("span", { class: "dot left" }), T("leftTeam")),
    h("span", {}, h("span", { class: "dot right" }), T("rightTeam")),
    h("span", {}, h("span", { class: "lg-star" }, "★"), T("current")),
    h("span", {}, h("span", { class: "lg-check" }, "★"), T("checkShort")),
    h("span", {}, h("span", { class: "lg-ghost" }), T("openSpot")),
    h("span", {}, h("span", { class: "lg-more" }, "▼"), T("moreBelow")));

  main.append(h("div", { class: "dwrap" },
    h("aside", { class: "dside" }, search, listBox),
    h("section", { class: "dmain" }, jumps, crumbs, controls, canvas, legend, info)));

  // Picking someone on the tree keeps the tree (and the page) exactly where they were.
  const keep = state.dKeepView; state.dKeepView = null;
  if (keep) { canvas.scrollLeft = keep.l; canvas.scrollTop = keep.t; scrollTo(0, keep.y); }
  // Bring the chosen person into view (or fit the whole tree on screen).
  const target = state.dScrollTo; state.dScrollTo = null;
  const fit = state.dFit; state.dFit = false;
  requestAnimationFrame(() => {
    fitNames(main);
    if (state.dListScroll) listBox.scrollTop = state.dListScroll; // keep the name list where it was
    if (keep) { canvas.scrollLeft = keep.l; canvas.scrollTop = keep.t; return; }
    if (fit) { liveZoom(Math.min(1, (canvas.clientWidth - 20) / width)); canvas.scrollTo({ left: 0, top: 0 }); return; }
    const n = pos.get(target || state.dRoot);
    if (n) { canvas.scrollLeft = Math.max(0, (n.x + 12) * zoom - canvas.clientWidth / 2); canvas.scrollTop = Math.max(0, (n.y + 12) * zoom - canvas.clientHeight / 3); }
    if (target && innerWidth < 900) canvas.scrollIntoView({ block: "nearest" });
  });
}

function showInTree(id) {
  const ix = treeIndex();
  state.treeOpen = state.treeOpen || new Set();
  // Open only the splits where the path leaves the main line.
  let child = id;
  for (const a of ix.ancestors(id)) { if (ix.mainChild(a)?.id !== child) state.treeOpen.add(a); child = a; }
  state.treeFocus = id; state.tab = "tree";
  diagramJump(id, ix); render();
}

function memberActions(m) {
  const ix = treeIndex();
  const currentId = Number(state.settings.signup_member_id || 0);
  const parent = ix.byId.get(m.parent_id);
  const dlg = $("#dlg"), form = $("#dlgForm");
  form.innerHTML = "";
  form.append(h("h2", {}, m.name),
    h("p", {}, h("b", {}, "#" + (m.member_number || "—")), " ", h("button", { type: "button", class: "small", onclick: () => { navigator.clipboard?.writeText(m.member_number || ""); toast("✓"); } }, T("copy"))),
    h("p", { class: "muted" }, [m.grade, m.joined_on && `${T("joined")} ${m.joined_on}`, m.center, parent && `${T("under")} ${parent.name} (${T(m.leg || "none")})`, `${T("below")} ${ix.size(m.id) - 1}${T("people")}`].filter(Boolean).join(" · ")),
    m.needs_check ? h("p", { class: "badge warn" }, T("needsCheck")) : null,
    m.notes ? h("p", { style: "white-space:pre-wrap" }, m.notes) : null,
    h("div", { class: "row", style: "margin-top:12px" },
      m.id !== currentId && h("button", { type: "button", class: "primary", onclick: () => { dlg.close(); setCurrent(m.id); } }, T("makeCurrent")),
      h("button", { type: "button", onclick: () => { dlg.close(); addMember(m.id); } }, "+ " + T("addUnder")),
      h("button", { type: "button", onclick: () => { dlg.close(); editMember(m); } }, T("edit")),
      h("span", { class: "spacer" }),
      h("button", { value: "cancel" }, T("cancel"))));
  dlg.onclose = null;
  dlg.showModal();
}

async function addMember(parentId) {
  const v = await formDialog(T("addUnder"), memberFields());
  if (!v || !v.name) return;
  const row = await api("members", { method: "POST", body: { ...v, parent_id: parentId } });
  state.members.push(row);
  // Adding below the current sign-up person makes the newcomer the next sign-up number.
  if (parentId && parentId === Number(state.settings.signup_member_id) && row.member_number) { await setCurrent(row.id); toast(T("advanced")); }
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
  state.settings.signup_member_id = String(id); state.treeFocus = id; render();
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
  { key: "member_number", label: T("atomyNo") },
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
  // People who filled in the form after scanning the QR code, until Mom marks them done.
  const fresh = state.contacts.filter((c) => c.is_new);
  if (fresh.length) main.append(h("div", { class: "card newbox" }, h("h3", {}, `🆕 ${T("newFromQr")} (${fresh.length})`),
    fresh.map((c) => h("div", { class: "item" },
      h("div", { class: "main" }, h("div", { style: "font-weight:600" }, c.name),
        h("div", { class: "muted" }, [c.phone, c.email, c.kakao_name && `Kakao: ${c.kakao_name}`, c.member_number && `#${c.member_number}`, c.notes].filter(Boolean).join(" · "))),
      h("button", { class: "small", onclick: () => downloadVcf(contactVcf(c), c.name) }, T("downloadVcf")),
      h("button", { class: "small primary", onclick: async () => { Object.assign(c, await api("contacts/" + c.id, { method: "PUT", body: { is_new: 0 } })); render(); } }, "✓ " + T("seen"))))));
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
      h("button", { class: "small ghost", title: T("downloadVcf"), onclick: () => downloadVcf(contactVcf(c), c.name) }, "📇"),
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

// ---------- more tabs: QR code, calendar, notes, about Atomy, news ----------
Object.assign(TEXT.ko, {
  qr: "QR코드", calendar: "일정", notesTab: "메모", atomy: "애터미", news: "뉴스",
  myCard: "내 연락처 QR", myCardHelp: "상대방이 휴대폰 카메라로 찍으면 내 연락처를 바로 저장할 수 있어요 (아이폰, 안드로이드 모두).",
  shareQr: "연락처 받기 QR", shareQrHelp: "상대방이 찍으면 이름, 전화번호, 이메일, 카카오톡 ID, 애터미 회원번호를 적는 페이지가 열려요. 적어 보내면 연락처 탭에 '새 연락처'로 들어와요. 그 페이지에서 내 연락처도 저장할 수 있어요.",
  kakaoQr: "카카오톡 친구 추가 QR", kakaoQrHelp: "카카오톡 → 친구 탭 → 사람+ 아이콘 → QR코드 → 내 QR코드를 사진으로 저장한 뒤 여기에 올리세요. 상대방이 카카오톡 QR 스캔으로 찍으면 바로 친구 추가돼요. (안 되면 새로 저장해서 다시 올리세요.)",
  uploadKakaoQr: "카카오톡 QR 사진 올리기", removeImg: "사진 지우기", editCard: "내 정보 수정", firstName: "이름", lastName: "성", kakaoId: "카카오톡 ID", org: "회사/직함",
  print: "인쇄", downloadVcf: "휴대폰에 저장", openPage: "페이지 열어보기", copyLink: "링크 복사", fillCard: "먼저 '내 정보 수정'에서 전화번호나 이메일을 넣어주세요.",
  newFromQr: "QR로 새로 들어온 연락처", seen: "확인", atomyNo: "애터미 회원번호",
  calHelp: "구글 캘린더와 연결돼 있어요. 여기서 만든 일정은 구글 캘린더에 저장돼요.", newEvent: "새 일정 만들기", openGcal: "구글 캘린더 열기",
  evTitle: "제목", evDate: "날짜", evTime: "시작 시간", evLen: "시간(분)", evWith: "만날 사람", evWhere: "장소", evNote: "메모", nobody: "없음",
  calBlocked: "캘린더가 안 보이면 이 브라우저에서 구글에 로그인돼 있는지 확인하거나 '구글 캘린더 열기'를 누르세요.",
  newNote: "새 메모", searchNotes: "메모 검색", untitled: "제목 없음", noteTitle: "제목", noteBody: "내용을 쓰세요. 자동으로 저장돼요.", pin: "고정", unpin: "고정 해제", saved: "저장됨", saving: "저장 중…", noNotes: "아직 메모가 없어요.",
  newsGlobal: "세계 뉴스 (영어)", newsKo: "한국 뉴스", refresh: "새로고침", noNews: "뉴스를 불러오지 못했어요. 잠시 후 새로고침 해주세요.", newsFrom: "Google 뉴스에서 '애터미 / Atomy'로 찾은 기사예요.", worldTitle: "애터미 세계 지사", mapHint: "지역에 마우스를 올리거나 눌러보세요.", seeMap: "↓ 애터미 세계 지사 지도", r_hq: "본사", r_ap: "아시아·태평양", r_na: "북미", r_sa: "중남미", r_eu: "유럽",
});
Object.assign(TEXT.en, {
  qr: "QR code", calendar: "Calendar", notesTab: "Notes", atomy: "About Atomy", news: "News",
  myCard: "My contact QR", myCardHelp: "People scan this with their phone camera to save your contact right away (iPhone and Android).",
  shareQr: "Get their contact QR", shareQrHelp: "Scanning opens a page where they enter name, phone, email, KakaoTalk ID and Atomy number. What they send shows up in Contacts as a new contact. They can save your contact from that page too.",
  kakaoQr: "KakaoTalk add-friend QR", kakaoQrHelp: "In KakaoTalk: Friends tab → person+ icon → QR code → save your QR code as a picture, then upload it here. People scan it with KakaoTalk's QR scanner to add you. (If it stops working, save a new one and upload again.)",
  uploadKakaoQr: "Upload KakaoTalk QR picture", removeImg: "Remove picture", editCard: "Edit my info", firstName: "First name", lastName: "Last name", kakaoId: "KakaoTalk ID", org: "Company / title",
  print: "Print", downloadVcf: "Save to phone", openPage: "Open the page", copyLink: "Copy link", fillCard: "First add your phone or email under “Edit my info”.",
  newFromQr: "New contacts from the QR code", seen: "Done", atomyNo: "Atomy number",
  calHelp: "Linked to Google Calendar. Events you make here are saved in Google Calendar.", newEvent: "New event", openGcal: "Open Google Calendar",
  evTitle: "Title", evDate: "Date", evTime: "Start time", evLen: "Length (min)", evWith: "Meeting with", evWhere: "Place", evNote: "Notes", nobody: "Nobody",
  calBlocked: "If the calendar doesn't show, check you're signed in to Google in this browser, or tap “Open Google Calendar”.",
  newNote: "New note", searchNotes: "Search notes", untitled: "Untitled", noteTitle: "Title", noteBody: "Write here. It saves automatically.", pin: "Pin", unpin: "Unpin", saved: "Saved", saving: "Saving…", noNotes: "No notes yet.",
  newsGlobal: "Worldwide news (English)", newsKo: "Korean news", refresh: "Refresh", noNews: "Couldn't load news. Please refresh in a moment.", newsFrom: "Articles found on Google News for “Atomy / 애터미”.", worldTitle: "Atomy around the world", mapHint: "Hover over or tap a region.", seeMap: "↓ Atomy world map", r_hq: "HQ", r_ap: "Asia-Pacific", r_na: "North America", r_sa: "Central & South America", r_eu: "Europe",
});

// --- contact cards (.vcf) ---
const vEsc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
function cardVcf(c) {
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${vEsc(c.last)};${vEsc(c.first)};;;`, `FN:${vEsc(c.full || [c.first, c.last].filter(Boolean).join(" "))}`];
  if (c.org) lines.push(`ORG:${vEsc(c.org)}`);
  if (c.phone) lines.push(`TEL;TYPE=CELL:${c.phone}`);
  if (c.email) lines.push(`EMAIL:${c.email}`);
  if (c.kakao) lines.push(`X-KAKAOTALK:${vEsc(c.kakao)}`);
  const note = [c.kakao && `KakaoTalk ID: ${c.kakao}`, c.atomy && `Atomy #${c.atomy}`, c.note].filter(Boolean).join("\n");
  if (note) lines.push(`NOTE:${vEsc(note)}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}
function myCard() {
  const s = state.settings, root = state.members.find((m) => !m.parent_id);
  const [rf = "", ...rl] = (root?.name || "").split(" ").reverse();
  return { first: s.card_first ?? rl.reverse().join(" "), last: s.card_last ?? rf, phone: s.card_phone || "", email: s.card_email ?? state.me ?? "", kakao: s.card_kakao || "", org: s.card_org ?? "Atomy" };
}
function downloadVcf(card, filename) {
  const a = h("a", { href: URL.createObjectURL(new Blob([cardVcf(card)], { type: "text/vcard" })), download: filename.replace(/[^\w가-힣 .-]/g, "") + ".vcf" });
  document.body.append(a); a.click(); a.remove();
}
function contactVcf(c) {
  return { full: c.name, first: c.name, last: "", phone: c.phone, email: c.email, kakao: c.kakao_name, atomy: c.member_number, note: c.notes };
}
function qrSvg(text) {
  qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
  const q = qrcode(0, "M"); q.addData(text, "Byte"); q.make();
  const box = h("div", { class: "qrbox" }); box.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); return box;
}

// --- QR tab ---
function renderQr() {
  const main = $("#main"); main.classList.add("wide");
  const card = myCard();
  const pageUrl = location.origin + "/hi/";
  const hasCard = card.phone || card.email;
  const kakaoImg = state.settings.kakao_qr;
  const fileIn = h("input", { type: "file", accept: "image/*", style: "display:none", onchange: async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = await createImageBitmap(f); const scale = Math.min(1, 700 / Math.max(img.width, img.height));
    const cv = h("canvas", { width: Math.round(img.width * scale), height: Math.round(img.height * scale) });
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    await saveSettings({ kakao_qr: cv.toDataURL("image/jpeg", 0.85) }); render();
  } });
  main.append(h("div", { class: "row noprint", style: "margin-bottom:12px" }, h("h2", {}, T("qr")), h("span", { class: "spacer" }),
    h("button", { class: "small", onclick: editCard }, T("editCard")), h("button", { class: "small", onclick: () => print() }, "🖨 " + T("print"))));
  main.append(h("div", { class: "qrgrid" },
    h("div", { class: "card qrcard" }, h("h3", {}, T("myCard")),
      hasCard ? qrSvg(cardVcf(card)) : h("p", { class: "muted" }, T("fillCard")),
      h("div", { class: "qrname" }, [card.first, card.last].filter(Boolean).join(" ")),
      h("div", { class: "muted" }, [card.phone, card.email, card.kakao && `Kakao: ${card.kakao}`].filter(Boolean).join(" · ")),
      h("p", { class: "muted small noprint" }, T("myCardHelp")),
      hasCard && h("div", { class: "row noprint" }, h("button", { class: "small", onclick: () => downloadVcf(card, [card.first, card.last].join(" ") || "contact") }, T("downloadVcf")))),
    h("div", { class: "card qrcard" }, h("h3", {}, T("shareQr")), qrSvg(pageUrl),
      h("div", { class: "muted" }, pageUrl.replace(/^https:\/\//, "")),
      h("p", { class: "muted small noprint" }, T("shareQrHelp")),
      h("div", { class: "row noprint" },
        h("a", { class: "btn small", href: pageUrl, target: "_blank" }, T("openPage")),
        h("button", { class: "small", onclick: () => { navigator.clipboard?.writeText(pageUrl); toast("✓"); } }, T("copyLink")))),
    h("div", { class: "card qrcard" }, h("h3", {}, T("kakaoQr")),
      kakaoImg ? h("img", { src: kakaoImg, class: "kakaoimg", alt: "KakaoTalk QR" }) : null,
      h("p", { class: "muted small noprint" }, T("kakaoQrHelp")),
      h("div", { class: "row noprint" }, h("button", { class: "small" + (kakaoImg ? "" : " primary"), onclick: () => fileIn.click() }, T("uploadKakaoQr")), fileIn,
        kakaoImg && h("button", { class: "small ghost", onclick: async () => { await saveSettings({ kakao_qr: "" }); render(); } }, T("removeImg"))))));
}
async function saveSettings(obj) { await api("settings", { method: "PUT", body: obj }); Object.assign(state.settings, obj); }
async function editCard() {
  const c = myCard();
  const v = await formDialog(T("editCard"), [
    { key: "card_first", label: T("firstName") }, { key: "card_last", label: T("lastName") },
    { key: "card_phone", label: T("phone"), type: "tel" }, { key: "card_email", label: T("email"), type: "email" },
    { key: "card_kakao", label: T("kakaoId") }, { key: "card_org", label: T("org") },
  ], { card_first: c.first, card_last: c.last, card_phone: c.phone, card_email: c.email, card_kakao: c.kakao, card_org: c.org });
  if (!v) return;
  await saveSettings(v); render();
}

// --- calendar tab: my Google Calendar + Atomy seminars ---
const SEM_REGIONS = [["US","미국","USA"],["KR","한국","Korea"],["CA","캐나다","Canada"],["JP","일본","Japan"],["TW","대만","Taiwan"],["SG","싱가포르","Singapore"],["KH","캄보디아","Cambodia"],["PH","필리핀","Philippines"],["MY","말레이시아","Malaysia"],["MX","멕시코","Mexico"],["TH","태국","Thailand"],["AU","호주","Australia"],["ID","인도네시아","Indonesia"],["RU","러시아","Russia"],["CO","콜롬비아","Colombia"],["HK","홍콩","Hong Kong"],["IN","인도","India"],["NZ","뉴질랜드","New Zealand"],["TR","튀르키예","Türkiye"],["UK","영국","United Kingdom"],["KZ","카자흐스탄","Kazakhstan"],["KG","키르기스스탄","Kyrgyzstan"],["BR","브라질","Brazil"],["MN","몽골","Mongolia"],["UZ","우즈베키스탄","Uzbekistan"],["EU","유럽","Europe"]];
Object.assign(TEXT.ko, { myCal: "내 캘린더", seminars: "애터미 세미나", region: "지역", semHelp: "애터미 공식 홈페이지의 세미나 일정이에요. 지역마다 색이 달라요. 시간은 그 지역 현지 시간이에요. 세미나를 누르면 장소와 신청 버튼이 나와요.", noSem: "이 달에는 세미나가 없어요.", semErr: "세미나 일정을 불러오지 못했어요. 잠시 후 다시 해주세요.", apply: "신청하기", addMyCal: "내 캘린더에 추가", loading: "불러오는 중…", thisMonth: "이번 달", addRegion: "지역 추가", allDay: "시간 미정", removeRegion: "눌러서 빼기" });
Object.assign(TEXT.en, { myCal: "My calendar", seminars: "Atomy seminars", region: "Region", semHelp: "Seminar dates from Atomy's official site, one color per region. Times are local to that region. Tap a seminar for the place and the sign-up button.", noSem: "No seminars this month.", semErr: "Couldn't load the seminar dates. Please try again in a moment.", apply: "Sign up", addMyCal: "Add to my calendar", loading: "Loading…", thisMonth: "This month", addRegion: "Add region", allDay: "Time TBA", removeRegion: "Click to remove" });
state.calView = localStorage.getItem("dash-cal-view") || "mine";
const SEM_COLORS = { US: "#1f6fd1", CA: "#d62828", KR: "#2a9d4b", JP: "#c2185b", TW: "#7b4bc4", SG: "#e07b00", KH: "#00838f", PH: "#8d6e00", MY: "#5d4037", MX: "#00897b", TH: "#ad1457", AU: "#3949ab", ID: "#6a8f00", RU: "#455a64", CO: "#ef6c00", HK: "#b71c1c", IN: "#f57f17", NZ: "#00695c", TR: "#c62828", UK: "#283593", KZ: "#0277bd", KG: "#9e9d24", BR: "#2e7d32", MN: "#6d4c41", UZ: "#00796b", EU: "#4527a0" };
state.semRegions = (() => { try { const v = JSON.parse(localStorage.getItem("dash-sem-regions")); if (Array.isArray(v) && v.length) return v; } catch {} return ["US", "CA", "KR"]; })();
state.semMonth = null;
const semSave = () => localStorage.setItem("dash-sem-regions", JSON.stringify(state.semRegions));
const regionName = (c) => { const r = SEM_REGIONS.find((x) => x[0] === c); return r ? (lang === "ko" ? r[1] : r[2]) : c; };
function renderCalendar() {
  const main = $("#main"); main.classList.add("wide");
  const seg = h("div", { class: "seg" }, [["mine", "myCal"], ["sem", "seminars"]].map(([v, k]) =>
    h("button", { class: state.calView === v ? "on" : "", onclick: () => { state.calView = v; localStorage.setItem("dash-cal-view", v); render(); } }, T(k))));
  if (state.calView === "sem") return renderSeminars(main, seg);
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const narrow = innerWidth < 700;
  const src = `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(state.me || "")}&ctz=${encodeURIComponent(tz)}&mode=${narrow ? "AGENDA" : "WEEK"}&showPrint=0&showTitle=0&hl=${lang}`;
  main.append(h("div", { class: "row", style: "margin-bottom:8px" }, h("h2", {}, T("calendar")), seg, h("span", { class: "spacer" }),
      h("a", { class: "btn small", href: "https://calendar.google.com/calendar/r", target: "_blank" }, T("openGcal")),
      h("button", { class: "small primary", onclick: newEvent }, "+ " + T("newEvent"))),
    h("p", { class: "muted small" }, T("calHelp") + " " + T("calBlocked")),
    h("div", { class: "calwrap" }, h("iframe", { src, class: "calframe", title: "Google Calendar", loading: "lazy" })));
}
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
async function renderSeminars(main, seg) {
  if (!state.semMonth) { const n = new Date(); state.semMonth = new Date(n.getFullYear(), n.getMonth(), 1); }
  const m = state.semMonth, first = new Date(m), next = new Date(m.getFullYear(), m.getMonth() + 1, 1);
  const go = (k) => { state.semMonth = k === 0 ? null : new Date(m.getFullYear(), m.getMonth() + k, 1); render(); };
  const chips = h("div", { class: "semchips" },
    state.semRegions.map((c) => h("button", { class: "semchip", style: `--rc:${SEM_COLORS[c] || "#555"}`, title: T("removeRegion"),
      onclick: () => { if (state.semRegions.length > 1) { state.semRegions = state.semRegions.filter((x) => x !== c); semSave(); render(); } } },
      h("i"), regionName(c), state.semRegions.length > 1 ? h("span", { class: "x" }, "×") : null)),
    h("select", { class: "semadd", onchange: (e) => { if (e.target.value) { state.semRegions.push(e.target.value); semSave(); render(); } } },
      h("option", { value: "" }, "+ " + T("addRegion")),
      SEM_REGIONS.filter(([c]) => !state.semRegions.includes(c)).map(([c, ko, en]) => h("option", { value: c }, lang === "ko" ? ko : en))));
  const title = m.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: "long" });
  const body = h("div", { class: "semlist" }, h("p", { class: "muted" }, T("loading")));
  main.append(h("div", { class: "row", style: "margin-bottom:8px" }, h("h2", {}, T("calendar")), seg),
    h("div", { class: "row semctl" }, h("label", { class: "muted" }, T("region")), chips),
    h("div", { class: "row semctl" }, h("span", { class: "spacer" }),
      h("button", { class: "small", onclick: () => go(-1), "aria-label": "previous month" }, "‹"), h("strong", { class: "semmonth" }, title),
      h("button", { class: "small", onclick: () => go(1), "aria-label": "next month" }, "›"), h("button", { class: "small ghost", onclick: () => go(0) }, T("thisMonth"))),
    h("p", { class: "muted small" }, T("semHelp")), body);
  const regions = [...state.semRegions];
  const results = await Promise.all(regions.map((r) => api(`seminars?region=${r}&start=${ymd(first)}&end=${ymd(next)}`).then((l) => l.map((x) => ({ ...x, region: r }))).catch(() => null)));
  if (state.tab !== "calendar" || state.calView !== "sem" || state.semMonth !== m || regions.join() !== state.semRegions.join()) return; // user moved on
  if (results.every((x) => x === null)) { body.replaceChildren(h("p", { class: "muted" }, T("semErr"))); return; }
  const failed = regions.filter((r, i) => results[i] === null);
  const list = results.flat().filter((x) => x && x.start >= ymd(first) && x.start < ymd(next))
    .sort((a, b) => a.start.localeCompare(b.start) || regions.indexOf(a.region) - regions.indexOf(b.region));
  const byDay = {}; for (const x of list) (byDay[x.start.slice(0, 10)] ||= []).push(x);
  const grid = h("div", { class: "semgrid" });
  const wk = lang === "ko" ? ["일","월","화","수","목","금","토"] : ["Su","Mo","Tu","We","Th","Fr","Sa"];
  wk.forEach((w) => grid.append(h("div", { class: "semwk" }, w)));
  for (let i = 0; i < first.getDay(); i++) grid.append(h("div"));
  const today = ymd(new Date());
  for (let d = new Date(first); d < next; d.setDate(d.getDate() + 1)) {
    const key = ymd(d), items = byDay[key] || [];
    const counts = {}; for (const x of items) counts[x.region] = (counts[x.region] || 0) + 1;
    grid.append(h("button", { class: "semday" + (items.length ? " has" : "") + (key === today ? " today" : ""), disabled: items.length ? null : "",
      onclick: () => document.getElementById("sem-" + key)?.scrollIntoView({ behavior: "smooth", block: "start" }) },
      h("span", {}, String(d.getDate())),
      items.length ? h("div", { class: "semdots" }, regions.filter((r) => counts[r]).map((r) => h("em", { style: `background:${SEM_COLORS[r] || "#555"}`, title: regionName(r) }, String(counts[r])))) : null));
  }
  const days = Object.keys(byDay).map((key) => {
    const d = new Date(key + "T12:00:00");
    return h("section", { class: "semdate", id: "sem-" + key },
      h("h3", {}, d.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { month: "long", day: "numeric", weekday: "short" })),
      ...byDay[key].map((x) => seminarItem(x)));
  });
  body.replaceChildren(grid,
    ...(failed.length ? [h("p", { class: "muted small" }, T("semErr") + " (" + failed.map(regionName).join(", ") + ")")] : []),
    ...(days.length ? days : [h("p", { class: "muted" }, T("noSem"))]));
}
function seminarItem(x) {
  const t = (s) => s.slice(11, 16);
  const color = SEM_COLORS[x.region] || "#555";
  const more = h("div", { class: "semmore", hidden: "" });
  const item = h("div", { class: "semitem", style: `--rc:${color}` },
    h("button", { class: "semhead", onclick: async () => {
      if (!more.hidden) { more.hidden = true; return; }
      more.hidden = false;
      if (more.dataset.done) return;
      more.replaceChildren(h("span", { class: "muted" }, T("loading")));
      try {
        const day = await api(`seminars/day?region=${x.region}&date=${x.start.slice(0, 10)}`);
        const d = day.find((y) => y.id === x.id) || {};
        const gcal = new URLSearchParams({ action: "TEMPLATE", text: x.title, dates: `${x.start.replace(/[-: ]/g, "").replace(/^(\d{8})/, "$1T")}/${x.end.replace(/[-: ]/g, "").replace(/^(\d{8})/, "$1T")}`, location: d.place || "", details: "Atomy seminar " + x.id });
        more.replaceChildren(
          d.place ? h("div", {}, "📍 ", h("a", { href: "https://maps.google.com/?q=" + encodeURIComponent(d.place), target: "_blank" }, d.place)) : null,
          h("div", { class: "row" },
            h("a", { class: "btn small primary", target: "_blank", href: `https://global.atomy.com/landing.html?page=main&jisa=${encodeURIComponent(d.jisa || x.region)}&ln=${encodeURIComponent(d.ln || "en")}` }, T("apply")),
            h("a", { class: "btn small", target: "_blank", href: "https://calendar.google.com/calendar/render?" + gcal }, "+ " + T("addMyCal"))));
        more.dataset.done = "1";
      } catch { more.replaceChildren(h("span", { class: "muted" }, T("semErr"))); }
    } }, h("span", { class: "semtag" }, x.region), h("span", { class: "semtime" }, t(x.start) === "00:00" && t(x.end) === "00:00" ? T("allDay") : `${t(x.start)}–${t(x.end)}`), h("span", { class: "semtitle" }, x.title)),
    more);
  return item;
}
async function newEvent() {
  const people = [...state.contacts].sort((a, b) => a.name.localeCompare(b.name, lang));
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const v = await formDialog(T("newEvent"), [
    { key: "title", label: T("evTitle") }, { key: "date", label: T("evDate"), type: "date" }, { key: "time", label: T("evTime"), type: "time" },
    { key: "len", label: T("evLen"), options: [["30", "30"], ["60", "60"], ["90", "90"], ["120", "120"]] },
    { key: "who", label: T("evWith"), options: [["", T("nobody")], ...people.map((c) => [String(c.id), c.name + (c.email ? ` (${c.email})` : "")])] },
    { key: "where", label: T("evWhere") }, { key: "note", label: T("evNote"), type: "textarea" },
  ], { date: today, time: "10:00", len: "60" });
  if (!v) return;
  const who = state.contacts.find((c) => String(c.id) === v.who);
  const start = new Date(`${v.date || today}T${v.time || "10:00"}`), end = new Date(start.getTime() + Number(v.len || 60) * 60000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const p = new URLSearchParams({ action: "TEMPLATE", text: v.title || (who ? who.name : T("newEvent")), dates: `${fmt(start)}/${fmt(end)}`,
    details: [who && `${who.name} ${who.phone || ""}`.trim(), v.note].filter(Boolean).join("\n"), location: v.where || "" });
  if (who?.email) p.set("add", who.email);
  open("https://calendar.google.com/calendar/render?" + p, "_blank");
}

// --- notes tab ---
let noteTimer = null;
async function renderNotes() {
  const main = $("#main"); main.classList.add("wide");
  if (!state.notes) state.notes = await api("notes");
  const list = h("div", { class: "notelist" }), editor = h("div", { class: "noteedit" });
  const search = h("input", { type: "search", placeholder: T("searchNotes"), value: state.noteQ || "", oninput: (e) => { state.noteQ = e.target.value; drawList(); } });
  main.append(h("div", { class: "row", style: "margin-bottom:12px" }, h("h2", {}, T("notesTab")), h("span", { class: "spacer" }),
    h("button", { class: "small primary", onclick: async () => { const n = await api("notes", { method: "POST", body: { title: "", body: "" } }); state.notes.unshift(n); state.noteId = n.id; render(); } }, "+ " + T("newNote"))),
    h("div", { class: "notes" }, h("div", {}, search, list), editor));
  const sorted = () => [...state.notes].sort((a, b) => (b.pinned - a.pinned) || String(b.updated_at).localeCompare(String(a.updated_at)));
  function drawList() {
    list.innerHTML = "";
    const q = (state.noteQ || "").toLowerCase();
    const items = sorted().filter((n) => !q || ((n.title || "") + " " + (n.body || "")).toLowerCase().includes(q));
    if (!items.length) list.append(h("p", { class: "muted" }, T("noNotes")));
    for (const n of items) list.append(h("button", { class: "noteitem" + (n.id === state.noteId ? " on" : ""), onclick: () => { state.noteId = n.id; render(); } },
      h("div", { class: "nt" }, n.pinned ? "📌 " : "", n.title || (n.body || "").split("\n")[0].slice(0, 40) || T("untitled")),
      h("div", { class: "muted small" }, String(n.updated_at || "").slice(0, 16))));
  }
  drawList();
  const n = state.notes.find((x) => x.id === state.noteId) || (innerWidth >= 800 ? sorted()[0] : null);
  if (!n) return;
  state.noteId = n.id;
  const status = h("span", { class: "muted small" }, T("saved"));
  const title = h("input", { placeholder: T("noteTitle"), value: n.title || "" });
  const body = h("textarea", { placeholder: T("noteBody"), class: "notebody" }); body.value = n.body || "";
  const save = () => { status.textContent = T("saving"); clearTimeout(noteTimer); noteTimer = setTimeout(async () => {
    Object.assign(n, await api("notes/" + n.id, { method: "PUT", body: { title: title.value, body: body.value } })); status.textContent = T("saved"); drawList(); }, 700); };
  title.oninput = save; body.oninput = save;
  editor.append(h("div", { class: "row", style: "margin-bottom:8px" }, status, h("span", { class: "spacer" }),
      h("button", { class: "small", onclick: async () => { Object.assign(n, await api("notes/" + n.id, { method: "PUT", body: { pinned: n.pinned ? 0 : 1 } })); render(); } }, n.pinned ? T("unpin") : "📌 " + T("pin")),
      h("button", { class: "small danger", onclick: async () => { if (!confirm(T("confirmDel"))) return; await api("notes/" + n.id, { method: "DELETE" }); state.notes = state.notes.filter((x) => x.id !== n.id); state.noteId = null; render(); } }, T("del"))),
    title, body);
}

// --- about Atomy tab ---
const ATOMY_INFO = {
  ko: [
    ["핵심 가치: 절대품질 절대가격", "애터미의 가장 중요한 원칙이에요. 품질은 최대한 높이고 가격은 최대한 낮춰서, 누구나 부담 없이 쓰는 좋은 제품(매스티지)을 만든다는 뜻이에요. 원가를 줄이면 그 이익을 가격 인상 없이 양을 늘리는 식으로 소비자에게 돌려줘요."],
    ["경영 이념: 영혼을 소중히", "박한길 회장의 경영 이념이에요. '이익보다 사람, 고객 성공 최우선', 회사는 고객의 성공을 위해 존재한다는 생각이에요."],
    ["소비자 중심 네트워크마케팅", "가게나 광고 대신 회원을 통해 제품이 전해지는 방식이에요. 가입비, 월 유지비가 없고, 소비자 회원은 제품만 사서 쓸 수 있어요."],
    ["회사 소개", "2009년 6월 1일 박한길 회장이 창업했어요. 2010년 5월 미국 시애틀을 시작으로 세계 여러 나라에 진출했어요."],
  ],
  en: [
    ["Core value: Absolute Quality, Absolute Price", "Atomy's main principle: keep quality as high as possible and price as low as possible, so good products are affordable for everyone (a “masstige” strategy). Savings from lower costs go back to customers, for example as more product at the same price."],
    ["Management philosophy: Cherish the soul", "Chairman Han-Gill Park's philosophy: people before profit and customer success first. The company exists for its customers' success."],
    ["Consumer-centered network marketing", "Products reach people through members instead of stores and advertising. There's no sign-up fee and no monthly fee, and consumer members can simply buy and use the products."],
    ["About the company", "Founded on June 1, 2009 by Han-Gill Park. It expanded abroad starting with Seattle, USA in May 2010."],
  ],
};
const PLAN_INFO = {
  ko: [
    ["왼쪽과 오른쪽, 두 줄 (바이너리)", "누구나 아래에 왼쪽과 오른쪽 두 줄을 가져요. 양쪽 줄에서 쌓인 PV(구매 점수)를 비교해서, 작은 쪽을 기준으로 수당이 나와요. 그래서 새 회원을 짧은 쪽에 넣어 양쪽을 고르게 키우는 게 중요해요."],
    ["회원 등급 (개인 누적 PV)", "판매원 → 에이전트 → 스페셜 에이전트 → 대리점 → 특약점 순으로 올라가요. 판매원이 되어야 그룹 PV와 수당이 생겨요."],
    ["마스터 등급 (양쪽 PV 실적)", "세일즈 마스터 → 다이아몬드 마스터 → 샤론로즈 마스터 → 스타 마스터 → 로열 마스터 → 크라운 마스터 → 임페리얼 마스터."],
    ["수당 지급", "후원 수당은 매주, 마스터십 수당은 매달 두 번(15일, 말일 마감) 나와요. 정확한 PV 기준과 금액은 나라마다 다르니 애터미 공식 보상 플랜을 확인하세요."],
  ],
  en: [
    ["Two lines, left and right (binary)", "Everyone has a left and a right line below them. PV (purchase points) builds up on both sides, and commission is paid on the smaller side. That's why new members go on the shorter side, so both sides grow evenly."],
    ["Member ranks (personal PV)", "Sales Rep → Agent → Special Agent → Dealer → Exclusive Distributor. You need to be a Sales Rep to earn group PV and commission."],
    ["Master ranks (PV on both sides)", "Sales Master → Diamond Master → Sharon Rose Master → Star Master → Royal Master → Crown Master → Imperial Master."],
    ["Payouts", "General commission is paid weekly; the mastership bonus twice a month (cycles close on the 15th and the last day). Exact PV levels and amounts differ by country, so check Atomy's official compensation plan."],
  ],
};
function renderAtomy() {
  const main = $("#main");
  const block = (title, items) => h("div", { class: "card" }, h("h3", {}, title), items.map(([t, b]) => h("div", { class: "info" }, h("b", {}, t), h("p", {}, b))));
  main.append(h("h2", {}, T("atomy")),
    block(lang === "ko" ? "애터미의 핵심 가치" : "Atomy's core values", ATOMY_INFO[lang]),
    block(lang === "ko" ? "마케팅 플랜 (보상 방식)" : "Marketing plan (how pay works)", PLAN_INFO[lang]),
    h("p", { class: "muted small" }, lang === "ko" ? "출처: 애터미 공식 매거진, 애터미 보상 플랜(2026), 언론 인터뷰." : "Sources: Atomy's official magazine, Atomy compensation plan (2026), press interviews.",
      " ", h("a", { href: "https://ch.atomy.com/kr/ebook/76/5302", target: "_blank" }, lang === "ko" ? "절대품질 절대가격" : "Absolute Quality, Absolute Price"),
      " · ", h("a", { href: "https://ch.static.atomy.com/2026/04/08/60b717a432ba47d282cbf8c6860e9347.pdf", target: "_blank" }, lang === "ko" ? "보상 플랜 PDF" : "Compensation plan PDF")));
}

// --- news tab ---
async function renderNews() {
  const main = $("#main");
  const box = h("div", {}, h("p", { class: "muted" }, "…"));
  main.append(h("div", { class: "row", style: "margin-bottom:8px" }, h("h2", {}, T("news")), h("span", { class: "spacer" }),
    h("button", { class: "small", onclick: () => { state.news = null; state.newsFresh = true; render(); } }, "↻ " + T("refresh"))),
    h("p", { class: "muted small" }, T("newsFrom")), box);
  if (!state.news) { const fresh = state.newsFresh; state.newsFresh = false; state.news = await api("news" + (fresh ? "?fresh=1" : "")).catch(() => ({})); }
  if (state.tab !== "news") return;
  box.innerHTML = "";
  const when = (d) => { const t = new Date(d); return isNaN(t) ? "" : t.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { month: "short", day: "numeric" }); };
  const order = lang === "ko" ? [["ko", T("newsKo")], ["en", T("newsGlobal")]] : [["en", T("newsGlobal")], ["ko", T("newsKo")]];
  let any = false;
  for (const [k, label] of order) {
    const items = (state.news[k] || []); if (!items.length) continue; any = true;
    box.append(h("h3", {}, label), h("div", { class: "list" }, items.map((n) => h("a", { class: "item newsitem", href: n.link, target: "_blank", rel: "noopener" },
      h("div", { class: "main" }, h("div", { style: "font-weight:600" }, n.title), h("div", { class: "muted small" }, [n.source, when(n.date)].filter(Boolean).join(" · ")))))));
  }
  if (!any) box.append(h("p", { class: "muted" }, T("noNews")));
  box.append(h("p", { style: "text-align:center;margin-top:24px" }, h("button", { class: "small", onclick: () => $("#mapzone").scrollIntoView({ behavior: "smooth" }) }, T("seeMap"))));
}

// ---------- world map under the news ----------
const REGION_COUNTRIES = {
  hq: { ko: ["대한민국 (본사)"], en: ["South Korea (headquarters)"] },
  ap: { ko: ["일본", "중국", "대만", "홍콩", "몽골", "카자흐스탄", "키르기스스탄", "우즈베키스탄", "타지키스탄", "인도", "태국", "캄보디아", "필리핀", "말레이시아", "싱가포르", "인도네시아", "호주", "뉴질랜드"],
        en: ["Japan", "China", "Taiwan", "Hong Kong", "Mongolia", "Kazakhstan", "Kyrgyzstan", "Uzbekistan", "Tajikistan", "India", "Thailand", "Cambodia", "Philippines", "Malaysia", "Singapore", "Indonesia", "Australia", "New Zealand"] },
  na: { ko: ["미국", "캐나다", "멕시코"], en: ["United States", "Canada", "Mexico"] },
  sa: { ko: ["콜롬비아", "브라질"], en: ["Colombia", "Brazil"] },
  eu: { ko: ["영국", "독일", "튀르키예", "러시아"], en: ["United Kingdom", "Germany", "Türkiye", "Russia"] },
};
let worldSvg = null;
async function renderMapZone() {
  const z = $("#mapzone"); z.hidden = state.tab !== "news"; $("#main").style.opacity = "";
  if (z.hidden) return;
  if (worldSvg == null) worldSvg = await fetch("worldmap.svg").then((r) => (r.ok ? r.text() : "")).catch(() => "");
  let cur = null;
  const map = h("div", { class: "wmap", "data-on": "" }); map.innerHTML = worldSvg;
  const info = h("div", { class: "wmapinfo" });
  const btns = h("div", { class: "regions" });
  const on = (r) => {
    cur = r; map.dataset.on = r || "";
    btns.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.r === r));
    info.textContent = r ? REGION_COUNTRIES[r][lang].join(" · ") : T("mapHint");
  };
  for (const r of ["hq", "ap", "na", "sa", "eu"]) btns.append(h("button", { "data-r": r, onmouseenter: () => on(r), onfocus: () => on(r), onclick: () => on(r) }, T("r_" + r)));
  btns.addEventListener("mouseleave", () => on(null));
  z.innerHTML = ""; z.append(h("h2", {}, T("worldTitle")), btns, info, map); on(null);
}
// Fade the news panel as the map scrolls into view
addEventListener("scroll", () => {
  const z = $("#mapzone"); if (z.hidden) return;
  const p = Math.min(1, Math.max(0, 1 - z.getBoundingClientRect().top / innerHeight));
  $("#main").style.opacity = String(1 - p * 0.85);
}, { passive: true });

// ---------- shell ----------
function render() {
  document.documentElement.lang = lang;
  $("#langBtn").textContent = T("other");
  $("#brandSub").textContent = T("brandSub");
  document.querySelectorAll("#tabs button").forEach((b) => {
    b.textContent = T(b.dataset.tab === "notes" ? "notesTab" : b.dataset.tab);
    const nNew = b.dataset.tab === "contacts" ? state.contacts.filter((c) => c.is_new).length : 0;
    if (nNew) b.append(h("span", { class: "tabbadge" }, nNew)); b.classList.toggle("active", b.dataset.tab === state.tab);
  });
  const main = $("#main"); main.innerHTML = ""; main.classList.remove("wide");
  renderMapZone();
  (({ tree: renderTree, contacts: renderContacts, send: renderSend, qr: renderQr, calendar: renderCalendar, notes: renderNotes, atomy: renderAtomy, news: renderNews })[state.tab] || renderTree)();
}
document.querySelectorAll("#tabs button").forEach((b) => b.addEventListener("click", () => {
  state.tab = b.dataset.tab; localStorage.setItem("dash-tab", state.tab); render();
}));
$("#langBtn").addEventListener("click", () => { lang = lang === "ko" ? "en" : "ko"; localStorage.setItem("dash-lang", lang); render(); });

loadAll().then(render).catch((e) => { console.error(e); if (e.message !== "signed out") $("#main").textContent = T("error"); });
