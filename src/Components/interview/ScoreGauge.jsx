import { useEffect, useState, useRef } from "react"

const ScoreGauge = ({ score = 0, size = 160, strokeWidth = 12 }) => {
    const [animatedScore, setAnimatedScore] = useState(0)
    const animationRef = useRef(null)

    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (animatedScore / 100) * circumference

    const getColor = (val) => {
        if (val >= 75) return { stroke: "#22d3ee", glow: "rgba(34, 211, 238, 0.3)", label: "Excellent" }
        if (val >= 50) return { stroke: "#a3e635", glow: "rgba(163, 230, 53, 0.3)", label: "Good" }
        if (val >= 25) return { stroke: "#fbbf24", glow: "rgba(251, 191, 36, 0.3)", label: "Fair" }
        return { stroke: "#f87171", glow: "rgba(248, 113, 113, 0.3)", label: "Low" }
    }

    useEffect(() => {
        let start = 0
        const duration = 1200
        const startTime = performance.now()

        const animate = (now) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)

            // easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
            start = eased * score

            setAnimatedScore(Math.round(start))

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(animate)
            }
        }

        animationRef.current = requestAnimationFrame(animate)

        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current)
        }
    }, [score])

    const colorInfo = getColor(score)

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="relative" style={{ width: size, height: size }}>
                <svg
                    width={size}
                    height={size}
                    className="-rotate-90"
                    style={{
                        filter: `drop-shadow(0 0 8px ${colorInfo.glow})`
                    }}
                >
                    {/* Background track */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth={strokeWidth}
                    />
                    {/* Progress arc */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={colorInfo.stroke}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="transition-all duration-100"
                    />
                </svg>

                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                        className="text-4xl font-bold tracking-tight"
                        style={{ color: colorInfo.stroke }}
                    >
                        {animatedScore}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
                        / 100
                    </span>
                </div>
            </div>

            <div className="text-center">
                <p className="text-sm font-semibold" style={{ color: colorInfo.stroke }}>
                    {colorInfo.label} Match
                </p>
                <p className="text-xs text-slate-500">Profile compatibility</p>
            </div>
        </div>
    )
}

export default ScoreGauge
