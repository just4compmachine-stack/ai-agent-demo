"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin, Mail } from "lucide-react";
import { profile } from "@/data/cv";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      <div className="gradient-mesh absolute inset-0" />
      <div className="grid-bg absolute inset-0 opacity-40" />

      <div className="absolute top-1/4 -left-32 h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 h-80 w-80 rounded-full bg-accent-secondary/10 blur-3xl animate-pulse-glow" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-accent bg-surface/50 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Available for Leadership Roles
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-display text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl lg:text-8xl"
        >
          {profile.name.split(" ").map((word, i) => (
            <span key={word}>
              {i === 1 ? (
                <span className="text-gradient"> {word}</span>
              ) : (
                <>{i > 0 ? " " : ""}{word}</>
              )}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl"
        >
          {profile.title}
          <span className="mx-2 text-border-accent">|</span>
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-accent" />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail size={14} className="text-accent" />
            {profile.email}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#journey"
            className="group relative overflow-hidden rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-background transition-transform hover:scale-105"
          >
            View My Journey
          </a>
          <a
            href="#portfolio"
            className="rounded-full border border-border-accent px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-accent/40 hover:bg-surface-elevated"
          >
            Portfolio
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-accent"
        aria-label="Scroll to about"
      >
        <ArrowDown size={20} className="animate-float" />
      </motion.a>
    </section>
  );
}
