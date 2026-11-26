import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../slices/adminProductSlice";
import { fetchUsers } from "../slices/adminUserSlice";
import { fetchOrders } from "../slices/adminOrderSlice";

import StatCard from "../components/dashboard/StatCard";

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

    // Performance metrics

    const totalOrderValue = orders
        .filter(order => order.status !== "Cancelled")
        .reduce((sum, order) => sum + Number(order.total), 0);

    const totalUnits = products.reduce(
        (sum, product) => sum + Number(product.stock),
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

    const isLoading =
        productsLoading || usersLoading || ordersLoading;

    const error =
        productsError || usersError || ordersError;

    if (isLoading) {
        return <p className="text-gray-500">Loading dashboard...</p>;
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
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
                    <StatCard
                        key={stat.label}
                        {...stat}
                    />
                ))}

            </div>

        </div>
    );
}

export default Dashboard;