import { motion } from "framer-motion";
import { BLOG_ENTRIES } from "../lib/constants";
import { SectionHeader } from "./SectionHeader";

export function Blog() {
  return (
    <section id="blog" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Writing"
          title={
            <>
              Recent <span className="font-display">thoughts</span>
            </>
          }
          subtitle="Ideas, learnings, and things I'm figuring out as I build."
        />

        <div className="space-y-4">
          {BLOG_ENTRIES.map((entry, i) => (
            <motion.article
              key={entry.num}
              className="flex cursor-pointer items-center gap-4 rounded-[40px] border border-stroke bg-surface/30 p-4 transition-colors hover:border-stroke/80 hover:bg-surface sm:rounded-full sm:gap-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stroke bg-bg text-xs text-muted">
                {entry.num}
              </span>
              <h3 className="flex-1 text-sm text-text-primary">{entry.title}</h3>
              <div className="hidden shrink-0 text-right text-xs text-muted sm:block">
                <p>{entry.readTime}</p>
                <p>{entry.date}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
