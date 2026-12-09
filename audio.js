const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        ctx = new AudioContextClass();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.12, type = "sine", gainPeak = 0.12, delay = 0) {
    const audio = ensureCtx();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setEnabled(val) {
      enabled = Boolean(val);
      if (enabled) ensureCtx();
    },
    isEnabled() {
      return enabled;
    },
    click() {
      tone(520, 0.06, "triangle", 0.08);
    },
    lock() {
      tone(440, 0.09, "triangle", 0.11, 0);
      tone(660, 0.12, "sine", 0.11, 0.07);
    },
    scan() {
      tone(380, 0.08, "sawtooth", 0.07, 0);
      tone(570, 0.08, "sawtooth", 0.07, 0.07);
      tone(760, 0.11, "sine", 0.09, 0.14);
    },
    safeHit() {
      tone(587.33, 0.1, "sine", 0.12, 0);
      tone(880, 0.14, "triangle", 0.11, 0.08);
    },
    alertBomb() {
      tone(190, 0.22, "sawtooth", 0.16, 0);
      tone(125, 0.28, "square", 0.14, 0.12);
    },
    victory() {
      tone(523.25, 0.11, "triangle", 0.12, 0);
      tone(659.25, 0.11, "triangle", 0.12, 0.1);
      tone(783.99, 0.11, "triangle", 0.12, 0.2);
      tone(1046.5, 0.25, "sine", 0.14, 0.3);
    }
  };
})();
