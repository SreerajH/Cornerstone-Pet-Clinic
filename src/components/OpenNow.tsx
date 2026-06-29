"use client";
import { useEffect, useState } from "react";
import { clinic } from "@/lib/clinic";

function getStatus() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  return hour >= clinic.hours.openHour;
}

export default function OpenNow() {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setIsOpen(getStatus());
    const id = setInterval(() => setIsOpen(getStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (isOpen === null) return null;

  return (
    <div
      className={`rounded-2xl px-5 py-4 border ${
        isOpen
          ? "bg-gold/10 border-gold/30"
          : "bg-soft border-soft"
      }`}
    >
      <div className="flex items-center gap-2.5 mb-1">
        <span
          className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
            isOpen ? "bg-gold animate-pulseDot" : "bg-ink-muted"
          }`}
        />
        <span className="font-display font-semibold text-ink text-[15px]">
          {isOpen ? "Open now" : "Closed right now"}
        </span>
      </div>
      <p className="font-body text-sm text-ink-muted leading-snug">
        {isOpen
          ? "We close at midnight. Walk-ins welcome."
          : "Opens at 9:30 AM today. WhatsApp us to confirm."}
      </p>
    </div>
  );
}
