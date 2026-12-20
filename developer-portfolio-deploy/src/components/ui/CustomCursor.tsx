import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  AnimatePresence,
} from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'project';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.45 });

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.2 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateSupport = () => {
      const fine = mediaQuery.matches;
      setEnabled(fine);
      if (fine) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };

    updateSupport();
    mediaQuery.addEventListener('change', updateSupport);

    return () => {
      mediaQuery.removeEventListener('change', updateSupport);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectTrigger = target.closest('[data-cursor="project"]') as HTMLElement | null;
      if (projectTrigger) {
        setVariant('project');
        setCursorLabel(projectTrigger.dataset.cursorLabel || 'Inspect');
        return;
      }

      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="pointer"]'
      );
      if (interactive) {
        setVariant('pointer');
        setCursorLabel('');
        return;
      }

      setVariant('default');
      setCursorLabel('');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled || prefersReducedMotion) return null;

  const ringWidth = variant === 'project' ? 84 : variant === 'pointer' ? 44 : 28;
  const ringHeight = variant === 'project' ? 34 : variant === 'pointer' ? 44 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Outer morphing magnetic ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: ringWidth,
          height: ringHeight,
          scale: isPressed ? 0.88 : 1,
          backgroundColor:
            variant === 'project'
              ? 'rgba(99, 102, 241, 0.92)'
              : variant === 'pointer'
                ? 'rgba(129, 140, 248, 0.14)'
                : 'rgba(255, 255, 255, 0.02)',
          borderColor:
            variant === 'project'
              ? 'rgba(165, 180, 252, 0.9)'
              : variant === 'pointer'
                ? 'rgba(129, 140, 248, 0.65)'
                : 'rgba(255, 255, 255, 0.28)',
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 26,
        }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-xs shadow-[0_0_24px_rgba(99,102,241,0.22)]"
      >
        <AnimatePresence mode="wait">
          {variant === 'project' && (
            <motion.span
              key={cursorLabel}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15 }}
              className="font-mono text-[10px] font-medium tracking-wider uppercase text-white select-none"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precision center dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && variant !== 'project' ? 1 : 0,
          scale: variant === 'pointer' ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-cyan-300"
      />
    </div>
  );
}
