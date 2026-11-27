import { Link } from "react-router-dom";
import campaignImage from "../../assets/training-campaign1.jpg";

function CampaignSection() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 bg-[#E8E5DF]">

            {/* Campaign Content */}
            <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 md:py-20">

                <p className="text-xs font-medium tracking-[0.2em] text-gray-600">
                    AURAFIT / THE TRAINING EDIT
                </p>

                <h2
                    style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                    className="text-[clamp(3.5rem,7vw,7rem)] leading-none mt-8"
                >
                    BUILT
                    <br />
                    FOR THE
                    <br />
                    GRIND.
                </h2>

                <p className="text-sm md:text-base text-gray-600 max-w-xs leading-relaxed mt-6">
                    From the first rep to the last.
                    Gear that moves with you.
                </p>

                <div className="mt-8">

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-8 bg-black text-white px-7 py-4 text-xs font-bold tracking-wider hover:bg-gray-800 transition-colors"
                    >
                        EXPLORE THE EDIT

                        <i className="ri-arrow-right-up-line text-xl"></i>
                    </Link>

                </div>

                <div className="border-t border-black/20 mt-12 pt-5">
                    <p className="text-[10px] tracking-widest text-gray-500">
                        01 — PERFORMANCE SERIES
                    </p>
                </div>

            </div>

            {/* Campaign Image */}
            <div className="relative min-h-[400px] md:min-h-[600px] overflow-hidden">

                <img
                    src={campaignImage}
                    alt="AURAFIT training collection campaign"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                />

            </div>

        </section>
    );
}

export default CampaignSection;