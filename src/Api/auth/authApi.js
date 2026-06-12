import axios from "axios"


const API_URL = import.meta.env.VITE_API_URL;
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
})

export const login = async ({ email, password }) => {
    try {
        const response = await api.post("/api/auth/login", { email, password });
        return response.data
    } catch (error) {
        throw error.response?.data || error
    }
}

export const register = async ({ username, email, password }) => {
    try {
        const response = await api.post("/api/auth/register", { username, email, password });
        return response.data

    } catch (error) {
        throw error.response?.data || error
    }
}


export const logout = async () => {
    try {
        const response = await api.get("/api/auth/logout")
        return response.data
    } catch (error) {
        throw error.response?.data || error
    }
}

export const GetUser = async () => {
    try {
        const response = await api.get("/api/auth/getme");
        return response.data;
    } catch (error) {
        throw error.response.data || error

    }
}
