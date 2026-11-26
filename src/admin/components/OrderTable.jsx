function OrderTable({ orders, onViewDetails }) {
    return (
        <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl">

            <table className="w-full text-left text-sm">

                <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-4 font-medium">Order ID</th>
                        <th className="px-6 py-4 font-medium">Customer</th>
                        <th className="px-6 py-4 font-medium">Date</th>
                        <th className="px-6 py-4 font-medium">Total</th>
                        <th className="px-6 py-4 font-medium">Payment</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium">Action</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                    {orders.map(order => (
                        <tr
                            key={order.id}
                            className="hover:bg-gray-50 transition"
                        >

                            <td className="px-6 py-4 font-medium">
                                #{order.id}
                            </td>

                            <td className="px-6 py-4">
                                <p className="font-medium capitalize">
                                    {order.customerName}
                                </p>

                                <p className="text-xs text-gray-500 mt-1">
                                    {order.customerEmail}
                                </p>
                            </td>

                            <td className="px-6 py-4 whitespace-nowrap">
                                {new Date(order.createdAt).toLocaleDateString("en-IN")}
                            </td>

                            <td className="px-6 py-4 font-medium">
                                ₹{order.total.toLocaleString("en-IN")}
                            </td>

                            <td className="px-6 py-4 uppercase">
                                {order.paymentMethod}
                            </td>

                            <td className="px-6 py-4">
                                <span className="text-sm font-medium text-gray-700">
                                    {order.status}
                                </span>
                            </td>

                            <td className="px-6 py-4">
                                <button
                                    onClick={() => onViewDetails(order.id)}
                                    className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 whitespace-nowrap"
                                >
                                    <i className="ri-eye-line"></i>
                                    View
                                </button>
                            </td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default OrderTable;  