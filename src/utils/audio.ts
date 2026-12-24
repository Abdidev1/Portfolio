// Pure Web Audio API lo-fi ambient synth & UI foley engine

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private stepTimer: number | null = null;
  private step = 0;

  // Warm dreamy minor-9th / major-7th chord progression matching the chill video groove
  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [196.0, 246.94, 293.66, 349.23, 440.0], // G9sus
    [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (this.isPlaying) return;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.28, now, 0.25);

    this.step = 0;
    const stepMs = 260; // ~115 BPM 8th-note chill groove
    this.triggerStep();
    this.stepTimer = window.setInterval(() => this.triggerStep(), stepMs);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.12);
    }
  }

  private triggerStep(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const beatInBar = this.step % 16;
    const chordIdx = Math.floor(this.step / 16) % this.chords.length;
    const chord = this.chords[chordIdx];

    // Warm electric piano / pad chord on beat 0 and subtle syncopation on 6
    if (beatInBar === 0 || beatInBar === 6) {
      const gainLevel = beatInBar === 0 ? 0.08 : 0.04;
      const duration = beatInBar === 0 ? 2.2 : 1.1;
      chord.forEach((freq, i) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = i % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(980, now);
        filter.frequency.exponentialRampToValueAtTime(340, now + duration);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainLevel, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(filter);
        filter.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      });
    }

    // Soft deep sub-bass pulse on 0 and 8
    if (beatInBar === 0 || beatInBar === 8 || beatInBar === 14) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      const root = chord[0] * 0.25;
      osc.frequency.setValueAtTime(beatInBar === 0 ? root * 1.05 : root, now);
      osc.frequency.exponentialRampToValueAtTime(root, now + 0.08);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.18, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.5);
    }

    // Gentle muted kick on 0 and 10
    if (beatInBar === 0 || beatInBar === 10) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // Soft filtered noise hi-hat tick on even 8ths
    if (beatInBar % 2 === 1) {
      const bufferSize = this.ctx.sampleRate * 0.035;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 6500;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(beatInBar % 4 === 3 ? 0.045 : 0.022, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
      noise.connect(filter);
      filter.connect(g);
      g.connect(this.masterGain);
      noise.start(now);
    }

    this.step++;
  }

  public playTick(freq = 640, dur = 0.045): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + dur);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }
}

export const soundEngine = new AmbientSoundEngine();
