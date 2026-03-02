"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { projects } from "@/lib/data";
import ProjectModal from "@/components/ui/ProjectModal";
import { Project } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-stone">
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
                Portfolio
              </span>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink leading-tight tracking-tight"
            >
              SELECTED{" "}
              <span className="text-copper">WORKS</span>
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className="text-slate max-w-sm text-sm leading-relaxed"
          >
            A curated selection of projects that define our approach to
            architecture and design.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={fadeUp}
              className="group relative cursor-pointer overflow-hidden bg-ink"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/70 transition-all duration-500" />

                {/* View details on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex items-center gap-2 px-5 py-2.5 border border-copper text-copper font-mono text-[10px] tracking-widest uppercase">
                    View Details
                    <ArrowUpRight size={12} />
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-mono text-[9px] tracking-widest uppercase bg-copper text-chalk px-2 py-1">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 border-t border-white/5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-chalk group-hover:text-copper transition-colors duration-300 leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[10px] text-slate mt-1.5 tracking-wide">
                      {project.location} · {project.year}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-slate group-hover:text-copper transition-colors duration-300 shrink-0 mt-0.5"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
