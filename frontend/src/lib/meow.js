let ctx;

const getCtx = () => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = ctx || new AC();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

function meow(ac, t0) {
  const pitch = 0.9 + Math.random() * 0.25;
  const osc = ac.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(420 * pitch, t0);
  osc.frequency.linearRampToValueAtTime(780 * pitch, t0 + 0.18);
  osc.frequency.exponentialRampToValueAtTime(380 * pitch, t0 + 0.6);
  const f1 = ac.createBiquadFilter();
  f1.type = "bandpass"; f1.Q.value = 6;
  f1.frequency.setValueAtTime(900, t0);
  f1.frequency.linearRampToValueAtTime(1800, t0 + 0.2);
  f1.frequency.linearRampToValueAtTime(700, t0 + 0.6);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.06);
  g.gain.setValueAtTime(0.22, t0 + 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.65);
  osc.connect(f1).connect(g).connect(ac.destination);
  osc.start(t0); osc.stop(t0 + 0.7);
}

function purr(ac, t0, dur = 1.6) {
  const osc = ac.createOscillator();
  osc.type = "triangle"; osc.frequency.value = 55;
  const lfo = ac.createOscillator();
  lfo.frequency.value = 24;
  const lfoGain = ac.createGain();
  lfoGain.gain.value = 0.5;
  const amp = ac.createGain();
  amp.gain.value = 0.5;
  lfo.connect(lfoGain).connect(amp.gain);
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass"; lp.frequency.value = 260;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.35, t0 + 0.25);
  g.gain.setValueAtTime(0.35, t0 + dur - 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(lp).connect(g).connect(ac.destination);
  osc.start(t0); lfo.start(t0); osc.stop(t0 + dur); lfo.stop(t0 + dur);
}

export function meowAndPurr() {
  const ac = getCtx();
  if (!ac) return;
  const t = ac.currentTime + 0.02;
  meow(ac, t);
  purr(ac, t + 0.55);
}
