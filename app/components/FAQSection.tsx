"use client";

import { useState } from "react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do you take insurance?",
      answer:
        "I currently accept major insurance providers including Blue Cross Blue Shield, Aetna, and UnitedHealthcare. I can provide you with a superbill for out-of-network reimbursement if your insurance is not listed.",
    },
    {
      question: "What are your rates?",
      answer:
        "Individual therapy sessions are $150 for 50 minutes. I offer a limited number of sliding scale spots for those who need financial assistance. Please reach out to discuss your specific situation.",
    },
    {
      question: "Do you have any openings?",
      answer:
        "I currently have openings on Tuesday and Thursday afternoons, as well as Wednesday mornings. Availability changes frequently, so please contact me to discuss current scheduling options.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* CENTER CONTENT VERTICALLY */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Image Section */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md aspect-[3/4] lg:aspect-[2/3]">
              <div className="absolute inset-0 bg-[#d4dfe5] rounded-t-full overflow-hidden">
                <img
                  src="/faq_illustration.png"
                  alt="Calm office setting"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-8 flex flex-col justify-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-primary">
              FAQs
            </h2>

            <div className="space-y-1">
              {faqs.map((faq, index) => (
                <div key={index} className="border-t border-primary/20">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-4 flex items-start gap-4 text-left hover:opacity-70 transition-opacity"
                  >
                    {/* Toggle Symbol */}
                    <span className="text-3xl sm:text-4xl text-primary leading-none pt-1 flex-shrink-0">
                      {openIndex === index ? "−" : "+"}
                    </span>

                    {/* Question Text */}
                    <span className="text-xl sm:text-2xl lg:text-4xl font-display font-bold text-primary">
                      {faq.question}
                    </span>
                  </button>


                  {openIndex === index && (
                    <div className="pb-4 pr-10">
                      <p className="text-base sm:text-lg text-primary font-body leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>

              ))}
              <div className="border-t border-primary/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
