"use client";
import { useEffect, useLayoutEffect } from "react";
import { useLang } from "@/lib/lang-context";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Tech from "./Tech";
import Services from "./Services";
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
    const goTop = () => {
      window.scrollTo(0, 0);
      window.scrollTo(0, 0);
    };
    goTop();
    const t1 = setTimeout(goTop, 100);
    const t2 = setTimeout(goTop, 400);
    window.addEventListener("pageshow", goTop);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("pageshow", goTop);
    };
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
        <Services />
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
