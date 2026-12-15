/**
 * Core Application Controller // Ayush Thakur Portfolio
 * ThemeManager, Motion Control, Scroll Spy, Mobile Drawer, Chromatic Cursor,
 * Magnetic CTAs, Spider-Sense Web Pulse, Toast Notifications, Contact Form
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // --- Theme Manager ---
  const ThemeManager = (function () {
    const STORAGE_KEY = 'ayush_portfolio_theme';
    const desktopBtn = document.getElementById('theme-toggle');
    const mobileBtn = document.getElementById('mobile-theme-toggle');

    function getInitialTheme() {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return 'dark';
    }

    function applyTheme(theme, playSound = false) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(STORAGE_KEY, theme);

      document.querySelectorAll('.theme-status-text').forEach((el) => {
        el.textContent = theme === 'light' ? 'LIGHT' : 'DARK';
      });

      [desktopBtn, mobileBtn].filter(Boolean).forEach((btn) => {
        btn.setAttribute('aria-label', `Switch UI theme (current: ${theme})`);
      });

      if (playSound && window.SoundEngine) window.SoundEngine.action();
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    function toggleTheme() {
      const next = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      window.showToast(`Switched to ${next.toUpperCase()} mode`);
    }

    function init() {
      applyTheme(getInitialTheme(), false);
      if (desktopBtn) desktopBtn.addEventListener('click', toggleTheme);
      if (mobileBtn) mobileBtn.addEventListener('click', toggleTheme);
    }

    return {
      init,
      toggle: toggleTheme,
      set: (mode) => {
        if (mode === 'dark' || mode === 'light') applyTheme(mode, true);
      },
      get: () => document.documentElement.getAttribute('data-theme') || 'dark'
    };
  })();

  window.ThemeManager = ThemeManager;
  ThemeManager.init();

  // --- Motion Pause Toggle (WCAG 2.2.2) ---
  const motionBtn = document.getElementById('motion-toggle');
  const mobileMotionBtn = document.getElementById('mobile-motion-toggle');

  if ((motionBtn || mobileMotionBtn) && window.BackgroundEngine) {
    const btns = [motionBtn, mobileMotionBtn].filter(Boolean);
    const syncMotion = () => {
      const paused = window.BackgroundEngine.isPaused();
      document.querySelectorAll('.motion-status').forEach((el) => {
        el.textContent = paused ? 'PAUSED' : 'LIVE';
      });
      btns.forEach((btn) => {
        btn.classList.toggle('active', !paused);
        btn.setAttribute('aria-label', paused ? 'Play background animations' : 'Pause background animations');
      });
    };

    syncMotion();
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BackgroundEngine.toggleMotion();
        syncMotion();
        window.showToast(window.BackgroundEngine.isPaused() ? 'Background motion paused' : 'Background motion active');
      });
    });
  }

  // --- Header Scroll & Scroll Spy ---
  const header = document.querySelector('.site-header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  function onScroll() {
    header?.classList.toggle('scrolled', window.scrollY > 36);
    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (pos >= top && pos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile Navigation Drawer ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileMenuBtn && mobileNav) {
    const closeDrawer = () => {
      mobileNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    };

    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (window.SoundEngine) window.SoundEngine.click();
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeDrawer();
        mobileMenuBtn.focus();
      }
    });
  }

  // --- Scroll Reveals ---
  const revealItems = document.querySelectorAll('.reveal-init');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('reveal-visible'));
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
    revealItems.forEach((el) => observer.observe(el));
  }

  // --- Desktop Spider Cursor, Hero Web & Spotlight Parallax, 3D Tilt & Magnetic CTAs ---
  const cursor = document.querySelector('.spider-cursor');
  const heroWebSvg = document.querySelector('.hero-web-corner');
  const heroSwinger = document.getElementById('hero-swinger');
  const heroSec = document.getElementById('hero');
  if (finePointer && !prefersReducedMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (cursor && !cursor.classList.contains('visible')) {
        cursor.classList.add('visible');
      }
      if (heroWebSvg) {
        const px = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * -28;
        const py = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * -22;
        heroWebSvg.style.setProperty('--hero-web-px', `${px.toFixed(1)}px`);
        heroWebSvg.style.setProperty('--hero-web-py', `${py.toFixed(1)}px`);
      }
      if (heroSwinger) {
        const sx = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 14;
        const st = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * -2.6;
        heroSwinger.style.setProperty('--swinger-px', `${sx.toFixed(1)}px`);
        heroSwinger.style.setProperty('--swinger-tilt', `${st.toFixed(2)}deg`);
      }
      if (heroSec) {
        const rect = heroSec.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          heroSec.style.setProperty('--hero-mx', `${(e.clientX - rect.left).toFixed(0)}px`);
          heroSec.style.setProperty('--hero-my', `${(e.clientY - rect.top).toFixed(0)}px`);
        }
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursor?.classList.remove('visible');
    });

    if (cursor) {
      const tick = () => {
        curX += (targetX - curX) * 0.16;
        curY += (targetY - curY) * 0.16;
        cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);

      window.addEventListener('mousedown', () => cursor.classList.add('clicking'));
      window.addEventListener('mouseup', () => cursor.classList.remove('clicking'));

      document.querySelectorAll('a, button, .skill-card, .skill-tag, .project-card, .channel-card, .edu-card, .exp-item').forEach((el) => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
      });
    }

    // Pointer-tracked spotlight across cards, showcase & buttons
    document.querySelectorAll('.skill-card, .project-card, .carousel-shell, .btn-primary, .btn-secondary').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      });
    });

    // Subtle 3D perspective tilt on compact project cards & dossier card
    document.querySelectorAll('.project-card, .dossier-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        const maxDeg = card.classList.contains('project-card') ? 4.5 : 3.2;
        card.style.setProperty('--rx', `${(-ny * maxDeg * 2).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * maxDeg * 2).toFixed(2)}deg`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });

    // Apply subtle 3D depth on dossier card using CSS vars too
    const dossier = document.querySelector('.dossier-card');
    if (dossier) {
      dossier.style.transform = 'perspective(1000px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))';
    }

    // Magnetic CTAs with inner child depth
    document.querySelectorAll('.magnetic-cta').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        const label = btn.querySelector('span');
        if (label) {
          label.style.transform = `translate3d(${(dx * 0.35).toFixed(1)}px, ${(dy * 0.35).toFixed(1)}px, 0)`;
        }
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        const label = btn.querySelector('span');
        if (label) label.style.transform = '';
      });
    });
  }

  // --- Spider-Sense Web Pulse Trigger (button + swinging side figure) ---
  const pulseBtn = document.getElementById('sense-pulse-btn');
  const swingerTrigger = document.getElementById('hero-swinger');
  const heroSection = document.getElementById('hero');
  const fireSensePulse = (el) => {
    if (!heroSection) return;
    if (window.BackgroundEngine && el) {
      const r = el.getBoundingClientRect();
      window.BackgroundEngine.triggerPulse(r.left + r.width / 2, r.top + r.height * 0.45);
    }
    heroSection.classList.add('sense-triggered');
    setTimeout(() => heroSection.classList.remove('sense-triggered'), 650);
    if (window.SoundEngine) window.SoundEngine.action();
  };
  if (pulseBtn) pulseBtn.addEventListener('click', () => fireSensePulse(pulseBtn));
  if (swingerTrigger) swingerTrigger.addEventListener('click', () => fireSensePulse(swingerTrigger));

  // --- Toast Notifications ---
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
    toast.innerHTML = `<span style="color: var(--crimson);">✔</span><span></span>`;
    toast.querySelector('span:last-child').textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.28s ease, transform 0.28s ease';
      setTimeout(() => toast.remove(), 280);
    }, duration);
  };

  // --- Contact Form ---
  const contactForm = document.getElementById('transmission-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value.trim() || '';
      const email = document.getElementById('form-email')?.value.trim() || '';
      const msg = document.getElementById('form-msg')?.value.trim() || '';
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (!name || !email || !msg) {
        window.showToast('Please fill in all fields before transmitting.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Transmitting...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.querySelector('span').textContent = 'Send Message';
        }
        contactForm.reset();
        window.showToast('Transmission ready! Opening mail client.');
        window.location.href = `mailto:a2311thakur@gmail.com?subject=${encodeURIComponent(
          `Portfolio Contact from ${name}`
        )}&body=${encodeURIComponent(`Sender: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;
      }, 450);
    });
  }

  // --- Backquote ` Terminal Shortcut ---
  window.addEventListener('keydown', (e) => {
    if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      const term = document.getElementById('terminal');
      const input = document.getElementById('term-cmd-input');
      if (term) {
        term.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setTimeout(() => input?.focus(), 300);
      }
    }
  });
})();
