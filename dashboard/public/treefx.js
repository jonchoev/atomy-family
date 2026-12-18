// Tree tweaks (Jonathan, Dec 17 2026):
// 1) Pointing at names in the list no longer lights them up on the tree; only clicking one does.
// 2) "Full screen" view of the tree, with a small search list floating on its left.
Object.assign(TEXT.ko, { bigTree: "⛶ 크게 보기", smallTree: "✕ 작게 보기" });
Object.assign(TEXT.en, { bigTree: "⛶ Full screen", smallTree: "✕ Exit full screen" });

// app.js lights up a tree box when the mouse enters a list name. Stop those events before they get there.
for (const type of ["mouseenter", "mouseleave"])
  document.addEventListener(type, (e) => { if (e.target instanceof Element && e.target.matches(".namelist .nl")) e.stopImmediatePropagation(); }, true);

state.treeBig = false;
const renderTreeBefore = renderTree;
renderTree = function (...args) {
  const out = renderTreeBefore.apply(this, args);
  const wrap = document.querySelector("#main .dwrap");
  if (!wrap) return out;
  const controls = wrap.querySelector(".dcontrols"), canvas = wrap.querySelector(".dcanvas"), side = wrap.querySelector(".dside");
  if (!controls || !canvas) return out;
  const btn = h("button", { class: "small" + (state.treeBig ? "" : " primary"), onclick: () => { state.treeBig = !state.treeBig; state.dFit = state.treeBig; render(); } }, T(state.treeBig ? "smallTree" : "bigTree"));
  controls.append(btn);
  if (state.treeBig) {
    wrap.classList.add("dbig");
    // The page area can be transformed by the scroll effect, so the full-screen view lives directly in <body>.
    const layer = h("div", { id: "treebig" }); document.body.append(layer); layer.append(wrap);
    requestAnimationFrame(() => fitNames(layer));
    // Float the search + list over the left side of the tree.
    const stage = h("div", { class: "dstage" });
    canvas.replaceWith(stage); stage.append(canvas);
    if (side) stage.append(side);
  }
  return out;
};
// Leaving the full-screen view (or the tab) removes it again.
const renderBeforeTreeFx = render;
render = function (...args) { document.getElementById("treebig")?.remove(); return renderBeforeTreeFx.apply(this, args); };
addEventListener("keydown", (e) => { if (e.key === "Escape" && state.treeBig && document.querySelector(".dwrap.dbig") && !document.querySelector("dialog[open]")) { state.treeBig = false; render(); } });
