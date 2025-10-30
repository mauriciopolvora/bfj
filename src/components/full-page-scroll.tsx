"use client";

import { SCROLL_CONTAINER_ID } from "@/constants";
import { useEffect, useState } from "react";
import Header from "./header";
import AtelierSection from "./sections/atelier-section";
import ContactSection from "./sections/contact-section";
import HeroSection from "./sections/hero-section";
import ProjectsSection from "./sections/projects-section";
import PublicationsSection from "./sections/publication-section";

export default function FullPageScroll() {
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    { id: "hero", component: HeroSection },
    { id: "projects", component: ProjectsSection },
    { id: "atelier", component: AtelierSection },
    { id: "publications", component: PublicationsSection },
    { id: "contact", component: ContactSection },
  ];

  useEffect(() => {
    const container = document.getElementById(SCROLL_CONTAINER_ID);
    if (!container) {
      return;
    }

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const sectionHeight = window.innerHeight;
      const currentSection = Math.round(scrollTop / sectionHeight);

      setActiveSection(currentSection);
      setIsHeaderVisible(currentSection > 0);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const container = document.getElementById(SCROLL_CONTAINER_ID);
    if (!container) {
      return;
    }
    const sectionHeight = window.innerHeight;
    container.scrollTo({
      top: index * sectionHeight,
      behavior: "smooth",
    });
  };

  return (
    <>
      <Header
        isVisible={isHeaderVisible}
        onNavigate={scrollToSection}
        sections={sections}
      />

      {/* Navigation Dots - Hidden on mobile */}
      <nav className="-translate-y-1/2 fixed top-1/2 right-8 z-30 hidden md:block">
        <ul className="flex flex-col gap-4">
          {sections.map((section, index) => (
            <li key={section.id}>
              <button
                aria-label={`Go to ${section.id}`}
                className="group relative block h-3 w-3"
                onClick={() => scrollToSection(index)}
                type="button"
              >
                <span
                  className={`-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 block rounded-full bg-black transition-all ${
                    activeSection === index
                      ? "h-2 w-2"
                      : "h-1.5 w-1.5 opacity-50 group-hover:h-2 group-hover:w-2 group-hover:opacity-75"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div
        className="h-screen snap-y snap-mandatory overflow-y-scroll md:snap-mandatory"
        id={SCROLL_CONTAINER_ID}
      >
        {sections.map((section) => (
          <div
            className="min-h-screen snap-start snap-always md:h-screen"
            id={section.id}
            key={section.id}
          >
            <section.component />
          </div>
        ))}
      </div>
    </>
  );
}
