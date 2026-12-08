/* ============================================================
   soundFx.js — Lightweight Zero-Asset Web Audio UI Synthesizer
   Safe against browser autoplay policies, zero network overhead
   ============================================================ */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

function playTone(freq, duration = 0.14, type = 'sine', volume = 0.05, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playProfileOpen(enabled = true) {
  if (!enabled) return;
  playTone(392, 0.14, 'triangle', 0.04, 0);
  playTone(523.25, 0.2, 'sine', 0.045, 0.08);
}

export function playCardReveal(stepIndex = 0, enabled = true) {
  if (!enabled) return;
  const notes = [440, 523.25, 659.25];
  const baseFreq = notes[stepIndex % notes.length];
  playTone(baseFreq, 0.16, 'triangle', 0.045, 0);
  playTone(baseFreq * 1.25, 0.22, 'sine', 0.035, 0.06);
}

export function playToggleSound(enabled = true) {
  if (!enabled) return;
  unlockAudio();
  playTone(587.33, 0.1, 'sine', 0.045, 0);
  playTone(783.99, 0.14, 'sine', 0.04, 0.06);
}
