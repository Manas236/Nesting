import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// Shared organic ease-out curve. Typed as a 4-tuple so Motion accepts it as a
// cubic-bezier easing rather than a plain number[].
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  /** Stagger helper: delay the entrance, in seconds. */
  delay?: number;
  /** Distance (px) the element travels up into place. */
  y?: number;
  className?: string;
  /** Render as something other than a div (e.g. "li", "section"). */
  as?: "div" | "section" | "li" | "article" | "span";
}

/**
 * Gentle fade-up-on-scroll wrapper used across the site. Animation is fully
 * gated behind prefers-reduced-motion: when reduced motion is requested the
 * content renders immediately in its final state with no transform.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </MotionTag>
  );
}
