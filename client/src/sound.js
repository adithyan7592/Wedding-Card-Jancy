// Tiny Web Audio sound effects (no audio files needed)
let ctx;
const ac = () => {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};

// ── Scratch noise: start on touch, setLevel while moving, stop on release
let noise;
export function scratchStart() {
  try {
    const c = ac();
    const buf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3200; f.Q.value = 0.9;
    const g = c.createGain(); g.gain.value = 0;
    src.connect(f).connect(g).connect(c.destination); src.start();
    noise = { src, g };
  } catch {}
}
export function scratchLevel(v) {
  if (!noise) return;
  const t = ac().currentTime;
  noise.g.gain.cancelScheduledValues(t);
  noise.g.gain.setTargetAtTime(Math.min(0.12, v), t, 0.03);
}
export function scratchStop() {
  if (!noise) return;
  const n = noise; noise = null;
  n.g.gain.setTargetAtTime(0, ac().currentTime, 0.05);
  setTimeout(() => { try { n.src.stop(); } catch {} }, 200);
}

// ── Sparkly chime for reveals
export function chime() {
  try {
    const c = ac();
    [659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.type = 'sine'; o.frequency.value = f;
      const t = c.currentTime + i * 0.09;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1.3);
    });
  } catch {}
}

// ── Soft "crack" for breaking the wax seal
export function sealCrack() {
  try {
    const c = ac();
    const buf = c.createBuffer(1, c.sampleRate * 0.15, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    const s = c.createBufferSource(); s.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400;
    const g = c.createGain(); g.gain.value = 0.5;
    s.connect(f).connect(g).connect(c.destination); s.start();
  } catch {}
}