import Image from "next/image";
import { clinic } from "@/lib/clinic";
import OpenNow from "./OpenNow";

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="#E0A458" aria-hidden="true">
      <path d="M8 1l1.854 3.757L14 5.381l-3 2.923.708 4.128L8 10.25l-3.708 2.182L5 8.304 2 5.381l4.146-.624L8 1z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-bg">
      {/* Subtle warm texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 80% 50%, rgba(237,227,212,0.55) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full py-16 md:py-24">
        <div className="grid md:grid-cols-5 gap-12 md:gap-8 items-center">
          {/* Left: 3/5 — headline + CTAs */}
          <div className="md:col-span-3">
            <p className="font-body text-xs font-semibold tracking-widest text-moss uppercase mb-6">
              Khajaguda, Rai Durg, Hyderabad
            </p>

            <h1 className="font-display font-semibold text-ink text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight mb-6">
              Your pet&apos;s emergency doesn&apos;t wait for morning.{" "}
              <span className="text-clay">Neither do we.</span>
            </h1>

            <p className="font-body text-ink-muted text-lg leading-relaxed mb-8 max-w-xl">
              Full-service veterinary care in Khajaguda, open every day from 9:30 AM until midnight. On-site diagnostics. A doctor who knows your pet by name.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={clinic.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-clay text-white font-body font-semibold text-sm px-5 py-3 rounded-xl hover:bg-clay/90 transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Message us on WhatsApp
              </a>
              <a
                href={`tel:${clinic.phone}`}
                className="inline-flex items-center gap-2 font-body font-semibold text-sm text-ink border border-soft px-5 py-3 rounded-xl hover:bg-soft transition-colors"
              >
                Call now
              </a>
            </div>
          </div>

          {/* Right: 2/5 — Open Now + trust badge */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <OpenNow />

            {/* Trust badge */}
            <div className="rounded-2xl bg-soft px-5 py-4 border border-soft/80">
              <div className="flex items-center gap-1.5 mb-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
                <StarIcon />
              </div>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="font-display font-semibold text-ink text-3xl">4.3</span>
                <span className="font-body text-ink-muted text-sm">/ 5</span>
              </div>
              <p className="font-body text-sm text-ink-muted">
                504 verified reviews on Google
              </p>
            </div>

            {/* Photo strip */}
            <div className="relative h-36 rounded-2xl overflow-hidden">
              <Image
                src="/photos/photo-1.jpg"
                alt="Cornerstone Pet Clinic"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-ink/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
