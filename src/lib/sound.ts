class SoundManager {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, endFreq),
          start + duration
        );
      }
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    } catch {
      // Ignore audio failures when autoplay policy blocks playback
    }
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  nod() {
    this.playTone(520, 0.06, 'triangle', 0.06, 0, 680);
  }

  chat() {
    this.playTone(660, 0.07, 'sine', 0.06, 0);
    this.playTone(880, 0.09, 'sine', 0.06, 0.06);
  }

  thumb() {
    this.playTone(440, 0.08, 'sine', 0.06, 0, 660);
    this.playTone(880, 0.12, 'triangle', 0.05, 0.07, 1046);
  }

  camToggle(isOff: boolean) {
    if (isOff) {
      this.playTone(420, 0.1, 'sine', 0.06, 0, 240);
    } else {
      this.playTone(260, 0.1, 'sine', 0.06, 0, 480);
    }
  }

  buyUpgrade() {
    this.playTone(523.25, 0.08, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.08, 'triangle', 0.07, 0.07);
    this.playTone(783.99, 0.14, 'triangle', 0.08, 0.14);
  }

  qteAlarm() {
    this.playTone(880, 0.12, 'square', 0.06, 0);
    this.playTone(660, 0.12, 'square', 0.06, 0.14);
    this.playTone(880, 0.14, 'square', 0.07, 0.28);
  }

  qteSuccess() {
    this.playTone(587.33, 0.08, 'sine', 0.07, 0);
    this.playTone(880, 0.16, 'sine', 0.08, 0.08);
  }

  qteFail() {
    this.playTone(220, 0.18, 'sawtooth', 0.07, 0, 130);
    this.playTone(150, 0.24, 'sawtooth', 0.07, 0.16, 90);
  }

  gameOver(reason: 'insane' | 'fired') {
    if (reason === 'fired') {
      this.playTone(330, 0.2, 'sawtooth', 0.08, 0);
      this.playTone(293.66, 0.2, 'sawtooth', 0.08, 0.22);
      this.playTone(246.94, 0.45, 'sawtooth', 0.09, 0.44);
    } else {
      this.playTone(600, 0.15, 'square', 0.07, 0, 120);
      this.playTone(180, 0.35, 'sawtooth', 0.08, 0.16, 65);
    }
  }
}

export const soundFx = new SoundManager();
