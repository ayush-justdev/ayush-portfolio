/**
 * Core Multiverse Orchestrator // SPIDER-VERSE: THE MULTIVERSE EXPERIENCE 4.0
 * - 5-Scene IntroController (Skippable, Session-Aware, Replayable, Reduced-Motion Safe)
 * - MultiverseEngine (5 Dimensions, 5 Distinct Transition Styles, Scroll Sync, Dock + Keyboard 1-5)
 * - Earth-928 Holographic Skill Topology + Filters
 * - ThemeManager, Desktop Spotlight/Reticle, 3D Tilt, Magnetic CTAs, Swinger Observer, Easter Eggs
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const DIMENSIONS = {
    '1610': {
      code: 'EARTH-1610',
      label: 'EARTH-1610 // MILES MORALES',
      target: '#hero',
      txClass: 'tx-web-expand',
      sound: 'swing'
    },
    '928': {
      code: 'EARTH-928',
      label: 'EARTH-928 // SPIDER-MAN 2099',
      target: '#about',
      txClass: 'tx-holo-scan',
      sound: 'holo'
    },
    '65': {
      code: 'EARTH-65',
      label: 'EARTH-65 // SPIDER-GWEN',
      target: '#projects',
      txClass: 'tx-comic-shatter',
      sound: 'sweep'
    },
    '42': {
      code: 'EARTH-42',
      label: 'EARTH-42 // PROWLER',
      target: '#experience',
      txClass: 'tx-glitch-rift',
      sound: 'glitch'
    },
    collision: {
      code: 'COLLISION',
      label: 'NEXUS // COLLISION DIMENSION',
      target: '#contact',
      txClass: 'tx-collider-burst',
      sound: 'portal'
    }
  };

  // --- Toast Notification System ---
  window.showToast = function (message, duration = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color: var(--dim-accent);">◆</span><span></span>`;
    toast.querySelector('span:last-child').textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  // --- Theme Manager ---
  const ThemeManager = (function () {
    const STORAGE_KEY = 'ayush_portfolio_theme';
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');

    function getPreferredTheme() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') return saved;
      } catch (e) {}
      return 'dark';
    }

    function applyTheme(theme, playAudio = false) {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}

      document.querySelectorAll('.theme-status-text').forEach((el) => {
        el.textContent = theme === 'light' ? 'LIGHT' : 'DARK';
      });
      [themeToggleBtn, mobileThemeToggleBtn].filter(Boolean).forEach((btn) => {
        btn.setAttribute('aria-label', `Switch UI theme (current: ${theme})`);
      });
      if (playAudio && window.SoundEngine) window.SoundEngine.action();
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    function toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const target = current === 'dark' ? 'light' : 'dark';
      applyTheme(target, true);
      window.showToast(target === 'light'
        ? 'LIGHT MODE // GWEN STACY ENTERED EARTH-65'
        : 'DARK MODE // MILES MORALES ENTERED EARTH-1610');
    }

    function init() {
      applyTheme(getPreferredTheme(), false);
      if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
      if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);
    }

    return {
      init,
      toggle: toggleTheme,
      set: (mode) => { if (mode === 'light' || mode === 'dark') applyTheme(mode, true); },
      get: () => document.documentElement.getAttribute('data-theme') || 'dark'
    };
  })();

  window.ThemeManager = ThemeManager;
  ThemeManager.init();

  // --- Spider-Verse 4.5 Dual-Hero Web-Drop System (One-Time Inverted Entrance) ---
  const DualHeroController = (function () {
    const swingerContainer = document.getElementById('hero-swinger');
    const milesEl = document.getElementById('hero-miles');
    const gwenEl = document.getElementById('hero-gwen');
    const portalFlash = document.getElementById('dual-hero-portal-flash');
    const hintEl = document.getElementById('hero-swinger-hint');

    let activeHero = 'miles';
    let switchToken = 0;
    let actionTimers = [];
    let settledHero = null;

    function clearTimers() {
      actionTimers.forEach((t) => clearTimeout(t));
      actionTimers = [];
    }

    function targetHeroForTheme(theme) {
      return theme === 'light' ? 'gwen' : 'miles';
    }

    function getEl(hero) {
      return hero === 'gwen' ? gwenEl : milesEl;
    }

    function updateHint(hero) {
      if (!hintEl) return;
      hintEl.textContent = hero === 'gwen'
        ? 'CLICK GWEN FOR WEB THWIP • GHOST-SPIDER SWING'
        : 'CLICK MILES FOR WEB THWIP • EARTH-1610 SWING';
    }

    function setWaiting(el, hidden) {
      if (!el) return;
      el.classList.remove('is-active', 'drop-entering', 'drop-exiting', 'drop-settled');
      el.classList.add('drop-waiting');
      if (hidden) el.classList.add('is-inactive');
      else el.classList.remove('is-inactive');
      el.setAttribute('aria-hidden', 'true');
    }

    function setSettled(el, otherEl, hero) {
      if (portalFlash) portalFlash.className = 'dual-hero-portal-flash';
      if (el) {
        el.classList.remove('is-inactive', 'drop-waiting', 'drop-entering', 'drop-exiting');
        el.classList.add('is-active', 'drop-settled');
        el.setAttribute('aria-hidden', 'false');
      }
      if (otherEl) {
        setWaiting(otherEl, true);
      }
      settledHero = hero;
    }

    function syncImmediate(theme) {
      clearTimers();
      const target = targetHeroForTheme(theme || ThemeManager.get());
      activeHero = target;
      if (swingerContainer) swingerContainer.setAttribute('data-active-hero', target);
      updateHint(target);
      setSettled(getEl(target), getEl(target === 'gwen' ? 'miles' : 'gwen'), target);
    }

    function prepareInitialWaiting(theme) {
      clearTimers();
      const target = targetHeroForTheme(theme || ThemeManager.get());
      activeHero = target;
      settledHero = null;
      if (swingerContainer) swingerContainer.setAttribute('data-active-hero', target);
      updateHint(target);
      if (prefersReducedMotion) {
        setSettled(getEl(target), getEl(target === 'gwen' ? 'miles' : 'gwen'), target);
      } else {
        setWaiting(milesEl, target !== 'miles');
        setWaiting(gwenEl, target !== 'gwen');
      }
    }

    function startDropEntrance(target) {
      const incomingEl = getEl(target);
      const otherEl = getEl(target === 'gwen' ? 'miles' : 'gwen');
      if (!incomingEl) return;

      clearTimers();
      switchToken += 1;
      const myToken = switchToken;

      activeHero = target;
      settledHero = null;
      if (swingerContainer) swingerContainer.setAttribute('data-active-hero', target);
      updateHint(target);

      setWaiting(otherEl, true);

      if (prefersReducedMotion) {
        setSettled(incomingEl, otherEl, target);
        return;
      }

      // Reset cleanly to top above viewport, force reflow, run fast one-shot upside-down descent (-0.4s)
      incomingEl.classList.remove('is-inactive', 'is-active', 'drop-exiting', 'drop-settled');
      incomingEl.classList.add('drop-waiting');
      void incomingEl.offsetWidth;
      incomingEl.classList.remove('drop-waiting');
      incomingEl.classList.add('drop-entering');
      incomingEl.setAttribute('aria-hidden', 'false');

      const finishDrop = () => {
        if (myToken !== switchToken) return;
        setSettled(incomingEl, otherEl, target);
      };

      const onEnd = (ev) => {
        if (ev.target === incomingEl && ev.animationName === 'webDropDescend45') {
          incomingEl.removeEventListener('animationend', onEnd);
          finishDrop();
        }
      };
      incomingEl.addEventListener('animationend', onEnd);

      // Watchdog ensures drop-settled applies cleanly if animationend doesn't fire
      // Miles 0.65s (-0.4s faster drop), Gwen 1.05s (-0.4s faster drop)
      const watchdogMs = target === 'miles' ? 720 : 1120;
      actionTimers.push(setTimeout(() => {
        incomingEl.removeEventListener('animationend', onEnd);
        finishDrop();
      }, watchdogMs));
    }

    function triggerInitialEntrance() {
      const target = targetHeroForTheme(ThemeManager.get());
      if (settledHero === target) return;
      const el = getEl(target);
      if (el && el.classList.contains('drop-entering')) return;
      startDropEntrance(target);
    }

    function switchTo(theme) {
      const target = targetHeroForTheme(theme);
      if (!milesEl || !gwenEl) return;
      if (prefersReducedMotion) {
        syncImmediate(theme);
        return;
      }

      clearTimers();
      switchToken += 1;
      const myToken = switchToken;
      const incomingEl = getEl(target);
      const outgoingEl = getEl(target === 'gwen' ? 'miles' : 'gwen');

      activeHero = target;
      settledHero = null;
      if (swingerContainer) swingerContainer.setAttribute('data-active-hero', target);
      updateHint(target);

      // 1. Outgoing hero gently releases web & exits upward out of hero
      if (outgoingEl && !outgoingEl.classList.contains('is-inactive')) {
        outgoingEl.classList.remove('is-active', 'drop-settled', 'drop-entering', 'drop-waiting');
        outgoingEl.classList.add('drop-exiting');
        outgoingEl.setAttribute('aria-hidden', 'true');
      }
      setWaiting(incomingEl, true);

      if (portalFlash) {
        portalFlash.className = `dual-hero-portal-flash ${target === 'miles' ? 'portal-to-miles' : ''}`;
        void portalFlash.offsetWidth;
        portalFlash.classList.add('is-bursting');
      }
      if (window.SoundEngine && window.SoundEngine.isEnabled()) {
        window.SoundEngine.swing();
      }

      // 2. After exit clears (~280ms), hide outgoing and trigger incoming hero's 1-time web-drop descent
      actionTimers.push(setTimeout(() => {
        if (myToken !== switchToken) return;
        setWaiting(outgoingEl, true);
        startDropEntrance(target);
      }, 280));
    }

    prepareInitialWaiting(ThemeManager.get());
    window.addEventListener('themechange', (e) => {
      switchTo(e?.detail?.theme || ThemeManager.get());
    });

    return {
      syncImmediate,
      triggerInitialEntrance,
      switchTo,
      getActiveHero: () => activeHero,
      isSettled: () => Boolean(settledHero && settledHero === activeHero)
    };
  })();

  window.DualHeroController = DualHeroController;

  // --- Phase 3: 5-Scene Cinematic Multiverse Intro Controller ---
  const IntroController = (function () {
    const introOverlay = document.getElementById('cinematic-intro');
    const sceneHud = document.getElementById('intro-scene-hud');
    const skipBtn = document.getElementById('intro-skip-btn');
    const audioEnterBtn = document.getElementById('intro-audio-enter');
    const replayBtns = [
      document.getElementById('replay-intro-btn'),
      document.getElementById('mobile-replay-intro-btn'),
      document.getElementById('collision-replay-btn')
    ].filter(Boolean);

    const SEEN_KEY = 'ayush_multiverse_intro_v4_4';
    let sceneTimers = [];
    let hideGoneTimer = null;
    let failsafeTimer = null;

    const SCENE_LABELS_MILES = {
      1: 'SCENE 01 / 05 // THE VOID',
      2: 'SCENE 02 / 05 // DIMENSIONAL ACTIVATION',
      3: 'SCENE 03 / 05 // MILES MORALES REVEAL',
      4: 'SCENE 04 / 05 // IDENTITY UNMASKED',
      5: 'SCENE 05 / 05 // ENTER EARTH-1610'
    };

    const SCENE_LABELS_GWEN = {
      1: 'SCENE 01 / 05 // PEARL DIMENSION',
      2: 'SCENE 02 / 05 // GHOST-SPIDER ACTIVATION',
      3: 'SCENE 03 / 05 // GWEN STACY REVEAL',
      4: 'SCENE 04 / 05 // IDENTITY UNMASKED',
      5: 'SCENE 05 / 05 // ENTER EARTH-65'
    };

    function clearSceneTimers() {
      sceneTimers.forEach((t) => clearTimeout(t));
      sceneTimers = [];
      clearTimeout(hideGoneTimer);
      clearTimeout(failsafeTimer);
    }

    function setScene(num) {
      if (!introOverlay) return;
      const isGwen = document.documentElement.getAttribute('data-theme') === 'light';
      const labels = isGwen ? SCENE_LABELS_GWEN : SCENE_LABELS_MILES;
      introOverlay.setAttribute('data-hero', isGwen ? 'gwen' : 'miles');
      introOverlay.setAttribute('data-scene', String(num));
      if (sceneHud) sceneHud.textContent = labels[num] || labels[1];
      if (num === 3 && window.SoundEngine && window.SoundEngine.isEnabled()) {
        window.SoundEngine.intro();
      }
      if (num === 5 && window.SoundEngine && window.SoundEngine.isEnabled()) {
        window.SoundEngine.portal();
      }
    }

    function runSequence() {
      clearSceneTimers();
      setScene(1);
      sceneTimers.push(setTimeout(() => setScene(2), 560));
      sceneTimers.push(setTimeout(() => setScene(3), 1240));
      sceneTimers.push(setTimeout(() => setScene(4), 2120));
      sceneTimers.push(setTimeout(() => setScene(5), 3020));
      sceneTimers.push(setTimeout(() => dismiss(false), 3580));
      // Guarantee overlay never blocks user if any animation/timer stalls
      failsafeTimer = setTimeout(() => {
        if (introOverlay && !introOverlay.classList.contains('intro-gone')) {
          dismiss(false);
        }
      }, 4500);
    }

    function dismiss(triggerAudio = false) {
      if (!introOverlay) return;
      clearSceneTimers();
      introOverlay.classList.remove('intro-force-replay');
      introOverlay.classList.add('intro-hidden');
      introOverlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('intro-locked');
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) {}

      hideGoneTimer = setTimeout(() => {
        if (introOverlay.classList.contains('intro-hidden')) {
          introOverlay.classList.add('intro-gone');
        }
      }, 560);

      if (triggerAudio && window.SoundEngine) {
        window.SoundEngine.enable(true);
        window.SoundEngine.portal();
      }
      if (window.BackgroundEngine) {
        window.BackgroundEngine.triggerPulse();
      }
      // Drop hero in smoothly right after intro exits (never duplicates already-settled character)
      if (window.DualHeroController && !window.DualHeroController.isSettled()) {
        setTimeout(() => window.DualHeroController.triggerInitialEntrance(), 120);
      }
    }

    function replay() {
      if (!introOverlay) return;
      clearSceneTimers();
      introOverlay.classList.add('intro-force-replay');
      introOverlay.classList.remove('intro-gone');
      void introOverlay.offsetWidth;
      introOverlay.classList.remove('intro-hidden');
      introOverlay.removeAttribute('aria-hidden');
      document.body.classList.add('intro-locked');

      const bar = introOverlay.querySelector('.intro-progress-bar');
      if (bar) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }
      if (window.SoundEngine && window.SoundEngine.isEnabled()) {
        window.SoundEngine.intro();
      }
      requestAnimationFrame(() => runSequence());
    }

    function init() {
      if (!introOverlay) return;
      const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';
      let alreadySeen = false;
      try { alreadySeen = !forceIntro && sessionStorage.getItem(SEEN_KEY) === '1'; } catch (e) {}

      if (alreadySeen || (prefersReducedMotion && !forceIntro)) {
        introOverlay.classList.add('intro-hidden', 'intro-gone');
        introOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('intro-locked');
        requestAnimationFrame(() => window.DualHeroController?.triggerInitialEntrance());
      } else {
        introOverlay.classList.remove('intro-hidden', 'intro-gone');
        document.body.classList.add('intro-locked');
        runSequence();
      }

      if (skipBtn) skipBtn.addEventListener('click', () => dismiss(false));
      if (audioEnterBtn) audioEnterBtn.addEventListener('click', () => dismiss(true));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !introOverlay.classList.contains('intro-hidden')) {
          dismiss(false);
        }
      });
      replayBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          document.getElementById('mobile-nav')?.classList.remove('open');
          replay();
        });
      });
    }

    init();
    return { dismiss, replay, getCurrentScene: () => Number(introOverlay?.getAttribute('data-scene') || 1) };
  })();

  window.IntroController = IntroController;

  // --- Phase 4 & 5: Multiverse Transition & Navigation Engine ---
  const MultiverseEngine = (function () {
    const txOverlay = document.getElementById('dimension-transition-overlay');
    const txBanner = document.getElementById('tx-banner');
    const brandSub = document.getElementById('brand-dim-badge');
    const dockBtns = document.querySelectorAll('.dock-dim-btn');
    let currentDim = '1610';
    let transitionToken = 0;
    let clearTxTimer = null;

    function applyDimensionState(dimId) {
      const cfg = DIMENSIONS[dimId] || DIMENSIONS['1610'];
      currentDim = dimId;
      document.body.setAttribute('data-dimension', dimId);
      if (brandSub) brandSub.textContent = cfg.code;

      dockBtns.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-dim-target') === dimId;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      if (window.BackgroundEngine) window.BackgroundEngine.setDimension(dimId);
      if (window.SoundEngine) window.SoundEngine.setDimension(dimId);
    }

    function playDimensionTransition(dimId, onMidpoint) {
      const cfg = DIMENSIONS[dimId] || DIMENSIONS['1610'];
      transitionToken += 1;
      const myToken = transitionToken;

      clearTimeout(clearTxTimer);

      if (window.SoundEngine && window.SoundEngine.isEnabled()) {
        const cue = window.SoundEngine[cfg.sound];
        if (typeof cue === 'function') cue();
      }

      if (prefersReducedMotion || !txOverlay) {
        applyDimensionState(dimId);
        if (typeof onMidpoint === 'function') onMidpoint();
        return;
      }

      txOverlay.className = `dimension-transition-overlay active ${cfg.txClass}`;
      if (txBanner) txBanner.textContent = cfg.label;

      setTimeout(() => {
        if (myToken !== transitionToken) return;
        applyDimensionState(dimId);
        if (typeof onMidpoint === 'function') onMidpoint();
      }, 210);

      clearTxTimer = setTimeout(() => {
        if (myToken !== transitionToken) return;
        txOverlay.className = 'dimension-transition-overlay';
      }, 660);
    }

    function travelToDimension(dimId, customSelector) {
      const cfg = DIMENSIONS[dimId];
      if (!cfg) return;
      const targetEl = document.querySelector(customSelector || cfg.target);
      if (!targetEl) return;

      playDimensionTransition(dimId, () => {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
    }

    // Intercept Section Anchors & Dock Jumps
    function bindNavigation() {
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          const href = anchor.getAttribute('href');
          if (!href || href === '#') return;
          const targetEl = document.querySelector(href);
          if (!targetEl) return;
          const targetDim = targetEl.getAttribute('data-dimension') || '1610';
          if (targetDim !== currentDim) {
            e.preventDefault();
            travelToDimension(targetDim, href);
          }
        });
      });

      dockBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const dimId = btn.getAttribute('data-dim-target');
          if (dimId) travelToDimension(dimId);
        });
      });

      // Keyboard shortcuts [1] - [5] outside inputs/modals
      const KEY_DIM_MAP = { '1': '1610', '2': '928', '3': '65', '4': '42', '5': 'collision' };
      document.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        if (document.querySelector('dialog[open]')) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const intro = document.getElementById('cinematic-intro');
        if (intro && !intro.classList.contains('intro-hidden')) return;
        if (KEY_DIM_MAP[e.key]) {
          travelToDimension(KEY_DIM_MAP[e.key]);
        }
      });
    }

    applyDimensionState('1610');
    bindNavigation();

    return {
      travelToDimension,
      applyDimensionState,
      getCurrentDimension: () => currentDim
    };
  })();

  window.MultiverseEngine = MultiverseEngine;

  // --- Ambient Motion Toggle (WCAG 2.2.2) ---
  const motionToggleBtn = document.getElementById('motion-toggle');
  const mobileMotionToggleBtn = document.getElementById('mobile-motion-toggle');

  if ((motionToggleBtn || mobileMotionToggleBtn) && window.BackgroundEngine) {
    const motionBtns = [motionToggleBtn, mobileMotionToggleBtn].filter(Boolean);
    const syncMotionLabel = () => {
      const paused = window.BackgroundEngine.isPaused();
      document.querySelectorAll('.motion-status').forEach((el) => {
        el.textContent = paused ? 'PAUSED' : 'LIVE';
      });
      motionBtns.forEach((btn) => {
        btn.classList.toggle('active', !paused);
        btn.setAttribute('aria-label', paused ? 'Play background animations' : 'Pause background animations');
      });
    };

    syncMotionLabel();
    motionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BackgroundEngine.toggleMotion();
        syncMotionLabel();
        window.showToast(window.BackgroundEngine.isPaused() ? 'Ambient motion paused' : 'Ambient motion resumed');
      });
    });
  }

  // --- Scroll Progress Bar, Active Nav & Active Dimension Sync ---
  const header = document.querySelector('.site-header');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const heroScrollIndicator = document.querySelector('.hero-scroll-indicator');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  function handleScrollUpdate() {
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 40);

    if (scrollProgressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
      scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (heroScrollIndicator) {
      if (scrollY > 70) {
        heroScrollIndicator.style.opacity = '0';
        heroScrollIndicator.style.pointerEvents = 'none';
      } else {
        heroScrollIndicator.style.opacity = '1';
        heroScrollIndicator.style.pointerEvents = 'auto';
      }
    }

    const scrollPosition = scrollY + 180;
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
        const dim = section.getAttribute('data-dimension');
        if (dim && dim !== MultiverseEngine.getCurrentDimension()) {
          MultiverseEngine.applyDimensionState(dim);
        }
      }
    });
  }

  window.addEventListener('scroll', handleScrollUpdate, { passive: true });
  handleScrollUpdate();

  // --- Dimension 02 (2099): Interactive Skill Filters & Holographic Topology ---
  const skillFilterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card[data-skill-cat]');
  const holoNodes = document.querySelectorAll('.holo-node[data-skill-cat]');
  const holoEdges = document.querySelectorAll('.holo-edge[data-edge-cat]');

  function applySkillCategory(target) {
    skillFilterBtns.forEach((b) => {
      const active = (b.getAttribute('data-skill-filter') || 'all') === target;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    skillCards.forEach((card) => {
      const cat = card.getAttribute('data-skill-cat');
      const matches = target === 'all' || cat === target;
      card.classList.toggle('skill-card-filtered-out', !matches);
      if (matches) card.classList.add('reveal-visible');
    });

    holoNodes.forEach((node) => {
      const cat = node.getAttribute('data-skill-cat');
      node.classList.toggle('is-active', target === 'all' || cat === target);
    });

    holoEdges.forEach((edge) => {
      const cat = edge.getAttribute('data-edge-cat');
      edge.classList.toggle('is-active', target === 'all' || cat === target);
    });
  }

  if (skillFilterBtns.length && skillCards.length) {
    skillFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-skill-filter') || 'all';
        applySkillCategory(target);
        if (window.SoundEngine) window.SoundEngine.holo();
      });
    });

    holoNodes.forEach((node) => {
      node.addEventListener('click', () => {
        const target = node.getAttribute('data-skill-cat') || 'all';
        applySkillCategory(target);
        if (window.SoundEngine) window.SoundEngine.holo();
      });
    });
  }

  // --- Mobile Menu Toggle ---
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (window.SoundEngine) window.SoundEngine.click();
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.focus();
      }
    });
  }

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal-init');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('reveal-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  }

  // --- MotionSites Word-Scrub Manifesto Reveal (#about .lead-text) ---
  const leadManifesto = document.querySelector('#about .lead-text');
  if (leadManifesto && !prefersReducedMotion) {
    const wrapTextNodes = (node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const sp = document.createElement('span');
            sp.className = 'manifesto-word lit';
            sp.textContent = part;
            frag.appendChild(sp);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1) {
        Array.from(node.childNodes).forEach(wrapTextNodes);
      }
    };
    wrapTextNodes(leadManifesto);
    const words = Array.from(leadManifesto.querySelectorAll('.manifesto-word'));
    let scrubPending = false;
    const updateScrub = () => {
      scrubPending = false;
      const r = leadManifesto.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(0.2, Math.min(1, (vh * 0.94 - r.top) / (vh * 0.36)));
      const litCount = Math.ceil(words.length * progress);
      words.forEach((w, idx) => w.classList.toggle('lit', idx < litCount));
    };
    window.addEventListener('scroll', () => {
      if (!scrubPending) {
        scrubPending = true;
        requestAnimationFrame(updateScrub);
      }
    }, { passive: true });
    updateScrub();
  }

  // --- Desktop Reticle, Spotlight, Project 3D Tilt, Magnetic CTAs & Swinger ---
  const cursorFollower = document.querySelector('.rgb-cursor');
  const spotlight = document.getElementById('pointer-spotlight');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const heroSection = document.getElementById('hero');
  const heroSwinger = document.getElementById('hero-swinger');
  const cornerWebs = document.querySelectorAll('.hero-web-corner-tl, .hero-web-corner-tr');

  if (finePointer && !prefersReducedMotion) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorFollower && !cursorFollower.classList.contains('visible')) cursorFollower.classList.add('visible');
      if (spotlight) {
        if (!spotlight.classList.contains('active')) spotlight.classList.add('active');
        document.documentElement.style.setProperty('--cursor-x', `${mouseX}px`);
        document.documentElement.style.setProperty('--cursor-y', `${mouseY}px`);
      }

      const nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
      cornerWebs.forEach((w) => {
        w.style.setProperty('--web-px', `${(nx * -12).toFixed(1)}px`);
        w.style.setProperty('--web-py', `${(ny * -10).toFixed(1)}px`);
      });
      if (heroSwinger) {
        heroSwinger.style.setProperty('--swinger-px', `${(nx * 5).toFixed(1)}px`);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorFollower?.classList.remove('visible');
      spotlight?.classList.remove('active');
    });

    if (cursorFollower) {
      function animateCursor() {
        currentX += (mouseX - currentX) * 0.16;
        currentY += (mouseY - currentY) * 0.16;
        cursorFollower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(animateCursor);
      }
      requestAnimationFrame(animateCursor);

      window.addEventListener('mousedown', () => cursorFollower.classList.add('clicking'));
      window.addEventListener('mouseup', () => cursorFollower.classList.remove('clicking'));

      document.querySelectorAll('a, button, input, textarea, .project-showcase-card, .skill-category-card, .exp-card, .dossier-card, .edu-card, .channel-link, .hero-swinger, .holo-node, .dock-dim-btn').forEach((target) => {
        target.addEventListener('mouseenter', () => cursorFollower.classList.add('hovering'));
        target.addEventListener('mouseleave', () => cursorFollower.classList.remove('hovering'));
      });
    }

    document.querySelectorAll('.project-showcase-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        if (!card.classList.contains('active')) return;
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        card.style.setProperty('--rx', `${(-ny * 3.4).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 3.4).toFixed(2)}deg`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });

    document.querySelectorAll('.hero-actions .btn-rgb-primary, .hero-actions .btn-rgb-secondary').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  const fireSensePulse = (el, withThwip = false) => {
    if (window.BackgroundEngine && el) {
      const r = el.getBoundingClientRect();
      window.BackgroundEngine.triggerPulse(r.left + r.width / 2, r.top + r.height * 0.45);
    }
    if (heroSection) {
      heroSection.classList.add('sense-triggered');
      setTimeout(() => heroSection.classList.remove('sense-triggered'), 650);
    }
    if (window.SoundEngine) {
      if (withThwip) window.SoundEngine.thwip();
      else window.SoundEngine.action();
    }
  };

  let thwipResetTimer = null;
  if (heroSwinger) {
    heroSwinger.addEventListener('click', () => {
      fireSensePulse(heroSwinger, true);
      heroSwinger.classList.remove('thwip-firing');
      void heroSwinger.offsetWidth;
      heroSwinger.classList.add('thwip-firing');
      clearTimeout(thwipResetTimer);
      thwipResetTimer = setTimeout(() => heroSwinger.classList.remove('thwip-firing'), 720);
      const isGwen = DualHeroController.getActiveHero() === 'gwen';
      window.showToast(isGwen ? 'GHOST-WEB THWIP FIRED // EARTH-65' : 'WEB THWIP FIRED // EARTH-1610', 1800);
    });
    if ('IntersectionObserver' in window) {
      const swingerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            heroSwinger.classList.toggle('swinger-offscreen', !entry.isIntersecting);
          });
        },
        { threshold: 0.02 }
      );
      swingerObserver.observe(heroSection || heroSwinger);
    }
  }

  // --- Hero Glitch Identity Interaction ---
  const heroGlitchName = document.querySelector('.hero-glitch-name');
  if (heroGlitchName) {
    heroGlitchName.addEventListener('click', () => {
      fireSensePulse(heroGlitchName, true);
    });
  }

  // --- Secret Easter Eggs ("spidey" typed anywhere or 5x brand emblem click) ---
  window.triggerOverdriveEasterEgg = function () {
    if (window.BackgroundEngine) {
      window.BackgroundEngine.triggerPulse(window.innerWidth * 0.3, window.innerHeight * 0.4);
      setTimeout(() => window.BackgroundEngine.triggerPulse(window.innerWidth * 0.7, window.innerHeight * 0.6), 140);
    }
    if (window.SoundEngine) window.SoundEngine.thwip();
    if (heroSection) {
      heroSection.classList.add('sense-triggered');
      setTimeout(() => heroSection.classList.remove('sense-triggered'), 1100);
    }
    window.showToast('EARTH-42 ANOMALY DETECTED // SPIDER-SENSE OVERDRIVE', 3200);
  };

  let secretBuffer = '';
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key.length === 1) {
      secretBuffer = (secretBuffer + e.key.toLowerCase()).slice(-6);
      if (secretBuffer === 'spidey') {
        secretBuffer = '';
        window.triggerOverdriveEasterEgg();
      }
    }
  });

  let emblemClicks = 0;
  let emblemClickTimer = null;
  document.querySelector('.brand-spider-icon')?.addEventListener('click', (e) => {
    emblemClicks += 1;
    clearTimeout(emblemClickTimer);
    emblemClickTimer = setTimeout(() => { emblemClicks = 0; }, 1400);
    if (emblemClicks >= 5) {
      e.preventDefault();
      emblemClicks = 0;
      window.triggerOverdriveEasterEgg();
    }
  });

  // --- Contact Transmission Form ---
  const contactForm = document.getElementById('transmission-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value.trim() || '';
      const email = document.getElementById('form-email')?.value.trim() || '';
      const msg = document.getElementById('form-msg')?.value.trim() || '';
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (!name || !email || !msg) {
        window.showToast('Please complete all transmission fields.');
        return;
      }

      const origText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span>TRANSMITTING PACKET...</span>`;
      submitBtn.disabled = true;
      if (window.SoundEngine) window.SoundEngine.portal();

      setTimeout(() => {
        submitBtn.innerHTML = `<span>✔ TRANSMISSION RECEIVED</span>`;
        window.showToast(`Multiverse packet logged for ${name}! Reach out on GitHub or LinkedIn.`);
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = origText;
          submitBtn.disabled = false;
        }, 2400);
      }, 850);
    });
  }
})();
