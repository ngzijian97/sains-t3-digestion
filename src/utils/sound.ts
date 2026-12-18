class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (!muted) {
      this.ensureContext();
    }
  }

  public isMuted() {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0
  ) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(523.25, 0.09, 'sine', 0.1);
  }

  public playOrganSelect(order: number) {
    const scale = [392, 440, 493.88, 523.25, 587.33, 659.25];
    const freq = scale[(order - 1) % scale.length] ?? 523.25;
    this.playTone(freq, 0.16, 'triangle', 0.13);
  }

  public playModalOpen() {
    this.playTone(523.25, 0.1, 'sine', 0.1, 0);
    this.playTone(659.25, 0.14, 'sine', 0.1, 0.07);
  }

  public playReset() {
    this.playTone(440, 0.08, 'sine', 0.08, 0);
    this.playTone(349.23, 0.1, 'sine', 0.08, 0.06);
  }

  public playSqueeze(progress: number) {
    const freq = 220 + Math.min(1, progress) * 180;
    this.playTone(freq, 0.11, 'triangle', 0.11);
  }

  public playSuccess() {
    this.playTone(523.25, 0.1, 'sine', 0.12, 0);
    this.playTone(659.25, 0.1, 'sine', 0.12, 0.08);
    this.playTone(783.99, 0.18, 'sine', 0.13, 0.16);
  }

  public playCorrect() {
    this.playTone(587.33, 0.1, 'triangle', 0.14, 0);
    this.playTone(783.99, 0.12, 'triangle', 0.15, 0.09);
    this.playTone(1046.5, 0.24, 'sine', 0.16, 0.18);
  }

  public playWrong() {
    this.playTone(220, 0.14, 'sawtooth', 0.1, 0);
    this.playTone(165, 0.22, 'sawtooth', 0.11, 0.13);
  }

  public playTimerEnd() {
    this.playTone(659.25, 0.12, 'sine', 0.12, 0);
    this.playTone(659.25, 0.12, 'sine', 0.12, 0.16);
    this.playTone(880, 0.24, 'sine', 0.14, 0.32);
  }
}

export const soundEngine = new SoundEngine();
