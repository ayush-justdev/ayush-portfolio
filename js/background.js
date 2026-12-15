/**
 * Interactive Background Engine // Ayush Thakur Portfolio
 * Aesthetic: OBSIDIAN / NEURAL Technical HUD Field
 * Features:
 *  - Interactive Mouse Spotlight Grid (desktop fine pointer)
 *  - Subtle Twinkling Micro-Nodes & Magnetic Threads
 *  - Ambient Parallax Offset on Desktop
 *  - Respects prefers-reduced-motion & user Pause/Play toggle
 */

(function () {
  'use strict';

  const canvas = document.getElementById('canvas-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(pointer: fine)');
  const ambientBlobs = document.querySelector('.ambient-rgb-blobs');

  let width = 0;
  let height = 0;
  let particles = [];
  let dataBeams = [];
  let ripples = [];
  const mouse = { x: null, y: null, radius: 150 };
  let animationFrameId = null;
  let isTabActive = !document.hidden;
  let isUserPaused = false;
  let isLightMode = document.documentElement.getAttribute('data-theme') === 'light';

  const config = {
    particleCount: window.innerWidth < 768 ? 18 : 44,
    maxDistance: 115,
    mouseConnectDist: 140,
    baseColor: isLightMode ? '2, 132, 199' : '0, 229, 255',
    violetColor: isLightMode ? '124, 58, 237' : '139, 92, 246',
    magentaColor: isLightMode ? '219, 39, 119' : '217, 70, 239',
    nodeSpeed: 0.2,
    gridStep: 110
  };

  function shouldAnimate() {
    return isTabActive && !isUserPaused && !reducedMotionQuery.matches;
  }

  function updateThemePalette() {
    isLightMode = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLightMode) {
      config.baseColor = '2, 132, 199';
      config.violetColor = '124, 58, 237';
      config.magentaColor = '219, 39, 119';
    } else {
      config.baseColor = '0, 229, 255';
      config.violetColor = '139, 92, 246';
      config.magentaColor = '217, 70, 239';
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.colorType === 'violet') p.color = config.violetColor;
      else if (p.colorType === 'base') p.color = config.baseColor;
      else p.color = config.magentaColor;
    }

    if (!shouldAnimate()) {
      drawStaticFrame();
    }
  }

  window.addEventListener('themechange', updateThemePalette);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * config.nodeSpeed;
      this.vy = (Math.random() - 0.5) * config.nodeSpeed;
      this.baseRadius = Math.random() * 1.0 + 0.7;
      this.phase = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.02 + Math.random() * 0.02;

      const rand = Math.random();
      if (rand > 0.65) {
        this.colorType = 'violet';
        this.color = config.violetColor;
      } else if (rand > 0.35) {
        this.colorType = 'base';
        this.color = config.baseColor;
      } else {
        this.colorType = 'magenta';
        this.color = config.magentaColor;
      }
      this.baseAlpha = Math.random() * 0.28 + 0.18;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.phase += this.pulseSpeed;

      if (this.x < 0) this.x = width;
      else if (this.x > width) this.x = 0;

      if (this.y < 0) this.y = height;
      else if (this.y > height) this.y = 0;

      if (finePointerQuery.matches && mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.hypot(dx, dy);

        if (distance > 0 && distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= (dx / distance) * force * 1.2;
          this.y -= (dy / distance) * force * 1.2;
        }
      }
    }

    draw() {
      const sinVal = Math.sin(this.phase);
      const pulseFactor = sinVal * 0.22 + 0.86;
      const radius = this.baseRadius * pulseFactor;
      const alpha = this.baseAlpha * pulseFactor;

      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${alpha})`;
      ctx.fill();
      ctx.restore();
    }
  }

  class DataBeam {
    constructor() {
      this.reset();
      this.active = false;
    }

    reset() {
      this.x = -160;
      this.y = Math.floor(Math.random() * Math.max(1, height / config.gridStep)) * config.gridStep;
      this.speed = 3.8 + Math.random() * 3.0;
      this.length = 80 + Math.random() * 60;
      this.color = Math.random() > 0.5 ? config.baseColor : config.violetColor;
      this.alpha = 0.26;
    }

    update() {
      if (!this.active) {
        if (Math.random() < 0.003) {
          this.reset();
          this.active = true;
        }
        return;
      }
      this.x += this.speed;
      if (this.x - this.length > width) {
        this.active = false;
      }
    }

    draw() {
      if (!this.active) return;
      ctx.save();
      const grad = ctx.createLinearGradient(this.x - this.length, this.y, this.x, this.y);
      grad.addColorStop(0, `rgba(${this.color}, 0)`);
      grad.addColorStop(0.75, `rgba(${this.color}, ${this.alpha})`);
      grad.addColorStop(1, `rgba(255, 255, 255, ${this.alpha * 1.3})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(this.x - this.length, this.y);
      ctx.lineTo(this.x, this.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  class Ripple {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 2;
      this.maxRadius = 100;
      this.speed = 2.4;
      this.alpha = 0.35;
      this.color = config.baseColor;
    }

    update() {
      this.radius += this.speed;
      this.alpha = 0.35 * (1 - this.radius / this.maxRadius);
    }

    draw() {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    config.particleCount = width < 768 ? 18 : 44;
    initParticles();
    if (!shouldAnimate()) {
      drawStaticFrame();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < config.particleCount; i++) {
      particles.push(new Particle());
    }
    dataBeams = width >= 768 ? [new DataBeam(), new DataBeam()] : [];
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

        if (dist < config.maxDistance) {
          const alpha = (1 - dist / config.maxDistance) * 0.11;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${config.baseColor}, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      if (finePointerQuery.matches && mouse.x !== null && mouse.y !== null) {
        const mdist = Math.hypot(mouse.x - p1.x, mouse.y - p1.y);
        if (mdist < config.mouseConnectDist) {
          const mAlpha = (1 - mdist / config.mouseConnectDist) * 0.2;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${p1.color}, ${mAlpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }
  }

  function drawInteractiveGrid() {
    const step = config.gridStep;
    const hasDesktopMouse = finePointerQuery.matches && width >= 768 && mouse.x !== null && mouse.y !== null;
    const spotlightRadius = 220;

    ctx.strokeStyle = isLightMode ? 'rgba(15, 23, 42, 0.036)' : 'rgba(255, 255, 255, 0.013)';
    ctx.lineWidth = 1;

    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    if (hasDesktopMouse && shouldAnimate()) {
      const startX = Math.max(0, Math.floor((mouse.x - spotlightRadius) / step) * step);
      const endX = Math.min(width, Math.ceil((mouse.x + spotlightRadius) / step) * step);
      const startY = Math.max(0, Math.floor((mouse.y - spotlightRadius) / step) * step);
      const endY = Math.min(height, Math.ceil((mouse.y + spotlightRadius) / step) * step);

      for (let gx = startX; gx <= endX; gx += step) {
        for (let gy = startY; gy <= endY; gy += step) {
          const dist = Math.hypot(mouse.x - gx, mouse.y - gy);
          if (dist < spotlightRadius) {
            const alpha = (1 - dist / spotlightRadius) * 0.32;
            ctx.strokeStyle = `rgba(${config.baseColor}, ${alpha * (isLightMode ? 0.75 : 1)})`;
            ctx.lineWidth = 1;
            const arm = 4;
            ctx.beginPath();
            ctx.moveTo(gx - arm, gy);
            ctx.lineTo(gx + arm, gy);
            ctx.moveTo(gx, gy - arm);
            ctx.lineTo(gx, gy + arm);
            ctx.stroke();
          }
        }
      }
    }
  }

  function drawStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    drawInteractiveGrid();
    drawConnections();
    for (let i = 0; i < particles.length; i++) {
      particles[i].draw();
    }
  }

  function render() {
    if (!shouldAnimate()) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);
    drawInteractiveGrid();

    for (let i = 0; i < dataBeams.length; i++) {
      dataBeams[i].update();
      dataBeams[i].draw();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].update();
      ripples[i].draw();
      if (ripples[i].alpha <= 0) {
        ripples.splice(i, 1);
      }
    }

    drawConnections();

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    animationFrameId = requestAnimationFrame(render);
  }

  function startLoop() {
    if (animationFrameId !== null) return;
    if (shouldAnimate()) {
      animationFrameId = requestAnimationFrame(render);
    } else {
      drawStaticFrame();
    }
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

    if (ambientBlobs && finePointerQuery.matches && shouldAnimate() && width >= 768) {
      const offsetX = ((e.clientX / width) - 0.5) * -18;
      const offsetY = ((e.clientY / height) - 0.5) * -18;
      ambientBlobs.style.setProperty('--blob-px', `${offsetX.toFixed(1)}px`);
      ambientBlobs.style.setProperty('--blob-py', `${offsetY.toFixed(1)}px`);
    }
  }, { passive: true });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('click', (e) => {
    if (shouldAnimate() && width >= 768 && ripples.length < 4) {
      ripples.push(new Ripple(e.clientX, e.clientY));
    }
  });

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive) {
      startLoop();
    } else {
      stopLoop();
    }
  });

  reducedMotionQuery.addEventListener('change', () => {
    if (shouldAnimate()) {
      startLoop();
    } else {
      stopLoop();
      drawStaticFrame();
    }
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
    }
  };

  resize();
  startLoop();
})();
