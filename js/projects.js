/**
 * Projects Engine & Native Dialog Inspector // Ayush Thakur Portfolio
 * - Interactive Featured Carousel: SpotOnJalgaon & AgriSmart
 * - Compact Systems Switcher: AURORA LEDGER & PETH — Pune Metro
 * - Native <dialog> architecture inspector with progressive fallback
 */

const ProjectsManager = (function () {
  'use strict';

  const projectsData = {
    spotonjalgaon: {
      id: '01',
      title: 'SpotOnJalgaon',
      subtitle: 'Full-Stack Local Venue Discovery & Reservation Platform',
      type: 'PHP & MySQL Web Application',
      stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
      origin: 'Internship Capstone Project — Jalgaon Local Venue Discovery',
      imageUrl: 'assets/images/spoton_hero.png',
      liveUrl: 'https://spotonjalgaon.great-site.net/?i=1',
      githubUrl: 'https://github.com/ayush-justdev/SpotOnJalgaon',
      status: 'Live Deployed Capstone',
      modules: [
        {
          title: '4 Venue Category Portals',
          desc: 'Dedicated browsing and detail views for Sports Turfs, Study Libraries, Marriage Halls, and Gaming Zones backed by MySQL image and listing tables.'
        },
        {
          title: 'Customer Auth & Booking Workflow',
          desc: 'Session-authenticated customer registration (password_hash) and booking modal submissions storing Pending, Confirmed, and Rejected reservation states.'
        },
        {
          title: 'Owner Portal & Earnings Charts',
          desc: 'Owner sign-in, venue creation forms, Active/Inactive listing toggles, booking acceptance/rejection controls, and Chart.js visualizations.'
        },
        {
          title: 'Verified Prototype Notes',
          desc: 'Includes a hosted InfinityFree preview; marriage-hall booking modal wiring and select admin calendar/edit controls remain documented roadmap items.'
        }
      ],
      architecture: [
        'Presentation: HTML5, CSS3, Bootstrap 5, Tailwind CDN, Font Awesome, Chart.js',
        'Server Logic: Modular PHP (procedural mysqli & PDO in detail views) with $_SESSION roles',
        'Database: MySQL tables (turfs, libraries, halls, gaming_zones, *_images, bookings, customers, owner_signup)'
      ]
    },

    agrismart: {
      id: '02',
      title: 'AgriSmart',
      subtitle: 'Native Java Android Utility for Agro-Weather, APMC Market Prices & Crop Guidance',
      type: 'Android Application (Java 11)',
      stack: ['Java 11', 'Android SDK 34', 'Volley', 'SQLite', 'OpenWeatherMap', 'Firebase Auth & RTDB'],
      origin: 'Academic Android Prototype (minSdk 24, Material 3 Light/Dark, EN/HI/MR UI)',
      imageUrl: 'assets/images/agrismart_dashboard.jpg',
      imageClass: 'portrait',
      githubUrl: 'https://github.com/ayush-justdev/AgriSmart',
      status: 'Academic Android Prototype',
      modules: [
        {
          title: 'Live Agro-Weather Telemetry',
          desc: 'Queries OpenWeatherMap REST API via HttpURLConnection, computes rule-based farming suitability advisories, and caches responses in SharedPreferences.'
        },
        {
          title: 'APMC Mandi Price Feeds',
          desc: 'Fetches api.data.gov.in commodity prices with Volley across 12 crops, dynamically populates district chips, and displays modal/min/max rates.'
        },
        {
          title: 'Offline Crop & Yield Tools',
          desc: 'Rule-based crop suitability scoring (weather, rainfall, soil texture) and per-acre yield calculator plus single-turn Gemini Q&A (gemini-2.0-flash).'
        },
        {
          title: 'Disease Lookup (Symptom Chips)',
          desc: 'Supports camera thumbnail capture / gallery preview and matches selected symptom chips against a 4-crop table; image ML classification is planned future work.'
        }
      ],
      architecture: [
        'Client: Native Java 11 Android UI (AGP 8.13.2, compileSdk/targetSdk 34, minSdk 24)',
        'Networking: Volley (data.gov.in), HttpURLConnection (OpenWeatherMap), Google AI SDK',
        'Storage & Auth: SQLite (UserDatabaseHelper), SharedPreferences, Firebase Auth & Realtime Database'
      ]
    },

    'aurora-ledger': {
      id: '03',
      title: 'AURORA LEDGER',
      subtitle: 'Relational Privacy Compliance & GDPR Article 17 Right-to-Erasure Demonstration Engine',
      type: 'Oracle 26ai & Java SE 11 Academic System',
      stack: ['Oracle AI Database 26ai', 'Java SE 11', 'PL/SQL', 'JDBC (ojdbc11)', 'HTML / CSS / JS'],
      origin: 'VIT Pune Academic DBMS & Compliance Project (Educational Prototype — Not Production-Certified)',
      imageUrl: 'assets/images/aurora_admin_dark.png',
      githubUrl: 'https://github.com/ayush-justdev/aurora-ledger',
      status: 'Academic Prototype',
      modules: [
        {
          title: 'Item-Level Request Snapshotting',
          desc: 'PKG_COMPLIANCE_ENGINE.SUBMIT_REQUEST validates active accounts, blocks concurrent pending petitions, and snapshots unpurged records.'
        },
        {
          title: 'Two-Gate Retention & Hold Checks',
          desc: 'Evaluates each record against USER_LEVEL, CATEGORY_LEVEL, and ITEM_SPECIFIC legal holds alongside statutory retention windows.'
        },
        {
          title: 'Dry-Run Simulation First',
          desc: 'Defaults dryRun to true so reviewers preview erasure impact before executing irreversible soft-purge anonymization ([PURGED_RTBF_VERIFIED]).'
        },
        {
          title: 'Immutable Audit Trail',
          desc: 'TRG_AUDIT_LOGS_IMMUTABLE prevents UPDATE/DELETE on AUDIT_LOGS (ORA-20050), paired with salted SHA-256 auth and Firebase RS256 verification.'
        }
      ],
      architecture: [
        'Presentation (:3000): Zero-dependency Node static gateway serving Portal Hub, User Portal & Admin Panel (Live + Mock modes)',
        'Middleware (:8080): Pure Java SE 11 com.sun.net.httpserver REST layer (19 classes, 7 packages, RateLimiter, SessionManager)',
        'Database (:1521/FREEPDB1): Oracle AI Database 26ai Free schema (8 tables, 3 PL/SQL packages, 3 triggers, 6 reporting views)'
      ]
    },

    'peth-pune': {
      id: '04',
      title: 'PETH — Pune Metro',
      subtitle: 'Audio-First, Grounded Multilingual Pune Metro Transit & Heritage Companion',
      type: 'AI Transit Web Prototype',
      stack: ['TypeScript', 'React 19', 'Express', 'Vite', 'Tailwind CSS v4', '@google/genai'],
      origin: 'Built for Build with Gemini: Pune Metro Hackathon Edition (Urban Mobility Track)',
      imageUrl: 'assets/images/peth_transit_view.svg',
      githubUrl: 'https://github.com/ayush-justdev/peth-pune',
      status: 'Hackathon Prototype',
      modules: [
        {
          title: '3-Mode Transit State Machine',
          desc: 'Transitions across Station, In-Train, and Exit views from Geolocation speed telemetry, with DemoLabDrawer indoor simulator overrides.'
        },
        {
          title: 'Latency-Aware Multilingual Pacing',
          desc: 'Calibrates spoken word budgets for English, Hindi, and Marathi against inter-station ETA with a 6s arrival reserve and Gemini TTS caching.'
        },
        {
          title: 'Grounded Search, Maps & Receipts',
          desc: 'Runs parallel Google Search and Google Maps grounding with clickable SourceChip citations and side-by-side Grounded vs. Ungrounded receipts.'
        },
        {
          title: 'Offline Station Packs',
          desc: 'Curated multi-line dataset (41 stations, 25 segments, 69 multilingual facts, 5 Pune heritage landmarks) for tunnel fallback.'
        }
      ],
      architecture: [
        'Client: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 with Geolocation & Web Audio chime',
        'Server: Express 4 API (/api/bootstrap, /api/narrate, /api/tts, /api/query, /api/receipts, /api/nearby)',
        'AI & Maps: @google/genai grounding (Google Search & Maps), Gemini TTS with browser speechSynthesis & offline fallback'
      ]
    }
  };

  const modalDialog = document.getElementById('project-modal');
  const modalContainer = document.getElementById('modal-content-area');

  function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project || !modalDialog || !modalContainer) return;

    if (window.SoundEngine) window.SoundEngine.action();

    const tagsHtml = project.stack
      .map((t) => `<span class="tech-pill">${t}</span>`)
      .join('');

    const modulesHtml = project.modules
      .map(
        (m) => `
        <div class="modal-module-card">
          <h3>▹ ${m.title}</h3>
          <p>${m.desc}</p>
        </div>`
      )
      .join('');

    const archHtml = project.architecture
      .map((a) => `<li>// ${a}</li>`)
      .join('');

    const imgHtml = project.imageUrl
      ? `<div class="modal-preview-box"><img src="${project.imageUrl}" alt="${project.title} preview" class="${project.imageClass || ''}"></div>`
      : '';

    const liveBtnHtml = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary"><span>Live Demo ↗</span></a>`
      : '';

    modalContainer.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="project-badge">${project.type}</span>
          <h1 id="modal-dialog-title" class="modal-title">${project.title}</h1>
        </div>
        <button type="button" class="modal-close-btn" id="modal-close" aria-label="Close project details" autofocus>✕</button>
      </div>
      <div class="modal-body">
        ${imgHtml}
        <div class="tech-stack-row" style="margin-bottom:0;">${tagsHtml}</div>

        <div>
          <p style="font-weight: 600;">${project.subtitle}</p>
          <p style="color: var(--text-secondary); font-size: 0.87rem; margin-top: 0.35rem;">${project.origin}</p>
        </div>

        <div class="modal-modules">${modulesHtml}</div>

        <div class="modal-arch-box">
          <div style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--violet); margin-bottom: 0.6rem; text-transform: uppercase;">// System Architecture</div>
          <ul class="modal-arch-list">${archHtml}</ul>
        </div>

        <div class="modal-footer-bar">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-secondary);">
            STATUS: <strong style="color: var(--crimson);">${project.status}</strong>
          </span>
          <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
            ${liveBtnHtml}
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="${project.liveUrl ? 'btn-secondary' : 'btn-primary'}">
              <span>View Repository ↗</span>
            </a>
          </div>
        </div>
      </div>
    `;

    if (typeof modalDialog.showModal === 'function') {
      modalDialog.showModal();
    } else {
      modalDialog.setAttribute('open', '');
    }

    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  }

  function closeModal() {
    if (!modalDialog) return;
    if (typeof modalDialog.close === 'function' && modalDialog.open) {
      modalDialog.close();
    } else {
      modalDialog.removeAttribute('open');
    }
    if (window.SoundEngine) window.SoundEngine.click();
  }

  function init() {
    document.querySelectorAll('[data-inspect-project]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openProjectModal(btn.getAttribute('data-inspect-project'));
      });
    });

    // Progressive fallback for browsers lacking <dialog closedby="any">
    if (modalDialog && !('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = modalDialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      modalDialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e);
      });
      modalDialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) closeModal();
      });
    }
  }

  return { init, open: openProjectModal, close: closeModal };
})();

const ProjectShowcaseController = (function () {
  'use strict';

  let currentProjectIndex = 0;
  const screenshotCarousels = [];

  class ScreenshotCarousel {
    constructor(container) {
      this.container = container;
      this.stage = container.querySelector('.shot-stage');
      this.cards = Array.from(container.querySelectorAll('.shot-card'));
      this.tabs = Array.from(container.querySelectorAll('.shot-tab'));
      this.prevBtn = container.querySelector('.shot-prev');
      this.nextBtn = container.querySelector('.shot-next');
      this.labelEl = container.querySelector('.shot-caption-text');
      this.currentIndex = 0;
      this.totalCards = this.cards.length;
      this.isDragging = false;
      this.startX = 0;
      this.currentX = 0;

      if (!this.stage || this.totalCards === 0) return;
      this.bindEvents();
      this.updateState();
    }

    updateState() {
      const total = this.totalCards;
      this.cards.forEach((card, idx) => {
        card.classList.remove('active', 'prev', 'next', 'hidden');
        const offset = (idx - this.currentIndex + total) % total;
        if (offset === 0) card.classList.add('active');
        else if (offset === 1) card.classList.add('next');
        else if (offset === total - 1) card.classList.add('prev');
        else card.classList.add('hidden');
      });

      const activeCard = this.cards[this.currentIndex];
      if (activeCard && this.labelEl) {
        this.labelEl.textContent = activeCard.getAttribute('data-label') || '';
      }

      this.tabs.forEach((tab, idx) => {
        const active = idx === this.currentIndex;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    goTo(targetIndex) {
      if (this.totalCards <= 1) return;
      if (targetIndex >= this.totalCards) targetIndex = 0;
      if (targetIndex < 0) targetIndex = this.totalCards - 1;
      if (targetIndex === this.currentIndex) return;
      this.currentIndex = targetIndex;
      this.updateState();
      if (window.SoundEngine) window.SoundEngine.click();
    }

    bindEvents() {
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', () => this.goTo(this.currentIndex - 1));
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', () => this.goTo(this.currentIndex + 1));
      }
      this.tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => this.goTo(idx));
      });
      this.cards.forEach((card) => {
        card.addEventListener('click', () => {
          if (card.classList.contains('next') || card.classList.contains('active')) {
            this.goTo(this.currentIndex + 1);
          } else if (card.classList.contains('prev')) {
            this.goTo(this.currentIndex - 1);
          }
        });
      });

      this.stage.addEventListener('mousedown', (e) => {
        this.isDragging = true;
        this.startX = e.clientX;
        this.currentX = this.startX;
      });
      this.stage.addEventListener('touchstart', (e) => {
        this.isDragging = true;
        this.startX = e.touches[0].clientX;
        this.currentX = this.startX;
      }, { passive: true });

      window.addEventListener('mousemove', (e) => {
        if (this.isDragging) this.currentX = e.clientX;
      });
      window.addEventListener('touchmove', (e) => {
        if (this.isDragging) this.currentX = e.touches[0].clientX;
      }, { passive: true });

      const finishSwipe = () => {
        if (!this.isDragging) return;
        this.isDragging = false;
        const delta = this.currentX - this.startX;
        if (delta < -40) this.goTo(this.currentIndex + 1);
        else if (delta > 40) this.goTo(this.currentIndex - 1);
      };
      window.addEventListener('mouseup', finishSwipe);
      window.addEventListener('touchend', finishSwipe);
    }
  }

  function switchProject(targetIndex) {
    const slides = document.querySelectorAll('.featured-slide');
    const total = slides.length;
    if (total === 0) return;

    if (targetIndex >= total) targetIndex = 0;
    if (targetIndex < 0) targetIndex = total - 1;
    currentProjectIndex = targetIndex;

    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentProjectIndex);
    });

    const counterEl = document.getElementById('project-current-num');
    if (counterEl) counterEl.textContent = `0${currentProjectIndex + 1}`;

    document.querySelectorAll('.project-switch-tab').forEach((tab, idx) => {
      const active = idx === currentProjectIndex;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (window.SoundEngine) window.SoundEngine.click();
  }

  function initCompactSwitchers() {
    document.querySelectorAll('.project-card').forEach((card) => {
      const img = card.querySelector('.compact-preview-img');
      const btns = card.querySelectorAll('.preview-pill-btn');
      if (!img || btns.length === 0) return;

      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const src = btn.getAttribute('data-preview-src');
          const alt = btn.getAttribute('data-preview-alt');
          if (src) img.setAttribute('src', src);
          if (alt) img.setAttribute('alt', alt);
          btns.forEach((b) => b.classList.toggle('active', b === btn));
          if (window.SoundEngine) window.SoundEngine.click();
        });
      });
    });
  }

  function init() {
    document.querySelectorAll('.media-stage-wrap').forEach((wrap) => {
      screenshotCarousels.push(new ScreenshotCarousel(wrap));
    });

    const prevBtn = document.getElementById('project-prev-btn');
    const nextBtn = document.getElementById('project-next-btn');
    if (prevBtn) prevBtn.addEventListener('click', () => switchProject(currentProjectIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => switchProject(currentProjectIndex + 1));

    document.querySelectorAll('.project-switch-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.getAttribute('data-project-target'), 10);
        if (!Number.isNaN(idx)) switchProject(idx);
      });
    });

    window.addEventListener('keydown', (e) => {
      const carousel = document.getElementById('featured-carousel');
      if (!carousel) return;
      const rect = carousel.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        if (e.key === 'ArrowRight') {
          if (e.shiftKey) switchProject(currentProjectIndex + 1);
          else screenshotCarousels[currentProjectIndex]?.goTo(screenshotCarousels[currentProjectIndex].currentIndex + 1);
        } else if (e.key === 'ArrowLeft') {
          if (e.shiftKey) switchProject(currentProjectIndex - 1);
          else screenshotCarousels[currentProjectIndex]?.goTo(screenshotCarousels[currentProjectIndex].currentIndex - 1);
        }
      }
    });

    initCompactSwitchers();
  }

  return { init, switchProject };
})();

window.ProjectsManager = ProjectsManager;
window.ProjectShowcaseController = ProjectShowcaseController;

document.addEventListener('DOMContentLoaded', () => {
  ProjectsManager.init();
  ProjectShowcaseController.init();
});
