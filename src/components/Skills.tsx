"use client";

import React from "react";
import { Terminal, BrainCircuit, Cpu, Database, Award } from "lucide-react";
import { skillsData } from "@/data/portfolioData";

export default function Skills() {
  const getIcon = (category: string) => {
    switch (category) {
      case "AI & Machine Learning":
        return <BrainCircuit className="w-5 h-5 text-indigo-400" />;
      case "Backend Development":
        return <Cpu className="w-5 h-5 text-teal-400" />;
      case "Data & Databases":
        return <Database className="w-5 h-5 text-emerald-400" />;
      default:
        return <Terminal className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-950/40 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.03),transparent_40%)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
            <Award className="w-4 h-4" />
            03 / Skills & Toolkit
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Categorized Skill Clusters
          </h2>
          <div className="w-12 h-1 bg-indigo-500 rounded mt-4" />
        </div>

        {/* Skill Clusters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="bg-slate-900/30 border border-white/5 hover:border-indigo-500/20 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-slate-950/80 border border-white/5 rounded-lg">
                    {getIcon(group.category)}
                  </div>
                  <h3 className="text-base font-bold text-slate-100 uppercase tracking-wide">
                    {group.category}
                  </h3>
                </div>

                {/* Skills Badges Wrapper */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-white/5 hover:border-slate-800 rounded-lg text-xs font-medium text-slate-300 hover:text-white transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
