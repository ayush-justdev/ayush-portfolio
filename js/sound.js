/**
 * Multiverse Web Audio SFX & Adaptive Ambient Synthesizer 4.0
 * - Strictly opt-in (never autoplays without explicit user gesture)
 * - Loads 9 original WAV buffers from assets/audio/ with procedural oscillator fallbacks
 * - Master GainNode, dimension-reactive BiquadFilterNode ambient drone, cooldowns & visualizer
 */

const SoundEngine = (function () {
  'use strict';

  const STORAGE_KEY_ENABLED = 'ayush_sfx_enabled';
  const STORAGE_KEY_VOL = 'ayush_sfx_volume';
  const STORAGE_KEY_AMBIENT = 'ayush_sfx_ambient';

  const AUDIO_FILES = {
    intro: 'assets/audio/intro_impact.wav',
    portal: 'assets/audio/portal_open.wav',
    thwip: 'assets/audio/web_thwip.wav',
    swing: 'assets/audio/web_swing.wav',
    glitch: 'assets/audio/glitch_rift.wav',
    holo: 'assets/audio/holo_activate.wav',
    sweep: 'assets/audio/section_sweep.wav',
    click: 'assets/audio/ui_click.wav',
    ambient: 'assets/audio/ambient_hum.wav'
  };

  const DIMENSION_FILTER = {
    '1610': { freq: 340, q: 1.4, rate: 1.0 },
    '928': { freq: 920, q: 2.2, rate: 1.18 },
    '65': { freq: 680, q: 1.1, rate: 1.12 },
    '42': { freq: 210, q: 3.1, rate: 0.86 },
    collision: { freq: 540, q: 1.8, rate: 1.05 }
  };

  let audioCtx = null;
  let masterGain = null;
  let ambientGain = null;
  let ambientFilter = null;
  let analyser = null;
  let visualizerRaf = null;
  let buffers = {};
  let buffersLoading = false;
  let ambientSource = null;

  let currentDimension = '1610';
  let isSoundEnabled = false;
  let isAmbientEnabled = false;
  let masterVolume = 0.65;
  const lastCueTime = {};

  function ensureContext() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtor();
      masterGain = audioCtx.createGain();
      ambientGain = audioCtx.createGain();
      ambientFilter = audioCtx.createBiquadFilter();
      ambientFilter.type = 'lowpass';
      ambientFilter.frequency.value = DIMENSION_FILTER[currentDimension]?.freq || 340;
      ambientFilter.Q.value = DIMENSION_FILTER[currentDimension]?.q || 1.4;

      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 32;

      masterGain.gain.value = isSoundEnabled ? masterVolume : 0;
      ambientGain.gain.value = isAmbientEnabled && isSoundEnabled ? 0.28 : 0;

      ambientFilter.connect(ambientGain);
      ambientGain.connect(masterGain);
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (!buffersLoading && Object.keys(buffers).length === 0) {
      preloadBuffers();
    }
    return audioCtx;
  }

  async function preloadBuffers() {
    if (!audioCtx || buffersLoading) return;
    buffersLoading = true;
    await Promise.all(
      Object.entries(AUDIO_FILES).map(async ([key, url]) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          buffers[key] = await audioCtx.decodeAudioData(arr);
        } catch (e) {
          // Procedural fallback handles offline / file:// environments
        }
      })
    );
  }

  function canTrigger(cue, cooldownMs) {
    if (!isSoundEnabled) return false;
    const now = performance.now();
    if (lastCueTime[cue] && now - lastCueTime[cue] < cooldownMs) return false;
    lastCueTime[cue] = now;
    return true;
  }

  function playBufferOrFallback(key, gainScale, fallbackFn) {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    const buf = buffers[key];
    if (buf) {
      try {
        const src = ctx.createBufferSource();
        const cueGain = ctx.createGain();
        src.buffer = buf;
        cueGain.gain.value = gainScale;
        src.connect(cueGain);
        cueGain.connect(masterGain);
        src.start();
        pulseVisualizerFallback();
        return;
      } catch (e) {}
    }
    if (typeof fallbackFn === 'function') {
      fallbackFn(ctx, masterGain);
      pulseVisualizerFallback();
    }
  }

  function proceduralTone(freqStart, freqEnd, dur, type, peakGain) {
    return (ctx, dest) => {
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + dur);
        gain.gain.setValueAtTime(peakGain, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + dur);
      } catch (e) {}
    };
  }

  function applyDimensionProfile() {
    if (!audioCtx || !ambientFilter) return;
    const profile = DIMENSION_FILTER[currentDimension] || DIMENSION_FILTER['1610'];
    ambientFilter.frequency.setTargetAtTime(profile.freq, audioCtx.currentTime, 0.28);
    ambientFilter.Q.setTargetAtTime(profile.q, audioCtx.currentTime, 0.28);
    if (ambientSource && ambientSource.playbackRate) {
      ambientSource.playbackRate.setTargetAtTime(profile.rate, audioCtx.currentTime, 0.28);
    }
  }

  function startAmbientLoop() {
    if (!isSoundEnabled || !isAmbientEnabled) return;
    const ctx = ensureContext();
    if (!ctx || !ambientGain || ambientSource) return;

    const tryStart = () => {
      if (!isSoundEnabled || !isAmbientEnabled || ambientSource) return;
      const profile = DIMENSION_FILTER[currentDimension] || DIMENSION_FILTER['1610'];
      if (buffers.ambient) {
        const src = ctx.createBufferSource();
        src.buffer = buffers.ambient;
        src.loop = true;
        src.playbackRate.value = profile.rate;
        src.connect(ambientFilter);
        src.start();
        ambientSource = src;
      } else {
        const osc = ctx.createOscillator();
        const padGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 55 * profile.rate;
        padGain.gain.value = 0.08;
        osc.connect(padGain);
        padGain.connect(ambientFilter);
        osc.start();
        ambientSource = osc;
      }
      ambientGain.gain.setTargetAtTime(0.28, ctx.currentTime, 0.25);
    };

    if (buffers.ambient) tryStart();
    else preloadBuffers().then(tryStart);
  }

  function stopAmbientLoop() {
    if (ambientSource) {
      try {
        ambientSource.stop();
        ambientSource.disconnect();
      } catch (e) {}
      ambientSource = null;
    }
    if (audioCtx && ambientGain) {
      ambientGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.08);
    }
  }

  function updateMasterGain() {
    if (audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(isSoundEnabled ? masterVolume : 0, audioCtx.currentTime, 0.04);
    }
  }

  function syncUI() {
    [
      document.getElementById('sfx-toggle'),
      document.getElementById('mobile-sfx-toggle')
    ].filter(Boolean).forEach((btn) => {
      btn.classList.toggle('active', isSoundEnabled);
      btn.setAttribute('aria-pressed', isSoundEnabled ? 'true' : 'false');
    });

    document.querySelectorAll('.sfx-status').forEach((el) => {
      el.textContent = isSoundEnabled ? 'ON' : 'OFF';
    });

    const volSlider = document.getElementById('sfx-volume-slider');
    const volReadout = document.getElementById('sfx-volume-readout');
    if (volSlider) volSlider.value = String(Math.round(masterVolume * 100));
    if (volReadout) volReadout.textContent = `${Math.round(masterVolume * 100)}%`;

    const ambientBtn = document.getElementById('sfx-ambient-toggle');
    if (ambientBtn) {
      ambientBtn.classList.toggle('active', isSoundEnabled && isAmbientEnabled);
      ambientBtn.setAttribute('aria-pressed', isSoundEnabled && isAmbientEnabled ? 'true' : 'false');
      const status = ambientBtn.querySelector('.ambient-status');
      if (status) status.textContent = isSoundEnabled && isAmbientEnabled ? 'ON' : 'OFF';
    }

    document.documentElement.classList.toggle('sfx-live', isSoundEnabled);
    if (isSoundEnabled) startVisualizer();
    else stopVisualizer();
  }

  function startVisualizer() {
    const bars = document.querySelectorAll('.sfx-viz-bar');
    if (!bars.length || visualizerRaf) return;
    const freqData = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;

    const tick = () => {
      if (!isSoundEnabled || document.hidden) {
        visualizerRaf = null;
        bars.forEach((b) => { b.style.transform = 'scaleY(0.22)'; });
        return;
      }
      if (analyser && freqData) {
        analyser.getByteFrequencyData(freqData);
        bars.forEach((bar, i) => {
          const val = freqData[i % freqData.length] || 0;
          const level = Math.max(0.22, Math.min(1, val / 165 + (isAmbientEnabled ? 0.16 : 0)));
          bar.style.transform = `scaleY(${level.toFixed(2)})`;
        });
      }
      visualizerRaf = requestAnimationFrame(tick);
    };
    visualizerRaf = requestAnimationFrame(tick);
  }

  function stopVisualizer() {
    if (visualizerRaf) {
      cancelAnimationFrame(visualizerRaf);
      visualizerRaf = null;
    }
    document.querySelectorAll('.sfx-viz-bar').forEach((b) => { b.style.transform = 'scaleY(0.22)'; });
  }

  let fallbackPulseTimer = null;
  function pulseVisualizerFallback() {
    if (!isSoundEnabled || visualizerRaf) return;
    const bars = document.querySelectorAll('.sfx-viz-bar');
    bars.forEach((b, idx) => {
      const h = 0.45 + ((idx * 17) % 5) * 0.11;
      b.style.transform = `scaleY(${h.toFixed(2)})`;
    });
    clearTimeout(fallbackPulseTimer);
    fallbackPulseTimer = setTimeout(() => {
      bars.forEach((b) => { b.style.transform = 'scaleY(0.22)'; });
    }, 180);
  }

  function enableSound(withAmbient = false) {
    isSoundEnabled = true;
    if (withAmbient) isAmbientEnabled = true;
    ensureContext();
    updateMasterGain();
    applyDimensionProfile();
    if (isAmbientEnabled) startAmbientLoop();
    try {
      localStorage.setItem(STORAGE_KEY_ENABLED, '1');
      if (withAmbient) localStorage.setItem(STORAGE_KEY_AMBIENT, '1');
    } catch (e) {}
    syncUI();
  }

  function disableSound() {
    isSoundEnabled = false;
    stopAmbientLoop();
    updateMasterGain();
    try { localStorage.setItem(STORAGE_KEY_ENABLED, '0'); } catch (e) {}
    syncUI();
  }

  function toggleSound() {
    if (isSoundEnabled) disableSound();
    else {
      enableSound(false);
      playClick(true);
    }
    return isSoundEnabled;
  }

  function setVolume(val) {
    const parsed = Math.max(0, Math.min(1, Number(val)));
    if (Number.isNaN(parsed)) return masterVolume;
    masterVolume = parsed;
    if (parsed === 0 && isSoundEnabled) disableSound();
    else updateMasterGain();
    try { localStorage.setItem(STORAGE_KEY_VOL, String(masterVolume)); } catch (e) {}
    syncUI();
    return masterVolume;
  }

  function toggleAmbient() {
    isAmbientEnabled = !isAmbientEnabled;
    if (isAmbientEnabled && !isSoundEnabled) enableSound(true);
    else if (isAmbientEnabled && isSoundEnabled) {
      ensureContext();
      startAmbientLoop();
    } else stopAmbientLoop();
    try { localStorage.setItem(STORAGE_KEY_AMBIENT, isAmbientEnabled ? '1' : '0'); } catch (e) {}
    syncUI();
    return isAmbientEnabled;
  }

  function setDimension(dimId) {
    if (!DIMENSION_FILTER[dimId]) return;
    currentDimension = dimId;
    applyDimensionProfile();
  }

  function loadPreference() {
    try {
      const savedVol = parseFloat(localStorage.getItem(STORAGE_KEY_VOL) || '');
      if (!Number.isNaN(savedVol)) masterVolume = Math.max(0, Math.min(1, savedVol));
      isAmbientEnabled = localStorage.getItem(STORAGE_KEY_AMBIENT) === '1';
      if (localStorage.getItem(STORAGE_KEY_ENABLED) === '1') {
        document.addEventListener('pointerdown', () => {
          if (localStorage.getItem(STORAGE_KEY_ENABLED) === '1') enableSound(isAmbientEnabled);
        }, { once: true, passive: true });
      }
    } catch (e) {}
    syncUI();
  }

  function playIntro() {
    if (!canTrigger('intro', 650)) return;
    playBufferOrFallback('intro', 0.9, proceduralTone(98, 42, 0.72, 'triangle', 0.25));
  }

  function playPortal() {
    if (!canTrigger('portal', 380)) return;
    playBufferOrFallback('portal', 0.78, proceduralTone(160, 620, 0.48, 'sine', 0.14));
  }

  function playThwip() {
    if (!canTrigger('thwip', 180)) return;
    playBufferOrFallback('thwip', 0.82, proceduralTone(380, 1400, 0.16, 'sawtooth', 0.12));
  }

  function playSwing() {
    if (!canTrigger('swing', 420)) return;
    playBufferOrFallback('swing', 0.65, proceduralTone(120, 220, 0.3, 'triangle', 0.09));
  }

  function playGlitch() {
    if (!canTrigger('glitch', 250)) return;
    playBufferOrFallback('glitch', 0.68, proceduralTone(640, 190, 0.22, 'square', 0.08));
  }

  function playHolo() {
    if (!canTrigger('holo', 220)) return;
    playBufferOrFallback('holo', 0.7, proceduralTone(580, 1160, 0.26, 'sine', 0.11));
  }

  function playSweep() {
    if (!canTrigger('sweep', 220)) return;
    playBufferOrFallback('sweep', 0.62, proceduralTone(300, 560, 0.18, 'sine', 0.07));
  }

  function playClick(force = false) {
    if (!force && !canTrigger('click', 65)) return;
    playBufferOrFallback('click', 0.5, proceduralTone(760, 1120, 0.045, 'sine', 0.08));
  }

  function playHover() {
    if (!canTrigger('hover', 95)) return;
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    proceduralTone(340, 420, 0.028, 'sine', 0.02)(ctx, masterGain);
  }

  function playAction() {
    if (!canTrigger('action', 120)) return;
    playBufferOrFallback('holo', 0.6, proceduralTone(440, 880, 0.12, 'triangle', 0.08));
  }

  function playTerminalKey() {
    if (!canTrigger('key', 35)) return;
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    const f = 460 + Math.random() * 190;
    proceduralTone(f, f * 1.12, 0.024, 'sine', 0.018)(ctx, masterGain);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (audioCtx && audioCtx.state === 'running') audioCtx.suspend().catch(() => {});
    } else if (isSoundEnabled && audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
      startVisualizer();
    }
  });

  return {
    init: ensureContext,
    enable: enableSound,
    disable: disableSound,
    toggle: toggleSound,
    setVolume,
    toggleAmbient,
    setDimension,
    loadPreference,
    intro: playIntro,
    portal: playPortal,
    thwip: playThwip,
    swing: playSwing,
    glitch: playGlitch,
    holo: playHolo,
    hover: playHover,
    click: playClick,
    sweep: playSweep,
    action: playAction,
    key: playTerminalKey,
    isEnabled: () => isSoundEnabled,
    isAmbient: () => isAmbientEnabled,
    getVolume: () => masterVolume,
    getDimension: () => currentDimension
  };
})();

window.SoundEngine = SoundEngine;

document.addEventListener('DOMContentLoaded', () => {
  SoundEngine.loadPreference();

  const sfxBtn = document.getElementById('sfx-toggle');
  const mobileSfxBtn = document.getElementById('mobile-sfx-toggle');
  const popover = document.getElementById('sound-popover');
  const popoverTrigger = document.getElementById('sound-panel-btn');
  const volSlider = document.getElementById('sfx-volume-slider');
  const ambientBtn = document.getElementById('sfx-ambient-toggle');

  if (sfxBtn) {
    sfxBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const state = SoundEngine.toggle();
      if (window.showToast) window.showToast(state ? 'Audio SFX enabled' : 'Audio SFX muted');
    });
  }

  if (mobileSfxBtn) {
    mobileSfxBtn.addEventListener('click', () => {
      const state = SoundEngine.toggle();
      if (window.showToast) window.showToast(state ? 'Audio SFX enabled' : 'Audio SFX muted');
    });
  }

  if (popover && popoverTrigger) {
    popoverTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = popover.classList.toggle('open');
      popoverTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (popover.classList.contains('open') && !popover.contains(e.target) && e.target !== popoverTrigger) {
        popover.classList.remove('open');
        popoverTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popover.classList.contains('open')) {
        popover.classList.remove('open');
        popoverTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (volSlider) {
    volSlider.addEventListener('input', (e) => SoundEngine.setVolume(Number(e.target.value) / 100));
  }

  if (ambientBtn) {
    ambientBtn.addEventListener('click', () => {
      const state = SoundEngine.toggleAmbient();
      if (window.showToast) window.showToast(state ? 'Adaptive dimension drone active' : 'Ambient drone muted');
    });
  }

  document.querySelectorAll('a, button:not(#sfx-toggle):not(#mobile-sfx-toggle):not(#sound-panel-btn), .skill-badge, .skill-filter-btn, .dock-dim-btn').forEach((el) => {
    el.addEventListener('mouseenter', () => SoundEngine.hover());
    el.addEventListener('click', () => SoundEngine.click());
  });
});
