"use client";

/**
 * Lightweight, zero-dependency Web Audio synthesizer producing a warm,
 * ambient pulsing marimba/pad soundtrack inspired by the attached showreel.
 * Audio only starts after an explicit user toggle (respecting browser autoplay policy).
 */

const CHORD_PROGRESSIONS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [293.66, 349.23, 440.0, 523.25], // Dm7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [246.94, 293.66, 392.0, 493.88], // G6/B
];

const PLUCK_NOTES = [523.25, 659.25, 783.99, 987.77, 880.0, 659.25, 587.33, 783.99];

export class IntroAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private active = false;

  start(): boolean {
    if (typeof window === "undefined") return false;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.14;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      this.active = true;
      this.playPulse();
      if (this.intervalId === null) {
        this.intervalId = window.setInterval(() => {
          if (this.active) this.playPulse();
        }, 420);
      }
      return true;
    } catch {
      return false;
    }
  }

  stop(): void {
    this.active = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  triggerSceneChime(sceneIndex: number): void {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const chord = CHORD_PROGRESSIONS[sceneIndex % CHORD_PROGRESSIONS.length];
    chord.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now + i * 0.045);

      gain.gain.setValueAtTime(0.0001, now + i * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.045 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 1.15);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 1.2);
    });
  }

  private playPulse(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freq = PLUCK_NOTES[this.step % PLUCK_NOTES.length];
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.36);

    if (this.step % 4 === 0) {
      const chord =
        CHORD_PROGRESSIONS[
          Math.floor(this.step / 4) % CHORD_PROGRESSIONS.length
        ];
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = "triangle";
      bassOsc.frequency.setValueAtTime(chord[0] / 2, now);
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.08, now + 0.12);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      bassOsc.connect(bassGain);
      bassGain.connect(this.masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 1.5);
    }

    this.step += 1;
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
