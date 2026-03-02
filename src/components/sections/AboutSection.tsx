"use client";

import { motion } from "framer-motion";
import {
  fadeUp,
  fadeIn,
  staggerContainer,
  slideInLeft,
  slideInRight,
  viewportOptions,
} from "@/lib/animations";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-stone">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Stats card */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            className="relative"
          >
            {/* Big number backdrop */}
            <div className="absolute -top-6 -left-4 font-mono text-[160px] font-bold text-ink/[0.04] leading-none select-none pointer-events-none">
              09
            </div>

            {/* Stats grid card */}
            <div className="relative bg-ink p-10 md:p-14">
              {/* Dot grid texture */}
              <div className="absolute inset-0 dot-grid opacity-40" />

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                className="relative z-10 grid grid-cols-2 gap-10"
              >
                {stats.map((stat) => (
                  <motion.div key={stat.label} variants={fadeUp}>
                    <p className="font-mono text-4xl md:text-5xl font-bold text-copper mb-2 leading-none">
                      <AnimatedCounter
                        target={stat.numericValue}
                        suffix={stat.suffix}
                        isDecimal={stat.value.includes(".")}
                      />
                    </p>
                    <p className="font-mono text-[10px] tracking-widest uppercase text-slate">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-copper/20" />
            </div>

            {/* Left accent bar */}
            <div className="absolute -left-0.5 top-0 bottom-0 w-[2px] bg-copper" />
          </motion.div>

          {/* Right: Text */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            {/* Section label */}
            <motion.div
              variants={fadeIn}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-copper" />
              <span className="font-mono text-copper text-[10px] tracking-[0.25em] uppercase">
                Our Story
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-[1.05] tracking-tight mb-8"
            >
              ARCHITECTURAL
              <br />
              EXCELLENCE
              <br />
              <span className="text-copper">SINCE 2009</span>
            </motion.h2>

            <motion.div variants={staggerContainer} className="space-y-5">
              <motion.p
                variants={fadeUp}
                className="text-slate leading-relaxed text-base"
              >
                Evangel Architects Ltd. is one of the leading architectural
                firms in Bangladesh, specializing in architectural design,
                interior design, exterior design, 3D visualization, master
                planning, and landscape design.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-slate leading-relaxed text-base"
              >
                We have completed projects across public and private sectors,
                transforming urban spaces with technical and operational
                excellence. Our approach combines rigorous structural thinking
                with a deep sensitivity to context, culture, and the human
                experience of space.
              </motion.p>
            </motion.div>

            <motion.div variants={fadeUp} className="my-10 h-px bg-ink/10" />

            {/* Core values */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOptions}
              className="grid grid-cols-3 gap-6"
            >
              {["Precision", "Innovation", "Timelessness"].map((value) => (
                <motion.div key={value} variants={fadeUp}>
                  <div className="w-4 h-[1px] bg-copper mb-3" />
                  <p className="font-mono text-[10px] tracking-widest uppercase text-ink font-bold">
                    {value}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
