import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ROLES, SITE } from "../lib/constants";
import { scrollToSection } from "../lib/scroll";
import { Navbar } from "./Navbar";

interface HeroProps {
  animate: boolean;
}

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 17) % 84)}%`,
  top: `${10 + ((i * 23) % 75)}%`,
  delay: `${(i % 5) * 0.8}s`,
  size: i % 3 === 0 ? 3 : 2,
}));

export function Hero({ animate }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      if (!animate) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".name-reveal", { opacity: 0, y: 50, duration: 1.2, delay: 0.1 }).from(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20, duration: 1, stagger: 0.1, delay: 0.3 },
        0,
      );
    },
    { dependencies: [animate] },
  );

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(196,154,60,0.04) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(139,94,10,0.06) 0%, transparent 60%),
          hsl(var(--bg))
        `,
      }}
    >
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="animate-float absolute rounded-full bg-text-primary opacity-[0.15]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-bg/20" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <Navbar />

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 text-center md:pt-32">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted">
          Building from Rajasthan, India
        </p>

        <h1 className="name-reveal font-display mb-6 text-6xl leading-[0.9] tracking-tight text-text-primary md:text-8xl lg:text-9xl">
          {SITE.name}
        </h1>

        <p className="blur-in mb-8 text-base text-muted md:text-lg">
          A{" "}
          <span key={roleIndex} className="animate-role-fade-in font-display inline-block text-text-primary">
            {ROLES[roleIndex]}
          </span>{" "}
          who builds things that matter.
        </p>

        <p className="blur-in mx-auto mb-12 max-w-lg text-sm text-muted md:text-base">
          I'm a first-year CS + AI student who doesn't wait for permission to build. Three live
          products. A drone in the works. A long way to go.
        </p>

        <div className="blur-in mb-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("#projects")}
            className="accent-gradient-border rounded-full bg-text-primary px-7 py-3.5 text-sm text-bg transition-transform hover:scale-105 hover:bg-bg hover:text-text-primary"
          >
            See my work
          </button>
          <a
            href={`mailto:${SITE.email}`}
            className="accent-gradient-border rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-sm text-text-primary transition-transform hover:scale-105"
          >
            Get in touch
          </a>
        </div>

        <div className="blur-in flex flex-wrap items-center justify-center gap-3">
          {["3 Live Projects", "2 Cities", "1 Mission"].map((stat) => (
            <span
              key={stat}
              className="rounded-full border border-stroke px-3 py-1 text-xs text-muted"
            >
              {stat}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-stroke">
          <div className="accent-gradient absolute left-0 top-0 h-4 w-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
