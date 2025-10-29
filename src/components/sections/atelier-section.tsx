"use client";

import TeamPopover from "@/components/team-popover";
import { atelierContent } from "@/data/content";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function AtelierSection() {
  const [isTeamPopoverOpen, setIsTeamPopoverOpen] = useState(false);

  return (
    <section className="section flex min-h-screen w-full items-center justify-center px-4 py-12 sm:px-6 md:h-screen md:px-8 lg:px-16">
      <div className="w-full max-w-7xl">
        <div className="grid w-full grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden bg-gray-100"
            initial={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <Image
              alt="BFJ Arquitectos Atelier / Office"
              className="h-full w-full object-cover"
              fill
              sizes="(max-width: 768px) 100vw, (min-width: 768px) 50vw"
              src="/atelier.jpg"
            />
          </motion.div>

          <motion.div
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="mb-4 font-light text-2xl sm:mb-6 sm:text-3xl md:mb-8 md:text-5xl lg:text-6xl">
              Atelier / Office
            </h2>
            <p className="mb-4 font-light text-gray-600 text-sm leading-relaxed sm:mb-6 sm:text-base md:mb-8 md:text-lg">
              {atelierContent.description}
            </p>
          </motion.div>
        </div>

        <div className="flex w-full justify-center">
          <motion.button
            className="group relative mt-6 overflow-hidden font-light text-xs uppercase tracking-widest transition-colors hover:text-gray-600 sm:mt-8 sm:text-sm md:mt-12"
            initial={{ opacity: 0 }}
            onClick={() => setIsTeamPopoverOpen(true)}
            transition={{ duration: 0.6, delay: 0.4 }}
            type="button"
            whileInView={{ opacity: 1 }}
          >
            Conhecer a equipa / Meet the team
            <span className="absolute bottom-0 left-0 h-[1px] w-full bg-black transition-transform group-hover:translate-x-full" />
          </motion.button>
        </div>
      </div>

      {/* Team Popover */}
      <TeamPopover
        isOpen={isTeamPopoverOpen}
        onClose={() => setIsTeamPopoverOpen(false)}
      />
    </section>
  );
}
