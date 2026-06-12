import { useEffect, useState } from "react"
import { useParams, Link } from "react-router"
import { useInterview } from "../../hooks/interviewHook"
import ScoreGauge from "../../Components/interview/ScoreGauge"
import QuestionAccordion from "../../Components/interview/QuestionAccordion"
import SkillGapBadge from "../../Components/interview/SkillGapBadge"

const ReportDetail = () => {
    const { id } = useParams()
    const { handleGetReportById, handleGeneratePdf, loading, error, clearError } = useInterview()
    const [report, setReport] = useState(null)
    const [fetched, setFetched] = useState(false)
    const [pdfLoading, setPdfLoading] = useState(false)
    const [activeTab, setActiveTab] = useState("technical")

    useEffect(() => {
        clearError()
        const fetchReport = async () => {
            try {
                const data = await handleGetReportById(id)
                setReport(data.interviewReport)
            } catch {
                // error handled in hook
            } finally {
                setFetched(true)
            }
        }
        fetchReport()
    }, [id])

    const onDownloadPdf = async () => {
        setPdfLoading(true)
        try {
            await handleGeneratePdf(id)
        } catch {
            // error handled in hook
        } finally {
            setPdfLoading(false)
        }
    }

    // Loading state
    if (loading && !fetched) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="mb-4 h-10 w-10 animate-spin rounded-full border-[3px] border-white/10 border-t-cyan-300" />
                <p className="text-sm text-slate-400">Loading report...</p>
            </div>
        )
    }

    // Error / not found
    if (fetched && !report) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10">
                    <svg className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                    </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">Report Not Found</h3>
                <p className="mb-6 text-sm text-slate-400">{error || "The interview report you're looking for doesn't exist."}</p>
                <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-cyan-200"
                >
                    Back to Dashboard
                </Link>
            </div>
        )
    }

    if (!report) return null

    const tabs = [
        { key: "technical", label: "Technical", count: report.technicalQuestions?.length || 0 },
        { key: "behavioral", label: "Behavioral", count: report.behavioralQuestions?.length || 0 },
    ]

    return (
        <div>
            {/* Back link + header */}
            <div className="mb-8">
                <Link
                    to="/dashboard"
                    className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                    </svg>
                    Back to Dashboard
                </Link>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                            Interview Report
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                            {report.title}
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Generated on {new Date(report.createdAt).toLocaleDateString("en-US", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            })}
                        </p>
                    </div>

                    <button
                        onClick={onDownloadPdf}
                        disabled={pdfLoading}
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-all duration-200 hover:bg-cyan-300/20 focus:outline-none focus:ring-2 focus:ring-cyan-300/30 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {pdfLoading ? (
                            <>
                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
                                Generating PDF...
                            </>
                        ) : (
                            <>
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                                </svg>
                                Download Resume PDF
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="mb-6 rounded-xl border border-red-400/20 bg-red-500/10 px-5 py-4">
                    <p className="text-sm text-red-200">{error}</p>
                </div>
            )}

            {/* Score */}
            <section className="mb-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8">
                <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-10">
                    <ScoreGauge score={report.matchScore || 0} />
                    <div className="text-center sm:text-left">
                        <h2 className="text-lg font-semibold text-white">Match Score</h2>
                        <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-400">
                            This score indicates how well your profile matches the job requirements. A higher score means better alignment with the role.
                        </p>
                    </div>
                </div>
            </section>

            {/* Interview Questions */}
            <section className="mb-8">
                <h2 className="mb-4 text-lg font-semibold text-white">Interview Questions</h2>

                {/* Tabs */}
                <div className="mb-5 flex gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1.5">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${activeTab === tab.key
                                    ? "bg-cyan-300/10 text-cyan-300 shadow-sm"
                                    : "text-slate-400 hover:text-white"
                                }`}
                        >
                            {tab.label}
                            <span className={`ml-2 rounded-md px-1.5 py-0.5 text-xs ${activeTab === tab.key
                                    ? "bg-cyan-300/20 text-cyan-300"
                                    : "bg-white/[0.06] text-slate-500"
                                }`}>
                                {tab.count}
                            </span>
                        </button>
                    ))}
                </div>

                {activeTab === "technical" && report.technicalQuestions?.length > 0 && (
                    <QuestionAccordion questions={report.technicalQuestions} type="technical" />
                )}
                {activeTab === "behavioral" && report.behavioralQuestions?.length > 0 && (
                    <QuestionAccordion questions={report.behavioralQuestions} type="behavioral" />
                )}
                {activeTab === "technical" && (!report.technicalQuestions || report.technicalQuestions.length === 0) && (
                    <p className="py-8 text-center text-sm text-slate-500">No technical questions generated.</p>
                )}
                {activeTab === "behavioral" && (!report.behavioralQuestions || report.behavioralQuestions.length === 0) && (
                    <p className="py-8 text-center text-sm text-slate-500">No behavioral questions generated.</p>
                )}
            </section>

            {/* Skill Gaps */}
            {report.skillGaps && report.skillGaps.length > 0 && (
                <section className="mb-8">
                    <h2 className="mb-4 text-lg font-semibold text-white">
                        Skill Gaps
                        <span className="ml-2 text-sm font-normal text-slate-500">
                            ({report.skillGaps.length} identified)
                        </span>
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {report.skillGaps.map((gap, idx) => (
                            <SkillGapBadge key={idx} skill={gap.skill} severity={gap.severity} />
                        ))}
                    </div>
                </section>
            )}

            {/* Preparation Plan */}
            {report.preparationPlan && report.preparationPlan.length > 0 && (
                <section className="mb-8">
                    <h2 className="mb-4 text-lg font-semibold text-white">
                        Preparation Plan
                        <span className="ml-2 text-sm font-normal text-slate-500">
                            ({report.preparationPlan.length} days)
                        </span>
                    </h2>
                    <div className="space-y-3">
                        {report.preparationPlan.map((day, idx) => (
                            <div
                                key={idx}
                                className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 transition-all duration-200 hover:border-white/[0.12]"
                            >
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 text-xs font-bold text-cyan-300">
                                        D{day.day}
                                    </span>
                                    <h3 className="text-sm font-semibold text-white">{day.focus}</h3>
                                </div>
                                <ul className="space-y-2 pl-11">
                                    {day.tasks.map((task, tIdx) => (
                                        <li key={tIdx} className="flex items-start gap-2 text-sm text-slate-300">
                                            <svg className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                            </svg>
                                            <span>{task}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}

export default ReportDetail
