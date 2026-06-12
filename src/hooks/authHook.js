import { useCallback, useContext } from "react";
import { AuthContext } from "../Contex/authContextValue";
import { login, register, logout } from "../Api/auth/authApi";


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


    const clearError = useCallback(() => setError(null), [setError])

    return { handleLogout, handleRegister, handleLogin, user, loading, error, clearError }
}
