"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import CloseButton from "@/components/close-button";

type PopoverBaseProps = {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "5xl" | "7xl";
  title?: string;
  subtitle?: string;
};

function getMaxWidthClass(maxWidth: PopoverBaseProps["maxWidth"]): string {
  const maxWidthMap: Record<
    NonNullable<PopoverBaseProps["maxWidth"]>,
    string
  > = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "5xl": "max-w-5xl",
    "7xl": "max-w-7xl",
  };
  return maxWidthMap[maxWidth ?? "7xl"] ?? "max-w-7xl";
}

export default function PopoverBase({
  children,
  isOpen,
  onClose,
  maxWidth = "7xl",
  title,
  subtitle,
}: PopoverBaseProps) {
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
            className={`-translate-x-1/2 -translate-y-1/2 fixed top-1/2 left-1/2 z-50 h-[90vh] w-full overflow-hidden rounded-lg bg-white ${getMaxWidthClass(maxWidth)}`}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-full flex-col">
              {/* Header */}
              {(title || subtitle) && (
                <div className="flex items-start justify-between border-b px-8 py-6">
                  <div>
                    {title && (
                      <h2 className="font-light text-3xl md:text-4xl">
                        {title}
                      </h2>
                    )}
                    {subtitle && (
                      <p className="mt-2 font-light text-gray-600 text-sm">
                        {subtitle}
                      </p>
                    )}
                  </div>
                  <CloseButton onClick={onClose} />
                </div>
              )}

              {/* Content */}
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
