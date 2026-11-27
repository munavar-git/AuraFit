import womenImg from "../../assets/2.svg";
import manImg from "../../assets/1.svg";
import accessory from "../../assets/3.svg";

import { Link } from "react-router-dom";

const categories = [
    {
        id: "01",
        name: "MEN.",
        description: "Shop menswear",
        image: manImg,
        path: "/products?category=men"
    },
    {
        id: "02",
        name: "WOMEN.",
        description: "Shop womenswear",
        image: womenImg,
        path: "/products?category=women"
    },
    {
        id: "03",
        name: "ACCESSORIES.",
        description: "Shop essentials",
        image: accessory,
        path: "/products?category=accessories"
    }
];

function CategorySection() {
    return (
        <section className="bg-[#FAF9F6] py-14 md:py-24">

            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Section Header */}

                <div className="flex flex-wrap items-end justify-between gap-5 mb-10">

                    <div>

                        <p className="text-xs font-medium tracking-[0.2em] text-gray-500 mb-4">
                            01 / THE COLLECTION
                        </p>

                        <h2
                            style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                            className="text-5xl md:text-7xl leading-none"
                        >
                            FIND YOUR FIT.
                        </h2>

                        <p className="text-sm text-gray-500 mt-4">
                            Different goals. One mindset.
                        </p>

                    </div>

                    <Link
                        to="/products"
                        className="flex items-center gap-3 border-b border-black pb-1 text-xs font-bold tracking-wider"
                    >
                        SHOP ALL
                        <i className="ri-arrow-right-up-line text-lg"></i>
                    </Link>

                </div>

                {/* Category Cards */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8">

                    {categories.map(category => (

                        <Link
                            key={category.id}
                            to={category.path}
                            className="group block"
                        >

                            {/* Category Image */}

                            <div className="relative aspect-[4/5] overflow-hidden bg-gray-200">

                                <img
                                    src={category.image}
                                    alt={category.description}
                                    loading="lazy"
                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />

                            </div>

                            {/* Category Information */}

                            <div className="flex items-center justify-between gap-3 pt-5">

                                <div className="min-w-0">

                                    <h3
                                        style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                                        className="text-3xl md:text-4xl"
                                    >
                                        {category.name}
                                    </h3>

                                    <p className="text-xs text-gray-500 mt-2">
                                        {category.id} / {category.description}
                                    </p>

                                </div>

                                <div className="w-11 h-11 shrink-0 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">

                                    <i className="ri-arrow-right-up-line text-xl"></i>

                                </div>

                            </div>

                        </Link>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default CategorySection;