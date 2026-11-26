import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
    getOrders,
    getOrderById,
    updateOrderStatus
} from "../../services/orderService";

export const fetchOrders = createAsyncThunk(
    "adminOrders/fetchOrders",
    async () => {
        return await getOrders();
    }
);

export const fetchOrderById = createAsyncThunk(
    "adminOrders/fetchOrderById",
    async (id) => {
        return await getOrderById(id);
    }
);

export const changeOrderStatus = createAsyncThunk(
    "adminOrders/changeOrderStatus",
    async ({ id, status }) => {
        return await updateOrderStatus(id, status);
    }
);

const initialState = {
    orders: [],
    selectedOrder: null,
    isLoading: false,
    isDetailsLoading: false,
    isUpdating: false,
    error: null,
    detailsError: null,
    mutationError: null
};

const adminOrderSlice = createSlice({
    name: "adminOrders",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // Fetch all orders
            .addCase(fetchOrders.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })

            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orders = action.payload;
            })

            .addCase(fetchOrders.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message;
            })

            // Fetch single order
            .addCase(fetchOrderById.pending, (state) => {
                state.isDetailsLoading = true;
                state.selectedOrder = null;
                state.detailsError = null;
                state.mutationError = null;
            })

            .addCase(fetchOrderById.fulfilled, (state, action) => {
                state.isDetailsLoading = false;
                state.selectedOrder = action.payload;
            })

            .addCase(fetchOrderById.rejected, (state, action) => {
                state.isDetailsLoading = false;
                state.detailsError = action.error.message;
            })

            // Update order status
            .addCase(changeOrderStatus.pending, (state) => {
                state.isUpdating = true;
                state.mutationError = null;
            })

            .addCase(changeOrderStatus.fulfilled, (state, action) => {
                state.isUpdating = false;

                const updatedOrder = action.payload;

                const index = state.orders.findIndex(
                    order => order.id === updatedOrder.id
                );

                if (index !== -1) {
                    state.orders[index] = updatedOrder;
                }

                if (state.selectedOrder?.id === updatedOrder.id) {
                    state.selectedOrder = updatedOrder;
                }
            })

            .addCase(changeOrderStatus.rejected, (state, action) => {
                state.isUpdating = false;
                state.mutationError = action.error.message;
            });
    }
});

export default adminOrderSlice.reducer;