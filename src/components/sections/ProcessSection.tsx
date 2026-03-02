"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";

const steps = [
  {
    number: "01",
    title: "Concept Creation",
    description:
      "We immerse ourselves in understanding your vision, site context, and aspirations. Through collaborative workshops and deep analysis, we develop a design concept that is uniquely yours.",
  },
  {
    number: "02",
    title: "Planning & Selection",
    description:
      "Translating concept into precise architectural plans, material palettes, and structural systems. Every decision is made with intention — balancing aesthetics, function, and budget.",
  },
  {
    number: "03",
    title: "Development & Styling",
    description:
      "From construction documentation through project delivery, we oversee every detail to ensure the built reality honours the original vision with uncompromising quality.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 md:py-32 bg-ink relative overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 dot-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16 md:mb-24"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-copper" />
            <span className="font-mono text-copper text-[10px] tracking-[0.25em] uppercase">
              How We Work
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-chalk leading-tight tracking-tight"
          >
            OUR{" "}
            <span className="text-copper">PROCESS</span>
          </motion.h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOptions}
            transition={{ duration: 1.4, delay: 0.2, ease: "easeInOut" }}
            className="hidden lg:block absolute top-7 left-[calc(16.67%-8px)] right-[calc(16.67%-8px)] h-px bg-copper/20 origin-left"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="relative flex flex-col"
              >
                {/* Step number box */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 border border-copper/30 flex items-center justify-center bg-transparent group-hover:bg-copper/5 transition-colors duration-300">
                      <span className="font-mono text-sm font-bold text-copper">
                        {step.number}
                      </span>
                    </div>
                    {/* Timeline dot */}
                    <div className="hidden lg:block absolute -top-[4.25rem] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-copper" />
                  </div>
                  {/* Mobile connector */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex-1 h-px bg-copper/20" />
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-chalk mb-4 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-slate leading-relaxed text-sm">
                  {step.description}
                </p>

                {/* Left border accent */}
                <div className="absolute -left-4 top-0 bottom-0 w-px bg-copper/10 hidden lg:block" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
