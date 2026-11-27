import { getProducts } from "../services/productService";
import { useQuery } from "@tanstack/react-query";
import {
    Link,
    useSearchParams,
    useNavigate,
    useLocation
} from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";

import Navbar from "../components/layout/NavBar";
import Footer from "../components/layout/Footer";
import { useWishlist } from "../hooks/useWishlist";

const categories = [
    { label: "All", value: "all" },
    { label: "Men", value: "men" },
    { label: "Women", value: "women" },
    { label: "Accessories", value: "accessories" }
];

function Products() {

    const [searchParams, setSearchParams] = useSearchParams();
    const [sort, setSort] = useState("default");

    // Infinite Scroll
    const [visibleCount, setVisibleCount] = useState(8);
    const loadMoreRef = useRef(null);

    const navigate = useNavigate();
    const location = useLocation();

    const { user, isAuthenticated } = useSelector(
        state => state.auth
    );

    const { isInWishlist, toggleWishlist } = useWishlist();

    // URL Parameters

    const category =
        searchParams.get("category")?.toLowerCase() || "all";

    const search = searchParams.get("search")?.trim() || "";
    const searchTerm = search.toLowerCase();

    // Fetch Products

    const {
        data: products = [],
        isPending,
        isError,
        refetch
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    });

    // Category Change

    const handleCategoryChange = (selectedCategory) => {
        const nextParams = new URLSearchParams(searchParams);

        if (selectedCategory === "all") {
            nextParams.delete("category");
        } else {
            nextParams.set("category", selectedCategory);
        }

        setSearchParams(nextParams);
    };

    // Clear Search

    const handleClearSearch = () => {
        const nextParams = new URLSearchParams(searchParams);

        nextParams.delete("search");

        setSearchParams(nextParams);
    };

    // Reset Filters

    const handleResetFilters = () => {
        setSearchParams({});
        setSort("default");
        setVisibleCount(8);
    };

    // Wishlist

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

    // Filter Products

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            category === "all" ||
            product.category?.toLowerCase() === category;

        const matchesSearch =
            !searchTerm ||
            product.name?.toLowerCase().includes(searchTerm) ||
            product.category?.toLowerCase() === searchTerm;

        return matchesCategory && matchesSearch;
    });

    // Sort Products

    const sortedProducts = [...filteredProducts];

    if (sort === "price-low-high") {
        sortedProducts.sort((a, b) => a.price - b.price);

    } else if (sort === "price-high-low") {
        sortedProducts.sort((a, b) => b.price - a.price);

    } else if (sort === "name-a-z") {
        sortedProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    // Visible Products

    const visibleProducts = sortedProducts.slice(
        0,
        visibleCount
    );

    const hasMoreProducts =
        visibleCount < sortedProducts.length;

    // Reset Infinite Scroll When Filters Change

    useEffect(() => {
        setVisibleCount(8);
    }, [category, search, sort]);

    // IntersectionObserver

    useEffect(() => {
        const element = loadMoreRef.current;

        if (
            !element ||
            !hasMoreProducts ||
            isPending ||
            isError
        ) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisibleCount(prev =>
                        Math.min(prev + 8, sortedProducts.length)
                    );
                }
            },
            {
                rootMargin: "100px"
            }
        );

        observer.observe(element);

        return () => observer.disconnect();

    }, [
        visibleCount,
        sortedProducts.length,
        hasMoreProducts,
        category,
        search,
        sort,
        isPending,
        isError
    ]);

    // Dynamic Page Heading

    const pageTitle = search
        ? "SEARCH RESULTS."
        : category === "men"
            ? "MEN."
            : category === "women"
                ? "WOMEN."
                : category === "accessories"
                    ? "ACCESSORIES."
                    : "THE COLLECTION.";

    return (
        <div className="min-h-screen flex flex-col bg-white">

            <Navbar />

            <main className="flex-1">

                {/* Collection Header */}

                <section className="bg-[#FAF9F6] border-b border-black/10">

                    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 md:py-16">

                        {/* Breadcrumb */}

                        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-8">

                            <Link
                                to="/"
                                className="hover:text-black"
                            >
                                Home
                            </Link>

                            <i className="ri-arrow-right-s-line"></i>

                            <Link
                                to="/products"
                                className="hover:text-black"
                            >
                                Collection
                            </Link>

                            {category !== "all" && (
                                <>
                                    <i className="ri-arrow-right-s-line"></i>

                                    <span className="capitalize text-black">
                                        {category}
                                    </span>
                                </>
                            )}

                        </div>

                        <p className="text-xs tracking-[0.2em] font-medium text-gray-500 mb-4">
                            AURAFIT / PERFORMANCE COLLECTION
                        </p>

                        <h1 className="font-anton text-[clamp(2.5rem,7vw,6rem)] leading-none break-words">
                            {pageTitle}
                        </h1>

                        <p className="text-sm md:text-base text-gray-500 mt-5">

                            {search
                                ? `Showing results for "${search}"`
                                : "Engineered for movement. Built for performance."
                            }

                        </p>

                    </div>

                </section>

                {/* Product Collection */}

                <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-20">

                    {/* Filters and Sorting */}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200">

                        {/* Categories */}

                        <div className="flex flex-wrap items-center gap-5 md:gap-8">

                            {categories.map(cat => (

                                <button
                                    key={cat.value}
                                    type="button"
                                    aria-pressed={category === cat.value}
                                    onClick={() =>
                                        handleCategoryChange(cat.value)
                                    }
                                    className={`pb-4 pt-2 text-xs md:text-sm font-bold uppercase tracking-wider border-b-2 transition-colors ${
                                        category === cat.value
                                            ? "border-black text-black"
                                            : "border-transparent text-gray-500 hover:text-black"
                                    }`}
                                >
                                    {cat.label}
                                </button>

                            ))}

                        </div>

                        {/* Sorting */}

                        <div className="flex items-center gap-3 pb-3">

                            <label
                                htmlFor="sort"
                                className="text-xs text-gray-500"
                            >
                                Sort by:
                            </label>

                            <select
                                id="sort"
                                value={sort}
                                onChange={e => setSort(e.target.value)}
                                className="bg-white border border-gray-300 px-3 py-2 text-xs md:text-sm font-medium cursor-pointer"
                            >

                                <option value="default">
                                    Default
                                </option>

                                <option value="price-low-high">
                                    Price: Low to High
                                </option>

                                <option value="price-high-low">
                                    Price: High to Low
                                </option>

                                <option value="name-a-z">
                                    Name: A to Z
                                </option>

                            </select>

                        </div>

                    </div>

                    {/* Product Count and Active Filters */}

                    <div className="flex flex-wrap items-center justify-between gap-4 py-6">

                        <p className="text-sm text-gray-500">

                            {isPending
                                ? "Loading collection..."
                                : isError
                                    ? "Collection unavailable"
                                    : `${sortedProducts.length} ${
                                        sortedProducts.length === 1
                                            ? "product"
                                            : "products"
                                    }`
                            }

                        </p>

                        <div className="flex flex-wrap items-center gap-3">

                            {search && (

                                <button
                                    type="button"
                                    onClick={handleClearSearch}
                                    className="flex items-center gap-2 bg-[#FAF9F6] border border-gray-200 px-3 py-2 text-xs"
                                >

                                    <span className="max-w-40 truncate">
                                        {search}
                                    </span>

                                    <i className="ri-close-line text-base"></i>

                                </button>

                            )}

                            {(search ||
                                category !== "all" ||
                                sort !== "default") && (

                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="text-xs font-medium underline text-gray-500 hover:text-black"
                                >
                                    Clear all
                                </button>

                            )}

                        </div>

                    </div>

                    {/* Loading State */}

                    {isPending ? (

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">

                            {Array.from({ length: 8 }, (_, index) => (

                                <div
                                    key={index}
                                    className="motion-safe:animate-pulse"
                                >

                                    <div className="aspect-[3/4] bg-gray-100"></div>

                                    <div className="h-3 w-1/3 bg-gray-100 mt-4"></div>

                                    <div className="h-4 w-3/4 bg-gray-100 mt-3"></div>

                                    <div className="h-4 w-1/4 bg-gray-100 mt-3"></div>

                                </div>

                            ))}

                        </div>

                    ) : isError ? (

                        /* Error State */

                        <div className="text-center py-24">

                            <i className="ri-error-warning-line text-5xl text-gray-400"></i>

                            <h2 className="font-anton text-3xl mt-5">
                                SOMETHING WENT WRONG.
                            </h2>

                            <p className="text-sm text-gray-500 mt-3">
                                Unable to load the collection.
                                Please try again.
                            </p>

                            <button
                                type="button"
                                onClick={() => refetch()}
                                className="bg-black text-white px-8 py-4 text-xs font-bold tracking-wider mt-6 hover:bg-gray-800 transition-colors"
                            >
                                TRY AGAIN
                            </button>

                        </div>

                    ) : sortedProducts.length === 0 ? (

                        /* Empty State */

                        <div className="text-center py-24">

                            <i className="ri-search-line text-5xl text-gray-400"></i>

                            <h2 className="font-anton text-4xl mt-5">
                                NO MATCHES FOUND.
                            </h2>

                            <p className="text-sm text-gray-500 mt-3">

                                {search
                                    ? `No products match "${search}" with the selected filters.`
                                    : "No products found in this category."
                                }

                            </p>

                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="bg-black text-white px-8 py-4 text-xs font-bold tracking-wider mt-6 hover:bg-gray-800 transition-colors"
                            >
                                EXPLORE ALL PRODUCTS
                            </button>

                        </div>

                    ) : (

                        /* Products Grid */

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">

                            {visibleProducts.map(product => {

                                const inWishlist =
                                    isInWishlist(product.id);

                                return (

                                    <article
                                        key={product.id}
                                        className="group min-w-0"
                                    >

                                        {/* Product Image */}

                                        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">

                                            <Link
                                                to={`/products/${product.id}`}
                                                className="block w-full h-full"
                                            >

                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />

                                            </Link>

                                            {/* Wishlist */}

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleWishlistToggle(product)
                                                }
                                                aria-pressed={inWishlist}
                                                aria-label={
                                                    inWishlist
                                                        ? "Remove from wishlist"
                                                        : "Add to wishlist"
                                                }
                                                className={`absolute top-2 right-2 md:top-3 md:right-3 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center transition-colors ${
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

                                            {/* Stock Indicator */}

                                            {product.stock <= 0 ? (

                                                <span className="absolute top-2 left-2 md:top-3 md:left-3 bg-black text-white px-2 py-1 text-[9px] font-semibold uppercase">
                                                    Out of stock
                                                </span>

                                            ) : product.stock <= 5 && (

                                                <span className="absolute top-2 left-2 md:top-3 md:left-3 bg-white text-black px-2 py-1 text-[9px] font-semibold uppercase">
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

                                                <h2 className="text-sm md:text-base font-semibold line-clamp-2 hover:underline">
                                                    {product.name}
                                                </h2>

                                            </Link>

                                            <p className="text-sm md:text-base font-bold mt-2">
                                                ₹{product.price?.toLocaleString("en-IN")}
                                            </p>

                                        </div>

                                    </article>

                                );

                            })}

                        </div>

                    )}

                    {/* Infinite Scroll Observer */}

                    {!isPending && !isError && hasMoreProducts && (

                        <div
                            ref={loadMoreRef}
                            className="h-10"
                            aria-hidden="true"
                        ></div>

                    )}

                    {/* Collection Progress */}

                    {!isPending &&
                        !isError &&
                        sortedProducts.length > 0 && (

                            <div className="border-t border-gray-200 text-center mt-12 pt-8">

                                <p className="text-xs text-gray-500">

                                    Showing {visibleProducts.length} of{" "}
                                    {sortedProducts.length} products

                                </p>

                                {/* Progress Bar */}

                                <div className="w-48 h-1 bg-gray-200 mx-auto mt-4 overflow-hidden">

                                    <div
                                        className="h-full bg-black transition-all duration-300"
                                        style={{
                                            width: `${
                                                visibleProducts.length /
                                                sortedProducts.length * 100
                                            }%`
                                        }}
                                    ></div>

                                </div>

                                {/* Manual Loading Fallback */}

                                {hasMoreProducts ? (

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setVisibleCount(prev =>
                                                Math.min(
                                                    prev + 8,
                                                    sortedProducts.length
                                                )
                                            )
                                        }
                                        className="border border-black px-8 py-3 text-xs font-bold tracking-wider mt-6 hover:bg-black hover:text-white transition-colors"
                                    >
                                        LOAD MORE
                                    </button>

                                ) : (

                                    <>

                                        <p className="text-xs text-gray-400 mt-4">
                                            You've explored the entire collection.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                window.scrollTo({
                                                    top: 0,
                                                    behavior: "smooth"
                                                })
                                            }
                                            className="inline-flex items-center gap-2 text-xs font-bold tracking-wider mt-5"
                                        >
                                            BACK TO TOP

                                            <i className="ri-arrow-up-line text-lg"></i>
                                        </button>

                                    </>

                                )}

                            </div>

                        )}

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default Products;