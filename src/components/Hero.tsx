export function Hero() {
    return (
        <section id="hero" className="min-h-[80vh] flex items-center">
            <div className="max-w-5xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-6">
                        <p className="text-gray-500 uppercase tracking-[0.3em] text-sm font-medium relative pl-10 before:content-[''] before:absolute before:left-0 before:top-1/2 before:w-8 before:h-px before:bg-gray-300">
                            My name is
                        </p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                            Faqih Rozaq{' '}
                            <span className="text-primary">Nugroho</span>
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                            Creative front-end developer with more than +5 years of experience
                            in enterprise companies and startup. Proficient in Javascript and
                            React. Passionate about UI/UX.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <a
                                href="#contact"
                                className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
                            >
                                Get in Touch
                            </a>
                            <a
                                href="#portfolios"
                                className="px-8 py-3 border-2 border-gray-200 text-gray-700 font-semibold rounded-lg hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5"
                            >
                                View Work
                            </a>
                        </div>
                    </div>

                    {/* Right Content - Hero Image */}
                    <div className="flex justify-center md:justify-end">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-blue-200/30 rounded-full blur-3xl scale-110"></div>
                            <img
                                src="/images/hero.svg"
                                alt="Developer illustration"
                                className="relative w-full max-w-md drop-shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
