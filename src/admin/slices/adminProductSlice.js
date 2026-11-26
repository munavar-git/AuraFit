import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "../../services/productService";

export const fetchProducts = createAsyncThunk(
    "adminProducts/fetchProducts",
    async () => {
        return await getProducts();
    }
);

export const createProduct = createAsyncThunk(
    "adminProducts/createProduct",
    async (productData) => {
        return await addProduct(productData);
    }
);

export const editProduct = createAsyncThunk(
    "adminProducts/editProduct",
    async ({ id, productData }) => {
        return await updateProduct(id, productData);
    }
);

export const removeProduct = createAsyncThunk(
    "adminProducts/removeProduct",
    async (id) => {
        return await deleteProduct(id);
    }
);

const initialState = {
    products: [],
    isLoading: false,
    isSubmitting: false,
    error: null,
    mutationError: null
};

const adminProductSlice = createSlice({
    name: "adminProducts",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // Fetch Products
            .addCase(fetchProducts.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message;
            })

            // Add Product
            .addCase(createProduct.pending, (state) => {
                state.isSubmitting = true;
                state.mutationError = null;
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.isSubmitting = false;
                state.products.push(action.payload);
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.isSubmitting = false;
                state.mutationError = action.error.message;
            })

            // Edit Product
            .addCase(editProduct.pending, (state) => {
                state.isSubmitting = true;
                state.mutationError = null;
            })
            .addCase(editProduct.fulfilled, (state, action) => {
                state.isSubmitting = false;

                const index = state.products.findIndex(
                    product => product.id === action.payload.id
                );

                if (index !== -1) {
                    state.products[index] = action.payload;
                }
            })
            .addCase(editProduct.rejected, (state, action) => {
                state.isSubmitting = false;
                state.mutationError = action.error.message;
            })

            // Delete Product
            .addCase(removeProduct.pending, (state) => {
                state.isSubmitting = true;
                state.mutationError = null;
            })
            .addCase(removeProduct.fulfilled, (state, action) => {
                state.isSubmitting = false;

                state.products = state.products.filter(
                    product => product.id !== action.payload
                );
            })
            .addCase(removeProduct.rejected, (state, action) => {
                state.isSubmitting = false;
                state.mutationError = action.error.message;
            });
    }
});

export default adminProductSlice.reducer;