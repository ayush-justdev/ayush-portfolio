/**
 * Interactive Multiverse Shell // AYUSH_SHELL v4.0.0 (Earth-42 Node)
 * Inspects verified portfolio data & jumps across Dimensions 1..5
 */

(function () {
  'use strict';

  const termInput = document.getElementById('term-cmd-input');
  const termOutput = document.getElementById('term-output-area');
  const termBody = document.getElementById('term-scroll-body');
  if (!termInput || !termOutput) return;

  const commandHistory = [];
  let historyIndex = -1;

  const DIMENSION_ALIASES = {
    '1': '1610',
    miles: '1610',
    '1610': '1610',
    '2': '928',
    '2099': '928',
    miguel: '928',
    '928': '928',
    '3': '65',
    gwen: '65',
    '65': '65',
    '4': '42',
    prowler: '42',
    '42': '42',
    '5': 'collision',
    collision: 'collision',
    nexus: 'collision'
  };

  const terminalResponses = {
    help: `
AVAILABLE COMMANDS // AYUSH_SHELL v4.0.0:
  • jump <1..5> : Warp to Earth-1610 (1), Earth-928 (2), Earth-65 (3), Earth-42 (4), Collision (5)
  • about       : Display developer identity & background
  • skills      : List verified technical competencies
  • projects    : Review featured systems (AURORA LEDGER, PETH, SpotOnJalgaon, AgriSmart)
  • experience  : View verified internship, hackathon & engineering activities
  • education   : View academic trajectory (VIT Pune, GP Jalgaon)
  • contact     : Transmit verified social channels (GitHub, LinkedIn, Instagram)
  • thwip       : Trigger Spider-Sense wave & web sound cue
  • intro       : Replay 5-scene Multiverse Intro
  • matrix      : Execute Earth-42 multiverse telemetry stream
  • clear       : Clear terminal window
  • date        : Print current timestamp
`,

    about: `
IDENTITY // AYUSH THAKUR [EARTH-1610 <-> VIT PUNE]:
  • Role         : B.Tech Computer Science & AI Student
  • Institute    : Vishwakarma Institute of Technology (VIT), Pune
  • Focus Areas  : Java & Oracle Systems, Android, Full-Stack Web, Applied AI, UI/UX
  • Philosophy   : Engineering ideas into useful digital experiences.
`,

    skills: `
VERIFIED TECHNICAL ARSENAL [EARTH-928 // 2099 HOLO-MATRIX]:
  [Programming]       : C, C++, Java, Advanced Java, Python
  [Web Engineering]   : HTML5, CSS3, JavaScript, PHP
  [Android]           : Android Studio, Android SDK, REST API Integration
  [Databases]         : SQL, MySQL, Oracle Database, PL/SQL
  [Concepts & Tools]  : OOP, DSA, DBMS, UI/UX Design, Git, GitHub, VS Code, JDBC
`,

    projects: `
FEATURED ENGINEERING SYSTEMS [EARTH-65 // PROJECT UNIVERSE]:
  01. AURORA LEDGER [Privacy Compliance Engine]
      - Stack: Oracle AI Database 26ai, Java SE 11, JDBC, PL/SQL, HTML/CSS/JS
      - Purpose: GDPR Article 17 evaluation, retention rules, legal holds, dry-run & immutable logs.

  02. PETH — Pune Metro [Audio-First Transit & Heritage AI]
      - Stack: React 19, TypeScript, Express, Vite, @google/genai (Search + Maps + TTS)
      - Purpose: Multilingual (EN/HI/MR), latency-aware metro companion with offline pack fallback.

  03. SpotOnJalgaon [PHP Web Platform]
      - Stack: PHP, MySQL, HTML5, CSS3, JavaScript, Bootstrap 5
      - Live Project: https://spotonjalgaon.great-site.net/?i=1

  04. AgriSmart [Android Application]
      - Stack: Java 11, Android SDK 34, Volley, SQLite, Firebase
      - Purpose: Live agro-weather, APMC mandi rates, crop & yield tools (image ML planned).
`,

    experience: `
VERIFIED EXPERIENCE & ACTIVITIES [EARTH-42 // DOSSIER]:
  01. Software Development Intern — Softanic (Diploma Capstone)
      - Built SpotOnJalgaon using PHP, MySQL, Bootstrap 5 & Chart.js across customer booking & owner workflows.
  02. Hackathon Builder — Build with Gemini: Pune Metro Edition
      - Engineered PETH — Pune Metro (React 19, TypeScript, @google/genai Search/Maps/TTS) for Urban Mobility Track.
  03. Academic Systems & Android R&D — VIT Pune & GP Jalgaon
      - Built AURORA LEDGER (Oracle 26ai + Java SE 11) and AgriSmart (Java 11 + Android SDK 34).
`,

    education: `
ACADEMIC TRAJECTORY [EARTH-42 // VERIFIED]:
  [CURRENT - PRIMARY]
  • Degree      : B.Tech in Computer Science & Artificial Intelligence
  • Institute   : Vishwakarma Institute of Technology (VIT), Pune

  [FOUNDATIONAL DIPLOMA]
  • Qualification: Diploma in Computer Engineering @ Govt. Polytechnic, Jalgaon (2023–2026)
  • Aggregate   : 83.18%
  • Distinction : 150th Rank in ST Category — All Maharashtra
`,

    contact: `
VERIFIED CHANNELS [DIMENSION 05 // COLLISION NEXUS]:
  • GitHub      : https://github.com/ayush-justdev
  • LinkedIn    : https://www.linkedin.com/in/ayush-thakur-vit/
  • Instagram   : https://www.instagram.com/ayush._.innerverse/
  • Location    : Pune, Maharashtra, India
`
  };

  function printOutput(text, color = 'var(--text-secondary)') {
    const outDiv = document.createElement('div');
    outDiv.className = 'term-output';
    outDiv.style.color = color;
    outDiv.textContent = text;
    termOutput.appendChild(outDiv);
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function runMatrixEffect() {
    const matrixDiv = document.createElement('div');
    matrixDiv.style.color = '#22FF66';
    matrixDiv.style.fontFamily = 'var(--font-mono)';
    matrixDiv.style.fontSize = '0.8rem';
    matrixDiv.style.margin = '0.5rem 0';
    termOutput.appendChild(matrixDiv);

    let count = 0;
    const interval = setInterval(() => {
      let line = '';
      const chars = '0142928161065ABCDEFXYZ';
      for (let i = 0; i < 48; i++) line += chars[Math.floor(Math.random() * chars.length)];
      matrixDiv.textContent = line;
      count++;
      if (termBody) termBody.scrollTop = termBody.scrollHeight;
      if (count > 14) {
        clearInterval(interval);
        matrixDiv.textContent = '>> EARTH-42 TELEMETRY STABLE // ALL 5 DIMENSIONS SYNCED.';
      }
    }, 60);
  }

  function executeCommand(cmd) {
    const rawCmd = cmd.trim();
    const cleanCmd = rawCmd.toLowerCase();
    if (!cleanCmd) return;

    commandHistory.push(rawCmd);
    historyIndex = commandHistory.length;

    const userLine = document.createElement('div');
    userLine.innerHTML = `<span style="color: #22FF66;">ayush@earth-42:~$</span> <span style="color: #FFFFFF;">${escapeHtml(rawCmd)}</span>`;
    termOutput.appendChild(userLine);

    if (window.SoundEngine) window.SoundEngine.action();

    if (cleanCmd === 'clear') {
      termOutput.innerHTML = '';
      return;
    }

    if (cleanCmd === 'date') {
      printOutput(`CURRENT SYSTEM TIME: ${new Date().toLocaleString()}`);
      return;
    }

    if (cleanCmd === 'thwip') {
      if (window.BackgroundEngine) window.BackgroundEngine.triggerPulse();
      if (window.SoundEngine) window.SoundEngine.thwip();
      printOutput('>> WEB STRAND FIRED // SPIDER-SENSE PULSE TRIGGERED.', '#FF2E4C');
      return;
    }

    if (cleanCmd === 'intro') {
      if (window.IntroController) {
        window.IntroController.replay();
        printOutput('>> LAUNCHING 5-SCENE MULTIVERSE INTRO.', '#00F0FF');
      }
      return;
    }

    if (cleanCmd === 'matrix') {
      runMatrixEffect();
      return;
    }

    if (cleanCmd === 'spiderverse') {
      if (window.triggerOverdriveEasterEgg) window.triggerOverdriveEasterEgg();
      printOutput('>> MULTIVERSE OVERDRIVE ACTIVATED // ALL SPECTRA CONVERGING.', '#00F0FF');
      return;
    }

    if (cleanCmd.startsWith('jump ') || DIMENSION_ALIASES[cleanCmd]) {
      const targetKey = cleanCmd.startsWith('jump ') ? cleanCmd.slice(5).trim() : cleanCmd;
      const dim = DIMENSION_ALIASES[targetKey];
      if (dim && window.MultiverseEngine) {
        window.MultiverseEngine.travelToDimension(dim);
        printOutput(`>> INITIATING DIMENSIONAL JUMP TO EARTH-${dim.toUpperCase()}...`, '#22FF66');
      } else {
        printOutput(`Unknown dimension '${targetKey}'. Try: jump 1..5 (miles, 2099, gwen, prowler, collision).`);
      }
      return;
    }

    if (cleanCmd.startsWith('theme')) {
      const sub = cleanCmd.split(/\s+/)[1];
      if (window.ThemeManager) {
        if (sub === 'light') window.ThemeManager.set('light');
        else if (sub === 'dark') window.ThemeManager.set('dark');
        else window.ThemeManager.toggle();
        printOutput(`[SYSTEM]: Theme set to ${window.ThemeManager.get().toUpperCase()}.`);
      }
      return;
    }

    if (terminalResponses[cleanCmd]) printOutput(terminalResponses[cleanCmd]);
    else printOutput(`Command not recognized: '${cleanCmd}'. Type 'help' or 'jump 1..5'.`);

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
        termInput.value = cmd;
        executeCommand(cmd);
        termInput.focus();
      }
    });
  });

  printOutput(`>> AYUSH_SHELL v4.0.0 INITIALIZED [EARTH-42 NODE].\n>> Environment: VIT Pune [B.Tech CS & AI] · Multiverse Link Active.\n>> Type 'help' or 'jump 1..5' (miles / 2099 / gwen / prowler / collision).`);
})();
