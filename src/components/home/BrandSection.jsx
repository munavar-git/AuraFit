import { Link } from "react-router-dom";

function BrandSection() {
    return (
        <section className="bg-[#101010] text-white py-16 md:py-24">

            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Section Header */}

                <div className="flex items-center justify-between pb-6 border-b border-white/20">

                    <p className="text-xs tracking-[0.2em] font-medium text-gray-400">
                        03 / THE AURAFIT STANDARD
                    </p>

                    <i className="ri-arrow-right-up-line text-3xl text-gray-500"></i>

                </div>

                {/* Brand Manifesto */}

                <h2
                    style={{
                        fontFamily: "'Anton', Impact, sans-serif"
                    }}
                    className="text-[clamp(2.75rem,9vw,8rem)] leading-[1.05] mt-10"
                >
                    MORE THAN

                    <span
                        className="block text-transparent"
                        style={{
                            WebkitTextStroke: "1px white"
                        }}
                    >
                        SPORTSWEAR.
                    </span>

                    A MINDSET.
                </h2>

                {/* Brand Description */}

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-10">

                    <div className="max-w-md">

                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                            For the early mornings. The extra reps.
                            The days you show up when no one is watching.
                        </p>

                        <p className="text-white text-sm md:text-base font-medium mt-4">
                            Made for the pursuit of better.
                        </p>

                    </div>

                    <Link
                        to="/products"
                        className="inline-flex self-start items-center justify-between gap-8 border border-white/50 px-7 py-4 text-xs font-bold tracking-wider hover:bg-white hover:text-black transition-colors"
                    >
                        EXPLORE AURAFIT

                        <i className="ri-arrow-right-up-line text-lg"></i>

                    </Link>

                </div>

                {/* Brand Values */}

                <div className="grid grid-cols-3 gap-3 border-t border-white/20 mt-14 pt-8">

                    {["DISCIPLINE.", "PURPOSE.", "PROGRESS."].map((value, index) => (

                        <div key={value}>

                            <p className="text-xs text-gray-500 mb-3">
                                0{index + 1}
                            </p>

                            <h3
                                style={{
                                    fontFamily: "'Anton', Impact, sans-serif"
                                }}
                                className="text-lg sm:text-3xl md:text-5xl"
                            >
                                {value}
                            </h3>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default BrandSection;