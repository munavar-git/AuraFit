import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import adminProductReducer from "../admin/slices/adminProductSlice";
import adminUserReducer from "../admin/slices/adminUserSlice";
import adminOrderReducer from "../admin/slices/adminOrderSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        adminProducts: adminProductReducer,
        adminUsers: adminUserReducer,
        adminOrders: adminOrderReducer
    }
});

export default store;