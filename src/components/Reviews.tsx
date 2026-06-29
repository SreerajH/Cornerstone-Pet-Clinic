import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill={filled ? "#E0A458" : "none"} stroke="#E0A458" strokeWidth="1" aria-hidden="true">
      <path d="M7 1l1.625 3.29L12.25 4.71l-2.625 2.56.621 3.615L7 8.938l-3.246 1.947.621-3.615L1.75 4.71l3.625-.42L7 1z" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 px-5 sm:px-8 bg-bg overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-body text-xs font-semibold tracking-widest text-clay uppercase mb-3">
            What pet parents say
          </p>
          <h2 className="font-display font-semibold text-ink text-3xl sm:text-4xl leading-tight tracking-tight mb-10">
            From families who trust us
          </h2>
        </Reveal>

        {/* Horizontal scroll on mobile, 3-col on desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 snap-x snap-mandatory md:snap-none">
          {clinic.reviews.map((review, i) => (
            <Reveal key={review.name} delay={i * 0.1} className="flex-shrink-0 w-[82vw] sm:w-[60vw] md:w-auto snap-start">
              <div className="h-full bg-soft rounded-2xl p-6 flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <StarIcon key={j} />
                  ))}
                </div>
                <p className="font-body text-ink text-[15px] leading-relaxed flex-1 mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="font-body text-sm font-semibold text-ink-muted">
                  {review.name}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-6 font-body text-xs text-ink-muted">
            4.3 stars, 504 reviews on Google Maps. First names only.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
