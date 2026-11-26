import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    fetchUsers,
    toggleUserStatus
} from "../slices/adminUserSlice";

import UserTable from "../components/UserTable";
import Pagination from "../components/Pagination";

function Users() {
    const dispatch = useDispatch();

    const {
        users,
        isLoading,
        isUpdating,
        error,
        mutationError
    } = useSelector(state => state.adminUsers);

    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 5;

    // Fetch users
    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    // User statistics
    const totalUsers = users.length;

    const blockedUsers = users.filter(
        user => user.isBlocked
    ).length;

    const activeUsers = totalUsers - blockedUsers;

    // Search
    const searchValue = search.trim().toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue)
    );

    // Pagination
    const totalPages = Math.ceil(
        filteredUsers.length / itemsPerPage
    );

    const activePage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    const lastIndex = activePage * itemsPerPage;
    const firstIndex = lastIndex - itemsPerPage;

    const currentUsers = filteredUsers.slice(
        firstIndex,
        lastIndex
    );

    function handleSearch(e) {
        setSearch(e.target.value);
        setCurrentPage(1);
    }

    function handleToggleStatus(user) {
        const nextStatus = !user.isBlocked;

        const confirmed = window.confirm(
            `Are you sure you want to ${
                nextStatus ? "block" : "unblock"
            } ${user.name}?`
        );

        if (!confirmed) return;

        dispatch(toggleUserStatus({
            id: user.id,
            isBlocked: nextStatus
        }));
    }

    if (isLoading) {
        return (
            <p className="text-gray-500">
                Loading users...
            </p>
        );
    }

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Users
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Manage customer accounts
                </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <p className="text-sm text-gray-500">
                        Total Users
                    </p>
                    <h2 className="text-3xl font-bold mt-2">
                        {totalUsers}
                    </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <p className="text-sm text-gray-500">
                        Active Users
                    </p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {activeUsers}
                    </h2>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <p className="text-sm text-gray-500">
                        Blocked Users
                    </p>
                    <h2 className="text-3xl font-bold text-red-600 mt-2">
                        {blockedUsers}
                    </h2>
                </div>

            </div>

            {/* Search */}
            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 max-w-sm">

                <i className="ri-search-line text-gray-400"></i>

                <input
                    type="search"
                    placeholder="Search by name or email..."
                    aria-label="Search users"
                    value={search}
                    onChange={handleSearch}
                    className="w-full outline-none text-sm"
                />

            </div>

            {/* Mutation Error */}
            {mutationError && (
                <p className="text-red-600 text-sm">
                    {mutationError}
                </p>
            )}

            {/* User Table */}
            {filteredUsers.length === 0 ? (

                <div className="bg-white border border-gray-200 rounded-xl p-12 text-center text-gray-500">
                    {search.trim()
                        ? "No matching users found."
                        : "No users found."}
                </div>

            ) : (

                <>
                    <UserTable
                        users={currentUsers}
                        onToggleStatus={handleToggleStatus}
                        isUpdating={isUpdating}
                    />

                    <p className="text-sm text-gray-500">
                        Showing {firstIndex + 1}–
                        {Math.min(lastIndex, filteredUsers.length)}
                        {" "}of {filteredUsers.length} users
                    </p>

                    <Pagination
                        currentPage={activePage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </>

            )}

        </div>
    );
}

export default Users;