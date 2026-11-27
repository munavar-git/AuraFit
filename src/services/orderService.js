import axios from "axios";

const api_url = "http://localhost:3000/orders";

export async function createOrder(orderData) {
    const response = await axios.post(api_url, orderData);
    return response.data;
}

export async function getUserOrders(userId) {
    if (!userId) {
        throw new Error("User ID is required");
    }

    const response = await axios.get(api_url, {
        params: { userId }
    });

    return response.data;
}

export async function getOrders() {
    const response = await axios.get(api_url);
    return response.data;
}

export async function getOrderById(id) {
    const response = await axios.get(`${api_url}/${id}`);
    return response.data;
}

export async function updateOrderStatus(id, status) {
    const response = await axios.patch(`${api_url}/${id}`, {
        status
    });

    return response.data;
}

