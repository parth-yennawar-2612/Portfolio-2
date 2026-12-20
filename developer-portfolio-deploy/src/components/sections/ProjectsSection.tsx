import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type Project,
  type ProjectCategory,
} from '../../data/portfolio';
import { EASE_PREMIUM, Reveal } from '../motion/MotionPrimitives';
import { CaseStudyModal } from '../ui/CaseStudyModal';
import { ProjectVisual } from '../ui/ProjectVisual';

const CATEGORIES: ProjectCategory[] = ['All', 'Web Apps', 'AI/ML', 'Design'];

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 260,
    damping: 26,
  });

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${px}px ${py}px, rgba(99, 102, 241, 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.article
      layout
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: EASE_PREMIUM }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        role="button"
        tabIndex={0}
        data-cursor="project"
        data-cursor-label="Case Study"
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative h-full rounded-2xl border border-white/[0.09] bg-[#0D0D11]/90 p-5 sm:p-6 transition-colors duration-300 hover:border-indigo-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 flex flex-col justify-between overflow-hidden"
      >
        {/* Dynamic Cursor Spotlight */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        <div>
          {/* Top Metadata */}
          <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-indigo-400">
                {project.index}
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                {project.category}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300">
              <Sparkles className="h-3 w-3" />
              <span>{project.featuredMetric}</span>
            </span>
          </div>

          {/* Interactive Visual Preview */}
          <div className="relative z-10 h-48 sm:h-52 w-full overflow-hidden rounded-xl border border-white/[0.08] mb-5 transition-transform duration-500 group-hover:scale-[1.015]">
            <ProjectVisual visualType={project.visualType} variant="overview" />
          </div>

          {/* Title & Description */}
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
                {project.title}
              </h3>
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 group-hover:border-indigo-400/50 group-hover:bg-indigo-500/20 group-hover:text-white transition-all">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <p className="mt-1 font-mono text-xs text-zinc-400">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {project.description}
            </p>
          </div>
        </div>

        {/* Footer Tags & External Links */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live preview`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-6 sm:px-10 mx-auto max-w-6xl"
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-3">
              03 / SELECTED WORK
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white">
              Systems &amp; products built to scale.
            </h2>
          </div>

          {/* Animated Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isSelected ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/85 to-cyan-500/75 shadow-[0_0_20px_rgba(99,102,241,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Animated Filterable Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
