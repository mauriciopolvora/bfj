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
    <section className="flex min-h-screen w-full flex-col items-center justify-center gap-4 overflow-hidden bg-white px-4 py-12 sm:px-8 md:h-screen md:px-16 lg:px-32 lg:py-16">
      <motion.h2
        className="mb-2 font-light text-3xl sm:mb-4 sm:text-4xl md:mb-4 md:text-5xl lg:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        projectos / projects
      </motion.h2>

      <p className="mb-4 max-w-4xl text-center font-light text-gray-600 text-sm sm:mb-6 sm:text-base md:mb-8 md:text-lg">
        208 projetos realizados, 182 construídos.
      </p>
      <p className="mb-4 max-w-4xl text-center font-light text-gray-600 text-sm sm:mb-6 sm:text-base md:mb-8 md:text-lg">
        Uma seleção dos nossos trabalhos mais recentes e relevantes.
      </p>

      {/* Mobile: Vertical Grid, Desktop: Horizontal Scroll */}
      <div
        className="w-full overflow-x-auto scroll-smooth md:overflow-x-auto md:pb-8"
        onKeyDown={handleKeyDown}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        ref={scrollContainerRef}
        role="listbox"
        style={{ scrollBehavior: "smooth" }}
      >
        <div className="grid w-full grid-cols-2 gap-3 sm:gap-4 md:inline-flex md:gap-6">
          {projects.map((project, index) => (
            <motion.div
              className="group relative h-48 w-full flex-shrink-0 cursor-pointer overflow-hidden bg-gray-100 sm:h-56 md:h-80 md:w-60"
              initial={{ opacity: 0, y: 40 }}
              key={project.id}
              onClick={() => handleProjectClick(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleProjectClick(project);
                }
              }}
              role="option"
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
                    sizes="(max-width: 640px) 45vw, (max-width: 768px) 50vw, (max-width: 1200px) 30vw, 240px"
                    src={project.image}
                  />
                ) : null}
                <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/60" />
                <div className="absolute inset-0 flex flex-col justify-between p-2 text-white sm:p-3 md:p-4">
                  <div>
                    <h3 className="mb-1 line-clamp-2 font-medium text-xs tracking-tight sm:mb-2 sm:text-sm">
                      {project.title}
                    </h3>
                    <p className="font-light text-xs opacity-90 sm:text-xs">
                      {project.location}
                    </p>
                    {project.images && (
                      <p className="mt-1 font-light text-xs opacity-90 sm:text-xs">
                        {project.images} fotos
                      </p>
                    )}
                  </div>
                  <div className="font-light text-lg opacity-50 sm:text-xl md:text-2xl">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Navigation and Full List Button */}
      <div className="mt-4 flex flex-col items-center gap-3 md:mt-6 md:gap-4">
        <div className="hidden gap-4 md:flex">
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
        <motion.button
          className="group relative overflow-hidden font-light text-xs uppercase tracking-widest transition-colors hover:text-gray-600 sm:text-sm"
          initial={{ opacity: 0 }}
          onClick={() => setIsFullListOpen(true)}
          transition={{ duration: 0.6, delay: 0.4 }}
          type="button"
          whileInView={{ opacity: 1 }}
        >
          lista completa / full list
          <span className="absolute bottom-0 left-0 h-[1px] w-full bg-black transition-transform group-hover:translate-x-full" />
        </motion.button>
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
