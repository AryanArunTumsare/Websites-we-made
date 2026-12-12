import type { Metadata } from "next";
import { Martian_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const SITE_URL = "https://aryanaruntumsare.aryanaruntumsare.workers.dev";
const SITE_TITLE = "Aryan Arun Tumsare | Physics, Finance, Technology & AI";
const SITE_DESCRIPTION =
  "Portfolio of Aryan Arun Tumsare: physics and economics student with experience in equity research, AI tools for financial analysis and nanomaterials research.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "Aryan Arun Tumsare",
    type: "website",
    images: [
      {
        url: "/images/aryan-avatar.png",
        width: 864,
        height: 1152,
        alt: "Illustration of Aryan Arun Tumsare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@AryanTumsare",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/aryan-avatar.png"],
  },
  verification: {
    google: "IQF0RpMattILxLP0dmq23YBshr2TyCR8TaoXmvO8bxI",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aryan Arun Tumsare",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/aryan-avatar.png`,
  sameAs: [
    "https://www.linkedin.com/in/aryan-arun-tumsare/",
    "https://github.com/AryanArunTumsare",
    "https://www.youtube.com/@AryanArunTumsare",
    "https://www.instagram.com/aryanaruntumsare",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${martianMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
