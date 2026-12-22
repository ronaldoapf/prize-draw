// Envelopes curtos suavizam o início e o fim de cada nota.
function note(
  ctx: AudioContext,
  hz: number,
  endHz: number,
  volume: number,
  length: number,
  delay = 0,
) {
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.frequency.setValueAtTime(hz, start);
  oscillator.frequency.exponentialRampToValueAtTime(endHz, start + length);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + length);
}

export function suspense(ctx: AudioContext, progress: number) {
  const pitch = 1 + progress;
  note(ctx, 280 * pitch, 85 * pitch, 0.12, 0.19);
  note(ctx, 830 * pitch, 490 * pitch, 0.035, 0.055);
}

export function chime(ctx: AudioContext) {
  [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => {
    note(ctx, hz, hz, 0.095, 0.55, i * 0.065);
    note(ctx, hz * 2, hz * 2, 0.015, 0.2, i * 0.065);
  });
}
