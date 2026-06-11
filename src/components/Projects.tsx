import { PROJECTS, SITE } from "../lib/constants";
import { SectionHeader } from "./SectionHeader";

const accentStyles: Record<string, string> = {
  amber: "from-amber-500/20 via-amber-900/10 to-bg",
  blue: "from-blue-500/20 via-blue-900/10 to-bg",
  purple: "from-purple-500/20 via-purple-900/10 to-bg",
};

function ProjectPattern({ accent }: { accent: string }) {
  if (accent === "amber") {
    return (
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="road-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(196,154,60,0.15)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#road-grid)" />
        <line x1="0" y1="200" x2="400" y2="180" stroke="rgba(196,154,60,0.3)" strokeWidth="2" />
        <line x1="0" y1="220" x2="400" y2="200" stroke="rgba(196,154,60,0.2)" strokeWidth="1" />
      </svg>
    );
  }
  if (accent === "blue") {
    return (
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-32 w-32 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-24 w-24 rounded-full bg-cyan-500/15 blur-2xl" />
      </div>
    );
  }
  return (
    <div className="absolute inset-0 opacity-30">
      <div className="absolute left-1/3 top-1/3 h-28 w-28 rotate-45 border border-purple-500/20" />
      <div className="absolute bottom-1/3 right-1/4 h-20 w-20 rounded-full border border-purple-400/15" />
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Portfolio"
          title={
            <>
              Featured <span className="font-display">projects</span>
            </>
          }
          subtitle="Things I've built from scratch — designed, coded, deployed, and actively improving."
          action={
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-gradient-border hidden rounded-full border border-stroke px-5 py-2.5 text-sm text-text-primary md:inline-flex"
            >
              View GitHub ↗
            </a>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {PROJECTS.map((project) => {
            const colClass = project.colSpan === 7 ? "md:col-span-7" : "md:col-span-5";
            const aspectClass = project.colSpan === 7 ? "aspect-[4/3]" : "aspect-square";

            const card = (
              <article
                className={`group relative h-full cursor-pointer overflow-hidden rounded-3xl border border-stroke bg-surface ${aspectClass}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${accentStyles[project.accent]}`}
                />
                <ProjectPattern accent={project.accent} />
                <div className="halftone-overlay absolute inset-0" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover:opacity-100">
                  <div className="bg-bg/70 rounded-2xl p-5">
                    <p className="text-xs uppercase tracking-wider text-muted">{project.subtitle}</p>
                    <h3 className="mt-1 text-xl text-text-primary">{project.title}</h3>
                    <p className="mt-2 text-sm text-muted">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-stroke bg-bg/80 px-2.5 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {"status" in project && project.status && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-amber-400">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
                        {project.status}
                      </div>
                    )}
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div className="opacity-100 transition-opacity group-hover:opacity-0">
                    <p className="text-xs text-muted">{project.subtitle}</p>
                    <h3 className="text-lg text-text-primary">{project.title}</h3>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <span
                    className="accent-gradient-border rounded-full border border-stroke/50 bg-bg/90 px-5 py-2.5 text-sm text-text-primary backdrop-blur-sm"
                  >
                    View — <span className="font-display">{project.title}</span>
                  </span>
                </div>
              </article>
            );

            if ("liveUrl" in project && project.liveUrl) {
              return (
                <a
                  key={project.id}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block ${colClass}`}
                >
                  {card}
                </a>
              );
            }

            return (
              <div key={project.id} className={colClass}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
