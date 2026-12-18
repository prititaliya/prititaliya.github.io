(function () {
  'use strict';

  const EMAIL = 'italiypb@myumanitoba.ca';
  const RESUME_URL = './assets/Prit_Italiya_Resume.pdf';

  /* ========================================================================
     4 Resume Projects with Interactive Execution Step-Through Data
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'pr-code-reviewer',
      num: '01',
      title: 'Multi-Agent Code Reviewer for GitHub Pull Requests',
      shortTitle: 'Multi-Agent Code Reviewer',
      domain: 'AWS Lambda · LangGraph · Webhooks',
      date: 'Apr — Aug 2026',
      summary: 'A webhook-driven GitHub code reviewer that inspects dependent downstream repositories for breaking changes, comments directly on the opening pull request, and submits a follow-up PR with a proposed fix.',
      steps: [
        {
          label: 'Webhook',
          spec: 'GitHub → Lambda',
          detail: 'A pull request event fires a GitHub webhook into an AWS Lambda handler authenticated via IAM and Secrets Manager.'
        },
        {
          label: 'Fan-Out',
          spec: 'Parallel LangGraph',
          detail: 'Concurrent LangGraph branches execute security, performance, and dependency checks simultaneously to finish within AWS Lambda’s 15-minute execution ceiling.'
        },
        {
          label: 'Impact Scan',
          spec: 'Cross-Repo Diff',
          detail: 'Agents inspect dependent repositories against the proposed diff to flag breaking API signatures or behavioral regressions before merge.'
        },
        {
          label: 'Dual Output',
          spec: 'Review + Fix PR',
          detail: 'Posts grounded findings directly on the originating PR and opens a second pull request with a proposed compatibility fix in the affected repository.'
        }
      ],
      outcomes: [
        'Automated cross-repository breaking-change detection and remediation across linked services.',
        'Parallelized security, performance, and dependency agents to stay comfortably under AWS Lambda’s 15-minute timeout.'
      ],
      stack: 'Python · LangGraph · AWS Lambda · IAM · Secrets Manager · GitHub Actions · Webhooks',
      repoUrl: 'https://github.com/prititaliya/Code-Reviewer',
      repoLabel: 'Code-Reviewer'
    },
    {
      id: 'ai-meeting-notetaker',
      num: '02',
      title: 'AI Meeting Note Taker',
      shortTitle: 'AI Meeting Note Taker',
      domain: 'LiveKit · WebRTC · FastAPI · React',
      date: 'Nov — Dec 2025',
      summary: 'Real-time meeting transcription pipeline that separates live speakers, resolves participant names from conversational cues, and streams labeled dialogue to a browser interface with minimal lag.',
      steps: [
        {
          label: 'Audio Ingest',
          spec: 'LiveKit WebRTC',
          detail: 'Live meeting audio streams over WebRTC rooms managed by LiveKit directly into the Python media worker.'
        },
        {
          label: 'Diarization',
          spec: 'Speechmatics STT',
          detail: 'Speechmatics transcribes speech live while distinguishing individual speaker turns as participants talk over or alternate with each other.'
        },
        {
          label: 'Name Binding',
          spec: 'OpenAI Extraction',
          detail: 'OpenAI parses conversational introductions and references to map anonymous speaker clusters to real participant names.'
        },
        {
          label: 'Live Stream',
          spec: 'FastAPI WebSockets',
          detail: 'Labeled transcript frames push immediately over FastAPI WebSockets into a React interface as the conversation unfolds.'
        }
      ],
      outcomes: [
        'End-to-end live diarization and automatic speaker-name labeling without manual pre-registration.',
        'Low-latency Python FastAPI WebSocket fan-out powering a responsive React transcript UI.'
      ],
      stack: 'Python · WebRTC · LiveKit · FastAPI · WebSockets · React · Speechmatics · OpenAI',
      repoUrl: 'https://github.com/prititaliya/LiveTalk-Backend',
      repoLabel: 'LiveTalk-Backend',
      extraRepoUrl: 'https://github.com/prititaliya/LiveTalk-Fronend',
      extraRepoLabel: 'Frontend'
    },
    {
      id: 'restaurant-voice-agent',
      num: '03',
      title: 'Restaurant Voice Agent',
      shortTitle: 'Restaurant Voice Agent',
      domain: 'Vapi AI · Deepgram · LangGraph · RAG',
      date: 'Aug 2025',
      summary: 'Conversational phone receptionist capable of answering menu questions, suggesting dishes dynamically from a live menu index, and capturing structured customer orders over natural voice calls.',
      steps: [
        {
          label: 'Telephony',
          spec: 'Vapi AI Voice',
          detail: 'Vapi AI handles inbound call audio, turn-taking, and low-latency voice synthesis with fallback prompts for noisy clarifications.'
        },
        {
          label: 'Live STT',
          spec: 'Deepgram Stream',
          detail: 'Deepgram transcribes caller requests in real time and forwards utterances to the FastAPI orchestration backend.'
        },
        {
          label: 'Menu RAG',
          spec: 'FastAPI + Vector DB',
          detail: 'FastAPI queries a vector database of restaurant menu items so the agent grounds recommendations in actual dishes and dietary constraints.'
        },
        {
          label: 'Order Flow',
          spec: 'LangGraph + GPT-4.1',
          detail: 'A LangGraph state graph driven by GPT-4.1 validates items, handles follow-ups, and emits structured JSON responses for order booking.'
        }
      ],
      outcomes: [
        'Replaced manual phone inquiry handling with menu-grounded recommendations and structured JSON order orchestration.',
        'Designed graceful fallback clarification paths so calls stay natural when callers change requests mid-sentence.'
      ],
      stack: 'Python · FastAPI · LangGraph · GPT-4.1 · Vapi AI · Deepgram · Vector DB · RAG',
      repoUrl: 'https://github.com/prititaliya/livekit-voice-agent',
      repoLabel: 'Voice Agent Repo'
    },
    {
      id: 'wealth-wise',
      num: '04',
      title: 'Wealth Wise — Android Finance App',
      shortTitle: 'Wealth Wise',
      domain: 'Android · Java · HSQLDB · 90% Coverage',
      date: 'Jan — Apr 2025',
      summary: 'Team-built Android personal finance and budgeting application separating presentation, validation logic, and embedded relational storage, backed by comprehensive automated testing.',
      steps: [
        {
          label: 'Android UI',
          spec: 'Activities / Views',
          detail: 'Interactive income, expense, and budget dashboards built for clean daily entry and immediate category summaries.'
        },
        {
          label: 'Logic Tier',
          spec: 'Java Domain Layer',
          detail: 'Decoupled application logic validates budgets, aggregates category spend, and computes goal-based financial projections.'
        },
        {
          label: 'Persistence',
          spec: 'Embedded HSQLDB',
          detail: 'Structured SQL schema persists and queries financial records reliably inside an embedded HSQLDB engine.'
        },
        {
          label: 'Verification',
          spec: '90% Test Coverage',
          detail: 'Unit, integration, and acceptance test suites lock down core financial workflows and prevent regressions across Agile sprints.'
        }
      ],
      outcomes: [
        'Achieved 90% automated code coverage across unit, integration, and acceptance test suites.',
        'Earned a 140% peer-review score in a collaborative Agile team for technical execution and architecture.'
      ],
      stack: 'Java · Android · HSQLDB · Unit / Integration / Acceptance Testing · Git · Agile',
      repoUrl: 'https://github.com/prititaliya/WealthWise',
      repoLabel: 'WealthWise'
    }
  ];

  const state = {
    activeProjectIdx: 0,
    activeStepIdx: 0,
    resumeLoaded: false
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     Live Winnipeg Local Clock (America/Winnipeg)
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
    const sections = ['top', 'work', 'projects', 'dossier', 'contact']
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
    const spineLabel = document.getElementById('plate-toggle-label');
    const footLabel = document.getElementById('plate-footer-label');
    if (spineLabel) spineLabel.textContent = nextLabel;
    if (footLabel) footLabel.textContent = nextLabel;
  }

  function togglePlate() {
    const current = document.documentElement.getAttribute('data-plate') || 'paper';
    const next = current === 'paper' ? 'darkroom' : 'paper';
    document.documentElement.setAttribute('data-plate', next);
    try { localStorage.setItem('prit-plate', next); } catch (e) {}
    syncPlateLabels();
  }

  /* ========================================================================
     PTx Trimble Term II Interactive Cost-Trace Switch
     ======================================================================== */
  function setTraceMode(mode) {
    const isAfter = mode === 'after';
    document.querySelectorAll('[data-trace-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-trace-mode') === mode);
    });

    const fig = document.getElementById('trace-cost-figure');
    const sub = document.getElementById('trace-cost-sub');
    const tokLabel = document.getElementById('trace-token-label');
    const tokBar = document.getElementById('trace-token-bar');
    const dbLabel = document.getElementById('trace-db-label');
    const dbBar = document.getElementById('trace-db-bar');

    if (!fig) return;

    if (isAfter) {
      fig.textContent = '$0.50–$0.80';
      fig.classList.add('is-saved');
      sub.textContent = 'per diagnostic event · ~99% cost reduction';
      tokLabel.textContent = 'Cached + Summarized';
      tokBar.style.width = '6%';
      tokBar.classList.add('is-accent');
      dbLabel.textContent = '0% (Read Replica)';
      dbBar.style.width = '3%';
      dbBar.classList.add('is-accent');
    } else {
      fig.textContent = '$50–$80';
      fig.classList.remove('is-saved');
      sub.textContent = 'per diagnostic event · uncached full history';
      tokLabel.textContent = 'Raw Unbounded Context';
      tokBar.style.width = '96%';
      tokBar.classList.remove('is-accent');
      dbLabel.textContent = 'Isolated via Read Replica';
      dbBar.style.width = '12%';
      dbBar.classList.remove('is-accent');
    }
  }

  /* ========================================================================
     2-Pane Interactive Project Specimen Folio
     ======================================================================== */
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
          <span>Specimen ${p.num} / 04 · ${esc(p.date)}</span>
          <div class="sheet-links">
            <a href="${p.repoUrl}" target="_blank" rel="noopener">GitHub: ${esc(p.repoLabel)} ↗</a>
            ${p.extraRepoUrl ? `<a href="${p.extraRepoUrl}" target="_blank" rel="noopener">${esc(p.extraRepoLabel)} ↗</a>` : ''}
          </div>
        </div>

        <h3 class="sheet-title">${esc(p.title)}</h3>
        <p class="sheet-summary">${esc(p.summary)}</p>

        <div class="pipeline-box">
          <div class="pipeline-header">
            <span>Execution Flow — Select Stage</span>
            <span>Stage 0${state.activeStepIdx + 1} / 0${p.steps.length}</span>
          </div>

          <div class="pipeline-steps" role="group" aria-label="Architecture execution stages">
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
     Inline Email Copy (Morphs text in place — zero floating toast clutter)
     ======================================================================== */
  function copyEmailInline(triggerEl) {
    const original = triggerEl.textContent;
    const finish = () => {
      triggerEl.textContent = 'Copied — ' + EMAIL;
      clearTimeout(triggerEl._copyTimer);
      triggerEl._copyTimer = setTimeout(() => {
        triggerEl.textContent = original;
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(finish).catch(() => {
        fallbackCopy(EMAIL);
        finish();
      });
    } else {
      fallbackCopy(EMAIL);
      finish();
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
     Archival Lightbox (Resume PDF & Signed Naos Letter)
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
    if (!document.querySelector('.lightbox.is-open')) {
      document.body.style.overflow = '';
    }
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
      const copyBtn = e.target.closest('[data-copy-email]');
      if (copyBtn) {
        copyEmailInline(copyBtn);
        return;
      }

      const traceBtn = e.target.closest('[data-trace-mode]');
      if (traceBtn) {
        setTraceMode(traceBtn.getAttribute('data-trace-mode'));
        return;
      }

      const projBtn = e.target.closest('[data-select-project]');
      if (projBtn) {
        state.activeProjectIdx = Number(projBtn.getAttribute('data-select-project'));
        state.activeStepIdx = 0;
        renderSpecimen();
        return;
      }

      const stepBtn = e.target.closest('[data-select-step]');
      if (stepBtn) {
        state.activeStepIdx = Number(stepBtn.getAttribute('data-select-step'));
        renderSpecimen();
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
    });

    const spineToggle = document.getElementById('plate-toggle-spine');
    const footToggle = document.getElementById('plate-toggle-footer');
    if (spineToggle) spineToggle.addEventListener('click', togglePlate);
    if (footToggle) footToggle.addEventListener('click', togglePlate);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.lightbox.is-open').forEach((el) => closeLightbox(el.id));
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
