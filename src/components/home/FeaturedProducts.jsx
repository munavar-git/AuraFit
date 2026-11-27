import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import { getProducts } from "../../services/productService";
import { useWishlist } from "../../hooks/useWishlist";

function FeaturedProducts() {
    const navigate = useNavigate();
    const location = useLocation();

    const { user, isAuthenticated } = useSelector(
        state => state.auth
    );

    const { isInWishlist, toggleWishlist } = useWishlist();

    const {
        data: products = [],
        isPending,
        isError
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    });

    const featuredProducts = products
        .filter(product => product.featured)
        .slice(0, 4);

    const handleWishlistToggle = (product) => {
        if (!isAuthenticated) {
            navigate("/login", {
                state: { from: location }
            });
            return;
        }

        if (user?.role === "admin") {
            navigate("/admin");
            return;
        }

        toggleWishlist(product);
    };

    return (
        <section className="bg-white py-14 md:py-24">

            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Section Header */}

                <div className="flex flex-wrap items-end justify-between gap-5 mb-10">

                    <div>

                        <p className="text-xs tracking-[0.2em] font-medium text-gray-500 mb-4">
                            02 / SELECTED FOR PERFORMANCE
                        </p>

                        <h2
                            style={{
                                fontFamily: "'Anton', Impact, sans-serif"
                            }}
                            className="text-5xl md:text-7xl leading-none"
                        >
                            THE ESSENTIALS.
                        </h2>

                        <p className="text-sm text-gray-500 mt-4">
                            Everyday gear. Extraordinary performance.
                        </p>

                    </div>

                    <Link
                        to="/products"
                        className="flex items-center gap-3 border-b border-black pb-1 text-xs font-bold tracking-wider"
                    >
                        VIEW ALL
                        <i className="ri-arrow-right-up-line text-lg"></i>
                    </Link>

                </div>

                {/* Product Content */}

                {isPending ? (

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        {Array.from({ length: 4 }, (_, index) => (
                            <div
                                key={index}
                                className="animate-pulse"
                            >
                                <div className="aspect-[3/4] bg-gray-100"></div>

                                <div className="h-3 w-1/3 bg-gray-100 mt-4"></div>

                                <div className="h-4 w-3/4 bg-gray-100 mt-3"></div>

                                <div className="h-4 w-1/4 bg-gray-100 mt-3"></div>
                            </div>
                        ))}

                    </div>

                ) : isError ? (

                    <div className="text-center py-16">

                        <p className="text-sm text-red-600">
                            Unable to load featured products.
                        </p>

                    </div>

                ) : featuredProducts.length === 0 ? (

                    <div className="text-center py-16">

                        <p className="text-sm text-gray-500">
                            No featured products available.
                        </p>

                        <Link
                            to="/products"
                            className="inline-block text-sm font-bold underline mt-4"
                        >
                            Explore collection
                        </Link>

                    </div>

                ) : (

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">

                        {featuredProducts.map(product => {

                            const inWishlist = isInWishlist(product.id);

                            return (
                                <div
                                    key={product.id}
                                    className="group min-w-0"
                                >

                                    {/* Product Image */}

                                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">

                                        <Link to={`/products/${product.id}`}>

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                loading="lazy"
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />

                                        </Link>

                                        {/* Wishlist Button */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleWishlistToggle(product)
                                            }
                                            aria-label={
                                                inWishlist
                                                    ? "Remove from wishlist"
                                                    : "Add to wishlist"
                                            }
                                            aria-pressed={inWishlist}
                                            className={`absolute top-3 right-3 w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-white transition-colors ${
                                                inWishlist
                                                    ? "text-red-500"
                                                    : "text-black hover:text-red-500"
                                            }`}
                                        >

                                            <i className={`${
                                                inWishlist
                                                    ? "ri-heart-fill"
                                                    : "ri-heart-line"
                                            } text-lg`}></i>

                                        </button>

                                        {/* Stock Status */}

                                        {product.stock <= 0 ? (

                                            <span className="absolute top-3 left-3 bg-black text-white px-2 py-1 text-[9px] font-semibold uppercase tracking-wide">
                                                Out of stock
                                            </span>

                                        ) : product.stock <= 5 && (

                                            <span className="absolute top-3 left-3 bg-white text-black px-2 py-1 text-[9px] font-semibold uppercase tracking-wide">
                                                Only {product.stock} left
                                            </span>

                                        )}

                                    </div>

                                    {/* Product Information */}

                                    <div className="pt-4">

                                        <p className="text-[10px] uppercase tracking-widest text-gray-500">
                                            {product.category}
                                        </p>

                                        <Link
                                            to={`/products/${product.id}`}
                                            className="block mt-2"
                                        >

                                            <h3 className="text-sm md:text-base font-semibold line-clamp-2 hover:underline">
                                                {product.name}
                                            </h3>

                                        </Link>

                                        <p className="text-sm md:text-base font-bold mt-2">
                                            ₹{product.price.toLocaleString("en-IN")}
                                        </p>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                )}

            </div>

        </section>
    );
}

export default FeaturedProducts;