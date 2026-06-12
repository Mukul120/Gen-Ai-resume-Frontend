import { useContext } from "react"
import { Link, useNavigate, useLocation } from "react-router"
import { AuthContext } from "../Contex/authContextValue"
import { useAuth } from "../hooks/authHook"

const Navbar = () => {
    const { user } = useContext(AuthContext)
    const { handleLogout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const onLogout = async () => {
        try {
            await handleLogout()
            navigate("/login")
        } catch {
            // error handled in hook
        }
    }

    const navLinks = [
        { path: "/dashboard", label: "Dashboard" },
        { path: "/create-report", label: "New Report" },
    ]

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">

                {/* Brand */}
                <Link to="/dashboard" className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-200/20 bg-cyan-300/10 shadow-lg shadow-cyan-500/10">
                        <svg className="h-5 w-5 text-cyan-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6.75V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v.75" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.75 8.75h14.5a1.5 1.5 0 0 1 1.5 1.5v7A2.75 2.75 0 0 1 18 20H6a2.75 2.75 0 0 1-2.75-2.75v-7a1.5 1.5 0 0 1 1.5-1.5Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 13h7" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="m18.75 4.25.25-.75.25.75.75.25-.75.25-.25.75-.25-.75-.75-.25.75-.25Z" />
                        </svg>
                    </div>
                    <span className="text-lg font-semibold tracking-tight text-white">
                        HirePrep AI
                    </span>
                </Link>

                {/* Nav Links */}
                <div className="hidden items-center gap-1 sm:flex">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path
                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${isActive
                                        ? "bg-cyan-300/10 text-cyan-300"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        )
                    })}
                </div>

                {/* User section */}
                <div className="flex items-center gap-4">
                    <div className="hidden items-center gap-3 sm:flex">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-xs font-bold text-white uppercase">
                            {user?.username?.charAt(0) || "U"}
                        </div>
                        <span className="text-sm font-medium text-slate-300">
                            {user?.username || "User"}
                        </span>
                    </div>

                    <button
                        onClick={onLogout}
                        className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
                    >
                        Logout
                    </button>

                    {/* Mobile hamburger */}
                    <div className="flex sm:hidden">
                        <Link
                            to="/dashboard"
                            className={`rounded-lg p-2 transition ${location.pathname === "/dashboard" ? "text-cyan-300" : "text-slate-400 hover:text-white"}`}
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
                            </svg>
                        </Link>
                        <Link
                            to="/create-report"
                            className={`rounded-lg p-2 transition ${location.pathname === "/create-report" ? "text-cyan-300" : "text-slate-400 hover:text-white"}`}
                        >
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
