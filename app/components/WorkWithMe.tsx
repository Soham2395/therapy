export default function NotAlone() {
  return (
    <section className="bg-white">
      <div className="w-full">
        <div className="grid lg:grid-cols-2 grid-rows-[1fr_auto] min-h-[70vh] relative">
          <>
            {/* Image (Left on Desktop) */}
            <div className="relative h-full min-h-[500px] lg:min-h-full order-2 lg:order-1 lg:row-span-3">
              <div className="absolute inset-0">
                <img
                  src="/work_with_me_support.png"
                  alt="Serene landscape representing the journey"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text Content (Right on Desktop) */}
            <div className="flex items-center px-4 sm:px-6 lg:px-12 xl:px-16 py-12 lg:py-20 order-1 lg:order-2 bg-white">
              <div className="space-y-6 lg:space-y-8 max-w-xl">
                <h2 className="text-4xl sm:text-4xl lg:text-5xl font-display leading-tight text-primary">
                  You don't have to do this all <em className="italic not-italic">alone.</em>
                </h2>

                <p className="text-base sm:text-lg lg:text-xl text-primary font-body">
                  If you are facing any of these, there's hope:
                </p>

                <ul className="space-y-2 text-base sm:text-lg text-primary font-body">
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>Persistent feelings of sadness or hopelessness</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>Trouble focusing or making decisions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>Difficulty maintaining relationships</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>Feeling constantly exhausted or unmotivated</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3">•</span>
                    <span>A pervasive sense of being overwhelmed</span>
                  </li>
                </ul>

                <p className="text-base sm:text-lg lg:text-xl text-primary font-body pt-3">
                  With empathy and guidance, we'll work together to navigate the challenges life throws your way.
                </p>
              </div>
            </div>
          </>

          {/* Divider (Under Text Column) */}
          <div className="col-span-1 lg:col-start-2 h-[2px] bg-primary w-full order-3" />

          {/* CTA (Under Text Column) */}
          <div className="col-start-1 lg:col-start-2 col-end-2 relative z-10 flex justify-center lg:justify-center order-4 py-5 bg-white">
            <button className="group inline-flex items-center gap-3 text-primary font-medium transition-all hover:gap-4">
              <span className="text-sm sm:text-base tracking-wide uppercase">Work With Me</span>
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
    </section>
  );
}