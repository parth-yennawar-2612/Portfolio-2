export type ProjectCategory = 'All' | 'Web Apps' | 'AI/ML' | 'Design';

export interface MetricStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  detail: string;
}

export interface TechItem {
  name: string;
  category: string;
  iconName:
    | 'Code2'
    | 'Cpu'
    | 'Layers'
    | 'Sparkles'
    | 'Database'
    | 'Cloud'
    | 'Terminal'
    | 'Workflow'
    | 'Boxes'
    | 'Braces'
    | 'Globe'
    | 'Gauge'
    | 'Shield'
    | 'Palette'
    | 'GitBranch'
    | 'Zap';
  accent: string;
}

export interface CaseStudyGallerySlide {
  title: string;
  caption: string;
  variant: 'overview' | 'architecture' | 'telemetry';
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  description: string;
  tags: string[];
  accentFrom: string;
  accentTo: string;
  visualType: 'aether-ml' | 'kinetix-ui' | 'chronos-db' | 'verge-studio';
  liveUrl: string;
  githubUrl: string;
  featuredMetric: string;
  caseStudy: {
    problem: string;
    solution: string;
    impact: string[];
    metrics: { label: string; value: string; delta?: string }[];
    architecture: { layer: string; detail: string }[];
    gallery: CaseStudyGallerySlide[];
  };
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  iconName: 'Github' | 'Linkedin' | 'Twitter' | 'Globe';
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Marcus Chen',
    initials: 'MC',
    role: 'Full-Stack & AI Systems Engineer',
    headline: 'Engineering interfaces where intelligence feels effortless.',
    subheadline:
      'Principal-level full-stack engineer & creative technologist crafting low-latency web applications, agentic AI workflows, and tactile design systems.',
    availability: {
      active: true,
      label: 'Available for Q1/Q2 advisory & select builds',
    },
    location: 'San Francisco, CA',
    timezone: 'America/Los_Angeles',
    timezoneLabel: 'PST / PDT',
    coordinates: '37.7749° N, 122.4194° W',
    email: 'hello@marcuschen.dev',
    resumeUrl: '#contact',
  },

  navLinks: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'stack', label: 'Stack' },
    { id: 'projects', label: 'Work' },
    { id: 'experience', label: 'Timeline' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: '01 / PROFILE & TELEMETRY',
    heading: 'Bridging distributed systems rigor with studio-grade interface craft.',
    bio: [
      'Over the past 8+ years, I have architected production web platforms and developer tools across early-stage AI startups and high-scale SaaS teams. My work sits at the intersection of resilient frontend engineering, deterministic state machines, and applied machine learning.',
      'I obsess over frame pacing, keyboard-first ergonomics, and turning complex multi-agent or data-dense pipelines into calm, high-trust products.',
    ],
    currentFocus: {
      title: 'Current Exploration',
      badge: 'R&D 2026',
      description:
        'Streaming generative UI runtimes, local-first CRDT sync engines in WebAssembly, and sub-50ms edge inference orchestration.',
      tags: ['WebGPU', 'React 19', 'Streaming UI', 'Rust / WASM'],
    },
    principles: [
      { title: '60fps Default', desc: 'GPU-composited motion & zero layout thrash.' },
      { title: 'Type-Safe E2E', desc: 'End-to-end schema contracts from DB to UI.' },
      { title: 'Accessible Craft', desc: 'Keyboard-native & motion-preference aware.' },
    ],
    stats: [
      {
        id: 'years',
        label: 'Years Engineering',
        value: 8,
        suffix: '+',
        detail: 'Production web & AI architecture',
      },
      {
        id: 'projects',
        label: 'Products Shipped',
        value: 42,
        suffix: '',
        detail: 'Zero-to-one & enterprise launches',
      },
      {
        id: 'technologies',
        label: 'Core Technologies',
        value: 28,
        suffix: '+',
        detail: 'Frontend, cloud & ML runtimes',
      },
      {
        id: 'uptime',
        label: 'Latency Budget',
        value: 16,
        suffix: 'ms',
        detail: 'Target interaction frame ceiling',
      },
    ] satisfies MetricStat[],
  },

  techStack: {
    eyebrow: '02 / CAPABILITIES & STACK',
    heading: 'Precision tools for modern product engineering.',
    rowOne: [
      { name: 'TypeScript', category: 'Language', iconName: 'Braces', accent: '#38BDF8' },
      { name: 'React 19', category: 'UI Runtime', iconName: 'Code2', accent: '#22D3EE' },
      { name: 'Next.js', category: 'Framework', iconName: 'Layers', accent: '#E4E4E7' },
      { name: 'Framer Motion', category: 'Animation', iconName: 'Sparkles', accent: '#A855F7' },
      { name: 'Tailwind CSS', category: 'Styling', iconName: 'Palette', accent: '#38BDF8' },
      { name: 'Node.js', category: 'Runtime', iconName: 'Terminal', accent: '#4ADE80' },
      { name: 'Python', category: 'AI / Backend', iconName: 'Cpu', accent: '#FACC15' },
      { name: 'Rust / WASM', category: 'Systems', iconName: 'Gauge', accent: '#FB923C' },
    ] satisfies TechItem[],
    rowTwo: [
      { name: 'PyTorch', category: 'ML Engine', iconName: 'Workflow', accent: '#F87171' },
      { name: 'LangGraph', category: 'Agents', iconName: 'Boxes', accent: '#818CF8' },
      { name: 'PostgreSQL', category: 'Database', iconName: 'Database', accent: '#60A5FA' },
      { name: 'Redis', category: 'Caching', iconName: 'Zap', accent: '#EF4444' },
      { name: 'GraphQL / tRPC', category: 'API Layer', iconName: 'Globe', accent: '#F472B6' },
      { name: 'Docker & K8s', category: 'Infra', iconName: 'Cloud', accent: '#38BDF8' },
      { name: 'Zero-Trust Auth', category: 'Security', iconName: 'Shield', accent: '#34D399' },
      { name: 'GitHub Actions', category: 'CI / CD', iconName: 'GitBranch', accent: '#A78BFA' },
    ] satisfies TechItem[],
  },

  projects: [
    {
      id: 'aether-eval',
      index: '01',
      title: 'Aether Eval Studio',
      subtitle: 'Real-time LLM Observability & Prompt Regression Workbench',
      category: 'AI/ML',
      year: '2026',
      role: 'Lead Architect & Frontend Engineer',
      description:
        'A visual trace debugger and automated evaluation harness for multi-agent LLM pipelines, capable of rendering 50,000+ streaming token spans at 60fps.',
      tags: ['React 19', 'TypeScript', 'WebWorkers', 'Python', 'ClickHouse'],
      accentFrom: '#6366F1',
      accentTo: '#22D3EE',
      visualType: 'aether-ml',
      liveUrl: 'https://aether-eval.example.dev',
      githubUrl: 'https://github.com/marcuschen/aether-eval',
      featuredMetric: '68% faster trace triage',
      caseStudy: {
        problem:
          'AI engineering teams running multi-step agent loops struggled to inspect nested tool calls, token latency spikes, and silent prompt regressions using flat JSON logs.',
        solution:
          'Designed a virtualized flamegraph canvas backed by WebWorkers and an incremental diff engine, paired with deterministic side-by-side eval replays across model checkpoints.',
        impact: [
          'Reduced prompt regression triage time from 45 minutes to under 12 minutes across 18 engineering squads.',
          'Sustained 60fps pan-and-zoom across 50,000 concurrent trace spans via canvas-hybrid virtualization.',
          'Adopted as the primary eval gate in CI, blocking 140+ degraded prompt releases prior to production.',
        ],
        metrics: [
          { label: 'Trace Render FPS', value: '60 fps', delta: '50k spans' },
          { label: 'Triage Speedup', value: '-68%', delta: 'vs log tailing' },
          { label: 'Daily Eval Runs', value: '120K+', delta: '+34% MoM' },
          { label: 'P99 Query Latency', value: '42 ms', delta: 'ClickHouse' },
        ],
        architecture: [
          {
            layer: 'Ingestion Edge',
            detail: 'OpenTelemetry-compatible Rust collector batching span deltas into ClickHouse.',
          },
          {
            layer: 'Compute Worker',
            detail: 'Dedicated WebWorker constructs DAG layouts and diff trees off the main UI thread.',
          },
          {
            layer: 'Canvas + DOM Hybrid',
            detail: 'Hardware-accelerated 2D canvas timeline synchronized with accessible React inspection drawers.',
          },
        ],
        gallery: [
          {
            title: 'Agent Execution Flamegraph',
            caption: 'Hierarchical span waterfall highlighting token throughput and tool call bottlenecks.',
            variant: 'overview',
          },
          {
            title: 'Streaming Ingestion Pipeline',
            caption: 'Edge telemetry fan-in from OpenTelemetry SDKs through ClickHouse materialized views.',
            variant: 'architecture',
          },
          {
            title: 'Regression Matrix & Latency P99',
            caption: 'Automated pass/fail scoring across semantic similarity, JSON validity, and cost budgets.',
            variant: 'telemetry',
          },
        ],
      },
    },
    {
      id: 'chronos-edge',
      index: '02',
      title: 'Chronos Cloud Console',
      subtitle: 'Global Edge Compute & Distributed Postgres Control Plane',
      category: 'Web Apps',
      year: '2025',
      role: 'Staff Full-Stack Engineer',
      description:
        'A developer-first infrastructure dashboard featuring instant branch provisioning, live query profiling, and topology maps across 34 global edge regions.',
      tags: ['Next.js', 'TypeScript', 'tRPC', 'PostgreSQL', 'Tailwind CSS'],
      accentFrom: '#22D3EE',
      accentTo: '#10B981',
      visualType: 'chronos-db',
      liveUrl: 'https://chronos-console.example.dev',
      githubUrl: 'https://github.com/marcuschen/chronos-console',
      featuredMetric: '1.4s cold DB branching',
      caseStudy: {
        problem:
          'Developers managing multi-region Postgres read replicas had to jump between CLI tools, Terraform outputs, and fragmented monitoring tabs to diagnose replication lag.',
        solution:
          'Built a unified keyboard-commanded control plane with optimistic state mutations, an interactive regional latency matrix, and a live SQL explain-plan visualizer.',
        impact: [
          'Cut database preview-branch setup friction to a single 1.4-second action directly from PR workflows.',
          'Increased weekly active console retention by 41% after launching Cmd+K navigation and live query telemetry.',
          'Eliminated 100% of client-side waterfall fetches using streamed React Server Components and tRPC prefetching.',
        ],
        metrics: [
          { label: 'Branch Provision', value: '1.4 s', delta: 'Copy-on-write' },
          { label: 'Edge Regions', value: '34', delta: 'Global mesh' },
          { label: 'LCP Performance', value: '0.7 s', delta: 'Lighthouse 99' },
          { label: 'Active Clusters', value: '18.5K', delta: '99.99% SLA' },
        ],
        architecture: [
          {
            layer: 'Control API',
            detail: 'End-to-end typed tRPC routers backed by idempotent orchestrator state machines.',
          },
          {
            layer: 'Telemetry Stream',
            detail: 'Server-Sent Events pushing sub-second replication lag and IOPS metrics per shard.',
          },
          {
            layer: 'Command Palette Engine',
            detail: 'Fuzzy-indexed action graph enabling zero-mouse cluster inspection and SQL execution.',
          },
        ],
        gallery: [
          {
            title: 'Multi-Region Replica Mesh',
            caption: 'Live inter-region RTT telemetry and automatic failover health indicators.',
            variant: 'overview',
          },
          {
            title: 'Copy-on-Write Branch Topology',
            caption: 'Instant isolated staging environments forked from production storage snapshots.',
            variant: 'architecture',
          },
          {
            title: 'Query Plan Profiler',
            caption: 'Interactive index scan diagnostics and buffer cache hit-ratio histograms.',
            variant: 'telemetry',
          },
        ],
      },
    },
    {
      id: 'kinetix-system',
      index: '03',
      title: 'Kinetix Design System',
      subtitle: 'Multi-Brand Token Compiler & Motion-First Component Kit',
      category: 'Design',
      year: '2025',
      role: 'Design Systems Lead',
      description:
        'An accessible, WCAG AAA-compliant component library and Figma-to-code token compiler delivering 60+ headless primitives with physics-tuned Framer Motion choreography.',
      tags: ['TypeScript', 'Radix Primitives', 'Framer Motion', 'CSS Tokens', 'Storybook'],
      accentFrom: '#818CF8',
      accentTo: '#EC4899',
      visualType: 'kinetix-ui',
      liveUrl: 'https://kinetix-ds.example.dev',
      githubUrl: 'https://github.com/marcuschen/kinetix-ds',
      featuredMetric: '14KB gzipped core bundle',
      caseStudy: {
        problem:
          'Four product squads maintained diverging UI forks with inconsistent keyboard focus traps, jittery modal animations, and manual color contrast regressions.',
        solution:
          'Architected a unified Style Dictionary token pipeline synced from Figma variables into CSS custom properties, paired with tree-shakeable accessible primitives.',
        impact: [
          'Consolidated 4 fragmented component repositories into a single versioned package adopted by 35+ engineers.',
          'Achieved 100% automated axe-core accessibility compliance across all interactive overlays and forms.',
          'Reduced average feature UI delivery time by 38% via pre-tuned layout and spring motion presets.',
        ],
        metrics: [
          { label: 'Core Bundle', value: '14.2 KB', delta: 'Tree-shakeable' },
          { label: 'Primitives', value: '64', delta: 'WCAG AAA' },
          { label: 'Token Sync', value: '< 8 s', delta: 'Figma → PR' },
          { label: 'Squad Adoption', value: '100%', delta: '4 core apps' },
        ],
        architecture: [
          {
            layer: 'Token AST Pipeline',
            detail: 'Transforms Figma JSON variables into semantic dark/light CSS variables with contrast verification.',
          },
          {
            layer: 'Headless Behavior Core',
            detail: 'Roving tabindex, ARIA live announcements, and portal focus guards decoupled from visual styles.',
          },
          {
            layer: 'Motion Choreography',
            detail: 'Shared spring physics dictionary automatically honoring prefers-reduced-motion.',
          },
        ],
        gallery: [
          {
            title: 'Semantic Token Matrix',
            caption: 'Live surface elevation, hairline border opacity, and perceptual contrast verification.',
            variant: 'overview',
          },
          {
            title: 'Figma-to-NPM Automation',
            caption: 'Automated visual diffing and semantic version PR generation on variable updates.',
            variant: 'architecture',
          },
          {
            title: 'Spring Physics Inspector',
            caption: 'Interactive damping/stiffness curves calibrated for crisp micro-interactions.',
            variant: 'telemetry',
          },
        ],
      },
    },
    {
      id: 'verge-copilot',
      index: '04',
      title: 'Verge Spatial Canvas',
      subtitle: 'Multiplayer Node-Based AI Media & Code Synthesis Workspace',
      category: 'AI/ML',
      year: '2024',
      role: 'Founding Frontend Engineer',
      description:
        'An infinite multiplayer canvas where product teams wire multimodal prompts, live React sandboxes, and API transforms into shareable executable workflows.',
      tags: ['React', 'CRDT / Yjs', 'WebSockets', 'Tailwind CSS', 'OpenAI / Anthropic'],
      accentFrom: '#A855F7',
      accentTo: '#6366F1',
      visualType: 'verge-studio',
      liveUrl: 'https://verge-canvas.example.dev',
      githubUrl: 'https://github.com/marcuschen/verge-canvas',
      featuredMetric: '< 18ms CRDT sync',
      caseStudy: {
        problem:
          'Linear chat interfaces broke down when teams needed to branch prompt experiments, compare outputs side-by-side, and collaborate simultaneously.',
        solution:
          'Engineered an infinite pan-zoom graph workspace synchronized via Yjs CRDTs over WebSockets, with isolated iframe sandboxes for live generated UI previews.',
        impact: [
          'Scaled to 12,000+ weekly active creators collaborating on shared prompt DAGs without merge conflicts.',
          'Maintained sub-18ms cursor and node-position sync across 25 concurrent editors in a single room.',
          'Cut sandbox preview hydration overhead by 62% through pooled worker compilation.',
        ],
        metrics: [
          { label: 'CRDT Sync', value: '18 ms', delta: '25 peers/room' },
          { label: 'Weekly Creators', value: '12K+', delta: 'Product & AI' },
          { label: 'Canvas Zoom', value: '0.1x–4x', delta: 'Smooth 60fps' },
          { label: 'Execution Cache', value: '91%', delta: 'Memoized DAG' },
        ],
        architecture: [
          {
            layer: 'CRDT State Layer',
            detail: 'Yjs shared maps persisted to IndexedDB for instant offline startup and edge WebSocket relay.',
          },
          {
            layer: 'DAG Execution Engine',
            detail: 'Topological scheduler streaming partial LLM outputs downstream as soon as upstream tokens settle.',
          },
          {
            layer: 'Sandboxed Preview',
            detail: 'CSP-hardened iframe runtime compiling live React/Tailwind artifacts in under 90ms.',
          },
        ],
        gallery: [
          {
            title: 'Multiplayer Graph Workspace',
            caption: 'Branching prompt pipelines with live collaborator cursors and inline output diffs.',
            variant: 'overview',
          },
          {
            title: 'Local-First CRDT Sync',
            caption: 'Conflict-free state convergence between IndexedDB and distributed WebSocket rooms.',
            variant: 'architecture',
          },
          {
            title: 'Streaming DAG Scheduler',
            caption: 'Parallel branch execution metrics and deterministic memoization cache hits.',
            variant: 'telemetry',
          },
        ],
      },
    },
  ] satisfies Project[],

  experience: [
    {
      id: 'exp-1',
      type: 'work',
      period: '2024 — PRESENT',
      role: 'Principal Frontend & AI Systems Engineer',
      organization: 'Hyperion Labs',
      location: 'San Francisco, CA',
      summary:
        'Leading frontend architecture and developer experience for an enterprise agent-evaluation platform serving 400+ AI engineering teams.',
      highlights: [
        'Architected a high-throughput streaming trace viewer handling 50K+ spans at 60fps using React 19 and WebWorkers.',
        'Established the internal Kinetix design system, cutting cross-squad UI regressions by 72%.',
        'Partnered with ML infra to design real-time streaming structured-output playgrounds.',
      ],
      stack: ['TypeScript', 'React 19', 'Next.js', 'Python', 'ClickHouse'],
    },
    {
      id: 'exp-2',
      type: 'work',
      period: '2021 — 2024',
      role: 'Staff Full-Stack Engineer',
      organization: 'Chronos Data Systems',
      location: 'San Francisco, CA',
      summary:
        'Owned the cloud control plane, SQL workbench, and multi-region observability suite for a serverless Postgres platform.',
      highlights: [
        'Led a 6-engineer frontend team delivering instant copy-on-write database branching UI and live query profilers.',
        'Migrated core dashboard routes to end-to-end typed tRPC + RSC, improving P75 LCP from 2.1s to 0.7s.',
        'Built an accessible Cmd+K global command engine driving 41% higher weekly console engagement.',
      ],
      stack: ['Next.js', 'tRPC', 'PostgreSQL', 'Tailwind CSS', 'Go'],
    },
    {
      id: 'exp-3',
      type: 'work',
      period: '2019 — 2021',
      role: 'Senior Frontend Engineer',
      organization: 'Linearity Interactive',
      location: 'Seattle, WA',
      summary:
        'Engineered collaborative rich-media editors, WebGL canvas overlays, and real-time presence protocols for creative web tools.',
      highlights: [
        'Implemented CRDT-backed multiplayer state synchronization supporting 25+ concurrent canvas editors.',
        'Reduced runtime memory footprint by 44% through custom virtualized node rendering.',
      ],
      stack: ['React', 'TypeScript', 'Yjs', 'WebGL', 'Node.js'],
    },
    {
      id: 'edu-1',
      type: 'education',
      period: '2015 — 2019',
      role: 'B.S. in Computer Science (HCI & Systems)',
      organization: 'University of Washington',
      location: 'Seattle, WA',
      summary:
        'Graduated Magna Cum Laude with research focus in Human-Computer Interaction, visual programming environments, and distributed systems.',
      highlights: [
        'Undergraduate Research Assistant in the Interactive Data Lab exploring perceptual visualization encodings.',
        'Capstone: Built a browser-based collaborative shader playground with live AST diagnostics.',
      ],
      stack: ['Systems', 'HCI', 'Compilers', 'Graphics'],
    },
  ] satisfies ExperienceItem[],

  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com',
      handle: '@marcuschen',
      iconName: 'Github',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      handle: 'in/marcuschen-eng',
      iconName: 'Linkedin',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com',
      handle: '@marcuschen_dev',
      iconName: 'Twitter',
    },
    {
      label: 'Read.cv',
      href: '#about',
      handle: 'marcuschen.dev',
      iconName: 'Globe',
    },
  ] satisfies SocialLink[],
};
