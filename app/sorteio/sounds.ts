// Mixagem de duas gravações CC0, com o ataque do prato aos 10 segundos.
// https://freesound.org/people/MissloonerVoiceOver255/sounds/569113/
// https://freesound.org/people/Scheffler/sounds/201211/
const crashAt = 10;
let recording: Promise<AudioBuffer | null> | undefined;

export function preloadAudio() {
  recording ??= fetch("/rufar.mp3")
    .then((response) => {
      if (!response.ok) throw new Error("Áudio indisponível");
      return response.arrayBuffer();
    })
    .then((data) => new OfflineAudioContext(2, 1, 44100).decodeAudioData(data))
    .catch(() => {
      recording = undefined;
      return null;
    });
  return recording;
}

export async function drumRoll(ctx: AudioContext, seconds: number) {
  const end = ctx.currentTime + seconds;
  const buffer = await preloadAudio();
  const now = ctx.currentTime;
  if (!buffer || ctx.state === "closed" || now >= end) return;

  // Comece pelo trecho que termina na revelação, preservando o ritmo original.
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.65, Math.min(now + 0.035, end));
  gain.gain.linearRampToValueAtTime(0.85, end);
  source.connect(gain).connect(ctx.destination);
  source.start(now, crashAt - (end - now), end - now);
}

export async function cymbalCrash(ctx: AudioContext) {
  const buffer = await preloadAudio();
  if (!buffer || ctx.state === "closed") return;

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.value = 0.85;
  source.connect(gain).connect(ctx.destination);
  source.start(0, crashAt);
}
