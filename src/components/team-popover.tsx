"use client";

import { collaborators, teamMembers } from "@/data/content";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";

type TeamPopoverProps = {
  isOpen: boolean;
  onClose: () => void;
};

// Map team member names to their image paths
const teamImages: Record<string, string> = {
  "Francisco Amaral Pólvora": "/fap01.jpg",
  "José Amaral Pólvora": "/jam01.jpg",
};

export default function TeamPopover({ isOpen, onClose }: TeamPopoverProps) {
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
                    equipa / team
                  </h2>
                  <p className="mt-2 font-light text-gray-600 text-sm">
                    BFJ Arquitectos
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
                <div className="space-y-12">
                  {/* Team Members */}
                  {teamMembers.map((member) => (
                    <div className="flex items-center gap-8" key={member.name}>
                      {/* Image */}
                      <div className="flex-shrink-0">
                        <div className="relative h-64 w-48 overflow-hidden rounded-lg bg-gray-100">
                          {teamImages[member.name] && (
                            <Image
                              alt={member.name}
                              className="h-full w-full object-cover"
                              fill
                              sizes="192px"
                              src={teamImages[member.name]}
                            />
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="mb-3">
                          <h3 className="mb-1 font-medium text-gray-900 text-lg">
                            {member.name}
                          </h3>
                          {member.birthYear && member.birthPlace && (
                            <p className="font-light text-gray-500 text-sm">
                              {member.birthPlace}, {member.birthYear}
                            </p>
                          )}
                        </div>
                        <p className="whitespace-pre-wrap font-light text-gray-700 text-sm leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Collaborators Section */}
                  <div className="border-t pt-12">
                    <h3 className="mb-6 font-light text-2xl text-gray-900">
                      Lista de colaboradores da BFJ desde 1998
                    </h3>
                    <div className="columns-2 gap-8">
                      {collaborators.map((name) => (
                        <p
                          className="font-light text-gray-700 text-sm leading-relaxed"
                          key={name}
                        >
                          {name}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
