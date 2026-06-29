import { clinic } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="bg-ink text-bg py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          {/* Wordmark + tagline */}
          <div>
            <p className="font-display font-semibold text-bg text-xl mb-2">Cornerstone</p>
            <p className="font-body text-sm text-white/50 leading-relaxed">
              Rai Durg&apos;s trusted vet. Open every day until midnight.
            </p>
          </div>

          {/* Hours */}
          <div>
            <p className="font-body text-xs font-semibold tracking-widest text-white/40 uppercase mb-3">
              Hours
            </p>
            <table className="font-body text-sm text-white/70 w-full">
              <tbody>
                <tr>
                  <td className="pb-1 pr-4 text-white/40">Monday</td>
                  <td className="pb-1">9:30 AM to 12 AM</td>
                </tr>
                <tr>
                  <td className="pb-1 pr-4 text-white/40">Tuesday</td>
                  <td className="pb-1">9:30 AM to 12 AM</td>
                </tr>
                <tr>
                  <td className="pb-1 pr-4 text-white/40">Wednesday</td>
                  <td className="pb-1">9:30 AM to 12 AM</td>
                </tr>
                <tr>
                  <td className="pb-1 pr-4 text-white/40">Thursday</td>
                  <td className="pb-1">9:30 AM to 12 AM</td>
                </tr>
                <tr>
                  <td className="pb-1 pr-4 text-white/40">Friday</td>
                  <td className="pb-1">9:30 AM to 12 AM</td>
                </tr>
                <tr>
                  <td className="pb-1 pr-4 text-white/40">Saturday</td>
                  <td className="pb-1">9:30 AM to 12 AM</td>
                </tr>
                <tr>
                  <td className="pr-4 text-white/40">Sunday</td>
                  <td>9:30 AM to 12 AM</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contact + address */}
          <div>
            <p className="font-body text-xs font-semibold tracking-widest text-white/40 uppercase mb-3">
              Contact
            </p>
            <a
              href={`tel:${clinic.phone}`}
              className="block font-body text-sm text-white/70 hover:text-bg transition-colors mb-1"
            >
              {clinic.phoneDisplay}
            </a>
            <a
              href={clinic.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block font-body text-sm text-clay hover:text-clay/80 transition-colors mb-4"
            >
              WhatsApp appointment
            </a>
            <address className="not-italic font-body text-xs text-white/40 leading-relaxed">
              {clinic.address.line1}<br />
              {clinic.address.line2}<br />
              {clinic.address.line3}
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-2">
          <p className="font-body text-xs text-white/30">
            &copy; {new Date().getFullYear()} Cornerstone Pet Clinic. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/30">
            Dr. Abhishek Kalaundia, Khajaguda, Hyderabad
          </p>
        </div>
      </div>
    </footer>
  );
}
