"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import PublicationsPopover from "@/components/publications-popover";
import { FEATURED_PUBLICATIONS_LIMIT } from "@/constants";
import { publications } from "@/data/content";

export default function PublicationsSection() {
  const [isPublicationsPopoverOpen, setIsPublicationsPopoverOpen] =
    useState(false);

  return (
    <section className="section flex min-h-screen w-full items-center justify-center px-4 py-12 sm:px-6 md:h-screen md:px-8 lg:px-16">
      <div className="w-full max-w-7xl">
        <motion.div
          className="flex w-full flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="mb-8 font-light text-2xl sm:mb-12 sm:text-3xl md:mb-20 md:text-5xl lg:text-6xl">
            publicações / publications
          </h2>
          <div className="max-h-80 w-full max-w-2xl space-y-4 overflow-y-auto pr-2 sm:max-h-96 sm:space-y-6 md:max-h-100 md:space-y-6 md:pr-4">
            {publications.slice(0, FEATURED_PUBLICATIONS_LIMIT).map((pub) => (
              <div
                className="cursor-pointer transition-opacity hover:opacity-60"
                key={pub.id}
              >
                <p className="font-light text-gray-500 text-xs uppercase tracking-wider sm:text-xs">
                  {pub.publication}
                </p>
                <p className="mt-1 font-medium text-sm sm:text-base">
                  {pub.title}
                </p>
                <p className="mt-1 font-light text-gray-600 text-xs sm:text-sm">
                  {pub.date}
                </p>
                {pub.link && (
                  <a
                    className="mt-2 inline-block font-light text-gray-500 text-xs transition-colors hover:text-black sm:text-xs"
                    href={pub.link}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Ver PDF →
                  </a>
                )}
              </div>
            ))}
          </div>
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex flex-col items-center gap-2 sm:mt-6 md:mt-6"
            initial={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="font-light text-gray-500 text-xs uppercase tracking-widest sm:text-xs">
              Scroll
            </span>
            <div className="relative h-8 w-[1px] overflow-hidden bg-gray-300">
              <motion.div
                animate={{ y: ["-100%", "100%"] }}
                className="absolute top-0 h-full w-full bg-gray-600"
                transition={{
                  duration: 1.4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        <div className="flex w-full justify-center">
          <motion.button
            className="group relative mt-6 overflow-hidden font-light text-xs uppercase tracking-widest transition-colors hover:text-gray-600 sm:mt-8 sm:text-sm md:mt-12"
            initial={{ opacity: 0 }}
            onClick={() => setIsPublicationsPopoverOpen(true)}
            transition={{ duration: 0.6, delay: 0.4 }}
            type="button"
            whileInView={{ opacity: 1 }}
          >
            Ver todos os artigos / View all articles
            <span className="absolute bottom-0 left-0 h-[1px] w-full bg-black transition-transform group-hover:translate-x-full" />
          </motion.button>
        </div>
      </div>

      {/* Publications Popover */}
      <PublicationsPopover
        isOpen={isPublicationsPopoverOpen}
        onClose={() => setIsPublicationsPopoverOpen(false)}
      />
    </section>
  );
}
