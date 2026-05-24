"use client";

import { GlowCard } from "./glow-card";
import { CyberButton } from "./cyber-button";
import { ExternalLink, Github, Bot, Gauge, ShoppingCart } from "lucide-react";

const projects = [
  {
    icon: Bot,
    title: "AI Chat Assistant",
    description:
      "A conversational AI powered by GPT-4 with context awareness and multi-turn dialogue capabilities.",
    tags: ["Next.js", "OpenAI", "TypeScript"],
    link: "#",
    github: "#",
  },
  {
    icon: Gauge,
    title: "Performance Monitor",
    description:
      "Real-time application monitoring dashboard with ML-powered anomaly detection.",
    tags: ["React", "TensorFlow", "WebSocket"],
    link: "#",
    github: "#",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Platform",
    description:
      "Full-stack e-commerce solution with AI-powered product recommendations.",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    link: "#",
    github: "#",
  },
];

export function ProjectsSection() {
  return (
    <section className="relative px-6 py-20">
      <div className="cyber-grid absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A selection of recent work showcasing AI integration and modern web
            development
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <GlowCard key={index} className="flex flex-col">
              <project.icon className="mb-4 h-10 w-10 text-primary" />
              <h3 className="mb-2 text-xl font-semibold">{project.title}</h3>
              <p className="mb-4 flex-1 text-sm text-muted-foreground">
                {project.description}
              </p>

              {/* Tags */}
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                <CyberButton variant="secondary" size="sm">
                  <span className="flex items-center gap-1">
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </span>
                </CyberButton>
                <CyberButton variant="outline" size="sm">
                  <span className="flex items-center gap-1">
                    <Github className="h-4 w-4" />
                    Code
                  </span>
                </CyberButton>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
