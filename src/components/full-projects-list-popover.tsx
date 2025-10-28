"use client";

import { allProjectsByYear } from "@/data/content";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

type FullProjectsListPopoverProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function FullProjectsListPopover({
  isOpen,
  onClose,
}: FullProjectsListPopoverProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 bg-black/50"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={onClose}
            transition={{ duration: 0.2 }}
          />

          {/* Popover */}
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="-translate-x-1/2 -translate-y-1/2 fixed top-1/2 left-1/2 z-50 h-[90vh] w-full max-w-7xl overflow-hidden rounded-lg bg-white"
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              <div className="flex items-start justify-between border-b px-8 py-6">
                <div>
                  <h2 className="font-light text-3xl md:text-4xl">
                    Lista Completa de Projectos
                  </h2>
                  <p className="mt-2 font-light text-gray-600 text-sm">
                    208 projetos realizados, 182 construídos
                  </p>
                </div>
                <button
                  aria-label="Close"
                  className="rounded-full p-2 transition-colors hover:bg-gray-100"
                  onClick={onClose}
                  type="button"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <title>Close</title>
                    <path
                      d="M6 18L18 6M6 6l12 12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-8 py-8">
                <div className="space-y-8">
                  {allProjectsByYear.map((yearGroup) => (
                    <div key={yearGroup.year}>
                      <h3 className="mb-4 font-medium text-gray-900 text-xl">
                        {yearGroup.year}
                      </h3>
                      <ul className="space-y-2">
                        {yearGroup.projects.map((project, idx) => (
                          <li
                            className="font-light text-gray-700 text-sm leading-relaxed"
                            key={`${yearGroup.year}-${idx}`}
                          >
                            {project}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
