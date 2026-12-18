// Mom's Google Calendar inside the dashboard (Jonathan, Dec 17 2026): see, add and delete events here,
// saved straight into her Google Calendar through the worker's /api/gcal endpoints.
Object.assign(TEXT.ko, { gc_connect: "구글 캘린더 연결하기", gc_connectHelp: "한 번만 연결하면 여기서 만든 일정이 바로 엄마 구글 캘린더(아이폰 포함)에 저장돼요.", gc_notReady: "구글 연결 설정이 아직 끝나지 않았어요.", gc_connected: "연결된 캘린더", gc_disconnect: "연결 끊기", gc_disconnectQ: "구글 캘린더 연결을 끊을까요? 일정은 지워지지 않아요.", gc_title: "제목", gc_date: "날짜", gc_allDay: "하루 종일", gc_start: "시작", gc_end: "끝", gc_where: "장소", gc_notes: "메모", gc_save: "저장", gc_cancel: "취소", gc_delete: "삭제", gc_deleteQ: "이 일정을 지울까요?", gc_openG: "구글에서 보기", gc_none: "이번 달 일정이 없어요.", gc_saved: "✓ 구글 캘린더에 저장했어요", gc_err: "구글 캘린더에 연결하지 못했어요. 잠시 후 다시 해주세요.", gc_broken: "구글 연결이 끊겼어요. 다시 연결해주세요.", gc_ok: "✓ 구글 캘린더가 연결됐어요", gc_fail: "연결하지 못했어요. 다시 해주세요.", gc_loading: "불러오는 중…" });
Object.assign(TEXT.en, { gc_connect: "Connect Google Calendar", gc_connectHelp: "Connect once and events you make here go straight into Mom's Google Calendar (and her iPhone).", gc_notReady: "The Google connection isn't set up yet.", gc_connected: "Connected calendar", gc_disconnect: "Disconnect", gc_disconnectQ: "Disconnect Google Calendar? Your events stay.", gc_title: "Title", gc_date: "Date", gc_allDay: "All day", gc_start: "Start", gc_end: "End", gc_where: "Place", gc_notes: "Notes", gc_save: "Save", gc_cancel: "Cancel", gc_delete: "Delete", gc_deleteQ: "Delete this event?", gc_openG: "Open in Google", gc_none: "No events this month.", gc_saved: "✓ Saved to Google Calendar", gc_err: "Couldn't reach Google Calendar. Try again in a moment.", gc_broken: "The Google connection stopped working. Please connect again.", gc_ok: "✓ Google Calendar connected", gc_fail: "Couldn't connect. Please try again.", gc_loading: "Loading…" });

state.gcal = null; state.gcMonth = null;
const gcTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
const gcLoc = () => (lang === "ko" ? "ko-KR" : "en-US");
async function gcStatus(force) { if (!state.gcal || force) { try { state.gcal = await api("gcal/status"); } catch { state.gcal = { connected: false, ready: false }; } } return state.gcal; }

// Coming back from Google's sign-in page.
(() => {
  const r = new URLSearchParams(location.search).get("gcal"); if (!r) return;
  history.replaceState(null, "", location.pathname);
  state.tab = "calendar"; state.calView = "mine"; localStorage.setItem("dash-tab", "calendar"); localStorage.setItem("dash-cal-view", "mine");
  setTimeout(() => toast(T(r === "ok" ? "gc_ok" : "gc_fail")), 1500);
})();

const renderCalendarBefore = renderCalendar;
renderCalendar = function (...args) {
  if (state.calView === "sem") return renderCalendarBefore.apply(this, args);
  const main = $("#main"); main.classList.add("wide");
  const holder = h("div", {}, h("p", { class: "muted" }, T("gc_loading")));
  main.append(holder);
  gcStatus().then((g) => {
    if (state.tab !== "calendar" || state.calView === "sem" || !holder.isConnected) return;
    if (!g.connected) {
      holder.remove();
      renderCalendarBefore.apply(this, args); // the old Google embed view
      main.prepend(h("div", { class: "card gcbanner" },
        h("div", { style: "flex:1" }, h("b", {}, g.broken ? T("gc_broken") : T("gc_connectHelp"))),
        g.ready ? h("a", { class: "btn primary", href: "/api/gcal/connect" }, "🔗 " + T("gc_connect")) : h("span", { class: "muted small" }, T("gc_notReady"))));
      return;
    }
    holder.remove(); gcMonthView(main, g);
  });
};

function gcSeg() {
  return h("div", { class: "seg" }, [["mine", "myCal"], ["sem", "seminars"]].map(([v, k]) =>
    h("button", { class: state.calView === v ? "on" : "", onclick: () => { state.calView = v; localStorage.setItem("dash-cal-view", v); render(); } }, T(k))));
}
const evDay = (e) => (e.start.date || e.start.dateTime.slice(0, 10));
const evTime = (e) => e.start.date ? T("allDay") : new Date(e.start.dateTime).toLocaleTimeString(gcLoc(), { hour: "numeric", minute: "2-digit" }) + "–" + new Date(e.end.dateTime).toLocaleTimeString(gcLoc(), { hour: "numeric", minute: "2-digit" });

async function gcMonthView(main, g) {
  if (!state.gcMonth) { const n = new Date(); state.gcMonth = new Date(n.getFullYear(), n.getMonth(), 1); }
  const m = state.gcMonth, first = new Date(m), next = new Date(m.getFullYear(), m.getMonth() + 1, 1);
  const go = (k) => { state.gcMonth = k === 0 ? null : new Date(m.getFullYear(), m.getMonth() + k, 1); render(); };
  const body = h("div", {}, h("p", { class: "muted" }, T("gc_loading")));
  main.append(
    h("div", { class: "row", style: "margin-bottom:8px;flex-wrap:wrap" }, h("h2", {}, T("calendar")), gcSeg(), h("span", { class: "spacer" }),
      h("a", { class: "btn small", href: "https://calendar.google.com/calendar/r", target: "_blank" }, T("openGcal")),
      h("button", { class: "small primary", onclick: () => gcEdit(null) }, "+ " + T("newEvent"))),
    h("div", { class: "row semnav" },
      h("button", { class: "small", onclick: () => go(-1), "aria-label": "previous month" }, "‹"),
      h("b", {}, m.toLocaleDateString(gcLoc(), { year: "numeric", month: "long" })),
      h("button", { class: "small", onclick: () => go(1), "aria-label": "next month" }, "›"), h("button", { class: "small ghost", onclick: () => go(0) }, T("thisMonth")),
      h("span", { class: "spacer" }),
      h("span", { class: "muted small" }, `${T("gc_connected")}: ${g.calendar || "Google"} · `),
      h("button", { class: "small ghost", onclick: async () => { if (!confirm(T("gc_disconnectQ"))) return; await api("gcal/disconnect", { method: "POST" }); await gcStatus(true); render(); } }, T("gc_disconnect"))),
    body);
  let data;
  try { data = await api(`gcal/events?from=${encodeURIComponent(first.toISOString())}&to=${encodeURIComponent(next.toISOString())}`); }
  catch (e) { if (state.gcMonth !== m && state.gcMonth) return; await gcStatus(true); if (!state.gcal.connected) return render(); body.replaceChildren(h("p", { class: "muted" }, T("gc_err"))); return; }
  if (state.tab !== "calendar" || state.calView === "sem" || (state.gcMonth || null) !== (m || null) || !body.isConnected) return;
  const byDay = {};
  for (const e of data.items) {
    // Multi-day events show on each day they cover in this month.
    const s = new Date(evDay(e) + "T12:00:00"), endKey = e.end.date ? e.end.date : e.end.dateTime.slice(0, 10);
    for (let d = new Date(s); ymd(d) < endKey || ymd(d) === evDay(e); d.setDate(d.getDate() + 1)) { if (d >= first && d < next) (byDay[ymd(d)] ||= []).push(e); if (!e.end.date && ymd(d) === endKey) break; }
  }
  const grid = h("div", { class: "semgrid gcgrid" });
  const wk = lang === "ko" ? ["일","월","화","수","목","금","토"] : ["Su","Mo","Tu","We","Th","Fr","Sa"];
  wk.forEach((w) => grid.append(h("div", { class: "semwk" }, w)));
  for (let i = 0; i < first.getDay(); i++) grid.append(h("div"));
  const today = ymd(new Date());
  for (let d = new Date(first); d < next; d.setDate(d.getDate() + 1)) {
    const key = ymd(d), items = byDay[key] || [];
    grid.append(h("button", { class: "semday gcday" + (items.length ? " has" : "") + (key === today ? " today" : ""),
      onclick: () => items.length ? document.getElementById("gc-" + key)?.scrollIntoView({ behavior: "smooth", block: "start" }) : gcEdit(null, key) },
      h("span", {}, String(d.getDate())),
      ...items.slice(0, 2).map((e) => h("i", { class: "gcchip" }, e.title || "—")), items.length > 2 ? h("i", { class: "gcmore" }, `+${items.length - 2}`) : null));
  }
  const days = Object.keys(byDay).sort().map((key) => h("section", { class: "semdate", id: "gc-" + key },
    h("h3", {}, new Date(key + "T12:00:00").toLocaleDateString(gcLoc(), { month: "long", day: "numeric", weekday: "short" })),
    ...byDay[key].map((e) => h("button", { class: "gcitem", onclick: () => gcShow(e) }, h("span", { class: "semtime" }, evTime(e)), h("span", { class: "semtitle" }, e.title || "—"), e.location ? h("span", { class: "muted small" }, "📍 " + e.location) : null))));
  body.replaceChildren(grid, ...(days.length ? days : [h("p", { class: "muted" }, T("gc_none"))]));
}

function gcDialog(content) {
  const dlg = h("dialog", { class: "stdlg", onclick: (e) => { if (e.target === dlg) dlg.close(); }, onclose: () => dlg.remove() });
  dlg.append(h("div", { class: "stdlg-in" }, ...content(dlg)));
  document.body.append(dlg); dlg.showModal(); return dlg;
}
function gcShow(e) {
  gcDialog((dlg) => [
    h("h2", { style: "margin-top:0" }, e.title || "—"),
    h("p", {}, new Date(evDay(e) + "T12:00:00").toLocaleDateString(gcLoc(), { year: "numeric", month: "long", day: "numeric", weekday: "short" }) + " · " + evTime(e)),
    e.location ? h("p", {}, "📍 ", h("a", { href: "https://maps.google.com/?q=" + encodeURIComponent(e.location), target: "_blank" }, e.location)) : null,
    e.description ? h("p", { style: "white-space:pre-wrap" }, e.description) : null,
    h("div", { class: "row", style: "margin-top:12px" },
      h("button", { class: "small danger", onclick: async () => { if (!confirm(T("gc_deleteQ"))) return; await api("gcal/events/" + encodeURIComponent(e.id), { method: "DELETE" }); dlg.close(); toast("✓"); render(); } }, T("gc_delete")),
      e.link ? h("a", { class: "btn small", href: e.link, target: "_blank" }, T("gc_openG")) : null,
      h("span", { class: "spacer" }), h("button", { class: "small", onclick: () => dlg.close() }, T("st_close") || "OK")),
  ].filter(Boolean));
}
function gcEdit(_, day) {
  const f = {
    title: h("input", { required: true, placeholder: T("gc_title") }),
    date: h("input", { type: "date", value: day || ymd(new Date()), required: true }),
    allDay: h("input", { type: "checkbox" }),
    start: h("input", { type: "time", value: "10:00" }), end: h("input", { type: "time", value: "11:00" }),
    where: h("input", { placeholder: T("gc_where") }), notes: h("textarea", { rows: 3, placeholder: T("gc_notes") }),
  };
  const times = h("div", { class: "row" }, h("label", { class: "inline" }, T("gc_start"), f.start), h("label", { class: "inline" }, T("gc_end"), f.end));
  f.allDay.onchange = () => { times.hidden = f.allDay.checked; };
  f.start.onchange = () => { const [hh, mm] = f.start.value.split(":").map(Number); if (f.end.value <= f.start.value) f.end.value = `${String(Math.min(23, hh + 1)).padStart(2, "0")}:${String(mm).padStart(2, "0")}`; };
  gcDialog((dlg) => {
    const save = h("button", { class: "primary", type: "submit" }, T("gc_save"));
    const form = h("form", { class: "gcform", onsubmit: async (ev) => {
      ev.preventDefault(); if (!f.title.value.trim()) return f.title.focus();
      const d = f.date.value; let start, end;
      if (f.allDay.checked) { const n = new Date(d + "T12:00:00"); n.setDate(n.getDate() + 1); start = { date: d }; end = { date: ymd(n) }; }
      else { start = { dateTime: `${d}T${f.start.value}:00`, timeZone: gcTz }; end = { dateTime: `${d}T${(f.end.value > f.start.value ? f.end.value : f.start.value)}:00`, timeZone: gcTz }; }
      save.disabled = true;
      try { await api("gcal/events", { method: "POST", body: { title: f.title.value.trim(), start, end, location: f.where.value.trim(), description: f.notes.value.trim() } }); dlg.close(); toast(T("gc_saved")); const n = new Date(d + "T12:00:00"); state.gcMonth = new Date(n.getFullYear(), n.getMonth(), 1); render(); }
      catch { save.disabled = false; toast(T("gc_err")); }
    } },
      h("h2", { style: "margin-top:0" }, T("newEvent")),
      f.title, h("div", { class: "row" }, h("label", { class: "inline" }, T("gc_date"), f.date), h("label", { class: "inline" }, f.allDay, T("gc_allDay"))),
      times, f.where, f.notes,
      h("div", { class: "row" }, h("span", { class: "spacer" }), h("button", { type: "button", onclick: () => dlg.close() }, T("gc_cancel")), save));
    setTimeout(() => f.title.focus(), 50);
    return [form];
  });
}

// Seminar "add to my calendar" buttons save straight into her calendar once it's connected.
document.addEventListener("click", async (e) => {
  const a = e.target instanceof Element && e.target.closest('a[href^="https://calendar.google.com/calendar/render?"]');
  if (!a || !(state.gcal && state.gcal.connected)) return;
  e.preventDefault();
  const q = new URL(a.href).searchParams, [s, en] = (q.get("dates") || "").split("/");
  const iso = (x) => x && `${x.slice(0, 4)}-${x.slice(4, 6)}-${x.slice(6, 8)}T${x.slice(9, 11) || "00"}:${x.slice(11, 13) || "00"}:00`;
  if (!s) return;
  try { await api("gcal/events", { method: "POST", body: { title: q.get("text") || "Atomy", start: { dateTime: iso(s), timeZone: gcTz }, end: { dateTime: iso(en || s), timeZone: gcTz }, location: q.get("location") || "", description: q.get("details") || "" } }); toast(T("gc_saved")); }
  catch { toast(T("gc_err")); }
}, true);
