// "Near Suwanee" seminar region for the Calendar tab (loaded after app.js, before its first render).
// Atomy has no region for one area, so "GA" is our own region: it asks Atomy for the US seminars
// and keeps only the ones held in Georgia (titles look like "[Duluth, GA] One Day Seminar (EN)").
// TODO: fold this file into app.js the next time app.js is redeployed.
(() => {
const NEAR = "GA", NEAR_STATE = "GA";
SEM_REGIONS.unshift([NEAR, "조지아 (수와니 근처)", "Georgia (near Suwanee)"]);
SEM_COLORS[NEAR] = "#f4511e";
const inState = (title) => { const m = /\[([^\]]+),\s*([A-Z]{2})\s*\]/.exec(title || ""); return !!m && m[2] === NEAR_STATE; };
const apiOrig = api;
api = async function (path, opts) {
  const m = /^seminars(\/day)?\?(.*)$/.exec(path);
  if (m) {
    const q = new URLSearchParams(m[2]);
    if (q.get("region") === NEAR) {
      q.set("region", "US");
      const list = await apiOrig(`seminars${m[1] || ""}?${q}`, opts);
      return Array.isArray(list) ? list.filter((x) => inState(x.title || x.name)) : list;
    }
  }
  return apiOrig(path, opts);
};
// Show the nearby seminars on their own the first time (Jonathan's ask, Dec 2026). Other regions can be added back with "지역 추가".
if (!localStorage.getItem("dash-sem-near")) {
  localStorage.setItem("dash-sem-near", "1");
  state.semRegions = [NEAR];
  localStorage.setItem("dash-sem-regions", JSON.stringify(state.semRegions));
}
})();
