import { motion } from "framer-motion";
import { SERVICES } from "../lib/constants";
import { SectionHeader } from "./SectionHeader";

function ServiceIcon({ type }: { type: string }) {
  if (type === "brain") {
    return (
      <svg className="h-8 w-8 text-accent-from" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4c-2 0-3.5 1.5-4 3.5C6.5 6.5 5 8 5 10c0 2 1.5 3.5 3 4.5M12 4c2 0 3.5 1.5 4 3.5C17.5 6.5 19 8 19 10c0 2-1.5 3.5-3 4.5M12 4v16M8 12h8M9 16h6" />
        <circle cx="9" cy="9" r="1" fill="currentColor" />
        <circle cx="15" cy="9" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (type === "code") {
    return (
      <svg className="h-8 w-8 text-accent-from" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
      </svg>
    );
  }
  return (
    <svg className="h-8 w-8 text-accent-from" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z" />
    </svg>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-surface/30 py-20 md:py-28">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Services"
          title={
            <>
              What I <span className="font-display">offer</span>
            </>
          }
          subtitle="Services I provide as an independent AI builder and developer."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.title}
              className="accent-gradient-border group relative rounded-2xl border border-stroke bg-surface p-6 transition-transform hover:scale-[1.02]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ServiceIcon type={service.icon} />
              <h3 className="mt-4 text-lg text-text-primary">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-muted">
                    <span className="h-1 w-1 rounded-full bg-accent-from" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
