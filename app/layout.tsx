import "./globals.css";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Khasanboy Albert — Full-Stack Developer & AI Engineer",
  description:
    "Full-Stack Developer with 6+ years of experience building scalable web applications, backend systems, and AI-powered products.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;d.style.scrollBehavior="auto";if("scrollRestoration" in history)history.scrollRestoration="manual";if(location.hash)history.replaceState(null,"",location.pathname+location.search);var t=function(){window.scrollTo(0,0);window.scrollTo(0,0);};t();window.addEventListener("load",t);window.addEventListener("pageshow",t);document.addEventListener("DOMContentLoaded",t);setTimeout(t,0);setTimeout(t,150);setTimeout(t,500);}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
