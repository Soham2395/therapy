export default function OurOffice() {
    return (
        <section className="bg-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Images Section */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="aspect-[4/5] bg-secondary overflow-hidden rounded-tr-[50px]">
                            <img
                                src="/office1.jpeg"
                                alt="Therapy office interior"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="aspect-[4/5] bg-secondary overflow-hidden rounded-bl-[50px] mt-12">
                            <img
                                src="/office2.jpeg"
                                alt="Office detail"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className="space-y-8">
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-primary">
                            A Calm Space for Healing
                        </h2>

                        <div className="space-y-6 text-base sm:text-lg lg:text-xl text-primary font-body leading-relaxed">
                            <p>
                                My office in Santa Monica is designed to be a sanctuary away from the noise of daily life. It’s a space where you can feel safe to speak openly, process difficult emotions, and find moments of stillness.
                            </p>
                            <p>
                                Whether you’re coming in for an in-person session or connecting virtually, I prioritize creating an environment that feels private, comfortable, and centered on your well-being.
                            </p>
                        </div>

                        <div className="pt-4">
                            <div className="inline-flex flex-col gap-2 border-l-2 border-primary pl-6">
                                <span className="text-lg font-display font-bold text-primary">Visit Me</span>
                                <span className="text-base text-primary font-body">123th Street 45 W<br />Santa Monica, CA 90401</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
