/* ==========================================================================
   VAIBHAVI SINGH — PROJECT & DEMO VIDEO DATA MANIFEST
   Add local MP4/WebM paths (e.g. "assets/demos/hitman.mp4") or YouTube /
   Loom / Vimeo URLs in `videoUrl`, or via assets/demos/manifest.json.
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: 'hitman',
    index: '01',
    year: '2026',
    featured: true,
    category: 'full-stack',
    categoryLabel: 'FULL-STACK PWA · LIVE',
    accent: 'amber',
    title: 'HITMAN',
    subtitle: 'Real-Time IPL Fantasy Cricket Platform',
    summary:
      'Production Progressive Web App for IPL fantasy cricket featuring live ball-by-ball score ingestion, private invite-code leagues for up to 30 players, dynamic payout scaling, and relational persistence on Neon PostgreSQL.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth', 'WebSockets', 'PWA'],
    liveUrl: 'https://hitman-drab.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous/Hitman',
    videoUrl: '',
    videoDuration: '01:45',
    videoChapters: [
      { time: '00:00', label: 'Live Fixture Auto-Detection' },
      { time: '00:32', label: 'Drafting Squad & Captain Multiplier' },
      { time: '01:05', label: 'Private League Invite & Live Leaderboard' }
    ],
    specs: [
      { label: 'RUNTIME', value: 'Next.js App Router + PWA' },
      { label: 'DATABASE', value: 'Neon PostgreSQL + Prisma ORM' },
      { label: 'REAL-TIME', value: 'WebSocket Commentary Feed' },
      { label: 'AUTH & DEPLOY', value: 'NextAuth · Vercel Edge' }
    ],
    highlights: [
      'Real-time live scores and ball-by-ball commentary engine via CricketData.org API integration.',
      'Private league system supporting up to 30 players with unique invite codes and dynamic payouts.',
      'Relational schema with Prisma ORM ensuring atomic team locks before match toss.',
      'Installable mobile-first PWA experience deployed on Vercel.'
    ],
    architecture: {
      nodes: [
        { title: 'CricketData Feed', detail: 'Live fixture & ball-by-ball polling' },
        { title: 'WebSocket Sync', detail: 'Real-time score & rank broadcast' },
        { title: 'Prisma + Neon PG', detail: 'Leagues, rosters & atomic locks' },
        { title: 'Next.js PWA UI', detail: 'Installable mobile & desktop client' }
      ],
      invariant: 'Atomic roster lock enforced server-side prior to live fixture start.'
    },
    previewLines: [
      { prompt: '$', text: 'hitman sync --fixture IPL-2026', tone: 'cmd' },
      { prompt: '→', text: 'NEON POSTGRESQL · PRISMA ORM CONNECTED', tone: 'ok' },
      { prompt: '→', text: 'Private league [HN-304] · 24/30 squads locked', tone: 'info' },
      { prompt: '→', text: 'WebSocket stream: 18.4 ov · Live leaderboard delta +42 pts', tone: 'accent' }
    ]
  },
  {
    id: 'recoveryos',
    index: '02',
    year: '2026',
    featured: true,
    category: 'ai-systems',
    categoryLabel: 'AGENTIC CONTROL PLANE · BUILDATHON',
    accent: 'crimson',
    title: 'RecoveryOS',
    subtitle: 'Autonomous Payment Reliability & Revenue Recovery',
    summary:
      'Payment failure recovery control plane built for the Razorpay AI Buildathon. Enforces a strict architectural invariant: AI proposes recovery actions, deterministic policy authorizes them, and infrastructure executes idempotently.',
    tags: ['Python', 'LangChain', 'FastAPI', 'SQLite', 'Streamlit', 'Policy Engine'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/RecoveryOS',
    videoUrl: '',
    videoDuration: '02:10',
    videoChapters: [
      { time: '00:00', label: 'Simulated Gateway Timeout Spike' },
      { time: '00:44', label: 'LLM Root-Cause Classification' },
      { time: '01:25', label: 'Deterministic Policy Gate & Idempotent Retry' }
    ],
    specs: [
      { label: 'INVARIANT', value: 'AI Proposes · Policy Authorizes' },
      { label: 'ORCHESTRATION', value: 'LangChain + FastAPI Backend' },
      { label: 'OBSERVABILITY', value: 'Streamlit Control Plane UI' },
      { label: 'PERSISTENCE', value: 'SQLite Audit & Decision Ledger' }
    ],
    highlights: [
      'Enforces non-negotiable separation between probabilistic LLM diagnosis and deterministic execution policy.',
      'Real-time anomaly classification across gateway timeouts, issuer drops, and rate-limit spikes.',
      'Dynamic policy evaluator prevents unsafe retries or duplicate payment mutations.',
      'Interactive Streamlit control plane visualizing recovery proposals, policy verdicts, and recovered GMV.'
    ],
    architecture: {
      nodes: [
        { title: 'Failure Telemetry', detail: 'Gateway codes & latency anomalies' },
        { title: 'AI Diagnosis Agent', detail: 'LangChain root-cause proposal' },
        { title: 'Policy Guardrail', detail: 'Deterministic rules & blast-radius check' },
        { title: 'Idempotent Executor', detail: 'Safe retry & audit ledger write' }
      ],
      invariant: 'AI PROPOSES · POLICY AUTHORIZES · INFRASTRUCTURE EXECUTES'
    },
    previewLines: [
      { prompt: '$', text: 'recoveryos check --invariant', tone: 'cmd' },
      { prompt: '!', text: 'AI PROPOSES · POLICY AUTHORIZES · INFRA EXECUTES', tone: 'accent' },
      { prompt: '→', text: 'Anomaly: Downstream gateway timeout spike (p99 > 4.2s)', tone: 'info' },
      { prompt: '✓', text: 'Policy Verdict: AUTHORIZED · Idempotent adaptive retry queued', tone: 'ok' }
    ]
  },
  {
    id: 'misfire',
    index: '03',
    year: '2026',
    featured: true,
    category: 'ai-systems',
    categoryLabel: 'COGNITIVE EDTECH · LIVE',
    accent: 'sage',
    title: 'Misfire',
    subtitle: 'Misconception-Driven Adaptive Diagnostic Engine',
    summary:
      'Cognitive diagnostic engine that pinpoints the exact conceptual flaw behind a student’s wrong answer instead of grading binary pass/fail—generating targeted, step-by-step remediation mapped to their reasoning path.',
    tags: ['Next.js', 'TypeScript', 'React', 'LLM Diagnostics', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://misfire-eta.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous/misfire',
    videoUrl: '',
    videoDuration: '01:50',
    videoChapters: [
      { time: '00:00', label: 'Submitting Flawed Step-by-Step Solution' },
      { time: '00:38', label: 'Misconception Taxonomy Classification' },
      { time: '01:15', label: 'Adaptive Concept Remediation Walk-Through' }
    ],
    specs: [
      { label: 'DIAGNOSTICS', value: 'Reasoning-Path Misconception Parser' },
      { label: 'FRONTEND', value: 'Next.js + TypeScript + Tailwind' },
      { label: 'OUTPUT', value: 'Targeted Step-by-Step Remediation' },
      { label: 'HOSTING', value: 'Vercel Production Deployment' }
    ],
    highlights: [
      'Moves past binary right/wrong scoring by isolating the exact step where reasoning diverged.',
      'Maps student errors against structured misconception patterns (sign inversion, domain blindspots, order bugs).',
      'Synthesizes minimal, high-clarity corrective micro-lessons tailored to the mistake.',
      'Clean responsive web interface live on Vercel.'
    ],
    architecture: {
      nodes: [
        { title: 'Student Attempt', detail: 'Answer + intermediate work steps' },
        { title: 'Divergence Trace', detail: 'Pinpoints exact faulty transition' },
        { title: 'Misconception Tag', detail: 'Classifies cognitive root pattern' },
        { title: 'Micro-Remediation', detail: 'Targeted corrective drill' }
      ],
      invariant: 'Every incorrect answer returns a named misconception + minimal counter-example.'
    },
    previewLines: [
      { prompt: '$', text: 'misfire diagnose --step-trace', tone: 'cmd' },
      { prompt: '→', text: 'Tracing student derivation across 4 algebraic steps...', tone: 'info' },
      { prompt: '!', text: 'Misconception: Sign inversion during term distribution', tone: 'accent' },
      { prompt: '✓', text: 'Dispatched targeted visual counter-example + retry check', tone: 'ok' }
    ]
  },
  {
    id: 'bhoomi-setu',
    index: '04',
    year: '2026',
    featured: true,
    category: 'full-stack',
    categoryLabel: 'CIVIC INTELLIGENCE · LIVE',
    accent: 'slate',
    title: 'Bhoomi-Setu',
    subtitle: 'Land Record Intelligence & Three-Way Verification',
    summary:
      'Transforms fragmented land survey records into traceable evidence and deterministic verification. Cross-references cadastral maps, mutation logs, and registry entries through three-way area reconciliation.',
    tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Parcel Intelligence', 'Vercel'],
    liveUrl: 'https://bhoomi-setu-xi.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous/Bhoomi-Setu',
    videoUrl: 'assets/demos/bhoomi-setu.mp4',
    videoDuration: '01:26',
    videoChapters: [
      { time: '00:00', label: 'Demo Case 001 & Area Gap Discrepancies' },
      { time: '00:24', label: 'Khatiyan, Jamabandi & Survey Ingestion' },
      { time: '00:45', label: 'Parcel Map, Pairwise Comparison & Earth Context' },
      { time: '01:07', label: 'Audit Engine & SHA-256 Record Anchor' }
    ],
    specs: [
      { label: 'VERIFICATION', value: '3-Way Map / Mutation / Registry Sync' },
      { label: 'MODEL', value: 'Synthetic-First Parcel Intelligence' },
      { label: 'STACK', value: 'Next.js + TypeScript + Tailwind' },
      { label: 'STATUS', value: 'Live Interactive Demo on Vercel' }
    ],
    highlights: [
      'Cross-references spatial cadastral maps, historical mutations, and registry records deterministically.',
      'Flags area discrepancies and missing chain-of-title links before physical field surveys.',
      'Built for transparent, auditable pre-survey readiness exploration.',
      'Fast, accessible TypeScript + Next.js web application.'
    ],
    architecture: {
      nodes: [
        { title: 'Cadastral Map', detail: 'Boundary & parcel geometry' },
        { title: 'Mutation Ledger', detail: 'Ownership transfer lineage' },
        { title: 'Registry Record', detail: 'Deed area & Khasra metadata' },
        { title: '3-Way Reconciler', detail: 'Deterministic discrepancy report' }
      ],
      invariant: 'Zero opaque scores — every discrepancy traces directly to its source document.'
    },
    previewLines: [
      { prompt: '$', text: 'bhoomi reconcile --khasra 412/B', tone: 'cmd' },
      { prompt: '→', text: 'Map Area: 1.42 ha · Registry: 1.42 ha · Mutation: 1.38 ha', tone: 'info' },
      { prompt: '!', text: 'Delta flagged: -0.04 ha in 2019 partition mutation', tone: 'accent' },
      { prompt: '✓', text: 'Traceable pre-survey verification dossier compiled', tone: 'ok' }
    ]
  },
  {
    id: 'momentum-os',
    index: '05',
    year: '2026',
    featured: true,
    category: 'full-stack',
    categoryLabel: 'PRODUCTIVITY OS · LIVE',
    accent: 'amber',
    title: 'Momentum OS',
    subtitle: 'Six-View Personal Operating System & Life Score Engine',
    summary:
      'High-craft personal productivity OS featuring a real-time 0–100 Life Score SVG gauge, 6 synchronized task views (Kanban, Gantt, Timeline, Calendar, Matrix, Data Table), 365-day habit heatmaps, and Web Audio feedback.',
    tags: ['Next.js 15', 'TypeScript', 'Zustand', 'Framer Motion', 'Recharts', 'Web Audio'],
    liveUrl: 'https://momentum-os-olive.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous/momentum_os',
    videoUrl: 'assets/demos/momentum-os.mp4',
    videoDuration: '02:05',
    videoChapters: [
      { time: '00:00', label: 'Cozy Desk Mode & 0–100 Life Score Gauge' },
      { time: '00:45', label: 'Switching Across 6 Task Views' },
      { time: '01:30', label: '365-Day Habit Heatmap & Focus Audio' }
    ],
    specs: [
      { label: 'VIEWS', value: 'Kanban · Gantt · Timeline · Calendar · Matrix · Table' },
      { label: 'STATE', value: 'Zustand Reactive Store' },
      { label: 'VISUALIZATION', value: 'Custom SVG Gauge + Recharts' },
      { label: 'INTERACTION', value: 'Framer Motion + Web Audio API' }
    ],
    highlights: [
      'Real-time 0–100 Life Score computed dynamically from habit streaks, velocity, and task completion.',
      'Six instant-switching workspace projections backed by one unified Zustand state graph.',
      '365-day contribution heatmap and milestone progression for daily habits.',
      'Includes Guest ("Cozy Desk") onboarding and tactile Web Audio micro-feedback.'
    ],
    architecture: {
      nodes: [
        { title: 'Zustand Store', detail: 'Tasks, habits, streaks & audio prefs' },
        { title: 'Life Score Engine', detail: 'Weighted 0–100 velocity formula' },
        { title: '6 View Projections', detail: 'Kanban, Gantt, Matrix, Calendar...' },
        { title: 'Motion & Audio', detail: 'Framer transitions + Web Audio API' }
      ],
      invariant: 'Single state mutation updates all 6 task views and the Life Score gauge in <16ms.'
    },
    previewLines: [
      { prompt: '$', text: 'momentum status --guest-desk', tone: 'cmd' },
      { prompt: '→', text: 'Life Score Gauge: 84 / 100 (+6 velocity this week)', tone: 'ok' },
      { prompt: '→', text: 'Views synced: Kanban · Gantt · Eisenhower Matrix · Table', tone: 'info' },
      { prompt: '✓', text: 'Habit streak engine active · 365-day matrix rendered', tone: 'accent' }
    ]
  },
  {
    id: 'goku-ai',
    index: '06',
    year: '2026',
    featured: true,
    category: 'ai-systems',
    categoryLabel: 'AI STRATEGY PLATFORM · LIVE',
    accent: 'sage',
    title: 'goku.ai',
    subtitle: 'Enterprise AI Strategy Execution & Tool Builder',
    summary:
      'Full-stack AI strategy execution platform enabling organizations to define business problems in natural language, generate industry-specific AI tool suites, and track live pilots with human-validated outputs.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Strategy Frameworks', 'Vercel'],
    liveUrl: 'https://haus-nous.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous',
    videoUrl: '',
    videoDuration: '01:40',
    videoChapters: [
      { time: '00:00', label: 'Natural Language Problem Console' },
      { time: '00:35', label: 'Recommended AI Suite & Pilot Tracking' },
      { time: '01:08', label: 'Strategy Frameworks & Risk Governance' }
    ],
    specs: [
      { label: 'CAPABILITIES', value: 'Strategy · Automation · NL-to-SQL · Risk' },
      { label: 'FRAMEWORKS', value: 'Porter’s 5 Forces · BCG Matrix' },
      { label: 'ACCURACY TARGET', value: '97% Human-Validated Pilot Flow' },
      { label: 'HOSTING', value: 'Vercel Live Deployment' }
    ],
    highlights: [
      'Interactive Console converting natural-language business goals into recommended AI tool pipelines.',
      'Modular engines for Strategy Execution, Process Automation, NL-to-SQL Analytics, and Governance.',
      'Integrates classic consulting frameworks (Porter’s Five Forces, BCG Matrix) into AI-guided workflows.',
      'Live pilot tracking built with Next.js, React, and Tailwind CSS.'
    ],
    architecture: {
      nodes: [
        { title: 'Problem Console', detail: 'Natural language objective intake' },
        { title: 'Capability Router', detail: 'Strategy, Ops, Data, or Governance' },
        { title: 'Framework Engine', detail: 'Porter / BCG structured synthesis' },
        { title: 'Pilot Tracker', detail: 'Human-in-the-loop validation gate' }
      ],
      invariant: 'Human-validated output checkpoints govern every enterprise pilot stage.'
    },
    previewLines: [
      { prompt: '$', text: 'goku console --define-pilot', tone: 'cmd' },
      { prompt: '→', text: 'Mapped objective to Strategy + NL-to-SQL Analytics suite', tone: 'info' },
      { prompt: '→', text: 'Consulting matrix synthesized (Porter 5 Forces + GTM)', tone: 'ok' },
      { prompt: '✓', text: 'Pilot telemetry active · Human validation gate passed', tone: 'accent' }
    ]
  },
  {
    id: 'enterprise-rag',
    index: '07',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'HYBRID RAG · COMPLETE',
    accent: 'sage',
    title: 'Enterprise RAG Architecture',
    subtitle: 'Hybrid BM25 + Vector Retrieval & Ragas Evaluation',
    summary:
      'Production retrieval pipeline combining sparse BM25 lexical matching with dense vector embeddings, MiniLM cross-encoder re-ranking, strict citation enforcement, and automated Ragas regression checks.',
    tags: ['Python', 'FastAPI', 'BM25', 'ChromaDB', 'Cross-Encoder', 'Ragas'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/Enterprise_RAG_Architecture',
    videoUrl: '',
    videoDuration: '02:15',
    videoChapters: [
      { time: '00:00', label: 'Hybrid BM25 + ChromaDB Retrieval' },
      { time: '00:48', label: 'Cross-Encoder Re-Ranking Precision' },
      { time: '01:32', label: 'Citation Enforcement & Ragas Eval Suite' }
    ],
    specs: [
      { label: 'RETRIEVAL', value: 'Hybrid BM25 + Dense Vector Search' },
      { label: 'RE-RANKER', value: 'ms-marco-MiniLM-L-6-v2' },
      { label: 'GUARDRAIL', value: 'Strict Citation Refusal Policy' },
      { label: 'EVALUATION', value: 'Ragas + Hugging Face Datasets' }
    ],
    highlights: [
      'Fuses sparse keyword recall (BM25) with dense semantic embeddings in ChromaDB.',
      'Re-ranks candidate chunks with ms-marco-MiniLM-L-6-v2 to eliminate retrieval noise.',
      'Enforces source citations and declines gracefully when evidence is insufficient.',
      'Automated faithfulness and answer-relevance regression checks via Ragas.'
    ],
    architecture: {
      nodes: [
        { title: 'Query + Chunks', detail: 'Ingestion & semantic chunking' },
        { title: 'Hybrid Search', detail: 'BM25 lexical + ChromaDB dense' },
        { title: 'Cross-Encoder', detail: 'MiniLM-L-6-v2 relevance re-rank' },
        { title: 'Cited Generator', detail: 'Refuses if context threshold unmet' }
      ],
      invariant: 'No unsupported claims — insufficient context triggers explicit abstention.'
    },
    previewLines: [
      { prompt: '$', text: 'rag eval --suite ragas-faithfulness', tone: 'cmd' },
      { prompt: '→', text: 'BM25 + ChromaDB fusion retrieved 24 candidate chunks', tone: 'info' },
      { prompt: '→', text: 'Cross-encoder re-ranked top-5 · citation threshold passed', tone: 'ok' },
      { prompt: '✓', text: 'Faithfulness gate PASSED · hallucination rate 0.0%', tone: 'accent' }
    ]
  },
  {
    id: 'ragops',
    index: '08',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'LLMOPS OBSERVABILITY · COMPLETE',
    accent: 'amber',
    title: 'RAGOps',
    subtitle: 'Pipeline Tracing, Latency Profiling & Regression Gating',
    summary:
      'Decorator-based LLMOps observability suite tracking stage-by-stage RAG latency (p50/p95), token consumption, execution traces in Streamlit/Plotly, and CI/CD quality regression gates.',
    tags: ['Python', 'LangFuse', 'SQLite', 'Streamlit', 'Plotly', 'LLMOps'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/RAGOps',
    videoUrl: '',
    videoDuration: '01:50',
    videoChapters: [
      { time: '00:00', label: 'Decorator Latency Instrumentation' },
      { time: '00:42', label: 'p50/p95 Trace Dashboard in Plotly' },
      { time: '01:18', label: 'CI/CD Quality Threshold Gating' }
    ],
    specs: [
      { label: 'TELEMETRY', value: 'Retrieval · Re-Rank · Generation Spans' },
      { label: 'METRICS', value: 'p50 / p95 Latency + Token Cost' },
      { label: 'DASHBOARD', value: 'Streamlit + Interactive Plotly' },
      { label: 'CI/CD', value: 'Automated Eval Threshold Gates' }
    ],
    highlights: [
      'Lightweight Python decorators instrument retrieval, re-ranking, and LLM generation spans.',
      'Persists execution traces, token counts, and citation coverage into SQLite + LangFuse.',
      'Visualizes p50/p95 tail latency bottlenecks inside an interactive Streamlit + Plotly console.',
      'Blocks degraded prompt or retriever changes via automated CI/CD regression assertions.'
    ],
    architecture: {
      nodes: [
        { title: '@trace Decorator', detail: 'Zero-friction stage instrumentation' },
        { title: 'SQLite / LangFuse', detail: 'Span latency & token telemetry' },
        { title: 'Plotly Console', detail: 'p50/p95 distributions & traces' },
        { title: 'CI Gatekeeper', detail: 'Fails build on quality regression' }
      ],
      invariant: 'Every prompt or chunking change must clear p95 latency and eval thresholds.'
    },
    previewLines: [
      { prompt: '$', text: 'ragops gate --threshold eval.json', tone: 'cmd' },
      { prompt: '→', text: 'Retrieval p50: 42ms | Re-rank p95: 118ms | LLM TTFT: 310ms', tone: 'info' },
      { prompt: '→', text: 'Token budget & citation coverage within SLA', tone: 'ok' },
      { prompt: '✓', text: 'CI Regression Gate: GREEN (0 regressions detected)', tone: 'accent' }
    ]
  },
  {
    id: 'localllm-lab',
    index: '09',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'LOCAL SLM INFERENCE · COMPLETE',
    accent: 'crimson',
    title: 'LocalLLM Lab',
    subtitle: 'Offline 3–7B Model Orchestration & Hardware Benchmarking',
    summary:
      'Privacy-first local inference harness running Llama 3.2, Phi-3, and Qwen offline via Ollama with strict Pydantic v2 JSON validation, retry correction loops, and psutil/TTFT hardware benchmarking.',
    tags: ['Python', 'FastAPI', 'Ollama', 'Pydantic v2', 'Llama 3.2', 'Benchmarking'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/LocalLLM-Lab',
    videoUrl: '',
    videoDuration: '01:40',
    videoChapters: [
      { time: '00:00', label: 'Offline Ollama Model Selection' },
      { time: '00:35', label: 'Pydantic v2 Schema Retry Loop' },
      { time: '01:05', label: 'TTFT, tok/s & Memory Benchmarks' }
    ],
    specs: [
      { label: 'MODELS', value: 'Llama 3.2 · Phi-3 · Qwen (3–7B)' },
      { label: 'VALIDATION', value: 'Pydantic v2 + Auto-Correction Loop' },
      { label: 'BENCHMARKS', value: 'TTFT · tok/s · psutil RAM Telemetry' },
      { label: 'PRIVACY', value: '100% Air-Gapped Local Execution' }
    ],
    highlights: [
      'Orchestrates 3–7B parameter SLMs completely offline via Ollama with zero external API calls.',
      'Enforces strict Pydantic v2 structured JSON output with automatic error-feedback retries.',
      'Benchmarks TTFT, tokens/sec throughput, and memory footprint across model temperatures.',
      'Exposed through a clean FastAPI inference service.'
    ],
    architecture: {
      nodes: [
        { title: 'FastAPI Endpoint', detail: 'Schema-typed local request' },
        { title: 'Ollama Runtime', detail: 'Offline 3–7B quantized inference' },
        { title: 'Pydantic Guard', detail: 'Validates JSON or triggers retry' },
        { title: 'Benchmark Profiler', detail: 'Logs TTFT, tok/s & RAM usage' }
      ],
      invariant: 'Zero external network egress; malformed JSON triggers bounded self-correction.'
    },
    previewLines: [
      { prompt: '$', text: 'locallm bench --models llama3.2,phi3,qwen', tone: 'cmd' },
      { prompt: '→', text: 'Air-gapped mode active · 0 external network calls', tone: 'info' },
      { prompt: '→', text: 'Pydantic v2 schema validation: 100% valid after 1 retry', tone: 'ok' },
      { prompt: '✓', text: 'Llama 3.2: 44.8 tok/s · TTFT 185ms · Peak RAM 3.1 GB', tone: 'accent' }
    ]
  },
  {
    id: 'white-knight',
    index: '10',
    year: '2026',
    featured: false,
    category: 'full-stack',
    categoryLabel: 'CAREEROS PLATFORM · LIVE',
    accent: 'slate',
    title: 'The White Knight',
    subtitle: 'Autonomous Job Application & ATS Alignment Center',
    summary:
      'Full-stack career command center (CareerOS) that parses job descriptions to score candidate resume alignment against ATS keywords, automates profile ingestion and document drafting, and tracks pipeline stages.',
    tags: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'ATS Scoring', 'Vercel'],
    liveUrl: 'https://the-white-knight-theta.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous/-The_White_knight',
    videoUrl: '',
    videoDuration: '01:35',
    videoChapters: [
      { time: '00:00', label: 'CareerOS Auth & Workspace Overview' },
      { time: '00:32', label: 'JD Keyword Parsing & ATS Match Score' },
      { time: '01:02', label: 'Pipeline Kanban & Draft Generation' }
    ],
    specs: [
      { label: 'SCORING', value: 'JD-to-Resume ATS Alignment' },
      { label: 'AUTOMATION', value: 'Profile Ingestion & Document Drafting' },
      { label: 'PIPELINE', value: 'Multi-Stage Application Tracker' },
      { label: 'AUTH', value: 'Authenticated CareerOS Portal' }
    ],
    highlights: [
      'Extracts role requirements from job descriptions to compute deterministic ATS keyword overlap.',
      'Reduces repetitive application overhead with structured profile ingestion and tailored drafts.',
      'Tracks applications across screening, technical rounds, and offer stages.',
      'Deployed on Vercel with authenticated workspace isolation.'
    ],
    architecture: {
      nodes: [
        { title: 'JD Parser', detail: 'Extracts required skills & signals' },
        { title: 'ATS Matcher', detail: 'Scores resume keyword alignment' },
        { title: 'Draft Engine', detail: 'Generates tailored outreach docs' },
        { title: 'Stage Tracker', detail: 'Application lifecycle state machine' }
      ],
      invariant: 'Every score breaks down matched vs. missing JD terms transparently.'
    },
    previewLines: [
      { prompt: '$', text: 'careeros match --jd ai-systems-engineer', tone: 'cmd' },
      { prompt: '→', text: 'Parsed 18 technical signals · 16 matched in profile', tone: 'ok' },
      { prompt: '→', text: 'ATS Alignment Score: 89% (2 gap keywords highlighted)', tone: 'accent' },
      { prompt: '✓', text: 'Tailored cover note drafted · Pipeline stage: APPLIED', tone: 'info' }
    ]
  },
  {
    id: 'neuroprox',
    index: '11',
    year: '2025',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'BIOMEDICAL ML · HACKATHON',
    accent: 'crimson',
    title: 'NeuroProx',
    subtitle: 'EMG Signal Gesture Classifier & Offline Voice Bus',
    summary:
      'Collaborative hackathon system for bionic prosthetic arm control combining time-domain EMG feature extraction (RMS, MAV, zero-crossings), leakage-safe scikit-learn classifiers, and offline Vosk voice commands.',
    tags: ['Python', 'scikit-learn', 'NumPy', 'SciPy', 'Vosk', 'EMG Sensors'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/Neuroprox',
    videoUrl: '',
    videoDuration: '01:45',
    videoChapters: [
      { time: '00:00', label: 'Raw EMG Window & Signal Filtering' },
      { time: '00:38', label: 'Stratified K-Fold Gesture Classification' },
      { time: '01:12', label: 'Offline Vosk Voice Command Override' }
    ],
    specs: [
      { label: 'DSP FEATURES', value: 'RMS · MAV · Zero-Crossings · Variance' },
      { label: 'CLASSIFIERS', value: 'RandomForest & SVM (Stratified K-Fold)' },
      { label: 'VOICE BUS', value: 'Offline Vosk Immutable Command Bus' },
      { label: 'DOMAIN', value: 'Prosthetic Hardware Control' }
    ],
    highlights: [
      'Extracts real-time time-domain EMG signal features using NumPy and SciPy.',
      'Trains leakage-safe RandomForest and SVM gesture classifiers with Stratified K-Fold validation.',
      'Integrates offline speech recognition via Vosk over an immutable hardware command bus.',
      'Designed for low-latency assistive robotics reliability.'
    ],
    architecture: {
      nodes: [
        { title: 'EMG Electrodes', detail: 'Multi-channel muscle potential stream' },
        { title: 'SciPy DSP', detail: 'RMS, MAV, ZC & variance windows' },
        { title: 'ML Classifier', detail: 'RandomForest / SVM gesture decoder' },
        { title: 'Command Bus', detail: 'Immutable actuator + Vosk voice bus' }
      ],
      invariant: 'Strict leakage-free window splitting and deterministic offline actuator bus.'
    },
    previewLines: [
      { prompt: '$', text: 'neuroprox stream --mode hybrid-emg-voice', tone: 'cmd' },
      { prompt: '→', text: 'Window [200ms]: RMS=0.41 · MAV=0.33 · ZC=14', tone: 'info' },
      { prompt: '→', text: 'SVM Classifier: PINCH_GRIP (confidence 0.94)', tone: 'ok' },
      { prompt: '✓', text: 'Vosk offline bus: Ready for deterministic actuator trigger', tone: 'accent' }
    ]
  }
];
