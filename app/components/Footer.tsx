export default function Footer() {
    return (
        <footer className="bg-white border-t border-primary/20">
            <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-20">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-24 md:gap-x-6">

                    {/* Brand & Contact */}
                    <div className="space-y-6 md:col-start-1 md:col-span-16">
                        <h3 className="text-3xl sm:text-4xl md:text-5xl font-display text-primary">
                            Dr. Maya Reynolds, PsyD
                        </h3>

                        <div className="text-lg text-primary">
                            <p>123th Street 45 W</p>
                            <p>Santa Monica, CA 90401</p>
                        </div>

                        <div className="pt-6 text-lg text-primary">
                            <p>
                                <a
                                    href="mailto:mayareynolds@gmail.com"
                                    className="underline underline-offset-4 hover:opacity-70 transition"
                                >
                                    mayareynolds@gmail.com
                                </a>
                            </p>
                            <p>
                                <a
                                    href="tel:5555555555"
                                    className="underline underline-offset-4 hover:opacity-70 transition"
                                >
                                    (555) 555-5555
                                </a>
                            </p>
                        </div>
                    </div>

                    {/* Hours — starts at column 18 */}
                    <div className="space-y-6 md:col-start-18 md:col-span-4">
                        <h4 className="text-3xl md:text-4xl font-display text-primary">
                            Hours
                        </h4>
                        <div className="text-lg text-primary">
                            <p>Monday – Friday</p>
                            <p>10am – 6pm</p>
                        </div>
                    </div>

                    {/* Find — starts at column 22 */}
                    <div className="space-y-6 md:col-start-22 md:col-span-3 text-left md:text-right">
                        <h4 className="text-3xl md:text-4xl font-display text-primary">
                            Find
                        </h4>
                        <nav className="text-lg text-primary">
                            <p><a href="#home" className="underline underline-offset-4 hover:opacity-70">Home</a></p>
                            <p><a href="#contact" className="underline underline-offset-4 hover:opacity-70">Contact</a></p>
                            <p><a href="#blog" className="underline underline-offset-4 hover:opacity-70">Blog</a></p>
                        </nav>
                    </div>

                </div>
            </div>
        </footer>
    );
}
