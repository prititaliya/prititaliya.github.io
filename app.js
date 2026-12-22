(function () {
  'use strict';

  const EMAIL = 'italiypb@myumanitoba.ca';
  const RESUME_URL = './assets/Prit_Italiya_Resume.pdf';

  /* ========================================================================
     4 Selected Systems with Interactive Execution Graphs & Trace Steps
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'pr-code-reviewer',
      num: '01',
      tag: 'MULTI-AGENT DAG',
      title: 'Multi-Agent Code Reviewer for GitHub Pull Requests',
      shortTitle: 'Multi-Agent Code Reviewer',
      domain: 'LangGraph · AWS Lambda · Webhooks',
      date: 'Apr to Aug 2026',
      summary: 'A GitHub PR reviewer running on AWS Lambda that fans out parallel LangGraph agents to audit diffs, inspect dependent repositories for breaking callers, comment on the PR, and draft a fix PR automatically.',
      steps: [
        {
          label: 'Webhook',
          spec: 'GitHub to Lambda',
          trace: '01 · webhook.pr_opened -> aws_lambda(iam=scoped, secrets=loaded)',
          status: 'TRIGGERED',
          detail: 'Opening a pull request hits a GitHub webhook that invokes a Python AWS Lambda handler scoped with IAM and Secrets Manager.'
        },
        {
          label: 'Parallel Graph',
          spec: 'LangGraph Fan-Out',
          trace: '02 · langgraph.fan_out -> [security_agent, perf_agent, dep_agent]',
          status: '3x CONCURRENT',
          detail: 'Security, performance, and dependency checks run in parallel branches through LangGraph so the full audit finishes well inside Lambda’s 15-minute ceiling.'
        },
        {
          label: 'Cross-Repo Diff',
          spec: 'Downstream Callers',
          trace: '03 · cross_repo.inspect -> matched breaking caller in downstream repo',
          status: 'CONTRACT CHECK',
          detail: 'The agents read dependent repositories against the incoming diff to catch broken callers or API contract changes before merge.'
        },
        {
          label: 'Review & Fix PR',
          spec: 'Comment + Patch PR',
          trace: '04 · github.publish -> posted inline review + opened fix PR',
          status: 'SHIPPED',
          detail: 'Posts structured findings directly on the original pull request and opens a follow-up PR with a proposed fix in the affected repository.'
        }
      ],
      outcomes: [
        'Catches breaking cross-repo changes automatically and drafts a fix PR in the dependent repository.',
        'Runs security, performance, and dependency checks concurrently to fit inside AWS Lambda’s 15-minute ceiling.'
      ],
      stack: 'Python · LangGraph · AWS Lambda · IAM · Secrets Manager · GitHub Actions · Webhooks',
      repoUrl: 'https://github.com/prititaliya/Code-Reviewer',
      repoLabel: 'Code-Reviewer',
      renderGraph: function (activeIdx) {
        const s = (idx) => (idx === activeIdx ? 'is-active' : idx < activeIdx ? 'is-done' : '');
        const e = (idx) => (idx === activeIdx ? 'is-lit' : '');
        return `
          <svg class="agent-svg" viewBox="0 0 640 206" role="img" aria-label="LangGraph parallel multi-agent pull request workflow">
            <rect class="dag-group-box ${activeIdx === 1 ? 'is-active' : ''}" x="174" y="14" width="166" height="178" rx="2"></rect>
            <text class="dag-group-label" x="184" y="29">LANGGRAPH PARALLEL FAN-OUT</text>

            <path class="dag-edge ${e(1)}" d="M 138 104 L 160 104 L 160 58 L 188 58"></path>
            <path class="dag-edge ${e(1)}" d="M 138 104 L 188 104"></path>
            <path class="dag-edge ${e(1)}" d="M 138 104 L 160 104 L 160 150 L 188 150"></path>

            <path class="dag-edge ${e(2)}" d="M 326 58 L 352 58 L 352 104 L 372 104"></path>
            <path class="dag-edge ${e(2)}" d="M 326 104 L 372 104"></path>
            <path class="dag-edge ${e(2)}" d="M 326 150 L 352 150 L 352 104 L 372 104"></path>

            <path class="dag-edge ${e(3)}" d="M 488 104 L 516 104"></path>

            <g class="dag-node ${s(0)}" data-select-step="0" tabindex="0" role="button" aria-label="Stage 1: Webhook to Lambda">
              <rect class="dag-node-box" x="18" y="70" width="120" height="68" rx="2"></rect>
              <circle class="dag-dot" cx="30" cy="84" r="3"></circle>
              <text class="dag-node-kicker" x="39" y="87">01 INGRESS</text>
              <text class="dag-node-title" x="30" y="108">PR Webhook</text>
              <text class="dag-node-sub" x="30" y="124">AWS Lambda + IAM</text>
            </g>

            <g class="dag-node ${s(1)}" data-select-step="1" tabindex="0" role="button" aria-label="Stage 2: Parallel Security Agent">
              <rect class="dag-node-box" x="188" y="38" width="138" height="40" rx="2"></rect>
              <circle class="dag-dot" cx="200" cy="52" r="2.8"></circle>
              <text class="dag-node-title" x="210" y="56">Security Agent</text>
              <text class="dag-node-sub" x="200" y="70">Secrets &amp; auth audit</text>
            </g>

            <g class="dag-node ${s(1)}" data-select-step="1" tabindex="0" role="button" aria-label="Stage 2: Parallel Performance Agent">
              <rect class="dag-node-box" x="188" y="84" width="138" height="40" rx="2"></rect>
              <circle class="dag-dot" cx="200" cy="98" r="2.8"></circle>
              <text class="dag-node-title" x="210" y="102">Perf Agent</text>
              <text class="dag-node-sub" x="200" y="116">Hot paths &amp; queries</text>
            </g>

            <g class="dag-node ${s(1)}" data-select-step="1" tabindex="0" role="button" aria-label="Stage 2: Parallel Dependency Agent">
              <rect class="dag-node-box" x="188" y="130" width="138" height="40" rx="2"></rect>
              <circle class="dag-dot" cx="200" cy="144" r="2.8"></circle>
              <text class="dag-node-title" x="210" y="148">Dep Agent</text>
              <text class="dag-node-sub" x="200" y="162">Breaking interfaces</text>
            </g>

            <g class="dag-node ${s(2)}" data-select-step="2" tabindex="0" role="button" aria-label="Stage 3: Downstream Cross-Repo Check">
              <rect class="dag-node-box" x="372" y="70" width="116" height="68" rx="2"></rect>
              <circle class="dag-dot" cx="384" cy="84" r="3"></circle>
              <text class="dag-node-kicker" x="393" y="87">03 VERIFY</text>
              <text class="dag-node-title" x="384" y="108">Cross-Repo</text>
              <text class="dag-node-sub" x="384" y="124">Caller diff check</text>
            </g>

            <g class="dag-node ${s(3)}" data-select-step="3" tabindex="0" role="button" aria-label="Stage 4: Review Comment and Fix PR">
              <rect class="dag-node-box" x="516" y="70" width="108" height="68" rx="2"></rect>
              <circle class="dag-dot" cx="528" cy="84" r="3"></circle>
              <text class="dag-node-kicker" x="537" y="87">04 ACTION</text>
              <text class="dag-node-title" x="528" y="108">Fix PR</text>
              <text class="dag-node-sub" x="528" y="124">Comment + Patch</text>
            </g>
          </svg>
        `;
      }
    },
    {
      id: 'ai-meeting-notetaker',
      num: '02',
      tag: 'REAL-TIME AUDIO',
      title: 'AI Meeting Note Taker',
      shortTitle: 'AI Meeting Note Taker',
      domain: 'LiveKit · WebRTC · FastAPI · React',
      date: 'Nov to Dec 2025',
      summary: 'A live meeting transcription pipeline that separates speakers on the fly, pulls participant names out of the conversation with an LLM, and streams labeled lines to React over WebSockets.',
      steps: [
        {
          label: 'Audio Feed',
          spec: 'LiveKit WebRTC',
          trace: '01 · livekit.room_join -> webrtc_audio_track -> python_worker',
          status: 'STREAMING',
          detail: 'Live call audio enters through a LiveKit WebRTC room and feeds directly into a Python backend worker with low latency.'
        },
        {
          label: 'Diarization',
          spec: 'Speechmatics',
          trace: '02 · speechmatics.diarize -> speaker_S1, speaker_S2 turns detected',
          status: 'LIVE STT',
          detail: 'Speechmatics transcribes audio in real time and separates individual speakers as people take turns talking.'
        },
        {
          label: 'Speaker Names',
          spec: 'LLM Extraction',
          trace: '03 · llm.resolve_speaker -> mapped speaker_S1 -> participant name',
          status: 'RESOLVED',
          detail: 'An LLM scans conversational cues and introductions so generic speaker IDs turn into actual participant names mid-call.'
        },
        {
          label: 'Live UI',
          spec: 'FastAPI WebSockets',
          trace: '04 · fastapi.ws_push -> react_transcript_panel updated live',
          status: 'SYNCED',
          detail: 'Labeled transcript lines stream over FastAPI WebSockets straight into a React frontend with zero manual refresh.'
        }
      ],
      outcomes: [
        'Separates speakers live with Speechmatics and extracts participant names automatically during the call.',
        'Streams labeled transcript updates to a React interface over FastAPI WebSockets with no manual refresh.'
      ],
      stack: 'Python · WebRTC · LiveKit · FastAPI · WebSockets · React · Speechmatics · LLMs',
      repoUrl: 'https://github.com/prititaliya/LiveTalk-Backend',
      repoLabel: 'LiveTalk-Backend',
      extraRepoUrl: 'https://github.com/prititaliya/LiveTalk-Fronend',
      extraRepoLabel: 'Frontend',
      renderGraph: function (activeIdx) {
        const s = (idx) => (idx === activeIdx ? 'is-active' : idx < activeIdx ? 'is-done' : '');
        const e = (idx) => (idx === activeIdx ? 'is-lit' : '');
        return `
          <svg class="agent-svg" viewBox="0 0 640 190" role="img" aria-label="Real-time WebRTC transcription and speaker resolution pipeline">
            <path class="dag-edge ${e(1)}" d="M 152 95 L 182 95"></path>
            <path class="dag-edge ${e(2)}" d="M 310 95 L 340 95"></path>
            <path class="dag-edge ${e(3)}" d="M 468 95 L 498 95"></path>

            <text class="dag-group-label" x="20" y="34">LOW-LATENCY STREAMING PIPELINE</text>

            <g class="dag-node ${s(0)}" data-select-step="0" tabindex="0" role="button" aria-label="Stage 1: LiveKit WebRTC Audio Feed">
              <rect class="dag-node-box" x="20" y="55" width="132" height="80" rx="2"></rect>
              <circle class="dag-dot" cx="32" cy="70" r="3"></circle>
              <text class="dag-node-kicker" x="41" y="73">01 INGEST</text>
              <text class="dag-node-title" x="32" y="96">LiveKit Room</text>
              <text class="dag-node-sub" x="32" y="114">WebRTC audio stream</text>
              <text class="dag-node-sub" x="32" y="126">Python worker</text>
            </g>

            <g class="dag-node ${s(1)}" data-select-step="1" tabindex="0" role="button" aria-label="Stage 2: Speechmatics Diarization">
              <rect class="dag-node-box" x="182" y="55" width="128" height="80" rx="2"></rect>
              <circle class="dag-dot" cx="194" cy="70" r="3"></circle>
              <text class="dag-node-kicker" x="203" y="73">02 DIARIZE</text>
              <text class="dag-node-title" x="194" y="96">Speechmatics</text>
              <text class="dag-node-sub" x="194" y="114">Live transcription</text>
              <text class="dag-node-sub" x="194" y="126">Speaker turn IDs</text>
            </g>

            <g class="dag-node ${s(2)}" data-select-step="2" tabindex="0" role="button" aria-label="Stage 3: LLM Speaker Name Extraction">
              <rect class="dag-node-box" x="340" y="55" width="128" height="80" rx="2"></rect>
              <circle class="dag-dot" cx="352" cy="70" r="3"></circle>
              <text class="dag-node-kicker" x="361" y="73">03 EXTRACT</text>
              <text class="dag-node-title" x="352" y="96">LLM Resolver</text>
              <text class="dag-node-sub" x="352" y="114">Cues &amp; intros</text>
              <text class="dag-node-sub" x="352" y="126">ID -&gt; Real name</text>
            </g>

            <g class="dag-node ${s(3)}" data-select-step="3" tabindex="0" role="button" aria-label="Stage 4: FastAPI WebSockets to React UI">
              <rect class="dag-node-box" x="498" y="55" width="124" height="80" rx="2"></rect>
              <circle class="dag-dot" cx="510" cy="70" r="3"></circle>
              <text class="dag-node-kicker" x="519" y="73">04 STREAM</text>
              <text class="dag-node-title" x="510" y="96">React UI</text>
              <text class="dag-node-sub" x="510" y="114">FastAPI WS push</text>
              <text class="dag-node-sub" x="510" y="126">Labeled transcript</text>
            </g>
          </svg>
        `;
      }
    },
    {
      id: 'restaurant-voice-agent',
      num: '03',
      tag: 'VOICE + RAG',
      title: 'Restaurant Voice Agent',
      shortTitle: 'Restaurant Voice Agent',
      domain: 'Vapi AI · Deepgram · LangGraph · RAG',
      date: 'Aug 2025',
      summary: 'A phone receptionist for restaurants that handles live calls, queries real dishes and prices from a vector database mid-conversation, and tracks structured order state with LangGraph.',
      steps: [
        {
          label: 'Phone Call',
          spec: 'Vapi AI',
          trace: '01 · vapi.call_connected -> turn_taking=active, voice_channel=open',
          status: 'LIVE CALL',
          detail: 'Vapi AI manages live phone audio, turn-taking, and spoken responses, with fallback prompts whenever a caller needs clarification.'
        },
        {
          label: 'Transcription',
          spec: 'Deepgram STT',
          trace: '02 · deepgram.stt -> streamed caller utterance to FastAPI',
          status: 'TRANSCRIBED',
          detail: 'Deepgram transcribes caller speech in real time and forwards each turn to the FastAPI backend.'
        },
        {
          label: 'Menu RAG',
          spec: 'FastAPI + Vector DB',
          trace: '03 · vector_db.query -> retrieved real menu items, prices, allergens',
          status: 'GROUNDED',
          detail: 'FastAPI queries a vector database of menu items mid-call so recommendations match actual dishes, ingredients, and prices instead of hardcoded prompts.'
        },
        {
          label: 'Order State',
          spec: 'LangGraph JSON',
          trace: '04 · langgraph.commit -> validated order JSON + spoken confirmation',
          status: 'CAPTURED',
          detail: 'LangGraph maintains multi-turn order state, handles follow-up edits, and outputs clean structured JSON for order capture.'
        }
      ],
      outcomes: [
        'Pairs Vapi, Deepgram, and LangGraph so callers can ask about the menu and place orders by phone.',
        'Backs dish recommendations with vector database lookup through FastAPI instead of hardcoded prompts.'
      ],
      stack: 'Python · FastAPI · LangGraph · LLMs · Vapi · Deepgram · Vector DB · RAG',
      repoUrl: 'https://github.com/prititaliya/livekit-voice-agent',
      repoLabel: 'Voice Agent Repo',
      renderGraph: function (activeIdx) {
        const s = (idx) => (idx === activeIdx ? 'is-active' : idx < activeIdx ? 'is-done' : '');
        const e = (idx) => (idx === activeIdx ? 'is-lit' : '');
        return `
          <svg class="agent-svg" viewBox="0 0 640 206" role="img" aria-label="Voice AI agent with Deepgram, FastAPI vector RAG, and LangGraph order state">
            <path class="dag-edge ${e(1)}" d="M 156 66 L 198 66"></path>
            <path class="dag-edge ${e(2)}" d="M 332 66 L 386 66"></path>
            <path class="dag-edge ${e(3)}" d="M 501 102 L 501 128"></path>
            <path class="dag-edge ${e(3)}" d="M 198 155 L 89 155 L 89 102"></path>
            <text class="dag-group-label" x="24" y="172">SPOKEN REPLY LOOP</text>

            <g class="dag-node ${s(0)}" data-select-step="0" tabindex="0" role="button" aria-label="Stage 1: Vapi AI Phone Call">
              <rect class="dag-node-box" x="22" y="30" width="134" height="72" rx="2"></rect>
              <circle class="dag-dot" cx="34" cy="45" r="3"></circle>
              <text class="dag-node-kicker" x="43" y="48">01 VOICE</text>
              <text class="dag-node-title" x="34" y="69">Vapi AI Call</text>
              <text class="dag-node-sub" x="34" y="86">Audio &amp; turn-taking</text>
            </g>

            <g class="dag-node ${s(1)}" data-select-step="1" tabindex="0" role="button" aria-label="Stage 2: Deepgram Real-Time STT">
              <rect class="dag-node-box" x="198" y="30" width="134" height="72" rx="2"></rect>
              <circle class="dag-dot" cx="210" cy="45" r="3"></circle>
              <text class="dag-node-kicker" x="219" y="48">02 STT</text>
              <text class="dag-node-title" x="210" y="69">Deepgram</text>
              <text class="dag-node-sub" x="210" y="86">Live speech to text</text>
            </g>

            <g class="dag-node ${s(2)}" data-select-step="2" tabindex="0" role="button" aria-label="Stage 3: FastAPI and Vector Database Menu RAG">
              <rect class="dag-node-box" x="386" y="30" width="230" height="72" rx="2"></rect>
              <circle class="dag-dot" cx="398" cy="45" r="3"></circle>
              <text class="dag-node-kicker" x="407" y="48">03 RETRIEVAL (RAG)</text>
              <text class="dag-node-title" x="398" y="69">FastAPI + Vector DB</text>
              <text class="dag-node-sub" x="398" y="86">Live menu dishes, ingredients &amp; pricing</text>
            </g>

            <g class="dag-node ${s(3)}" data-select-step="3" tabindex="0" role="button" aria-label="Stage 4: LangGraph Conversation and Order State">
              <rect class="dag-node-box" x="198" y="128" width="418" height="54" rx="2"></rect>
              <circle class="dag-dot" cx="210" cy="145" r="3"></circle>
              <text class="dag-node-kicker" x="219" y="148">04 STATE MACHINE &amp; RESPONSE</text>
              <text class="dag-node-title" x="210" y="168">LangGraph Order State -&gt; Structured JSON + Spoken Reply</text>
            </g>
          </svg>
        `;
      }
    },
    {
      id: 'wealth-wise',
      num: '04',
      tag: 'ANDROID · 90% TESTS',
      title: 'Wealth Wise (Android Finance App)',
      shortTitle: 'Wealth Wise',
      domain: 'Android · Java · HSQLDB · 90% Coverage',
      date: 'Jan to Apr 2025',
      summary: 'An Android expense and budgeting app built with a university Agile team. I owned the logic tier bridging the UI to HSQLDB and led the test suite up to 90% code coverage.',
      steps: [
        {
          label: 'Android UI',
          spec: 'Java / Android',
          trace: '01 · android.ui -> logged transaction & budget progress view',
          status: 'PRESENTATION',
          detail: 'Android screens for logging income and expenses, tracking spending categories, and monitoring live budget progress.'
        },
        {
          label: 'App Logic',
          spec: 'Budget & Goals',
          trace: '02 · logic.tier -> validated limits + projected monthly goals',
          status: 'VERIFIED',
          detail: 'Application layer validates budget thresholds, groups transactions by category, and calculates goal projections.'
        },
        {
          label: 'Storage',
          spec: 'Embedded HSQLDB',
          trace: '03 · hsqldb.persist -> committed financial records locally',
          status: 'STORED',
          detail: 'Persists and queries structured user financial records reliably inside an embedded HSQLDB database.'
        },
        {
          label: 'Test Suite',
          spec: '90% Coverage',
          trace: '04 · tests.run -> unit + integration + acceptance suites (90%)',
          status: '90% PASS',
          detail: 'Unit, integration, and acceptance tests verify core flows across Agile sprints and prevent regressions.'
        }
      ],
      outcomes: [
        'Reached 90% code coverage across unit, integration, and acceptance test suites.',
        'Earned a 140% peer-review score from teammates for technical work and documentation.'
      ],
      stack: 'Java · Android · HSQLDB · Unit / Integration / Acceptance Testing · Git · Agile',
      repoUrl: 'https://github.com/prititaliya/WealthWise',
      repoLabel: 'WealthWise',
      renderGraph: function (activeIdx) {
        const s = (idx) => (idx === activeIdx ? 'is-active' : idx < activeIdx ? 'is-done' : '');
        const e = (idx) => (idx === activeIdx ? 'is-lit' : '');
        return `
          <svg class="agent-svg" viewBox="0 0 640 202" role="img" aria-label="Wealth Wise layered Android architecture and 90 percent test coverage suite">
            <path class="dag-edge ${e(1)}" d="M 188 66 L 236 66"></path>
            <path class="dag-edge ${e(2)}" d="M 404 66 L 452 66"></path>
            <path class="dag-edge ${e(3)}" d="M 104 102 L 104 132"></path>
            <path class="dag-edge ${e(3)}" d="M 320 102 L 320 132"></path>
            <path class="dag-edge ${e(3)}" d="M 536 102 L 536 132"></path>

            <g class="dag-node ${s(0)}" data-select-step="0" tabindex="0" role="button" aria-label="Stage 1: Android UI">
              <rect class="dag-node-box" x="20" y="30" width="168" height="72" rx="2"></rect>
              <circle class="dag-dot" cx="32" cy="45" r="3"></circle>
              <text class="dag-node-kicker" x="41" y="48">01 PRESENTATION</text>
              <text class="dag-node-title" x="32" y="69">Android UI</text>
              <text class="dag-node-sub" x="32" y="86">Budgets &amp; transactions</text>
            </g>

            <g class="dag-node ${s(1)}" data-select-step="1" tabindex="0" role="button" aria-label="Stage 2: Application Logic Tier">
              <rect class="dag-node-box" x="236" y="30" width="168" height="72" rx="2"></rect>
              <circle class="dag-dot" cx="248" cy="45" r="3"></circle>
              <text class="dag-node-kicker" x="257" y="48">02 LOGIC TIER</text>
              <text class="dag-node-title" x="248" y="69">Budget &amp; Goals</text>
              <text class="dag-node-sub" x="248" y="86">Validation &amp; projections</text>
            </g>

            <g class="dag-node ${s(2)}" data-select-step="2" tabindex="0" role="button" aria-label="Stage 3: Embedded HSQLDB Storage">
              <rect class="dag-node-box" x="452" y="30" width="168" height="72" rx="2"></rect>
              <circle class="dag-dot" cx="464" cy="45" r="3"></circle>
              <text class="dag-node-kicker" x="473" y="48">03 PERSISTENCE</text>
              <text class="dag-node-title" x="464" y="69">Embedded HSQLDB</text>
              <text class="dag-node-sub" x="464" y="86">Relational local store</text>
            </g>

            <g class="dag-node ${s(3)}" data-select-step="3" tabindex="0" role="button" aria-label="Stage 4: Automated Test Suite">
              <rect class="dag-node-box" x="20" y="132" width="600" height="48" rx="2"></rect>
              <circle class="dag-dot" cx="34" cy="150" r="3"></circle>
              <text class="dag-node-kicker" x="44" y="153">04 VERIFICATION HARNESS</text>
              <text class="dag-node-title" x="34" y="170">Unit + Integration + Acceptance Tests · 90% Code Coverage</text>
            </g>
          </svg>
        `;
      }
    }
  ];

  const state = {
    activeProjectIdx: 0,
    activeStepIdx: 0,
    resumeLoaded: false,
    replayTimer: null,
    isReplaying: false,
    cmdSelectedIdx: 0,
    cmdMatches: []
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     Status Toast
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2200);
  }

  /* ========================================================================
     Live Winnipeg Local Clock
     ======================================================================== */
  function startClock() {
    const el = document.getElementById('wpg-clock');
    if (!el) return;

    function tick() {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat('en-CA', {
          timeZone: 'America/Winnipeg',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
          timeZoneName: 'short'
        });
        el.textContent = 'WPG ' + fmt.format(now);
      } catch (e) {
        el.textContent = 'WINNIPEG, MB';
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ========================================================================
     Left Vernier Spine Needle & Section Spy
     ======================================================================== */
  function initSpine() {
    const needle = document.getElementById('spine-needle');
    const sections = ['top', 'work', 'projects', 'stack', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateScroll() {
      if (needle) {
        const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
        needle.style.top = pct.toFixed(2) + '%';
      }

      const midpoint = window.scrollY + window.innerHeight * 0.34;
      let current = 'top';
      for (const sec of sections) {
        if (sec.offsetTop <= midpoint) current = sec.id;
      }

      document.querySelectorAll('[data-spine]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-spine') === current);
      });
      document.querySelectorAll('[data-nav]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-nav') === current);
      });
    }

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    updateScroll();
  }

  /* ========================================================================
     Paper / Darkroom Plate Toggle
     ======================================================================== */
  function syncPlateLabels() {
    const plate = document.documentElement.getAttribute('data-plate') || 'paper';
    const nextLabel = plate === 'paper' ? 'Darkroom' : 'Paper';
    document.querySelectorAll('[data-plate-label]').forEach((el) => {
      el.textContent = nextLabel;
    });
  }

  function togglePlate() {
    const current = document.documentElement.getAttribute('data-plate') || 'paper';
    const next = current === 'paper' ? 'darkroom' : 'paper';
    document.documentElement.setAttribute('data-plate', next);
    try { localStorage.setItem('prit-plate', next); } catch (e) {}
    syncPlateLabels();
  }

  /* ========================================================================
     PTx Trimble Term 2 Interactive OTel Span Waterfall
     ======================================================================== */
  function setTraceMode(mode) {
    const isAfter = mode === 'after';
    document.querySelectorAll('[data-trace-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-trace-mode') === mode);
    });

    const fig = document.getElementById('trace-cost-figure');
    const badge = document.getElementById('trace-status-badge');
    const sub = document.getElementById('trace-cost-sub');

    const ctxVal = document.getElementById('span-ctx-val');
    const ctxBar = document.getElementById('span-ctx-bar');
    const llmVal = document.getElementById('span-llm-val');
    const llmBar = document.getElementById('span-llm-bar');
    const repoVal = document.getElementById('span-repo-val');
    const repoBar = document.getElementById('span-repo-bar');
    const dbVal = document.getElementById('span-db-val');
    const dbBar = document.getElementById('span-db-bar');

    if (!fig) return;

    if (isAfter) {
      fig.textContent = '$0.50-$0.80';
      fig.classList.add('is-saved');
      if (badge) {
        badge.textContent = '~99% SAVED';
        badge.classList.add('is-saved');
      }
      sub.textContent = 'per diagnostic run (cached + summarized)';

      ctxVal.textContent = 'Summarized';
      ctxBar.style.left = '0%';
      ctxBar.style.width = '10%';
      ctxBar.className = 'otel-bar-fill is-accent';

      llmVal.textContent = 'Cache Hit';
      llmBar.style.left = '10%';
      llmBar.style.width = '16%';
      llmBar.className = 'otel-bar-fill is-accent';

      repoVal.textContent = 'Exact Build';
      repoBar.style.left = '26%';
      repoBar.style.width = '18%';

      dbVal.textContent = '0% Primary DB';
      dbBar.style.left = '44%';
      dbBar.style.width = '10%';
    } else {
      fig.textContent = '$50-$80';
      fig.classList.remove('is-saved');
      if (badge) {
        badge.textContent = 'UNBOUNDED';
        badge.classList.remove('is-saved');
      }
      sub.textContent = 'per diagnostic run (raw full history)';

      ctxVal.textContent = 'Full Unbounded';
      ctxBar.style.left = '0%';
      ctxBar.style.width = '94%';
      ctxBar.className = 'otel-bar-fill';

      llmVal.textContent = 'No Cache';
      llmBar.style.left = '10%';
      llmBar.style.width = '84%';
      llmBar.className = 'otel-bar-fill';

      repoVal.textContent = 'Exact Build';
      repoBar.style.left = '4%';
      repoBar.style.width = '18%';

      dbVal.textContent = 'Read Replica';
      dbBar.style.left = '80%';
      dbBar.style.width = '14%';
    }
  }

  /* ========================================================================
     Interactive 2-Pane Agent Graph Workbench
     ======================================================================== */
  function stopReplay() {
    if (state.replayTimer) {
      clearInterval(state.replayTimer);
      state.replayTimer = null;
    }
    state.isReplaying = false;
  }

  function startReplay() {
    stopReplay();
    const p = PROJECTS[state.activeProjectIdx];
    state.isReplaying = true;
    state.activeStepIdx = 0;
    renderSpecimen();

    state.replayTimer = setInterval(() => {
      if (state.activeStepIdx + 1 < p.steps.length) {
        state.activeStepIdx += 1;
        renderSpecimen();
      } else {
        stopReplay();
        renderSpecimen();
      }
    }, 1050);
  }

  function renderSpecimen() {
    const indexEl = document.getElementById('specimen-index');
    const sheetEl = document.getElementById('specimen-sheet');
    if (!indexEl || !sheetEl) return;

    indexEl.innerHTML = PROJECTS.map((p, idx) => {
      const active = idx === state.activeProjectIdx;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${active ? 'true' : 'false'}"
          class="specimen-row ${active ? 'is-active' : ''}"
          data-select-project="${idx}"
        >
          <span class="specimen-num">${p.num}</span>
          <span>
            <span class="specimen-tag">${esc(p.tag)}</span>
            <span class="specimen-name">${esc(p.shortTitle)}</span>
            <span class="specimen-sub">${esc(p.date)} · ${esc(p.domain)}</span>
          </span>
        </button>
      `;
    }).join('');

    const p = PROJECTS[state.activeProjectIdx];
    const step = p.steps[state.activeStepIdx] || p.steps[0];

    sheetEl.innerHTML = `
      <div>
        <div class="sheet-top-bar">
          <span>System ${p.num} / 04 · ${esc(p.date)}</span>
          <div class="sheet-links">
            <a href="${p.repoUrl}" target="_blank" rel="noopener">GitHub: ${esc(p.repoLabel)} ↗</a>
            ${p.extraRepoUrl ? `<a href="${p.extraRepoUrl}" target="_blank" rel="noopener">${esc(p.extraRepoLabel)} ↗</a>` : ''}
          </div>
        </div>

        <h3 class="sheet-title">${esc(p.title)}</h3>
        <p class="sheet-summary">${esc(p.summary)}</p>

        <div class="pipeline-box">
          <div class="pipeline-header">
            <span>Execution Graph (Click Any Node) <span class="graph-swipe-hint">· Swipe ↔</span></span>
            <div class="pipeline-controls">
              <span>Stage 0${state.activeStepIdx + 1} / 0${p.steps.length}</span>
              <button type="button" class="replay-btn ${state.isReplaying ? 'is-running' : ''}" data-replay-trace>
                <span>${state.isReplaying ? 'Running...' : 'Replay Trace ▸'}</span>
              </button>
            </div>
          </div>

          <div class="graph-canvas">
            ${p.renderGraph(state.activeStepIdx)}
          </div>

          <div class="trace-log-bar" aria-label="Execution trace event">
            <span class="trace-log-cmd">${esc(step.trace)}</span>
            <span class="trace-log-status">[${esc(step.status)}]</span>
          </div>

          <div class="pipeline-steps" role="group" aria-label="Execution stages">
            ${p.steps.map((s, sIdx) => `
              <button
                type="button"
                class="pipe-step-btn ${sIdx === state.activeStepIdx ? 'is-active' : ''}"
                data-select-step="${sIdx}"
              >
                <span class="pipe-step-idx">0${sIdx + 1}</span>
                <span class="pipe-step-label">${esc(s.label)}</span>
              </button>
            `).join('')}
          </div>

          <div class="pipeline-detail">
            <p class="pipeline-detail-text">${esc(step.detail)}</p>
            <span class="pipeline-detail-spec">${esc(step.spec)}</span>
          </div>
        </div>

        <ul class="sheet-outcomes">
          ${p.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}
        </ul>
      </div>

      <div class="sheet-colophon">
        <span>${esc(p.stack)}</span>
      </div>
    `;
  }

  /* ========================================================================
     Email Copy
     ======================================================================== */
  function copyEmail() {
    const done = () => showToast('Copied ' + EMAIL);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done).catch(() => {
        fallbackCopy(EMAIL);
        done();
      });
    } else {
      fallbackCopy(EMAIL);
      done();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ========================================================================
     Document Lightbox
     ======================================================================== */
  function openLightbox(id) {
    if (id === 'resume-lightbox' && !state.resumeLoaded) {
      const iframe = document.getElementById('resume-iframe');
      if (iframe) iframe.src = RESUME_URL + '#view=FitH';
      state.resumeLoaded = true;
    }
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    if (!document.querySelector('.lightbox.is-open') && !document.querySelector('.cmd-modal.is-open')) {
      document.body.style.overflow = '';
    }
  }

  /* ========================================================================
     Quick Command Palette (Cmd/Ctrl + K)
     ======================================================================== */
  function getCommands() {
    return [
      {
        label: 'Replay active agent execution graph',
        category: 'Trace',
        keywords: 'replay trace run graph dag agent',
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          setTimeout(startReplay, 260);
        }
      },
      {
        label: 'View Resume PDF',
        category: 'Document',
        keywords: 'resume pdf cv download',
        run: () => openLightbox('resume-lightbox')
      },
      {
        label: 'Open Naos CEO Reference Letter',
        category: 'Document',
        keywords: 'naos letter reference recommendation',
        run: () => openLightbox('letter-lightbox')
      },
      {
        label: 'Copy email (italiypb@myumanitoba.ca)',
        category: 'Contact',
        keywords: 'email copy mail contact',
        run: () => copyEmail()
      },
      {
        label: 'Switch Paper / Darkroom plate',
        category: 'Theme',
        keywords: 'theme dark light paper darkroom toggle',
        run: () => togglePlate()
      },
      {
        label: 'Inspect: Multi-Agent Code Reviewer (LangGraph)',
        category: 'System 01',
        keywords: 'code reviewer langgraph github lambda pr',
        run: () => selectProjectAndScroll(0)
      },
      {
        label: 'Inspect: AI Meeting Note Taker (LiveKit)',
        category: 'System 02',
        keywords: 'meeting note taker livekit webrtc speechmatics',
        run: () => selectProjectAndScroll(1)
      },
      {
        label: 'Inspect: Restaurant Voice Agent (Vapi + RAG)',
        category: 'System 03',
        keywords: 'restaurant voice agent vapi deepgram rag vector',
        run: () => selectProjectAndScroll(2)
      },
      {
        label: 'Inspect: Wealth Wise (Android · 90% Coverage)',
        category: 'System 04',
        keywords: 'wealth wise android java hsqldb testing',
        run: () => selectProjectAndScroll(3)
      },
      {
        label: 'Jump to Work Experience & OTel Trace',
        category: 'Section',
        keywords: 'work ptx trimble bedrock otel cost naos',
        run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Jump to Technical Stack & Education',
        category: 'Section',
        keywords: 'stack skills education certifications strands',
        run: () => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' })
      },
      {
        label: 'Open GitHub Profile',
        category: 'Link',
        keywords: 'github repos code',
        run: () => window.open('https://github.com/prititaliya', '_blank', 'noopener')
      },
      {
        label: 'Open LinkedIn Profile',
        category: 'Link',
        keywords: 'linkedin profile network',
        run: () => window.open('https://www.linkedin.com/in/prititaliya', '_blank', 'noopener')
      }
    ];
  }

  function selectProjectAndScroll(idx) {
    stopReplay();
    state.activeProjectIdx = idx;
    state.activeStepIdx = 0;
    renderSpecimen();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }

  function renderCmdList(query) {
    const listEl = document.getElementById('cmd-list');
    if (!listEl) return;
    const q = (query || '').trim().toLowerCase();
    const all = getCommands();
    state.cmdMatches = q
      ? all.filter((c) => (c.label + ' ' + c.category + ' ' + c.keywords).toLowerCase().includes(q))
      : all;

    if (state.cmdSelectedIdx >= state.cmdMatches.length) {
      state.cmdSelectedIdx = 0;
    }

    if (!state.cmdMatches.length) {
      listEl.innerHTML = '<div class="cmd-empty">No matching actions.</div>';
      return;
    }

    listEl.innerHTML = state.cmdMatches.map((c, i) => `
      <button type="button" class="cmd-item ${i === state.cmdSelectedIdx ? 'is-selected' : ''}" data-cmd-idx="${i}" role="option" aria-selected="${i === state.cmdSelectedIdx ? 'true' : 'false'}">
        <span>${esc(c.label)}</span>
        <span class="cmd-item-cat">${esc(c.category)}</span>
      </button>
    `).join('');
  }

  function openCmd() {
    const modal = document.getElementById('cmd-modal');
    const input = document.getElementById('cmd-input');
    if (!modal || !input) return;
    state.cmdSelectedIdx = 0;
    input.value = '';
    renderCmdList('');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 20);
  }

  function closeCmd() {
    const modal = document.getElementById('cmd-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    if (!document.querySelector('.lightbox.is-open')) {
      document.body.style.overflow = '';
    }
  }

  function runSelectedCmd(idx) {
    const cmd = state.cmdMatches[idx];
    if (!cmd) return;
    closeCmd();
    cmd.run();
  }

  /* ========================================================================
     Init & Events
     ======================================================================== */
  function init() {
    syncPlateLabels();
    startClock();
    initSpine();
    renderSpecimen();

    const yr = document.getElementById('foot-year');
    if (yr) yr.textContent = String(new Date().getFullYear());

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-copy-email]')) {
        copyEmail();
        return;
      }

      if (e.target.closest('[data-toggle-plate]')) {
        togglePlate();
        return;
      }

      const traceBtn = e.target.closest('[data-trace-mode]');
      if (traceBtn) {
        setTraceMode(traceBtn.getAttribute('data-trace-mode'));
        return;
      }

      const projBtn = e.target.closest('[data-select-project]');
      if (projBtn) {
        stopReplay();
        state.activeProjectIdx = Number(projBtn.getAttribute('data-select-project'));
        state.activeStepIdx = 0;
        renderSpecimen();
        return;
      }

      const stepEl = e.target.closest('[data-select-step]');
      if (stepEl) {
        stopReplay();
        state.activeStepIdx = Number(stepEl.getAttribute('data-select-step'));
        renderSpecimen();
        return;
      }

      if (e.target.closest('[data-replay-trace]')) {
        startReplay();
        return;
      }

      if (e.target.closest('[data-jump-trace]')) {
        setTimeout(startReplay, 420);
        return;
      }

      if (e.target.closest('[data-open-cmd]')) {
        openCmd();
        return;
      }

      if (e.target.closest('[data-close-cmd]')) {
        closeCmd();
        return;
      }

      const cmdItem = e.target.closest('[data-cmd-idx]');
      if (cmdItem) {
        runSelectedCmd(Number(cmdItem.getAttribute('data-cmd-idx')));
        return;
      }

      const openLb = e.target.closest('[data-open-lightbox]');
      if (openLb) {
        openLightbox(openLb.getAttribute('data-open-lightbox'));
        return;
      }

      const closeLb = e.target.closest('[data-close-lightbox]');
      if (closeLb) {
        closeLightbox(closeLb.getAttribute('data-close-lightbox'));
        return;
      }

      if (e.target.classList && e.target.classList.contains('lightbox')) {
        closeLightbox(e.target.id);
      }

      if (e.target.id === 'cmd-modal') {
        closeCmd();
      }
    });

    const cmdInput = document.getElementById('cmd-input');
    if (cmdInput) {
      cmdInput.addEventListener('input', (e) => {
        state.cmdSelectedIdx = 0;
        renderCmdList(e.target.value);
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const modal = document.getElementById('cmd-modal');
        if (modal && modal.classList.contains('is-open')) {
          closeCmd();
        } else {
          openCmd();
        }
        return;
      }

      const cmdModal = document.getElementById('cmd-modal');
      if (cmdModal && cmdModal.classList.contains('is-open')) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeCmd();
        } else if (e.key === 'ArrowDown' && state.cmdMatches.length) {
          e.preventDefault();
          state.cmdSelectedIdx = (state.cmdSelectedIdx + 1) % state.cmdMatches.length;
          renderCmdList(cmdInput ? cmdInput.value : '');
        } else if (e.key === 'ArrowUp' && state.cmdMatches.length) {
          e.preventDefault();
          state.cmdSelectedIdx = (state.cmdSelectedIdx - 1 + state.cmdMatches.length) % state.cmdMatches.length;
          renderCmdList(cmdInput ? cmdInput.value : '');
        } else if (e.key === 'Enter' && state.cmdMatches.length) {
          e.preventDefault();
          runSelectedCmd(state.cmdSelectedIdx);
        }
        return;
      }

      if (e.key === 'Escape') {
        document.querySelectorAll('.lightbox.is-open').forEach((el) => closeLightbox(el.id));
        return;
      }

      if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.closest && e.target.closest('.dag-node[data-select-step]')) {
        e.preventDefault();
        stopReplay();
        state.activeStepIdx = Number(e.target.closest('.dag-node').getAttribute('data-select-step'));
        renderSpecimen();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
