/**
 * Projects Engine & Native Dialog Inspector // Ayush Thakur Portfolio
 * 01 - AURORA LEDGER (Oracle 26ai / Java SE 11)
 * 02 - PETH Pune (React / TypeScript / @google/genai)
 * 03 - SpotOnJalgaon (PHP / MySQL)
 * 04 - AgriSmart (Java / Android SDK)
 */

const ProjectsManager = (function () {
  'use strict';

  const projectsData = {
    'aurora-ledger': {
      id: '01',
      title: 'AURORA LEDGER',
      subtitle: 'Automated Right to Be Forgotten (GDPR Article 17) Compliance Engine',
      type: 'Database & Java Middleware System',
      stack: ['Oracle AI Database 26ai', 'Java SE 11', 'PL/SQL', 'JDBC (ojdbc11)', 'HTML / CSS / JS'],
      origin: 'B.Tech Major Project (AY 2026–27) @ Vishwakarma Institute of Technology (VIT), Pune.',
      imageUrl: 'assets/images/aurora_gate_view.svg',
      modules: [
        {
          title: 'Item-Level Multi-Gate Evaluation',
          desc: 'PL/SQL engine (PKG_COMPLIANCE_ENGINE.EVALUATE_ITEMS) evaluates each snapshotted personal record against statutory retention windows and active legal holds.'
        },
        {
          title: 'Retention Policies & Judicial Holds',
          desc: 'Supports 9 personal data categories and USER_LEVEL, CATEGORY_LEVEL, and ITEM_SPECIFIC legal freezes managed via PKG_RULE_MANAGER.'
        },
        {
          title: 'Controlled Dry-Run & Soft-Purge',
          desc: 'Defaults to dryRun: true simulation forecasts before explicit soft-purge anonymization ([PURGED_RTBF_VERIFIED]) while preserving audit referential integrity.'
        },
        {
          title: 'Immutable Audit Trail & Dual Auth',
          desc: 'Append-only AUDIT_LOGS protected by TRG_AUDIT_LOGS_IMMUTABLE (ORA-20050), paired with salted SHA-256 user auth and Firebase RS256 admin JWT verification.'
        }
      ],
      architecture: [
        'Presentation Tier (:3000): Portal Hub, User Portal, and Admin Command Centre with Live & Mock modes',
        'Middleware Tier (:8080): Pure Java SE 11 com.sun.net.httpserver REST service (19 classes, 7 packages)',
        'Database Tier (:1521/FREEPDB1): Oracle AI Database 26ai Free with 8 3NF tables, 3 PL/SQL packages, 3 triggers & 6 views'
      ],
      githubUrl: 'https://github.com/ayush-justdev/aurora-ledger',
      status: 'Complete Academic System'
    },

    'peth-pune': {
      id: '02',
      title: 'PETH — Pune Metro',
      subtitle: 'Place Explainer for Transit & Heritage (Audio-First Multilingual Companion)',
      type: 'AI Transit Web Application',
      stack: ['React 19', 'TypeScript', 'Express', 'Vite', 'Tailwind CSS v4', '@google/genai'],
      origin: 'Built for the Build with Gemini: Pune Metro Hackathon Edition (Urban Mobility Track).',
      imageUrl: 'assets/images/peth_transit_view.svg',
      modules: [
        {
          title: '3-Mode Transit State Machine',
          desc: 'Adapts dynamically across Station, In-Train, and Exit modes using browser Geolocation + speed telemetry (with DemoLabDrawer indoor simulator overrides).'
        },
        {
          title: 'Grounded Search & Maps + Receipts',
          desc: 'Queries Google Search and Google Maps grounding in parallel via @google/genai (gemini-4-hydrogen with gemini-3.1-flash-lite fallback) and displays Grounded vs. Ungrounded comparisons.'
        },
        {
          title: 'Latency-Aware Multilingual Audio Pacing',
          desc: 'Calculates language-calibrated word budgets (English, Hindi, Marathi) with a 6-second arrival closing reserve and Gemini TTS (gemini-3.8-flash-lite-tts).'
        },
        {
          title: 'Offline Cached Fact Packs',
          desc: 'Falls back smoothly to 25 authored inter-station fact packs and 5 Pune heritage landmarks with timed large-caption playback when signal drops.'
        }
      ],
      architecture: [
        'Client: React 19 + TypeScript + Tailwind CSS v4 with Geolocation, Web Audio chime, and live camera frame capture',
        'Server: Express + tsx backend exposing /api/bootstrap, /api/narrate, /api/tts, /api/query, /api/receipts, /api/nearby',
        'Data: 23 Pink Line stations (19 operational + 4 closed pass-throughs) plus Purple, Aqua, and Orange Line subsets'
      ],
      githubUrl: 'https://github.com/ayush-justdev/peth-pune',
      status: 'Hackathon Prototype'
    },

    spotonjalgaon: {
      id: '03',
      title: 'SpotOnJalgaon',
      subtitle: 'Hyperlocal Venue Discovery & Reservation Management Platform',
      type: 'PHP & MySQL Web Application',
      stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
      origin: 'Capstone project built during diploma internship at Softanic (Govt. Polytechnic, Jalgaon).',
      imageUrl: 'assets/images/spoton_hero.png',
      liveUrl: 'https://spotonjalgaon.great-site.net/?i=1',
      modules: [
        {
          title: 'Multicategory Venue Discovery',
          desc: 'Catalog covering sports turfs, study libraries, marriage banquet halls, and gaming zones across Jalgaon.'
        },
        {
          title: 'Customer Booking Workflow',
          desc: 'Session-authenticated customer sign-up/login (password_hash) and reservation requests persisted in MySQL with Pending / Confirmed / Rejected states.'
        },
        {
          title: 'Venue Owner Portal & Analytics',
          desc: 'Dedicated owner login, venue onboarding forms, booking request approvals, and Chart.js monthly earnings tracking.'
        }
      ],
      architecture: [
        'Presentation: Semantic HTML5, CSS3, Bootstrap 5, Tailwind CDN, and Chart.js dashboards',
        'Backend: Modular PHP (mysqli & PDO) with native $_SESSION role handling',
        'Database: MySQL tables for turfs, libraries, halls, gaming_zones, *_images, bookings, customers, owner_signup'
      ],
      githubUrl: 'https://github.com/ayush-justdev/SpotOnJalgaon',
      status: 'Live Deployed Capstone'
    },

    agrismart: {
      id: '04',
      title: 'AgriSmart',
      subtitle: 'Smart Agriculture Assistant & Farmer Utility Android App',
      type: 'Android Application (Java)',
      stack: ['Java 11', 'Android SDK 34', 'Volley', 'SQLite', 'Firebase Auth & RTDB'],
      origin: 'Developed as diploma engineering project work at Govt. Polytechnic, Jalgaon.',
      imageUrl: 'assets/images/agrismart_dashboard.jpg',
      imageClass: 'portrait',
      modules: [
        {
          title: 'Live Agro-Weather Telemetry',
          desc: 'Queries OpenWeatherMap REST API via HttpURLConnection, provides rule-based farming suitability advisories, and caches weather reports in SharedPreferences.'
        },
        {
          title: 'APMC Mandi Price Feeds',
          desc: 'Uses Volley against api.data.gov.in across 12 crops with dynamic district chips and modal/min/max commodity rates.'
        },
        {
          title: 'Offline Crop & Yield Tools',
          desc: 'Rule-based crop recommendation scoring (weather, rainfall, soil texture) and per-acre yield calculator alongside EN/HI/MR localization and Dark/Light themes.'
        },
        {
          title: 'AI Chat & Disease Module (Roadmap)',
          desc: 'Single-turn Gemini Q&A (gemini-2.0-flash) is wired; DiseaseActivity currently pairs camera preview with local symptom-chip lookup—image ML classification is planned future work.'
        }
      ],
      architecture: [
        'Client: Native Java 11 Android UI (minSdk 24, targetSdk 34) with Material 3 Light/Dark themes & EN/HI/MR resources',
        'Networking: Volley JSON requests (data.gov.in), HttpURLConnection (OpenWeatherMap), Google AI Android SDK',
        'Persistence: Local SQLite (UserDatabaseHelper), SharedPreferences caches, and Firebase Auth / RTDB'
      ],
      githubUrl: 'https://github.com/ayush-justdev/AgriSmart',
      status: 'Academic Android Prototype'
    }
  };

  const modalDialog = document.getElementById('project-modal');
  const modalContainer = document.getElementById('modal-content-area');

  function openProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project || !modalDialog || !modalContainer) return;

    if (window.SoundEngine) {
      window.SoundEngine.action();
    }

    const tagsHtml = project.stack
      .map(
        (t) => `<span class="p-tech-tag" style="border-color: rgba(139, 92, 246, 0.35); color: var(--rgb-cyan);">${t}</span>`
      )
      .join('');

    const modulesHtml = project.modules
      .map(
        (m) => `
        <div style="background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 1.05rem;">
          <h3 style="font-family: var(--font-heading); color: var(--text-primary); font-size: 0.98rem; margin-bottom: 0.35rem; display: flex; align-items: center; gap: 0.5rem;">
            <span style="color: var(--rgb-cyan); font-size: 0.8rem;" aria-hidden="true">▶</span> ${m.title}
          </h3>
          <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.65;">${m.desc}</p>
        </div>`
      )
      .join('');

    const archHtml = project.architecture
      .map(
        (a) => `
        <li style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--text-secondary); display: flex; align-items: baseline; gap: 0.5rem;">
          <span style="color: var(--rgb-violet);" aria-hidden="true">//</span> ${a}
        </li>`
      )
      .join('');

    const imgHtml = project.imageUrl
      ? `
        <div class="modal-project-img-container">
          <img src="${project.imageUrl}" alt="${project.title} Preview" class="modal-project-img ${project.imageClass || ''}" />
        </div>`
      : '';

    const liveBtnHtml = project.liveUrl
      ? `
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-rgb-primary" style="padding: 0.6rem 1.25rem; font-size: 0.8rem;">
          <span>Live Project ↗</span>
        </a>`
      : '';

    modalContainer.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="project-tag-type">${project.type}</span>
          <h1 id="modal-dialog-title" style="font-family: var(--font-heading); font-size: 1.65rem; margin-top: 0.4rem; color: var(--text-primary);">
            ${project.title} <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 400;">// ARCHITECTURE</span>
          </h1>
        </div>
        <button type="button" class="modal-close-btn" id="modal-close" aria-label="Close architecture details" autofocus>✕</button>
      </div>
      <div class="modal-body">
        ${imgHtml}
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">${tagsHtml}</div>

        <div>
          <h2 style="font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--rgb-cyan); margin-bottom: 0.5rem;">
            // Project Context &amp; Purpose
          </h2>
          <p style="color: var(--text-primary); font-size: 1rem; line-height: 1.7;">${project.subtitle}</p>
          <p style="color: var(--text-muted); font-size: 0.875rem; margin-top: 0.45rem;">${project.origin}</p>
        </div>

        <div>
          <h2 style="font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--rgb-blue); margin-bottom: 0.75rem;">
            // Verified Modules &amp; Capabilities
          </h2>
          <div style="display: grid; grid-template-columns: 1fr; gap: 0.75rem;">
            ${modulesHtml}
          </div>
        </div>

        <div style="background: var(--bg-tertiary); border: 1px dashed rgba(139, 92, 246, 0.35); border-radius: 8px; padding: 1.2rem;">
          <h2 style="font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--rgb-violet); margin-bottom: 0.75rem;">
            // System Architecture
          </h2>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem;">
            ${archHtml}
          </ul>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid var(--border-subtle); flex-wrap: wrap; gap: 1rem;">
          <div style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted);">
            STATUS: <span style="color: var(--rgb-cyan);">${project.status}</span>
          </div>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            ${liveBtnHtml}
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="${project.liveUrl ? 'btn-rgb-secondary' : 'btn-rgb-primary'}" style="padding: 0.6rem 1.25rem; font-size: 0.8rem;">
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
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
  }

  function closeModal() {
    if (!modalDialog) return;
    if (typeof modalDialog.close === 'function' && modalDialog.open) {
      modalDialog.close();
    } else {
      modalDialog.removeAttribute('open');
    }
    if (window.SoundEngine) {
      window.SoundEngine.click();
    }
  }

  function init() {
    document.querySelectorAll('[data-inspect-project]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.getAttribute('data-inspect-project');
        openProjectModal(projectId);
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

  return {
    init,
    open: openProjectModal,
    close: closeModal
  };
})();

const ProjectShowcaseController = (function () {
  'use strict';

  let currentProjectIndex = 0;
  const screenshotCarousels = [];

  const PROJECT_TITLES = [
    { title: 'AURORA LEDGER', color: 'var(--rgb-violet)' },
    { title: 'PETH — PUNE METRO', color: 'var(--rgb-cyan)' },
    { title: 'SPOTONJALGAON', color: '#10b981' },
    { title: 'AGRISMART', color: 'var(--rgb-cyan)' }
  ];

  class ScreenshotCarousel {
    constructor(container) {
      this.container = container;
      this.stage = container.querySelector('.screenshot-carousel-stage');
      this.cards = Array.from(container.querySelectorAll('.shot-3d-card'));
      this.tabs = Array.from(container.querySelectorAll('.shot-tab-btn'));
      this.prevBtn = container.querySelector('.shot-step-prev');
      this.nextBtn = container.querySelector('.shot-step-next');
      this.labelEl = container.querySelector('.screenshot-label-text');
      this.currentIndex = 0;
      this.totalCards = this.cards.length;
      this.cleanupTimer = null;
      this.isDragging = false;
      this.startX = 0;
      this.currentX = 0;

      if (!this.stage || this.totalCards === 0) return;
      this.bindEvents();
      this.updateState();
    }

    updateState(direction = 'next', outgoingIndex = -1) {
      if (this.cleanupTimer) clearTimeout(this.cleanupTimer);
      const total = this.totalCards;

      this.cards.forEach((card, idx) => {
        card.classList.remove(
          'active', 'prev', 'next', 'hidden',
          'shot-in-from-right', 'shot-in-from-left',
          'shot-out-to-left', 'shot-out-to-right'
        );

        const offset = (idx - this.currentIndex + total) % total;
        if (offset === 0) {
          card.classList.add('active');
          if (direction === 'next' && outgoingIndex !== -1 && outgoingIndex !== this.currentIndex) {
            card.classList.add('shot-in-from-right');
          } else if (direction === 'prev' && outgoingIndex !== -1 && outgoingIndex !== this.currentIndex) {
            card.classList.add('shot-in-from-left');
          }
        } else if (offset === 1) {
          card.classList.add('next');
          if (direction === 'prev' && idx === outgoingIndex) {
            card.classList.add('shot-out-to-right');
          }
        } else if (offset === total - 1) {
          card.classList.add('prev');
          if (direction === 'next' && idx === outgoingIndex) {
            card.classList.add('shot-out-to-left');
          }
        } else {
          card.classList.add('hidden');
        }
      });

      this.cleanupTimer = setTimeout(() => {
        this.cards.forEach((card) => {
          card.classList.remove('shot-in-from-right', 'shot-in-from-left', 'shot-out-to-left', 'shot-out-to-right');
        });
      }, 550);

      const activeCard = this.cards[this.currentIndex];
      if (activeCard && this.labelEl) {
        const label = activeCard.getAttribute('data-label');
        if (label) this.labelEl.textContent = label;
      }

      this.tabs.forEach((tab, idx) => {
        const active = idx === this.currentIndex;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    goTo(targetIndex, direction = 'next') {
      if (this.totalCards <= 1) return;
      if (targetIndex >= this.totalCards) targetIndex = 0;
      if (targetIndex < 0) targetIndex = this.totalCards - 1;
      if (targetIndex === this.currentIndex) return;

      const outgoing = this.currentIndex;
      this.currentIndex = targetIndex;
      this.updateState(direction, outgoing);

      if (window.SoundEngine) window.SoundEngine.click();
    }

    bindEvents() {
      if (this.prevBtn) {
        this.prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.goTo(this.currentIndex - 1, 'prev');
        });
      }

      if (this.nextBtn) {
        this.nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.goTo(this.currentIndex + 1, 'next');
        });
      }

      this.tabs.forEach((tab, index) => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          if (index !== this.currentIndex) {
            this.goTo(index, index > this.currentIndex ? 'next' : 'prev');
          }
        });
      });

      this.cards.forEach((card) => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('a, button, input')) return;
          if (card.classList.contains('next') || card.classList.contains('active')) {
            e.preventDefault();
            this.goTo(this.currentIndex + 1, 'next');
          } else if (card.classList.contains('prev')) {
            e.preventDefault();
            this.goTo(this.currentIndex - 1, 'prev');
          }
        });
      });

      this.initSwipe();
    }

    initSwipe() {
      const stage = this.stage;
      if (!stage) return;

      const onStart = (e) => {
        this.isDragging = true;
        this.startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        this.currentX = this.startX;
      };

      const onMove = (e) => {
        if (!this.isDragging) return;
        this.currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      };

      const onEnd = () => {
        if (!this.isDragging) return;
        this.isDragging = false;
        const deltaX = this.currentX - this.startX;
        if (deltaX < -40) this.goTo(this.currentIndex + 1, 'next');
        else if (deltaX > 40) this.goTo(this.currentIndex - 1, 'prev');
      };

      stage.addEventListener('mousedown', onStart);
      stage.addEventListener('touchstart', onStart, { passive: true });
      window.addEventListener('mousemove', onMove);
      window.addEventListener('touchmove', onMove, { passive: true });
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchend', onEnd);
    }
  }

  function switchProject(targetIndex) {
    const cards = document.querySelectorAll('.project-showcase-card');
    const totalProjects = cards.length;
    if (totalProjects === 0) return;

    if (targetIndex >= totalProjects) targetIndex = 0;
    if (targetIndex < 0) targetIndex = totalProjects - 1;
    if (targetIndex === currentProjectIndex && cards[targetIndex].classList.contains('active')) return;

    currentProjectIndex = targetIndex;

    cards.forEach((card, idx) => {
      card.classList.toggle('active', idx === currentProjectIndex);
    });

    const counterEl = document.getElementById('project-current-num');
    if (counterEl) {
      counterEl.textContent = `0${currentProjectIndex + 1}`;
    }

    const titleEl = document.getElementById('project-active-title');
    const dotEl = document.getElementById('project-indicator-dot');
    const meta = PROJECT_TITLES[currentProjectIndex] || PROJECT_TITLES[0];

    if (titleEl) titleEl.textContent = meta.title;
    if (dotEl) dotEl.style.background = meta.color;

    const thumbPills = document.querySelectorAll('.project-thumb-pill');
    thumbPills.forEach((pill, idx) => {
      const active = idx === currentProjectIndex;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (window.SoundEngine) window.SoundEngine.click();
  }

  function init() {
    document.querySelectorAll('.project-showcase-card').forEach((card) => {
      screenshotCarousels.push(new ScreenshotCarousel(card));
    });

    const prevBtn = document.getElementById('project-prev-btn');
    const nextBtn = document.getElementById('project-next-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchProject(currentProjectIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchProject(currentProjectIndex + 1);
      });
    }

    document.querySelectorAll('.project-thumb-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = parseInt(pill.getAttribute('data-project-target'), 10);
        if (!isNaN(target)) switchProject(target);
      });
    });

    window.addEventListener('keydown', (e) => {
      const carouselEl = document.getElementById('projects');
      if (!carouselEl) return;
      const rect = carouselEl.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;

      if (inView && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        if (e.key === 'ArrowRight') {
          if (e.shiftKey) switchProject(currentProjectIndex + 1);
          else screenshotCarousels[currentProjectIndex]?.goTo(screenshotCarousels[currentProjectIndex].currentIndex + 1, 'next');
        } else if (e.key === 'ArrowLeft') {
          if (e.shiftKey) switchProject(currentProjectIndex - 1);
          else screenshotCarousels[currentProjectIndex]?.goTo(screenshotCarousels[currentProjectIndex].currentIndex - 1, 'prev');
        }
      }
    });
  }

  return {
    init,
    switchProject,
    getCarousels: () => screenshotCarousels
  };
})();

const BBCarousel = ProjectShowcaseController;
window.ProjectShowcaseController = ProjectShowcaseController;
window.BBCarousel = BBCarousel;

document.addEventListener('DOMContentLoaded', () => {
  ProjectsManager.init();
  ProjectShowcaseController.init();
});
