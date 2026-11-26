import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchProducts } from "../slices/adminProductSlice";
import { fetchUsers } from "../slices/adminUserSlice";
import { fetchOrders } from "../slices/adminOrderSlice";

import SalesOverview from "../components/SalesOverview";

const statusColors = {
    Processing: {
        bar: "bg-amber-500",
        badge: "bg-amber-50 text-amber-700"
    },
    Confirmed: {
        bar: "bg-blue-500",
        badge: "bg-blue-50 text-blue-700"
    },
    Shipped: {
        bar: "bg-purple-500",
        badge: "bg-purple-50 text-purple-700"
    },
    Delivered: {
        bar: "bg-green-600",
        badge: "bg-green-50 text-green-700"
    },
    Cancelled: {
        bar: "bg-red-500",
        badge: "bg-red-50 text-red-700"
    }
};

function Dashboard() {
    const dispatch = useDispatch();

    const {
        products,
        isLoading: productsLoading,
        error: productsError
    } = useSelector(state => state.adminProducts);

    const {
        users,
        isLoading: usersLoading,
        error: usersError
    } = useSelector(state => state.adminUsers);

    const {
        orders,
        isLoading: ordersLoading,
        error: ordersError
    } = useSelector(state => state.adminOrders);

    useEffect(() => {
        dispatch(fetchProducts());
        dispatch(fetchUsers());
        dispatch(fetchOrders());
    }, [dispatch]);

    // Performance Metrics

    const totalOrderValue = orders
        .filter(order => order.status !== "Cancelled")
        .reduce((sum, order) => sum + Number(order.total ?? 0), 0);

    const totalUnits = products.reduce(
        (sum, product) => sum + Number(product.stock ?? 0),
        0
    );

    const processingOrders = orders.filter(
        order => order.status === "Processing"
    ).length;

    const blockedUsers = users.filter(
        user => user.isBlocked
    ).length;

    const stats = [
        {
            label: "Order Value",
            value: `₹${totalOrderValue.toLocaleString("en-IN")}`,
            description: "Excluding cancelled orders",
            icon: "ri-money-rupee-circle-line",
            path: "/admin/orders"
        },
        {
            label: "Total Orders",
            value: orders.length,
            description: `${processingOrders} awaiting confirmation`,
            icon: "ri-shopping-bag-3-line",
            path: "/admin/orders"
        },
        {
            label: "Products",
            value: products.length,
            description: `${totalUnits} units in stock`,
            icon: "ri-box-3-line",
            path: "/admin/products"
        },
        {
            label: "Customers",
            value: users.length,
            description: `${blockedUsers} blocked accounts`,
            icon: "ri-group-line",
            path: "/admin/users"
        }
    ];

    // Recent Orders

    const recentOrders = [...orders]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    // Order Fulfillment

    const statusData = Object.keys(statusColors).map(status => ({
        status,
        count: orders.filter(
            order => order.status === status
        ).length
    }));

    // Inventory Watch

    const lowStockProducts = products.filter(
        product => product.stock > 0 && product.stock <= 5
    );

    const outOfStockProducts = products.filter(
        product => product.stock === 0
    );

    const inventoryWatch = products
        .filter(product => product.stock <= 5)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5);
    const isLoading =
        productsLoading || usersLoading || ordersLoading;

    const error =
        productsError || usersError || ordersError;

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-32">
                <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin"></div>

                <p className="text-sm text-gray-500 mt-4">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 p-5">
                <p className="text-sm text-red-600">
                    {error}
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Page Header */}

            <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">
                    Administration / Overview
                </p>

                <div className="flex flex-wrap items-end justify-between gap-4 mt-4">

                    <div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                            OVERVIEW.
                        </h1>

                        <p className="text-sm text-gray-500 mt-2">
                            Your store at a glance.
                        </p>
                    </div>

                    <p className="text-xs uppercase tracking-wider text-gray-500">
                        {new Date().toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                        })}
                    </p>

                </div>
            </div>

            {/* Performance Metrics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {stats.map(stat => (
                    <Link
                        key={stat.label}
                        to={stat.path}
                        className="bg-white border border-gray-200 p-5 hover:border-black transition-colors"
                    >

                        <div className="flex items-center justify-between gap-2">

                            <p className="text-sm text-gray-500">
                                {stat.label}
                            </p>

                            <i className={`${stat.icon} text-lg text-gray-500`}></i>

                        </div>

                        <h2 className="text-3xl font-bold tracking-tight mt-4">
                            {stat.value}
                        </h2>

                        <p className="text-[10px] uppercase tracking-wider text-gray-500 mt-3">
                            {stat.description}
                        </p>

                    </Link>
                ))}

            </div>

            {/* Main Dashboard Grid */}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column */}

                <div className="lg:col-span-2 min-w-0 space-y-6">

                    {/* 01 — Sales Overview */}

                    <SalesOverview orders={orders} />

                    {/* 02 — Recent Orders */}

                    <div className="bg-white border border-gray-200">

                        <div className="flex items-center justify-between gap-3 p-5">

                            <div className="flex items-center gap-3">

                                <span className="w-7 h-7 shrink-0 border border-gray-300 rounded-full flex items-center justify-center text-xs">
                                    02
                                </span>

                                <h2 className="text-sm font-bold tracking-wider">
                                    RECENT ORDERS
                                </h2>

                            </div>

                            <Link
                                to="/admin/orders"
                                className="text-xs text-gray-500 hover:text-black whitespace-nowrap"
                            >
                                View all →
                            </Link>

                        </div>

                        {recentOrders.length === 0 ? (

                            <div className="text-center py-12">

                                <i className="ri-shopping-bag-3-line text-3xl text-gray-300"></i>

                                <p className="text-sm text-gray-500 mt-3">
                                    No orders found.
                                </p>

                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full text-left text-sm">

                                    <thead className="bg-gray-50 border-y border-gray-200 text-gray-500">
                                        <tr>
                                            <th className="px-5 py-3 font-medium whitespace-nowrap">
                                                Order ID
                                            </th>

                                            <th className="px-5 py-3 font-medium">
                                                Customer
                                            </th>

                                            <th className="px-5 py-3 font-medium">
                                                Status
                                            </th>

                                            <th className="px-5 py-3 font-medium">
                                                Total
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">

                                        {recentOrders.map(order => (
                                            <tr
                                                key={order.id}
                                                className="hover:bg-gray-50 transition"
                                            >

                                                <td className="px-5 py-4">

                                                    <Link
                                                        to={`/admin/orders/${order.id}`}
                                                        className="font-semibold hover:underline whitespace-nowrap"
                                                    >
                                                        #{order.id}
                                                    </Link>

                                                </td>

                                                <td className="px-5 py-4 capitalize">
                                                    {order.customerName || "Unknown"}
                                                </td>

                                                <td className="px-5 py-4">

                                                    <span
                                                        className={`text-xs font-medium px-2 py-1 whitespace-nowrap ${statusColors[order.status]?.badge ||
                                                            "bg-gray-100 text-gray-700"
                                                            }`}
                                                    >
                                                        {order.status || "Unknown"}
                                                    </span>

                                                </td>

                                                <td className="px-5 py-4 font-medium whitespace-nowrap">
                                                    ₹{Number(order.total ?? 0).toLocaleString("en-IN")}
                                                </td>

                                            </tr>
                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </div>

                {/* Right Column */}

                <div className="min-w-0 space-y-6">

                    {/* 03 — Order Fulfillment */}

                    <div className="bg-white border border-gray-200 p-5">

                        <div className="flex items-center gap-3">

                            <span className="w-7 h-7 shrink-0 border border-gray-300 rounded-full flex items-center justify-center text-xs">
                                03
                            </span>

                            <h2 className="text-sm font-bold tracking-wider">
                                ORDER FULFILLMENT
                            </h2>

                        </div>

                        {/* Total Orders */}

                        <div className="flex items-baseline gap-2 mt-6">

                            <h3 className="text-3xl font-bold">
                                {orders.length}
                            </h3>

                            <span className="text-sm text-gray-500">
                                Total orders
                            </span>

                        </div>

                        {/* Segmented Status Bar */}

                        <div className="flex h-2 bg-gray-100 gap-0.5 mt-5 overflow-hidden">

                            {statusData
                                .filter(item => item.count > 0)
                                .map(item => (
                                    <div
                                        key={item.status}
                                        className={statusColors[item.status].bar}
                                        style={{
                                            width: `${(item.count / orders.length) * 100}%`
                                        }}
                                        title={`${item.status}: ${item.count}`}
                                    />
                                ))}

                        </div>

                        {/* Status Breakdown */}

                        <div className="space-y-4 mt-6">

                            {statusData.map(item => (
                                <div
                                    key={item.status}
                                    className="flex items-center justify-between"
                                >

                                    <div className="flex items-center gap-3">

                                        <span
                                            className={`w-2 h-2 rounded-full ${statusColors[item.status].bar
                                                }`}
                                        />

                                        <span className="text-sm text-gray-600">
                                            {item.status}
                                        </span>

                                    </div>

                                    <span className="text-sm font-semibold">
                                        {String(item.count).padStart(2, "0")}
                                    </span>

                                </div>
                            ))}

                        </div>

                        <div className="border-t border-gray-200 mt-6 pt-4">

                            <Link
                                to="/admin/orders"
                                className="text-xs text-gray-500 hover:text-black"
                            >
                                Manage orders →
                            </Link>

                        </div>

                    </div>

                    {/* 04 — Inventory Watch */}

                    <div className="bg-white border border-gray-200 p-5">

                        <div className="flex items-center justify-between gap-3">

                            <div className="flex items-center gap-3">

                                <span className="w-7 h-7 shrink-0 border border-gray-300 rounded-full flex items-center justify-center text-xs">
                                    04
                                </span>

                                <h2 className="text-sm font-bold tracking-wider">
                                    INVENTORY WATCH
                                </h2>

                            </div>

                            <i className="ri-box-3-line text-xl text-gray-500"></i>

                        </div>

                        <p className="text-xs text-gray-500 mt-3">
                            Products requiring attention
                        </p>

                        {/* Inventory Statistics */}

                        <div className="grid grid-cols-2 gap-3 mt-5">

                            <div className="bg-gray-50 p-4">

                                <p className="text-xs text-gray-500">
                                    Low stock
                                </p>

                                <h3 className="text-2xl font-bold text-amber-600 mt-2">
                                    {String(lowStockProducts.length).padStart(2, "0")}
                                </h3>

                            </div>

                            <div className="bg-gray-50 p-4">

                                <p className="text-xs text-gray-500">
                                    Out of stock
                                </p>

                                <h3 className="text-2xl font-bold text-red-600 mt-2">
                                    {String(outOfStockProducts.length).padStart(2, "0")}
                                </h3>

                            </div>

                        </div>

                        {/* Inventory List */}

                        {inventoryWatch.length === 0 ? (

                            <div className="text-center py-8">

                                <i className="ri-checkbox-circle-line text-3xl text-green-600"></i>

                                <p className="text-sm font-medium mt-3">
                                    Inventory looks good
                                </p>

                                <p className="text-xs text-gray-500 mt-1">
                                    {products.length === 0
                                        ? "No products have been added yet."
                                        : "All products have sufficient stock."}
                                </p>

                            </div>

                        ) : (

                            <div className="divide-y divide-gray-100 mt-3">

                                {inventoryWatch.map(product => (

                                    <Link
                                        key={product.id}
                                        to={`/admin/products/edit/${product.id}`}
                                        className="flex items-center gap-3 py-4 group"
                                    >

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-12 h-14 object-cover bg-gray-100"
                                        />

                                        <div className="flex-1 min-w-0">

                                            <p className="text-xs font-semibold truncate group-hover:underline">
                                                {product.name}
                                            </p>

                                            <p className="text-xs text-gray-500 capitalize mt-1">
                                                {product.category}
                                            </p>

                                        </div>

                                        <div className="text-right shrink-0">

                                            <p className={`text-xs font-medium ${product.stock === 0
                                                ? "text-red-600"
                                                : "text-amber-600"
                                                }`}>
                                                {product.stock === 0
                                                    ? "Out of stock"
                                                    : `${product.stock} left`}
                                            </p>

                                            <i className="ri-arrow-right-up-line text-gray-400 group-hover:text-black"></i>

                                        </div>

                                    </Link>

                                ))}

                            </div>

                        )}

                        <div className="border-t border-gray-200 pt-4 mt-3">

                            <Link
                                to="/admin/products"
                                className="text-xs text-gray-500 hover:text-black"
                            >
                                View inventory →
                            </Link>

                        </div>

                    </div>

                    {/* Quick Actions */}

                    <div className="bg-[#171717] text-white p-5 md:p-6">

                        <p className="text-[10px] uppercase tracking-widest text-gray-400">
                            Quick Access
                        </p>

                        <h2 className="text-2xl font-bold tracking-tight mt-3">
                            Manage your store.
                        </h2>

                        <p className="text-xs text-gray-400 mt-2">
                            Essential actions, all in one place.
                        </p>

                        <div className="flex flex-col gap-3 mt-6">

                            <Link
                                to="/admin/products/add"
                                className="flex items-center justify-between bg-white text-black px-4 py-3 hover:bg-gray-200 transition"
                            >

                                <div className="flex items-center gap-2">

                                    <i className="ri-add-line text-lg"></i>

                                    <span className="text-xs font-bold tracking-wider">
                                        ADD PRODUCT
                                    </span>

                                </div>

                                <i className="ri-arrow-right-up-line"></i>

                            </Link>

                            <Link
                                to="/admin/orders"
                                className="flex items-center justify-between border border-gray-600 px-4 py-3 hover:border-white transition"
                            >

                                <div className="flex items-center gap-2">

                                    <i className="ri-shopping-bag-3-line"></i>

                                    <span className="text-xs font-medium tracking-wider">
                                        VIEW ALL ORDERS
                                    </span>

                                </div>

                                <i className="ri-arrow-right-up-line"></i>

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;