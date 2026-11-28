// HomeCents bootstrap: the smallest possible first load.
// index.html fetches only this file and style.css up front; the ledger,
// views, charts and tools arrive a moment later through a literal dynamic
// import, so the Totals first-load line stays small by design.
import('./app.js').then((m) => m.start()).catch((err) => {
  const app = document.getElementById('app');
  if (app) app.innerHTML = '<p class="loaderror">HomeCents could not load its ledger. ' + String(err && err.message ? err.message : err) + '</p>';
});
