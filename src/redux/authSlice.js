import { createSlice } from "@reduxjs/toolkit";

const getSavedUser = () => {
    try {
        const saved = localStorage.getItem("aurafit_user");
        return saved ? JSON.parse(saved) : null;
    } catch {
        return null;
    }
};

const initialUser = getSavedUser();

const initialState = {
    user: initialUser,
    isAuthenticated: Boolean(initialUser),
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            const { password: _, ...safeUser } = action.payload
            state.user = safeUser;
            state.isAuthenticated = true;
            localStorage.setItem("aurafit_user", JSON.stringify(safeUser));
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem("aurafit_user");
        },
        updateUser: (state, action) => {
            const { password: _, ...safeUser } = action.payload;

            state.user = { ...state.user, ...safeUser };

            localStorage.setItem(
                "aurafit_user",
                JSON.stringify(state.user)
            );
        }
    }
});

export const { loginSuccess, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
