"use client";

import { TypewriterText } from "./typewriter-text";
import { CyberButton } from "./cyber-button";
import { Terminal, Cpu, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 py-20">
      {/* Lightweight CSS grid background */}
      <div className="cyber-grid absolute inset-0 opacity-50" />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl text-center">
        {/* Status indicator */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="font-mono text-sm text-muted-foreground">
            Available for projects
          </span>
        </div>

        {/* Name with glow */}
        <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-7xl">
          <span className="gradient-text">Meraz</span>
        </h1>

        {/* Typewriter subtitle */}
        <div className="mb-6 h-12 text-xl text-muted-foreground md:text-2xl">
          <TypewriterText
            text="Full Stack Developer & AI Engineer"
            speed={60}
          />
        </div>

        {/* Description */}
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          Building intelligent solutions at the intersection of modern web
          technologies and artificial intelligence. Specializing in creating
          seamless, performant experiences.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <CyberButton variant="primary" size="lg">
            <span className="flex items-center gap-2">
              <Terminal className="h-5 w-5" />
              View Projects
            </span>
          </CyberButton>
          <CyberButton variant="outline" size="lg">
            <span className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Contact Me
            </span>
          </CyberButton>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8">
          <Stat value="5+" label="Years Experience" />
          <Stat value="50+" label="Projects Completed" />
          <Stat value="20+" label="AI Models Deployed" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="glow-text text-3xl font-bold text-primary md:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
