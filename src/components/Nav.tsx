"use client";
import { useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Doctor", href: "#doctor" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit us", href: "#location" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg shadow-nav" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        {/* Wordmark */}
        <a href="#" className="font-display font-semibold text-ink text-[18px] tracking-tight leading-none">
          Cornerstone
        </a>

        {/* Desktop nav center */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right: pill + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 bg-gold/15 text-ink font-body text-xs font-semibold px-3 py-1.5 rounded-full border border-gold/30">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulseDot inline-block" />
            Open till 12 AM
          </span>
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-clay text-white font-body text-sm font-semibold px-4 py-2 rounded-lg hover:bg-clay/90 transition-colors"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-ink transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-ink transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-bg border-t border-soft px-5 py-5 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm font-medium text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-clay text-white font-body text-sm font-semibold px-4 py-2.5 rounded-lg text-center hover:bg-clay/90 transition-colors"
          >
            Message on WhatsApp
          </a>
          <a
            href={`tel:${clinic.phone}`}
            className="text-center font-body text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            {clinic.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
