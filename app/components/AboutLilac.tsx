export default function AboutLilac() {
  return (
    <section className="bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-primary">
              Hi, I'm Maya.
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-primary font-body leading-relaxed max-w-xl mx-auto lg:mx-0">
              I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
            </p>

            <div className="pt-4 flex justify-center">
              <button className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-primary text-primary font-medium transition-all hover:bg-primary hover:text-secondary">
                <span className="text-sm sm:text-base tracking-wide uppercase">Let's Chat</span>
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

          {/* Images Section */}
          <div className="relative h-[500px] sm:h-[600px] lg:h-[700px]">
            {/* Large Arch Image - Background */}
            <div className="absolute top-0 right-0 -translate-x-16 w-[75%] h-[90%] bg-[#d4dfe5] rounded-t-full overflow-hidden">
              <img
                src="/dr_maya_reynolds.png"
                alt="Dr. Maya Reynolds"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Small Circle Image - Foreground */}
            <div className="absolute bottom-6 right-6 w-[60%] h-[50%] rounded-full overflow-hidden shadow-lg lg:bottom-16 lg:right-0 lg:w-[55%] lg:h-[45%] lg:translate-x-1/4 lg:translate-y-1/4">


              <img
                src="/office2.jpeg"
                alt="Office detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}