"use client";

import { Hero } from "./Hero";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { FAQ } from "./FAQ";
import { AppScreen } from "../mockup/AppScreen";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function LandingPage() {
  return (
    <div className="relative pb-24">
      <Hero />
      
      {/* Mockup Section */}
      <section className="relative -mt-12 mb-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <AppScreen />
          </motion.div>
        </Container>
      </section>

      <Features />
      <HowItWorks />
      <FAQ />

      {/* Bottom CTA */}
      <section id="download" className="py-20 sm:py-32">
        <Container>
          <div className="rounded-[3rem] bg-sky-600 px-6 py-20 text-center text-white sm:px-12 sm:py-32 shadow-[0_40px_100px_-30px_rgba(2,132,199,0.5)]">
            <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Ready to start your journey?
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg text-sky-100 leading-relaxed">
              Experience the minimalist precision of TinyMaze today. Master the calm and focus through each narrow path.
            </p>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
               <Button href="#" className="bg-white text-sky-600 hover:bg-sky-50 px-10 py-5 text-lg">
                    Download on Mobile
               </Button>
               <Button href="/contact" variant="outline" className="border-sky-400 text-white hover:bg-sky-500 px-10 py-5 text-lg">
                    Get in Touch
               </Button>
            </div>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-sky-200 opacity-80">
                Join 10,000+ Players Finding Their Calm
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
