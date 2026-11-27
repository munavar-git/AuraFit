import axios from "axios";

const api_url = "http://localhost:3000/users";

export async function registerUser(userData) {
    const { data: existingUser } = await axios.get(api_url, {
        params: {
            email: userData.email
        }
    });

    if (existingUser.length > 0) {
        throw new Error("Email already registered");
    }

    const userPayload = { ...userData };
    delete userPayload.confirmPassword;

   const response = await axios.post(api_url, {
    ...userPayload,
    role: "user",
    isBlocked: false,
    cart: [],
    wishlist: [],
    addresses: []
})

const { password, ...safeUser } = response.data

return safeUser
}

export async function loginUser(email, password) {
    const { data: users } = await axios.get(api_url, {
        params: {
            email: email
        }
    });

    if (users.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = users[0];
    if (user.password !== password) {
        throw new Error("Invalid password or email");
    }

    if (user.isBlocked) {
        throw new Error("Your account has been blocked");
    }


    const {password:_,...safeUser} = user
    return safeUser;
}


export async function getUsers() {
    const response = await axios.get(api_url, {
        params: {
            role: "user"
        }
    });

    return response.data.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isBlocked: user.isBlocked
    }));
}

export async function updateUserStatus(id, isBlocked) {
    const response = await axios.patch(`${api_url}/${id}`, {
        isBlocked
    });

    const user = response.data;

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        isBlocked: user.isBlocked
    };
}

export async function getUserById(id) {
    const response = await axios.get(`${api_url}/${id}`);

    const { password, ...safeUser } = response.data;

    return safeUser;
}

export async function updatePassword(id, currentPassword, newPassword) {
    const response = await axios.get(`${api_url}/${id}`)

    if (response.data.password !== currentPassword) {
        throw new Error("Incorrect current password")
    }

    await axios.patch(`${api_url}/${id}`, {
        password: newPassword
    })

    return true
}


export async function updateUserById(id, data) {
    if (data.email) {
        const response = await axios.get(api_url, {
            params: { email: data.email }
        })

        const emailExists = response.data.some(
            user => String(user.id) !== String(id)
        )

        if (emailExists) {
            throw new Error("Email already exists")
        }
    }

    const response = await axios.patch(
        `${api_url}/${id}`,
        data
    )

    const { password, ...safeUser } = response.data

    return safeUser
}