"use client";

import PublicationsPopover from "@/components/publications-popover";
import { publications } from "@/data/content";
import { motion } from "framer-motion";
import { useState } from "react";

const FEATURED_PUBLICATIONS_LIMIT = 8;

export default function PublicationsSection() {
  const [isPublicationsPopoverOpen, setIsPublicationsPopoverOpen] =
    useState(false);

  return (
    <section className="section flex h-screen w-full items-center justify-center px-8 md:px-16">
      <div className="w-full max-w-7xl">
        <motion.div
          className="flex w-full flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="mb-20 font-light text-5xl md:text-6xl">
            publicações / publications
          </h2>
          <div className="max-h-100 max-w-5xl space-y-6 overflow-y-auto pr-4">
            {publications.slice(0, FEATURED_PUBLICATIONS_LIMIT).map((pub) => (
              <div
                className="cursor-pointer transition-opacity hover:opacity-60"
                key={pub.id}
              >
                <p className="font-light text-gray-500 text-xs uppercase tracking-wider">
                  {pub.publication}
                </p>
                <p className="mt-1 font-medium text-base">{pub.title}</p>
                <p className="mt-1 font-light text-gray-600 text-sm">
                  {pub.date}
                </p>
                {pub.link && (
                  <a
                    className="mt-2 inline-block font-light text-gray-500 text-xs transition-colors hover:text-black"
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
            className="mt-6 flex flex-col items-center gap-2"
            initial={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="font-light text-gray-500 text-xs uppercase tracking-widest">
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
            className="group relative mt-12 overflow-hidden font-light text-sm uppercase tracking-widest transition-colors hover:text-gray-600"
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
