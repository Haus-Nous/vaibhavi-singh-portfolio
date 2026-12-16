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
    subtitle: 'Grounded AI Document Extraction & Verification Platform',
    summary:
      'Isolates Gemini 2.5 Flash and OpenAI GPT-4.1-mini structured extraction behind a 3-stage grounding gate (Zod v4 schema, exact character-span verification, semantic grounding) for 3-way geospatial reconciliation, backed by an append-only SHA-256 hash-chained audit ledger and bilingual EN/HI UI.',
    tags: ['Next.js 16', 'TypeScript', 'Gemini API', 'OpenAI API', 'Zod v4', 'PostgreSQL', 'MapLibre', 'Vitest'],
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
      { label: 'GROUNDING GATE', value: 'Zod v4 · Span Verification · Semantic Check' },
      { label: 'AUDIT LEDGER', value: 'Append-Only SHA-256 Hash Chain' },
      { label: 'EVAL ACCURACY', value: '24/24 (100%) · 152 Vitest Tests' },
      { label: 'STACK', value: 'Next.js 16 · MapLibre · Turf · EN/HI UI' }
    ],
    highlights: [
      'Isolates Gemini 2.5 Flash and GPT-4.1-mini extraction behind a deterministic 3-stage grounding gate.',
      'Reconciles cadastral geometry, historical mutations, and registry records using MapLibre and Turf.',
      'Persists an append-only SHA-256 hash-chained audit ledger in SQLite/PostgreSQL.',
      'Achieved 24/24 (100%) deterministic evaluation accuracy (0 FP/FN) across 152 Vitest tests.'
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
    subtitle: 'Offline-First Productivity OS & Groq AI Co-Pilot',
    summary:
      'Offline-first productivity OS (Next.js 16, TypeScript, Zustand) with a Groq SDK (openai/gpt-oss-120b) AI Co-Pilot for goal breakdown and risk prediction, whisper-large-v3 voice-to-note transcription, Dexie.js + Supabase RLS sync, a 0–100 Life Score SVG gauge, and 6 task views.',
    tags: ['Next.js 16', 'TypeScript', 'Groq SDK', 'Whisper', 'Zustand', 'Dexie.js', 'Supabase', 'Recharts'],
    liveUrl: 'https://momentum-os-olive.vercel.app/',
    githubUrl: 'https://github.com/Haus-Nous/momentum_os',
    videoUrl: 'assets/demos/momentum-os.mp4',
    videoDuration: '00:52',
    videoChapters: [
      { time: '00:00', label: 'Cozy Desk Mode & 0–100 Life Score Gauge' },
      { time: '00:18', label: 'Groq AI Co-Pilot & Whisper Voice Notes' },
      { time: '00:36', label: '6 Task Views & Dexie/Supabase Sync' }
    ],
    specs: [
      { label: 'AI CO-PILOT', value: 'Groq (gpt-oss-120b) + whisper-large-v3' },
      { label: 'OFFLINE SYNC', value: 'Dexie.js (IndexedDB) + Supabase RLS' },
      { label: 'VIEWS', value: 'Kanban · Gantt · Timeline · Calendar · Matrix · Table' },
      { label: 'ANALYTICS', value: '0–100 Life Score SVG + 365-Day Heatmaps' }
    ],
    highlights: [
      'Built an offline-first Next.js 16 + Zustand productivity OS with Dexie.js and Supabase PostgreSQL RLS sync.',
      'Integrated a Groq SDK (openai/gpt-oss-120b) AI Co-Pilot for goal breakdown and risk prediction.',
      'Added whisper-large-v3 voice-to-note transcription alongside a real-time 0–100 Life Score SVG gauge.',
      'Ships 6 task views, 365-day habit contribution heatmaps, and Recharts analytics.'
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
    id: 'guardvision-ai',
    index: '07',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'COMPUTER VISION · BENCHMARKED',
    accent: 'crimson',
    title: 'GuardVision AI',
    subtitle: 'Real-Time Computer Vision & Deep Learning Inspection Workbench',
    summary:
      'Live webcam inspection workbench combining classical OpenCV digital image processing (Canny edges, Otsu thresholding, Bilateral filtering, Haar cascades) with YOLOv8 Nano (80 COCO classes) in Streamlit—sustained at 12.9–16.5 ms/frame (~60–75 FPS tensor throughput) on Apple Silicon MPS and CUDA.',
    tags: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'Streamlit', 'Apple MPS / CUDA'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/guardvision-ai',
    videoUrl: '',
    videoDuration: '01:45',
    videoChapters: [
      { time: '00:00', label: 'Live 30 FPS Webcam Inspection Pipeline' },
      { time: '00:35', label: 'Classical OpenCV DIP Filters & Cascades' },
      { time: '01:10', label: 'YOLOv8 Nano MPS/CUDA Throughput Benchmarks' }
    ],
    specs: [
      { label: 'INFERENCE', value: '12.9–16.5 ms/frame (~60–75 FPS Tensor)' },
      { label: 'DETECTOR', value: 'Ultralytics YOLOv8 Nano (80 COCO)' },
      { label: 'CLASSICAL DIP', value: 'Canny · Otsu · Bilateral · Haar' },
      { label: 'ACCELERATION', value: 'Apple Silicon MPS & CUDA' }
    ],
    highlights: [
      'Combines classical OpenCV DIP operators with deep YOLOv8 Nano object detection in Streamlit.',
      'Benchmarked steady-state YOLOv8 Nano inference at 12.9–16.5 ms/frame on Apple Silicon MPS and CUDA.',
      'Sustains smooth 30 FPS live webcam capture with zero UI frame starvation.',
      'Side-by-side filter inspection for real-time edge, threshold, and cascade diagnostics.'
    ],
    architecture: {
      nodes: [
        { title: 'Webcam Stream', detail: '30 FPS live OpenCV frame capture' },
        { title: 'Classical DIP', detail: 'Canny, Otsu, Bilateral & Haar passes' },
        { title: 'YOLOv8 Nano', detail: '80-class MPS/CUDA tensor inference' },
        { title: 'Streamlit UI', detail: 'Real-time inspection & FPS telemetry' }
      ],
      invariant: 'Steady-state tensor pass stays under 16.5 ms/frame to preserve 30 FPS live capture.'
    },
    previewLines: [
      { prompt: '$', text: 'guardvision bench --device mps --model yolov8n', tone: 'cmd' },
      { prompt: '→', text: 'OpenCV DIP active: Canny + Otsu + Bilateral + Haar', tone: 'info' },
      { prompt: '→', text: 'YOLOv8 Nano steady-state: 14.2 ms/frame (~70 FPS tensor)', tone: 'ok' },
      { prompt: '✓', text: 'Live webcam inspection stream locked at 30.0 FPS', tone: 'accent' }
    ]
  },
  {
    id: 'enterprise-rag',
    index: '08',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'HYBRID RAG · >0.90 FAITHFULNESS',
    accent: 'sage',
    title: 'Enterprise RAG Architecture',
    subtitle: 'Hybrid Retrieval & Automated RAGAS Evaluation System',
    summary:
      'Local-first RAG pipeline fusing Rank-BM25 (0.3) and ChromaDB dense vectors (all-MiniLM-L6-v2, 0.7) with ms-marco-MiniLM-L-6-v2 Cross-Encoder re-ranking (top-30 to top-5), structural PPTX/PDF chunking, YAML citation governance, and automated RAGAS evaluation (>0.90 faithfulness, >0.85 answer relevancy).',
    tags: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Rank-BM25', 'RAGAS', 'Ollama', 'React 18'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/Enterprise_RAG_Architecture',
    videoUrl: '',
    videoDuration: '02:15',
    videoChapters: [
      { time: '00:00', label: 'Hybrid BM25 (0.3) + ChromaDB (0.7) Fusion' },
      { time: '00:48', label: 'Cross-Encoder Re-Ranking (Top-30 to Top-5)' },
      { time: '01:32', label: 'YAML Citation Governance & RAGAS Eval' }
    ],
    specs: [
      { label: 'HYBRID FUSION', value: 'Rank-BM25 (0.3) + MiniLM Dense (0.7)' },
      { label: 'RE-RANKER', value: 'ms-marco-MiniLM-L-6-v2 (30 → 5)' },
      { label: 'RAGAS SCORES', value: '>0.90 Faithfulness · >0.85 Relevancy' },
      { label: 'STACK', value: 'FastAPI · Ollama (Llama 3.2) · React 18' }
    ],
    highlights: [
      'Fuses Rank-BM25 (0.3) and ChromaDB dense vectors (0.7) over structural PPTX/PDF chunks via pdfplumber.',
      'Re-ranks top-30 candidates down to top-5 with ms-marco-MiniLM-L-6-v2 Cross-Encoder.',
      'Enforces YAML citation governance ([Source: filename]) with explicit abstention guardrails.',
      'Verified >0.90 faithfulness and >0.85 answer relevancy across FastAPI, Ollama, and React 18.'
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
    index: '09',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'LLMOPS · >=0.85 CI GATE',
    accent: 'amber',
    title: 'RAGOps',
    subtitle: 'LLMOps Observability, Latency Profiling & CI Regression Gating',
    summary:
      'Decorator-based (@track_latency) stage profiling and LangFuse tracing monitoring retrieval, re-rank, and generation latencies (p50/p95), token USD cost budgets, and structured SQLite JSON logs—paired with a Streamlit/Plotly dashboard and >=0.85 faithfulness CI/CD gate.',
    tags: ['Python', 'LangFuse', 'SQLite', 'Streamlit', 'Plotly', 'CI/CD'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/RAGOps',
    videoUrl: '',
    videoDuration: '01:50',
    videoChapters: [
      { time: '00:00', label: '@track_latency Decorator & LangFuse Spans' },
      { time: '00:42', label: 'p50/p95 Latency & Token USD Cost Dashboard' },
      { time: '01:18', label: 'CI/CD Regression Gate (>=0.85 Faithfulness)' }
    ],
    specs: [
      { label: 'PROFILING', value: '@track_latency + LangFuse Tracing' },
      { label: 'BUDGETS', value: 'p50/p95 Latency + Token USD Costs' },
      { label: 'DASHBOARD', value: 'Streamlit + Plotly + SQLite JSON Logs' },
      { label: 'CI/CD GATE', value: '>=0.85 Faithfulness & Latency SLA' }
    ],
    highlights: [
      'Engineered @track_latency stage profiling and LangFuse tracing for retrieval, re-rank, and generation.',
      'Tracks p50/p95 tail latencies, token USD cost budgets, and structured JSON logs in SQLite.',
      'Visualizes execution traces in an interactive Streamlit and Plotly observability console.',
      'Enforces >=0.85 faithfulness and latency thresholds via automated CI/CD regression gating.'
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
    index: '10',
    year: '2026',
    featured: false,
    category: 'ai-systems',
    categoryLabel: 'LOCAL SLM · 62.4 TPS @ 0.15s TTFT',
    accent: 'crimson',
    title: 'LocalLLM-Lab',
    subtitle: 'Offline SLM Inference, Schema Validation & Hardware Benchmarking',
    summary:
      'Offline FastAPI + asyncio inference harness via Ollama enforcing strict Pydantic v2 JSON schemas with a ValidationError traceback retry loop across 3B–8B SLMs (Llama 3.2, Phi-3, DeepSeek-R1, Mistral 7B)—achieving 100% schema pass rate at 0.15s TTFT and 62.4 TPS on llama3.2:3b (M2 Pro).',
    tags: ['Python', 'FastAPI', 'Ollama', 'Pydantic v2', 'asyncio', 'Llama 3.2', 'DeepSeek-R1'],
    liveUrl: '',
    githubUrl: 'https://github.com/Haus-Nous/LocalLLM-Lab',
    videoUrl: '',
    videoDuration: '01:40',
    videoChapters: [
      { time: '00:00', label: 'FastAPI + asyncio Ollama Orchestration' },
      { time: '00:35', label: 'Pydantic v2 ValidationError Traceback Retry' },
      { time: '01:05', label: '40-Prompt Suite: 0.15s TTFT & 62.4 TPS' }
    ],
    specs: [
      { label: 'THROUGHPUT', value: '62.4 TPS · 0.15s TTFT (llama3.2:3b M2 Pro)' },
      { label: 'MODELS', value: 'Llama 3.2 · Phi-3 · DeepSeek-R1 · Mistral 7B' },
      { label: 'VALIDATION', value: '100% Schema Pass · Pydantic v2 Retry Loop' },
      { label: 'EVAL SUITE', value: '40-Prompt Harness + psutil RSS Telemetry' }
    ],
    highlights: [
      'Built an offline FastAPI + asyncio inference harness via Ollama enforcing strict Pydantic v2 JSON schemas.',
      'Recovers malformed outputs with an automated ValidationError traceback retry loop across 3B–8B SLMs.',
      'Developed a streaming profiler (psutil RSS memory, TTFT, TPS) and 40-prompt eval suite (temp=0.0 vs 0.7).',
      'Achieved 100% schema pass rate at 0.15s TTFT and 62.4 TPS on llama3.2:3b (M2 Pro).'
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
    index: '11',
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
    index: '12',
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
