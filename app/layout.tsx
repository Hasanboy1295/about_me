import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Khasanboy Albert — Full-Stack Developer & AI Engineer",
  description:
    "Full-Stack Developer with 6+ years of experience building scalable web applications, backend systems, and AI-powered products.",
};

const START_AT_TOP = `
(function () {
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    window.scrollTo(0, 0);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <head>
        <Script id="start-at-top" strategy="beforeInteractive">
          {START_AT_TOP}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
