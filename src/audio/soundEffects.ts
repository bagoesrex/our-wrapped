// Web Audio API synth sound effects for Our Wrapped 2026

let audioCtx: AudioContext | null = null;

const SLIDE_SWIPE_BASES = [330, 392, 440, 493.88, 523.25, 587.33, 440, 659.25];

function ensureCtx(): AudioContext | null {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function warmupAudio(): void {
  ensureCtx();
}

function playTone(
  enabled: boolean,
  freq: number,
  dur: number,
  type: OscillatorType = 'sine',
  vol = 0.05,
  delay = 0,
): void {
  if (!enabled) return;
  const ctx = ensureCtx();
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.01);
}

export function playIntroDropSfx(enabled: boolean): void {
  playTone(enabled, 110, 0.28, 'triangle', 0.09, 0);
  playTone(enabled, 440, 0.16, 'triangle', 0.06, 0.05);
  playTone(enabled, 659.25, 0.22, 'sine', 0.06, 0.12);
}

export function playSlideSwipeSfx(enabled: boolean, slideIdx: number): void {
  const base = SLIDE_SWIPE_BASES[slideIdx] ?? 440;
  playTone(enabled, base, 0.13, 'triangle', 0.055, 0);
  playTone(enabled, base * 1.25, 0.17, 'sine', 0.04, 0.05);
}

export function playQuizPopSfx(enabled: boolean): void {
  playTone(enabled, 523.25, 0.1, 'triangle', 0.06, 0);
  playTone(enabled, 783.99, 0.18, 'triangle', 0.06, 0.08);
}
