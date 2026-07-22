"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/cv";

export function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Expertise
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Technical <span className="text-gradient">arsenal</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold">{cat.name}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border-accent bg-surface-elevated px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
