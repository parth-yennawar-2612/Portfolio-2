import type { Project } from '../../data/portfolio';

interface ProjectVisualProps {
  visualType: Project['visualType'];
  variant?: 'overview' | 'architecture' | 'telemetry';
  className?: string;
}

export function ProjectVisual({
  visualType,
  variant = 'overview',
  className = '',
}: ProjectVisualProps) {
  if (variant === 'architecture') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0B0B10] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="bg-grid-subtle absolute inset-0 opacity-40" />
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span className="uppercase tracking-widest text-cyan-300">
            SYSTEM ARCHITECTURE // {visualType.toUpperCase()}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5">
            DAG TOPOLOGY
          </span>
        </div>

        <div className="relative z-10 my-auto grid grid-cols-3 gap-3 items-center py-4">
          {[
            { title: 'Edge Ingress', sub: 'TLS / Auth / Rate', color: 'border-cyan-400/40 bg-cyan-500/10' },
            { title: 'Core Engine', sub: 'State & Streaming', color: 'border-indigo-400/50 bg-indigo-500/15' },
            { title: 'Storage Sync', sub: 'OLAP + Cache', color: 'border-emerald-400/40 bg-emerald-500/10' },
          ].map((node, i) => (
            <div key={node.title} className="relative flex flex-col items-center">
              <div
                className={`w-full rounded-xl border ${node.color} p-3 backdrop-blur-sm text-center`}
              >
                <div className="font-mono text-[9px] text-zinc-400 mb-1">0{i + 1}</div>
                <div className="font-display text-xs font-semibold text-white">
                  {node.title}
                </div>
                <div className="mt-1 text-[10px] text-zinc-400">{node.sub}</div>
              </div>
              {i < 2 && (
                <div className="hidden sm:block absolute -right-3 top-1/2 h-[1px] w-3 bg-gradient-to-r from-indigo-400 to-cyan-400" />
              )}
            </div>
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[10px] text-zinc-500">
          <span>PROTOCOL: SSE + BINARY FRAMES</span>
          <span className="text-emerald-400">● ZERO-COPY PIPELINE</span>
        </div>
      </div>
    );
  }

  if (variant === 'telemetry') {
    const bars = [42, 68, 54, 86, 74, 94, 62, 88, 96, 79, 91, 98];
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0B0B10] p-5 flex flex-col justify-between ${className}`}
      >
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
          <span className="uppercase tracking-widest text-indigo-300">
            TELEMETRY &amp; P99 BENCHMARKS
          </span>
          <span className="text-emerald-400">SLA 99.99%</span>
        </div>

        <div className="relative z-10 my-auto flex items-end gap-2 h-32 pt-4">
          {bars.map((val, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
              <div
                style={{ height: `${val}%` }}
                className="w-full rounded-t-md bg-gradient-to-t from-indigo-500/40 via-indigo-400/75 to-cyan-300/90 border-t border-cyan-200/60"
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/[0.08] pt-3 font-mono text-[10px]">
          <div>
            <div className="text-zinc-500">FRAME TIME</div>
            <div className="text-zinc-100 font-semibold">11.4 ms</div>
          </div>
          <div>
            <div className="text-zinc-500">CACHE HIT</div>
            <div className="text-cyan-300 font-semibold">94.8%</div>
          </div>
          <div>
            <div className="text-zinc-500">ERROR RATE</div>
            <div className="text-emerald-400 font-semibold">0.002%</div>
          </div>
        </div>
      </div>
    );
  }

  switch (visualType) {
    case 'aether-ml':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0B0B12] p-4 flex flex-col justify-between ${className}`}>
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />

          {/* Window Chrome */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              <span className="ml-2 font-mono text-[10px] text-zinc-400">
                trace://agent-run-9f41c
              </span>
            </div>
            <span className="rounded bg-indigo-500/20 border border-indigo-400/30 px-1.5 py-0.5 font-mono text-[9px] text-indigo-300">
              60 FPS
            </span>
          </div>

          {/* Flamegraph Spans */}
          <div className="relative z-10 my-3 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-16 font-mono text-[9px] text-zinc-500">orchestrator</span>
              <div className="h-5 flex-1 rounded bg-gradient-to-r from-indigo-500/70 to-indigo-400/40 border border-indigo-300/30 px-2 flex items-center justify-between">
                <span className="font-mono text-[9px] text-white">plan_execution</span>
                <span className="font-mono text-[9px] text-indigo-100">412ms</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pl-6">
              <span className="w-16 font-mono text-[9px] text-zinc-500">retriever</span>
              <div className="h-5 w-3/5 rounded bg-gradient-to-r from-cyan-500/60 to-cyan-400/30 border border-cyan-300/30 px-2 flex items-center justify-between">
                <span className="font-mono text-[9px] text-white">vector_topk</span>
                <span className="font-mono text-[9px] text-cyan-100">68ms</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pl-12">
              <span className="w-16 font-mono text-[9px] text-zinc-500">verifier</span>
              <div className="h-5 w-2/3 rounded bg-gradient-to-r from-violet-500/60 to-indigo-500/30 border border-violet-300/30 px-2 flex items-center justify-between">
                <span className="font-mono text-[9px] text-white">eval_guard</span>
                <span className="font-mono text-[9px] text-violet-100">114ms</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-zinc-400">
            <span>50,240 spans virtualized</span>
            <span className="text-emerald-400">PASS • 0.984 score</span>
          </div>
        </div>
      );

    case 'chronos-db':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#090E12] p-4 flex flex-col justify-between ${className}`}>
          <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <span className="font-mono text-[10px] text-cyan-300">
              chronos://mesh-us-west-2
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[9px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              34 REGIONS LIVE
            </span>
          </div>

          <div className="relative z-10 my-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="font-mono text-[9px] text-zinc-500">PRIMARY SHARD</div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                us-west-2a
              </div>
              <div className="mt-1 font-mono text-[10px] text-cyan-300">1.4s branch</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="font-mono text-[9px] text-zinc-500">REPLICA LAG</div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                4.2 ms
              </div>
              <div className="mt-1 font-mono text-[10px] text-emerald-400">SYNCED</div>
            </div>
          </div>

          <div className="relative z-10 rounded-lg border border-white/[0.07] bg-black/40 px-2.5 py-1.5 font-mono text-[9px] text-zinc-300 flex items-center justify-between">
            <span>$ chronos branch create feat/rag-idx</span>
            <span className="text-cyan-400">READY</span>
          </div>
        </div>
      );

    case 'kinetix-ui':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0D0A14] p-4 flex flex-col justify-between ${className}`}>
          <div className="absolute -left-8 top-0 h-44 w-44 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <span className="font-mono text-[10px] text-indigo-200">
              @kinetix/tokens v4.2
            </span>
            <span className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9px] text-zinc-300">
              WCAG AAA
            </span>
          </div>

          <div className="relative z-10 my-3 grid grid-cols-4 gap-2">
            {[
              'bg-indigo-500',
              'bg-cyan-400',
              'bg-fuchsia-500',
              'bg-zinc-200',
            ].map((swatch, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-2 flex flex-col gap-1.5"
              >
                <div className={`h-6 w-full rounded ${swatch}`} />
                <div className="h-1.5 w-3/4 rounded bg-white/20" />
              </div>
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-zinc-400">
            <span>64 Headless Primitives</span>
            <span className="text-indigo-300">14.2 KB gzip</span>
          </div>
        </div>
      );

    case 'verge-studio':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0B0A14] p-4 flex flex-col justify-between ${className}`}>
          <div className="bg-grid-subtle absolute inset-0 opacity-60" />
          <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <span className="font-mono text-[10px] text-violet-300">
              canvas://room-multiplayer
            </span>
            <span className="font-mono text-[9px] text-zinc-400">25 PEERS SYNCED</span>
          </div>

          <div className="relative z-10 my-3 flex items-center justify-between gap-2">
            <div className="rounded-lg border border-violet-400/40 bg-violet-500/15 px-2.5 py-2 font-mono text-[9px] text-violet-100">
              Prompt Node
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-violet-400 to-indigo-400" />
            <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-2 font-mono text-[9px] text-indigo-100">
              React Sandbox
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-indigo-400 to-cyan-400" />
            <div className="rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-2 font-mono text-[9px] text-cyan-100">
              Live UI
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-zinc-400">
            <span>CRDT: Yjs Binary Relay</span>
            <span className="text-cyan-300">18ms latency</span>
          </div>
        </div>
      );
  }
}
