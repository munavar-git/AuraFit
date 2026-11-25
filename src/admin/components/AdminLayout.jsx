import { Outlet } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";

function AdminLayout() {
    return (
        <div className="min-h-screen bg-[#FAF9F6]">
            <AdminNavbar />

            <main className="max-w-7xl mx-auto px-6 py-8">
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;