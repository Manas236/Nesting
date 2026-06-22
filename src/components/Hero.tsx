import { motion, useReducedMotion } from "motion/react";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Props {
  eyebrow: string;
  title: string;
  /** Rendered in lime on its own line after the title. */
  highlight: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-[0_18px_40px_-16px_rgb(27_26_22/0.16)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Above-the-fold home hero (hydrated client:load). Content fades up with a
 * gentle stagger; the whole sequence is skipped under reduced-motion.
 */
export default function Hero({
  eyebrow,
  title,
  highlight,
  subtitle,
  imageSrc,
  imageAlt,
}: Props) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: reduce ? 0 : 0.1 },
    },
  };
  const item = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
      };

  return (
    <section className="container-page pt-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-card shadow-soft">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        {/* legibility overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink-900/80 via-ink-900/55 to-ink-900/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent"
          aria-hidden="true"
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative max-w-2xl px-6 py-16 text-cream-50 sm:px-12 sm:py-24 lg:py-28"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full bg-cream-50/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cream-50 ring-1 ring-cream-50/25 backdrop-blur-sm"
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 font-heading text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl"
          >
            {title}
            <span className="mt-1 block text-brass-500">{highlight}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream-50/90 sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a
              href="/projects"
              className={`${btn} bg-pine-700 text-cream-50 hover:bg-pine-600`}
            >
              Explore projects
            </a>
            <a
              href="/contact"
              className={`${btn} bg-cream-50/10 text-cream-50 ring-1 ring-inset ring-cream-50/40 backdrop-blur-sm hover:bg-cream-50 hover:text-ink-900`}
            >
              Enquire
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-50/85"
          >
            {["Clear-title homes", "Timely possession", "Backed by K.D. Construction"].map(
              (label) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass-500" aria-hidden="true" />
                  {label}
                </li>
              ),
            )}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
