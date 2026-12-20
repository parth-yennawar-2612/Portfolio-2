import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import type { Project } from '../../data/portfolio';
import { EASE_PREMIUM } from '../motion/MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  useEffect(() => {
    setActiveSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Drawer / Modal Panel */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 32, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE_PREMIUM }}
            className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/[0.12] bg-[#0B0B0F] shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0B0B0F]/90 px-6 py-4 backdrop-blur-xl">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-indigo-400">
                  {project.index}
                </span>
                <span className="h-3 w-[1px] bg-white/15" />
                <span className="truncate font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {project.category} • {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-zinc-200 hover:bg-white/[0.08] transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Source</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white hover:brightness-110 transition-all"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/[0.1] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Title & Role */}
              <div>
                <p className="font-mono text-xs text-cyan-300 mb-2">
                  {project.role}
                </p>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-base text-zinc-400">
                  {project.subtitle}
                </p>
              </div>

              {/* Interactive Gallery Preview */}
              <div className="rounded-2xl border border-white/[0.09] bg-[#07070A] overflow-hidden">
                <div className="h-64 sm:h-72 w-full">
                  <ProjectVisual
                    visualType={project.visualType}
                    variant={project.caseStudy.gallery[activeSlideIdx]?.variant ?? 'overview'}
                  />
                </div>

                <div className="border-t border-white/[0.08] bg-white/[0.02] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="font-display text-sm font-semibold text-white">
                      {project.caseStudy.gallery[activeSlideIdx]?.title}
                    </div>
                    <p className="text-xs text-zinc-400">
                      {project.caseStudy.gallery[activeSlideIdx]?.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.caseStudy.gallery.map((slide, idx) => {
                      const active = idx === activeSlideIdx;
                      return (
                        <button
                          key={slide.title}
                          type="button"
                          onClick={() => setActiveSlideIdx(idx)}
                          className={`rounded-lg px-3 py-1.5 font-mono text-[11px] capitalize transition-all ${
                            active
                              ? 'bg-indigo-500/25 text-indigo-200 border border-indigo-400/40'
                              : 'bg-white/[0.03] text-zinc-400 border border-white/[0.06] hover:text-white'
                          }`}
                        >
                          {slide.variant}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Key Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.caseStudy.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-white">
                      {metric.value}
                    </div>
                    {metric.delta && (
                      <div className="mt-1 font-mono text-[10px] text-cyan-300">
                        {metric.delta}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-rose-300/90 mb-2">
                    01 / The Problem
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-300/90 mb-2">
                    02 / The Solution
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              {/* Architecture Highlights */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-indigo-300">
                  <Layers className="h-4 w-4" />
                  <span>Architecture Highlights</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.caseStudy.architecture.map((arch) => (
                    <div
                      key={arch.layer}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4"
                    >
                      <div className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                        <Cpu className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                        <span>{arch.layer}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {arch.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Measurable Impact */}
              <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-indigo-500/[0.06] to-cyan-500/[0.03] p-5 sm:p-6">
                <div className="font-mono text-xs uppercase tracking-widest text-cyan-300 mb-3">
                  Measured Outcomes &amp; Impact
                </div>
                <ul className="space-y-2.5">
                  {project.caseStudy.impact.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 hover:text-cyan-200"
                  >
                    <span>Launch deployment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
