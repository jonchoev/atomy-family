// 분석 / Analysis tab: numbers for the family tree (loaded after app.js, before its first render).
// The numbers (position, last purchase, PV) come from the tree PDF Atomy exports; they live in D1 only.
// TODO: fold this file into app.js the next time app.js is redeployed.
(() => {
Object.assign(TEXT.ko, {
  stats: "분석", st_asOf: "가계도 PDF 기준일", st_total: "전체 회원", st_new30: "최근 30일 가입", st_active: "최근 90일 구매", st_idle: "90일 넘게 구매 없음",
  st_legs: "왼쪽 · 오른쪽 비교", st_left: "왼쪽", st_right: "오른쪽", st_members: "회원 수", st_activeN: "활동 회원 (90일 내 구매)", st_new90: "최근 90일 가입", st_teamPv: "누적 PV 합계",
  st_trend: "월별 가입 (최근 12개월)", st_attention: "살펴볼 회원", st_idleList: "오래 구매하지 않은 회원", st_newList: "최근 가입한 회원 (환영 인사 하기 좋아요)", st_unverified: "인증 안 된 회원",
  st_growing: "최근 90일 새 회원이 바로 아래에 들어온 회원", st_table: "회원별 숫자", st_search: "이름 또는 회원번호 검색",
  st_name: "이름", st_grade: "등급", st_position: "직급", st_joined: "가입일", st_last: "마지막 구매", st_pv: "누적 PV", st_team: "팀 인원", st_teamActive: "팀 활동", st_teamPvCol: "팀 누적 PV",
  st_never: "구매 기록 없음", st_daysAgo: "일 전", st_more: "펼치기", st_less: "접기", st_prev: "이전", st_next: "다음", st_none: "없어요", st_people: "명",
  st_help: "숫자는 애터미에서 받은 가계도 PDF에서 가져왔어요. 팀 = 그 회원 아래에 있는 모든 사람이에요. 활동 = 기준일 전 90일 안에 구매한 사람이에요.",
  st_noData: "아직 분석할 숫자가 없어요. 가계도 PDF를 올리면 여기에 나와요.",
});
Object.assign(TEXT.en, {
  stats: "Analysis", st_asOf: "Tree PDF as of", st_total: "Members", st_new30: "Joined in last 30 days", st_active: "Bought in last 90 days", st_idle: "No purchase in 90+ days",
  st_legs: "Left vs right", st_left: "Left", st_right: "Right", st_members: "Members", st_activeN: "Active (bought in 90 days)", st_new90: "Joined in last 90 days", st_teamPv: "Total lifetime PV",
  st_trend: "Sign-ups per month (last 12 months)", st_attention: "Members to look at", st_idleList: "Haven't bought in a while", st_newList: "Joined recently (good time to say welcome)", st_unverified: "Not verified",
  st_growing: "New members placed directly under them in the last 90 days", st_table: "Numbers for each member", st_search: "Search name or member number",
  st_name: "Name", st_grade: "Grade", st_position: "Position", st_joined: "Joined", st_last: "Last purchase", st_pv: "Lifetime PV", st_team: "Team", st_teamActive: "Team active", st_teamPvCol: "Team PV",
  st_never: "No purchases", st_daysAgo: " days ago", st_more: "Expand", st_less: "Collapse", st_prev: "Previous page", st_next: "Next page", st_none: "None", st_people: "",
  st_help: "Numbers come from the tree PDF exported from Atomy. Team = everyone below that member. Active = bought within 90 days before the PDF date.",
  st_noData: "No numbers to analyze yet. They show up here after a tree PDF is uploaded.",
});

const DAY = 86400000;
const fmt = (n) => (n == null ? "–" : Number(n).toLocaleString(lang === "ko" ? "ko-KR" : "en-US"));
const asDate = (s) => (s ? new Date(s + "T00:00:00") : null);
const showDate = (s) => { const d = asDate(s); return d && !isNaN(d) ? d.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: "short", day: "numeric" }) : "–"; };

function analyze() {
  const ms = state.members || [];
  const asOfStr = (state.settings && state.settings.tree_stats_as_of) || null;
  const ref = asOfStr ? asDate(asOfStr) : new Date();
  const byId = new Map(ms.map((m) => [m.id, m]));
  const kids = new Map();
  for (const m of ms) if (m.parent_id != null) { if (!kids.has(m.parent_id)) kids.set(m.parent_id, []); kids.get(m.parent_id).push(m); }
  const days = (s) => { const d = asDate(s); return d && !isNaN(d) ? Math.round((ref - d) / DAY) : null; };
  const info = new Map();
  for (const m of ms) {
    const sinceBuy = days(m.last_purchase), sinceJoin = days(m.joined_on);
    info.set(m.id, { m, sinceBuy, sinceJoin, active: sinceBuy != null && sinceBuy <= 90, team: 0, teamActive: 0, teamPv: 0, teamNew90: 0, directNew90: 0 });
  }
  // team numbers: walk each subtree once, children before parents
  const order = []; const roots = ms.filter((m) => m.parent_id == null || !byId.has(m.parent_id));
  const stack = roots.map((r) => r.id);
  while (stack.length) { const id = stack.pop(); order.push(id); for (const k of kids.get(id) || []) stack.push(k.id); }
  for (let i = order.length - 1; i >= 0; i--) {
    const me = info.get(order[i]);
    for (const k of kids.get(order[i]) || []) {
      const c = info.get(k.id);
      me.team += 1 + c.team; me.teamActive += (c.active ? 1 : 0) + c.teamActive;
      me.teamPv += (k.total_pv || 0) + c.teamPv; me.teamNew90 += (c.sinceJoin != null && c.sinceJoin <= 90 ? 1 : 0) + c.teamNew90;
      if (c.sinceJoin != null && c.sinceJoin <= 90) me.directNew90++;
    }
  }
  const root = roots[0] || null;
  const legs = {};
  if (root) for (const k of kids.get(root.id) || []) {
    const c = info.get(k.id), side = k.leg === "right" ? "right" : "left";
    legs[side] = { top: k, members: 1 + c.team, active: (c.active ? 1 : 0) + c.teamActive, pv: (k.total_pv || 0) + c.teamPv, new90: (c.sinceJoin != null && c.sinceJoin <= 90 ? 1 : 0) + c.teamNew90, ids: new Set() };
    const st = [k.id]; while (st.length) { const id = st.pop(); legs[side].ids.add(id); for (const x of kids.get(id) || []) st.push(x.id); }
  }
  return { ms, info, root, legs, asOfStr, hasData: ms.some((m) => m.last_purchase || m.total_pv != null) };
}

// Lists show a short preview; "+" opens them 10 at a time with page buttons, "−" closes them again.
const PAGE = 10;
function toggle(onChange) {
  let open = false;
  const b = h("button", { class: "sttoggle", type: "button" }, "+");
  const set = () => { b.textContent = open ? "−" : "+"; b.title = b.ariaLabel = open ? T("st_less") : T("st_more"); };
  b.onclick = () => { open = !open; set(); onChange(open); };
  set();
  return b;
}
function pager(box, total, page, go) {
  const pages = Math.ceil(total / PAGE);
  if (pages <= 1) { box.replaceChildren(); return; }
  const btn = (txt, n, label) => { const b = h("button", { class: "small", type: "button" }, txt); b.ariaLabel = label; b.disabled = n < 0 || n >= pages; b.onclick = () => go(n); return b; };
  box.replaceChildren(btn("‹", page - 1, T("st_prev")), h("span", {}, `${page + 1} / ${pages}`), btn("›", page + 1, T("st_next")));
}

function renderStats() {
  const main = $("#main"); main.classList.add("wide");
  const A = analyze();
  main.append(h("h2", {}, T("stats")));
  if (!A.hasData) { main.append(h("p", { class: "muted" }, T("st_noData"))); return; }
  const all = [...A.info.values()].filter((x) => x.m !== A.root);
  main.append(h("p", { class: "muted small" }, (A.asOfStr ? `${T("st_asOf")}: ${showDate(A.asOfStr)}. ` : "") + T("st_help")));

  // 1) summary cards
  const n30 = all.filter((x) => x.sinceJoin != null && x.sinceJoin <= 30).length;
  const act = all.filter((x) => x.active).length;
  // idle = no purchase in 90 days, not counting people who only just joined
  const idle = all.filter((x) => !x.active && (x.sinceJoin == null || x.sinceJoin > 30));
  main.append(h("div", { class: "stcards" },
    [[T("st_total"), all.length], [T("st_new30"), n30], [T("st_active"), act], [T("st_idle"), idle.length]].map(([k, v]) =>
      h("div", { class: "stcard" }, h("div", { class: "stnum" }, fmt(v)), h("div", { class: "muted small" }, k)))));

  // 2) left vs right
  const L = A.legs.left, R = A.legs.right;
  if (L || R) {
    const row = (label, f, money) => {
      const a = L ? f(L) : 0, b = R ? f(R) : 0, tot = a + b || 1;
      return h("div", { class: "stleg" }, h("div", { class: "stleglabel" }, label),
        h("div", { class: "stlegbar" }, h("span", { class: "l", style: `width:${(a / tot) * 100}%` }, fmt(a)), h("span", { class: "r", style: `width:${(b / tot) * 100}%` }, fmt(b))));
    };
    main.append(h("div", { class: "card" }, h("h3", {}, T("st_legs")),
      h("div", { class: "stleghead" }, h("span", { class: "l" }, "◀ " + T("st_left") + (L ? ` (${L.top.name})` : "")), h("span", { class: "r" }, (R ? `(${R.top.name}) ` : "") + T("st_right") + " ▶")),
      row(T("st_members"), (x) => x.members), row(T("st_activeN"), (x) => x.active), row(T("st_new90"), (x) => x.new90), row(T("st_teamPv"), (x) => x.pv)));
  }

  // 3) sign-ups per month, last 12 months, split left / right
  const ref = A.asOfStr ? asDate(A.asOfStr) : new Date();
  const months = []; for (let i = 11; i >= 0; i--) { const d = new Date(ref.getFullYear(), ref.getMonth() - i, 1); months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`); }
  const cnt = Object.fromEntries(months.map((k) => [k, { l: 0, r: 0 }]));
  for (const x of all) { const k = (x.m.joined_on || "").slice(0, 7); if (cnt[k]) cnt[k][R && R.ids.has(x.m.id) ? "r" : "l"]++; }
  const max = Math.max(1, ...months.map((k) => cnt[k].l + cnt[k].r));
  main.append(h("div", { class: "card" }, h("h3", {}, T("st_trend")),
    h("div", { class: "sttrend" }, months.map((k) => {
      const c = cnt[k], tot = c.l + c.r;
      return h("div", { class: "stcol", title: `${k}: ${tot} (${T("st_left")} ${c.l} / ${T("st_right")} ${c.r})` },
        h("div", { class: "stcolnum" }, tot ? String(tot) : ""),
        h("div", { class: "stcolbar" }, h("i", { class: "r", style: `height:${(c.r / max) * 100}%` }), h("i", { class: "l", style: `height:${(c.l / max) * 100}%` })),
        h("div", { class: "stcolm" }, new Date(Number(k.slice(0, 4)), Number(k.slice(5)) - 1, 1).toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { month: "short" })),
        h("div", { class: "stcoly" }, k === months[0] || k.endsWith("-01") ? k.slice(0, 4) : ""));
    })),
    h("div", { class: "muted small stkey" }, h("i", { class: "l" }), T("st_left"), " ", h("i", { class: "r" }), T("st_right"))));

  // 4) members to look at
  const person = (x, extra) => h("div", { class: "item" }, h("div", { class: "main" }, h("div", { style: "font-weight:600" }, x.m.name),
    h("div", { class: "muted small" }, [x.m.member_number, x.m.grade, extra].filter(Boolean).join(" · "))));
  const listCard = (title, arr, extra, limit = 8) => {
    const box = h("div", { class: "list" });
    const pg = h("div", { class: "stpager" });
    let open = false, page = 0;
    const draw = () => {
      const rows = open ? arr.slice(page * PAGE, page * PAGE + PAGE) : arr.slice(0, limit);
      box.replaceChildren(...rows.map((x) => person(x, extra(x))));
      pager(pg, open ? arr.length : 0, page, (n) => { page = n; draw(); });
    };
    draw();
    const head = h("h3", { class: "sthead" }, h("span", {}, `${title} (${arr.length}${T("st_people")})`),
      arr.length > limit ? toggle((o) => { open = o; page = 0; draw(); }) : null);
    return h("div", { class: "card" }, head, arr.length ? box : h("p", { class: "muted" }, T("st_none")), pg);
  };
  const lastTxt = (x) => (x.sinceBuy == null ? `${T("st_never")} · ${T("st_joined")}: ${showDate(x.m.joined_on)}` : `${T("st_last")}: ${showDate(x.m.last_purchase)} (${x.sinceBuy}${T("st_daysAgo")})`);
  main.append(h("h3", { class: "sth" }, T("st_attention")));
  main.append(listCard(T("st_idleList"), idle.sort((a, b) => (b.sinceBuy ?? b.sinceJoin ?? 0) - (a.sinceBuy ?? a.sinceJoin ?? 0)), lastTxt));
  main.append(listCard(T("st_newList"), all.filter((x) => x.sinceJoin != null && x.sinceJoin <= 30).sort((a, b) => a.sinceJoin - b.sinceJoin), (x) => `${T("st_joined")}: ${showDate(x.m.joined_on)}`));
  main.append(listCard(T("st_growing"), all.filter((x) => x.directNew90 > 0).sort((a, b) => b.directNew90 - a.directNew90 || b.team - a.team), (x) => `+${x.directNew90} · ${T("st_team")} ${fmt(x.team)}`, 5));
  main.append(listCard(T("st_unverified"), all.filter((x) => x.m.verified === 0), (x) => `${T("st_joined")}: ${showDate(x.m.joined_on)}`, 5));

  // 5) per-member table
  const cols = [
    ["name", T("st_name"), (x) => x.m.name, (x) => x.m.name],
    ["grade", T("st_grade"), (x) => x.m.grade || "", (x) => x.m.grade || ""],
    ["joined", T("st_joined"), (x) => x.m.joined_on || "", (x) => showDate(x.m.joined_on)],
    ["last", T("st_last"), (x) => (x.sinceBuy == null ? -1e9 : -x.sinceBuy), (x) => (x.sinceBuy == null ? T("st_never") : showDate(x.m.last_purchase))],
    ["pv", T("st_pv"), (x) => x.m.total_pv || 0, (x) => fmt(x.m.total_pv)],
    ["team", T("st_team"), (x) => x.team, (x) => fmt(x.team)],
    ["teamActive", T("st_teamActive"), (x) => x.teamActive, (x) => fmt(x.teamActive)],
    ["teamPv", T("st_teamPvCol"), (x) => x.teamPv, (x) => fmt(x.teamPv)],
  ];
  state.stSort = state.stSort || { key: "team", dir: -1 };
  state.stQ = state.stQ || "";
  let open = false, page = 0;
  const pg = h("div", { class: "stpager" });
  const tbody = h("tbody");
  const head = h("tr");
  const search = h("input", { type: "search", placeholder: T("st_search"), value: state.stQ, oninput: (e) => { state.stQ = e.target.value; page = 0; draw(); } });
  const draw = () => {
    head.replaceChildren(...cols.map(([k, label]) => h("th", { class: state.stSort.key === k ? "on" : "", onclick: () => { state.stSort = { key: k, dir: state.stSort.key === k ? -state.stSort.dir : (k === "name" || k === "grade" ? 1 : -1) }; draw(); } },
      label + (state.stSort.key === k ? (state.stSort.dir > 0 ? " ▲" : " ▼") : ""))));
    const q = state.stQ.trim().toLowerCase();
    const get = cols.find((c) => c[0] === state.stSort.key)[2];
    const rows = all.filter((x) => !q || x.m.name.toLowerCase().includes(q) || (x.m.member_number || "").includes(q))
      .sort((a, b) => { const va = get(a), vb = get(b); return (typeof va === "string" ? va.localeCompare(vb) : va - vb) * state.stSort.dir; });
    const shown = open ? rows.slice(page * PAGE, page * PAGE + PAGE) : rows.slice(0, PAGE);
    tbody.replaceChildren(...shown.map((x) => h("tr", {}, cols.map(([k, , , show]) => h("td", { class: k }, show(x))))));
    pager(pg, open ? rows.length : 0, page, (n) => { page = n; draw(); });
  };
  main.append(h("div", { class: "card" }, h("h3", { class: "sthead" }, h("span", {}, `${T("st_table")} (${all.length}${T("st_people")})`), toggle((o) => { open = o; page = 0; draw(); })), search,
    h("div", { class: "sttablewrap" }, h("table", { class: "sttable" }, h("thead", {}, head), tbody)), pg));
  draw();
}

// app.js picks the page with renderTree for any tab it doesn't know, so send the new tab here.
const renderTreeOrig = renderTree;
renderTree = function (...args) { return state.tab === "stats" ? renderStats() : renderTreeOrig.apply(this, args); };
})();
