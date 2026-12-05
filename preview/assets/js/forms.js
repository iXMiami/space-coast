/* Space Coast · forms
   - Request a Crew: 4-step wizard with per-step validation.
   - Careers: short, phone-first application.
   - Demo mode (config.demo or no endpoint): validates and shows what WOULD be
     sent. It never shows a "sent" success unless the endpoint answered 2xx. */
(function () {
  const L = () => { const l = (document.documentElement.lang || "en").slice(0, 2); return window.SC.ui[l] || window.SC.ui.en; };
  const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const isPhone = v => (v.replace(/\D/g, "").length >= 10);

  function setErr(node, msg) {
    const box = node.closest(".fld") || node.closest("fieldset");
    if (!box) return;
    box.classList.toggle("err", !!msg);
    const m = box.querySelector(".msg"); if (m) m.textContent = msg || "";
    const inputs = box.querySelectorAll("input,select,textarea");
    inputs.forEach(i => { if (msg) { i.setAttribute("aria-invalid", "true"); if (m) { m.id = m.id || "m-" + Math.random().toString(36).slice(2, 8); i.setAttribute("aria-describedby", m.id); } } else i.removeAttribute("aria-invalid"); });
  }
  function validateScope(scope) {
    const u = L(); let first = null;
    scope.querySelectorAll("input[required],select[required],textarea[required]").forEach(i => {
      if (i.type === "checkbox" && i.name === "consent") { const ok = i.checked; if (!ok) { i.closest(".consent").style.color = "var(--error)"; first = first || i; } else i.closest(".consent").style.color = ""; return; }
      let msg = "";
      const v = (i.value || "").trim();
      if (!v) msg = i.tagName === "SELECT" ? u.choose : u.required;
      else if (i.type === "email" && !isEmail(v)) msg = u.email_bad;
      else if (i.type === "tel" && !isPhone(v)) msg = u.phone_bad;
      setErr(i, msg); if (msg && !first) first = i;
    });
    scope.querySelectorAll("input[type=email]:not([required])").forEach(i => { const v = i.value.trim(); const msg = v && !isEmail(v) ? u.email_bad : ""; setErr(i, msg); if (msg && !first) first = i; });
    scope.querySelectorAll("input[type=date]").forEach(i => { if (!i.value) return setErr(i, ""); const d = new Date(i.value + "T23:59:59"); const msg = d < new Date() ? u.date_past : ""; setErr(i, msg); if (msg && !first) first = i; });
    scope.querySelectorAll("fieldset[data-req]").forEach(fs => {
      const name = fs.dataset.req, any = fs.querySelector(`input[name="${name}"]:checked`);
      const msg = any ? "" : (fs.querySelector("input[type=checkbox]") ? u.chooseOne : u.choose);
      setErr(fs.querySelector("input"), msg); if (msg && !first) first = fs.querySelector("input");
    });
    if (first) first.focus({ preventScroll: false });
    return !first;
  }
  // live clearing
  document.addEventListener("input", e => { const t = e.target; if (t.closest && t.closest("[data-form]") && t.getAttribute("aria-invalid")) setErr(t, ""); });
  document.addEventListener("change", e => { const t = e.target; if (t.closest && t.closest("fieldset.err")) setErr(t, ""); if (t.name === "consent") t.closest(".consent").style.color = ""; });

  function payload(form) {
    const fd = new FormData(form), o = {};
    for (const [k, v] of fd.entries()) { if (k === "consent") { o[k] = true; continue; } if (o[k]) o[k] = [].concat(o[k], v); else o[k] = v; }
    o.form = form.dataset.form; o.language = o.language || document.documentElement.lang; o.page = location.href.split("#")[0];
    return o;
  }
  async function submit(form, statusEl, btn) {
    const u = L(), cfg = window.SC_CONFIG || {}, ep = cfg.endpoints && cfg.endpoints[form.dataset.form];
    const data = payload(form);
    form.classList.add("is-loading"); btn.disabled = true; form.setAttribute("aria-busy", "true");
    statusEl.className = "form-status"; statusEl.innerHTML = "";
    try {
      if (cfg.demo || !ep) {
        await new Promise(r => setTimeout(r, 900));
        statusEl.className = "form-status show demo";
        statusEl.innerHTML = `<b>${u.demoT}</b><span>${u.demoP}</span><pre>${escapeHtml(JSON.stringify(data, null, 2))}</pre>`;
      } else {
        const res = await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error("HTTP " + res.status);
        statusEl.className = "form-status show ok";
        statusEl.innerHTML = `<b>${u.okT}</b><span>${u.okP}</span>`;
        form.reset();
      }
    } catch (err) {
      statusEl.className = "form-status show fail";
      statusEl.innerHTML = `<b>${u.failT}</b><span>${u.failP}</span>`;
    } finally {
      form.classList.remove("is-loading"); btn.disabled = false; form.removeAttribute("aria-busy");
      statusEl.focus && statusEl.setAttribute("tabindex", "-1"); statusEl.focus({ preventScroll: true });
      statusEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }
  const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function wizard() {
    const form = document.getElementById("crewForm"); if (!form) return;
    const card = document.getElementById("wizard"), steps = [...form.querySelectorAll(".wstep")], dots = [...card.querySelectorAll(".wizard__steps li")];
    const back = form.querySelector('[data-w="back"]'), next = form.querySelector('[data-w="next"]'), send = form.querySelector('[data-w="submit"]');
    const status = card.querySelector(".form-status");
    let i = 0;
    function show(n) {
      i = n;
      steps.forEach((s, k) => s.classList.toggle("on", k === i));
      dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.classList.toggle("done", k < i); });
      back.hidden = i === 0; next.hidden = i === steps.length - 1; send.hidden = i !== steps.length - 1;
      if (i === steps.length - 1) review();
      const h = steps[i].querySelector("h3"); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true });
    }
    function review() {
      const u = L(), d = payload(form), keys = ["property", "location", "propertyType", "needs", "crewSize", "startDate", "shifts"];
      document.getElementById("review").innerHTML = keys.map(k => `<div><dt>${u.rv[k]}</dt><dd>${escapeHtml([].concat(d[k] || u.none).join(", "))}</dd></div>`).join("");
    }
    next.addEventListener("click", () => { if (validateScope(steps[i])) show(i + 1); });
    back.addEventListener("click", () => show(i - 1));
    form.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT" && i < steps.length - 1) { e.preventDefault(); next.click(); } });
    form.addEventListener("submit", e => { e.preventDefault(); if (!validateScope(steps[i])) return; submit(form, status, send); });
    document.addEventListener("sc:lang", () => { if (i === steps.length - 1) review(); });
    window.SC_WIZ = { show, form };
  }
  function apply() {
    const form = document.getElementById("applyForm"); if (!form) return;
    const status = form.parentNode.querySelector(".form-status"), btn = form.querySelector("button[type=submit]");
    form.addEventListener("submit", e => { e.preventDefault(); if (!validateScope(form)) return; submit(form, status, btn); });
  }
  // Contextual prefill from CTAs across the experience
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-prefill-need],[data-prefill-loc],[data-prefill-apply],[data-prefill-type]"); if (!a) return;
    const f = document.getElementById("crewForm");
    if (a.dataset.prefillNeed && f) { const c = f.querySelector(`input[name="needs"][value="${CSS.escape(a.dataset.prefillNeed)}"]`); if (c) c.checked = true; }
    if (a.dataset.prefillLoc && f) { f.elements.location.value = a.dataset.prefillLoc; }
    if (a.dataset.prefillType && f) { f.elements.propertyType.value = a.dataset.prefillType; const c = f.querySelector('input[value="Regular / commercial cleaning"]'); if (c) c.checked = true; }
    if (a.dataset.prefillApply) { const r = document.querySelector(`#applyForm input[name="location"][value="${CSS.escape(a.dataset.prefillApply)}"]`); if (r) r.checked = true; }
  });
  function init() { wizard(); apply(); }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
