import Reveal from "./Reveal";

const trustLines = [
  { label: "On-site diagnostics", sub: "Results the same day, no referrals." },
  { label: "Surgeries others won't attempt", sub: "Complex orthopaedics, difficult cases." },
  { label: "A doctor who knows your pet by name", sub: "Real continuity of care, every visit." },
];

export default function LateNightPromise() {
  return (
    <section className="bg-ink py-20 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-body text-xs font-semibold tracking-widest text-gold/70 uppercase mb-4">
            The promise
          </p>
          <h2 className="font-display font-semibold text-gold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight mb-12 max-w-2xl">
            Open till midnight, 7 days a week.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-0 border-t border-white/10">
          {trustLines.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <div className="py-8 pr-8 border-b sm:border-b-0 sm:border-r border-white/10 last:border-r-0 last:border-b-0">
                <p className="font-display font-medium text-bg text-lg mb-2 leading-snug">
                  {item.label}
                </p>
                <p className="font-body text-sm text-white/50 leading-relaxed">
                  {item.sub}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
