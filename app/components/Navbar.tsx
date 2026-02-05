"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Show navbar if scrolling up or at the very top
            if (currentScrollY < lastScrollY || currentScrollY < 50) {
                setIsVisible(true);
            } else {
                // Hide navbar if scrolling down and not at the top
                setIsVisible(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 bg-secondary border-b border-primary/20 transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
                }`}
        >
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-18 sm:h-24">
                    {/* Logo/Brand */}
                    <a
                        href="/"
                        className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-primary hover:opacity-70 transition-opacity"
                    >
                        Dr. Maya Reynolds
                    </a>

                    {/* Navigation Links */}
                    <div className="flex items-center gap-8 lg:gap-12">
                        <a
                            href="#blog"
                            className="text-lg sm:text-xl lg:text-2xl font-display text-primary hover:opacity-70 transition-opacity"
                        >
                            Blog
                        </a>
                        <a
                            href="#contact"
                            className="text-lg sm:text-xl lg:text-2xl font-display text-primary hover:opacity-70 transition-opacity"
                        >
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}