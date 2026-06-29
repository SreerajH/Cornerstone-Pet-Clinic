import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Services() {
  const left = clinic.services.filter((_, i) => i % 2 === 0);
  const right = clinic.services.filter((_, i) => i % 2 !== 0);

  return (
    <section id="services" className="py-20 px-5 sm:px-8 bg-bg">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-body text-xs font-semibold tracking-widest text-clay uppercase mb-3">
            Services
          </p>
          <h2 className="font-display font-semibold text-ink text-3xl sm:text-4xl leading-tight tracking-tight mb-12">
            What we treat
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-12">
          {/* Left column */}
          <div>
            {left.map((service, i) => (
              <Reveal key={service.name} delay={i * 0.08}>
                <div className="py-6 border-t border-soft first:border-t-0">
                  <p className="font-display font-medium text-ink text-[17px] mb-1">
                    {service.name}
                  </p>
                  <p className="font-body text-sm text-ink-muted leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right column — offset by one */}
          <div className="mt-0 md:mt-12">
            {right.map((service, i) => (
              <Reveal key={service.name} delay={i * 0.08 + 0.04}>
                <div className="py-6 border-t border-soft first:border-t-0">
                  <p className="font-display font-medium text-ink text-[17px] mb-1">
                    {service.name}
                  </p>
                  <p className="font-body text-sm text-ink-muted leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 pt-8 border-t border-soft">
            <p className="font-body text-sm text-ink-muted mb-4">
              Have a question about a condition not listed? Message us directly.
            </p>
            <a
              href={`https://wa.me/918297397702?text=Hi%2C%20I%27d%20like%20to%20ask%20about%20treatment%20for%20my%20pet.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm font-semibold text-clay hover:text-clay/80 transition-colors"
            >
              Ask on WhatsApp
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
