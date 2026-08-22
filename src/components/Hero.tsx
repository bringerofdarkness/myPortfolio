"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, FileText, Github, Linkedin, Brain } from "lucide-react";
import { profileData } from "@/data/portfolioData";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseColor: string;
    }> = [];

    const colors = [
      "rgba(99, 102, 241, 0.4)", // Indigo
      "rgba(139, 92, 246, 0.4)", // Violet
      "rgba(16, 185, 129, 0.3)", // Emerald
      "rgba(20, 184, 166, 0.3)", // Teal
    ];

    const particleCount = Math.min(Math.floor((width * height) / 15000), 75);

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (reducedMotion ? 0.1 : 0.8),
        vy: (Math.random() - 0.5) * (reducedMotion ? 0.1 : 0.8),
        radius: Math.random() * 2 + 1.5,
        baseColor: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let mouse = { x: -9999, y: -9999, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render connection lines
      const maxDistance = 120;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Particle movement
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce check
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.15;
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Draw connections to mouse
        if (mouse.active) {
          const mDist = Math.hypot(p1.x - mouse.x, p1.y - mouse.y);
          if (mDist < 180) {
            const alpha = (1 - mDist / 180) * 0.25;
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            // Subtle pull effect
            if (!reducedMotion) {
              p1.x += (mouse.x - p1.x) * 0.005;
              p1.y += (mouse.y - p1.y) * 0.005;
            }
          }
        }

        // Draw particle dot
        ctx.fillStyle = p1.baseColor;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (canvas) canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden pt-20"
    >
      {/* Background Interactive Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Modern Mesh Grid Backdrops */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_50%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.05),transparent_40%)]" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />

      {/* Main Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center">
        {/* Subtle Pill Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-8 animate-fade-in">
          <Brain className="w-4 h-4 animate-pulse text-indigo-400" />
          Active Trainee Candidate
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-none mb-4">
          <span className="block text-slate-400 text-lg sm:text-2xl font-medium tracking-widest uppercase mb-3">
            Hello, I am
          </span>
          <span className="bg-gradient-to-r from-slate-50 via-white to-slate-400 bg-clip-text text-transparent">
            {profileData.name}
          </span>
        </h1>

        {/* Title */}
        <h2 className="text-xl sm:text-3xl font-semibold text-indigo-400 tracking-wide mb-6">
          {profileData.title}
        </h2>

        {/* Tagline / Subtitle */}
        <p className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed mb-10">
          {profileData.tagline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12">
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-sm font-semibold tracking-wider text-slate-950 bg-slate-50 hover:bg-slate-200 rounded-xl transition-all duration-300 shadow-lg shadow-white/5 group"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          
          <a
            href="/resume.pdf"
            download
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 text-sm font-semibold tracking-wider text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all duration-300"
          >
            <FileText className="w-4 h-4 text-indigo-400" />
            Get Resume
          </a>
        </div>

        {/* Direct Navigation Links / Socials */}
        <div className="flex items-center gap-6 text-slate-500">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-200 transition-colors duration-300 flex items-center gap-1 text-sm font-medium"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
          <div className="h-4 w-px bg-white/10" />
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-200 transition-colors duration-300 flex items-center gap-1 text-sm font-medium"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
