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
    <nav>
        <div>
            <div>
                <h1>AURAFIT</h1>
                <span>ADMIN</span>
            </div>

            <div>
                <span>{user?.name}</span>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>

        <div>
            {navLinks.map((link) => (
                <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/admin"}
                    className={({ isActive }) =>
                        isActive ? "text-black" : "text-gray-500"
                    }
                >
                    {link.label}
                </NavLink>
            ))}
        </div>
    </nav>
);
}

export default AdminNavbar;