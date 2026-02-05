export default function GetStarted() {
    return (
        <section className="bg-primary py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                {/* Title */}
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-secondary mb-8 sm:mb-10">
                    Get started today.
                </h2>

                {/* Description */}
                <p className="text-base sm:text-lg lg:text-xl text-secondary/90 font-body leading-relaxed mb-12 sm:mb-16 max-w-3xl mx-auto">
                    I offer both in-person therapy from my Santa Monica office and secure telehealth sessions for clients located in California. Contact me to book your first session.
                </p>

                {/* CTA Button */}
                <button className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-secondary text-secondary font-medium transition-all hover:bg-secondary hover:text-primary">
                    <span className="text-sm sm:text-base tracking-wide">GET IN TOUCH</span>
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
        </section>
    );
}