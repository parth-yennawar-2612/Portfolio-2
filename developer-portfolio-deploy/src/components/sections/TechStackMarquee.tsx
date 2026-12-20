import {
  Boxes,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_DATA, type TechItem } from '../../data/portfolio';
import { Reveal } from '../motion/MotionPrimitives';

const ICON_MAP = {
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Database,
  Cloud,
  Terminal,
  Workflow,
  Boxes,
  Braces,
  Globe,
  Gauge,
  Shield,
  Palette,
  GitBranch,
  Zap,
};

function TechPill({ item }: { item: TechItem }) {
  const Icon = ICON_MAP[item.iconName];

  return (
    <div
      className="group/pill flex shrink-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 backdrop-blur-md transition-all duration-300 hover:border-indigo-400/50 hover:bg-white/[0.07] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(99,102,241,0.18)]"
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0D0D12] transition-transform duration-300 group-hover/pill:scale-110"
        style={{ color: item.accent }}
      >
        <Icon className="h-4 w-4" />
      </span>
      <div className="pr-1">
        <div className="font-display text-sm font-semibold text-zinc-100 group-hover/pill:text-white transition-colors">
          {item.name}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 group-hover/pill:text-zinc-300 transition-colors">
          {item.category}
        </div>
      </div>
    </div>
  );
}

export function TechStackMarquee() {
  const { techStack } = PORTFOLIO_DATA;

  return (
    <section id="stack" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 mb-12">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-3">
                {techStack.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
                {techStack.heading}
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-400">
              Hover any row to pause &amp; inspect
            </p>
          </div>
        </Reveal>
      </div>

      {/* Marquee Container with Gradient Edge Masks */}
      <div className="relative marquee-group space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#09090B] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#09090B] to-transparent"
        />

        {/* Row 1: Leftward */}
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee-left pr-4">
            {[...techStack.rowOne, ...techStack.rowOne].map((item, idx) => (
              <TechPill key={`r1-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee-right pr-4">
            {[...techStack.rowTwo, ...techStack.rowTwo].map((item, idx) => (
              <TechPill key={`r2-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
