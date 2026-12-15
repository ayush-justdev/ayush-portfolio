/**
 * MILES MORALES: AFTER DARK // Atmospheric Background Engine
 *  - Deep midnight black (#08090D) base with slow, subtle crimson (#A30F28 / #E62435)
 *    and muted purple (#542B91 / #8B5CF6) light fields
 *  - Very faint geometric web lines strictly in the hero area (fades smoothly on scroll)
 *  - Gentle, minimal atmospheric particles
 *  - Subtle crimson & violet Spider-Sense ripple on interaction
 *  - Respects prefers-reduced-motion, tab visibility, and WCAG 2.2.2 pause toggle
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
  let animationFrameId = null;
  let isTabActive = !document.hidden;
  let isUserPaused = false;
  let isLightMode = document.documentElement.getAttribute('data-theme') === 'light';
  let scrollY = window.scrollY || 0;
  let clock = 0;

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  const particles = [];
  const ripples = [];

  function shouldAnimate() {
    return isTabActive && !isUserPaused && !reducedMotionQuery.matches;
  }

  function updateThemeState() {
    isLightMode = document.documentElement.getAttribute('data-theme') === 'light';
    if (!shouldAnimate()) drawFrame(false);
  }

  window.addEventListener('themechange', updateThemeState);

  function initParticles() {
    particles.length = 0;
    const count = width < 768 ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const tone = r < 0.55 ? '230, 36, 53' : r < 0.85 ? '139, 92, 246' : '244, 244, 247';
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.12,
        r: Math.random() * 1.1 + 0.45,
        alpha: Math.random() * 0.2 + 0.06,
        phase: Math.random() * Math.PI * 2,
        tone
      });
    }
  }

  function drawAmbientLighting(animate) {
    if (isLightMode) return;
    if (animate) clock += 0.008;

    const driftX = Math.sin(clock) * 26;
    const driftY = Math.cos(clock * 0.8) * 18;
    const px = (pointer.x - 0.5) * -36;
    const py = (pointer.y - 0.5) * -26;
    const scrollProgress = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - height));
    const sweep = Math.sin(scrollProgress * Math.PI);

    // Deep Crimson / Blood Red ambient light (drifts across sections with scroll)
    const x1 = width * (0.16 + sweep * 0.48) + px + driftX;
    const y1 = height * (0.22 + scrollProgress * 0.34) + py + driftY;
    const redGlow = ctx.createRadialGradient(x1, y1, 8, x1, y1, Math.max(width, height) * 0.54);
    redGlow.addColorStop(0, 'rgba(163, 15, 40, 0.2)');
    redGlow.addColorStop(0.42, 'rgba(230, 36, 53, 0.06)');
    redGlow.addColorStop(1, 'rgba(8, 9, 13, 0)');
    ctx.fillStyle = redGlow;
    ctx.fillRect(0, 0, width, height);

    // Muted Purple / Electric Violet ambient light (counterbalances crimson field)
    const x2 = width * (0.84 - sweep * 0.46) - px - driftX * 0.8;
    const y2 = height * (0.44 - scrollProgress * 0.16) - py - driftY * 0.8;
    const violetGlow = ctx.createRadialGradient(x2, y2, 8, x2, y2, Math.max(width, height) * 0.54);
    violetGlow.addColorStop(0, 'rgba(84, 43, 145, 0.2)');
    violetGlow.addColorStop(0.45, 'rgba(139, 92, 246, 0.055)');
    violetGlow.addColorStop(1, 'rgba(8, 9, 13, 0)');
    ctx.fillStyle = violetGlow;
    ctx.fillRect(0, 0, width, height);
  }

  function drawFaintHeroWeb() {
    const heroFade = Math.max(0, 1 - scrollY / Math.max(420, height * 0.82));
    if (heroFade <= 0.02) return;

    const px = (pointer.x - 0.5) * 18;
    const py = (pointer.y - 0.5) * 14;
    const cx = width * 0.82 + px;
    const cy = height * 0.36 + py - scrollY * 0.18;
    const maxR = Math.min(width, height) * 0.5;
    const baseAlpha = (isLightMode ? 0.06 : 0.095) * heroFade;

    const spokes = 8;
    const rings = 4;

    ctx.save();
    for (let i = 0; i < spokes; i++) {
      const ang = (i / spokes) * Math.PI * 2 + 0.2;
      const ex = cx + Math.cos(ang) * maxR;
      const ey = cy + Math.sin(ang) * maxR;

      const grad = ctx.createLinearGradient(cx, cy, ex, ey);
      grad.addColorStop(0, `rgba(230, 36, 53, ${baseAlpha * 1.15})`);
      grad.addColorStop(0.6, `rgba(139, 92, 246, ${baseAlpha * 0.7})`);
      grad.addColorStop(1, 'rgba(8, 9, 13, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }

    for (let r = 1; r <= rings; r++) {
      const rad = (r / rings) * maxR * 0.8;
      const ringAlpha = baseAlpha * (1 - r / (rings + 1.5));
      ctx.strokeStyle = r % 2 === 1
        ? `rgba(230, 36, 53, ${ringAlpha})`
        : `rgba(139, 92, 246, ${ringAlpha * 0.9})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();

      for (let i = 0; i < spokes; i++) {
        const a1 = (i / spokes) * Math.PI * 2 + 0.2;
        const a2 = ((i + 1) / spokes) * Math.PI * 2 + 0.2;
        const x1 = cx + Math.cos(a1) * rad;
        const y1 = cy + Math.sin(a1) * rad;
        const x2 = cx + Math.cos(a2) * rad;
        const y2 = cy + Math.sin(a2) * rad;
        const mx = cx + ((x1 + x2) * 0.5 - cx) * 0.88;
        const my = cy + ((y1 + y2) * 0.5 - cy) * 0.88;
        if (i === 0) ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mx, my, x2, y2);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawParticles(animate) {
    for (const p of particles) {
      if (animate) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.018;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
      }
      const pulse = 0.72 + Math.sin(p.phase) * 0.28;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.tone}, ${p.alpha * pulse * (isLightMode ? 0.55 : 1)})`;
      ctx.fill();
    }
  }

  function drawRipples(animate) {
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      if (animate) {
        rp.radius += rp.speed;
        rp.alpha = 0.45 * (1 - rp.radius / rp.maxRadius);
      }
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(230, 36, 53, ${rp.alpha})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      if (rp.radius > 16) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius * 0.75, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139, 92, 246, ${rp.alpha * 0.75})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }
  }

  function drawFrame(animate) {
    if (animate) {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
    }

    ctx.clearRect(0, 0, width, height);
    drawAmbientLighting(animate);
    drawFaintHeroWeb();
    drawParticles(animate);
    drawRipples(animate);
  }

  function render() {
    if (!shouldAnimate()) {
      animationFrameId = null;
      return;
    }
    drawFrame(true);
    animationFrameId = requestAnimationFrame(render);
  }

  function startLoop() {
    if (animationFrameId !== null) return;
    if (shouldAnimate()) {
      animationFrameId = requestAnimationFrame(render);
    } else {
      drawFrame(false);
    }
  }

  function stopLoop() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
    if (!shouldAnimate()) drawFrame(false);
  }

  window.addEventListener('resize', resize);

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
    if (!shouldAnimate()) drawFrame(false);
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    if (!finePointerQuery.matches) return;
    pointer.tx = e.clientX / Math.max(1, width);
    pointer.ty = e.clientY / Math.max(1, height);
  }, { passive: true });

  window.addEventListener('click', (e) => {
    if (shouldAnimate() && width >= 768 && ripples.length < 4) {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 6, maxRadius: 115, speed: 2.8, alpha: 0.45 });
    }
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
      drawFrame(false);
    }
  });

  window.BackgroundEngine = {
    toggleMotion: function () {
      isUserPaused = !isUserPaused;
      document.documentElement.classList.toggle('motion-paused', isUserPaused);
      if (isUserPaused) {
        stopLoop();
        drawFrame(false);
      } else {
        startLoop();
      }
      return isUserPaused;
    },
    isPaused: function () {
      return isUserPaused || reducedMotionQuery.matches;
    },
    triggerPulse: function (x = width * 0.72, y = height * 0.42) {
      if (!shouldAnimate()) return;
      ripples.push({ x, y, radius: 8, maxRadius: 210, speed: 4.5, alpha: 0.55 });
    }
  };

  resize();
  startLoop();
})();
