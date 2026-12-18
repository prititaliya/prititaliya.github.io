(function () {
  'use strict';

  const EMAIL = 'italiypb@myumanitoba.ca';
  const RESUME_URL = './assets/Prit_Italiya_Resume.pdf';

  /* ========================================================================
     Bespoke Inline SVG Architecture Visuals for Flagship Projects
     ======================================================================== */
  const VISUALS = {
    macbookGguf: `
      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="308" height="110" rx="10" fill="rgba(52,211,153,0.04)" stroke="rgba(52,211,153,0.22)"/>
        <text x="18" y="29" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">LLM_ARCH_LLAMA · 0 GRADIENT STEPS · GGUF v3</text>
        <g font-family="JetBrains Mono, monospace" font-size="8">
          <rect x="18" y="42" width="58" height="36" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)"/>
          <text x="27" y="58" fill="#f4f6fa">L0 RoPE</text>
          <text x="27" y="69" fill="#7f8aa3">Recency</text>

          <path d="M78 60 H92" stroke="#34d399" stroke-width="1.3"/>
          <rect x="94" y="42" width="62" height="36" rx="6" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.35)"/>
          <text x="103" y="58" fill="#38bdf8">L1 13-Head</text>
          <text x="103" y="69" fill="#7f8aa3">Factored</text>

          <path d="M158 60 H172" stroke="#38bdf8" stroke-width="1.3"/>
          <rect x="174" y="42" width="60" height="36" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)"/>
          <text x="182" y="58" fill="#f4f6fa">L2 SwiGLU</text>
          <text x="182" y="69" fill="#7f8aa3">80 Rules</text>

          <path d="M236 60 H250" stroke="#34d399" stroke-width="1.3"/>
          <rect x="252" y="42" width="50" height="36" rx="6" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.45)"/>
          <text x="260" y="58" fill="#34d399">L3 JSON</text>
          <text x="260" y="69" fill="#b4bdd0">Ollama</text>
        </g>
        <text x="18" y="103" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">68.8M params (281K nonzero) · 69.9 MB Q8_0 · 378 macOS actions</text>
      </svg>
    `,
    orderblock: `
      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="308" height="110" rx="10" fill="rgba(56,189,248,0.04)" stroke="rgba(56,189,248,0.22)"/>
        <text x="18" y="28" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">NYSE · NASDAQ · TSX · 5M ORDER BLOCK TERMINAL</text>
        <!-- Order block liquidity zone -->
        <rect x="20" y="68" width="280" height="16" rx="3" fill="rgba(52,211,153,0.14)" stroke="rgba(52,211,153,0.35)" stroke-dasharray="3 2"/>
        <text x="234" y="79" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="7.5">OB ENTRY Z</text>
        <!-- Candlesticks -->
        <g stroke-width="1.5">
          <line x1="36" y1="54" x2="36" y2="88" stroke="#f87171"/><rect x="32" y="60" width="8" height="18" rx="1.5" fill="#f87171"/>
          <line x1="58" y1="62" x2="58" y2="95" stroke="#f87171"/><rect x="54" y="68" width="8" height="16" rx="1.5" fill="#f87171"/>
          <line x1="80" y1="64" x2="80" y2="92" stroke="#34d399"/><rect x="76" y="70" width="8" height="14" rx="1.5" fill="#34d399"/>
          <line x1="102" y1="52" x2="102" y2="80" stroke="#34d399"/><rect x="98" y="56" width="8" height="18" rx="1.5" fill="#34d399"/>
          <line x1="124" y1="45" x2="124" y2="74" stroke="#34d399"/><rect x="120" y="48" width="8" height="16" rx="1.5" fill="#34d399"/>
          <line x1="146" y1="50" x2="146" y2="76" stroke="#f87171"/><rect x="142" y="54" width="8" height="15" rx="1.5" fill="#f87171"/>
          <line x1="168" y1="46" x2="168" y2="78" stroke="#34d399"/><rect x="164" y="52" width="8" height="20" rx="1.5" fill="#34d399"/>
          <line x1="190" y1="36" x2="190" y2="62" stroke="#34d399"/><rect x="186" y="40" width="8" height="16" rx="1.5" fill="#34d399"/>
          <line x1="212" y1="34" x2="212" y2="56" stroke="#34d399"/><rect x="208" y="38" width="8" height="12" rx="1.5" fill="#34d399"/>
        </g>
        <!-- VWAP curve -->
        <path d="M24 84 C 70 80, 120 64, 170 58 S 250 42, 294 38" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="18" y="106" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">~187 tickers · LangGraph Co-Pilot · Replay Studio · iOS Capacitor</text>
      </svg>
    `,
    chromeAgent: `
      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="10" width="308" height="110" rx="10" fill="rgba(251,191,36,0.04)" stroke="rgba(251,191,36,0.22)"/>
        <text x="18" y="28" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">CHROME MV3 SIDE PANEL · LIVE VOICE + VISION AGENT</text>
        <!-- Browser frame -->
        <rect x="18" y="38" width="164" height="54" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)"/>
        <circle cx="28" cy="46" r="2.2" fill="#f87171"/><circle cx="36" cy="46" r="2.2" fill="#fbbf24"/><circle cx="44" cy="46" r="2.2" fill="#34d399"/>
        <rect x="26" y="55" width="90" height="8" rx="3" fill="rgba(255,255,255,0.08)"/>
        <rect x="26" y="68" width="144" height="16" rx="4" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)"/>
        <text x="33" y="79" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="7.5">DOM + Vision Pixel-Diff Watch</text>
        <!-- Voice waveform side panel -->
        <rect x="190" y="38" width="112" height="54" rx="6" fill="rgba(52,211,153,0.07)" stroke="rgba(52,211,153,0.35)"/>
        <text x="200" y="50" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="7.5">LIVE VAD · BARGE-IN</text>
        <g stroke="#34d399" stroke-width="2.2" stroke-linecap="round">
          <line x1="206" y1="74" x2="206" y2="66"/>
          <line x1="215" y1="80" x2="215" y2="60"/>
          <line x1="224" y1="84" x2="224" y2="56"/>
          <line x1="233" y1="78" x2="233" y2="62"/>
          <line x1="242" y1="85" x2="242" y2="55"/>
          <line x1="251" y1="77" x2="251" y2="63"/>
          <line x1="260" y1="82" x2="260" y2="58"/>
          <line x1="269" y1="75" x2="269" y2="65"/>
          <line x1="278" y1="79" x2="278" y2="61"/>
          <line x1="287" y1="73" x2="287" y2="67"/>
        </g>
        <text x="18" y="108" fill="#7f8aa3" font-family="JetBrains Mono, monospace" font-size="8">WXT · React 19 · Mirage WASM · Vitest + Playwright E2E</text>
      </svg>
    `
  };

  /* ========================================================================
     Projects Dataset (Verified from GitHub, Resume, LinkedIn & Local Repos)
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'macbook-agent-gguf',
      featured: true,
      visual: VISUALS.macbookGguf,
      title: 'MacBook-Agent-GGUF — Zero-Training Compiled Transformer',
      category: 'ai',
      categoryLabel: 'AI Systems · ML Compilers',
      date: 'Nov 2026',
      metric: '68.9M params · 0 gradient steps · 62/62 tests',
      shortDesc: 'Analytically synthesized a standard 4-layer Llama GGUF v3 transformer (69.9 MB Q8_0) with zero gradient descent or training data—running natively inside Ollama & llama.cpp to execute 378 structured macOS actions.',
      architecture: 'Constructs every matrix over orthogonal residual-stream subspaces (n_embd=1408, 4 layers, 22 heads): Layer 0 uses an exact interleaved RoPE recency identity to tag system/screen/user/assistant spans; Layer 1 deploys 13 factored semantic heads plus a prompt-length-invariant assistant step counter; Layers 2–3 evaluate 80 compiled SwiGLU conditional rules and emit structured JSON actions.',
      highlights: [
        'Zero backpropagation, zero pretrained weights, and zero external tokenizers—100% standard LLM_ARCH_LLAMA GGUF v3 verified live in Ollama, llama.cpp, MLX, and PyTorch.',
        'Supports dynamic extraction of integers (0–100), 36 macOS apps, 12 Finder folders, 18 URLs, and 4 screen-state attributes for conditional execution (e.g., skipping Wi-Fi toggle when already enabled).',
        'Verified end-to-end with a 62-case automated verification suite across both PyTorch and live Ollama inference.'
      ],
      stack: ['Python', 'PyTorch', 'MLX', 'GGUF v3', 'Ollama', 'llama.cpp', 'RoPE', 'SwiGLU'],
      repoStatus: 'Local R&D / Case Study'
    },
    {
      id: 'orderblock-na',
      featured: true,
      visual: VISUALS.orderblock,
      title: 'OrderBlock NA — US & Canadian Intraday Liquidity Terminal',
      category: 'fullstack',
      categoryLabel: 'Full-Stack · FinTech · AI',
      date: 'Dec 2026',
      metric: '~187 US + TSX tickers · Live WS + iOS',
      shortDesc: 'Institutional-style intraday Order Block scanner, market breadth scatter strip, sector trajectory tracker, LangGraph co-pilot, and SQLite trading journal spanning NYSE, NASDAQ, and TSX markets.',
      architecture: 'Unified Dockerized FastAPI + WebSocket backend paired with a React 19 / TypeScript / Tailwind v4 frontend and Capacitor iOS wrapper. Pluggable market data layer supports Yahoo Finance, Alpaca, Twelve Data, and IBKR with an interactive 5m bar-by-bar Session Replay engine and private OTP authentication.',
      highlights: [
        'Tracks ~122 S&P 100 / Nasdaq-100 leaders and 65 S&P/TSX 60 Canadian stocks with independent exchange calendars, Top 20 Bullish/Bearish conviction boards, and embedded horizontal volume profiles.',
        'Custom interactive 5-minute candlestick chart plotting active & broken Order Blocks, VWAP, entry/invalidation/target liquidity levels, and 4-point alignment checks.',
        'Built-in SQLite trading journal with monthly P&L heatmap, equity curve, live desktop/audio alerts, and Caddy HTTPS Docker Compose + Capacitor iOS packaging.'
      ],
      stack: ['React 19', 'TypeScript', 'Tailwind v4', 'FastAPI', 'LangGraph', 'WebSockets', 'SQLite', 'Docker', 'Capacitor iOS'],
      repoStatus: 'Private Repo / Case Study'
    },
    {
      id: 'chrome-agent',
      featured: true,
      visual: VISUALS.chromeAgent,
      title: 'Chrome-Agent (UnComet) — Live Voice & Vision Browser Agent',
      category: 'ai',
      categoryLabel: 'Browser AI · Voice & Vision',
      date: 'Oct – Nov 2026',
      metric: 'Hands-free VAD + Barge-in · WASM Vision',
      shortDesc: 'Chrome MV3 side-panel AI browser assistant that reads, searches, and drives tabs with your own model provider—featuring hands-free Live Voice mode, barge-in steering, and a real-time Vision advisor.',
      architecture: 'Built on WXT, React 19, and TypeScript with local microphone voice-activity detection (VAD), OpenAI-compatible TTS streaming, and DOM accessibility grounding. Includes a live screen-watch module using local pixel-diff frame filtering to trigger OpenRouter vision or offline Apache-2.0 Mirage WebAssembly inference.',
      highlights: [
        'Live Voice Mode keeps the mic open with local turn-taking, barge-in interruption, spoken permission approvals, and adjustable 0.5×–2× playback speed while steering active browser tasks.',
        'Pixel-diff screen watcher isolates target regions so vision calls fire only after state transitions settle—backed by an offline Mirage WASM fallback and deterministic TypeScript strategy engine.',
        'Hardened with Vitest unit/counting suites and Playwright end-to-end fixture tests.'
      ],
      stack: ['TypeScript', 'React 19', 'Chrome MV3', 'WXT', 'WebAssembly', 'Voice / VAD', 'Playwright', 'Vitest'],
      repoUrl: 'https://github.com/prititaliya/Chrome-Agent',
      repoLabel: 'prititaliya/Chrome-Agent'
    },
    {
      id: 'pr-code-reviewer',
      featured: false,
      title: 'Multi-Agent Serverless PR Code Reviewer',
      category: 'ai',
      categoryLabel: 'AI Agents · AWS Serverless',
      date: 'Apr – Aug 2026',
      metric: 'Parallel LangGraph · <15m Lambda SLA',
      shortDesc: 'GitHub webhook-driven multi-agent reviewer on AWS Lambda that scans downstream dependent repositories for cross-service breaking changes, posts structured PR comments, and opens automated fix PRs.',
      architecture: 'Event-driven AWS Lambda + S3 + IAM + Secrets Manager architecture orchestrating concurrent LangGraph agents across security, performance, and cross-repo dependency checks within Lambda’s 15-minute runtime budget.',
      highlights: [
        'Triggered automatically via GitHub webhooks whenever a pull request is opened, inspecting downstream dependent repositories for breaking API or schema changes.',
        'Posts actionable review comments on the originating PR and opens a follow-up PR with a proposed fix in affected repositories.',
        'Parallelized LangGraph agent branches in Python so security, performance, and dependency evaluations finish reliably inside AWS Lambda limits.'
      ],
      stack: ['Python', 'LangGraph', 'AWS Lambda', 'S3', 'IAM', 'Secrets Manager', 'GitHub Actions', 'Webhooks'],
      repoUrl: 'https://github.com/prititaliya/Code-Reviewer',
      repoLabel: 'prititaliya/Code-Reviewer'
    },
    {
      id: 'ai-meetings-notetaker',
      featured: false,
      title: 'AI Meetings Note Taker (LiveTalk)',
      category: 'fullstack',
      categoryLabel: 'Realtime Audio · Full-Stack',
      date: 'Nov – Dec 2025',
      metric: 'WebRTC + Live Diarization WS',
      shortDesc: 'Real-time meeting transcription system combining LiveKit WebRTC audio, Speechmatics speaker diarization, OpenAI speaker-name extraction, and live FastAPI WebSocket streaming to React.',
      architecture: 'LiveKit WebRTC rooms ingest participant audio into a Python FastAPI agent that runs Speechmatics diarization, resolves speaker identities with OpenAI, and fans low-latency labeled transcripts over WebSockets to a TypeScript React UI.',
      highlights: [
        'Built an end-to-end real-time audio ingestion pipeline using LiveKit and WebRTC paired with Speechmatics for automatic speaker diarization.',
        'Engineered a Python backend that infers speaker names from conversational context via OpenAI and streams live labeled turns to a React interface over FastAPI WebSockets.'
      ],
      stack: ['Python', 'LiveKit', 'WebRTC', 'Speechmatics', 'FastAPI', 'WebSockets', 'OpenAI', 'React', 'TypeScript'],
      repoUrl: 'https://github.com/prititaliya/LiveTalk-Backend',
      repoLabel: 'prititaliya/LiveTalk-Backend',
      extraRepoUrl: 'https://github.com/prititaliya/LiveTalk-Fronend',
      extraRepoLabel: 'Frontend Repo'
    },
    {
      id: 'restaurant-voice-agent',
      featured: false,
      title: 'Restaurant Voice AI Receptionist',
      category: 'ai',
      categoryLabel: 'Voice AI · LangGraph RAG',
      date: 'Aug 2025',
      metric: 'Real-time STT + Vector Menu RAG',
      shortDesc: 'Autonomous phone receptionist orchestrating Vapi AI, LangGraph state machines, GPT-4.1, and Deepgram STT with a FastAPI + vector database backend for menu lookups and reservations.',
      architecture: 'Vapi AI handles low-latency telephony while FastAPI webhooks invoke LangGraph state graphs backed by semantic menu retrieval and structured JSON tool responses with graceful error/fallback handling.',
      highlights: [
        'Replaced manual phone handling with conversational ordering, personalized dish recommendations, and reservation flows using Vapi AI, GPT-4.1, and Deepgram.',
        'Integrated vector database RAG over live menu items with deterministic JSON API responses and fallback clarification loops.'
      ],
      stack: ['Vapi AI', 'FastAPI', 'LangGraph', 'GPT-4.1', 'Deepgram', 'Python', 'Vector DB', 'RAG'],
      repoUrl: 'https://github.com/prititaliya/livekit-voice-agent',
      repoLabel: 'prititaliya/livekit-voice-agent'
    },
    {
      id: 'quizzer-pdf-rag',
      featured: false,
      title: 'Quizzer — Interactive PDF Q&A & Study Agent',
      category: 'ai',
      categoryLabel: 'RAG · Document Intelligence',
      date: 'Aug 2025',
      metric: 'ChromaDB RAG · Adaptive Quizzes',
      shortDesc: 'LangGraph RAG study assistant that chunks and indexes PDFs into ChromaDB to generate grounded MCQ/open-ended quizzes and power an interactive conversational tutor.',
      architecture: 'PDF extraction and chunking pipeline feeds embeddings into ChromaDB; LangGraph coordinates quiz generation, answer grading, feedback loops, and document-grounded chat.',
      highlights: [
        'Ingests arbitrary PDF study material into ChromaDB and generates grounded multiple-choice and open-ended assessments.',
        'Includes a conversational study chatbot mode with LangGraph feedback and regeneration loops.'
      ],
      stack: ['Python', 'LangGraph', 'LangChain', 'ChromaDB', 'Semantic Search', 'RAG', 'NLP'],
      repoUrl: 'https://github.com/prititaliya/Quizzer',
      repoLabel: 'prititaliya/Quizzer'
    },
    {
      id: 'wealth-wise',
      featured: false,
      title: 'WealthWise — Android Finance & Budget App',
      category: 'mobile',
      categoryLabel: 'Android · Testing · Agile',
      date: 'Jan – Apr 2025',
      metric: '90% test coverage · 140% peer score',
      shortDesc: 'Team-built Android personal finance app with clean layered architecture, embedded HSQLDB persistence, budget goal projections, and 90% automated test coverage.',
      architecture: 'Three-tier Java Android architecture decoupling UI activities from business logic and HSQLDB persistence, validated with unit, integration, and acceptance test suites.',
      highlights: [
        'Implemented core domain logic for budget validation, category-based expense tracking, and goal-based financial projections backed by HSQLDB.',
        'Led automated testing efforts to reach 90%+ coverage across unit, integration, and acceptance tests, earning a 140% Agile peer-review score.'
      ],
      stack: ['Java', 'Android', 'HSQLDB', 'Unit / Integration Testing', 'Git', 'Agile'],
      repoUrl: 'https://github.com/prititaliya/WealthWise',
      repoLabel: 'prititaliya/WealthWise'
    },
    {
      id: 'db-performance-analysis',
      featured: false,
      title: 'PostgreSQL Indexing & Query Benchmark',
      category: 'data',
      categoryLabel: 'Database Systems · SQL',
      date: 'Nov 2026',
      metric: '51K records · 28% lookup speedup',
      shortDesc: 'Empirical PostgreSQL EXPLAIN ANALYZE benchmark across 51,000 course registration rows quantifying B-tree read gains against write-path index maintenance overhead.',
      architecture: 'Controlled before/after SQL workload benchmark across five production-style query patterns capturing query plans, buffer reads, and execution latencies.',
      highlights: [
        'Benchmarked five SQL read and write operations before and after targeted B-tree indexing on 51,000 course registration records.',
        'Measured a 28% runtime reduction on grade lookups while diagnosing fee-update latency increases caused by index maintenance overhead.'
      ],
      stack: ['PostgreSQL', 'SQL', 'EXPLAIN ANALYZE', 'B-Tree Indexing', 'Query Tuning'],
      repoUrl: 'https://github.com/prititaliya/Database',
      repoLabel: 'prititaliya/Database'
    },
    {
      id: 'mexico-census-ml',
      featured: false,
      title: 'Mexico Economic Census & Applied ML Suite',
      category: 'data',
      categoryLabel: 'Data Science · ML Pipelines',
      date: '2024 – 2025',
      metric: '99.56% Spam NB · 20% RecSys lift',
      shortDesc: 'Statistical analysis of 2019 Mexican economic census earnings across 4 regions & 7 tiers, alongside from-scratch ML pipelines (99.56% Multinomial NB spam classifier & cosine-similarity movie recommender).',
      architecture: 'Reproducible Jupyter + Python (Pandas, NumPy, Scikit-learn, Seaborn) analytical notebooks covering feature engineering, normalization, and evaluation visualizations.',
      highlights: [
        'Analyzed 2019 Mexican economic census earnings with Pandas, Matplotlib, and Seaborn, showing administrative staff consistently out-earned operations staff across all four geographic regions.',
        'Shipped companion ML repositories including a 99.56%-accurate Multinomial Naive Bayes spam detector and a 1,800+ movie cosine-similarity recommender (35% faster query latency).'
      ],
      stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Jupyter'],
      repoUrl: 'https://github.com/prititaliya/average-daily-salaries-in-Mexico-salario-promedio-diario-',
      repoLabel: 'Mexico Census Analysis',
      extraRepoUrl: 'https://github.com/prititaliya/Spam-Email-Detection-System',
      extraRepoLabel: 'Spam Classifier Repo'
    }
  ];

  /* ========================================================================
     Technical Stack Groups
     ======================================================================== */
  const STACK_GROUPS = [
    {
      num: '01',
      title: 'AI Agents & LLM Systems',
      skills: [
        'Strands Agents SDK', 'Amazon Bedrock AgentCore', 'LangGraph', 'LangChain',
        'RAG & Semantic Search', 'MCP', 'OpenAI / GPT-4.1', 'Ollama / GGUF / llama.cpp',
        'Vapi AI', 'LiveKit', 'Deepgram', 'Speechmatics', 'ChromaDB', 'Pinecone', 'Context Engineering'
      ]
    },
    {
      num: '02',
      title: 'Cloud & Distributed Infrastructure',
      skills: [
        'AWS Lambda', 'Amazon S3', 'API Gateway', 'Amazon ECS', 'CloudFormation',
        'IAM & Secrets Manager', 'OpenTelemetry', 'GCP BigQuery', 'Docker',
        'GitHub Actions', 'Caddy', 'MQTT', 'ROS Bags', 'Foxglove'
      ]
    },
    {
      num: '03',
      title: 'Backend, Full-Stack & Mobile',
      skills: [
        'Python', 'TypeScript', 'JavaScript', 'C# / .NET', 'Java', 'SQL',
        'FastAPI', 'Node.js', 'React 19', 'Vue.js', 'WebSockets', 'WebRTC',
        'Chrome MV3 / WXT', 'Android', 'Capacitor iOS', 'REST APIs'
      ]
    },
    {
      num: '04',
      title: 'Data Engineering, ML & Testing',
      skills: [
        'PostgreSQL', 'MySQL', 'SQLite', 'HSQLDB', 'Apache Airflow', 'PySpark',
        'PyTorch', 'MLX', 'Scikit-learn', 'Pandas', 'NumPy', 'Looker Studio',
        'Power BI', 'Playwright E2E', 'Vitest', 'Pytest'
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
     Projects Rendering & Deep-Dive Modal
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

  function projectCardMarkup(p, isFeatured) {
    const chips = p.stack.slice(0, isFeatured ? 4 : 4)
      .map((s) => `<span class="mini-tag">${escapeHtml(s)}</span>`)
      .join('');

    return `
      <button type="button" class="project-card ${isFeatured ? 'is-featured' : ''}" data-open-project="${p.id}">
        ${isFeatured ? `
          <div class="project-visual">
            <span class="project-flagship-tag">Flagship</span>
            ${p.visual}
          </div>
        ` : ''}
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
    const featuredGrid = document.getElementById('featured-projects-grid');
    const moreGrid = document.getElementById('more-projects-grid');
    const emptyEl = document.getElementById('projects-empty');

    const filtered = PROJECTS.filter(matchesProject);
    const showFlagshipRow = state.projectFilter === 'all' && !state.projectQuery.trim();

    if (filtered.length === 0) {
      featuredGrid.innerHTML = '';
      featuredGrid.style.display = 'none';
      moreGrid.innerHTML = '';
      emptyEl.style.display = 'block';
      return;
    }

    emptyEl.style.display = 'none';

    if (showFlagshipRow) {
      const featured = filtered.filter((p) => p.featured);
      const rest = filtered.filter((p) => !p.featured);
      featuredGrid.style.display = '';
      featuredGrid.innerHTML = featured.map((p) => projectCardMarkup(p, true)).join('');
      moreGrid.innerHTML = rest.map((p) => projectCardMarkup(p, false)).join('');
    } else {
      featuredGrid.innerHTML = '';
      featuredGrid.style.display = 'none';
      moreGrid.innerHTML = filtered.map((p) => projectCardMarkup(p, p.featured)).join('');
    }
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
      : `<span class="mini-tag" style="padding: 7px 12px;">${escapeHtml(p.repoStatus || 'Case Study')}</span>`;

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
     Modal Management (Project, Resume, Command Palette)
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

    // Reveal animations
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

    // Active nav highlight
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
        // Extract primary keyword for cross-filtering projects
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
        cmd.run();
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
