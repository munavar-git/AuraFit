import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import lookImage from "../../assets/shop-the-look.jpg";

const lookProductIds = ["1", "3", "kS5Scp6qQZo"];

function ShopTheLook() {

    const {
        data: products = [],
        isPending,
        isError
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    });

    const lookProducts = lookProductIds
        .map(id => products.find(
            product => String(product.id) === id
        ))
        .filter(Boolean);

    return (
        <section className="bg-[#FAF9F6] py-14 md:py-24">

            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Section Heading */}

                <div className="mb-10">

                    <p className="text-xs font-medium tracking-[0.2em] text-gray-500 mb-4">
                        CURATED FOR PERFORMANCE
                    </p>

                    <h2
                        style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                        className="text-5xl md:text-7xl leading-none"
                    >
                        COMPLETE THE FIT.
                    </h2>

                    <p className="text-sm text-gray-500 mt-4">
                        Built to work better together.
                    </p>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">

                    {/* Campaign Image */}

                    <div>

                        <div className="aspect-[4/5] overflow-hidden bg-gray-200">

                            <img
                                src={lookImage}
                                alt="AURAFIT training outfit"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />

                        </div>

                        <p className="text-xs tracking-widest text-gray-500 mt-4">
                            LOOK 01 / THE TRAINING FIT
                        </p>

                    </div>

                    {/* Products */}

                    <div className="flex flex-col justify-center">

                        <h3
                            style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                            className="text-3xl md:text-4xl"
                        >
                            SHOP THE LOOK.
                        </h3>

                        <p className="text-sm text-gray-500 mt-3 mb-8">
                            Everything you need to complete
                            your training fit.
                        </p>

                        {isPending ? (

                            <div className="space-y-4 animate-pulse">

                                {[1, 2, 3].map(item => (

                                    <div
                                        key={item}
                                        className="flex gap-4 items-center border-b border-gray-200 pb-4"
                                    >

                                        <div className="w-20 h-24 bg-gray-200"></div>

                                        <div className="flex-1 space-y-3">
                                            <div className="w-1/3 h-3 bg-gray-200"></div>
                                            <div className="w-3/4 h-4 bg-gray-200"></div>
                                            <div className="w-1/4 h-3 bg-gray-200"></div>
                                        </div>

                                    </div>

                                ))}

                            </div>

                        ) : isError ? (

                            <p className="text-sm text-red-500">
                                Failed to load products.
                            </p>

                        ) : lookProducts.length === 0 ? (

                            <p className="text-sm text-gray-500">
                                Products are currently unavailable.
                            </p>

                        ) : (

                            <div className="border-t border-gray-300">

                                {lookProducts.map(product => (

                                    <Link
                                        key={product.id}
                                        to={`/products/${product.id}`}
                                        className="group flex items-center gap-4 py-5 border-b border-gray-300"
                                    >

                                        {/* Product Image */}

                                        <div className="w-20 md:w-24 aspect-[3/4] shrink-0 overflow-hidden bg-gray-100">

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                loading="lazy"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />

                                        </div>

                                        {/* Product Details */}

                                        <div className="flex-1 min-w-0">

                                            <p className="text-[10px] uppercase tracking-widest text-gray-500">
                                                {product.category}
                                            </p>

                                            <h4 className="text-sm md:text-base font-semibold mt-2 group-hover:underline">
                                                {product.name}
                                            </h4>

                                            <p className="text-sm font-bold mt-2">
                                                ₹{product.price.toLocaleString("en-IN")}
                                            </p>

                                            {product.stock <= 0 && (
                                                <p className="text-xs text-red-500 mt-2">
                                                    Out of stock
                                                </p>
                                            )}

                                        </div>

                                        {/* Arrow */}

                                        <div className="w-10 h-10 shrink-0 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">

                                            <i className="ri-arrow-right-up-line text-xl"></i>

                                        </div>

                                    </Link>

                                ))}

                            </div>

                        )}

                        <Link
                            to="/products"
                            className="flex items-center justify-between bg-black text-white px-7 py-5 mt-8 text-xs font-bold tracking-wider hover:bg-gray-800 transition-colors"
                        >

                            EXPLORE THE COLLECTION

                            <i className="ri-arrow-right-line text-xl"></i>

                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ShopTheLook;