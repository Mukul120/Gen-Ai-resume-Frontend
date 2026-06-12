import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../Contex/authContextValue";

const Protected = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    // console.log("userdata",user)

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default Protected;