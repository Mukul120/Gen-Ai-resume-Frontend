import { createBrowserRouter, Navigate } from "react-router";
import Login from "../Pages/auth/login";
import Register from "../Pages/auth/Register";
import Protected from "../Pages/Protected";
import Layout from "../Pages/interview/Layout";
import Dashboard from "../Pages/interview/Dashboard";
import CreateReport from "../Pages/interview/CreateReport";
import ReportDetail from "../Pages/interview/ReportDetail";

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
        path: "/",
        element: <Navigate to="/dashboard" replace />
    },
    {
        path: "/",
        element: (
            <Protected>
                <Layout />
            </Protected>
        ),
        children: [
            {
                path: "dashboard",
                element: <Dashboard />
            },
            {
                path: "create-report",
                element: <CreateReport />
            },
            {
                path: "report/:id",
                element: <ReportDetail />
            }
        ]
    },
    {
        path: "/home",
        element: <Navigate to="/dashboard" replace />
    }
])