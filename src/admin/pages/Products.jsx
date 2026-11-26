import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    fetchProducts,
    removeProduct
} from "../slices/adminProductSlice";

import ProductTable from "../components/ProductTable";
import Pagination from "../components/Pagination";

function Products() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        products,
        isLoading,
        isSubmitting,
        error
    } = useSelector(state => state.adminProducts);

    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [deleteError, setDeleteError] = useState("");

    const itemsPerPage = 5;

    // Fetch products
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    // Search
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(
            search.trim().toLowerCase()
        )
    );

    // Pagination
    const totalPages = Math.ceil(
        filteredProducts.length / itemsPerPage
    );

    const activePage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    const lastIndex = activePage * itemsPerPage;
    const firstIndex = lastIndex - itemsPerPage;

    const currentProducts = filteredProducts.slice(
        firstIndex,
        lastIndex
    );

    function handleSearch(e) {
        setSearch(e.target.value);
        setCurrentPage(1);
    }

    function handleEdit(id) {
        navigate(`/admin/products/edit/${id}`);
    }

    async function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        setDeleteError("");

        try {
            await dispatch(removeProduct(id)).unwrap();

            setCurrentPage(
                Math.min(
                    activePage,
                    Math.max(
                        Math.ceil(
                            (filteredProducts.length - 1) / itemsPerPage
                        ),
                        1
                    )
                )
            );
        } catch (err) {
            setDeleteError(
                err.message || "Failed to delete product."
            );
        }
    }

    if (isLoading) {
        return (
            <p className="text-gray-500">
                Loading products...
            </p>
        );
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Products
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage your product inventory
                    </p>
                </div>

                <button
                    onClick={() => navigate("/admin/products/add")}
                    disabled={isSubmitting}
                    className="bg-black text-white px-5 py-3 rounded-lg text-sm font-medium disabled:opacity-50"
                >
                    + Add Product
                </button>

            </div>

            {/* Search */}
            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 max-w-sm">

                <i className="ri-search-line text-gray-400"></i>

                <input
                    type="search"
                    placeholder="Search products..."
                    aria-label="Search products"
                    value={search}
                    onChange={handleSearch}
                    className="w-full outline-none text-sm"
                />

            </div>

            {/* Delete Error */}
            {deleteError && (
                <p className="text-red-600 text-sm">
                    {deleteError}
                </p>
            )}

            {/* Product Table */}
            {filteredProducts.length === 0 ? (

                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
                    {search.trim()
                        ? "No matching products found."
                        : "No products found."}
                </div>

            ) : (

                <>
                    <ProductTable
                        products={currentProducts}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        isSubmitting={isSubmitting}
                    />

                    <div className="text-sm text-gray-500">
                        Showing {firstIndex + 1}–
                        {Math.min(lastIndex, filteredProducts.length)}
                        {" "}of {filteredProducts.length} products
                    </div>

                    <Pagination
                        currentPage={activePage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </>

            )}

        </div>
    );
}

export default Products;