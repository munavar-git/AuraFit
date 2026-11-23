import axios from "axios";

const api_url = "http://localhost:3000/users";

/**
 * Fetch the cart array for a specific user from JSON Server (/users/:id).
 * Throws if userId is not provided (guest access is disallowed).
 */
export async function fetchUserCart(userId) {
    if (!userId) {
        throw new Error("Authentication required: userId is required to fetch cart.");
    }

    const { data: user } = await axios.get(`${api_url}/${userId}`);
    return Array.isArray(user?.cart) ? user.cart : [];
}

/**
 * Persist the entire cart array for a specific user on JSON Server (/users/:id).
 */
export async function saveUserCart(userId, cartItems) {
    if (!userId) {
        throw new Error("Authentication required: userId is required to save cart.");
    }

    const response = await axios.patch(`${api_url}/${userId}`, {
        cart: cartItems
    });
    return response.data?.cart || cartItems;
}

/**
 * Clear the cart array for a specific user on JSON Server (/users/:id).
 */
export async function clearUserCart(userId) {
    if (!userId) {
        throw new Error("Authentication required: userId is required to clear cart.");
    }

    await axios.patch(`${api_url}/${userId}`, {
        cart: []
    });
    return [];
}


