import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Khasanboy Albert — Full-Stack Developer & AI Engineer",
  description:
    "Full-Stack Developer with 6+ years of experience building scalable web applications, backend systems, and AI-powered products.",
  openGraph: {
    title: "Khasanboy Albert — Full-Stack Developer & AI Engineer",
    description:
      "AI & Full-Stack Engineer building AI-powered products, scalable web applications, and production-ready backend systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060609",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var stored=localStorage.getItem("theme");if(stored==="light")d.classList.add("light");}catch(e){}try{var d=document.documentElement;d.style.scrollBehavior="auto";if("scrollRestoration" in history)history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search);var t=function(){window.scrollTo(0,0);window.scrollTo(0,0);};t();window.addEventListener("load",t);window.addEventListener("pageshow",t);document.addEventListener("DOMContentLoaded",t);setTimeout(t,0);setTimeout(t,150);setTimeout(t,500);}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
