import axios from "axios";

const api_url = "http://localhost:3000/users";

/**
 * Fetch the wishlist array for a specific user from JSON Server (/users/:id).
 * Throws if userId is not provided (guest access is disallowed).
 */
export async function fetchUserWishlist(userId) {
    if (!userId) {
        throw new Error("Authentication required: userId is required to fetch wishlist.");
    }

    const { data: user } = await axios.get(`${api_url}/${userId}`);
    return Array.isArray(user?.wishlist) ? user.wishlist : [];
}

/**
 * Persist the entire wishlist array for a specific user on JSON Server (/users/:id).
 */
export async function saveUserWishlist(userId, wishlistItems) {
    if (!userId) {
        throw new Error("Authentication required: userId is required to save wishlist.");
    }

    const response = await axios.patch(`${api_url}/${userId}`, {
        wishlist: wishlistItems
    });
    return response.data?.wishlist || wishlistItems;
}


