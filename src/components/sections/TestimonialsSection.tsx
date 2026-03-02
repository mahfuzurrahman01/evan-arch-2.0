"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { testimonials } from "@/lib/data";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    const newIndex = (current - 1 + testimonials.length) % testimonials.length;
    setDirection(-1);
    setCurrent(newIndex);
  };

  const next = () => {
    const newIndex = (current + 1) % testimonials.length;
    setDirection(1);
    setCurrent(newIndex);
  };

  const testimonial = testimonials[current];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      transition: { duration: 0.35, ease: "easeInOut" },
    }),
  };

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-chalk overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16 md:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-copper" />
            <span className="font-mono text-copper text-[10px] tracking-[0.25em] uppercase">
              Testimonials
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-tight tracking-tight"
          >
            WHAT OUR{" "}
            <span className="text-copper">CLIENTS SAY</span>
          </motion.h2>
        </motion.div>

        {/* Carousel */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Quote — takes 3 cols */}
          <div className="lg:col-span-3 relative min-h-[320px] flex flex-col justify-between">
            {/* Large quote mark */}
            <div className="font-mono text-[100px] text-copper/10 leading-none select-none absolute -top-6 -left-2">
              &ldquo;
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={testimonial.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-7">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-copper fill-copper"
                    />
                  ))}
                </div>

                <blockquote className="font-display text-2xl md:text-3xl text-ink font-medium leading-snug mb-8 tracking-tight">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-copper" />
                  <div>
                    <p className="font-display font-semibold text-ink text-sm">
                      {testimonial.name}
                    </p>
                    <p className="font-mono text-[10px] tracking-widest text-slate mt-0.5 uppercase">
                      {testimonial.role} · {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <div className="flex gap-3 mt-10">
              <button
                onClick={prev}
                className="w-10 h-10 border border-ink/15 text-ink hover:border-copper hover:text-copper transition-all duration-300 flex items-center justify-center"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 border border-ink/15 text-ink hover:border-copper hover:text-copper transition-all duration-300 flex items-center justify-center"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
              {/* Progress dots */}
              <div className="flex items-center gap-2 ml-4">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-5 h-1.5 bg-copper"
                        : "w-1.5 h-1.5 bg-ink/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Client list — takes 2 cols */}
          <div className="lg:col-span-2 space-y-3">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => goTo(i)}
                className={`w-full text-left px-5 py-4 border-l-2 transition-all duration-300 ${
                  i === current
                    ? "border-l-copper bg-stone"
                    : "border-l-transparent hover:border-l-ink/20 hover:bg-stone/50"
                }`}
              >
                <p
                  className={`font-display font-semibold text-sm transition-colors duration-300 ${
                    i === current ? "text-copper" : "text-ink/60"
                  }`}
                >
                  {t.name}
                </p>
                <p className="font-mono text-[9px] tracking-widest text-slate mt-0.5 uppercase">
                  {t.company}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
