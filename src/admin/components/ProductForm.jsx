import { useState } from "react";
import { Link } from "react-router-dom";

const initialForm = {
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    stock: "",
    featured: false
};

const fields = [
    { name: "name", label: "Product Name", type: "text" },
    { name: "category", label: "Category", type: "text" },
    { name: "price", label: "Price (₹)", type: "number", min: 0.01, step: "0.01" },
    { name: "stock", label: "Stock", type: "number", min: 0, step: "1" },
    { name: "image", label: "Image URL or Path", type: "text" }
];

function ProductForm({
    initialData,
    onSubmit,
    isSubmitting,
    submitLabel
}) {
    const [formData, setFormData] = useState({
        ...initialForm,
        ...initialData
    });

    const [error, setError] = useState("");

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (
            !formData.name.trim() ||
            !formData.category.trim() ||
            !formData.image.trim() ||
            !formData.description.trim() ||
            formData.price === "" ||
            formData.stock === ""
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        const price = Number(formData.price);
        const stock = Number(formData.stock);

        if (!Number.isFinite(price) || price <= 0) {
            setError("Price must be greater than zero.");
            return;
        }

        if (!Number.isInteger(stock) || stock < 0) {
            setError("Stock must be a non-negative whole number.");
            return;
        }

        const productData = {
            name: formData.name.trim(),
            category: formData.category.trim().toLowerCase(),
            price,
            stock,
            image: formData.image.trim(),
            description: formData.description.trim(),
            featured: formData.featured
        };

        try {
            await onSubmit(productData);
        } catch (err) {
            setError(
                err.message || "Failed to save product."
            );
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 space-y-6"
        >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {fields.map(field => (
                    <div
                        key={field.name}
                        className={`flex flex-col gap-2 ${
                            field.name === "image"
                                ? "md:col-span-2"
                                : ""
                        }`}
                    >

                        <label
                            htmlFor={field.name}
                            className="text-sm font-medium"
                        >
                            {field.label}
                        </label>

                        <input
                            id={field.name}
                            name={field.name}
                            type={field.type}
                            value={formData[field.name]}
                            min={field.min}
                            step={field.step}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
                        />

                    </div>
                ))}

            </div>

            {/* Image Preview */}
            {formData.image && (
                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm font-medium mb-3">
                        Image Preview
                    </p>

                    <img
                        src={formData.image}
                        alt="Product preview"
                        className="w-32 h-32 object-cover rounded-lg"
                    />
                </div>
            )}

            {/* Description */}
            <div className="flex flex-col gap-2">

                <label
                    htmlFor="description"
                    className="text-sm font-medium"
                >
                    Description
                </label>

                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black resize-y"
                />

            </div>

            {/* Featured */}
            <label className="flex items-center gap-3 text-sm">

                <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-4 h-4 accent-black"
                />

                Featured product

            </label>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 text-sm">
                    {error}
                </div>
            )}

            {/* Buttons */}
            <div className="flex justify-end gap-3 border-t border-gray-200 pt-6">

                <Link
                    to="/admin/products"
                    className="border border-gray-300 rounded-lg px-5 py-3 text-sm font-medium"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-black text-white rounded-lg px-6 py-3 text-sm font-medium disabled:opacity-50"
                >
                    {isSubmitting ? "Saving..." : submitLabel}
                </button>

            </div>

        </form>
    );
}

export default ProductForm;