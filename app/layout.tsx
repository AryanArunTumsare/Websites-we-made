import type { Metadata } from "next";
import { EB_Garamond, Martian_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-garamond",
});

const highcrest = localFont({
  src: "./fonts/Highcrest-Personal-Use.ttf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-highcrest",
});

const ranade = localFont({
  src: [
    { path: "./fonts/Ranade-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Ranade-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Ranade-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-ranade",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aryan Arun Tumsare — Physics, Finance, Technology & Research",
  description:
    "Personal portfolio of Aryan Arun Tumsare across Physics, Mathematics, Finance, Technology, AI, Scientific Research, and independent initiatives.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${garamond.variable} ${highcrest.variable} ${ranade.variable} ${martianMono.variable}`}
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
