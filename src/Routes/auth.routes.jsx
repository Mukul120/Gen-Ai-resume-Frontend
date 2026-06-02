import { createBrowserRouter } from "react-router";
import Login from "../Pages/auth/login";
import Register from "../Pages/auth/Register";
import Protected from "../Pages/Protected";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/home",
        element: <Protected><h1>home page</h1></Protected>
    }
])