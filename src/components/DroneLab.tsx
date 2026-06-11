import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "../lib/constants";

gsap.registerPlugin(ScrollTrigger);

const SPECS = [
  "Computer vision: ReadScan AI model (deployed)",
  "Flight: Autonomous survey route",
  "Camera: Real-time feed → AI pipeline",
  "Output: Pothole coordinates + severity map",
  "Status: Prototype in progress",
];

function DroneSVG() {
  return (
    <svg viewBox="0 0 200 200" className="mx-auto h-48 w-48 md:h-56 md:w-56" fill="none">
      <ellipse cx="100" cy="100" rx="70" ry="70" stroke="rgba(196,154,60,0.15)" strokeWidth="1" />
      <line x1="30" y1="100" x2="170" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <line x1="100" y1="30" x2="100" y2="170" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <circle cx="50" cy="50" r="18" stroke="rgba(196,154,60,0.4)" strokeWidth="1.5" />
      <circle cx="150" cy="50" r="18" stroke="rgba(196,154,60,0.4)" strokeWidth="1.5" />
      <circle cx="50" cy="150" r="18" stroke="rgba(196,154,60,0.4)" strokeWidth="1.5" />
      <circle cx="150" cy="150" r="18" stroke="rgba(196,154,60,0.4)" strokeWidth="1.5" />
      <rect x="75" y="85" width="50" height="30" rx="4" fill="hsl(0 0% 12%)" stroke="rgba(196,154,60,0.5)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="8" fill="rgba(196,154,60,0.3)" stroke="#C49A3C" strokeWidth="1" />
      <line x1="50" y1="50" x2="75" y2="90" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <line x1="150" y1="50" x2="125" y2="90" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <line x1="50" y1="150" x2="75" y2="110" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <line x1="150" y1="150" x2="125" y2="110" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
    </svg>
  );
}

export function DroneLab() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const rings = gsap.utils.toArray<HTMLElement>(".radar-ring");
      rings.forEach((ring, i) => {
        gsap.fromTo(
          ring,
          { scale: 0.6, opacity: 0.5 },
          {
            scale: 1.8,
            opacity: 0,
            duration: 2,
            repeat: -1,
            delay: i * 0.6,
            ease: "power1.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      gsap.from(".hud-line", {
        opacity: 0,
        x: -10,
        duration: 0.4,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="drone" ref={sectionRef} className="bg-bg py-20 md:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 md:grid-cols-2">
        <div className="relative rounded-3xl border border-stroke bg-surface p-8">
          <div className="relative flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="radar-ring pointer-events-none absolute h-40 w-40 rounded-full border border-accent-from/30 md:h-48 md:w-48"
                style={{ animationDelay: `${i * 0.6}s` }}
              />
            ))}
            <DroneSVG />
          </div>

          <div className="mt-8 space-y-2 font-mono text-xs">
            {[
              "Altitude: --",
              "Camera: Active",
              "AI Model: Running",
              "Road Scan: ON",
            ].map((line, i) => (
              <p key={line} className="hud-line text-accent-from">
                {">"} {line}
                {i === 3 && <span className="animate-blink ml-0.5">_</span>}
              </p>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">
            Live project — in development
          </p>
          <h2 className="mb-6 text-3xl text-text-primary md:text-4xl">
            <span className="font-display">ReadScan</span> Drone Prototype
          </h2>
          <p className="mb-8 text-sm leading-relaxed text-muted">
            Most road-safety AI lives in a browser. I'm building the hardware layer. A drone that
            flies autonomously over roads, captures footage in real time, and feeds it directly into
            ReadScan's computer vision pipeline. No human needed to take photos. Just deploy, fly,
            detect, report.
          </p>
          <ul className="mb-8 space-y-2 font-mono text-xs text-muted">
            {SPECS.map((spec) => (
              <li key={spec}>→ {spec}</li>
            ))}
          </ul>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-gradient-border inline-flex rounded-full border border-stroke px-6 py-3 text-sm text-text-primary"
          >
            Follow the build on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
