import {ArrowUpRight} from "lucide-react"

export default function Page() {
    return (
        <section
            id="home"
            className="relative flex h-screen min-h-[650px] w-full items-end overflow-hidden"
        >
            {/* Background Video */}
            <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/hero-poster.webp"
                className="absolute inset-0 h-full w-full object-cover"
            >
                <source
                    src="/video/hero_vid.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

            {/* Hero Content */}
            <div className="relative z-10 w-full px-6 pb-24 md:px-16 lg:px-24">

                <div className="max-w-4xl">

                    <p className="mb-5 text-xs font-body uppercase tracking-[0.25em] text-white/80">
                        96 EAST · CAFE & RESTAURANT
                    </p>

                    <h1 className="font-heading text-5xl leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                        Good things happen
                        <br />
                        at <span className="italic text-[#F1EFC9]">96.</span>
                    </h1>

                    <p className="mt-6 max-w-lg text-sm leading-7 text-white/80 md:text-base">
                        From your first coffee to your last bite.
                        Make yourself at home.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-9 flex flex-wrap items-center gap-4">

                        <a
                            href="#menu"
                            className="group inline-flex items-center gap-5 bg-[#5D0014] px-7 py-4 text-xs font-body uppercase tracking-widest text-[#F1EFC9] transition-all duration-300 hover:bg-[#790F2B]"
                        >
                            Explore our menu
                            <ArrowUpRight
                                size={16}
                                strokeWidth={1.7}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>

                        <a
                            href="/order"
                            className="group inline-flex items-center gap-5 border border-white/70 px-7 py-4 text-xs font-body uppercase tracking-widest text-white transition-all duration-300 hover:bg-white hover:text-[#292923]"
                        >
                            Order now
                            <ArrowUpRight
                                size={16}
                                strokeWidth={1.7}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>

                    </div>
                </div>

                {/* Bottom Indicator */}
                <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/70 md:flex lg:right-24">
                    <span>Scroll to explore</span>
                    <span className="animate-bounce">↓</span>
                </div>

            </div>
        </section>
    );
}
