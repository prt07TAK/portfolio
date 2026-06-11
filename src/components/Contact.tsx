import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SITE } from "../lib/constants";

function GitHubIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.065 2.065 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Contact() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = marqueeRef.current;
      if (!el) return;
      gsap.to(el, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: marqueeRef },
  );

  const marqueeText = "BUILDING THE FUTURE • ".repeat(10);

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bg pb-8 pt-20 md:pb-12 md:pt-28"
      style={{
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(196,154,60,0.04) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(139,94,10,0.06) 0%, transparent 60%),
          hsl(var(--bg))
        `,
      }}
    >
      <div className="overflow-hidden py-8">
        <div ref={marqueeRef} className="flex w-max whitespace-nowrap">
          <span className="font-display text-[clamp(2rem,5vw,4rem)] uppercase tracking-widest text-stroke/40">
            {marqueeText}
          </span>
          <span className="font-display text-[clamp(2rem,5vw,4rem)] uppercase tracking-widest text-stroke/40">
            {marqueeText}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl text-text-primary md:text-5xl">
          Let's build <span className="font-display">something.</span>
        </h2>
        <p className="mt-4 text-sm text-muted">
          I'm open to fellowships, collaborations, and interesting problems.
        </p>
        <a
          href={`mailto:${SITE.email}`}
          className="accent-gradient-border mt-8 inline-flex rounded-full border border-stroke px-8 py-3.5 text-sm text-text-primary transition-colors"
        >
          {SITE.email} ↗
        </a>
        <p className="mt-4 text-xs text-muted">or call: {SITE.phone}</p>
      </div>

      <footer className="mx-auto mt-16 flex max-w-[1100px] flex-col items-center justify-between gap-4 border-t border-stroke px-6 pt-6 md:flex-row">
        <p className="text-xs text-muted">© 2026 {SITE.name}</p>
        <div className="flex items-center gap-4">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-text-primary"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-text-primary"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          Available — Open to opportunities
        </div>
      </footer>
    </section>
  );
}
