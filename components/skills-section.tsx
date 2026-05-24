"use client";

import { GlowCard } from "./glow-card";
import { Brain, Code2, Database, Layers, Cpu, Globe } from "lucide-react";

const skills = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "TensorFlow, PyTorch, LangChain, OpenAI APIs, Computer Vision, NLP",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    description: "React, Next.js, TypeScript, Tailwind CSS, Framer Motion",
  },
  {
    icon: Database,
    title: "Backend & APIs",
    description: "Node.js, Python, PostgreSQL, Redis, GraphQL, REST",
  },
  {
    icon: Layers,
    title: "Cloud & DevOps",
    description: "AWS, Vercel, Docker, CI/CD, Kubernetes",
  },
  {
    icon: Cpu,
    title: "System Design",
    description:
      "Microservices, Event-driven architecture, Scalable systems",
  },
  {
    icon: Globe,
    title: "Web3 & Blockchain",
    description: "Solidity, Smart Contracts, DeFi protocols, NFTs",
  },
];

export function SkillsSection() {
  return (
    <section className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A comprehensive toolkit for building modern, intelligent
            applications
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <GlowCard key={index} className="group">
              <skill.icon className="mb-4 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
              <h3 className="mb-2 text-lg font-semibold">{skill.title}</h3>
              <p className="text-sm text-muted-foreground">
                {skill.description}
              </p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
