import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { EASE_PREMIUM } from '../motion/MotionPrimitives';

export function FloatingNavbar() {
  const { navLinks, profile } = PORTFOLIO_DATA;
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);

    if (mobileOpen) {
      setHidden(false);
      return;
    }

    if (latest > 110 && latest > previous + 4) {
      setHidden(true);
    } else if (latest < previous - 4 || latest <= 80) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navLinks]);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{
          y: hidden ? -100 : 0,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE_PREMIUM }}
        className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto flex items-center justify-between gap-2 rounded-full px-2.5 py-2 transition-all duration-300 ${
            scrolled
              ? 'bg-[#0D0D11]/85 backdrop-blur-xl border border-white/[0.1] shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
              : 'bg-[#0D0D11]/60 backdrop-blur-md border border-white/[0.08]'
          }`}
        >
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleNavigate('hero')}
            className="flex items-center gap-2.5 rounded-full pl-2 pr-3 py-1 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/30 to-cyan-400/20 border border-white/15 font-display text-xs font-bold tracking-tight text-white">
              {profile.initials}
            </span>
            <span className="hidden sm:inline-block font-display text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
              {profile.name}
            </span>
          </button>

          {/* Desktop Links with layoutId active indicator */}
          <ul className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:brightness-110 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08] transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_PREMIUM }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl bg-[#0D0D11]/95 backdrop-blur-xl border border-white/[0.1] p-4 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(link.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-indigo-500/15 text-white border border-indigo-400/30'
                          : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
