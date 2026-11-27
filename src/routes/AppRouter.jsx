import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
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
import Profile from "../pages/Profile";
import Notfound from "../pages/NotFound";

import AdminProtectedRoute from '../admin/routes/AdminProtectedRoute';
import Dashboard from '../admin/pages/Dashboard';
import AdminLayout from '../admin/components/AdminLayout';
import AdminProducts from '../admin/pages/Products';
import AddProduct from "../admin/pages/AddProduct";
import EditProduct from "../admin/pages/EditProduct";
import AdminUsers from "../admin/pages/Users";
import AdminOrders from "../admin/pages/Orders";
import OrderDetails from "../admin/pages/OrderDetails";


function AppRouter() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }, [pathname]);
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

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />


            {/* Admin Routes */}
            {/* Admin Routes */}
            <Route element={<AdminProtectedRoute />}>

                <Route path="/admin" element={<AdminLayout />}>

                    <Route index element={<Dashboard />} />

                    <Route
                        path="products"
                        element={<AdminProducts />}
                    />

                    <Route
                        path="products/add"
                        element={<AddProduct />}
                    />

                    <Route
                        path="products/edit/:id"
                        element={<EditProduct />}
                    />

                    <Route
                        path="users"
                        element={<AdminUsers />}
                    />

                    <Route
                        path="orders"
                        element={<AdminOrders />}
                    />

                    <Route
                        path="orders/:id"
                        element={<OrderDetails />}
                    />

                </Route>

            </Route>
            <Route path="*" element={<Notfound />} />
        </Routes>
    );
}

export default AppRouter;
