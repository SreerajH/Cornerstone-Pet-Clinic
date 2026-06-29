import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { clinic } from "@/lib/clinic";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: "Cornerstone Pet Clinic — Vet in Khajaguda, Open Till Midnight",
  description:
    "Full-service veterinary care in Rai Durg, Hyderabad. Open daily 9:30 AM to midnight. On-site diagnostics, complex surgeries, tick fever treatment. Dr. Abhishek Kalaundia. 4.3 stars, 504 reviews.",
  keywords: [
    "Cornerstone Pet Clinic",
    "vet Khajaguda",
    "veterinary clinic Rai Durg",
    "vet open late Hyderabad",
    "emergency vet Hyderabad",
    "pet clinic Telangana",
    "Dr Abhishek Kalaundia",
    "vet open midnight Hyderabad",
  ],
  openGraph: {
    title: "Cornerstone Pet Clinic — Open Till Midnight in Khajaguda",
    description:
      "Full-service vet care daily until midnight. On-site diagnostics, complex surgeries, a doctor who knows every patient by name. 4.3 stars, 504 reviews.",
    url: clinic.url,
    siteName: clinic.name,
    locale: "en_IN",
    type: "website",
  },
  alternates: { canonical: clinic.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: clinic.name,
  telephone: clinic.phone,
  url: clinic.url,
  paymentAccepted: "Google Pay, Cash",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ground Floor, Sri Sampada Arcade-1, Behind Andhra Bank/UBI",
    addressLocality: "Khajaguda, Rai Durg",
    addressRegion: "Telangana",
    postalCode: "500104",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.lat,
    longitude: clinic.geo.lng,
  },
  openingHours: "Mo-Su 09:30-24:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating.score,
    reviewCount: clinic.rating.count,
    bestRating: 5,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body
        className={`${display.variable} ${body.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
