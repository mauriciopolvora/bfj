"use client";

import { contactInfo } from "@/data/content";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="section flex min-h-screen w-full items-center justify-center px-4 py-12 sm:px-6 md:h-screen md:px-8 lg:px-16">
      <div className="w-full max-w-7xl">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="mb-4 font-light text-2xl sm:mb-6 sm:text-3xl md:mb-8 md:text-5xl lg:text-6xl">
              contactos / contacts
            </h2>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h3 className="mb-2 font-medium text-sm sm:mb-3 sm:text-base md:text-lg">
                  BFJ Arquitectos
                </h3>
              </div>

              <div>
                <p className="mb-1 font-light text-gray-600 text-xs uppercase tracking-widest sm:text-xs md:text-sm">
                  Morada / Address
                </p>
                <a
                  className="block font-light text-sm transition-opacity hover:opacity-60 sm:text-base"
                  href={`https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {contactInfo.address}
                </a>
              </div>

              <div>
                <p className="mb-1 font-light text-gray-600 text-xs uppercase tracking-widest sm:text-xs md:text-sm">
                  Telefone / Phone
                </p>
                <a
                  className="block font-light text-sm transition-opacity hover:opacity-60 sm:text-base"
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                >
                  {contactInfo.phone}
                </a>
              </div>

              <div>
                <p className="mb-1 font-light text-gray-600 text-xs uppercase tracking-widest sm:text-xs md:text-sm">
                  Email
                </p>
                <a
                  className="block font-light text-sm transition-opacity hover:opacity-60 sm:text-base"
                  href={`mailto:${contactInfo.email}`}
                >
                  {contactInfo.email}
                </a>
              </div>

              {contactInfo.instagram && (
                <div className="pt-2 sm:pt-4">
                  <p className="mb-2 font-light text-gray-600 text-xs uppercase tracking-widest sm:text-xs md:text-sm">
                    Redes Sociais / Social Media
                  </p>
                  <a
                    className="inline-flex items-center gap-2 transition-opacity hover:opacity-60"
                    href={contactInfo.instagram}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <svg
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <title>Instagram</title>
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    @bfjarquitectos
                  </a>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            className="flex items-end justify-start md:justify-end"
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="font-light text-gray-500 text-xs sm:text-xs">
              {/* <p>
                © {new Date().getFullYear()} BFJ Arquitectos. All rights
                reserved
              </p> */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
