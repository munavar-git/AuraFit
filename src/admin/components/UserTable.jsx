function UserTable({ users, onToggleStatus, isUpdating }) {
    return (
        <div className="overflow-x-auto bg-white border border-gray-200 rounded-xl">

            <table className="w-full text-left text-sm">

                <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
                    <tr>
                        <th className="px-6 py-4 font-medium">Customer</th>
                        <th className="px-6 py-4 font-medium">Email</th>
                        <th className="px-6 py-4 font-medium">Role</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium">Action</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                    {users.map(user => (
                        <tr
                            key={user.id}
                            className="hover:bg-gray-50 transition"
                        >

                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-semibold uppercase">
                                        {user.name?.charAt(0)}
                                    </div>

                                    <span className="font-medium capitalize">
                                        {user.name}
                                    </span>

                                </div>
                            </td>

                            <td className="px-6 py-4 text-gray-600">
                                {user.email}
                            </td>

                            <td className="px-6 py-4 capitalize">
                                {user.role}
                            </td>

                            <td className="px-6 py-4">
                                <span className={`text-sm font-medium ${
                                    user.isBlocked
                                        ? "text-red-600"
                                        : "text-green-600"
                                }`}>
                                    {user.isBlocked ? "Blocked" : "Active"}
                                </span>
                            </td>

                            <td className="px-6 py-4">
                                <button
                                    disabled={isUpdating}
                                    onClick={() => onToggleStatus(user)}
                                    className={`px-4 py-2 border rounded-lg text-sm font-medium disabled:opacity-50 transition ${
                                        user.isBlocked
                                            ? "text-green-600 border-green-200 hover:bg-green-50"
                                            : "text-red-600 border-red-200 hover:bg-red-50"
                                    }`}
                                >
                                    {user.isBlocked ? "Unblock" : "Block"}
                                </button>
                            </td>

                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default UserTable;