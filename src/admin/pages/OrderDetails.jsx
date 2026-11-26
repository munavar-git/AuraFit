import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

import {
    fetchOrderById,
    changeOrderStatus
} from "../slices/adminOrderSlice";

const statusTransitions = {
    Processing: ["Confirmed", "Cancelled"],
    Confirmed: ["Shipped", "Cancelled"],
    Shipped: ["Delivered"],
    Delivered: [],
    Cancelled: []
};

const statusColors = {
    Processing: "bg-amber-50 text-amber-700",
    Confirmed: "bg-blue-50 text-blue-700",
    Shipped: "bg-purple-50 text-purple-700",
    Delivered: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700"
};

function OrderDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const {
        selectedOrder,
        isDetailsLoading,
        isUpdating,
        detailsError,
        mutationError
    } = useSelector(state => state.adminOrders);

    const [newStatus, setNewStatus] = useState("");

    // Fetch order details
    useEffect(() => {
        setNewStatus("");
        dispatch(fetchOrderById(id));
    }, [dispatch, id]);

    // Update order status
    async function handleStatusUpdate() {
        const allowedStatuses =
            statusTransitions[selectedOrder?.status] || [];

        if (!allowedStatuses.includes(newStatus)) return;

        const confirmed = window.confirm(
            `Change order status to ${newStatus}?`
        );

        if (!confirmed) return;

        try {
            await dispatch(changeOrderStatus({
                id: selectedOrder.id,
                status: newStatus
            })).unwrap();

            setNewStatus("");

        } catch {
            // Error is displayed using mutationError
        }
    }

    // Loading state
    if (isDetailsLoading) {
        return (
            <p className="text-gray-500">
                Loading order details...
            </p>
        );
    }

    // Error state
    if (detailsError) {
        return (
            <div className="space-y-4">

                <p className="text-red-600">
                    {detailsError}
                </p>

                <Link
                    to="/admin/orders"
                    className="underline text-sm"
                >
                    Back to Orders
                </Link>

            </div>
        );
    }

    if (!selectedOrder || String(selectedOrder.id) !== id) {
        return (
            <p className="text-gray-500">
                Loading order details...
            </p>
        );
    }

    const order = selectedOrder;

    const availableStatuses =
        statusTransitions[order.status] || [];

    return (
        <div className="space-y-6">

            {/* Back Button */}
            <Link
                to="/admin/orders"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
            >
                <i className="ri-arrow-left-line"></i>
                Back to Orders
            </Link>

            {/* Order Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Order Details
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Order #{order.id}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                        Placed on{" "}
                        {new Date(order.createdAt).toLocaleString("en-IN")}
                    </p>
                </div>

                <span
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        statusColors[order.status] ||
                        "bg-gray-100 text-gray-700"
                    }`}
                >
                    {order.status}
                </span>

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Section */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Ordered Products */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">

                        <h2 className="text-lg font-semibold mb-6">
                            Ordered Products
                        </h2>

                        <div className="divide-y divide-gray-100">

                            {order.items.map((item, index) => (
                                <div
                                    key={`${item.id}-${item.size}-${index}`}
                                    className="flex flex-wrap items-center gap-4 py-4"
                                >

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-20 h-24 object-cover rounded-lg"
                                    />

                                    <div className="flex-1 min-w-40">

                                        <h3 className="font-medium">
                                            {item.name}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Size: {item.size || "N/A"}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.quantity}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Unit Price: ₹{item.price.toLocaleString("en-IN")}
                                        </p>

                                    </div>

                                    <p className="font-semibold">
                                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                    </p>

                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Order Summary */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">

                        <h2 className="text-lg font-semibold mb-5">
                            Order Summary
                        </h2>

                        <div className="space-y-4 text-sm">

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Subtotal
                                </span>

                                <span>
                                    ₹{order.subtotal.toLocaleString("en-IN")}
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span className="text-gray-500">
                                    Shipping Fee
                                </span>

                                <span>
                                    {order.shippingFee === 0
                                        ? "Free"
                                        : `₹${order.shippingFee.toLocaleString("en-IN")}`}
                                </span>

                            </div>

                            <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold">

                                <span>Total</span>

                                <span>
                                    ₹{order.total.toLocaleString("en-IN")}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Right Section */}
                <div className="space-y-6">

                    {/* Order Status Management */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">

                        <h2 className="text-lg font-semibold">
                            Order Status
                        </h2>

                        <div>
                            <p className="text-sm text-gray-500 mb-2">
                                Current Status
                            </p>

                            <span
                                className={`inline-block px-3 py-1.5 rounded-lg text-sm font-medium ${
                                    statusColors[order.status] ||
                                    "bg-gray-100 text-gray-700"
                                }`}
                            >
                                {order.status}
                            </span>
                        </div>

                        {availableStatuses.length > 0 ? (
                            <>

                                <div className="flex flex-col gap-2">

                                    <label
                                        htmlFor="orderStatus"
                                        className="text-sm font-medium"
                                    >
                                        Change Status
                                    </label>

                                    <select
                                        id="orderStatus"
                                        value={newStatus}
                                        onChange={(e) =>
                                            setNewStatus(e.target.value)
                                        }
                                        disabled={isUpdating}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-black"
                                    >

                                        <option value="">
                                            Select new status
                                        </option>

                                        {availableStatuses.map(status => (
                                            <option
                                                key={status}
                                                value={status}
                                            >
                                                {status}
                                            </option>
                                        ))}

                                    </select>

                                </div>

                                <button
                                    onClick={handleStatusUpdate}
                                    disabled={
                                        !availableStatuses.includes(newStatus) ||
                                        isUpdating
                                    }
                                    className="w-full bg-black text-white rounded-lg py-3 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isUpdating
                                        ? "Updating..."
                                        : "Update Status"}
                                </button>

                            </>
                        ) : (
                            <p className="text-sm text-gray-500">
                                No further status updates available.
                            </p>
                        )}

                        {mutationError && (
                            <p className="text-sm text-red-600">
                                {mutationError}
                            </p>
                        )}

                    </div>

                    {/* Customer Information */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">

                        <h2 className="text-lg font-semibold mb-4">
                            Customer
                        </h2>

                        <div className="space-y-2 text-sm">

                            <p className="font-medium capitalize">
                                {order.customerName}
                            </p>

                            <p className="text-gray-500 break-all">
                                {order.customerEmail}
                            </p>

                            <p className="text-gray-500 break-all">
                                Customer ID: {order.userId}
                            </p>

                        </div>

                    </div>

                    {/* Shipping Address */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">

                        <h2 className="text-lg font-semibold mb-4">
                            Shipping Address
                        </h2>

                        <div className="space-y-2 text-sm text-gray-600">

                            <p className="capitalize">
                                {order.shippingAddress?.address}
                            </p>

                            <p className="capitalize">
                                {order.shippingAddress?.city}
                            </p>

                            <p className="capitalize">
                                {order.shippingAddress?.state}
                            </p>

                            <p>
                                {order.shippingAddress?.postalCode}
                            </p>

                            <p>
                                Phone: {order.shippingAddress?.phone}
                            </p>

                        </div>

                    </div>

                    {/* Payment Method */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">

                        <h2 className="text-lg font-semibold mb-4">
                            Payment Method
                        </h2>

                        <div className="flex items-center gap-3">

                            <i className="ri-bank-card-line text-xl"></i>

                            <span className="text-sm font-medium uppercase">
                                {order.paymentMethod}
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default OrderDetails;