/* Space Coast · optional ambient sound
   Generated in the browser (Web Audio): a soft, slow "coastal air" texture.
   No recorded music, no licensing. Off by default; only starts on a click. */
(function () {
  let ctx = null, master = null, on = false;
  function start() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (master) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(.16, ctx.currentTime + 2.5); return; }
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // brown noise -> lowpass with slow LFO = waves breathing
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.2; } }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520; lp.Q.value = .4;
    const lfo = ctx.createOscillator(); lfo.frequency.value = .085; const lfoG = ctx.createGain(); lfoG.gain.value = 320; lfo.connect(lfoG).connect(lp.frequency);
    const swell = ctx.createGain(); swell.gain.value = .7; const lfo2 = ctx.createOscillator(); lfo2.frequency.value = .07; const l2g = ctx.createGain(); l2g.gain.value = .3; lfo2.connect(l2g).connect(swell.gain);
    src.connect(lp).connect(swell).connect(master);
    // a very quiet, warm drone (two detuned sines, open fifth)
    [[110, .018], [164.8, .012], [220.5, .008]].forEach(([f, g]) => { const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; const gg = ctx.createGain(); gg.gain.value = g; o.connect(gg).connect(master); o.start(); });
    src.start(); lfo.start(); lfo2.start();
    master.gain.linearRampToValueAtTime(.16, ctx.currentTime + 3);
  }
  function stop() { if (!ctx || !master) return; master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2); }
  function init() {
    const btns = document.querySelectorAll(".sound");
    const label = () => { const u = window.SC.ui[(document.documentElement.lang || "en").slice(0, 2)] || window.SC.ui.en; btns.forEach(b => { b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? u.soundOn : u.soundOff); }); };
    btns.forEach(b => b.addEventListener("click", () => { on = !on; on ? start() : stop(); label(); }));
    document.addEventListener("sc:lang", label);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
