"use client";

import React, { useState } from "react";
import { FolderGit2, ArrowUpRight, X, Github, Database, LayoutGrid, Brain, Cpu, ShieldCheck } from "lucide-react";
import { Project, projectsData } from "@/data/portfolioData";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { id: "all", name: "All Projects", icon: <LayoutGrid className="w-4 h-4" /> },
    { id: "rag", name: "RAG & AI", icon: <Brain className="w-4 h-4" /> },
    { id: "backend", name: "Backend APIs", icon: <Cpu className="w-4 h-4" /> },
    { id: "data", name: "Data Engineering", icon: <Database className="w-4 h-4" /> },
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (filter === "all") return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-24 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.02),transparent_40%)]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
              <FolderGit2 className="w-4 h-4" />
              02 / Featured Projects
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Selected Engineering Works
            </h2>
            <div className="w-12 h-1 bg-indigo-500 rounded mt-4" />
          </div>

          {/* Filter Toggles */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 ${
                  filter === cat.id
                    ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/15"
                    : "bg-slate-900/50 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-slate-900/30 hover:bg-slate-900/60 border border-white/5 hover:border-indigo-500/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between h-[380px] hover:translate-y-[-4px]"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 bg-slate-950 border border-white/5 rounded-xl text-indigo-400 group-hover:text-indigo-300 group-hover:border-indigo-500/20 transition-all duration-300">
                    {project.category === "rag" && <Brain className="w-5 h-5" />}
                    {project.category === "backend" && <Cpu className="w-5 h-5" />}
                    {project.category === "data" && <Database className="w-5 h-5" />}
                    {project.category === "ongoing" && <ShieldCheck className="w-5 h-5" />}
                  </div>
                  <span className="text-slate-500 group-hover:text-indigo-400 transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Info titles */}
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors mb-2">
                  {project.title}
                </h3>
                <h4 className="text-xs font-semibold text-indigo-400/80 mb-4 uppercase tracking-wider">
                  {project.subtitle}
                </h4>
                <p className="text-sm text-slate-400 line-clamp-4 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Badges / footer */}
              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5 line-clamp-1">
                  {project.tech.slice(0, 3).map((badge) => (
                    <span
                      key={badge}
                      className="px-2.5 py-1 bg-slate-950 border border-white/5 rounded-md text-[10px] font-medium text-slate-400"
                    >
                      {badge}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2.5 py-1 bg-slate-950 border border-white/5 rounded-md text-[10px] font-medium text-slate-500">
                      +{project.tech.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-8 animate-modal-enter">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-slate-950/40">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                  {selectedProject.subtitle}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[70vh] space-y-8">
              {/* Grid: Overview Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    Project Core Actions
                  </h4>
                  <ul className="space-y-3">
                    {selectedProject.bullets.map((bullet, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-start gap-2.5 leading-relaxed">
                        <span className="text-indigo-400 font-bold select-none mt-0.5">&bull;</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950/40 border border-white/5 rounded-xl p-5 space-y-4 h-fit">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-slate-900 border border-white/5 rounded-md text-[10px] font-semibold text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-200 transition-all duration-300 mt-2"
                    >
                      <Github className="w-4 h-4 text-indigo-400" />
                      View Repository
                    </a>
                  )}
                </div>
              </div>

              {/* Case Study Story Telling */}
              <div className="space-y-8 border-t border-white/5 pt-8">
                {/* Problem Statement */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    01 — The Problem
                  </div>
                  <div className="md:col-span-9 text-sm text-slate-300 leading-relaxed">
                    {selectedProject.caseStudy.problem}
                  </div>
                </div>

                {/* Approach */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-white/5 pt-6">
                  <div className="md:col-span-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    02 — The Approach
                  </div>
                  <div className="md:col-span-9 text-sm text-slate-300 leading-relaxed">
                    {selectedProject.caseStudy.approach}
                  </div>
                </div>

                {/* Architecture Visualizations */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-white/5 pt-6">
                  <div className="md:col-span-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    03 — Architecture
                  </div>
                  <div className="md:col-span-9">
                    <div className="bg-slate-950/60 border border-white/5 rounded-xl p-6 overflow-x-auto flex justify-center items-center">
                      <ProjectArchitecture id={selectedProject.id} />
                    </div>
                  </div>
                </div>

                {/* Engineering implementation */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-white/5 pt-6">
                  <div className="md:col-span-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    04 — Engineering
                  </div>
                  <div className="md:col-span-9 text-sm text-slate-300 leading-relaxed">
                    {selectedProject.caseStudy.engineering}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-t border-white/5 pt-6">
                  <div className="md:col-span-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    05 — Outcomes
                  </div>
                  <div className="md:col-span-9 text-sm text-slate-300 leading-relaxed">
                    {selectedProject.caseStudy.outcome}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* 
  Sub-component rendering custom SVG architecture flows
*/
function ProjectArchitecture({ id }: { id: string }) {
  if (id === "document-rag") {
    return (
      <svg className="w-full max-w-[620px] min-w-[500px]" viewBox="0 0 620 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Nodes */}
        <rect x="10" y="70" width="80" height="40" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1" />
        <text x="50" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">PDF Files</text>

        <rect x="130" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="175" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">FastAPI</text>
        <text x="175" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">& PyMuPDF</text>

        <rect x="260" y="30" width="90" height="40" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <text x="305" y="50" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Qdrant DB</text>
        <text x="305" y="62" fill="#94a3b8" fontSize="8" textAnchor="middle">Dense Embeddings</text>

        <rect x="260" y="110" width="90" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="305" y="130" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">PostgreSQL</text>
        <text x="305" y="142" fill="#94a3b8" fontSize="8" textAnchor="middle">History & Metadata</text>

        <rect x="390" y="70" width="95" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="437.5" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">LangGraph</text>
        <text x="437.5" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Context Adaptation</text>

        <rect x="525" y="70" width="80" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="565" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">LLM Output</text>

        {/* Connectors */}
        <path d="M 90 90 L 130 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 220 90 L 240 90 L 240 50 L 260 50" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 220 90 L 240 90 L 240 130 L 260 130" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 350 50 L 370 50 L 370 90 L 390 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 350 130 L 370 130 L 370 90 L 390 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 485 90 L 525 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Define arrow marker */}
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#6366f1" />
          </marker>
        </defs>
      </svg>
    );
  }

  if (id === "legal-ai") {
    return (
      <svg className="w-full max-w-[620px] min-w-[500px]" viewBox="0 0 620 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Nodes */}
        <rect x="10" y="70" width="80" height="40" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1" />
        <text x="50" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">User Query</text>

        {/* Parallel Ingestion */}
        <rect x="130" y="25" width="105" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="182.5" y="45" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle">Sparse Search (BM25)</text>
        <text x="182.5" y="55" fill="#94a3b8" fontSize="8" textAnchor="middle">Keyword Matching</text>

        <rect x="130" y="115" width="105" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="182.5" y="135" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle">Dense Search (Chroma)</text>
        <text x="182.5" y="145" fill="#94a3b8" fontSize="8" textAnchor="middle">Semantic Similarity</text>

        <rect x="275" y="70" width="100" height="40" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <text x="325" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Hybrid Matcher</text>
        <text x="325" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Merger Logic</text>

        <rect x="410" y="70" width="95" height="40" rx="6" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
        <text x="457.5" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Validation Guard</text>
        <text x="457.5" y="102" fill="#f8fafc" fontSize="8" fillOpacity="0.8" textAnchor="middle">Hallucination Check</text>

        <rect x="535" y="70" width="75" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="572.5" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Final Answer</text>

        {/* Connectors */}
        <path d="M 90 90 L 110 90 L 110 45 L 130 45" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 90 90 L 110 90 L 110 135 L 130 135" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 235 45 L 255 45 L 255 90 L 275 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 235 135 L 255 135 L 255 90 L 275 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 375 90 L 410 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 505 90 L 535 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#6366f1" />
          </marker>
        </defs>
      </svg>
    );
  }

  if (id === "data-governance") {
    return (
      <svg className="w-full max-w-[620px] min-w-[500px]" viewBox="0 0 620 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Nodes */}
        <rect x="10" y="70" width="80" height="40" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1" />
        <text x="50" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Doc Upload</text>

        <rect x="120" y="70" width="95" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="167.5" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">LangGraph Agent</text>
        <text x="167.5" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">PII Redaction</text>

        <rect x="250" y="70" width="100" height="40" rx="6" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
        <text x="300" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Celery & Redis</text>
        <text x="300" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Review Pause Gate</text>

        <rect x="385" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <text x="430" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">PostgreSQL</text>
        <text x="430" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">JWT Track Status</text>

        <rect x="505" y="70" width="95" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="552.5" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Qdrant Index</text>
        <text x="552.5" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Safe Storage</text>

        {/* Connectors */}
        <path d="M 90 90 L 120 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 215 90 L 250 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 350 90 L 385 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 475 90 L 505 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#6366f1" />
          </marker>
        </defs>
      </svg>
    );
  }

  if (id === "olist-pipeline") {
    return (
      <svg className="w-full max-w-[620px] min-w-[500px]" viewBox="0 0 620 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Nodes */}
        <rect x="10" y="70" width="80" height="40" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1" />
        <text x="50" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Raw CSV Files</text>

        <rect x="130" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="175" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Bronze Stage</text>
        <text x="175" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Ingestion Raw</text>

        <rect x="260" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <text x="305" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Silver Stage</text>
        <text x="305" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Deduplicate & Parse</text>

        <rect x="390" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="435" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Gold Stage</text>
        <text x="435" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Fact/Dim Schema</text>

        <rect x="520" y="70" width="85" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="562.5" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">PostgreSQL DB</text>
        <text x="562.5" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Star Schema Model</text>

        {/* Connectors */}
        <path d="M 90 90 L 130 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 220 90 L 260 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 350 90 L 390 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 480 90 L 520 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#6366f1" />
          </marker>
        </defs>
      </svg>
    );
  }

  if (id === "klyo-backend") {
    return (
      <svg className="w-full max-w-[620px] min-w-[500px]" viewBox="0 0 620 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Nodes */}
        <rect x="10" y="70" width="80" height="40" rx="6" fill="#1e293b" stroke="#6366f1" strokeWidth="1" />
        <text x="50" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">Client Requests</text>

        <rect x="130" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#8b5cf6" strokeWidth="1" />
        <text x="175" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">FastAPI Routers</text>
        <text x="175" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Endpoint Routes</text>

        <rect x="260" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#ef4444" strokeWidth="1" />
        <text x="305" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">JWT & RBAC</text>
        <text x="305" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Auth Dependencies</text>

        <rect x="390" y="70" width="90" height="40" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
        <text x="435" y="90" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">SQLAlchemy</text>
        <text x="435" y="102" fill="#94a3b8" fontSize="8" textAnchor="middle">Transactional Service</text>

        <rect x="520" y="70" width="85" height="40" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
        <text x="562.5" y="95" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">PostgreSQL</text>

        {/* Connectors */}
        <path d="M 90 90 L 130 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 220 90 L 260 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 350 90 L 390 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <path d="M 480 90 L 520 90" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow)" />

        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#6366f1" />
          </marker>
        </defs>
      </svg>
    );
  }

  return null;
}
