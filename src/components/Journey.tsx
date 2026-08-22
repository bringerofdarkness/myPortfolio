"use client";

import React from "react";
import { Milestone, Calendar, GraduationCap, PenTool } from "lucide-react";
import { journeyData } from "@/data/portfolioData";

export default function Journey() {
  const getIcon = (title: string) => {
    if (title.toLowerCase().includes("b.sc") || title.toLowerCase().includes("software engineering")) {
      return <GraduationCap className="w-5 h-5 text-indigo-400" />;
    }
    return <PenTool className="w-5 h-5 text-teal-400" />;
  };

  return (
    <section id="journey" className="py-24 bg-slate-950/40 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(99,102,241,0.02),transparent_40%)]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 items-center text-center">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Milestone className="w-4 h-4" />
            05 / Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            My Engineering Journey
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-4" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/5 space-y-12 pl-6 sm:pl-8 ml-2 sm:ml-4">
          {journeyData.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Connector dot with icon */}
              <div className="absolute -left-[45px] top-1.5 w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-lg group-hover:border-indigo-500/30 group-hover:bg-slate-950 transition-all duration-300">
                {getIcon(item.title)}
              </div>

              {/* Time Indicator */}
              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 tracking-wider mb-2">
                <Calendar className="w-3.5 h-3.5" />
                {item.period}
              </div>

              {/* Card content */}
              <div className="p-6 bg-slate-900/20 group-hover:bg-slate-900/40 border border-white/5 group-hover:border-white/10 rounded-2xl transition-all duration-300">
                <h3 className="text-lg font-bold text-slate-100 mb-1 group-hover:text-white">
                  {item.title}
                </h3>
                <h4 className="text-xs font-semibold text-slate-400 mb-4 uppercase tracking-wider">
                  {item.organization}
                </h4>
                
                <p className="text-sm text-slate-400 mb-5 leading-relaxed">
                  {item.description}
                </p>

                <ul className="space-y-2">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                      <span className="text-indigo-400 font-bold select-none">&bull;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
