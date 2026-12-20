import { Compass, Cpu, MapPin, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import {
  CountUp,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../motion/MotionPrimitives';

export function AboutSection() {
  const { about, profile } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-6 sm:px-10 mx-auto max-w-6xl"
    >
      <Reveal>
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-3">
            {about.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white leading-[1.1]">
            {about.heading}
          </h2>
        </div>
      </Reveal>

      {/* Asymmetric Bento Grid */}
      <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card 1: Bio & Engineering Philosophy (7 cols) */}
        <StaggerItem className="lg:col-span-7">
          <div className="glass-surface h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

            <div className="space-y-4 text-zinc-300 text-base leading-relaxed relative z-10">
              {about.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/[0.07] relative z-10">
              {about.principles.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                    <ShieldCheck className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </StaggerItem>

        {/* Card 2: Location & Telemetry Presence (5 cols) */}
        <StaggerItem className="lg:col-span-5">
          <div className="glass-surface h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="bg-grid-subtle absolute inset-0 opacity-40 pointer-events-none" />

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Base Operations
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-cyan-400" />
                  <span>{profile.location}</span>
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {profile.coordinates} • {profile.timezoneLabel}
                </p>
              </div>

              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <Compass className="h-5 w-5 text-indigo-300" />
              </span>
            </div>

            {/* Abstract Orbital Radar Graphic */}
            <div className="relative z-10 my-8 flex items-center justify-center">
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-indigo-400/20 bg-indigo-500/[0.04]">
                <div className="h-20 w-20 rounded-full border border-cyan-400/25 flex items-center justify-center">
                  <span className="relative flex h-3.5 w-3.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]" />
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs">
              <span className="text-zinc-400">Remote &amp; Hybrid Collaboration</span>
              <span className="font-mono text-emerald-400">UTC-08:00</span>
            </div>
          </div>
        </StaggerItem>

        {/* Card 3: Current Focus (5 cols) */}
        <StaggerItem className="lg:col-span-5">
          <div className="glass-surface h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>{about.currentFocus.title}</span>
                </span>
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
                  {about.currentFocus.badge}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                {about.currentFocus.description}
              </p>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap gap-2">
              {about.currentFocus.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </StaggerItem>

        {/* Card 4: Animated Count-Up Metrics Grid (7 cols) */}
        <StaggerItem className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            {about.stats.map((stat) => (
              <div
                key={stat.id}
                className="glass-surface rounded-2xl p-6 flex flex-col justify-between hover:border-white/[0.16] transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {stat.label}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/60 group-hover:bg-cyan-400 transition-colors" />
                </div>

                <div className="my-3 font-display text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-br from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>

                <p className="text-xs text-zinc-400">{stat.detail}</p>
              </div>
            ))}
          </div>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
