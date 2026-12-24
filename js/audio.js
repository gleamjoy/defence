/* Procedural Web Audio SFX Engine (zero external assets required) */
window.SFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.14, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoise(duration, volume = 0.16, filterFreq = 900, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(c.sampleRate * duration));
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.5);
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    const gain = c.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  return {
    get muted() {
      return muted;
    },
    unlock() {
      ensureCtx();
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    sword() {
      playNoise(0.11, 0.14, 2400);
      playTone(460, 150, 0.11, 'triangle', 0.11);
    },
    shield() {
      playTone(210, 75, 0.18, 'square', 0.13);
      playTone(540, 260, 0.14, 'triangle', 0.1);
      playNoise(0.14, 0.15, 700);
    },
    spear() {
      playNoise(0.08, 0.12, 3200);
      playTone(720, 240, 0.1, 'sawtooth', 0.09);
    },
    bow() {
      playTone(520, 190, 0.09, 'triangle', 0.11);
      playNoise(0.06, 0.08, 3500);
    },
    kunai() {
      playTone(980, 420, 0.07, 'sine', 0.09);
      playTone(1240, 520, 0.07, 'triangle', 0.07, 0.03);
    },
    flame() {
      playNoise(0.12, 0.11, 1200);
      playTone(170, 95, 0.1, 'sawtooth', 0.045);
    },
    hammer() {
      playNoise(0.22, 0.24, 380);
      playTone(155, 42, 0.24, 'square', 0.17);
      playTone(320, 110, 0.15, 'triangle', 0.1, 0.02);
    },
    gatling() {
      playNoise(0.045, 0.11, 2200);
      playTone(340, 130, 0.045, 'sawtooth', 0.075);
    },
    laser() {
      playTone(1480, 320, 0.13, 'sawtooth', 0.09);
      playTone(2100, 620, 0.11, 'sine', 0.08, 0.01);
    },
    laserBeam() {
      playTone(680, 740, 0.16, 'sawtooth', 0.032);
      playTone(1360, 1420, 0.16, 'sine', 0.028);
    },
    gauntlet() {
      playNoise(0.32, 0.28, 320);
      playTone(125, 32, 0.3, 'sawtooth', 0.2);
      playTone(210, 60, 0.18, 'square', 0.12, 0.03);
    },
    ultimate() {
      // Heroic leap + electric thunder crack!
      playTone(260, 780, 0.18, 'triangle', 0.14);
      playNoise(0.35, 0.28, 1800, 0.06);
      playTone(980, 140, 0.28, 'sawtooth', 0.14, 0.08);
      playTone(1450, 220, 0.22, 'square', 0.09, 0.12);
    },
    missileFall() {
      playTone(620, 210, 0.22, 'sine', 0.07);
    },
    bossCharge() {
      playTone(140, 620, 0.45, 'sawtooth', 0.11);
      playTone(280, 960, 0.45, 'sine', 0.08, 0.05);
    },
    bossBeam() {
      playNoise(0.32, 0.22, 1600);
      playTone(110, 82, 0.32, 'sawtooth', 0.16);
      playTone(520, 440, 0.28, 'square', 0.08);
    },
    godzillaRoar() {
      // Iconic monstrous kaiju roar: metallic screech diving into a thunderous sub-bass growl!
      playNoise(0.68, 0.28, 720, 0.04);
      playTone(540, 145, 0.36, 'sawtooth', 0.14, 0.0);
      playTone(480, 72, 0.58, 'sawtooth', 0.16, 0.08);
      playTone(140, 46, 0.65, 'square', 0.13, 0.12);
      playTone(860, 290, 0.24, 'triangle', 0.09, 0.02);
    },
    darkRevert() {
      playTone(320, 160, 0.22, 'triangle', 0.11);
      playTone(210, 110, 0.26, 'sine', 0.09, 0.06);
    },
    atomicBreath() {
      playNoise(0.18, 0.16, 1500);
      playTone(260, 110, 0.16, 'sawtooth', 0.09);
      playTone(740, 420, 0.14, 'sine', 0.07);
    },
    cannon() {
      playNoise(0.28, 0.25, 420);
      playTone(145, 36, 0.26, 'sawtooth', 0.2);
    },
    explosion() {
      playNoise(0.45, 0.32, 550);
      playTone(130, 26, 0.42, 'sawtooth', 0.22);
      playTone(90, 22, 0.35, 'square', 0.14, 0.04);
    },
    grenadeThrow() {
      playTone(300, 560, 0.11, 'sine', 0.09);
    },
    hit() {
      playTone(190, 95, 0.06, 'square', 0.06);
    },
    zombieDie() {
      playTone(240, 75, 0.14, 'sawtooth', 0.08);
    },
    coin() {
      playTone(1046, 1318, 0.08, 'sine', 0.08);
      playTone(1318, 1568, 0.09, 'sine', 0.07, 0.05);
    },
    heal() {
      playTone(440, 660, 0.16, 'sine', 0.11);
      playTone(660, 880, 0.2, 'triangle', 0.11, 0.09);
    },
    power() {
      playTone(220, 440, 0.22, 'sawtooth', 0.11);
      playTone(330, 660, 0.26, 'triangle', 0.12, 0.08);
      playTone(440, 880, 0.32, 'sine', 0.12, 0.16);
    },
    build() {
      playTone(180, 260, 0.1, 'square', 0.1);
      playTone(320, 480, 0.12, 'triangle', 0.11, 0.07);
    },
    towerHit() {
      playNoise(0.16, 0.18, 500);
      playTone(120, 55, 0.16, 'square', 0.14);
    },
    waveStart() {
      playTone(220, 220, 0.18, 'sawtooth', 0.1);
      playTone(293.66, 293.66, 0.24, 'sawtooth', 0.11, 0.14);
      playTone(329.63, 329.63, 0.36, 'triangle', 0.12, 0.3);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, n, 0.28, 'triangle', 0.13, i * 0.11));
    },
    defeat() {
      const notes = [329.63, 293.66, 246.94, 174.61];
      notes.forEach((n, i) => playTone(n, n * 0.94, 0.32, 'sawtooth', 0.11, i * 0.14));
    }
  };
})();
