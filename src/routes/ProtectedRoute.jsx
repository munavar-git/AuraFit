import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export function ProtectedRoute({ children }) {
    const { isAuthenticated } = useSelector((state) => state.auth);
    const location = useLocation();

    if (!isAuthenticated) {
        // Redirect to /login while saving the attempted location in route state
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
}

export function PublicOnlyRoute({ children }) {
    const { isAuthenticated } = useSelector((state) => state.auth);

    if (isAuthenticated) {
        // If already logged in, redirect away from login/register to home
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;
