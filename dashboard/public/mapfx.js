// Scroll effect for the News tab (loaded after app.js).
// app.js still has an older scroll handler that only fades the news; this one runs after it and takes over.
(() => {
// Always open at the top (with the news), instead of the browser jumping back to where you last were.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
// As the map scrolls into view: fade the news, zoom the background map in and bring the world map forward.
// Scrolling back up reverses it.
let mapFxQueued = false;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeInOut = (t) => t * t * (3 - 2 * t);
const easeOutBack = (t) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
function mapFx() {
  mapFxQueued = false;
  const z = document.getElementById("mapzone"), bg = document.getElementById("bgfx"), main = document.getElementById("main");
  if (z.hidden) { bg.style.transform = bg.style.filter = main.style.opacity = main.style.transform = main.style.minHeight = ""; return; }
  // Keep the map section below the first screen, even while the news is still loading or failed to load.
  main.style.minHeight = "calc(100vh - 150px)";
  // Progress is tied to how far you have scrolled, so the top of the page always shows the news,
  // even on a tall screen where the map is already peeking in at the bottom.
  const zoneTop = z.getBoundingClientRect().top + scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const end = Math.min(zoneTop, maxScroll), start = Math.max(0, Math.min(end - innerHeight, end * 0.5));
  const p = end <= 0 ? 0 : clamp01((scrollY - start) / Math.max(1, end - start));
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
new ResizeObserver(() => { if (!mapFxQueued) { mapFxQueued = true; requestAnimationFrame(mapFx); } }).observe(document.body);
requestAnimationFrame(mapFx);
})();
