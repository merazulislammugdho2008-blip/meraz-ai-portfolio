"use client";

import { useState } from "react";
import { GlowCard } from "./glow-card";
import { CyberButton } from "./cyber-button";
import { Send, Mail, User, MessageSquare } from "lucide-react";

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formState);
  };

  return (
    <section className="relative px-6 py-20">
      <div className="mx-auto max-w-2xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-muted-foreground">
            Have a project in mind? Let&apos;s discuss how we can work together.
          </p>
        </div>

        {/* Contact form */}
        <GlowCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name field */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 flex items-center gap-2 text-sm font-medium"
              >
                <User className="h-4 w-4 text-primary" />
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="focus-ring w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder:text-muted-foreground"
                placeholder="Your name"
                required
              />
            </div>

            {/* Email field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 flex items-center gap-2 text-sm font-medium"
              >
                <Mail className="h-4 w-4 text-primary" />
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="focus-ring w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder:text-muted-foreground"
                placeholder="your@email.com"
                required
              />
            </div>

            {/* Message field */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 flex items-center gap-2 text-sm font-medium"
              >
                <MessageSquare className="h-4 w-4 text-primary" />
                Message
              </label>
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                rows={5}
                className="focus-ring w-full resize-none rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder:text-muted-foreground"
                placeholder="Tell me about your project..."
                required
              />
            </div>

            {/* Submit button */}
            <CyberButton type="submit" variant="primary" className="w-full">
              <span className="flex items-center justify-center gap-2">
                <Send className="h-5 w-5" />
                Send Message
              </span>
            </CyberButton>
          </form>
        </GlowCard>
      </div>
    </section>
  );
}
