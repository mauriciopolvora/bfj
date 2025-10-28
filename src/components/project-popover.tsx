"use client";

import type { Project } from "@/data/content";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

type ProjectPopoverProps = {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
};

export default function ProjectPopover({
  isOpen,
  onClose,
  project,
}: ProjectPopoverProps) {
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!project) {
      return;
    }

    if (!isOpen) {
      return;
    }

    setIsLoading(true);

    // Extract the folder path from the image
    const imagePath = project.image;
    if (!imagePath) {
      setImages([]);
      setIsLoading(false);
      return;
    }

    // Get the folder path (e.g., "/4" from "/4/thumb.jpg")
    const folderPath = imagePath.split("/").slice(0, -1).join("/");

    // Fetch all images from the folder via API
    const fetchImages = async () => {
      try {
        const response = await fetch(
          `/api/images?folder=${encodeURIComponent(folderPath)}`
        );
        if (response.ok) {
          const data = await response.json();
          setImages(data.images || []);
        } else {
          setImages([]);
        }
      } catch {
        setImages([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages().catch(() => {
      // Error already handled in catch block
    });
  }, [isOpen, project]);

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

  if (!project) {
    return null;
  }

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
            <div className="flex h-full flex-col md:flex-row">
              {/* Images Section - Gallery */}
              <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto bg-gray-100 md:min-h-full">
                {images.length > 0 && !isLoading ? (
                  <div className="grid auto-rows-max grid-cols-2 gap-4 p-4 md:grid-cols-3">
                    {images.map((img) => (
                      <div
                        className="relative aspect-square cursor-pointer overflow-hidden rounded-lg bg-gray-200 transition-opacity hover:opacity-90"
                        key={img}
                      >
                        <Image
                          alt="Project image"
                          className="h-full w-full object-cover"
                          fill
                          onError={() => {
                            // Silently handle image load errors
                          }}
                          sizes="(max-width: 768px) 50vw, 33vw"
                          src={img}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-gray-500">Loading images...</p>
                  </div>
                )}
              </div>

              {/* Details Section */}
              <div className="w-full space-y-4 overflow-y-auto bg-white p-4 md:w-96 md:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-light text-2xl md:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-gray-600 text-sm">
                      {project.location}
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

                {project.images && (
                  <div className="space-y-1 text-gray-600 text-sm">
                    <p>
                      <span className="font-medium">{project.images}</span>{" "}
                      fotos
                    </p>
                  </div>
                )}

                {project.description && (
                  <div className="space-y-4 border-t pt-4">
                    <h3 className="font-medium text-gray-900">Descrição</h3>
                    <p className="font-light text-gray-700 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
