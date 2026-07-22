"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download } from "lucide-react";
import { profile } from "@/data/cv";

export function Contact() {
  return (
    <section id="contact" className="relative py-32">
      <div className="absolute inset-0 gradient-mesh opacity-40" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-gradient overflow-hidden rounded-3xl bg-surface"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">
                Contact
              </p>
              <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Let&apos;s build
                <br />
                <span className="text-gradient">something great</span>
              </h2>
              <p className="mt-4 max-w-md text-muted">
                Open to technical leadership opportunities, consulting engagements,
                and conversations about backend architecture and team building.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
                >
                  <Mail size={18} className="text-accent" />
                  {profile.email}
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-muted transition-colors hover:text-accent"
                >
                  <Phone size={18} className="text-accent" />
                  {profile.phone}
                </a>
                <span className="flex items-center gap-3 text-muted">
                  <MapPin size={18} className="text-accent" />
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center border-t border-border bg-surface-elevated p-8 sm:p-12 lg:border-t-0 lg:border-l">
              <div className="text-center">
                <p className="font-display text-6xl font-bold text-accent/20 sm:text-8xl">
                  YZ
                </p>
                <p className="mt-4 text-sm text-muted">
                  Technical Lead · Cairo, Egypt
                </p>
                <a
                  href="/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
                >
                  <Download size={16} />
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
