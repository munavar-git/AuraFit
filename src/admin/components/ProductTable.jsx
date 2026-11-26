function ProductTable({ products, onEdit, onDelete, isSubmitting }) {
    return (
        <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl">
            <table className="w-full text-left text-sm">

                <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-4 font-medium">Product</th>
                        <th className="px-6 py-4 font-medium">Category</th>
                        <th className="px-6 py-4 font-medium">Price</th>
                        <th className="px-6 py-4 font-medium">Stock</th>
                        <th className="px-6 py-4 font-medium">Featured</th>
                        <th className="px-6 py-4 font-medium">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {products.map((product) => (
                        <tr
                            key={product.id}
                            className="hover:bg-gray-50 transition"
                        >
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-12 h-12 object-cover rounded-lg"
                                    />

                                    <span className="font-medium min-w-40">
                                        {product.name}
                                    </span>
                                </div>
                            </td>

                            <td className="px-6 py-4 capitalize">
                                {product.category}
                            </td>

                            <td className="px-6 py-4 font-medium">
                                ₹{product.price.toLocaleString("en-IN")}
                            </td>

                            <td className="px-6 py-4">
                                <span className={
                                    product.stock > 0
                                        ? "text-green-600"
                                        : "text-red-600"
                                }>
                                    {product.stock > 0
                                        ? product.stock
                                        : "Out of stock"}
                                </span>
                            </td>

                            <td className="px-6 py-4">
                                {product.featured ? "Yes" : "No"}
                            </td>

                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">

                                    <button
                                        onClick={() => onEdit(product.id)}
                                        disabled={isSubmitting}
                                        aria-label={`Edit ${product.name}`}
                                        className="p-2 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
                                    >
                                        <i className="ri-edit-line"></i>
                                    </button>

                                    <button
                                        onClick={() => onDelete(product.id)}
                                        disabled={isSubmitting}
                                        aria-label={`Delete ${product.name}`}
                                        className="p-2 border rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <i className="ri-delete-bin-line"></i>
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}

export default ProductTable;