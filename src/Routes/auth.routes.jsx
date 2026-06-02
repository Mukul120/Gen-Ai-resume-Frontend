import { createBrowserRouter } from "react-router";
import Login from "../Pages/auth/login";
import Register from "../Pages/auth/Register";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    }
])