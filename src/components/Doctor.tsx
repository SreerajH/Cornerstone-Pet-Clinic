import Image from "next/image";
import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Doctor() {
  return (
    <section id="doctor" className="py-20 px-5 sm:px-8 bg-soft">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-body text-xs font-semibold tracking-widest text-clay uppercase mb-3">
            Meet the doctor
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Pull quote */}
          <Reveal>
            <blockquote className="relative">
              <span
                aria-hidden="true"
                className="font-display text-clay/20 text-[96px] leading-none absolute -top-6 -left-2 select-none"
              >
                &ldquo;
              </span>
              <p className="font-display font-medium text-ink text-2xl sm:text-3xl leading-snug tracking-tight relative z-10 pt-4">
                {clinic.doctor.pullQuote}
              </p>
              <footer className="mt-5 font-body text-sm text-ink-muted">
                {clinic.doctor.pullQuoteAuthor}
              </footer>
            </blockquote>
          </Reveal>

          {/* Bio + photo */}
          <div>
            <Reveal delay={0.1}>
              <div className="relative h-52 rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/photos/photo-3.jpg"
                  alt="Cornerstone Pet Clinic interior"
                  fill
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <h3 className="font-display font-semibold text-ink text-xl mb-3">
                {clinic.doctor.name}
              </h3>
              <p className="font-body text-sm text-ink-muted leading-relaxed">
                {clinic.doctor.bio}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Secondary photo row */}
        <Reveal delay={0.2} className="mt-10">
          <div className="grid grid-cols-3 gap-3">
            {["/photos/photo-2.jpg", "/photos/photo-4.jpg", "/photos/photo-5.jpg"].map((src, i) => (
              <div key={i} className="relative h-32 sm:h-44 rounded-xl overflow-hidden">
                <Image
                  src={src}
                  alt="Cornerstone Pet Clinic"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
