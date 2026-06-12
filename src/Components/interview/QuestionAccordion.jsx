import { useState } from "react"

const QuestionAccordion = ({ questions, type = "technical" }) => {
    const [openIndex, setOpenIndex] = useState(null)

    const toggle = (idx) => {
        setOpenIndex((prev) => (prev === idx ? null : idx))
    }

    const isTechnical = type === "technical"

    return (
        <div className="space-y-3">
            {questions.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                    <div
                        key={idx}
                        className={`overflow-hidden rounded-xl border transition-all duration-300 ${isOpen
                                ? "border-cyan-300/20 bg-white/[0.05]"
                                : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]"
                            }`}
                    >
                        {/* Question header */}
                        <button
                            onClick={() => toggle(idx)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${isTechnical
                                        ? "bg-cyan-300/10 text-cyan-300"
                                        : "bg-violet-300/10 text-violet-300"
                                    }`}>
                                    {idx + 1}
                                </span>
                                <span className="text-sm font-medium text-white truncate">
                                    {item.question}
                                </span>
                            </div>

                            <svg
                                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>

                        {/* Expandable content */}
                        <div
                            className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                }`}
                        >
                            <div className="overflow-hidden">
                                <div className="border-t border-white/[0.06] px-5 py-4 space-y-4">
                                    {/* Intention */}
                                    <div>
                                        <h4 className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                                            </svg>
                                            Why This Is Asked
                                        </h4>
                                        <p className="text-sm leading-relaxed text-slate-300">
                                            {item.intention}
                                        </p>
                                    </div>

                                    {/* Answer */}
                                    <div>
                                        <h4 className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                            </svg>
                                            How to Answer
                                        </h4>
                                        <p className="text-sm leading-relaxed text-slate-300">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default QuestionAccordion
