"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { portfolioItems } from "@/data/cv";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-32">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
            Portfolio
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Selected work
            <span className="text-muted"> — launching soon</span>
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Case studies and project deep-dives are being prepared. Check back
            for detailed breakdowns of enterprise platforms, cloud architectures,
            and product engineering work.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-secondary/5 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-border-accent bg-surface-elevated px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-warm">
                    {item.category}
                  </span>
                  <Lock size={16} className="text-muted" />
                </div>

                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center gap-1 text-sm font-medium text-muted">
                  <span>View Case Study</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>

              <div className="h-1 w-full bg-gradient-to-r from-accent via-accent-secondary to-accent-warm opacity-30" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
