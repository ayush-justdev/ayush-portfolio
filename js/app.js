/**
 * Core Application Controller // Ayush Thakur Portfolio
 * Lifecycle, ThemeManager, Scroll Spy, Desktop Cursor, Motion Control, Toast Notifications
 */

(function () {
  'use strict';

  // --- Theme Manager (Light & Dark Mode) ---
  const ThemeManager = (function () {
    const STORAGE_KEY = 'ayush_portfolio_theme';
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');

    function getPreferredTheme() {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme, playAudio = false) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(STORAGE_KEY, theme);

      const statusTexts = document.querySelectorAll('.theme-status-text');
      statusTexts.forEach((el) => {
        el.textContent = theme === 'light' ? 'LIGHT' : 'DARK';
      });

      const buttons = [themeToggleBtn, mobileThemeToggleBtn].filter(Boolean);
      buttons.forEach((btn) => {
        btn.setAttribute('aria-label', `Switch UI theme (current: ${theme})`);
      });

      if (playAudio && window.SoundEngine) {
        window.SoundEngine.action();
      }

      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    function toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const target = current === 'dark' ? 'light' : 'dark';
      applyTheme(target, true);
      window.showToast(`Switched to ${target.toUpperCase()} MODE`);
    }

    function init() {
      applyTheme(getPreferredTheme(), false);

      if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
      if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);

      window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? 'light' : 'dark', false);
        }
      });
    }

    return {
      init,
      toggle: toggleTheme,
      set: function (mode) {
        if (mode === 'light' || mode === 'dark') {
          applyTheme(mode, true);
        }
      },
      get: function () {
        return document.documentElement.getAttribute('data-theme') || 'dark';
      }
    };
  })();

  window.ThemeManager = ThemeManager;
  ThemeManager.init();

  // --- Ambient Motion Toggle (WCAG 2.2.2 Pause/Play Control) ---
  const motionToggleBtn = document.getElementById('motion-toggle');
  const mobileMotionToggleBtn = document.getElementById('mobile-motion-toggle');
  const mobileSfxBtn = document.getElementById('mobile-sfx-toggle');

  if (mobileSfxBtn && window.SoundEngine) {
    mobileSfxBtn.addEventListener('click', () => {
      const enabled = window.SoundEngine.toggle();
      document.querySelectorAll('.sfx-status').forEach((el) => {
        el.textContent = enabled ? 'ON' : 'OFF';
      });
    });
  }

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

  // --- Header Scroll Effect & Scroll Indicator Auto-Fade ---
  const header = document.querySelector('.site-header');
  const heroScrollIndicator = document.querySelector('.hero-scroll-indicator');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 40);

    if (heroScrollIndicator) {
      if (scrollY > 70) {
        heroScrollIndicator.style.opacity = '0';
        heroScrollIndicator.style.pointerEvents = 'none';
      } else {
        heroScrollIndicator.style.opacity = '1';
        heroScrollIndicator.style.pointerEvents = 'auto';
      }
    }
  }, { passive: true });

  // --- Active Navigation Link Scroll Spy ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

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
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // --- Desktop RGB Cursor Follower ---
  const cursorFollower = document.querySelector('.rgb-cursor');
  if (cursorFollower && window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function animateCursor() {
      currentX += (mouseX - currentX) * 0.14;
      currentY += (mouseY - currentY) * 0.14;
      cursorFollower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    const hoverTargets = document.querySelectorAll('a, button, input, textarea, .project-showcase-card, .skill-category-card, .dossier-card');
    hoverTargets.forEach((target) => {
      target.addEventListener('mouseenter', () => cursorFollower.classList.add('hovering'));
      target.addEventListener('mouseleave', () => cursorFollower.classList.remove('hovering'));
    });
  }

  // --- Path Drawing Name Interaction (Replay on click or Enter/Space) ---
  const pathHeroContainer = document.querySelector('.path-drawing-container');
  if (pathHeroContainer && !prefersReducedMotion) {
    const replayDraw = () => {
      const texts = pathHeroContainer.querySelectorAll('text, path');
      texts.forEach((el) => {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = 'drawStroke 2.6s cubic-bezier(0.16, 1, 0.3, 1) forwards, fillAfterDraw 3.2s ease forwards';
      });
      if (window.SoundEngine) window.SoundEngine.action();
    };
    pathHeroContainer.addEventListener('click', replayDraw);
  }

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
    toast.style.borderColor = 'var(--rgb-violet)';
    toast.innerHTML = `
      <span style="color: var(--rgb-cyan);">✔</span>
      <span></span>
    `;
    toast.querySelector('span:last-child').textContent = message;
    container.appendChild(toast);

    if (window.SoundEngine) window.SoundEngine.action();

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  // --- Contact Transmission Form ---
  const contactForm = document.getElementById('transmission-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const msgInput = document.getElementById('form-msg');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const name = nameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const msg = msgInput?.value.trim() || '';

      if (!name || !email || !msg) {
        window.showToast('Please fill in all transmission fields.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>TRANSMITTING PACKET...</span>';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <span>TRANSMIT PACKET</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          `;
        }

        contactForm.reset();
        window.showToast('Transmission logged! Opening mail client.');

        const mailtoUrl = `mailto:a2311thakur@gmail.com?subject=${encodeURIComponent(
          `Portfolio Contact from ${name}`
        )}&body=${encodeURIComponent(`Sender: ${name}\nContact: ${email}\n\nMessage:\n${msg}`)}`;
        window.location.href = mailtoUrl;
      }, 650);
    });
  }

  // --- Keyboard Shortcut for Terminal (Backquote `) ---
  window.addEventListener('keydown', (e) => {
    if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      const term = document.getElementById('terminal');
      const termInput = document.getElementById('term-cmd-input');
      if (term) {
        term.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        setTimeout(() => termInput?.focus(), 350);
      }
    }
  });
})();
