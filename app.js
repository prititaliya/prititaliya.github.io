(function () {
  'use strict';

  const EMAIL = 'italiypb@myumanitoba.ca';
  const RESUME_URL = './assets/Prit_Italiya_Resume.pdf';

  /* ========================================================================
     4 Resume Projects with Interactive Step-Through Details
     ======================================================================== */
  const PROJECTS = [
    {
      id: 'pr-code-reviewer',
      num: '01',
      title: 'Multi-Agent Code Reviewer for GitHub Pull Requests',
      shortTitle: 'Multi-Agent Code Reviewer',
      domain: 'AWS Lambda · LangGraph · Webhooks',
      date: 'Apr to Aug 2026',
      summary: 'I built a GitHub PR reviewer on AWS Lambda that checks dependent repos for breaking changes whenever someone opens a pull request, comments on the original PR, and opens a second PR with a suggested fix.',
      steps: [
        {
          label: 'Webhook',
          spec: 'GitHub to Lambda',
          detail: 'Opening a pull request hits a GitHub webhook that invokes a Python AWS Lambda handler scoped with IAM and Secrets Manager.'
        },
        {
          label: 'Parallel Runs',
          spec: 'LangGraph',
          detail: 'Security, performance, and dependency checks run in parallel branches through LangGraph so the whole review finishes inside Lambda’s 15-minute limit.'
        },
        {
          label: 'Downstream Check',
          spec: 'Cross-Repo Diff',
          detail: 'The agents read dependent repositories against the incoming diff to catch broken callers or contract changes before merge.'
        },
        {
          label: 'Review & Fix',
          spec: 'Comment + Fix PR',
          detail: 'Posts review findings directly on the original pull request and opens a follow-up PR with a proposed fix in the affected repo.'
        }
      ],
      outcomes: [
        'Catches breaking cross-repo changes automatically and drafts a fix PR in the dependent repository.',
        'Runs security, performance, and dependency checks concurrently to fit inside AWS Lambda’s 15-minute ceiling.'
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
      date: 'Nov to Dec 2025',
      summary: 'A live meeting transcription tool that separates speakers on the fly, pulls their names from what they say, and streams the labeled transcript to a React screen while the call is still happening.',
      steps: [
        {
          label: 'Audio Feed',
          spec: 'LiveKit WebRTC',
          detail: 'Live call audio enters through a LiveKit WebRTC room and feeds directly into a Python backend worker.'
        },
        {
          label: 'Diarization',
          spec: 'Speechmatics',
          detail: 'Speechmatics transcribes audio live and separates individual speakers as people take turns talking.'
        },
        {
          label: 'Speaker Names',
          spec: 'LLM Extraction',
          detail: 'Uses an LLM to scan conversational cues and introductions so generic speaker IDs turn into actual participant names.'
        },
        {
          label: 'Live UI',
          spec: 'FastAPI WebSockets',
          detail: 'Labeled transcript lines stream over FastAPI WebSockets straight into a React frontend as participants speak.'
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
      extraRepoLabel: 'Frontend'
    },
    {
      id: 'restaurant-voice-agent',
      num: '03',
      title: 'Restaurant Voice Agent',
      shortTitle: 'Restaurant Voice Agent',
      domain: 'Vapi AI · Deepgram · LangGraph · RAG',
      date: 'Aug 2025',
      summary: 'A phone receptionist for restaurants that listens to callers, looks up real dishes from a vector database mid-call, suggests options, and handles order requests over natural conversation.',
      steps: [
        {
          label: 'Phone Call',
          spec: 'Vapi AI',
          detail: 'Vapi AI handles call audio, turn-taking, and spoken replies, with fallback prompts when a caller needs clarification.'
        },
        {
          label: 'Transcription',
          spec: 'Deepgram STT',
          detail: 'Deepgram transcribes caller speech in real time and sends each turn to the FastAPI backend.'
        },
        {
          label: 'Menu Lookup',
          spec: 'FastAPI + Vector DB',
          detail: 'FastAPI queries a vector database of menu items so suggestions match real dishes, ingredients, and prices during the call.'
        },
        {
          label: 'Order State',
          spec: 'LangGraph + LLMs',
          detail: 'LangGraph tracks conversation state, handles follow-up questions, and outputs clean JSON for order capture.'
        }
      ],
      outcomes: [
        'Pairs Vapi, Deepgram, and LangGraph so callers can ask about the menu and place orders by phone.',
        'Backs dish recommendations with vector database lookup through FastAPI instead of hardcoded prompts.'
      ],
      stack: 'Python · FastAPI · LangGraph · LLMs · Vapi · Deepgram · Vector DB · RAG',
      repoUrl: 'https://github.com/prititaliya/livekit-voice-agent',
      repoLabel: 'Voice Agent Repo'
    },
    {
      id: 'wealth-wise',
      num: '04',
      title: 'Wealth Wise (Android Finance App)',
      shortTitle: 'Wealth Wise',
      domain: 'Android · Java · HSQLDB · 90% Coverage',
      date: 'Jan to Apr 2025',
      summary: 'An Android expense and budgeting app built with a university Agile team. I handled the logic tier connecting the UI to HSQLDB and led the testing suite up to 90% code coverage.',
      steps: [
        {
          label: 'Android UI',
          spec: 'Java / Android',
          detail: 'Screens for logging income and expenses, tracking categories, and viewing budget progress.'
        },
        {
          label: 'App Logic',
          spec: 'Budget & Goals',
          detail: 'Application layer validates budget limits, groups transactions by category, and runs goal-based projections.'
        },
        {
          label: 'Storage',
          spec: 'Embedded HSQLDB',
          detail: 'Saves and queries user financial records reliably inside an embedded HSQLDB database.'
        },
        {
          label: 'Tests',
          spec: '90% Code Coverage',
          detail: 'Unit, integration, and acceptance tests verify core flows across sprints and prevent regressions.'
        }
      ],
      outcomes: [
        'Reached 90% code coverage across unit, integration, and acceptance test suites.',
        'Earned a 140% peer-review score from teammates for technical work and documentation.'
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
     PTx Trimble Term 2 Interactive Cost Comparison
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
      fig.textContent = '$0.50-$0.80';
      fig.classList.add('is-saved');
      sub.textContent = 'per diagnostic event (~99% reduction)';
      tokLabel.textContent = 'Cached + Summarized';
      tokBar.style.width = '6%';
      tokBar.classList.add('is-accent');
      dbLabel.textContent = '0% (Read Replica)';
      dbBar.style.width = '3%';
      dbBar.classList.add('is-accent');
    } else {
      fig.textContent = '$50-$80';
      fig.classList.remove('is-saved');
      sub.textContent = 'per diagnostic event (uncached full history)';
      tokLabel.textContent = 'Raw Unbounded Context';
      tokBar.style.width = '96%';
      tokBar.classList.remove('is-accent');
      dbLabel.textContent = 'Isolated via Read Replica';
      dbBar.style.width = '12%';
      dbBar.classList.remove('is-accent');
    }
  }

  /* ========================================================================
     2-Pane Interactive Project Inspector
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
          <span>Project ${p.num} / 04 · ${esc(p.date)}</span>
          <div class="sheet-links">
            <a href="${p.repoUrl}" target="_blank" rel="noopener">GitHub: ${esc(p.repoLabel)} ↗</a>
            ${p.extraRepoUrl ? `<a href="${p.extraRepoUrl}" target="_blank" rel="noopener">${esc(p.extraRepoLabel)} ↗</a>` : ''}
          </div>
        </div>

        <h3 class="sheet-title">${esc(p.title)}</h3>
        <p class="sheet-summary">${esc(p.summary)}</p>

        <div class="pipeline-box">
          <div class="pipeline-header">
            <span>How It Runs (Select Stage)</span>
            <span>Stage 0${state.activeStepIdx + 1} / 0${p.steps.length}</span>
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
     Inline Email Copy
     ======================================================================== */
  function copyEmailInline(triggerEl) {
    const original = triggerEl.textContent;
    const finish = () => {
      triggerEl.textContent = 'Copied: ' + EMAIL;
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
     Document Lightbox (Resume PDF & Signed Naos Letter)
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
