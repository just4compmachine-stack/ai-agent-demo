"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/cv";

export function CareerJourney() {
  return (
    <section id="journey" className="relative py-32">
      <div className="absolute inset-0 gradient-mesh opacity-50" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Career Journey
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            From web developer
            <br />
            <span className="text-muted">to technical leader</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[19px] top-0 hidden h-full w-px bg-gradient-to-b from-accent via-accent-secondary to-transparent md:block" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative md:pl-14"
              >
                <div
                  className={`absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-full border md:flex ${
                    job.current
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border-accent bg-surface text-muted"
                  }`}
                >
                  <Briefcase size={16} />
                </div>

                <div
                  className={`rounded-2xl border p-6 sm:p-8 transition-colors ${
                    job.current
                      ? "border-accent/30 bg-surface border-gradient"
                      : "border-border bg-surface/50 hover:border-border-accent"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-xl font-bold">{job.role}</h3>
                        {job.current && (
                          <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-accent">{job.company}</p>
                    </div>
                    <time className="shrink-0 rounded-lg bg-surface-elevated px-3 py-1.5 text-xs font-medium text-muted">
                      {job.period}
                    </time>
                  </div>

                  <p className="mt-4 text-sm text-muted">{job.description}</p>

                  <ul className="mt-5 space-y-2">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
