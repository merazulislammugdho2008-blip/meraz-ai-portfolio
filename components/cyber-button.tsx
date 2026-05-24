"use client";

import { cn } from "@/lib/utils";

interface CyberButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export function CyberButton({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: CyberButtonProps) {
  const baseStyles =
    "relative font-mono font-medium transition-all duration-200 focus-ring";

  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:bg-primary/90 glow-border",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline:
      "border-2 border-primary bg-transparent text-primary hover:bg-primary/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        "rounded-lg",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
