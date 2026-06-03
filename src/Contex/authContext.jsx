import { useState } from "react";
import { AuthContext } from "./authContextValue";
import { GetUser } from "../Api/auth/authApi";
import { useEffect } from "react";

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await GetUser();
                console.log("userdata in context", data.user)
                setUser(data.user);
                // console.log("state user", user)

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    return <AuthContext.Provider value={{ user, setUser, setLoading, loading, error, setError }}>
        {children}
    </AuthContext.Provider>
}
