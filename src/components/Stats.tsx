import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "../lib/constants";
import { SectionHeader } from "./SectionHeader";

function CountUp({ value, display }: { value: number | null; display: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || value === null) return;
    const duration = 1500;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(progress * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-6xl text-text-primary/90 md:text-8xl">
      {value === null ? display : count}
    </span>
  );
}

export function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[900px] px-6">
        <SectionHeader
          eyebrow="Impact"
          title={
            <>
              By the <span className="font-display">numbers</span>
            </>
          }
        />

        <div className="grid gap-8 md:grid-cols-3">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {i > 0 && (
                <div className="absolute -left-4 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-stroke md:block" />
              )}
              <CountUp value={stat.value} display={stat.display} />
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
