import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { EASE_PREMIUM, Reveal } from '../motion/MotionPrimitives';

export function ExperienceTimeline() {
  const { experience } = PORTFOLIO_DATA;
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 px-6 sm:px-10 mx-auto max-w-5xl"
    >
      <Reveal>
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-3">
            04 / EXPERIENCE &amp; EDUCATION
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white">
            A trajectory of craft &amp; systems leadership.
          </h2>
        </div>
      </Reveal>

      <div ref={containerRef} className="relative pl-8 sm:pl-12">
        {/* Static Track */}
        <div
          aria-hidden="true"
          className="absolute left-3 sm:left-4 top-2 bottom-4 w-[2px] rounded-full bg-white/[0.08]"
        />

        {/* Scroll-Linked Animated Progress Line */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? { scaleY: 1 }
              : { scaleY, transformOrigin: 'top' }
          }
          className="absolute left-3 sm:left-4 top-2 bottom-4 w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-cyan-400 to-indigo-400 shadow-[0_0_16px_rgba(34,211,238,0.5)]"
        />

        <div className="space-y-8">
          {experience.map((item, idx) => {
            const isWork = item.type === 'work';
            const Icon = isWork ? Briefcase : GraduationCap;

            return (
              <motion.article
                key={item.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: EASE_PREMIUM,
                }}
                className="relative"
              >
                {/* Node Indicator */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-8 sm:-left-12 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border ${
                    idx === 0
                      ? 'border-cyan-400/60 bg-[#0D131A] text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.4)]'
                      : 'border-white/15 bg-[#0D0D12] text-indigo-300'
                  }`}
                >
                  <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </div>

                {/* Experience Card */}
                <div className="glass-surface rounded-2xl p-6 sm:p-7 hover:border-white/[0.15] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-medium text-cyan-300">
                        {item.period}
                      </span>
                      <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {isWork ? 'Experience' : 'Education'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 font-medium text-indigo-300">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-zinc-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
