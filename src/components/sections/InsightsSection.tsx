"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { articles } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function InsightsSection() {
  return (
    <section id="insights" className="py-24 md:py-32 bg-stone">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-copper" />
              <span className="font-mono text-copper text-[10px] tracking-[0.25em] uppercase">
                Journal
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-tight tracking-tight"
            >
              ARCHITECTURAL{" "}
              <span className="text-copper">INSIGHTS</span>
            </motion.h2>
          </div>
          <motion.a
            variants={fadeUp}
            href="#"
            className="flex items-center gap-2 font-mono text-[10px] text-ink tracking-widest uppercase border-b border-ink/30 pb-0.5 hover:text-copper hover:border-copper transition-colors duration-300 self-start md:self-auto"
          >
            View All Articles
            <ArrowUpRight size={12} />
          </motion.a>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              variants={fadeUp}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden mb-6 bg-ink">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/15 transition-all duration-500" />
                {/* Article number */}
                <div className="absolute top-4 right-4 font-mono text-[9px] tracking-widest text-chalk/60 uppercase">
                  0{index + 1}
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 font-mono text-[9px] text-slate tracking-widest uppercase mb-3">
                <span>{article.date}</span>
                <span className="w-1 h-1 rounded-full bg-copper" />
                <span>{article.readTime}</span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-ink group-hover:text-copper transition-colors duration-300 mb-3 leading-snug tracking-tight">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-slate text-sm leading-relaxed mb-5">
                {article.excerpt}
              </p>

              {/* Read More */}
              <div className="flex items-center gap-2 text-ink group-hover:text-copper transition-colors duration-300">
                <span className="font-mono text-[9px] tracking-widest uppercase">
                  Read More
                </span>
                <div className="w-5 h-px bg-current group-hover:w-9 transition-all duration-300" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
