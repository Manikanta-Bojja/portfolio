"use client";
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import AboutMe from "../components/AboutMe";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Resume from "../components/Resume";
import type { Mode } from "../types/portfolio";

export default function Home() {
  const [mode, setMode] = useState<Mode>("data");

  useEffect(() => {
    document.body.setAttribute("data-mode", mode);
  }, [mode]);

  return (
    <div
      data-mode={mode}
      className={`min-h-screen transition-colors duration-500 ${
        mode === "data"
          ? "bg-slate-50 text-slate-900"
          : "bg-zinc-900 text-green-400 font-mono"
      }`}
    >
      {/* Navbar */}
      <Navbar mode={mode} setMode={setMode} />

      {/* Main Content */}
      <main className="w-full px-6 md:px-10 lg:px-16 space-y-20 pb-24 md:pb-28">
        <Hero mode={mode} />
        <Projects mode={mode} />
        <AboutMe mode={mode} />
        <Skills mode={mode} />
        <Contact mode={mode} />
        <Footer mode={mode} />
      </main>

      <Resume mode={mode} />
    </div>
  );
}