"use client";

import { useState } from "react";

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sections = [
    {
      title: "Education",
      content:
        "Master of Arts in Clinical Psychology from the University of Minnesota, 2018. Bachelor of Science in Psychology from Northwestern University, 2015. Completed advanced training in Cognitive Behavioral Therapy and Mindfulness-Based Interventions.",
    },
    {
      title: "Licensure",
      content:
        "Licensed Professional Counselor (LPC) in the State of Minnesota, License #12345. Licensed Clinical Professional Counselor (LCPC) in Illinois, License #67890. Member of the American Counseling Association (ACA).",
    },
    {
      title: "Certifications",
      content:
        "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.",
    },
  ];

  const toggleSection = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-secondary py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-center mb-10 sm:mb-12 text-primary">
          My Professional Background
        </h2>

        {/* Accordion Sections */}
        <div className="space-y-0">
          {sections.map((section, index) => (
            <div key={index} className="border-t border-primary/20">
              <button
                onClick={() => toggleSection(index)}
                className="w-full py-4 flex items-center justify-between text-left hover:opacity-70 transition-opacity"
              >
                <span className="text-lg sm:text-xl lg:text-2xl font-display text-primary">
                  {section.title}
                </span>
                <span className="text-2xl sm:text-3xl text-primary flex-shrink-0">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="pb-4">
                  <p className="text-sm sm:text-base lg:text-lg text-primary font-body leading-relaxed">
                    {section.content}
                  </p>
                </div>
              )}
            </div>
          ))}

          {/* Bottom border */}
          <div className="border-t border-primary/20"></div>
        </div>
      </div>
    </section>
  );
}
