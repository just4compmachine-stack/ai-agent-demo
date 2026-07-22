"use client";

import { motion } from "framer-motion";
import { profile, strengths, achievements, education, languages } from "@/data/cv";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...fadeUp} className="mb-16">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            About Me
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Engineering leader with
            <br />
            <span className="text-gradient">17+ years of impact</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-5">
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {strengths.map((s) => (
                <div
                  key={s.title}
                  className="border-gradient rounded-2xl bg-surface p-6"
                >
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              <div className="rounded-xl border border-border bg-surface-elevated px-5 py-4">
                <p className="text-xs uppercase tracking-wider text-muted">Education</p>
                <p className="mt-1 font-medium">{education.degree}</p>
                <p className="text-sm text-muted">
                  {education.institution} · {education.year}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-surface-elevated px-5 py-4">
                <p className="text-xs uppercase tracking-wider text-muted">Languages</p>
                <div className="mt-1 flex gap-4">
                  {languages.map((lang) => (
                    <span key={lang.name} className="text-sm">
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-muted"> — {lang.level}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 lg:col-span-2"
          >
            {achievements.map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5"
              >
                <p className="font-display text-3xl font-bold text-accent">{a.metric}</p>
                <div className="mt-3">
                  <p className="text-sm font-semibold">{a.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{a.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
