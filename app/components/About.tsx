export default function FulfillingLife() {
  return (
    <section className="bg-white">
      <div className="w-full">
        <div className="grid lg:grid-cols-2 grid-rows-[1fr_auto] min-h-[70vh] relative">

          <>
            <div className="flex items-center px-4 sm:px-6 lg:px-12 xl:px-16 py-12 lg:py-20">
              <div className="space-y-6 lg:space-y-8 max-w-xl text-center lg:text-left">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display leading-tight text-primary">
                  About Dr. Maya Reynolds, PsyD
                </h2>

                <div className="space-y-4 lg:space-y-6 text-base sm:text-lg lg:text-xl text-primary font-body">
                  <p>
                    I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences.
                  </p>

                  <p>
                    I take a warm, collaborative, and grounded approach to therapy. My goal is to help you develop insight, resilience, and a stronger relationship with yourself over time.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative h-full min-h-[500px] lg:min-h-full lg:row-span-3">
              <div className="absolute inset-0">
                <img
                  src="/about_calm_landscape.png"
                  alt="Serene coastal landscape"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/10"></div>
              </div>
            </div>
          </>
          <div className="col-span-1 h-[2px] bg-primary w-full" />

          {/* CTA */}
          <div className="col-start-1 col-end-2 relative z-10 flex justify-center">
            <div className="px-4 sm:px-6 lg:px-12 xl:px-16 py-6">
              <button className="group inline-flex items-center gap-3 text-primary font-medium transition-all hover:gap-4">
                <span className="text-sm sm:text-base tracking-wide uppercase">Get in Touch</span>
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
