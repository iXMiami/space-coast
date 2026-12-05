/* Space Coast · THE COAST TO INLAND NETWORK
   Accurate state geometry (US Census via us-atlas), conic conformal projection.
   Coastal "contour" lines are offset strokes of the real coastline. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const el = (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  function init() {
    const svg = document.getElementById("mapSvg"), list = document.getElementById("bases");
    if (!svg || !window.SC_MAP || !window.SC) return;
    const M = window.SC_MAP, B = window.SC.bases;
    const lang = () => (document.documentElement.lang || "en").slice(0, 2);
    const FULL = [0, 0, M.W, M.H];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const zoom = el("g", { class: "zoom" }, svg);
    el("path", { d: M.grat, class: "grat" }, zoom);
    // contour rings: same coastline, widening, fading (bathymetry feel)
    const cont = el("g", { "clip-path": "none" }, zoom);
    [[26, .05], [18, .07], [11, .1], [5, .16]].forEach(([w, o]) => el("path", { d: M.nation, class: "contour", "stroke-width": w, opacity: o, "stroke-linejoin": "round" }, cont));
    const served = { "12": 1, "45": 1, "01": 1 };
    const stEls = {};
    M.states.forEach(s => { stEls[s.id] = el("path", { d: s.d, class: "st" + (served[s.id] ? " served" : "") }, zoom); });
    // state labels (served only + context)
    const lbl = { "12": [0, 70], "45": [10, 10], "01": [0, 40], "13": [0, 0], "37": [40, 0], "47": [0, 0], "28": [0, 30] };
    M.states.forEach(s => { if (lbl[s.id] !== undefined) { const t = el("text", { x: s.c[0] + lbl[s.id][0], y: s.c[1] + lbl[s.id][1], class: "slbl", "text-anchor": "middle" }, zoom); t.textContent = s.name; } });
    // abstract presence arcs
    const p = M.pts;
    const arc = (a, b, k) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1]; return `M${a} Q${mx - dy * k},${my + dx * k} ${b}`; };
    el("path", { d: arc(p.mlb, p.ftm, .18), class: "arc" }, zoom);
    el("path", { d: arc(p.mlb, p.hvr, -.2), class: "arc" }, zoom);
    el("path", { d: arc(p.hvr, p.ftm, -.12), class: "arc" }, zoom);
    // bases
    const baseEls = {};
    B.forEach(b => {
      const [x, y] = p[b.id];
      const g = el("g", { class: "base", transform: `translate(${x},${y})`, tabindex: "0", role: "button", "aria-label": `${b.city}, ${b.state}` }, zoom);
      el("circle", { r: 22, class: "hit" }, g); el("circle", { r: 9, class: "halo" }, g); el("circle", { r: 5, class: "dot" }, g);
      const right = b.id !== "hvr";
      const t1 = el("text", { x: right ? 16 : -16, y: -4, "text-anchor": right ? "start" : "end" }, g); t1.textContent = `${b.city.toUpperCase()}, ${b.st}`;
      const t2 = el("text", { x: right ? 16 : -16, y: 12, class: "s", "text-anchor": right ? "start" : "end" }, g); t2.dataset.code = b.code;
      g.addEventListener("click", () => select(b.id, true));
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(b.id, true); } });
      baseEls[b.id] = g;
    });
    let vb = FULL.slice(), raf = null, cur = null;
    function cam(t) {
      cancelAnimationFrame(raf); const f = vb.slice(), t0 = performance.now(), D = reduce ? 1 : 1400;
      const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const step = n => { const k = Math.min(1, (n - t0) / D), e = ease(k); vb = f.map((v, i) => v + (t[i] - v) * e); svg.setAttribute("viewBox", vb.map(v => v.toFixed(1)).join(" ")); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    function render() {
      const u = window.SC.ui[lang()];
      Object.values(baseEls).forEach(g => { const s = g.querySelector("text.s"); const b = B.find(b => b.code === s.dataset.code); s.textContent = `${b.code} · ${b.hq ? u.hq : u.office}`.toUpperCase(); });
      list.innerHTML = B.map(b => `
        <li data-b="${b.id}" class="${cur === b.id ? "on" : ""}">
          <button type="button" aria-expanded="${cur === b.id}" aria-controls="bc-${b.id}"><span class="code">${b.code}</span><b>${b.city}, ${b.state}</b><span class="tag">${b.hq ? u.hq : u.office}</span></button>
          <div class="base-card" id="bc-${b.id}"><div><div class="in">
            <address>${b.addr}<br>${b.city}, ${b.st}</address>
            <div class="row">
              <a class="btn btn--primary" href="#request" data-prefill-loc="${b.city}, ${b.st}"><span>${u.reqHere}</span> <span class="arr" aria-hidden="true"></span></a>
              <a class="btn btn--ghost" href="#apply" data-prefill-apply="${b.apply}"><span>${u.jobsHere}</span></a>
            </div>
            <div class="row" style="font-size:.88rem">
              <a class="link" href="tel:+13214585559">${u.call} · +1 (321) 458-5559</a>
              <a class="link" href="mailto:info@spacecoastservicesmgt.com">${u.email} · info@spacecoastservicesmgt.com</a>
            </div>
          </div></div></div>
        </li>`).join("");
      list.querySelectorAll("li > button").forEach(btn => btn.addEventListener("click", () => { const id = btn.parentNode.dataset.b; cur === id ? deselect() : select(id, true); }));
    }
    function select(id, z) {
      cur = id;
      const b = B.find(b => b.id === id);
      Object.entries(stEls).forEach(([k, e]) => e.classList.toggle("on", k === b.stateId));
      list.querySelectorAll("li").forEach(li => { const on = li.dataset.b === id; li.classList.toggle("on", on); li.querySelector("button").setAttribute("aria-expanded", on); });
      if (z) { const [x, y] = p[id]; const w = 520, h = w * M.H / M.W; cam([x - w * .5, y - h * .5, w, h]); }
    }
    function deselect() { cur = null; list.querySelectorAll("li").forEach(li => { li.classList.remove("on"); li.querySelector("button").setAttribute("aria-expanded", false); }); Object.values(stEls).forEach(e => e.classList.remove("on")); cam(FULL); }
    render();
    document.addEventListener("sc:lang", render);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
