import { Link } from "react-router"

const ReportCard = ({ report }) => {
    const { _id, title, matchScore, createdAt } = report

    const formattedDate = new Date(createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    })

    const formattedTime = new Date(createdAt).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    })

    const getScoreColor = (val) => {
        if (val >= 75) return "text-cyan-300 bg-cyan-300/10 border-cyan-300/20"
        if (val >= 50) return "text-lime-300 bg-lime-300/10 border-lime-300/20"
        if (val >= 25) return "text-amber-300 bg-amber-300/10 border-amber-300/20"
        return "text-red-300 bg-red-300/10 border-red-300/20"
    }

    const getScoreBarColor = (val) => {
        if (val >= 75) return "bg-cyan-400"
        if (val >= 50) return "bg-lime-400"
        if (val >= 25) return "bg-amber-400"
        return "bg-red-400"
    }

    return (
        <Link
            to={`/report/${_id}`}
            className="group block rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan-300/20 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-cyan-500/5"
        >
            {/* Header */}
            <div className="mb-4 flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-semibold text-white transition-colors group-hover:text-cyan-200">
                        {title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                        {formattedDate} · {formattedTime}
                    </p>
                </div>

                <div className={`shrink-0 rounded-lg border px-3 py-1.5 text-sm font-bold tabular-nums ${getScoreColor(matchScore)}`}>
                    {matchScore}%
                </div>
            </div>

            {/* Score bar */}
            <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${getScoreBarColor(matchScore)}`}
                    style={{ width: `${matchScore}%` }}
                />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Match Score</span>
                <span className="flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors group-hover:text-cyan-300">
                    View Report
                    <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </span>
            </div>
        </Link>
    )
}

export default ReportCard
