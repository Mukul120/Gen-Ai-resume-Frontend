import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/authHook'
import PasswordToggleButton from '../../Components/PasswordToggleButton'

const Login = () => {
    const navigate = useNavigate()
    const { handleLogin, loading, error, clearError } = useAuth()
    const [showPassword, setShowPassword] = useState(false)

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })

    useEffect(() => {
        clearError()
    }, [clearError])

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }))
    }


    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await handleLogin(formData)
            navigate("/home")
        } catch {
            // Error is already stored in auth context and shown below the fields.
        }
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white">
            <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
                <form
                    onSubmit={handleSubmit}
                    className="w-full max-w-md rounded-lg border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8"
                >
                    <div className="mb-8">
                        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                            Welcome back
                        </p>
                        <h1 className="text-3xl font-semibold tracking-normal text-white sm:text-4xl">
                            Sign in to your account
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-slate-300">
                            Enter your email and password to continue.
                        </p>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                className="w-full rounded-md border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-200">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-md border border-white/10 bg-slate-900/80 px-4 py-3 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25"
                                />
                                <PasswordToggleButton
                                    visible={showPassword}
                                    onToggle={() => setShowPassword((current) => !current)}
                                />
                            </div>
                        </div>
                    </div>

                    {error && (
                        <p className="mt-5 rounded-md border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-7 w-full rounded-md bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:bg-cyan-300/60"
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>

                    <p className="mt-6 text-center text-sm text-slate-300">
                        Do not have an account?{' '}
                        <Link to="/register" className="font-medium text-cyan-300 hover:text-cyan-200">
                            Create one
                        </Link>
                    </p>
                </form>
            </section>
        </main>
    )
}

export default Login
