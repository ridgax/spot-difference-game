// Synthesized WebAudio cues: no audio files, everything is oscillators and noise.
let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', volume = 0.16, slideTo = null) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + length);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }
export function unlockAudio() { ensureContext(); }

// A found difference: a bright two-note chime that climbs with the combo.
export function playFind(combo = 0) {
  const base = 660 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}

// A wrong click: a soft wooden thunk, never a buzzer.
export function playWrong() {
  tone(180, 0, 0.16, 'triangle', 0.2, 120);
  tone(90, 0, 0.2, 'sine', 0.14, 70);
}

export function playHint() {
  tone(880, 0, 0.4, 'sine', 0.1, 1320);
  tone(1760, 0.1, 0.35, 'sine', 0.05);
}

export function playTick() { tone(1200, 0, 0.05, 'square', 0.035); }

export function playFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.5, 'triangle', 0.16));
  tone(1318.5, 0.55, 0.8, 'sine', 0.14);
}

export function playClick() { tone(520, 0, 0.07, 'triangle', 0.08); }
