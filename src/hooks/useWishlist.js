import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { fetchUserWishlist, saveUserWishlist } from "../services/wishlistService";

/**
 * Custom TanStack Query hook managing Wishlist state and mutations directly against JSON Server (/users/:id).
 * The cache and queries are strictly isolated to the authenticated user's ID.
 */
export function useWishlist() {
    const queryClient = useQueryClient();
    const user = useSelector((state) => state.auth.user);
    const userId = user?.id;

    // Fetch user-specific wishlist from JSON Server
    const {
        data: wishlist = [],
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ["wishlist", userId],
        queryFn: () => fetchUserWishlist(userId),
        enabled: Boolean(userId),
        staleTime: 1000 * 30
    });

    // Mutation: Save updated wishlist array to JSON Server
    const saveWishlistMutation = useMutation({
        mutationFn: (newWishlist) => saveUserWishlist(userId, newWishlist),
        onSuccess: (updatedWishlist) => {
            queryClient.setQueryData(["wishlist", userId], updatedWishlist);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["wishlist", userId] });
        }
    });

    const isInWishlist = (productId) => {
        return wishlist.some((item) => String(item.id) === String(productId));
    };

    const toggleWishlist = async (product) => {
        if (!userId) throw new Error("Please log in to manage your wishlist.");

        const exists = wishlist.some((item) => String(item.id) === String(product.id));
        let newWishlist;
        if (exists) {
            newWishlist = wishlist.filter((item) => String(item.id) !== String(product.id));
        } else {
            newWishlist = [...wishlist, product];
        }

        return saveWishlistMutation.mutateAsync(newWishlist);
    };

    const removeFromWishlist = async (productId) => {
        if (!userId) return;
        const newWishlist = wishlist.filter((item) => String(item.id) !== String(productId));
        return saveWishlistMutation.mutateAsync(newWishlist);
    };

    return {
        wishlist,
        wishlistCount: wishlist.length,
        isLoading,
        isError,
        error,
        isUpdating: saveWishlistMutation.isPending,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist
    };
}
