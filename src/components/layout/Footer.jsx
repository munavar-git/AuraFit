import { Link } from "react-router-dom";

function Footer() {

    const handleScrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <footer className="bg-[#FAF9F6] text-black pt-14 md:pt-20 pb-6">

            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Footer Navigation */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-14">

                    {/* Brand Information */}

                    <div>

                        <p className="text-xs font-medium tracking-[0.2em] text-gray-500">
                            ENGINEERED FOR MOVEMENT.
                        </p>

                        <h2
                            style={{
                                fontFamily: "'Anton', Impact, sans-serif"
                            }}
                            className="text-3xl md:text-5xl uppercase mt-4"
                        >
                            Beyond the ordinary.
                        </h2>

                        <p className="text-sm text-gray-500 max-w-xs leading-relaxed mt-4">
                            Performance wear for those who never settle.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 text-xs font-bold tracking-wider border-b border-black pb-1 mt-6"
                        >
                            EXPLORE COLLECTION

                            <i className="ri-arrow-right-up-line text-lg"></i>

                        </Link>

                    </div>

                    {/* Navigation Links */}

                    <div className="grid grid-cols-2 gap-8">

                        {/* Shop */}

                        <div>

                            <h3 className="text-xs font-bold tracking-widest mb-6">
                                SHOP
                            </h3>

                            <ul className="space-y-4 text-sm text-gray-500">

                                <li>
                                    <Link
                                        to="/products"
                                        className="hover:text-black transition-colors"
                                    >
                                        All Products
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/products?category=men"
                                        className="hover:text-black transition-colors"
                                    >
                                        Men
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/products?category=women"
                                        className="hover:text-black transition-colors"
                                    >
                                        Women
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/products?category=accessories"
                                        className="hover:text-black transition-colors"
                                    >
                                        Accessories
                                    </Link>
                                </li>

                            </ul>

                        </div>

                        {/* Account */}

                        <div>

                            <h3 className="text-xs font-bold tracking-widest mb-6">
                                ACCOUNT
                            </h3>

                            <ul className="space-y-4 text-sm text-gray-500">

                                <li>
                                    <Link
                                        to="/profile"
                                        className="hover:text-black transition-colors"
                                    >
                                        Profile
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/orders"
                                        className="hover:text-black transition-colors"
                                    >
                                        My Orders
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/wishlist"
                                        className="hover:text-black transition-colors"
                                    >
                                        Wishlist
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        to="/cart"
                                        className="hover:text-black transition-colors"
                                    >
                                        Shopping Bag
                                    </Link>
                                </li>

                            </ul>

                        </div>

                    </div>

                </div>

                {/* Oversized Brand Wordmark */}

                <div className="border-y border-gray-300 py-6 md:py-8 overflow-hidden">

                    <Link to="/" className="block">

                        <svg
                            viewBox="0 0 1000 200"
                            className="w-full h-auto"
                            role="img"
                            aria-label="AURAFIT"
                        >

                            <text
                                x="0"
                                y="175"
                                textLength="1000"
                                lengthAdjust="spacingAndGlyphs"
                                fill="currentColor"
                                fontSize="200"
                                fontFamily="Anton, Impact, sans-serif"
                            >
                                AURAFIT
                            </text>

                        </svg>

                    </Link>

                </div>

                {/* Footer Bottom */}

                <div className="flex flex-wrap items-center justify-between gap-5 pt-6">

                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} AURAFIT. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">

                        <span className="text-xs font-medium tracking-wider text-gray-500">
                            INDIA · INR ₹
                        </span>

                        <button
                            type="button"
                            onClick={handleScrollTop}
                            aria-label="Back to top"
                            className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors"
                        >

                            <i className="ri-arrow-up-line text-xl"></i>

                        </button>

                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;