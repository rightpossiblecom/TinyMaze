"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const faqs = [
  {
    question: "What platforms is TinyMaze available on?",
    answer: "TinyMaze is currently optimized for mobile devices, providing the best experience with touch-based drag controls. You can play it on both iOS and Android.",
  },
  {
    question: "Is TinyMaze difficult?",
    answer: "It starts with simple paths to help you get used to the controls, but the difficulty increases gradually. It truly tests your patience and precision as you reach higher levels.",
  },
  {
    question: "Are there any ads or in-app purchases?",
    answer: "TinyMaze is designed to be a pure, minimalist experience. There are no distracting ads or hidden costs—just gameplay.",
  },
  {
    question: "Can I play TinyMaze offline?",
    answer: "Yes, you can enjoy TinyMaze without an internet connection. Perfect for a few minutes of focus during your commute or in a quiet moment.",
  },
  {
    question: "What if I touch a wall?",
    answer: "In strict mode, touching a wall immediately resets the level to the start. This makes completing a level even more satisfying.",
  },
  {
    question: "How many levels are there?",
    answer: "TinyMaze v1 comes with 50+ hand-crafted levels of increasing complexity, ensuring hours of focused enjoyment.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-32 bg-slate-50">
      <Container>
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Everything you need to know about navigating the TinyMaze.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-6">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-white bg-white/50 p-8 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
