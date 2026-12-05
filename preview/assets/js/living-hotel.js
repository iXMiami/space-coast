/* Space Coast · THE LIVING HOTEL
   A light isometric architectural model drawn in SVG (no WebGL needed):
   fast on phones, crisp at any size, keyboard accessible, and paired with
   a conventional list for screen readers and touch. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const S = 22, OX = 470, OY = 270, C = Math.cos(Math.PI / 6), Sn = Math.sin(Math.PI / 6);
  const P = (x, y, z = 0) => [OX + (x - y) * C * S, OY + (x + y) * Sn * S - z * S];
  const pts = (arr) => arr.map(p => P(...p).map(v => v.toFixed(1)).join(",")).join(" ");
  const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

  function box(g, x0, y0, z0, w, d, h, opt = {}) {
    const x1 = x0 + w, y1 = y0 + d, z1 = z0 + h;
    const top = [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    const left = [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
    const right = [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]];
    const cls = opt.cls || "";
    el("polygon", { points: pts(left), class: "face left " + cls }, g);
    el("polygon", { points: pts(right), class: "face right " + cls }, g);
    el("polygon", { points: pts(top), class: "face top " + cls }, g);
    if (opt.hl) { [left, right, top].forEach(f => el("polygon", { points: pts(f), class: "hl" }, opt.hl)); }
    return { x0, y0, z0, x1, y1, z1 };
  }
  // Window bands on the two visible facades
  function windows(g, b, floorH, opt = {}) {
    const floors = Math.floor((b.z1 - b.z0 - (opt.base || 0)) / floorH);
    for (let f = 0; f < floors; f++) {
      const z = b.z0 + (opt.base || 0) + f * floorH + floorH * .28, zt = z + floorH * .5;
      for (let x = b.x0 + .5; x < b.x1 - .4; x += opt.step || 1.1) {
        el("polygon", { points: pts([[x, b.y1, z], [x + .7, b.y1, z], [x + .7, b.y1, zt], [x, b.y1, zt]]), class: "glass" }, g);
      }
      for (let y = b.y0 + .5; y < b.y1 - .4; y += opt.step || 1.1) {
        el("polygon", { points: pts([[b.x1, y, z], [b.x1, y + .7, z], [b.x1, y + .7, zt], [b.x1, y, zt]]), class: "glass-r" }, g);
      }
      if (f > 0) {
        const zl = b.z0 + (opt.base || 0) + f * floorH;
        el("polyline", { points: pts([[b.x0, b.y1, zl], [b.x1, b.y1, zl], [b.x1, b.y0, zl]]), class: "detail" }, g);
      }
    }
  }
  function storefront(g, b, h) {
    el("polygon", { points: pts([[b.x0 + .4, b.y1, b.z0 + .2], [b.x1 - .4, b.y1, b.z0 + .2], [b.x1 - .4, b.y1, b.z0 + h], [b.x0 + .4, b.y1, b.z0 + h]]), class: "glass" }, g);
    el("polygon", { points: pts([[b.x1, b.y0 + .4, b.z0 + .2], [b.x1, b.y1 - .4, b.z0 + .2], [b.x1, b.y1 - .4, b.z0 + h], [b.x1, b.y0 + .4, b.z0 + h]]), class: "glass-r" }, g);
    for (let x = b.x0 + 1.4; x < b.x1 - .4; x += 1.4) el("line", { x1: P(x, b.y1, b.z0 + .2)[0], y1: P(x, b.y1, b.z0 + .2)[1], x2: P(x, b.y1, b.z0 + h)[0], y2: P(x, b.y1, b.z0 + h)[1], class: "detail" }, g);
  }
  function tree(g, x, y, r = .9, h = 1.6, dark) {
    const [bx, by] = P(x, y, 0), [tx, ty] = P(x, y, h);
    el("ellipse", { cx: bx + 4, cy: by + 2, rx: r * S * .9, ry: r * S * .45, class: "shadow" }, g);
    el("line", { x1: bx, y1: by, x2: tx, y2: ty + 4, class: "trunk" }, g);
    el("circle", { cx: tx, cy: ty, r: r * S * .62, class: dark ? "tree-d" : "tree-c" }, g);
  }
  function palm(g, x, y, h = 3.2) {
    const [bx, by] = P(x, y, 0), [tx, ty] = P(x, y, h);
    el("ellipse", { cx: bx + 10, cy: by + 3, rx: 16, ry: 5, class: "shadow" }, g);
    el("path", { d: `M${bx},${by} Q${bx + 6},${(by + ty) / 2} ${tx},${ty}`, class: "trunk", fill: "none" }, g);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2, ex = tx + Math.cos(a) * 15, ey = ty + Math.sin(a) * 7 + 3;
      el("path", { d: `M${tx},${ty} Q${(tx + ex) / 2},${ty - 6} ${ex},${ey}`, class: "tree-d", fill: "none", "stroke-width": 2.4, stroke: "#8FA08A" }, g);
    }
  }

  function bbox(list) { // list of [x,y,z]
    const ps = list.map(p => P(...p)); const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)];
  }
  const corners = (b) => { const r = []; [b.x0, b.x1].forEach(x => [b.y0, b.y1].forEach(y => [b.z0, b.z1].forEach(z => r.push([x, y, z])))); return r; };

  function build(svg) {
    svg.innerHTML = "";
    const defs = el("defs", {}, svg);
    defs.innerHTML = `<linearGradient id="water" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9CC3C6"/><stop offset=".6" stop-color="#6E9EA4"/><stop offset="1" stop-color="#527D85"/></linearGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>`;
    const zonesG = {}, frames = {}, pinsAt = {};
    const ctx = el("g", { class: "ctx" }, svg);
    // site
    el("polygon", { points: pts([[-2, -2, 0], [26, -2, 0], [26, 21, 0], [-2, 21, 0]]), class: "path-s" }, ctx);
    el("polygon", { points: pts([[-1.4, -1.4, 0], [12.4, -1.4, 0], [12.4, 2.4, 0], [-1.4, 2.4, 0]]), class: "lawn" }, ctx);
    el("polygon", { points: pts([[-1.4, 2.4, 0], [1.6, 2.4, 0], [1.6, 20.4, 0], [-1.4, 20.4, 0]]), class: "lawn" }, ctx);
    // shadows
    el("polygon", { points: pts([[3, 3, 0], [14.5, 3, 0], [17, 8.5, 0], [5, 8.5, 0]]), class: "shadow" }, ctx);

    const Z = (id) => { const g = el("g", { class: "zone", "data-zone": id, tabindex: "0", role: "button" }, svg); const hl = el("g", {}, null); zonesG[id] = { g, hl }; return { g, hl }; };
    // OUTDOOR (grounds, walkway, garden)
    { const { g, hl } = Z("outdoor");
      const walk = [[6, 16, 0], [8.4, 16, 0], [8.4, 20.6, 0], [6, 20.6, 0]];
      el("polygon", { points: pts(walk), class: "face top" }, g); el("polygon", { points: pts(walk), class: "hl" }, hl);
      const terr = [[17, 16.4, 0], [24.6, 16.4, 0], [24.6, 20.6, 0], [17, 20.6, 0]];
      el("polygon", { points: pts(terr), class: "face lawn" }, g); el("polygon", { points: pts(terr), class: "hl" }, hl);
      const terr2 = [[1.6, 16.4, 0], [6, 16.4, 0], [6, 20.6, 0], [1.6, 20.6, 0]];
      el("polygon", { points: pts(terr2), class: "face lawn" }, g); el("polygon", { points: pts(terr2), class: "hl" }, hl);
      g.appendChild(hl);
      frames.outdoor = bbox([[1.6, 16.4, 0], [24.6, 16.4, 0], [24.6, 20.6, 0], [1.6, 20.6, 0], [1.6, 16.4, 3]]);
      pinsAt.outdoor = [20.5, 18.5, .2];
    }
    // POOL deck + water
    { const { g, hl } = Z("pool");
      const deck = box(g, 13.2, -.6, 0, 11.2, 9.2, .18, { hl });
      el("polygon", { points: pts([[14.4, .6, .19], [22.6, .6, .19], [22.6, 7, .19], [14.4, 7, .19]]), class: "water" }, g);
      // loungers
      for (let i = 0; i < 5; i++) box(g, 14.6 + i * 1.6, 7.4, .18, .9, 1.2, .18);
      for (let i = 0; i < 3; i++) box(g, 23.2, .8 + i * 2, .18, .9, 1.4, .18);
      // cabana
      box(g, 13.4, -.4, .18, 1.6, 1.6, 1.2); box(g, 13.2, -.6, 1.38, 2, 2, .14);
      g.appendChild(hl);
      frames.pool = bbox(corners({ x0: 13.2, y0: -.6, z0: 0, x1: 24.4, y1: 8.6, z1: 1.5 }));
      pinsAt.pool = [18.5, 3.8, .2];
    }
    // GUEST ROOMS tower
    { const { g, hl } = Z("rooms");
      const b = box(g, 2.6, 2.6, 2.2, 8.4, 5.6, 8.8, { hl });
      windows(g, b, 1.4, { step: 1.05 });
      // roof parapet & plant
      box(g, 4, 3.6, 11, 3, 2.2, .7);
      g.appendChild(hl);
      frames.rooms = bbox(corners(b).concat([[2.6, 8.2, 2.2]]));
      pinsAt.rooms = [6.8, 8.2, 7];
    }
    // CORRIDORS & ELEVATORS core
    { const { g, hl } = Z("corridors");
      const b = box(g, 11, 3.4, 2.2, 1.6, 3.4, 9.6, { hl });
      el("polygon", { points: pts([[12.6, 3.8, 2.6], [12.6, 6.4, 2.6], [12.6, 6.4, 11.4], [12.6, 3.8, 11.4]]), class: "glass-r" }, g);
      for (let z = 3.6; z < 11.6; z += 1.4) el("polyline", { points: pts([[12.6, 3.8, z], [12.6, 6.4, z]]), class: "detail" }, g);
      g.appendChild(hl);
      frames.corridors = bbox(corners(b));
      pinsAt.corridors = [12.6, 5.1, 9];
    }
    // LOBBY & front of house (podium, left part)
    { const { g, hl } = Z("lobby");
      const b = box(g, 1.6, 8.2, 0, 8.8, 7.8, 2.2, { hl });
      storefront(g, b, 1.6);
      // canopy at entrance
      box(g, 5.4, 16, 1.5, 3.4, 1.4, .14);
      g.appendChild(hl);
      frames.lobby = bbox(corners(b).concat([[5.4, 17.4, 0]]));
      pinsAt.lobby = [7, 16, 1.2];
    }
    // COMMON AREAS (podium, right part)
    { const { g, hl } = Z("common");
      const b = box(g, 10.4, 8.2, 0, 5.2, 7.8, 2.2, { hl });
      storefront(g, b, 1.5);
      g.appendChild(hl);
      frames.common = bbox(corners(b));
      pinsAt.common = [13, 16, 1.2];
    }
    // Podium roof terrace detail (context)
    el("polyline", { points: pts([[2.2, 15.4, 2.21], [15, 15.4, 2.21], [15, 8.8, 2.21]]), class: "detail" }, svg);
    // FITNESS (amenity wing back)
    { const { g, hl } = Z("fitness");
      const b = box(g, 16.2, 10, 0, 7, 2.9, 1.9, { hl });
      storefront(g, b, 1.3);
      g.appendChild(hl);
      frames.fitness = bbox(corners(b));
      pinsAt.fitness = [21, 12.9, 1.0];
    }
    // MEETING (amenity wing front)
    { const { g, hl } = Z("meeting");
      const b = box(g, 16.2, 12.9, 0, 7, 3.1, 1.9, { hl });
      storefront(g, b, 1.3);
      g.appendChild(hl);
      frames.meeting = bbox(corners(b));
      pinsAt.meeting = [21, 16, 1.0];
    }
    // vegetation (context, in front)
    const veg = el("g", { class: "ctx" }, svg);
    [[-.4, 4], [-.4, 7.4], [-.4, 10.8], [-.4, 14.2], [.6, 18.6], [3, 19.6]].forEach(([x, y], i) => tree(veg, x, y, .85, 1.5, i % 2));
    [[24.6, -1.2], [25.2, 9.4], [12.6, -1.2], [16.4, 19.8], [10.6, 19.6]].forEach(([x, y]) => palm(veg, x, y, 3.1));
    // pins (numbers)
    const pinG = el("g", {}, svg);
    const pins = {};
    window.SC.zones.forEach((z, i) => {
      const [px, py] = P(...pinsAt[z.id]);
      const g = el("g", { class: "pin", transform: `translate(${px.toFixed(1)},${py.toFixed(1)})` }, pinG);
      el("circle", { r: 12, class: "ring" }, g); el("circle", { r: 11 }, g);
      const t = el("text", { "text-anchor": "middle", y: 3 }, g); t.textContent = String(i + 1).padStart(2, "0");
      pins[z.id] = g;
    });
    return { zonesG, frames, pins };
  }

  function init() {
    const svg = document.getElementById("iso"); if (!svg || !window.SC) return;
    const list = document.getElementById("lhList"), info = document.getElementById("lhInfo"), photo = document.getElementById("lhPhoto");
    const root = document.getElementById("lh"), reset = document.getElementById("lhReset");
    const model = build(svg);
    const bb = svg.getBBox(), AR = 1000 / 760;
    let FULL = [bb.x - 24, bb.y - 24, bb.width + 48, bb.height + 48];
    if (FULL[2] / FULL[3] > AR) { const nh = FULL[2] / AR; FULL[1] -= (nh - FULL[3]) / 2; FULL[3] = nh; } else { const nw = FULL[3] * AR; FULL[0] -= (nw - FULL[2]) / 2; FULL[2] = nw; }
    let vb = FULL.slice(), anim = null, current = null;
    const setVB = (v) => svg.setAttribute("viewBox", v.map(n => n.toFixed(1)).join(" "));
    setVB(vb);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function camera(target) {
      cancelAnimationFrame(anim);
      const from = vb.slice(), t0 = performance.now(), D = reduce ? 1 : 1300;
      const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const step = (now) => { const k = Math.min(1, (now - t0) / D), e = ease(k); vb = from.map((v, i) => v + (target[i] - v) * e); setVB(vb); if (k < 1) anim = requestAnimationFrame(step); };
      anim = requestAnimationFrame(step);
    }
    function frameFor(id) {
      let [x, y, w, h] = model.frames[id];
      const pad = Math.max(w, h) * .22 + 40, ar = FULL[2] / FULL[3];
      w += pad * 2; h += pad * 2; x -= pad; y -= pad;
      if (w / h > ar) { const nh = w / ar; y -= (nh - h) / 2; h = nh; } else { const nw = h * ar; x -= (nw - w) / 2; w = nw; }
      if (w > FULL[2]) return FULL.slice();
      return [x, y, w, h];
    }
    const lang = () => document.documentElement.lang.slice(0, 2) in { en: 1, es: 1, pt: 1 } ? document.documentElement.lang.slice(0, 2) : "en";
    function renderList() {
      list.innerHTML = "";
      window.SC.zones.forEach((z, i) => {
        const li = document.createElement("li"); li.setAttribute("role", "presentation");
        const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "tab"); b.id = "tab-" + z.id; b.setAttribute("aria-controls", "lhPanel");
        b.setAttribute("aria-selected", z.id === current ? "true" : "false"); b.tabIndex = z.id === current || (!current && i === 0) ? 0 : -1;
        b.innerHTML = `<span>${String(i + 1).padStart(2, "0")}</span><b>${z[lang()].n}</b>`;
        b.addEventListener("click", () => select(z.id, true));
        b.addEventListener("keydown", (e) => {
          const ids = window.SC.zones.map(z => z.id), k = ids.indexOf(z.id);
          if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(ids[(k + 1) % ids.length], true); document.getElementById("tab-" + ids[(k + 1) % ids.length]).focus(); }
          if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(ids[(k - 1 + ids.length) % ids.length], true); document.getElementById("tab-" + ids[(k - 1 + ids.length) % ids.length]).focus(); }
        });
        li.appendChild(b); list.appendChild(li);
      });
    }
    function renderInfo(z) {
      const t = z[lang()], u = window.SC.ui[lang()];
      info.innerHTML = `<div class="lh__swap"><span class="mono">${t.k}</span><h3 style="margin-top:12px">${t.n}</h3></div>
        <p class="lh__swap">${t.p}</p><ul class="tags lh__swap">${t.t.map(x => `<li>${x}</li>`).join("")}</ul>
        <a class="btn btn--ink" href="#request" data-prefill-need="${z.need}"><span>${u.request}</span> <span class="arr" aria-hidden="true"></span></a>`;
      document.getElementById("lhPanel").setAttribute("aria-labelledby", "tab-" + z.id);
    }
    function renderPhoto(z) {
      const prev = photo.querySelector("img.on");
      const img = new Image(); img.alt = ""; img.decoding = "async";
      img.sizes = "(max-width:1020px) 100vw, 380px"; img.srcset = window.SC.SRCSET(z.img); img.src = window.SC.IMG(z.img, 1080);
      photo.insertBefore(img, photo.querySelector("figcaption"));
      const go = () => requestAnimationFrame(() => { img.classList.add("on"); if (prev) { prev.classList.remove("on"); prev.classList.add("old"); setTimeout(() => prev.remove(), 1200); } });
      img.complete ? go() : (img.onload = go, img.onerror = go);
    }
    function select(id, zoom) {
      const z = window.SC.zones.find(z => z.id === id); if (!z) return;
      current = id;
      Object.entries(model.zonesG).forEach(([k, o]) => { o.g.classList.toggle("on", k === id); o.g.setAttribute("aria-pressed", k === id ? "true" : "false"); });
      Object.entries(model.pins).forEach(([k, p]) => p.classList.toggle("on", k === id));
      svg.classList.add("has-focus");
      list.querySelectorAll("[role=tab]").forEach(b => { const on = b.id === "tab-" + id; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
      const tab = document.getElementById("tab-" + id); if (tab && list.scrollWidth > list.clientWidth) list.scrollTo({ left: tab.parentNode.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
      renderInfo(z); renderPhoto(z);
      if (zoom) { camera(frameFor(id)); root.classList.add("is-zoomed"); }
    }
    Object.entries(model.zonesG).forEach(([id, o]) => {
      const z = window.SC.zones.find(z => z.id === id);
      o.g.setAttribute("aria-label", z.en.n);
      o.g.addEventListener("click", () => select(id, true));
      o.g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(id, true); } });
    });
    reset.addEventListener("click", () => { camera(FULL); root.classList.remove("is-zoomed"); svg.classList.remove("has-focus"); });
    renderList(); select("rooms", false);
    document.addEventListener("sc:lang", () => { renderList(); const z = window.SC.zones.find(z => z.id === current); if (z) renderInfo(z);
      Object.entries(model.zonesG).forEach(([id, o]) => o.g.setAttribute("aria-label", window.SC.zones.find(z => z.id === id)[lang()].n)); });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
