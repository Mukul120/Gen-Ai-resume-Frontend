import { useState } from "react";
import { AuthContext } from "./authContextValue";

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    return <AuthContext.Provider value={{ user, setUser, setLoading, loading, error, setError }}>
        {children}
    </AuthContext.Provider>
}
