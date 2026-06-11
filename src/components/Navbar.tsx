import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "../lib/constants";
import { scrollToSection } from "../lib/scroll";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);

      const sections = ["home", "projects", "services", "contact"];
      const scrollPos = window.scrollY + 200;
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <div
        className={`inline-flex max-w-full items-center rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition-shadow ${
          scrolled ? "shadow-md shadow-black/20" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => scrollToSection("#home")}
          className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-[2px] transition-transform hover:scale-110"
          style={{
            background: "linear-gradient(90deg, var(--accent-from), var(--accent-to))",
          }}
          aria-label="Home"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-bg">
            <span className="font-display text-[13px] text-text-primary">PR</span>
          </span>
        </button>

        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <div className="flex items-center gap-0.5 overflow-x-auto">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollToSection(link.href)}
              className={`shrink-0 rounded-full px-2 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                active === link.href
                  ? "bg-stroke/50 text-text-primary"
                  : "text-muted hover:bg-stroke/50 hover:text-text-primary"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <a
          href={`mailto:${SITE.email}`}
          className="accent-gradient-border shrink-0 rounded-full px-2.5 py-1.5 text-xs text-text-primary transition-colors sm:px-4 sm:py-2 sm:text-sm"
        >
          <span className="hidden sm:inline">Hire me ↗</span>
          <span className="sm:hidden">↗</span>
        </a>
      </div>
    </nav>
  );
}
