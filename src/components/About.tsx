import { motion } from "framer-motion";
import { SITE } from "../lib/constants";

export function About() {
  return (
    <section id="about" className="bg-bg py-20 md:py-28">
      <div className="mx-auto grid max-w-[1100px] items-center gap-16 px-6 md:grid-cols-2 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">About me</span>
          </div>
          <h2 className="mb-6 text-3xl text-text-primary md:text-4xl">
            I build things <span className="font-display">for real.</span>
          </h2>
          <div className="space-y-4 text-sm leading-relaxed text-muted">
            <p>
              I'm Pulkit. A first-year BTech student in CS and AI from Rajasthan who started
              shipping AI products before finishing my first semester. Most students my age are doing
              tutorials. I was building ReadScan, Sarthi, and Nexus — three real products,
              deployed, live, used.
            </p>
            <p>
              I grew up in Sujangarh, a small town in Churu district. No startup ecosystem, no
              senior mentors, no network. Just a laptop, a problem worth solving, and enough
              stubbornness to figure it out. I believe the best builders come from places where you
              have no choice but to be resourceful.
            </p>
            <p>
              Right now I'm working on turning ReadScan into physical infrastructure — a drone that
              autonomously surveys roads and feeds damage data into my AI pipeline. The goal isn't to
              be a good student. It's to build things that actually reach people.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary transition-colors hover:text-muted"
            >
              View my GitHub ↗
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary transition-colors hover:text-muted"
            >
              See my resume ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="rounded-3xl border border-stroke bg-surface p-6"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full p-[2px]"
              style={{
                background: "linear-gradient(90deg, var(--accent-from), var(--accent-to))",
              }}
            >
              <span className="flex h-full w-full items-center justify-center rounded-full bg-bg">
                <span className="font-display text-2xl text-text-primary">PR</span>
              </span>
            </div>
            <div>
              <p className="text-lg text-text-primary">{SITE.name}</p>
              <p className="text-sm text-muted">{SITE.location}</p>
            </div>
          </div>

          <div className="my-6 h-px bg-stroke" />

          <dl className="space-y-4 text-sm">
            {[
              ["Projects shipped", "3"],
              ["Currently building", "Drone prototype"],
              ["Based in", "Rajasthan, India"],
              ["Status", "Open to fellowships"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-text-primary">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex items-center gap-2 rounded-full border border-stroke bg-bg/50 px-4 py-2 text-xs text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Available for Polaris Fellowship 2026
          </div>
        </motion.div>
      </div>
    </section>
  );
}
