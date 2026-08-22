"use client";

import React from "react";
import { User, Code2, Database, BrainCircuit, Terminal } from "lucide-react";
import { profileData } from "@/data/portfolioData";

export default function About() {
  const highlights = [
    {
      icon: <BrainCircuit className="w-5 h-5 text-indigo-400" />,
      title: "AI & LLM Orchestration",
      description: "Orchestrating agent workflows with LangGraph and RAG workflows with validation layers.",
    },
    {
      icon: <Code2 className="w-5 h-5 text-teal-400" />,
      title: "Backend Engineering",
      description: "Developing robust RESTful APIs in FastAPI/Python, incorporating async Celery workers and Redis queues.",
    },
    {
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      title: "Data Pipelines",
      description: "Building automated data flows through 3-layer Medallion architectures and relational star schemas.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950/40 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.03),transparent_40%)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
            <User className="w-4 h-4" />
            01 / About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering Path & Core Philosophy
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-4" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Story Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-400 text-base sm:text-lg leading-relaxed">
            <p>
              I am a recently graduated software engineer with a strong focus on bridging the gap between
              traditional backend architectures and artificial intelligence workflows. Rather than running
              AI in isolation, my passion is building cohesive, containerized systems where models, data
              pipelines, and user contexts integrate smoothly.
            </p>
            <p>
              During my B.Sc. studies in Software Engineering (completed Dec 2025), I gravitated toward 
              building practical applications. I developed legal RAG helpers, e-commerce backends, and 
              ETL systems that clean and model raw transactional records. My thesis centers on medical 
              image classification, diving into deep learning architecture and ensemble methods.
            </p>
            <p>
              I am currently seeking an <strong className="text-slate-200">AI Engineer</strong> or
              software engineer role. I want to contribute to production-grade services, scale robust
              workflows, and continue growing alongside experienced teams. I value code readability,
              automated testing, and honest engineering.
            </p>
          </div>

          {/* Quick Info / Current Focus Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Highlights Grid */}
            <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-6 backdrop-blur-sm space-y-6">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-indigo-400" />
                Technical Pillars
              </h3>
              
              <div className="space-y-6">
                {highlights.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="p-2.5 bg-slate-950/80 rounded-xl border border-white/5 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 leading-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote / Subtag */}
            <div className="p-6 border-l-2 border-indigo-500 bg-indigo-500/5 rounded-r-2xl">
              <p className="text-sm italic text-slate-300">
                &ldquo;Connecting machine learning models with databases and backend queues to build usable, reliable applications.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
