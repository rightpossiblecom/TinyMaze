"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const steps = [
  {
    step: "01",
    title: "Level Starts",
    description: "Briefly study the maze. Identify the start and end goal highlighted in the distance.",
    icon: (
      <svg className="h-8 w-8 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Move with Care",
    description: "Drag the dot through tight paths. Every move requires focus and steady hands.",
    icon: (
      <svg className="h-8 w-8 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 013 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m-6-3.444V11" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Reach the Goal",
    description: "Successfully navigate to the end point without touching any walls to unlock the next level.",
    icon: (
      <svg className="h-8 w-8 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            How to Play
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            TinyMaze is straightforward yet challenging. Master the art of the slow and steady.
          </p>
        </div>

        <div className="relative grid gap-12 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-slate-100 shadow-sm"
            >
              <div className="mb-6 h-12 w-12 flex items-center justify-center rounded-2xl bg-sky-50 ring-1 ring-sky-100">
                {step.icon}
              </div>
              <span className="text-xs font-bold text-sky-600 tracking-widest uppercase mb-4">
                Step {step.step}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </motion.div>
          ))}
          
          {/* Connector lines (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 -z-10 bg-slate-100 -translate-y-1/2" />
        </div>
      </Container>
    </section>
  );
}
