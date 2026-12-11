let ctx;

const getCtx = () => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = ctx || new AC();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

const KINDS = [
  { type: "sawtooth", from: 420, peak: 780, to: 380, dur: 0.65, vowel: [900, 1800, 700] },
  { type: "square", from: 760, peak: 1150, to: 880, dur: 0.28, vowel: [1500, 2400, 1700] },
  { type: "sawtooth", from: 300, peak: 620, to: 240, dur: 1.05, vowel: [650, 1500, 520], wobble: 7 },
];

function meow(ac, t0, k) {
  const pitch = 0.92 + Math.random() * 0.2;
  const rise = k.dur * 0.3;
  const osc = ac.createOscillator();
  osc.type = k.type;
  osc.frequency.setValueAtTime(k.from * pitch, t0);
  osc.frequency.linearRampToValueAtTime(k.peak * pitch, t0 + rise);
  osc.frequency.exponentialRampToValueAtTime(k.to * pitch, t0 + k.dur);
  if (k.wobble) {
    const lfo = ac.createOscillator();
    lfo.frequency.value = k.wobble;
    const depth = ac.createGain();
    depth.gain.value = 22;
    lfo.connect(depth).connect(osc.frequency);
    lfo.start(t0); lfo.stop(t0 + k.dur);
  }
  const f1 = ac.createBiquadFilter();
  f1.type = "bandpass"; f1.Q.value = 6;
  f1.frequency.setValueAtTime(k.vowel[0], t0);
  f1.frequency.linearRampToValueAtTime(k.vowel[1], t0 + rise);
  f1.frequency.linearRampToValueAtTime(k.vowel[2], t0 + k.dur);
  const peak = k.type === "square" ? 0.12 : 0.22;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.05);
  g.gain.setValueAtTime(peak, t0 + k.dur * 0.5);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + k.dur);
  osc.connect(f1).connect(g).connect(ac.destination);
  osc.start(t0); osc.stop(t0 + k.dur + 0.05);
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

let last = -1;

export function meowAndPurr() {
  let i = Math.floor(Math.random() * KINDS.length);
  if (i === last) i = (i + 1) % KINDS.length;
  last = i;
  const ac = getCtx();
  if (!ac) return i;
  const t = ac.currentTime + 0.02;
  meow(ac, t, KINDS[i]);
  purr(ac, t + KINDS[i].dur - 0.1);
  return i;
}
