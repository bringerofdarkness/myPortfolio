"use client";

import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin, FileText, Compass } from "lucide-react";
import { profileData } from "@/data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.05),transparent_50%)]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Currently Exploring / Learning Board */}
        <div className="mb-24 bg-slate-900/30 border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Compass className="w-4 h-4" />
            Currently Learning & Exploring
          </div>
          <h3 className="text-xl font-bold text-white mb-6">
            Active Exploration Space
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {profileData.currentlyLearning.map((item) => (
              <div
                key={item}
                className="p-3 bg-slate-950 border border-white/5 rounded-xl text-xs font-medium text-slate-300 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Let's build something useful.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            I am currently open to opportunities as an AI Engineer Trainee, junior backend, or junior software engineer role. Let's connect!
          </p>
          <div className="w-12 h-1 bg-indigo-500 rounded mx-auto mt-6" />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
          {/* Direct channels */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-slate-900/20 border border-white/5 rounded-xl">
              <div className="p-3 bg-slate-950/80 rounded-lg text-indigo-400 border border-white/5">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Email</span>
                <a
                  href={`mailto:${profileData.email}`}
                  className="block text-sm font-semibold text-slate-200 hover:text-indigo-400 transition-colors"
                >
                  {profileData.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-900/20 border border-white/5 rounded-xl">
              <div className="p-3 bg-slate-950/80 rounded-lg text-teal-400 border border-white/5">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Phone</span>
                <a
                  href={`tel:${profileData.phone}`}
                  className="block text-sm font-semibold text-slate-200 hover:text-teal-400 transition-colors"
                >
                  {profileData.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-900/20 border border-white/5 rounded-xl">
              <div className="p-3 bg-slate-950/80 rounded-lg text-emerald-400 border border-white/5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Location</span>
                <span className="block text-sm font-semibold text-slate-200">
                  {profileData.location}
                </span>
              </div>
            </div>
          </div>

          {/* Socials & Resume Call-to-action */}
          <div className="p-6 bg-slate-900/20 border border-white/5 rounded-xl flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Professional Profiles
              </h4>
              <div className="flex gap-3">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-950 border border-white/5 hover:border-slate-800 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all duration-300"
                >
                  <Github className="w-4 h-4 text-slate-400" />
                  GitHub
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-slate-950 border border-white/5 hover:border-slate-800 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all duration-300"
                >
                  <Linkedin className="w-4 h-4 text-indigo-400" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2 w-full py-4 text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 rounded-xl text-slate-200 transition-all duration-300"
              >
                <FileText className="w-4 h-4 text-indigo-400" />
                Download PDF Resume
              </a>
            </div>
          </div>
        </div>

        {/* Small copyright footer */}
        <div className="text-center text-xs text-slate-600 border-t border-white/5 pt-8">
          <p>&copy; {new Date().getFullYear()} Md. Shahrul Zakaria. Built with Next.js & Tailwind CSS.</p>
        </div>

      </div>
    </section>
  );
}
