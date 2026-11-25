import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/authentication/Login';
import Register from '../pages/authentication/Register';
import Products from '../pages/Products';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Wishlist from '../pages/Wishlist';
import MyOrders from '../pages/MyOrders';
import { ProtectedRoute, PublicOnlyRoute } from './ProtectedRoute';

import AdminProtectedRoute from '../admin/routes/AdminProtectedRoute';
import Dashboard from '../admin/pages/Dashboard';


function AppRouter() {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />

            {/* Auth Only Routes (Redirect to home if already signed in) */}
            <Route
                path="/login"
                element={
                    <PublicOnlyRoute>
                        <Login />
                    </PublicOnlyRoute>
                }
            />
            <Route
                path="/register"
                element={
                    <PublicOnlyRoute>
                        <Register />
                    </PublicOnlyRoute>
                }
            />

            {/* Protected Routes (Require Authentication) */}
            <Route
                path="/cart"
                element={
                    <ProtectedRoute>
                        <Cart />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/wishlist"
                element={
                    <ProtectedRoute>
                        <Wishlist />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/checkout"
                element={
                    <ProtectedRoute>
                        <Checkout />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/orders"
                element={
                    <ProtectedRoute>
                        <MyOrders />
                    </ProtectedRoute>
                }
            />


            {/* Admin Routes */}
            <Route element={<AdminProtectedRoute />}>
                <Route path="/admin" element={<Dashboard />} />
            </Route>
        </Routes>
    );
}

export default AppRouter;
