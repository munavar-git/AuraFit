import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

import { getUserById } from "../services/userServices";
import { logout } from "../redux/authSlice";

export function ProtectedRoute({ children }) {
    const { user, isAuthenticated } = useSelector(
        state => state.auth
    );

    const dispatch = useDispatch();
    const location = useLocation();

    const [verification, setVerification] = useState(null);

    const verificationKey = `${user?.id}:${location.key}`;

    if (user?.role === "admin") {
    return <Navigate to="/admin" replace />;
}

    useEffect(() => {
        if (!isAuthenticated || !user?.id || user.role === "admin") return;
        let cancelled = false;

        async function verifyUser() {
            try {
                const currentUser = await getUserById(user.id);

                if (cancelled) return;

                if (currentUser.isBlocked) {
                    dispatch(logout());
                    return;
                }

                setVerification({
                    key: verificationKey,
                    error: null
                });

            } catch (error) {
                if (cancelled) return;

                if (error.response?.status === 404) {
                    dispatch(logout());
                    return;
                }

                setVerification({
                    key: verificationKey,
                    error: "Unable to verify your account."
                });
            }
        }

        verifyUser();

        return () => {
            cancelled = true;
        };

    }, [user?.id, isAuthenticated, verificationKey, dispatch]);

    if (!isAuthenticated || !user?.id) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    if (verification?.key !== verificationKey) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">

                <div className="w-8 h-8 border-2 border-black border-t-transparent rounded-full animate-spin"></div>

                <p className="text-sm text-gray-500 mt-4">
                    Verifying your account...
                </p>

            </div>
        );
    }

    if (verification.error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">

                <i className="ri-error-warning-line text-4xl text-red-500"></i>

                <p className="text-sm text-gray-500">
                    {verification.error}
                </p>

                <button
                    onClick={() => window.location.reload()}
                    className="bg-black text-white px-6 py-3 rounded-full text-sm"
                >
                    Try Again
                </button>

            </div>
        );
    }

    return children;
}

export function PublicOnlyRoute({ children }) {
    const { user, isAuthenticated } = useSelector(
        state => state.auth
    );

    if (isAuthenticated) {
        return (
            <Navigate
                to={user?.role === "admin" ? "/admin" : "/"}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;