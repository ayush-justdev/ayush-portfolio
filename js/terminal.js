/**
 * Interactive Developer Terminal // Ayush Thakur Portfolio
 * Emulates a developer shell (ayush_shell v2.2.0)
 */

(function () {
  'use strict';

  const termInput = document.getElementById('term-cmd-input');
  const termOutput = document.getElementById('term-output-area');
  const termBody = document.getElementById('term-scroll-body');
  if (!termInput || !termOutput) return;

  const commandHistory = [];
  let historyIndex = -1;

  const terminalResponses = {
    help: `
AVAILABLE COMMANDS // AYUSH_SHELL v2.2.0:
  • about       : Display developer identity & background
  • skills      : List verified technical competencies
  • projects    : Review featured systems (AURORA LEDGER, PETH, SpotOnJalgaon, AgriSmart)
  • education   : View academic trajectory (VIT Pune, GP Jalgaon)
  • contact     : Transmit verified social channels (GitHub, LinkedIn, Instagram)
  • status      : Current system coordinates & operational telemetry
  • matrix      : Execute visual hex stream
  • clear       : Clear terminal window
  • date        : Print current timestamp & local time
  • theme       : Switch interface mode ('theme light', 'theme dark', 'theme toggle')
`,

    about: `
IDENTITY // AYUSH THAKUR:
  • Role         : B.Tech Computer Science & AI Student
  • Institute    : Vishwakarma Institute of Technology (VIT), Pune
  • Focus Areas  : Java & Oracle Systems, Android, Full-Stack Web, Applied AI, UI/UX
  • Philosophy   : Engineering ideas into useful digital experiences.
`,

    skills: `
VERIFIED TECHNICAL ARSENAL:
  [Programming]       : C, C++, Java, Python
  [Web Engineering]   : HTML5, CSS3, JavaScript, PHP
  [Android]           : Android Studio, Android SDK
  [Databases]         : SQL, MySQL, Oracle Database
  [Core Concepts]     : OOP, Data Structures & Algorithms, REST APIs, UI/UX
  [Tools]             : Git, GitHub, VS Code
`,

    projects: `
FEATURED ENGINEERING SYSTEMS:
  01. AURORA LEDGER [Privacy Compliance Engine]
      - Stack: Oracle AI Database 26ai, Java SE 11, JDBC, PL/SQL, HTML/CSS/JS
      - Purpose: GDPR Article 17 evaluation, retention rules, legal holds, dry-run simulation & immutable audit logs.

  02. PETH — Pune Metro [Audio-First Transit & Heritage AI]
      - Stack: React 19, TypeScript, Express, Vite, @google/genai (Search + Maps + TTS)
      - Purpose: Multilingual (EN/HI/MR), latency-aware metro companion with offline pack fallback.

  03. SpotOnJalgaon [PHP Web Platform]
      - Stack: PHP, MySQL, HTML5, CSS3, JavaScript
      - Purpose: Local venue discovery & booking workflow (Turfs, Libraries, Halls, Gaming Zones).
      - Live Project: https://spotonjalgaon.great-site.net/?i=1

  04. AgriSmart [Android Application]
      - Stack: Java 11, Android SDK, Volley, SQLite, Firebase
      - Purpose: Live agro-weather, APMC mandi rates, crop & yield tools (image ML planned).
`,

    education: `
ACADEMIC TRAJECTORY:
  [CURRENT - PRIMARY]
  • Degree      : B.Tech in Computer Science & Artificial Intelligence
  • Institute   : Vishwakarma Institute of Technology (VIT), Pune

  [FOUNDATIONAL DIPLOMA]
  • Qualification: Diploma in Computer Engineering @ Govt. Polytechnic, Jalgaon (2023–2026)
  • Aggregate   : 83.18%
  • Distinction : 150th Rank in Category — Maharashtra
`,

    contact: `
VERIFIED CHANNELS:
  • GitHub      : https://github.com/ayush-justdev
  • LinkedIn    : https://www.linkedin.com/in/ayush-thakur-vit/
  • Instagram   : https://www.instagram.com/ayush._.innerverse/
  • Location    : Pune, Maharashtra, India
`,

    status: `
SYSTEM TELEMETRY:
  • Status      : OPERATIONAL [ONLINE]
  • Coordinates : 18.5204° N, 73.8567° E [Pune, India]
  • Anchor      : VIT Pune // B.Tech CS & AI
  • Availability: Open to Internships & Collaborative Engineering Builds
`
  };

  function executeCommand(cmd) {
    const rawCmd = cmd.trim();
    const cleanCmd = rawCmd.toLowerCase();

    if (!cleanCmd) return;

    commandHistory.push(rawCmd);
    historyIndex = commandHistory.length;

    const userLine = document.createElement('div');
    userLine.innerHTML = `<span style="color: var(--rgb-cyan);">ayush@vit-pune:~$</span> <span style="color: var(--text-primary);">${escapeHtml(rawCmd)}</span>`;
    termOutput.appendChild(userLine);

    if (window.SoundEngine) {
      window.SoundEngine.action();
    }

    if (cleanCmd === 'clear') {
      termOutput.innerHTML = '';
      return;
    }

    if (cleanCmd === 'date') {
      const d = new Date();
      printOutput(`CURRENT SYSTEM TIME: ${d.toLocaleString()}`);
      return;
    }

    if (cleanCmd === 'matrix') {
      runMatrixEffect();
      return;
    }

    if (cleanCmd.startsWith('theme')) {
      const parts = cleanCmd.split(/\s+/);
      const sub = parts[1];
      if (window.ThemeManager) {
        if (sub === 'light') {
          window.ThemeManager.set('light');
          printOutput(`[SYSTEM]: Interface switched to LIGHT MODE.`);
        } else if (sub === 'dark') {
          window.ThemeManager.set('dark');
          printOutput(`[SYSTEM]: Interface switched to DARK MODE.`);
        } else {
          window.ThemeManager.toggle();
          printOutput(`[SYSTEM]: Interface toggled to ${window.ThemeManager.get().toUpperCase()} MODE.`);
        }
      } else {
        printOutput(`[SYSTEM]: ThemeManager unavailable.`);
      }
      return;
    }

    if (terminalResponses[cleanCmd]) {
      printOutput(terminalResponses[cleanCmd]);
    } else {
      printOutput(`Command not recognized: '${cleanCmd}'. Type 'help' to view valid commands.`);
    }

    if (termBody) {
      termBody.scrollTop = termBody.scrollHeight;
    }
  }

  function printOutput(text) {
    const outDiv = document.createElement('div');
    outDiv.className = 'term-output';
    outDiv.style.color = 'var(--text-secondary)';
    outDiv.textContent = text;
    termOutput.appendChild(outDiv);
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function runMatrixEffect() {
    const matrixDiv = document.createElement('div');
    matrixDiv.style.color = 'var(--rgb-cyan)';
    matrixDiv.style.fontFamily = 'var(--font-mono)';
    matrixDiv.style.fontSize = '0.8rem';
    matrixDiv.style.margin = '0.5rem 0';
    termOutput.appendChild(matrixDiv);

    let count = 0;
    const interval = setInterval(() => {
      let line = '';
      const chars = '0123456789ABCDEF01010101XYZ';
      for (let i = 0; i < 48; i++) {
        line += chars[Math.floor(Math.random() * chars.length)];
      }
      matrixDiv.textContent = line;
      count++;
      if (termBody) termBody.scrollTop = termBody.scrollHeight;

      if (count > 14) {
        clearInterval(interval);
        matrixDiv.textContent = '>> NEURAL STREAM COMPLETED // AYUSH_SHELL STABLE.';
      }
    }, 60);
  }

  termInput.addEventListener('keydown', (e) => {
    if (window.SoundEngine) {
      window.SoundEngine.key();
    }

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
        termInput.value = cmd;
        executeCommand(cmd);
        termInput.focus();
      }
    });
  });

  printOutput(`>> AYUSH_SHELL v2.2.0 INITIALIZED.\n>> Environment: VIT Pune [B.Tech CS & AI]\n>> Type 'help' or click quick commands above to inspect.`);
})();
