import type { Sound } from './engine';

let context: AudioContext | undefined;

// [start pitch, end pitch, seconds, delay]
const notes: Record<Sound, number[][]> = {
  jump: [[260, 520, 0.1, 0]],
  land: [[120, 80, 0.05, 0]],
  pixel: [[660, 660, 0.06, 0], [990, 990, 0.1, 0.06]],
  machine: [[180, 220, 0.06, 0]],
  spring: [[200, 900, 0.18, 0]],
  fall: [[400, 70, 0.35, 0]],
  pour: [[220, 110, 0.8, 0]],
  win: [[523, 523, 0.09, 0], [659, 659, 0.09, 0.09], [784, 784, 0.09, 0.18], [1047, 1047, 0.22, 0.27]],
};

export function playSound(sound: Sound) {
  context ??= new AudioContext();
  void context.resume();
  for (const [from, to, length, delay] of notes[sound]) {
    const start = context.currentTime + delay;
    const tone = context.createOscillator();
    const volume = context.createGain();
    tone.type = 'square';
    tone.frequency.setValueAtTime(from, start);
    tone.frequency.exponentialRampToValueAtTime(to, start + length);
    volume.gain.setValueAtTime(0.035, start);
    volume.gain.exponentialRampToValueAtTime(0.001, start + length);
    tone.connect(volume).connect(context.destination);
    tone.start(start);
    tone.stop(start + length);
  }
}
