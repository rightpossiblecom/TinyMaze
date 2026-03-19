"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const features = [
  {
    title: "Minimal Calm",
    description: "A clean, off-white background with thin lines and soft pastel colors designed for a distraction-free experience.",
    icon: (
      <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
      </svg>
    ),
  },
  {
    title: "Progressive Challenge",
    description: "Start with simple paths and progress through 50+ levels of increasing complexity, narrower paths, and sharper turns.",
    icon: (
      <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: "Precise Control",
    description: "Experience smooth, responsive drag control that makes navigating tight corners and narrow paths feel natural.",
    icon: (
      <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
      </svg>
    ),
  },
  {
    title: "Focus & Patience",
    description: "TinyMaze is more than a game—it's a tool to improve your hand-eye coordination and test your mental calm.",
    icon: (
      <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Deeply Satisfying",
    description: "The emotional curve moves from focus to tension and finally to relief. Every level completed is a victory.",
    icon: (
      <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "No Clutter",
    description: "Focus is everything. No ads, no scores, no timers—just you and the maze. Pure minimalist gameplay.",
    icon: (
      <svg className="h-6 w-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

const listAnimation = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
} as const;

const itemAnimation = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
} as const;

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-slate-50">
      <Container>
        <div className="mx-auto max-w-3xl text-center mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Why TinyMaze?
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            TinyMaze is designed to be a slow, careful, and deeply focused experience. It’s about the journey through each tight corner.
          </p>
        </div>
        
        <motion.div
          variants={listAnimation}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              variants={itemAnimation}
              className="rounded-2xl border border-white bg-white/50 p-8 shadow-sm transition-all hover:bg-white hover:shadow-md"
            >
              <div className="mb-6 inline-flex rounded-xl bg-sky-50 p-3 ring-1 ring-sky-100">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
