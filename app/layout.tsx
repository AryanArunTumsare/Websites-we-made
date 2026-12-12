import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AVATAR_URL, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_TITLE = "Aryan Arun Tumsare | Physics, Finance, Technology & AI";
const SITE_DESCRIPTION =
  "Physics and economics student with experience in equity research, AI tools for financial analysis and nanomaterials research.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Aryan Arun Tumsare",
    type: "website",
    images: [
      {
        url: AVATAR_URL,
        width: 864,
        height: 1152,
        alt: "Illustrated portrait of Aryan Arun Tumsare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@AryanTumsare",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [AVATAR_URL],
  },
  verification: {
    google: "IQF0RpMattILxLP0dmq23YBshr2TyCR8TaoXmvO8bxI",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aryan Arun Tumsare",
  url: SITE_URL,
  image: AVATAR_URL,
  sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github, SOCIAL_LINKS.youtube],
};

const themeInitScript = `(() => {
  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    const dark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  } catch {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
