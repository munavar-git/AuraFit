import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { fetchUserCart, saveUserCart, clearUserCart } from "../services/cartService";

/**
 * Custom TanStack Query hook managing Cart state and mutations directly against JSON Server (/users/:id).
 * The cache and queries are strictly isolated to the authenticated user's ID.
 */
export function useCart() {
    const queryClient = useQueryClient();
    const user = useSelector((state) => state.auth.user);
    const userId = user?.id;

    // Fetch user-specific cart from JSON Server
    const {
        data: cart = [],
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ["cart", userId],
        queryFn: () => fetchUserCart(userId),
        enabled: Boolean(userId),
        staleTime: 1000 * 30
    });

    // Mutation: Save updated cart array to JSON Server
    const saveCartMutation = useMutation({
        mutationFn: (newCart) => saveUserCart(userId, newCart),
        onSuccess: (updatedCart) => {
            queryClient.setQueryData(["cart", userId], updatedCart);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["cart", userId] });
        }
    });

    // Mutation: Clear cart array on JSON Server
    const clearCartMutation = useMutation({
        mutationFn: () => clearUserCart(userId),
        onSuccess: () => {
            queryClient.setQueryData(["cart", userId], []);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["cart", userId] });
        }
    });

    const addToCart = async (product, size) => {
        if (!userId) throw new Error("Please log in to add items to your cart.");

        const existingIndex = cart.findIndex(
            (item) => item.id === product.id && item.size === size
        );

        let newCart;
        if (existingIndex > -1) {
            const existingItem = cart[existingIndex];
            if (existingItem.quantity < (existingItem.stock ?? 99)) {
                newCart = cart.map((item, idx) =>
                    idx === existingIndex
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return; // Stock limit reached
            }
        } else {
            newCart = [...cart, { ...product, size, quantity: 1 }];
        }

        return saveCartMutation.mutateAsync(newCart);
    };

    const increaseQuantity = async (id, size) => {
        if (!userId) return;
        const item = cart.find((i) => i.id === id && i.size === size);
        if (!item || item.quantity >= (item.stock ?? 99)) return;

        const newCart = cart.map((i) =>
            i.id === id && i.size === size
                ? { ...i, quantity: i.quantity + 1 }
                : i
        );
        return saveCartMutation.mutateAsync(newCart);
    };

    const decreaseQuantity = async (id, size) => {
        if (!userId) return;
        const item = cart.find((i) => i.id === id && i.size === size);
        if (!item || item.quantity <= 1) return;

        const newCart = cart.map((i) =>
            i.id === id && i.size === size
                ? { ...i, quantity: i.quantity - 1 }
                : i
        );
        return saveCartMutation.mutateAsync(newCart);
    };

    const removeFromCart = async (id, size) => {
        if (!userId) return;
        const newCart = cart.filter((i) => !(i.id === id && i.size === size));
        return saveCartMutation.mutateAsync(newCart);
    };

    const clearCart = async () => {
        if (!userId) return;
        return clearCartMutation.mutateAsync();
    };

    const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

    return {
        cart,
        cartCount,
        subtotal,
        isLoading,
        isError,
        error,
        isUpdating: saveCartMutation.isPending || clearCartMutation.isPending,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
    };
}
