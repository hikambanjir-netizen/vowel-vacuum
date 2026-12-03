// audio.js — tiny synthesized sound effects with WebAudio.
// No audio files: every sound is an oscillator blip shaped in code, so
// the game stays fully self-contained. Sounds only start after the
// player's first key press or click, which is when browsers allow them.

let ctx = null;

function ensureContext() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    ctx = null;
  }
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  unlock() {
    ensureContext();
  },
  fill(step) {
    // A rising note ladder as the blanks fill in: the pitch climbs with
    // each vowel so a finished word sounds like a little run up a scale.
    tone(420 + step * 90, 0, 0.09, 'triangle', 0.10);
  },
  wrong() {
    tone(140, 0, 0.14, 'sawtooth', 0.06);
    tone(110, 0.02, 0.14, 'sawtooth', 0.05);
  },
  rescued(golden) {
    const base = golden ? 660 : 520;
    tone(base, 0, 0.10, 'triangle', 0.11);
    tone(base * 1.25, 0.07, 0.10, 'triangle', 0.11);
    tone(base * 1.5, 0.14, 0.16, 'triangle', 0.12);
  },
  landed() {
    tone(90, 0, 0.22, 'square', 0.08);
    tone(60, 0.03, 0.26, 'square', 0.07);
  },
  gameOver() {
    tone(392, 0, 0.16, 'triangle', 0.10);
    tone(330, 0.16, 0.16, 'triangle', 0.10);
    tone(262, 0.32, 0.30, 'triangle', 0.11);
  },
};
