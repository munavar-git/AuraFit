import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";

import ProductForm from "../components/ProductForm";

import {
    fetchProducts,
    editProduct
} from "../slices/adminProductSlice";

function EditProduct() {
    const { id } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        products,
        isLoading,
        isSubmitting,
        error
    } = useSelector(state => state.adminProducts);

    const [requestedId, setRequestedId] = useState(null);

    const product = products.find(
        item => String(item.id) === id
    );

    useEffect(() => {
        if (!product) {
            dispatch(fetchProducts()).then(() => {
                setRequestedId(id);
            });
        }
    }, [dispatch, id, product]);

    async function handleEditProduct(productData) {
        await dispatch(
            editProduct({
                id: product.id,
                productData
            })
        ).unwrap();

        navigate("/admin/products", { replace: true });
    }

    if (isLoading || (!product && requestedId !== id)) {
        return <p>Loading product...</p>;
    }

    if (error && !product) {
        return <p className="text-red-600">{error}</p>;
    }

    if (!product) {
        return (
            <div className="space-y-4">
                <p>Product not found.</p>

                <Link
                    to="/admin/products"
                    className="text-sm underline"
                >
                    Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">

            <Link
                to="/admin/products"
                className="text-sm text-gray-500 hover:text-black"
            >
                ← Back to Products
            </Link>

            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Edit Product
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Update existing product information
                </p>
            </div>

            <ProductForm
                key={product.id}
                initialData={product}
                onSubmit={handleEditProduct}
                isSubmitting={isSubmitting}
                submitLabel="Save Changes"
            />

        </div>
    );
}

export default EditProduct;