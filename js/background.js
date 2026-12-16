/**
 * SPIDER-VERSE: THE MULTIVERSE EXPERIENCE 4.0 // Reactive Multiverse Canvas Engine
 * - Shifts particle hues, web connections & Spider-Sense ripples per Dimension (1610 / 928 / 65 / 42 / collision)
 * - Strictly paused when tab hidden, paused by user, or prefers-reduced-motion
 */

(function () {
  'use strict';

  const canvas = document.getElementById('canvas-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(pointer: fine)');

  let width = 0;
  let height = 0;
  let particles = [];
  const ripples = [];
  const mouse = { x: null, y: null, radius: 145 };
  let animationFrameId = null;
  let isTabActive = !document.hidden;
  let isUserPaused = false;
  let activeDim = '1610';

  const DIM_PALETTES = {
    '1610': ['255, 49, 91', '139, 69, 255', '183, 255, 54'],
    '928': ['183, 255, 54', '139, 69, 255', '244, 240, 232'],
    '65': ['255, 49, 91', '139, 69, 255', '9, 9, 13'],
    '42': ['183, 255, 54', '139, 69, 255', '255, 49, 91'],
    collision: ['255, 49, 91', '183, 255, 54', '139, 69, 255']
  };

  const GWEN_LIGHT_PALETTES = {
    '1610': ['225, 29, 116', '34, 211, 238', '124, 58, 237'],
    '928': ['8, 145, 178', '225, 29, 116', '124, 58, 237'],
    '65': ['225, 29, 116', '8, 145, 178', '15, 13, 24'],
    '42': ['124, 58, 237', '225, 29, 116', '8, 145, 178'],
    collision: ['225, 29, 116', '34, 211, 238', '124, 58, 237']
  };

  function shouldAnimate() {
    return isTabActive && !isUserPaused && !reducedMotionQuery.matches;
  }

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const map = isLight ? GWEN_LIGHT_PALETTES : DIM_PALETTES;
    return map[activeDim] || map['1610'];
  }

  function initParticles() {
    particles = [];
    const count = width < 768 ? 14 : 30;
    const pal = getPalette();
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.1 + 0.5,
        alpha: Math.random() * 0.24 + 0.08,
        phase: Math.random() * Math.PI * 2,
        toneIndex: i % pal.length
      });
    }
  }

  function spawnRipple(x, y, maxRadius = 125) {
    if (!shouldAnimate()) return;
    if (ripples.length >= 6) ripples.shift();
    const pal = getPalette();
    ripples.push({ x, y, radius: 4, maxRadius, speed: 3.2, alpha: 0.52, tone: pal[0] });
    ripples.push({ x, y, radius: 2, maxRadius: maxRadius * 0.78, speed: 2.4, alpha: 0.4, tone: pal[1] });
  }

  function drawWebThreads(animate) {
    const pal = getPalette();
    const lineMult = activeDim === '65' ? 0.16 : 0.12;
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      if (animate) {
        p1.x += p1.vx;
        p1.y += p1.vy;
        p1.phase += 0.016;
        if (p1.x < 0) p1.x = width;
        else if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        else if (p1.y > height) p1.y = 0;
      }

      const tone = pal[p1.toneIndex % pal.length];
      const pulse = 0.75 + Math.sin(p1.phase) * 0.25;
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${tone}, ${p1.alpha * pulse})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist < 110) {
          const lineAlpha = (1 - dist / 110) * lineMult;
          const strokeTone = pal[(i + j) % pal.length];
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${strokeTone}, ${lineAlpha})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();
        }
      }

      if (animate && finePointerQuery.matches && mouse.x !== null && mouse.y !== null) {
        const md = Math.hypot(mouse.x - p1.x, mouse.y - p1.y);
        if (md < mouse.radius) {
          const alpha = (1 - md / mouse.radius) * 0.26;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${tone}, ${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  }

  function drawRipples(animate) {
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      if (animate) {
        rp.radius += rp.speed;
        rp.alpha = 0.48 * (1 - rp.radius / rp.maxRadius);
      }
      if (rp.alpha <= 0 || rp.radius >= rp.maxRadius) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rp.tone}, ${rp.alpha})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    drawWebThreads(false);
  }

  function render() {
    if (!shouldAnimate()) {
      animationFrameId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    drawWebThreads(true);
    drawRipples(true);
    animationFrameId = requestAnimationFrame(render);
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
    if (!shouldAnimate()) drawStaticFrame();
  }

  function startLoop() {
    if (animationFrameId !== null) return;
    if (shouldAnimate()) animationFrameId = requestAnimationFrame(render);
    else drawStaticFrame();
  }

  function stopLoop() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });
  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });
  window.addEventListener('click', (e) => {
    if (width >= 768) spawnRipple(e.clientX, e.clientY, 115);
  });

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive) startLoop();
    else stopLoop();
  });

  reducedMotionQuery.addEventListener('change', () => {
    if (shouldAnimate()) startLoop();
    else {
      stopLoop();
      drawStaticFrame();
    }
  });

  window.addEventListener('themechange', () => {
    spawnRipple(width * 0.68, height * 0.45, 220);
    if (!shouldAnimate()) drawStaticFrame();
  });

  window.BackgroundEngine = {
    toggleMotion: function () {
      isUserPaused = !isUserPaused;
      document.documentElement.classList.toggle('motion-paused', isUserPaused);
      if (isUserPaused) {
        stopLoop();
        drawStaticFrame();
      } else {
        startLoop();
      }
      return isUserPaused;
    },
    isPaused: function () {
      return isUserPaused || reducedMotionQuery.matches;
    },
    triggerPulse: function (x, y) {
      spawnRipple(x ?? width * 0.5, y ?? height * 0.45, 175);
    },
    setDimension: function (dimId) {
      if (!DIM_PALETTES[dimId]) return;
      activeDim = dimId;
      if (!shouldAnimate()) drawStaticFrame();
    },
    getDimension: function () {
      return activeDim;
    }
  };

  resize();
  startLoop();
})();
