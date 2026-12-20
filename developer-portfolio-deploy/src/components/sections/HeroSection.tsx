import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import {
  EASE_PREMIUM,
  Magnetic,
  TextReveal,
} from '../motion/MotionPrimitives';

export function HeroSection() {
  const { profile } = PORTFOLIO_DATA;
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.6 });

  const radialGlow = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgba(99, 102, 241, 0.16), rgba(34, 211, 238, 0.06) 42%, transparent 72%)`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(rect.width * 0.55);
    mouseY.set(rect.height * 0.42);
  }, [mouseX, mouseY]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden pt-28 pb-10 px-6 sm:px-10"
    >
      {/* Ambient architectural background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid-subtle absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
        <div className="absolute -top-36 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-b from-indigo-500/15 via-cyan-500/5 to-transparent blur-3xl" />
        {!prefersReducedMotion && (
          <motion.div
            style={{ background: radialGlow }}
            className="absolute inset-0 transition-opacity duration-500"
          />
        )}
      </div>

      <div aria-hidden="true" className="h-4" />

      {/* Center Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl py-8">
        {/* Top Metadata & Availability Badge */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_PREMIUM }}
          className="mb-8 flex flex-wrap items-center gap-3"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] font-medium text-emerald-300">
              {profile.availability.label}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span className="font-mono text-[11px] text-zinc-300">
              {profile.role}
            </span>
          </div>
        </motion.div>

        {/* Main Staggered Headline */}
        <h1 className="font-display text-[clamp(2.5rem,6.5vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white max-w-5xl">
          <TextReveal
            text={profile.headline}
            delay={0.14}
            highlightWords={['intelligence', 'effortless.']}
          />
        </h1>

        {/* Intro Paragraph */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.45, ease: EASE_PREMIUM }}
          className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-400"
        >
          I&apos;m <span className="text-zinc-100 font-medium">{profile.name}</span> —{' '}
          {profile.subheadline}
        </motion.p>

        {/* Magnetic CTAs */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.58, ease: EASE_PREMIUM }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-indigo-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(99,102,241,0.38)] hover:shadow-[0_0_44px_rgba(34,211,238,0.45)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>View Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Magnetic>

          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-zinc-100 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.08] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Mail className="h-4 w-4 text-zinc-400 group-hover:text-cyan-300 transition-colors" />
              <span>Get in Touch</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator & Coordinates */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.72 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between border-t border-white/[0.07] pt-5"
      >
        <div className="hidden sm:flex items-center gap-3 font-mono text-[11px] text-zinc-500">
          <span className="text-zinc-400">{profile.location}</span>
          <span>/</span>
          <span>{profile.coordinates}</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="mx-auto sm:mx-0 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400 hover:text-white transition-colors group"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] group-hover:border-indigo-400/50"
          >
            <ArrowDown className="h-3 w-3 text-cyan-300" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
