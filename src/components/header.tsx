"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { HEADER_HIDE_OFFSET, MENU_ANIMATION_DELAY } from "@/constants";

type Section = {
  id: string;
  component: React.ComponentType;
};

type HeaderProps = {
  isVisible: boolean;
  onNavigate: (index: number) => void;
  sections: Section[];
};

const menuLabels: Record<string, string> = {
  hero: "bfj",
  projects: "projetos / projects",
  atelier: "atelier / atelier",
  publications: "publicações / publications",
  contact: "contact / contacto",
};

export default function Header({
  isVisible,
  onNavigate,
  sections,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (index: number) => {
    onNavigate(index);
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header
        animate={{ y: isVisible ? 0 : HEADER_HIDE_OFFSET }}
        className="fixed top-0 right-0 left-0 z-40 bg-white px-4 py-4 sm:px-8 sm:py-6 md:px-16 md:py-8 lg:px-32 lg:py-10"
        initial={{ y: HEADER_HIDE_OFFSET }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center justify-between">
          <button
            aria-label="Go to Intro"
            className="transition-opacity hover:opacity-60"
            onClick={() => handleNavClick(0)}
            type="button"
          >
            <Image
              alt="BFJ logo"
              className="h-5 w-auto sm:h-6"
              height={24}
              priority
              src="/logo.png"
              width={96}
            />
          </button>

          <button
            className="group flex flex-col gap-1.5 transition-opacity hover:opacity-60"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
          >
            <span
              className={`h-[1px] w-6 bg-black transition-transform ${
                isMenuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1px] w-6 bg-black transition-opacity ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-[1px] w-6 bg-black transition-transform ${
                isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            animate={{ x: 0 }}
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full items-center justify-center bg-white md:w-1/2"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <nav className="flex flex-col gap-8">
              {sections.map((section, index) => (
                <motion.button
                  animate={{ opacity: 1, x: 0 }}
                  className="font-light text-4xl tracking-tight transition-opacity hover:opacity-60 md:text-5xl"
                  initial={{ opacity: 0, x: 20 }}
                  key={section.id}
                  onClick={() => handleNavClick(index)}
                  transition={{
                    duration: 0.4,
                    delay: index * MENU_ANIMATION_DELAY,
                  }}
                  type="button"
                >
                  {menuLabels[section.id] || section.id}
                </motion.button>
              ))}
            </nav>

            <button
              className="absolute top-8 right-8 transition-opacity hover:opacity-60 md:right-16"
              onClick={() => setIsMenuOpen(false)}
              type="button"
            >
              <span className="sr-only">Close menu</span>
              <div className="relative h-6 w-6">
                <span className="-translate-y-1/2 absolute top-1/2 left-0 h-[1px] w-6 rotate-45 bg-black" />
                <span className="-translate-y-1/2 -rotate-45 absolute top-1/2 left-0 h-[1px] w-6 bg-black" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
