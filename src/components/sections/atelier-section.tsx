"use client";

import TeamPopover from "@/components/team-popover";
import { atelierContent } from "@/data/content";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function AtelierSection() {
  const [isTeamPopoverOpen, setIsTeamPopoverOpen] = useState(false);

  return (
    <section className="section flex h-screen w-full items-center justify-center px-8 md:px-16">
      <div className="grid w-full max-w-7xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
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
            sizes="(min-width: 768px) 50vw, 100vw"
            src="/atelier.jpg"
          />
        </motion.div>

        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.8 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="mb-8 font-light text-5xl md:text-6xl">
            Atelier / Office
          </h2>
          <p className="mb-8 font-light text-gray-600 text-lg leading-relaxed">
            {atelierContent.description}
          </p>
          <button
            className="group relative w-fit overflow-hidden font-light text-sm uppercase tracking-widest transition-colors hover:text-gray-600"
            onClick={() => setIsTeamPopoverOpen(true)}
            type="button"
          >
            Conhecer a equipa / Meet the team
            <span className="absolute bottom-0 left-0 h-[1px] w-full bg-black transition-transform group-hover:translate-x-full" />
          </button>
        </motion.div>
      </div>

      {/* Team Popover */}
      <TeamPopover
        isOpen={isTeamPopoverOpen}
        onClose={() => setIsTeamPopoverOpen(false)}
      />
    </section>
  );
}
