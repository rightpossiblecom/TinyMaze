"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="mb-6 inline-flex rounded-full border border-sky-100 bg-sky-50 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-sky-800">
            Precision & Patience
          </p>
          <h1 className="text-balance text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            TinyMaze - A Journey of <span className="text-sky-600">Patience</span> and <span className="text-sky-600">Control</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 sm:text-xl">
            Navigate through narrow paths, avoid touching walls, and reach the goal. A minimalist game that improves your focus and patience. Experience the calm yet tense gameplay that challenges your precision.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <Button href="#download" className="px-8 py-4 text-base">
              Start Your Journey
            </Button>
            <Button href="#features" variant="outline" className="px-8 py-4 text-base">
              Explore Levels
            </Button>
          </div>
        </motion.div>
        
        {/* Background blobs for visual interest */}
        <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-10">
          <div className="h-[400px] w-[600px] bg-gradient-to-tr from-sky-400 to-indigo-400 rounded-full" />
        </div>
      </Container>
    </section>
  );
}
