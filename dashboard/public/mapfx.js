// Extras for the News tab (loaded after app.js, before app.js's first render).
// TODO: fold this file into app.js the next time app.js is redeployed.

// News list: show only the news in the page's language (Korean news in Korean mode, English news in English mode).
// This replaces app.js's renderNews, which showed both lists.
TEXT.ko.newsFrom = "Google 뉴스에서 '애터미'로 찾은 한국 기사예요.";
TEXT.en.newsFrom = "English articles found on Google News for “Atomy”.";
TEXT.ko.moreNews = "뉴스 더 보기"; TEXT.en.moreNews = "See more news";
TEXT.ko.lessNews = "접기"; TEXT.en.lessNews = "Show less";
const NEWS_SHOWN = 6; // articles shown before "See more news"
renderNews = async function () {
  const main = $("#main");
  const box = h("div", {}, h("p", { class: "muted" }, "…"));
  main.append(h("div", { class: "row", style: "margin-bottom:8px" }, h("h2", {}, T("news")), h("span", { class: "spacer" }),
    h("button", { class: "small", onclick: () => { state.news = null; state.newsFresh = true; render(); } }, "↻ " + T("refresh"))),
    h("p", { class: "muted small" }, T("newsFrom")), box);
  if (!state.news) { const fresh = state.newsFresh; state.newsFresh = false; state.news = await api("news" + (fresh ? "?fresh=1" : "")).catch(() => ({})); }
  if (state.tab !== "news") return;
  box.innerHTML = "";
  const when = (d) => { const t = new Date(d); return isNaN(t) ? "" : t.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", { month: "short", day: "numeric" }); };
  const items = (state.news && state.news[lang]) || [];
  const shown = state.newsAll ? items : items.slice(0, NEWS_SHOWN);
  if (items.length) box.append(h("div", { class: "list" }, shown.map((n) => h("a", { class: "item newsitem", href: n.link, target: "_blank", rel: "noopener" },
    h("div", { class: "main" }, h("div", { style: "font-weight:600" }, n.title), h("div", { class: "muted small" }, [n.source, when(n.date)].filter(Boolean).join(" · ")))))));
  else box.append(h("p", { class: "muted" }, T("noNews")));
  if (items.length > NEWS_SHOWN) box.append(h("p", { style: "text-align:center;margin-top:14px" },
    h("button", { onclick: () => { const collapsing = state.newsAll; state.newsAll = !state.newsAll; render(); if (collapsing) scrollTo({ top: 0, behavior: "instant" }); } }, state.newsAll ? "▲ " + T("lessNews") : "▼ " + T("moreNews") + ` (${items.length - NEWS_SHOWN})`)));
  box.append(h("p", { style: "text-align:center;margin-top:24px" }, h("button", { class: "small", onclick: () => $("#mapzone").scrollIntoView({ behavior: "smooth" }) }, T("seeMap"))));
};

// Scroll effect for the News tab.
// Also draws the section bar on the right (News / Map).
(() => {
// Always open at the top (with the news), instead of the browser jumping back to where you last were.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
// As the map scrolls into view: fade the news, zoom the background map in and bring the world map forward.
// Scrolling back up reverses it.
let mapFxQueued = false;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeInOut = (t) => t * t * (3 - 2 * t);
const easeOutBack = (t) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
// Section bar on the right (like Atomy's site): shows which part you're on, click to jump there.
const NAV = { ko: { news: "뉴스", map: "지도" }, en: { news: "News", map: "Map" } };
let mapEnd = 0;
const nav = document.createElement("nav");
nav.id = "secnav"; nav.hidden = true;
for (const k of ["news", "map"]) {
  const b = document.createElement("button");
  b.type = "button"; b.dataset.k = k;
  b.addEventListener("click", () => scrollTo({ top: k === "news" ? 0 : mapEnd, behavior: "smooth" }));
  nav.append(b);
}
document.body.append(nav);
function updateNav(p) {
  const L = NAV[document.documentElement.lang === "en" ? "en" : "ko"];
  for (const b of nav.children) {
    const k = b.dataset.k;
    if (b.textContent !== L[k]) { b.textContent = L[k]; b.setAttribute("aria-label", L[k]); }
    const on = (k === "map") === (p >= 0.5);
    b.classList.toggle("on", on);
    if (on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  }
}
function mapFx() {
  mapFxQueued = false;
  const z = document.getElementById("mapzone"), bg = document.getElementById("bgfx"), main = document.getElementById("main");
  nav.hidden = z.hidden;
  if (z.hidden) { bg.style.transform = bg.style.filter = main.style.opacity = main.style.transform = main.style.minHeight = ""; return; }
  // Keep the map section below the first screen, even while the news is still loading or failed to load.
  main.style.minHeight = "calc(100vh - 150px)";
  // Progress is tied to how far you have scrolled, so the top of the page always shows the news,
  // even on a tall screen where the map is already peeking in at the bottom.
  const zoneTop = z.getBoundingClientRect().top + scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const end = Math.min(zoneTop, maxScroll), start = Math.max(0, Math.min(end - innerHeight, end * 0.5));
  const p = end <= 0 ? 0 : clamp01((scrollY - start) / Math.max(1, end - start));
  mapEnd = end; updateNav(p);
  // 1) the news slides up and away
  const out = easeInOut(clamp01(p / 0.6));
  main.style.opacity = String(1 - out);
  main.style.transform = out ? `translateY(${-out * 140}px) scale(${1 - out * 0.12})` : "";
  main.style.pointerEvents = out > 0.9 ? "none" : "";
  // 2) the background map zooms in
  const zoom = easeInOut(clamp01(p / 0.8));
  bg.style.transform = `scale(${1 + zoom * 1.6})`;
  bg.style.filter = zoom ? `blur(${(zoom * 3).toFixed(2)}px) brightness(${1 - zoom * 0.12})` : "";
  // 3) the map features pop up to the front, one after another
  [...z.children].forEach((el, i) => {
    const t = clamp01((p - 0.5 - i * 0.07) / 0.3);
    el.style.opacity = String(t);
    el.style.transform = `translateY(${(1 - t) * 40}px) scale(${0.6 + 0.4 * easeOutBack(t)})`;
  });
}
addEventListener("scroll", () => { if (!mapFxQueued) { mapFxQueued = true; requestAnimationFrame(mapFx); } }, { passive: true });
addEventListener("resize", () => requestAnimationFrame(mapFx));
// The news loads after the page, which moves the map down: recheck whenever the page height changes.
// app.js rebuilds the map section's contents; style the new pieces right away so they never flash.
new MutationObserver(() => mapFx()).observe(document.getElementById("mapzone"), { childList: true });
// Relabel the section bar when the language is switched.
new MutationObserver(() => mapFx()).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
new ResizeObserver(() => { if (!mapFxQueued) { mapFxQueued = true; requestAnimationFrame(mapFx); } }).observe(document.body);
requestAnimationFrame(mapFx);
})();
