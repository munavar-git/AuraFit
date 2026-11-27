import { Link } from "react-router-dom";
import heroImage from "../../assets/bg.jpg";

function HeroSection() {
    return (
        <section className="relative w-full h-[75svh] min-h-[480px] md:h-[calc(100svh-112px)] overflow-hidden bg-[#171717]">

            {/* Background Image */}
            <img
                src={heroImage}
                alt="AURAFIT performance sportswear campaign"
                className="absolute inset-0 w-full h-full object-cover object-[60%_center] md:object-center"
                fetchPriority="high"
            />

            {/* Mobile Overlay */}
            <div className="absolute inset-0 bg-black/40 md:bg-transparent" />

            {/* Hero Content */}
            <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end md:justify-center pb-12 md:pb-0 text-white">

                <p className="text-[10px] md:text-xs tracking-[0.25em] font-medium mb-5">
                    THE PERFORMANCE COLLECTION
                </p>

                <h1
                    style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                    className="text-[clamp(4.5rem,8.5vw,9rem)] leading-[0.95] tracking-normal"
                >
                    NO
                    <br />
                    LIMITS.
                </h1>

                <p className="text-sm md:text-base text-white/75 mt-6">
                    Made for those who push further.
                </p>

                <div className="mt-8">

                    <Link
                        to="/products"
                        className="inline-flex items-center justify-between gap-10 bg-white text-black px-7 py-4 text-xs font-bold tracking-wider hover:bg-gray-200 transition-colors"
                    >
                        SHOP COLLECTION

                        <i className="ri-arrow-right-line text-lg"></i>
                    </Link>

                </div>

            </div>

        </section>
    );
}

export default HeroSection;