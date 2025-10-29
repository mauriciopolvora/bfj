"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  const handleScrollClick = () => {
    const nextSection = document.getElementById("projects");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-white px-4 py-16 sm:px-8 md:h-screen">
      <div className="flex flex-col items-center gap-8 sm:gap-12">
        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image
            alt="BFJ Arquitectos"
            height={100}
            priority
            src="/logo.png"
            style={{ height: "auto", maxWidth: "90vw" }}
            width={300}
          />
        </motion.div>

        <motion.button
          animate={{ opacity: 1, y: 0 }}
          className="group flex cursor-pointer flex-col items-center gap-2 transition-opacity hover:opacity-60"
          initial={{ opacity: 0, y: 20 }}
          onClick={handleScrollClick}
          transition={{ duration: 0.8, delay: 0.5 }}
          type="button"
        >
          <span className="font-light text-sm uppercase tracking-widest">
            Scroll
          </span>
          <div className="relative h-12 w-[1px] overflow-hidden bg-black/20">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              className="absolute top-0 h-full w-full bg-black"
              transition={{
                duration: 1.6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          </div>
        </motion.button>
      </div>
    </section>
  );
}
