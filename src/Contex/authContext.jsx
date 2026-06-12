import { useEffect, useState } from "react";
import { AuthContext } from "./authContextValue";
import { GetUser } from "../Api/auth/authApi";

const publicAuthRoutes = ["/login", "/register"];

export const AuthProvider = ({ children }) => {

    const shouldFetchUser = !publicAuthRoutes.includes(window.location.pathname.toLowerCase());
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(shouldFetchUser)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!shouldFetchUser) {
            return;
        }

        const fetchUser = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await GetUser();
                console.log("userdata in context", data.user)
                setUser(data.user);
                // console.log("state user", user)

            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [shouldFetchUser]);

    return <AuthContext.Provider value={{ user, setUser, setLoading, loading, error, setError }}>
        {children}
    </AuthContext.Provider>
}
