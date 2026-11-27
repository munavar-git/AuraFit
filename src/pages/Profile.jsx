
import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate, Navigate } from "react-router-dom"
import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query"

import {
    getUserById,
    updateUserById,
    updatePassword
} from "../services/userServices"

import { getUserOrders } from "../services/orderService"

import {
    logout,
    updateUser
} from "../redux/authSlice"

import Navbar from "../components/layout/NavBar"
import Footer from "../components/layout/Footer"

function Profile() {

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const authUser = useSelector(state => state.auth.user)
    const userId = authUser?.id

    const [activeTab, setActiveTab] = useState("profile")
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")

    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const [editingAddress, setEditingAddress] = useState(null)

    const tabs = [
        { id: "profile", label: "My Profile" },
        { id: "addresses", label: "Addresses" },
        { id: "password", label: "Change Password" }
    ]

    // Fetch user details

    const {
        data: user,
        isLoading,
        isError
    } = useQuery({
        queryKey: ["user", userId],
        queryFn: () => getUserById(userId),
        enabled: !!userId
    })

    // Fetch user's orders

    const {
        data: orders = [],
        isLoading: ordersLoading,
        isError: ordersError
    } = useQuery({
        queryKey: ["orders", userId],
        queryFn: () => getUserOrders(userId),
        enabled: !!userId && activeTab === "orders"
    })

    // Update user mutation

    const mutation = useMutation({

        mutationFn: async ({ changes, currentPassword }) => {

    if (currentPassword !== undefined) {

        await updatePassword(
            userId,
            currentPassword,
            changes.password
        )

        return getUserById(userId)
    }

    return updateUserById(userId, changes)
},

        onSuccess: (updatedUser) => {

            const { password: _, ...safeUser } = updatedUser

            dispatch(updateUser(safeUser))

            queryClient.setQueryData(
                ["user", userId],
                safeUser
            )

            queryClient.invalidateQueries({
                queryKey: ["user", userId]
            })
        }
    })

    // Common update handler

    const saveChanges = async (
        changes,
        successMessage,
        currentPassword
    ) => {

        setError("")
        setMessage("")

        try {
            await mutation.mutateAsync({
                changes,
                currentPassword
            })

            setMessage(successMessage)
            return true

        } catch (err) {
            setError(err.message || "Something went wrong")
            return false
        }
    }

    // Update personal information

    const handleProfileUpdate = async (e) => {

        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const name = formData.get("name").trim()
        const email = formData.get("email").trim()

        setMessage("")

        if (!name || !email) {
            return setError("All fields are required")
        }

        await saveChanges(
            { name, email },
            "Profile updated successfully"
        )
    }

    // Change password

    const handlePasswordUpdate = async (e) => {

        e.preventDefault()

        setError("")
        setMessage("")

        if (
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {
            return setError("All fields are required")
        }

        if (newPassword.length < 8) {
            return setError(
                "Password must contain at least 8 characters"
            )
        }

        if (currentPassword === newPassword) {
            return setError(
                "New password must be different from current password"
            )
        }

        if (newPassword !== confirmPassword) {
            return setError("Passwords do not match")
        }

        const success = await saveChanges(
            { password: newPassword },
            "Password updated successfully",
            currentPassword
        )

        if (success) {
            setCurrentPassword("")
            setNewPassword("")
            setConfirmPassword("")
        }
    }

    // Add or update address

    const handleAddressSubmit = async (e) => {

        e.preventDefault()

        const form = e.currentTarget
        const formData = new FormData(form)

        const address = {
            id: editingAddress?.id || crypto.randomUUID(),
            address: formData.get("address").trim(),
            city: formData.get("city").trim(),
            state: formData.get("state").trim(),
            postalCode: formData.get("postalCode").trim(),
            phone: formData.get("phone").trim()
        }

        const addresses = user.addresses || []

        const updatedAddresses = editingAddress
            ? addresses.map(item =>
                item.id === editingAddress.id
                    ? address
                    : item
            )
            : [...addresses, address]

        const success = await saveChanges(
            { addresses: updatedAddresses },
            editingAddress
                ? "Address updated successfully"
                : "Address added successfully"
        )

        if (success) {
            form.reset()
            setEditingAddress(null)
        }
    }

    // Delete address

    const handleDeleteAddress = async (id) => {

        const updatedAddresses = (user.addresses || [])
            .filter(address => address.id !== id)

        const success = await saveChanges(
            { addresses: updatedAddresses },
            "Address removed successfully"
        )

        if (success && editingAddress?.id === id) {
            setEditingAddress(null)
        }
    }

    // Switch tabs

    const handleTabChange = (tab) => {

        setActiveTab(tab)
        setError("")
        setMessage("")

        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")
        setEditingAddress(null)
    }

    // Logout

    const handleLogout = () => {

        dispatch(logout())

        navigate("/login", { replace: true })
    }

    const inputStyle =
        "w-full border border-gray-300 px-4 py-3 outline-none focus:border-black"

    const buttonStyle =
        "bg-black text-white px-8 py-3 text-sm font-medium hover:bg-gray-800 disabled:opacity-50"

    if (!userId) {
        return <Navigate to="/login" replace />
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col justify-between bg-white">
                <Navbar />
                <p className="text-center py-20 flex-1">
                    Loading profile...
                </p>
                <Footer />
            </div>
        )
    }

    if (isError || !user) {
        return (
            <div className="min-h-screen flex flex-col justify-between bg-white">
                <Navbar />
                <p className="text-center py-20 text-red-600 flex-1">
                    Failed to load profile
                </p>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen flex flex-col justify-between bg-white">
            <Navbar />

            <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 w-full flex-1">

            <p className="text-sm text-gray-500 mb-4">
                Home / My Account
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mb-10">
                MY ACCOUNT
            </h1>

            <div className="flex flex-col md:flex-row gap-10">

                {/* Sidebar */}

                <aside className="w-full md:w-64 shrink-0">

                    <div className="flex items-center gap-3 mb-6">

                        <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold">

                            {user.name?.charAt(0).toUpperCase() || "U"}

                        </div>

                        <div className="min-w-0">

                            <h3 className="font-semibold truncate">
                                {user.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                                AuraFit Member
                            </p>

                        </div>

                    </div>

                    <div className="border-t border-gray-200 pt-4 flex flex-col gap-2">

                        {tabs.map(tab => (

                            <button
                                key={tab.id}
                                disabled={mutation.isPending}
                                onClick={() => handleTabChange(tab.id)}
                                className={`px-4 py-3 text-left text-sm font-medium transition-colors ${
                                    activeTab === tab.id
                                        ? "bg-black text-white"
                                        : "hover:bg-gray-100"
                                }`}
                            >
                                {tab.label}
                            </button>

                        ))}

                        <button
                            disabled={mutation.isPending}
                            onClick={handleLogout}
                            className="text-red-600 text-left px-4 py-3 border-t border-gray-200 mt-4"
                        >
                            Logout
                        </button>

                    </div>

                </aside>

                {/* Main Content */}

                <main className="flex-1 min-w-0 border border-gray-200 p-5 md:p-8">

                    {message && (
                        <p className="bg-green-50 text-green-700 p-3 mb-5 text-sm">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="bg-red-50 text-red-600 p-3 mb-5 text-sm">
                            {error}
                        </p>
                    )}

                    {/* Personal Information */}

                    {activeTab === "profile" && (

                        <div>

                            <h2 className="text-2xl font-semibold">
                                Personal Information
                            </h2>

                            <p className="text-gray-500 text-sm mt-2 mb-8">
                                Manage your personal details.
                            </p>

                            <form
                                key={`${user.name}-${user.email}`}
                                onSubmit={handleProfileUpdate}
                                className="max-w-lg space-y-5"
                            >

                                <div>

                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Full Name
                                    </label>

                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        defaultValue={user.name}
                                        className={inputStyle}
                                        required
                                    />

                                </div>

                                <div>

                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        defaultValue={user.email}
                                        className={inputStyle}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    disabled={mutation.isPending}
                                    className={buttonStyle}
                                >
                                    {mutation.isPending
                                        ? "SAVING..."
                                        : "SAVE CHANGES"}
                                </button>

                            </form>

                        </div>

                    )}
                    

                    {/* Addresses */}

                    {activeTab === "addresses" && (

                        <div>

                            <h2 className="text-2xl font-semibold">
                                Saved Addresses
                            </h2>

                            <p className="text-gray-500 text-sm mt-2 mb-8">
                                Manage your delivery addresses.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4 mb-8">

                                {(user.addresses || []).map(address => (

                                    <div
                                        key={address.id}
                                        className="border border-gray-200 p-4"
                                    >

                                        <p className="font-medium">
                                            {address.address}
                                        </p>

                                        <p className="text-sm text-gray-600 mt-1">
                                            {address.city}, {address.state}
                                        </p>

                                        <p className="text-sm text-gray-600">
                                            {address.postalCode}
                                        </p>

                                        <p className="text-sm mt-2">
                                            {address.phone}
                                        </p>

                                        <div className="flex gap-5 mt-4 text-sm">

                                            <button
                                                disabled={mutation.isPending}
                                                onClick={() =>
                                                    setEditingAddress(address)
                                                }
                                                className="underline"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                disabled={mutation.isPending}
                                                onClick={() =>
                                                    handleDeleteAddress(address.id)
                                                }
                                                className="text-red-600"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            <h3 className="text-lg font-semibold mb-5">

                                {editingAddress
                                    ? "Edit Address"
                                    : "Add New Address"}

                            </h3>

                            <form
                                key={editingAddress?.id || "new"}
                                onSubmit={handleAddressSubmit}
                                className="max-w-lg space-y-4"
                            >

                                <input
                                    name="address"
                                    placeholder="House name, street"
                                    aria-label="Street address"
                                    defaultValue={editingAddress?.address || ""}
                                    className={inputStyle}
                                    required
                                />

                                <input
                                    name="city"
                                    placeholder="City"
                                    aria-label="City"
                                    defaultValue={editingAddress?.city || ""}
                                    className={inputStyle}
                                    required
                                />

                                <input
                                    name="state"
                                    placeholder="State"
                                    aria-label="State"
                                    defaultValue={editingAddress?.state || ""}
                                    className={inputStyle}
                                    required
                                />

                                <input
                                    name="postalCode"
                                    placeholder="Postal Code"
                                    aria-label="Postal code"
                                    defaultValue={editingAddress?.postalCode || ""}
                                    className={inputStyle}
                                    required
                                />

                                <input
                                    name="phone"
                                    type="tel"
                                    placeholder="Phone Number"
                                    aria-label="Phone number"
                                    defaultValue={editingAddress?.phone || ""}
                                    className={inputStyle}
                                    required
                                />

                                <div className="flex gap-4">

                                    <button
                                        type="submit"
                                        disabled={mutation.isPending}
                                        className={buttonStyle}
                                    >
                                        {mutation.isPending
                                            ? "SAVING..."
                                            : "SAVE ADDRESS"}
                                    </button>

                                    {editingAddress && (

                                        <button
                                            type="button"
                                            disabled={mutation.isPending}
                                            onClick={() => setEditingAddress(null)}
                                            className="text-sm underline"
                                        >
                                            Cancel
                                        </button>

                                    )}

                                </div>

                            </form>

                        </div>

                    )}

                    {/* Change Password */}

                    {activeTab === "password" && (

                        <div>

                            <h2 className="text-2xl font-semibold">
                                Change Password
                            </h2>

                            <p className="text-gray-500 text-sm mt-2 mb-8">
                                Update your password to keep your account secure.
                            </p>

                            <form
                                onSubmit={handlePasswordUpdate}
                                className="max-w-lg space-y-5"
                            >

                                <div>

                                    <label
                                        htmlFor="currentPassword"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Current Password
                                    </label>

                                    <input
                                        id="currentPassword"
                                        type="password"
                                        autoComplete="current-password"
                                        placeholder="Enter current password"
                                        value={currentPassword}
                                        onChange={e =>
                                            setCurrentPassword(e.target.value)
                                        }
                                        className={inputStyle}
                                        required
                                    />

                                </div>

                                <div>

                                    <label
                                        htmlFor="newPassword"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        New Password
                                    </label>

                                    <input
                                        id="newPassword"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={e =>
                                            setNewPassword(e.target.value)
                                        }
                                        className={inputStyle}
                                        required
                                    />

                                    <p className="text-xs text-gray-500 mt-2">
                                        Must contain at least 8 characters.
                                    </p>

                                </div>

                                <div>

                                    <label
                                        htmlFor="confirmPassword"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Confirm New Password
                                    </label>

                                    <input
                                        id="confirmPassword"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={e =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        className={inputStyle}
                                        required
                                    />

                                    {confirmPassword &&
                                        newPassword !== confirmPassword && (

                                        <p className="text-red-600 text-xs mt-2">
                                            Passwords do not match
                                        </p>

                                    )}

                                </div>

                                <button
                                    type="submit"
                                    disabled={mutation.isPending}
                                    className={buttonStyle}
                                >

                                    {mutation.isPending
                                        ? "UPDATING..."
                                        : "UPDATE PASSWORD"}

                                </button>

                            </form>

                        </div>

                    )}

                </main>

            </div>

            </div>

            <Footer />
        </div>
    )
}

export default Profile
