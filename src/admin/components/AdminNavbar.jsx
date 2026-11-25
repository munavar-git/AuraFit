import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/authSlice";

const navLinks = [
    { label: "Overview", path: "/admin" },
    { label: "Products", path: "/admin/products" },
    { label: "Users", path: "/admin/users" },
    { label: "Orders", path: "/admin/orders" }
];

function AdminNavbar() {
    const { user } = useSelector(state => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    function handleLogout() {
        dispatch(logout());
        navigate("/login", { replace: true });
    }

    return (
    <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">

            {/* Top Section */}
            <div className="flex items-center justify-between py-5">

                {/* Branding */}
                <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-black tracking-widest">
                        AURAFIT
                    </h1>

                    <span className="text-xs font-medium text-gray-500">
                        ADMIN
                    </span>
                </div>

                {/* Admin Details */}
                <div className="flex items-center gap-4">
                    <span className="hidden sm:block text-sm font-medium">
                        {user?.name}
                    </span>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 text-sm hover:bg-gray-100 transition"
                    >
                        <i className="ri-logout-box-r-line"></i>
                        Logout
                    </button>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="flex gap-8 overflow-x-auto">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/admin"}
                        className={({ isActive }) =>
                            `py-4 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                                isActive
                                    ? "border-black text-black"
                                    : "border-transparent text-gray-500 hover:text-black"
                            }`
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </div>

        </div>
    </nav>
);
}

export default AdminNavbar;