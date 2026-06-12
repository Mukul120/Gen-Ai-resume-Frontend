const SkillGapBadge = ({ skill, severity }) => {
    const severityConfig = {
        high: {
            bg: "bg-red-500/10",
            border: "border-red-400/20",
            text: "text-red-300",
            dot: "bg-red-400",
            label: "High"
        },
        medium: {
            bg: "bg-amber-500/10",
            border: "border-amber-400/20",
            text: "text-amber-300",
            dot: "bg-amber-400",
            label: "Medium"
        },
        low: {
            bg: "bg-emerald-500/10",
            border: "border-emerald-400/20",
            text: "text-emerald-300",
            dot: "bg-emerald-400",
            label: "Low"
        }
    }

    const config = severityConfig[severity] || severityConfig.low

    return (
        <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-200 hover:scale-[1.02] ${config.bg} ${config.border}`}>
            <div className="flex items-center gap-2 min-w-0 flex-1">
                <span className={`h-2 w-2 shrink-0 rounded-full ${config.dot}`} />
                <span className="text-sm font-medium text-white truncate">{skill}</span>
            </div>
            <span className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${config.text} ${config.bg}`}>
                {config.label}
            </span>
        </div>
    )
}

export default SkillGapBadge
