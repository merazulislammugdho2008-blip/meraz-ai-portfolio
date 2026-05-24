"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "primary" | "accent";
}

export function GlowCard({
  children,
  className,
  glowColor = "primary",
}: GlowCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-border bg-card p-6",
        "hover-card",
        glowColor === "primary" ? "glow-border" : "",
        className
      )}
    >
      {children}
    </div>
  );
}
