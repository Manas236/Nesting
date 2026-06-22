import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export interface Stat {
  value: number;
  label: string;
  suffix?: string;
  /** Use a literal string instead of counting (e.g. a year like "2016"). */
  display?: string;
}
interface Props {
  stats: Stat[];
}

function CountUp({ value, suffix = "", label, display }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (display) return;
    if (!inView || reduce) {
      setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value, display]);

  return (
    // flex-col-reverse keeps DOM order dt→dd (valid) while showing the value on top.
    <div ref={ref} className="flex flex-col-reverse text-center">
      <dt className="mt-2 text-sm font-medium text-ink-600">{label}</dt>
      <dd className="font-heading text-4xl font-semibold text-ink-900 sm:text-5xl">
        {display ?? `${n}${suffix}`}
      </dd>
    </div>
  );
}

/** Row of count-up statistics. Only ever fed real numbers. */
export default function StatCounter({ stats }: Props) {
  return (
    <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
      {stats.map((s) => (
        <CountUp key={s.label} {...s} />
      ))}
    </dl>
  );
}
