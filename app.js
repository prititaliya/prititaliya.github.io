(function () {
  'use strict';

  const EMAIL = 'italiypb@myumanitoba.ca';
  const RESUME_URL = './assets/Prit_Italiya_Resume.pdf';

  /* ========================================================================
     Bespoke Inline SVG Architecture Visuals for the 4 Resume Projects
     ======================================================================== */
  const VISUALS = {
    codeReviewer: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="348" height="110" rx="10" fill="rgba(52,211,153,0.04)" stroke="rgba(52,211,153,0.22)"/>
        <text x="18" y="29" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">GITHUB WEBHOOK · LANGGRAPH · AWS LAMBDA (&lt;15M SLA)</text>
        <g font-family="JetBrains Mono, monospace" font-size="8">
          <rect x="18" y="45" width="66" height="38" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)"/>
          <text x="27" y="61" fill="#f4f6fa">PR Event</text>
          <text x="27" y="73" fill="#7f8aa3">Webhook</text>

          <path d="M86 64 H102" stroke="#34d399" stroke-width="1.3"/>
          <rect x="104" y="38" width="114" height="52" rx="6" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.35)"/>
          <text x="114" y="53" fill="#38bdf8">Parallel Agents</text>
          <text x="114" y="66" fill="#b4bdd0">· Security · Perf</text>
          <text x="114" y="78" fill="#b4bdd0">· Downstream Deps</text>

          <path d="M220 64 H236" stroke="#38bdf8" stroke-width="1.3"/>
          <rect x="238" y="45" width="102" height="38" rx="6" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.45)"/>
          <text x="247" y="61" fill="#34d399">PR Comment +</text>
          <text x="247" y="73" fill="#f4f6fa">Auto-Fix PR</text>
        </g>
        <text x="18" y="106" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">Python · LangGraph · AWS Lambda · S3 · IAM · Secrets Manager</text>
      </svg>
    `,
    meetingNotetaker: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="348" height="110" rx="10" fill="rgba(56,189,248,0.04)" stroke="rgba(56,189,248,0.22)"/>
        <text x="18" y="29" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">LIVEKIT WEBRTC · SPEECHMATICS · FASTAPI WEBSOCKETS</text>
        <g font-family="JetBrains Mono, monospace" font-size="8">
          <rect x="18" y="45" width="76" height="38" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)"/>
          <text x="26" y="61" fill="#f4f6fa">Live Audio</text>
          <text x="26" y="73" fill="#7f8aa3">WebRTC</text>

          <path d="M96 64 H110" stroke="#38bdf8" stroke-width="1.3"/>
          <rect x="112" y="41" width="110" height="46" rx="6" fill="rgba(52,211,153,0.08)" stroke="rgba(52,211,153,0.35)"/>
          <text x="121" y="56" fill="#34d399">Speechmatics</text>
          <text x="121" y="68" fill="#b4bdd0">+ OpenAI Names</text>
          <text x="121" y="79" fill="#7f8aa3">Diarization</text>

          <path d="M224 64 H238" stroke="#34d399" stroke-width="1.3"/>
          <rect x="240" y="45" width="100" height="38" rx="6" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.45)"/>
          <text x="249" y="61" fill="#38bdf8">React Live UI</text>
          <text x="249" y="73" fill="#f4f6fa">WS Stream</text>
        </g>
        <text x="18" y="106" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">Real-time labeled speaker transcripts streamed as participants speak</text>
      </svg>
    `,
    voiceAgent: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="348" height="110" rx="10" fill="rgba(251,191,36,0.04)" stroke="rgba(251,191,36,0.22)"/>
        <text x="18" y="29" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">VAPI AI · DEEPGRAM STT · LANGGRAPH + VECTOR RAG</text>
        <!-- Waveform -->
        <rect x="18" y="43" width="84" height="42" rx="6" fill="rgba(251,191,36,0.08)" stroke="rgba(251,191,36,0.35)"/>
        <g stroke="#fbbf24" stroke-width="2" stroke-linecap="round">
          <line x1="30" y1="68" x2="30" y2="60"/>
          <line x1="38" y1="74" x2="38" y2="54"/>
          <line x1="46" y1="78" x2="46" y2="50"/>
          <line x1="54" y1="72" x2="54" y2="56"/>
          <line x1="62" y1="77" x2="62" y2="51"/>
          <line x1="70" y1="71" x2="70" y2="57"/>
          <line x1="78" y1="75" x2="78" y2="53"/>
          <line x1="86" y1="68" x2="86" y2="60"/>
        </g>
        <path d="M104 64 H118" stroke="#fbbf24" stroke-width="1.3"/>
        <g font-family="JetBrains Mono, monospace" font-size="8">
          <rect x="120" y="43" width="104" height="42" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)"/>
          <text x="129" y="59" fill="#f4f6fa">LangGraph</text>
          <text x="129" y="72" fill="#7f8aa3">GPT-4.1 Tools</text>

          <path d="M226 64 H240" stroke="#34d399" stroke-width="1.3"/>
          <rect x="242" y="43" width="98" height="42" rx="6" fill="rgba(52,211,153,0.1)" stroke="rgba(52,211,153,0.4)"/>
          <text x="251" y="59" fill="#34d399">Vector DB</text>
          <text x="251" y="72" fill="#b4bdd0">Menu &amp; Orders</text>
        </g>
        <text x="18" y="106" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">Automated phone receptionist · dynamic dish suggestions &amp; JSON orders</text>
      </svg>
    `,
    wealthWise: `
      <svg viewBox="0 0 360 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="348" height="110" rx="10" fill="rgba(52,211,153,0.04)" stroke="rgba(52,211,153,0.22)"/>
        <text x="18" y="29" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">ANDROID · JAVA · HSQLDB · 90% TEST COVERAGE</text>
        <g font-family="JetBrains Mono, monospace" font-size="8">
          <rect x="18" y="44" width="84" height="40" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)"/>
          <text x="27" y="60" fill="#f4f6fa">Android UI</text>
          <text x="27" y="73" fill="#7f8aa3">Dashboards</text>

          <path d="M104 64 H118" stroke="#38bdf8" stroke-width="1.3"/>
          <rect x="120" y="44" width="102" height="40" rx="6" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.35)"/>
          <text x="129" y="60" fill="#38bdf8">Logic Tier</text>
          <text x="129" y="73" fill="#b4bdd0">Budgets/Goals</text>

          <path d="M224 64 H238" stroke="#34d399" stroke-width="1.3"/>
          <rect x="240" y="44" width="100" height="40" rx="6" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.45)"/>
          <text x="249" y="60" fill="#34d399">HSQLDB</text>
          <text x="249" y="73" fill="#f4f6fa">90% Tested</text>
        </g>
        <text x="18" y="106" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">Unit, integration &amp; acceptance suites · 140% Agile peer-review score</text>
      </svg>
    `
  };

  /* ========================================================================
     The 4 Core Resume Projects
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'pr-code-reviewer',
      visual: VISUALS.codeReviewer,
      title: 'Multi-Agent Code Reviewer for GitHub Pull Requests',
      category: 'ai',
      categoryLabel: 'AI Agents · AWS Serverless',
      date: 'Apr 2026 – Aug 2026',
      metric: 'Parallel LangGraph · <15m Lambda SLA',
      shortDesc: 'Webhook-triggered multi-agent GitHub PR reviewer on AWS Lambda that scans dependent repositories for cross-service breaking changes, comments on the original PR, and opens a follow-up PR with a proposed fix.',
      architecture: 'GitHub webhooks trigger an event-driven Python AWS Lambda pipeline secured with IAM and Secrets Manager. Concurrent LangGraph agents run security, performance, and cross-repository dependency checks in parallel to finish well within AWS Lambda’s 15-minute execution limit.',
      highlights: [
        'Developed LangGraph agents that inspect dependent repositories for breaking changes whenever a pull request is opened.',
        'Posts structured findings directly on the original pull request and opens a second pull request with a proposed fix in the affected repository.',
        'Parallelized security, performance, and dependency checks to complete full cross-repo reviews within AWS Lambda’s 15-minute limit.'
      ],
      stack: ['Python', 'LangGraph', 'AWS Lambda', 'IAM', 'Secrets Manager', 'GitHub Actions', 'GitHub Webhooks'],
      repoUrl: 'https://github.com/prititaliya/Code-Reviewer',
      repoLabel: 'prititaliya/Code-Reviewer'
    },
    {
      id: 'ai-meetings-notetaker',
      visual: VISUALS.meetingNotetaker,
      title: 'AI Meeting Note Taker',
      category: 'realtime',
      categoryLabel: 'Realtime Audio · Full-Stack',
      date: 'Nov 2025 – Dec 2025',
      metric: 'WebRTC + Live Diarization WS',
      shortDesc: 'Live meeting transcription platform combining LiveKit WebRTC rooms, Speechmatics speaker diarization, OpenAI speaker-name extraction, and FastAPI WebSocket streaming to a React interface.',
      architecture: 'LiveKit WebRTC ingests live meeting audio into a Python backend where Speechmatics separates individual speakers and OpenAI extracts participant names from conversational context, fanning labeled transcript turns over FastAPI WebSockets to a React client in real time.',
      highlights: [
        'Implemented a live transcription pipeline using LiveKit, WebRTC, and Speechmatics to distinguish speakers and OpenAI to extract their names.',
        'Streamed labeled speaker transcripts to a React interface over FastAPI WebSockets as participants spoke.'
      ],
      stack: ['Python', 'WebRTC', 'LiveKit', 'FastAPI', 'WebSockets', 'React', 'Speechmatics', 'OpenAI'],
      repoUrl: 'https://github.com/prititaliya/LiveTalk-Backend',
      repoLabel: 'prititaliya/LiveTalk-Backend',
      extraRepoUrl: 'https://github.com/prititaliya/LiveTalk-Fronend',
      extraRepoLabel: 'Frontend Repo'
    },
    {
      id: 'restaurant-voice-agent',
      visual: VISUALS.voiceAgent,
      title: 'Restaurant Voice Agent',
      category: 'ai',
      categoryLabel: 'Voice AI · LangGraph RAG',
      date: 'Aug 2025',
      metric: 'Real-time STT + Vector Menu RAG',
      shortDesc: 'Automated phone receptionist using Vapi AI, Deepgram speech-to-text, LangGraph, and GPT-4.1 backed by FastAPI and a vector database for mid-call menu recommendations and order handling.',
      architecture: 'Vapi AI manages live telephony and Deepgram transcribes speech in real time while a FastAPI backend orchestrates LangGraph workflows and vector database retrieval to suggest dishes, answer menu questions, and confirm structured orders.',
      highlights: [
        'Developed an AI phone agent using Vapi AI, Deepgram transcription, GPT-4.1, and LangGraph to coordinate menu recommendations and orders.',
        'Connected FastAPI to a vector database so the agent retrieves relevant menu items and suggests dishes dynamically during live calls.'
      ],
      stack: ['Python', 'FastAPI', 'LangGraph', 'GPT-4.1', 'Vapi AI', 'Deepgram', 'Vector DB', 'RAG'],
      repoUrl: 'https://github.com/prititaliya/livekit-voice-agent',
      repoLabel: 'prititaliya/livekit-voice-agent'
    },
    {
      id: 'wealth-wise',
      visual: VISUALS.wealthWise,
      title: 'Wealth Wise — Android Finance App',
      category: 'mobile',
      categoryLabel: 'Android · Testing · Agile',
      date: 'Jan 2025 – Apr 2025',
      metric: '90% test coverage · 140% peer score',
      shortDesc: 'Team-built Android personal finance and expense tracker featuring layered application logic, embedded HSQLDB persistence, budget projections, and 90% automated test coverage.',
      architecture: 'Three-tier Java Android application separating UI activities from core budget/goal validation logic and an embedded HSQLDB database, verified by comprehensive unit, integration, and acceptance test suites.',
      highlights: [
        'Implemented the application logic connecting the Android UI to HSQLDB for saving, validating, and retrieving financial records and budget projections.',
        'Wrote unit, integration, and acceptance tests reaching 90% code coverage and earned a 140% Agile peer-review score.'
      ],
      stack: ['Java', 'Android', 'HSQLDB', 'Unit / Integration / Acceptance Testing', 'Git', 'Agile'],
      repoUrl: 'https://github.com/prititaliya/WealthWise',
      repoLabel: 'prititaliya/WealthWise'
    }
  ];

  /* ========================================================================
     Technical Stack Groups (Aligned with Resume & Production Experience)
     ======================================================================== */
  const STACK_GROUPS = [
    {
      num: '01',
      title: 'AI Agents & LLMs',
      skills: [
        'Strands Agents SDK', 'Amazon Bedrock AgentCore', 'LangGraph', 'LangChain',
        'OpenAI / GPT-4.1', 'RAG & Semantic Search', 'Vector Databases',
        'Vapi AI', 'Deepgram', 'Speechmatics', 'Context Engineering'
      ]
    },
    {
      num: '02',
      title: 'Cloud & Distributed Systems',
      skills: [
        'AWS Lambda', 'Amazon S3', 'API Gateway', 'IAM & Secrets Manager',
        'OpenTelemetry', 'GCP BigQuery', 'Docker', 'GitHub Actions',
        'GitHub Webhooks', 'ROS Bags', 'Foxglove'
      ]
    },
    {
      num: '03',
      title: 'Backend, Full-Stack & Mobile',
      skills: [
        'Python', 'TypeScript', 'JavaScript', 'C# / .NET', 'Java', 'SQL',
        'FastAPI', 'Node.js', 'Vue.js', 'React', 'WebSockets', 'WebRTC',
        'LiveKit', 'Android', 'REST APIs'
      ]
    },
    {
      num: '04',
      title: 'Data Engineering & Testing',
      skills: [
        'PostgreSQL', 'MySQL', 'HSQLDB', 'Pandas', 'NumPy',
        'Looker Studio', 'ETL Pipelines', 'Zapier',
        'Unit / Integration / Acceptance Testing', 'Git', 'Agile'
      ]
    }
  ];

  /* ========================================================================
     State
     ======================================================================== */
  const state = {
    expFilter: 'all',
    projectFilter: 'all',
    projectQuery: '',
    stackQuery: '',
    selectedSkill: null,
    cmdIndex: 0,
    resumeLoaded: false
  };

  /* ========================================================================
     Helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
  }

  function copyEmail() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL)
        .then(() => showToast('Copied ' + EMAIL))
        .catch(() => fallbackCopy(EMAIL));
    } else {
      fallbackCopy(EMAIL);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Copied ' + text);
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  /* ========================================================================
     Theme Handling
     ======================================================================== */
  function syncThemeIcons() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const sun = document.getElementById('theme-icon-sun');
    const moon = document.getElementById('theme-icon-moon');
    if (sun && moon) {
      sun.style.display = theme === 'dark' ? 'block' : 'none';
      moon.style.display = theme === 'light' ? 'block' : 'none';
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('prit-theme', next); } catch (e) {}
    syncThemeIcons();
    showToast('Switched to ' + next + ' mode');
  }

  /* ========================================================================
     Experience Filtering
     ======================================================================== */
  function applyExpFilter(filter) {
    state.expFilter = filter;
    document.querySelectorAll('[data-exp-filter]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-exp-filter') === filter);
    });
    document.querySelectorAll('#experience-timeline .exp-item').forEach((item) => {
      const tags = (item.getAttribute('data-exp-tags') || '').split(' ');
      const show = filter === 'all' || tags.includes(filter);
      item.style.display = show ? '' : 'none';
    });
  }

  /* ========================================================================
     Projects Rendering (2x2 Featured Grid) & Deep-Dive Modal
     ======================================================================== */
  function matchesProject(p) {
    const catOk = state.projectFilter === 'all' || p.category === state.projectFilter;
    if (!catOk) return false;
    const q = state.projectQuery.trim().toLowerCase();
    if (!q) return true;
    const haystack = [
      p.title,
      p.categoryLabel,
      p.shortDesc,
      p.architecture,
      p.metric,
      ...p.stack,
      ...p.highlights
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  }

  function projectCardMarkup(p) {
    const chips = p.stack.slice(0, 4)
      .map((s) => `<span class="mini-tag">${escapeHtml(s)}</span>`)
      .join('');

    return `
      <button type="button" class="project-card is-featured" data-open-project="${p.id}">
        <div class="project-visual">
          ${p.visual}
        </div>
        <div class="project-body">
          <div class="project-meta-line">
            <span>${escapeHtml(p.categoryLabel)}</span>
            <span>${escapeHtml(p.date)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="project-metric-pill">${escapeHtml(p.metric)}</div>
          <div class="project-footer">
            <div class="project-stack-mini">${chips}</div>
            <span class="project-open-hint">Details →</span>
          </div>
        </div>
      </button>
    `;
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const emptyEl = document.getElementById('projects-empty');
    const filtered = PROJECTS.filter(matchesProject);

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyEl.style.display = 'block';
      return;
    }

    emptyEl.style.display = 'none';
    grid.innerHTML = filtered.map(projectCardMarkup).join('');
  }

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p) return;

    document.getElementById('project-modal-kicker').textContent = `${p.categoryLabel} · ${p.date}`;
    document.getElementById('project-modal-title').textContent = p.title;

    const repoLinks = p.repoUrl
      ? `
        <a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
          <span>GitHub: ${escapeHtml(p.repoLabel)} ↗</span>
        </a>
        ${p.extraRepoUrl ? `<a href="${p.extraRepoUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"><span>${escapeHtml(p.extraRepoLabel)} ↗</span></a>` : ''}
      `
      : '';

    document.getElementById('project-modal-body').innerHTML = `
      ${p.visual ? `<div style="margin-bottom: 18px; border-radius: 12px; overflow: hidden; background: #0c1018; border: 1px solid var(--border); padding: 14px; display:flex; justify-content:center;">${p.visual}</div>` : ''}
      <div class="project-metric-pill" style="margin-top:0; margin-bottom: 14px;">${escapeHtml(p.metric)}</div>
      <p style="margin: 0 0 16px; color: var(--ink-secondary); font-size: 0.95rem;">${escapeHtml(p.shortDesc)}</p>

      <div style="padding: 14px 16px; border-radius: 10px; background: var(--bg-elevated); border: 1px solid var(--border); margin-bottom: 18px;">
        <div style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent-2); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px;">System Architecture</div>
        <p style="margin: 0; font-size: 0.88rem; color: var(--ink-secondary); line-height: 1.6;">${escapeHtml(p.architecture)}</p>
      </div>

      <div style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--ink-muted); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px;">Key Engineering Outcomes</div>
      <ul class="exp-bullets" style="margin-top: 0; margin-bottom: 20px;">
        ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>

      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom: 20px;">
        ${p.stack.map((s) => `<span class="mini-tag">${escapeHtml(s)}</span>`).join('')}
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; padding-top: 16px; border-top: 1px solid var(--border);">
        ${repoLinks}
      </div>
    `;

    openModal('project-modal');
  }

  /* ========================================================================
     Technical Stack Matrix
     ======================================================================== */
  function renderStack() {
    const grid = document.getElementById('stack-grid');
    const empty = document.getElementById('stack-empty');
    const q = state.stackQuery.trim().toLowerCase();

    const cards = STACK_GROUPS.map((group) => {
      const matched = q
        ? group.skills.filter((s) => s.toLowerCase().includes(q) || group.title.toLowerCase().includes(q))
        : group.skills;

      if (matched.length === 0) return '';

      return `
        <div class="stack-card">
          <div class="stack-card-head">
            <h3 class="stack-title">${escapeHtml(group.title)}</h3>
            <span class="stack-num">${group.num}</span>
          </div>
          <div class="skill-pills">
            ${matched.map((skill) => `
              <button type="button" class="skill-pill ${state.selectedSkill === skill ? 'is-selected' : ''}" data-skill-filter="${escapeHtml(skill)}">
                ${escapeHtml(skill)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }).filter(Boolean);

    grid.innerHTML = cards.join('');
    empty.style.display = cards.length === 0 ? 'block' : 'none';
  }

  /* ========================================================================
     Modal Management (Project, Resume, Letter, Command Palette)
     ======================================================================== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    if (!document.querySelector('.backdrop.is-open')) {
      document.body.style.overflow = '';
    }
  }

  function closeAllModals() {
    document.querySelectorAll('.backdrop.is-open').forEach((el) => el.classList.remove('is-open'));
    document.body.style.overflow = '';
  }

  function openResumeModal() {
    if (!state.resumeLoaded) {
      const frame = document.getElementById('resume-pdf-frame');
      if (frame) frame.src = RESUME_URL + '#view=FitH';
      state.resumeLoaded = true;
    }
    openModal('resume-modal');
  }

  /* ========================================================================
     Command Palette (⌘K / Ctrl+K)
     ======================================================================== */
  function getCommands() {
    const base = [
      { label: 'Jump to Experience', group: 'Section', run: () => scrollToSection('#experience') },
      { label: 'Jump to Projects', group: 'Section', run: () => scrollToSection('#projects') },
      { label: 'Jump to Technical Stack', group: 'Section', run: () => scrollToSection('#stack') },
      { label: 'Jump to Education & Credentials', group: 'Section', run: () => scrollToSection('#background') },
      { label: 'Jump to Contact', group: 'Section', run: () => scrollToSection('#contact') },
      { label: 'Preview Resume PDF', group: 'Action', run: openResumeModal },
      { label: 'View Naos Internship Letter (naos.xyz)', group: 'Action', run: () => openModal('letter-modal') },
      { label: 'Copy Email (' + EMAIL + ')', group: 'Action', run: copyEmail },
      { label: 'Toggle Dark / Light Theme', group: 'Action', run: toggleTheme },
      { label: 'Open GitHub Profile', group: 'Link', run: () => window.open('https://github.com/prititaliya', '_blank', 'noopener') },
      { label: 'Open LinkedIn Profile', group: 'Link', run: () => window.open('https://www.linkedin.com/in/prititaliya', '_blank', 'noopener') }
    ];
    const projCmds = PROJECTS.map((p) => ({
      label: 'Project: ' + p.title,
      group: 'Project',
      run: () => openProjectModal(p.id)
    }));
    return [...base, ...projCmds];
  }

  function scrollToSection(hash) {
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }

  let filteredCmds = [];
  function renderCommands(query) {
    const list = document.getElementById('cmd-list');
    const q = (query || '').trim().toLowerCase();
    filteredCmds = getCommands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
    state.cmdIndex = Math.min(state.cmdIndex, Math.max(0, filteredCmds.length - 1));

    if (filteredCmds.length === 0) {
      list.innerHTML = '<div style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.86rem;">No matching commands.</div>';
      return;
    }

    list.innerHTML = filteredCmds.map((c, idx) => `
      <button type="button" class="cmd-item ${idx === state.cmdIndex ? 'is-selected' : ''}" data-cmd-idx="${idx}">
        <span>${escapeHtml(c.label)}</span>
        <span class="cmd-group">${escapeHtml(c.group)}</span>
      </button>
    `).join('');
  }

  function openCmdPalette() {
    const input = document.getElementById('cmd-input');
    input.value = '';
    state.cmdIndex = 0;
    renderCommands('');
    openModal('cmd-modal');
    setTimeout(() => input.focus(), 40);
  }

  /* ========================================================================
     Scroll Spy & Reveal Observer
     ======================================================================== */
  function initObservers() {
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }, { passive: true });

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach((el) => revealObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const sections = ['experience', 'projects', 'stack', 'background', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const navObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('[data-nav]').forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('data-nav') === id);
            });
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach((sec) => navObs.observe(sec));
    }
  }

  /* ========================================================================
     Event Binding & Init
     ======================================================================== */
  function init() {
    syncThemeIcons();
    renderProjects();
    renderStack();
    initObservers();

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.getAttribute('data-close-modal'));
        return;
      }

      if (e.target.classList && e.target.classList.contains('backdrop')) {
        closeModal(e.target.id);
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (actionEl) {
        const act = actionEl.getAttribute('data-action');
        if (act === 'open-resume') openResumeModal();
        if (act === 'open-naos-letter') openModal('letter-modal');
        if (act === 'copy-email') copyEmail();
        return;
      }

      const expBtn = e.target.closest('[data-exp-filter]');
      if (expBtn) {
        applyExpFilter(expBtn.getAttribute('data-exp-filter'));
        return;
      }

      const projFilter = e.target.closest('[data-project-filter]');
      if (projFilter) {
        state.projectFilter = projFilter.getAttribute('data-project-filter');
        document.querySelectorAll('[data-project-filter]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-project-filter') === state.projectFilter);
        });
        renderProjects();
        return;
      }

      const openProj = e.target.closest('[data-open-project]');
      if (openProj) {
        openProjectModal(openProj.getAttribute('data-open-project'));
        return;
      }

      const skillBtn = e.target.closest('[data-skill-filter]');
      if (skillBtn) {
        const skill = skillBtn.getAttribute('data-skill-filter');
        const keyword = skill.split(/[\/(·]/)[0].trim();
        state.selectedSkill = skill;
        state.projectFilter = 'all';
        state.projectQuery = keyword;
        document.getElementById('project-search').value = keyword;
        document.querySelectorAll('[data-project-filter]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-project-filter') === 'all');
        });
        renderStack();
        renderProjects();
        scrollToSection('#projects');
        showToast('Filtered projects for "' + keyword + '"');
        return;
      }

      const cmdItem = e.target.closest('[data-cmd-idx]');
      if (cmdItem) {
        const idx = Number(cmdItem.getAttribute('data-cmd-idx'));
        const cmd = filteredCmds[idx];
        closeModal('cmd-modal');
        if (cmd) cmd.run();
      }
    });

    document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);
    document.getElementById('open-cmd-btn').addEventListener('click', openCmdPalette);

    document.getElementById('project-search').addEventListener('input', (e) => {
      state.projectQuery = e.target.value;
      renderProjects();
    });

    document.getElementById('reset-project-filters').addEventListener('click', () => {
      state.projectFilter = 'all';
      state.projectQuery = '';
      state.selectedSkill = null;
      document.getElementById('project-search').value = '';
      document.querySelectorAll('[data-project-filter]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-project-filter') === 'all');
      });
      renderStack();
      renderProjects();
    });

    document.getElementById('stack-search').addEventListener('input', (e) => {
      state.stackQuery = e.target.value;
      renderStack();
    });

    const cmdInput = document.getElementById('cmd-input');
    cmdInput.addEventListener('input', (e) => {
      state.cmdIndex = 0;
      renderCommands(e.target.value);
    });

    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.cmdIndex = Math.min(filteredCmds.length - 1, state.cmdIndex + 1);
        renderCommands(cmdInput.value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.cmdIndex = Math.max(0, state.cmdIndex - 1);
        renderCommands(cmdInput.value);
      } else if (e.key === 'Enter' && filteredCmds[state.cmdIndex]) {
        e.preventDefault();
        const cmd = filteredCmds[state.cmdIndex];
        closeModal('cmd-modal');
        if (cmd) cmd.run();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const isOpen = document.getElementById('cmd-modal').classList.contains('is-open');
        if (isOpen) closeModal('cmd-modal');
        else openCmdPalette();
      } else if (e.key === 'Escape') {
        closeAllModals();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
