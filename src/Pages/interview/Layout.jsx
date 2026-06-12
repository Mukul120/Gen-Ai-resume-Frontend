import { Outlet } from "react-router"
import Navbar from "../../Components/Navbar"

const Layout = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <Navbar />
            <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
