import { useContext } from "react";
import { AuthContext } from "../Contex/authContextValue";
import { login, register, logout, GetUser } from "../Api/auth/authApi";
import { useEffect } from "react";


export const useAuth = () => {

    const context = useContext(AuthContext);
    const { user, loading, setLoading, setUser, error, setError } = context

   

    const handleRegister = async ({ username, email, password }) => {
        try {
            setLoading(true)
            setError(null)

            const data = await register({ username, password, email });
            setUser(data.user)
            return data
        } catch (error) {
            setError(error.message || "Registration failed")
            throw error
        } finally {
            setLoading(false)
        }
    }

    const handleLogin = async ({ email, password }) => {
        try {
            setLoading(true)
            setError(null)

            const data = await login({ email, password })
            setUser(data.user);
            return data
        } catch (error) {
            setError(error.message || "Login failed")
            throw error
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        try {
            setLoading(true)
            setError(null)

            const data = await logout();
            setUser(null);
            return data
        } catch (error) {
            setError(error.message || "Logout failed")
            throw error
        } finally {
            setLoading(false)
        }
    }


    return { handleLogout, handleRegister, handleLogin, user, loading, error }
}
