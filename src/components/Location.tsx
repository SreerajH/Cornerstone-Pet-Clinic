import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Location() {
  return (
    <section id="location" className="py-20 px-5 sm:px-8 bg-soft">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-body text-xs font-semibold tracking-widest text-clay uppercase mb-3">
            Visit us
          </p>
          <h2 className="font-display font-semibold text-ink text-3xl sm:text-4xl leading-tight tracking-tight mb-10">
            Find us in Khajaguda
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <Reveal>
            <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/3] w-full">
              <iframe
                src={clinic.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Cornerstone Pet Clinic on Google Maps"
              />
            </div>
          </Reveal>

          {/* Details */}
          <Reveal delay={0.12}>
            <div className="space-y-6">
              <div>
                <p className="font-body text-xs font-semibold tracking-widest text-ink-muted uppercase mb-2">
                  Address
                </p>
                <address className="not-italic font-body text-ink text-[15px] leading-relaxed">
                  {clinic.address.line1}<br />
                  {clinic.address.line2}<br />
                  {clinic.address.line3}
                </address>
                <p className="font-body text-xs text-ink-muted mt-1">
                  Located in Siri Sampada Arcade-I, behind the Andhra Bank / UBI branch.
                </p>
              </div>

              <div className="border-t border-soft/60 pt-6">
                <p className="font-body text-xs font-semibold tracking-widest text-ink-muted uppercase mb-2">
                  Hours
                </p>
                <p className="font-body text-ink text-[15px]">Daily, 9:30 AM to midnight</p>
                <p className="font-body text-xs text-ink-muted mt-1">No appointment needed. Walk-ins welcome.</p>
              </div>

              <div className="border-t border-soft/60 pt-6">
                <p className="font-body text-xs font-semibold tracking-widest text-ink-muted uppercase mb-2">
                  Parking & payment
                </p>
                <p className="font-body text-sm text-ink-muted leading-relaxed">
                  Free street parking nearby. On-site parking available. Google Pay accepted.
                </p>
              </div>

              <div className="border-t border-soft/60 pt-6 flex flex-col gap-3">
                <a
                  href={clinic.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-clay text-white font-body font-semibold text-sm px-5 py-3 rounded-xl hover:bg-clay/90 transition-colors"
                >
                  Book via WhatsApp
                </a>
                <a
                  href={`tel:${clinic.phone}`}
                  className="inline-flex items-center justify-center gap-2 font-body font-semibold text-sm text-ink border border-soft px-5 py-3 rounded-xl hover:bg-bg transition-colors"
                >
                  {clinic.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
