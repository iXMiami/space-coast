/* Space Coast · app: language, navigation, reveals and the scroll-directed scenes.
   No scroll hijacking: native scrolling drives sticky "scenes" through a single
   rAF loop that writes CSS variables / classes. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = () => innerWidth <= 720;

  /* ---------------- Language ---------------- */
  const DICT = window.SC_I18N || {};
  function setLang(l, save = true) {
    if (!["en", "es", "pt"].includes(l)) l = "en";
    document.documentElement.lang = l === "pt" ? "pt-BR" : l;
    $$("[data-i]").forEach(n => {
      if (n.dataset.en === undefined) n.dataset.en = n.innerHTML;
      const k = n.dataset.i, v = l === "en" ? n.dataset.en : (DICT[l] && DICT[l][k]);
      n.innerHTML = v !== undefined ? v : n.dataset.en;
    });
    [["data-i-content", "content"], ["data-i-alt", "alt"], ["data-i-ph", "placeholder"], ["data-i-aria", "aria-label"]].forEach(([a, attr]) => {
      $$(`[${a}]`).forEach(n => {
        const store = "en" + attr.replace(/-(\w)/g, (m, c) => c.toUpperCase()); if (n.dataset[store] === undefined) n.dataset[store] = n.getAttribute(attr) || "";
        const k = n.getAttribute(a), en = (DICT.en && DICT.en[k]) || n.dataset[store];
        const v = l === "en" ? en : (DICT[l] && DICT[l][k]);
        n.setAttribute(attr, v !== undefined ? v : en);
      });
    });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    if (save) try { localStorage.setItem("sc-lang", l); } catch (e) {}
    document.dispatchEvent(new CustomEvent("sc:lang", { detail: l }));
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  const qp = new URLSearchParams(location.search).get("lang");
  let saved = null; try { saved = localStorage.getItem("sc-lang"); } catch (e) {}
  setLang(qp || saved || "en", !!qp);

  /* ---------------- Navigation ---------------- */
  const nav = $("#nav"), menuBtn = $(".menu-btn"), menu = $("#menu");
  function toggleMenu(open) {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => menu.querySelector("a").focus(), 300);
  }
  menuBtn.addEventListener("click", () => toggleMenu(!document.body.classList.contains("menu-open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { toggleMenu(false); menuBtn.focus(); } });
  const darkSel = [".behind", ".room", ".day", ".mission", ".coverage", ".request", ".foot"];
  darkSel.forEach(s => $$(s).forEach(n => n.dataset.tone = "dark"));
  const sections = $$("main > header, main > section, footer");
  const navLinks = $$(".nav__links a");

  /* ---------------- Reveals ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px", threshold: .12 });
  $$(".split, .rv-rise, .rv-aperture, .rv-line, .rv-slats").forEach(n => io.observe(n));

  /* ---------------- Hero: after the opening, keep it alive ---------------- */
  const photo = $(".arrival__photo"), light = $(".arrival__light");
  setTimeout(() => { photo && photo.classList.add("is-live"); light && light.classList.add("is-ambient"); nav.classList.remove("nav--intro"); }, reduce ? 0 : 3500);

  /* ---------------- Invisible Reveal: build slats ---------------- */
  const op2 = $("[data-slats]"), N = 6;
  if (op2) {
    const id = op2.dataset.slats;
    for (let i = 0; i < N; i++) {
      const s = document.createElement("div"); s.className = "slat"; s.style.left = (i * 100 / N) + "%"; s.style.width = "0";
      const im = new Image(); im.alt = ""; im.loading = "lazy"; im.decoding = "async"; im.sizes = "100vw"; im.srcset = window.SC.SRCSET(id); im.src = window.SC.IMG(id, 1600);
      im.style.left = `calc(-${i * 100 / N}vw)`; im.style.objectFit = "cover"; s.appendChild(im); op2.appendChild(s);
    }
  }
  const slats = op2 ? $$(".slat", op2) : [];

  /* ---------------- Scenes ---------------- */
  const scenes = $$("[data-scene]");
  const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };
  const scrollToStage = (el, k, n) => { const top = el.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (el.offsetHeight - innerHeight) * ((k + .55) / n), behavior: reduce ? "auto" : "smooth" }); };

  // REVEAL
  const rv = $("#reveal"), rvSticky = rv && $(".reveal__sticky", rv);
  const rvArts = rv ? $$(".reveal__stage article", rv) : [], rvBtns = rv ? $$(".steps button", rv) : [];
  const vis = rv ? $$(".vis-toggle span", rv) : [], insp = rv && $(".inspect", rv), stamp = rv && $(".stamp", rv), seam = rv && $(".seam", rv);
  rvBtns.forEach(b => b.addEventListener("click", () => scrollToStage(rv, +b.dataset.go, 5)));
  let rvLast = -1;
  function reveal(p) {
    const st = Math.min(4, Math.floor(p * 5)), lp = clamp(p * 5 - st);
    let s1 = 0, bp = 0, slat = 0, warm = 0, seamo = 0;
    if (st === 0) { bp = clamp(lp * 1.6); }
    if (st === 1) { bp = 1 - lp; s1 = clamp(lp * 1.25); seamo = s1 < 1 ? 1 : 0; }
    if (st === 2) { s1 = 1; slat = clamp(lp * 1.4); }
    if (st === 3) { const b = clamp(lp * 2.2); s1 = 1 - b; slat = 1 - b; seamo = b > 0 && b < 1 ? 1 : 0; }
    if (st === 4) { warm = clamp(lp * 1.5); }
    rvSticky.style.setProperty("--p", p.toFixed(4));
    rvSticky.style.setProperty("--s1", s1.toFixed(4));
    rvSticky.style.setProperty("--bp", bp.toFixed(4));
    rvSticky.style.setProperty("--warm", warm.toFixed(3));
    rvSticky.style.setProperty("--seamo", seamo);
    slats.forEach((s, i) => { const k = clamp(slat * 1.5 - i * .1); s.style.width = k > 0 ? (k * 100 / N + .05) + "%" : "0"; });
    insp.classList.toggle("on", st === 3 && lp > .45);
    stamp.classList.toggle("on", st === 4 && lp > .25);
    if (st !== rvLast) {
      rvLast = st;
      rvArts.forEach((a, i) => a.classList.toggle("on", i === st));
      rvBtns.forEach((b, i) => b.classList.toggle("on", i === st));
      const inv = st >= 1 && st <= 3;
      vis.forEach(v => v.classList.toggle("on", (v.dataset.v === "inv") === inv));
      seam.dataset.l = inv ? (vis[1] ? vis[1].textContent : "") : "";
    }
  }

  // GUEST ROOM
  const room = $("#guest-room"), shots = room ? $$(".room__shot", room) : [], notes = room ? $$(".room__note", room) : [], meter = room ? $$(".room__meter i", room) : [];
  const cams = [ // shot, origin x/y, zoom
    ["a", "50%", "70%", 1.45], ["b", "40%", "60%", 1.12], ["c", "50%", "50%", 1.2], ["a", "12%", "45%", 1.7], ["a", "50%", "50%", 1.02], ["d", "45%", "45%", 1.25]
  ];
  let roomLast = -1;
  function roomScene(p) {
    const st = Math.min(5, Math.floor(p * 6));
    if (st === roomLast) return; roomLast = st;
    const [s, ox, oy, z] = cams[st];
    shots.forEach(sh => { const on = sh.dataset.shot === s; sh.classList.toggle("on", on); if (on) { const im = sh.querySelector("img"); im.style.setProperty("--ox", ox); im.style.setProperty("--oy", oy); im.style.setProperty("--z", z); } });
    notes.forEach((n, i) => n.classList.toggle("on", i === st));
    meter.forEach((m, i) => m.classList.toggle("on", i <= st));
  }

  // DAY
  const day = $("#day"), dScenes = day ? $$(".day__scene", day) : [], dArts = day ? $$(".day__txt article", day) : [], dBtns = day ? $$("#dayRail button", day) : [];
  const dClock = $("#dayClock"), dAmpm = $("#dayAmpm"), dTint = day && $(".day__tint", day), dRail = $("#dayRail");
  dBtns.forEach(b => b.addEventListener("click", () => scrollToStage(day, +b.dataset.go, 6)));
  let dayLast = -1;
  function dayScene(p) {
    dRail.style.setProperty("--dp", p.toFixed(4));
    const st = Math.min(5, Math.floor(p * 6));
    if (st === dayLast) return; dayLast = st;
    dScenes.forEach((s, i) => { s.classList.toggle("on", i === st); s.classList.toggle("past", i < st); });
    dArts.forEach((a, i) => a.classList.toggle("on", i === st));
    dBtns.forEach((b, i) => b.classList.toggle("on", i === st));
    const d = window.SC.day[st]; const u = window.SC.ui[(document.documentElement.lang || "en").slice(0, 2)] || window.SC.ui.en;
    dClock.textContent = d.t === "Evening" ? u.eve : d.t; dAmpm.textContent = d.a;
    dClock.parentNode.style.fontSize = d.t === "Evening" ? "clamp(3.4rem, 9vw, 8rem)" : "";
    dTint.style.setProperty("--tint", d.tint);
  }
  document.addEventListener("sc:lang", () => { dayLast = -1; });

  // MISSION
  const mis = $("#operations"), mLis = mis ? $$(".seq li", mis) : [], mCount = $("#mCount"), mLabel = $("#mLabel"), seq = $("#seq");
  let misLast = -1;
  function mission(p) {
    const idx = isMobile() ? 7 : Math.min(7, Math.floor(p * 8.4));
    seq.style.setProperty("--mp", (idx / 7).toFixed(3));
    if (idx === misLast) return; misLast = idx;
    mLis.forEach((li, i) => { li.classList.toggle("done", i < idx); li.classList.toggle("cur", i === idx); });
    mCount.textContent = "T–0" + (7 - idx);
    const h = mLis[idx].querySelector("h3"); mLabel.textContent = h.textContent; mLabel.dataset.i = h.dataset.i;
  }
  document.addEventListener("sc:lang", () => { misLast = -1; });

  const handlers = { reveal, room: roomScene, day: dayScene, mission };

  /* ---------------- Loop ---------------- */
  const pano = $("[data-parallax] img"), mbar = $("#mbar"), arrival = $(".arrival");
  const formZones = ["#request", "#applyForm"].map(s => $(s)).filter(Boolean); // the mobile bar never covers a form
  let ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    // hero parallax
    if (photo && y < vh * 1.2 && !reduce) { photo.style.setProperty("--py", (y * .28).toFixed(1) + "px"); photo.style.setProperty("--ps", (1.06 + y / vh * .06).toFixed(4)); }
    // nav tone
    const past = y > vh - 90;
    let tone = "light";
    for (const s of sections) { const r = s.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40) { tone = s.dataset.tone === "dark" ? "dark" : "light"; break; } }
    nav.classList.toggle("is-solid", past && tone === "light");
    nav.classList.toggle("is-dark", past && tone === "dark");
    // current link
    let curId = null; for (const s of sections) { const r = s.getBoundingClientRect(); if (r.top <= vh * .4 && r.bottom > vh * .4) { curId = s.id; break; } }
    navLinks.forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + curId ? "true" : "false"));
    // mobile bar
    if (mbar) { const overForm = formZones.some(z => { const r = z.getBoundingClientRect(); return r.top < vh && r.bottom > 0; }); mbar.classList.toggle("show", y > vh * .8 && !overForm); }
    // scenes
    scenes.forEach(sc => { const r = sc.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return; const h = handlers[sc.dataset.scene]; if (h) h(prog(sc)); });
    // pano parallax
    if (pano && !reduce) { const r = pano.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) pano.style.setProperty("--py", ((r.top - vh / 2) * -.08).toFixed(1) + "px"); }
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req);
  frame();

  $("#yr").textContent = new Date().getFullYear();
})();
