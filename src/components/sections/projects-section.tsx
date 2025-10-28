"use client";

import FullProjectsListPopover from "@/components/full-projects-list-popover";
import ProjectPopover from "@/components/project-popover";
import type { Project } from "@/data/content";
import { projects } from "@/data/content";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

const ANIMATION_STAGGER_DELAY = 0.02;
const DRAG_MULTIPLIER = 1.5;

export default function ProjectsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isFullListOpen, setIsFullListOpen] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) {
      return;
    }
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!(isDragging && scrollContainerRef.current)) {
      return;
    }
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * DRAG_MULTIPLIER;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) {
      return;
    }
    const scrollAmount = 600;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      scroll("left");
    } else if (e.key === "ArrowRight") {
      scroll("right");
    }
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsPopoverOpen(true);
  };

  return (
    <section className="flex h-screen w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-32 py-16 md:px-48">
      <motion.h2
        className="mb-4 font-light text-5xl md:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        projectos / projects
      </motion.h2>

      <p className="mb-8 max-w-4xl font-light text-gray-600 text-lg">
        208 projetos realizados, 182 construídos.
      </p>
      <p className="mb-8 max-w-4xl font-light text-gray-600 text-lg">
        Uma seleção dos nossos trabalhos mais recentes e relevantes.
      </p>

      {/* Horizontal Scroll Container */}
      <div
        className="w-full cursor-grab overflow-x-auto overflow-y-hidden scroll-smooth pb-8 active:cursor-grabbing"
        onKeyDown={handleKeyDown}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        ref={scrollContainerRef}
        role="listbox"
        style={{ scrollBehavior: "smooth", scrollSnapType: "x mandatory" }}
      >
        <div className="inline-flex gap-6">
          {projects.map((project, index) => (
            <motion.div
              className="group relative h-80 w-60 flex-shrink-0 cursor-pointer overflow-hidden bg-gray-100"
              initial={{ opacity: 0, y: 40 }}
              key={project.id}
              onClick={() => handleProjectClick(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleProjectClick(project);
                }
              }}
              role="option"
              style={{ scrollSnapAlign: "start" }}
              suppressHydrationWarning
              tabIndex={0}
              transition={{
                duration: 0.3,
                delay: index * ANIMATION_STAGGER_DELAY,
              }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="relative h-full w-full">
                {/* Background Image */}
                {project.image && !project.image.endsWith("/images") ? (
                  <Image
                    alt={project.title}
                    className="h-full w-full object-cover"
                    fill
                    onError={() => {
                      // Silently handle image load errors
                    }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 240px"
                    src={project.image}
                  />
                ) : null}
                <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/60" />
                <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
                  <div>
                    <h3 className="mb-2 line-clamp-2 font-medium text-sm tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-light text-xs opacity-90">
                      {project.location}
                    </p>
                    {project.images && (
                      <p className="mt-1 font-light text-xs opacity-90">
                        {project.images} fotos
                      </p>
                    )}
                  </div>
                  <div className="font-light text-2xl opacity-50">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Navigation and Full List Button */}
      <div className="mt-6 flex flex-col items-center gap-4">
        <div className="flex gap-4">
          <button
            aria-label="Scroll projects left"
            className="rounded-full border border-gray-300 p-2 transition-colors hover:bg-gray-100"
            onClick={() => scroll("left")}
            type="button"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <title>Scroll left</title>
              <path
                d="M15 19l-7-7 7-7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </button>
          <button
            aria-label="Scroll projects right"
            className="rounded-full border border-gray-300 p-2 transition-colors hover:bg-gray-100"
            onClick={() => scroll("right")}
            type="button"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <title>Scroll right</title>
              <path
                d="M9 5l7 7-7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </button>
        </div>

        {/* Full List Button */}
        <button
          className="group relative overflow-hidden font-light text-sm uppercase tracking-widest transition-colors hover:text-gray-600"
          onClick={() => setIsFullListOpen(true)}
          type="button"
        >
          lista completa / full list
          <span className="absolute bottom-0 left-0 h-[1px] w-full bg-black transition-transform group-hover:translate-x-full" />
        </button>
      </div>

      {/* Project Popover */}
      <ProjectPopover
        isOpen={isPopoverOpen}
        onClose={() => setIsPopoverOpen(false)}
        project={selectedProject}
      />

      {/* Full Projects List Popover */}
      <FullProjectsListPopover
        isOpen={isFullListOpen}
        onClose={() => setIsFullListOpen(false)}
      />
    </section>
  );
}
