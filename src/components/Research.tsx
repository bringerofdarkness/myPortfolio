"use client";

import React from "react";
import { BookOpen, AlertCircle, Cpu, Network, ArrowRight } from "lucide-react";
import { researchData } from "@/data/portfolioData";

export default function Research() {
  return (
    <section id="research" className="py-24 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.03),transparent_40%)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
            <BookOpen className="w-4 h-4" />
            04 / Research Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Academic Thesis & Deep Learning
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-4" />
        </div>

        {/* Research Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold rounded-md uppercase tracking-wider">
                {researchData.status}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                {researchData.title}
              </h3>
            </div>

            {/* Problem box */}
            <div className="bg-slate-900/30 border border-white/5 rounded-xl p-5 flex gap-4">
              <AlertCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Research Challenge
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {researchData.problem}
                </p>
              </div>
            </div>

            {/* Research methodologies */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-indigo-400" />
                Methodologies & Datasets
              </h4>
              <ul className="space-y-3.5">
                {researchData.details.map((detail, index) => (
                  <li key={index} className="text-sm text-slate-400 flex items-start gap-2.5 leading-relaxed">
                    <span className="text-indigo-400 font-bold select-none mt-0.5">&bull;</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Neural Network Pipeline Diagram */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-slate-900/30 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2 mb-6">
                <Network className="w-4 h-4 text-indigo-400" />
                CNN Visual Diagnosis Pipeline
              </h4>

              {/* Vertical flow map */}
              <div className="space-y-4 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {researchData.pipeline.map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-center relative z-10">
                    {/* Ring indicator */}
                    <div className={`w-9 h-9 rounded-full border border-white/10 flex items-center justify-center font-bold text-[10px] flex-shrink-0 shadow-lg ${
                      idx === 0 ? "bg-slate-950 text-indigo-400" :
                      idx === researchData.pipeline.length - 1 ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-400"
                    }`}>
                      {idx + 1}
                    </div>

                    {/* Step Card */}
                    <div className="flex-grow p-3 bg-slate-950/80 border border-white/5 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-200">
                        {step}
                      </span>
                      {idx < researchData.pipeline.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-600 hidden md:block" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
