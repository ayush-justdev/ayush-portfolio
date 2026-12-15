/**
 * Interactive Developer Console // AYUSH_SHELL v3.0
 */

(function () {
  'use strict';

  const termInput = document.getElementById('term-cmd-input');
  const termOutput = document.getElementById('term-output-area');
  const termBody = document.getElementById('term-scroll-body');
  if (!termInput || !termOutput) return;

  const commandHistory = [];
  let historyIndex = -1;

  const responses = {
    help: `AVAILABLE COMMANDS // AYUSH_SHELL v3.0:
  • about       : Developer identity & creative direction
  • skills      : Verified technical stack
  • projects    : Featured builds (SpotOnJalgaon, AgriSmart, AURORA LEDGER, PETH)
  • education   : Academic trajectory (VIT Pune & GP Jalgaon)
  • experience  : Internships, hackathons & engineering activities
  • contact     : Verified channels (GitHub, LinkedIn, Instagram, Email)
  • theme       : Toggle Dark / Light theme ('theme dark', 'theme light')
  • date        : Current system time
  • clear       : Clear console output`,

    about: `IDENTITY // AYUSH THAKUR:
  • Role        : Computer Science & AI Student | Developer | Creative Technologist
  • Institute   : Vishwakarma Institute of Technology (VIT), Pune
  • Interests   : Software Development, AI, Frontend Development, UI/UX, Creative Tech`,

    skills: `VERIFIED TECHNICAL STACK:
  • Languages   : C, C++, Java, Advanced Java, Python
  • Web         : HTML5, CSS3, JavaScript, PHP, TypeScript
  • Mobile/APIs : Android Studio, Android SDK, API Integration, Volley
  • Databases   : SQL, MySQL, Oracle Database, PL/SQL, SQLite
  • Foundations : OOP, DSA, UI/UX, DBMS
  • Tools       : Git, GitHub, Firebase, VS Code`,

    projects: `SELECTED ENGINEERING PROJECTS:
  01. SpotOnJalgaon [PHP / MySQL — Live Deployed]
      - Venue discovery & reservation platform (Turfs, Libraries, Halls, Gaming Zones).
      - Live: https://spotonjalgaon.great-site.net/?i=1
  02. AgriSmart [Java 11 / Android SDK 34]
      - Agro-weather, APMC mandi rates, crop & yield tools (symptom-chip lookup; ML planned).
  03. AURORA LEDGER [Oracle 26ai / Java SE 11 — Academic Prototype]
      - GDPR Art. 17 retention, legal holds, dry-run evaluation & immutable PL/SQL audit logs.
  04. PETH — Pune Metro [React 19 / TypeScript / @google/genai]
      - Audio-first multilingual (EN/HI/MR) transit & heritage hackathon prototype.`,

    education: `ACADEMIC JOURNEY:
  [CURRENT]
  • B.Tech in Computer Science & Artificial Intelligence — VIT Pune
  [FOUNDATION]
  • Diploma in Computer Engineering — Government Polytechnic, Jalgaon (2023–2026)
  • Aggregate: 83.18% | Distinction: 150th Rank in Category — Maharashtra`,

    experience: `EXPERIENCE & ACTIVITIES:
  • Softanic Internship Capstone : Full-stack PHP/MySQL SpotOnJalgaon platform
  • Pune Metro Hackathon         : PETH audio-first transit & heritage companion
  • VIT Pune Academic Systems    : AURORA LEDGER Oracle 26ai & Java SE 11 team build`,

    contact: `VERIFIED CHANNELS:
  • GitHub    : https://github.com/ayush-justdev
  • LinkedIn  : https://www.linkedin.com/in/ayush-thakur-vit/
  • Instagram : https://www.instagram.com/ayush._.innerverse/
  • Email     : a2311thakur@gmail.com`
  };

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function printOutput(text) {
    const out = document.createElement('div');
    out.className = 'term-output';
    out.textContent = text;
    termOutput.appendChild(out);
  }

  function executeCommand(raw) {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;

    commandHistory.push(raw.trim());
    historyIndex = commandHistory.length;

    const line = document.createElement('div');
    line.innerHTML = `<span style="color:#E62435;">ayush@vit-pune:~$</span> <span style="color:#F4F4F7;">${escapeHtml(raw.trim())}</span>`;
    termOutput.appendChild(line);

    if (window.SoundEngine) window.SoundEngine.action();

    if (clean === 'clear') {
      termOutput.innerHTML = '';
      return;
    }

    if (clean === 'date') {
      printOutput(`SYSTEM TIME: ${new Date().toLocaleString()}`);
    } else if (clean.startsWith('theme')) {
      const arg = clean.split(/\s+/)[1];
      if (window.ThemeManager) {
        if (arg === 'light' || arg === 'dark') window.ThemeManager.set(arg);
        else window.ThemeManager.toggle();
        printOutput(`Theme switched to ${window.ThemeManager.get().toUpperCase()} mode.`);
      }
    } else if (responses[clean]) {
      printOutput(responses[clean]);
    } else {
      printOutput(`Unknown command: '${clean}'. Type 'help' to list valid commands.`);
    }

    if (termBody) termBody.scrollTop = termBody.scrollHeight;
  }

  termInput.addEventListener('keydown', (e) => {
    if (window.SoundEngine) window.SoundEngine.key();

    if (e.key === 'Enter') {
      const val = termInput.value;
      termInput.value = '';
      executeCommand(val);
    } else if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        termInput.value = commandHistory[historyIndex] || '';
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        termInput.value = commandHistory[historyIndex] || '';
      } else {
        historyIndex = commandHistory.length;
        termInput.value = '';
      }
      e.preventDefault();
    }
  });

  document.querySelectorAll('[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
        termInput.focus();
      }
    });
  });

  printOutput(`>> AYUSH_SHELL v3.0 INITIALIZED [OBSIDIAN × SPIDER-VERSE]\n>> Type 'help' or click a command chip above.`);
})();
