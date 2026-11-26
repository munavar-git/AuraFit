import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    getUsers,
    updateUserStatus
} from "../../services/userServices";

export const fetchUsers = createAsyncThunk(
    "adminUsers/fetchUsers",
    async () => {
        return await getUsers();
    }
);

export const toggleUserStatus = createAsyncThunk(
    "adminUsers/toggleUserStatus",
    async ({ id, isBlocked }) => {
        return await updateUserStatus(id, isBlocked);
    }
);

const initialState = {
    users: [],
    isLoading: false,
    isUpdating: false,
    error: null,
    mutationError: null
};

const adminUserSlice = createSlice({
    name: "adminUsers",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // Fetch Users
            .addCase(fetchUsers.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })

            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.users = action.payload;
            })

            .addCase(fetchUsers.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error.message;
            })

            // Block / Unblock User
            .addCase(toggleUserStatus.pending, (state) => {
                state.isUpdating = true;
                state.mutationError = null;
            })

            .addCase(toggleUserStatus.fulfilled, (state, action) => {
                state.isUpdating = false;

                const index = state.users.findIndex(
                    user => user.id === action.payload.id
                );

                if (index !== -1) {
                    state.users[index] = action.payload;
                }
            })

            .addCase(toggleUserStatus.rejected, (state, action) => {
                state.isUpdating = false;
                state.mutationError = action.error.message;
            });
    }
});

export default adminUserSlice.reducer;