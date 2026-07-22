"use client";

import { motion } from "framer-motion";

const techStack = [
  ".NET Core",
  "Azure",
  "Microservices",
  "gRPC",
  "Docker",
  "CI/CD",
  "SignalR",
  "PostgreSQL",
  "MongoDB",
  "Agile",
];

export function TechMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/50 py-4">
      <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />

      <motion.div
        className="flex w-max gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="shrink-0 text-sm font-medium uppercase tracking-widest text-muted/60"
          >
            {tech}
            <span className="ml-8 text-accent/40">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
