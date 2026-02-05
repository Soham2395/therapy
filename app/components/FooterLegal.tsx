export default function FooterLegal() {
    return (
        <div className="bg-secondary">
            <div className="mx-auto max-w-[1500px] px-6 py-10 md:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-24">

                    {/* Legal Links */}
                    <div className="md:col-start-2 md:col-span-22 text-center">
                        <p className="text-md text-primary space-x-4 underline underline-offset-4">
                            <a href="/privacy-policy" className="hover:opacity-70 transition">
                                Privacy & Cookies Policy
                            </a>
                            <a href="/good-faith-estimate" className="hover:opacity-70 transition">
                                Good Faith Estimate
                            </a>
                            <a href="/terms-conditions" className="hover:opacity-70 transition">
                                Website Terms & Conditions
                            </a>
                            <a href="/disclaimer" className="hover:opacity-70 transition">
                                Disclaimer
                            </a>
                        </p>
                    </div>

                    {/* Copyright */}
                    <div className="md:col-start-6 md:col-span-16 text-center">
                        <p className="mt-10 text-md text-primary">
                            All Rights Reserved © 2026 Dr. Maya Reynolds, PsyD.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}
