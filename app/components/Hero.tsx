export default function TherapyHero() {
  return (
    <div className="bg-secondary flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32">
      <div className="max-w-7xl w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1 flex justify-center lg:justify-start lg:-ml-16 xl:-ml-24">
            <div className="relative w-full max-w-lg lg:max-w-[38rem] aspect-[2/3]">
              <div className="absolute inset-0 bg-[#d4dfe5] rounded-t-full overflow-hidden">
                <div className="absolute inset-0 z-0">
                  <img
                    src="/hero_bloom.png"
                    alt="Gentle floral background representing blooming"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-secondary/30 mix-blend-overlay"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Section */}
          <div className="order-1 lg:order-2 text-center lg:text-center space-y-6 lg:space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display leading-tight text-primary">
              <span className="block font-bold">Live your life</span>
              <span className="block font-bold">in full bloom</span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-primary font-light flex justify-center">
              Therapy for Adults in Santa Monica, CA.
            </p>

            <div className="pt-4 flex justify-center">
              <button className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-primary text-primary font-medium transition-all hover:bg-primary hover:text-secondary">
                <span className="text-sm sm:text-base tracking-wide">CONNECT WITH ME</span>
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
    </div>
  );
}