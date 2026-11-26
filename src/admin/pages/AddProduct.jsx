import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import ProductForm from "../components/ProductForm";
import { createProduct } from "../slices/adminProductSlice";

function AddProduct() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isSubmitting } = useSelector(
        state => state.adminProducts
    );

    async function handleAddProduct(productData) {
        await dispatch(createProduct(productData)).unwrap();

        navigate("/admin/products", { replace: true });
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
                    Add Product
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Create a new product for your store
                </p>
            </div>

            <ProductForm
                onSubmit={handleAddProduct}
                isSubmitting={isSubmitting}
                submitLabel="Add Product"
            />

        </div>
    );
}

export default AddProduct;