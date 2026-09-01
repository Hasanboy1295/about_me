"use client";
import { useEffect, useLayoutEffect } from "react";
import { useLang } from "@/lib/lang-context";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Tech from "./Tech";
import Experience from "./Experience";
import Projects from "./Projects";
import AIChat from "./AIChat";
import Contact from "./Contact";

export default function PortfolioClient() {
  const { t, lang } = useLang();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Tech />
        <Experience />
        <Projects />
        <AIChat />
        <Contact />
      </main>
      <footer className="border-t border-accent/10 py-6 text-center text-sm text-mist">
        {t.footer}
      </footer>
    </div>
  );
}
