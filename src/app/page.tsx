import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-white">
      {/* Navigation Header */}
      <Navbar />

      {/* Main content elements */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Research />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}
