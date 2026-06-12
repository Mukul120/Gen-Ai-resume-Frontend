import { useEffect, useState, useContext } from "react"
import { Link } from "react-router"
import { AuthContext } from "../../Contex/authContextValue"
import { useInterview } from "../../hooks/interviewHook"
import ReportCard from "../../Components/interview/ReportCard"

const Dashboard = () => {
    const { user } = useContext(AuthContext)
    const { handleGetAllReports, loading, error, clearError } = useInterview()
    const [reports, setReports] = useState([])
    const [fetched, setFetched] = useState(false)

    useEffect(() => {
        clearError()
        const fetchReports = async () => {
            try {
                const data = await handleGetAllReports()
                setReports(data.interviewReports || [])
            } catch {
                // error handled in hook
            } finally {
                setFetched(true)
            }
        }
        fetchReports()
    }, [])

    return (
        <div>
            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                        Dashboard
                    </p>
                    <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                        Welcome back, {user?.username || "User"}
                    </h1>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Manage your interview reports and preparation plans.
                    </p>
                </div>

                <Link
                    to="/create-report"
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:bg-cyan-200 hover:shadow-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    New Report
                </Link>
            </div>

            {/* Error */}
            {error && (
                <div className="mb-6 rounded-xl border border-red-400/20 bg-red-500/10 px-5 py-4">
                    <p className="text-sm text-red-200">{error}</p>
                </div>
            )}

            {/* Loading state */}
            {loading && !fetched && (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="mb-4 h-10 w-10 animate-spin rounded-full border-[3px] border-white/10 border-t-cyan-300" />
                    <p className="text-sm text-slate-400">Loading your reports...</p>
                </div>
            )}

            {/* Empty state */}
            {fetched && reports.length === 0 && !loading && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02] py-20 text-center">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.06]">
                        <svg className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-white">No reports yet</h3>
                    <p className="mb-6 max-w-sm text-sm text-slate-400">
                        Create your first interview report by uploading your resume and providing the job description.
                    </p>
                    <Link
                        to="/create-report"
                        className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all duration-200 hover:bg-cyan-200"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Create First Report
                    </Link>
                </div>
            )}

            {/* Reports grid */}
            {fetched && reports.length > 0 && (
                <div>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-sm font-medium text-slate-400">
                            {reports.length} {reports.length === 1 ? "Report" : "Reports"}
                        </h2>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {reports.map((report) => (
                            <ReportCard key={report._id} report={report} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard
