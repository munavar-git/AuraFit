import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { getProducts } from "../../services/productService";

function SearchOverlay({ onClose }) {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const {
        data: products = [],
        isPending,
        isError
    } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    });

    const searchTerm = search.trim().toLowerCase();

    const filteredProducts = searchTerm
        ? products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase() === searchTerm
        )
        : [];

    const popularSearches = [
        "T-Shirt",
        "Shorts",
        "Hoodie",
        "Men",
        "Women",
        "Accessories"
    ];

    // Close search when pressing Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    const handleSearch = (e) => {
        e.preventDefault();

        if (!searchTerm) return;

        navigate(`/products?search=${encodeURIComponent(search.trim())}`);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[60]">

            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
            />

            {/* Search Panel */}
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Product search"
                className="relative bg-white max-h-[85vh] overflow-y-auto shadow-xl"
            >

                <div className="max-w-5xl mx-auto px-6 md:px-12 py-8">

                    {/* Search Header */}
                    <div className="flex items-center justify-between mb-6">

                        <h2 className="text-2xl font-black tracking-tight">
                            SEARCH AURAFIT.
                        </h2>

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close search"
                            className="text-3xl hover:text-gray-500"
                        >
                            <i className="ri-close-line"></i>
                        </button>

                    </div>

                    {/* Search Input */}
                    <form
                        onSubmit={handleSearch}
                        className="flex items-center gap-4 border-b-2 border-black pb-3"
                    >

                        <i className="ri-search-line text-2xl"></i>

                        <input
                            type="search"
                            autoFocus
                            placeholder="Search for products..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            aria-label="Search for products"
                            className="flex-1 min-w-0 text-lg md:text-xl outline-none bg-transparent"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="text-xs text-gray-500 hover:text-black"
                            >
                                Clear
                            </button>
                        )}

                        <button
                            type="submit"
                            aria-label="View search results"
                            disabled={!searchTerm}
                            className="text-2xl disabled:opacity-30"
                        >
                            <i className="ri-arrow-right-line"></i>
                        </button>

                    </form>

                    {/* Search Content */}
                    <div className="mt-8">

                        {!searchTerm ? (

                            <div>

                                <h3 className="text-xs font-bold tracking-widest text-gray-500 mb-4">
                                    POPULAR SEARCHES
                                </h3>

                                <div className="flex flex-wrap gap-3">

                                    {popularSearches.map(term => (
                                        <button
                                            key={term}
                                            onClick={() => setSearch(term)}
                                            className="border border-gray-200 px-5 py-2.5 text-sm rounded-full hover:bg-black hover:text-white hover:border-black transition"
                                        >
                                            {term}
                                        </button>
                                    ))}

                                </div>

                            </div>

                        ) : isPending ? (

                            <p className="text-sm text-gray-500 py-8 text-center">
                                Searching products...
                            </p>

                        ) : isError ? (

                            <p className="text-sm text-red-600 py-8 text-center">
                                Unable to load products. Please try again.
                            </p>

                        ) : filteredProducts.length === 0 ? (

                            <div className="text-center py-12">

                                <i className="ri-search-eye-line text-4xl text-gray-300"></i>

                                <h3 className="text-lg font-bold mt-4">
                                    No products found
                                </h3>

                                <p className="text-sm text-gray-500 mt-2">
                                    Try a different search term.
                                </p>

                            </div>

                        ) : (

                            <>

                                {/* Results Header */}
                                <div className="flex items-center justify-between mb-5">

                                    <h3 className="text-xs font-bold tracking-widest">
                                        SEARCH RESULTS
                                    </h3>

                                    <p className="text-xs text-gray-500">
                                        {filteredProducts.length} products found
                                    </p>

                                </div>

                                {/* Product Results */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                    {filteredProducts.slice(0, 6).map(product => (

                                        <Link
                                            key={product.id}
                                            to={`/products/${product.id}`}
                                            onClick={onClose}
                                            className="flex items-center gap-4 border border-gray-100 p-3 hover:border-gray-400 transition group"
                                        >

                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-20 h-24 object-cover bg-gray-100"
                                            />

                                            <div className="flex-1 min-w-0">

                                                <p className="text-xs text-gray-500 uppercase tracking-wider">
                                                    {product.category}
                                                </p>

                                                <h3 className="text-sm font-semibold mt-1 group-hover:underline">
                                                    {product.name}
                                                </h3>

                                                <p className="text-sm font-bold mt-2">
                                                    ₹{product.price.toLocaleString("en-IN")}
                                                </p>

                                            </div>

                                            <i className="ri-arrow-right-up-line text-lg text-gray-400 group-hover:text-black"></i>

                                        </Link>

                                    ))}

                                </div>

                                {/* View All Results */}
                                <button
                                    onClick={handleSearch}
                                    className="w-full bg-black text-white py-4 mt-6 font-bold text-sm tracking-wider hover:bg-gray-800 transition"
                                >
                                    VIEW ALL {filteredProducts.length} RESULTS
                                </button>

                            </>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default SearchOverlay;