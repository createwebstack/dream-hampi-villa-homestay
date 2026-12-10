import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className = '', delay = 0 }: ImageRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{
        opacity: 1,
        scale: 1,
        transition: { duration: 0.75, delay, ease: LUXURY_EASE },
      }}
      whileHover={{ y: -8, scale: 1.015 }}
      whileTap={{ y: -3, scale: 0.99 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.26, ease: LUXURY_EASE }}
      className={`group overflow-hidden transition-shadow duration-300 will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxHeroMediaProps {
  children: ReactNode;
  className?: string;
}

export function ParallaxHeroMedia({ children, className = '' }: ParallaxHeroMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {prefersReduced ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div style={{ y }} className="h-[112%] w-full -top-[6%] relative will-change-transform">
          {children}
        </motion.div>
      )}
    </div>
  );
}

interface PageTransitionProps {
  children: ReactNode;
  pageKey: string;
}

export function PageTransition({ children, pageKey }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      key={pageKey}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}
