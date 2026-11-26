import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchOrders } from "../slices/adminOrderSlice";
import OrderTable from "../components/OrderTable";
import Pagination from "../components/Pagination";

function Orders() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { orders, isLoading, error } = useSelector(
        state => state.adminOrders
    );

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 5;

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    // Statistics
    const totalOrders = orders.length;

    const processingOrders = orders.filter(
        order => order.status === "Processing"
    ).length;

    const totalOrderValue = orders.reduce(
        (total, order) => total + Number(order.total),
        0
    );

    // Available statuses from API data
    const statuses = [
        ...new Set(orders.map(order => order.status))
    ];

    // Search and filter
    const searchValue = search.trim().toLowerCase();

    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            String(order.id).toLowerCase().includes(searchValue) ||
            order.customerName.toLowerCase().includes(searchValue) ||
            order.customerEmail.toLowerCase().includes(searchValue);

        const matchesStatus =
            !statusFilter || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    // Latest orders first
    const sortedOrders = [...filteredOrders].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    // Pagination
    const totalPages = Math.ceil(
        sortedOrders.length / itemsPerPage
    );

    const activePage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    const lastIndex = activePage * itemsPerPage;
    const firstIndex = lastIndex - itemsPerPage;

    const currentOrders = sortedOrders.slice(
        firstIndex,
        lastIndex
    );

    function handleSearch(e) {
        setSearch(e.target.value);
        setCurrentPage(1);
    }

    function handleStatusFilter(e) {
        setStatusFilter(e.target.value);
        setCurrentPage(1);
    }

    function handleViewDetails(id) {
        navigate(`/admin/orders/${id}`);
    }

    if (isLoading) {
        return <p className="text-gray-500">Loading orders...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Orders
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Manage and track customer orders
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <p className="text-sm text-gray-500">
                        Total Orders
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {totalOrders}
                    </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <p className="text-sm text-gray-500">
                        Processing Orders
                    </p>

                    <h2 className="text-3xl font-bold mt-2 text-amber-600">
                        {processingOrders}
                    </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <p className="text-sm text-gray-500">
                        Total Order Value
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        ₹{totalOrderValue.toLocaleString("en-IN")}
                    </h2>
                </div>

            </div>

            {/* Search and Filter */}
            <div className="flex flex-wrap items-center gap-4">

                <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 w-full sm:max-w-sm">

                    <i className="ri-search-line text-gray-400"></i>

                    <input
                        type="search"
                        placeholder="Search orders..."
                        aria-label="Search orders"
                        value={search}
                        onChange={handleSearch}
                        className="w-full outline-none text-sm"
                    />

                </div>

                <select
                    value={statusFilter}
                    onChange={handleStatusFilter}
                    aria-label="Filter orders by status"
                    className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none"
                >
                    <option value="">All Statuses</option>

                    {statuses.map(status => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}
                </select>

            </div>

            {/* Order Table */}
            {sortedOrders.length === 0 ? (

                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
                    {search.trim() || statusFilter
                        ? "No matching orders found."
                        : "No orders found."}
                </div>

            ) : (

                <>
                    <OrderTable
                        orders={currentOrders}
                        onViewDetails={handleViewDetails}
                    />

                    <p className="text-sm text-gray-500">
                        Showing {firstIndex + 1}–
                        {Math.min(lastIndex, sortedOrders.length)}
                        {" "}of {sortedOrders.length} orders
                    </p>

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

export default Orders;