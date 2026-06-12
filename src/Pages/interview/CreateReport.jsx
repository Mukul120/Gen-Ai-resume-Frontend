import { useState } from "react"
import { useNavigate, Link } from "react-router"
import { useInterview } from "../../hooks/interviewHook"
import FileUpload from "../../Components/interview/FileUpload"

const CreateReport = () => {
    const navigate = useNavigate()
    const { handleCreateReport, loading, error, clearError } = useInterview()

    const [resumeFile, setResumeFile] = useState(null)
    const [selfDescription, setSelfDescription] = useState("")
    const [jobDescription, setJobDescription] = useState("")
    const [validationError, setValidationError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setValidationError(null)
        clearError()

        if (!resumeFile) {
            setValidationError("Please upload your resume PDF.")
            return
        }
        if (!selfDescription.trim()) {
            setValidationError("Please provide a self description.")
            return
        }
        if (!jobDescription.trim()) {
            setValidationError("Please provide the job description.")
            return
        }

        try {
            const data = await handleCreateReport({
                resume: resumeFile,
                selfDescription: selfDescription.trim(),
                jobDescription: jobDescription.trim()
            })
            navigate(`/report/${data.interviewReport._id}`)
        } catch {
            // error handled in hook
        }
    }

    const displayError = validationError || error

    return (
        <div className="mx-auto max-w-2xl">
            {/* Header */}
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
                <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                    Create Report
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Generate Interview Report
                </h1>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Upload your resume and provide the job details to get an AI-powered interview preparation report.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Resume upload */}
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
                    <label className="mb-3 block text-sm font-medium text-slate-200">
                        Resume (PDF)
                    </label>
                    <FileUpload onFileSelect={setResumeFile} />
                </div>

                {/* Self Description */}
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
                    <label htmlFor="selfDescription" className="mb-3 block text-sm font-medium text-slate-200">
                        Self Description
                    </label>
                    <p className="mb-3 text-xs text-slate-500">
                        Briefly describe yourself — your experience, strengths, and what you bring to the role.
                    </p>
                    <textarea
                        id="selfDescription"
                        value={selfDescription}
                        onChange={(e) => setSelfDescription(e.target.value)}
                        placeholder="e.g. I'm a full-stack developer with 3 years of experience in React and Node.js..."
                        rows={4}
                        className="w-full resize-none rounded-lg border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25"
                    />
                </div>

                {/* Job Description */}
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6">
                    <label htmlFor="jobDescription" className="mb-3 block text-sm font-medium text-slate-200">
                        Job Description
                    </label>
                    <p className="mb-3 text-xs text-slate-500">
                        Paste the full job description you're applying for.
                    </p>
                    <textarea
                        id="jobDescription"
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        placeholder="Paste the job description here..."
                        rows={6}
                        className="w-full resize-none rounded-lg border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25"
                    />
                </div>

                {/* Error */}
                {displayError && (
                    <div className="rounded-xl border border-red-400/20 bg-red-500/10 px-5 py-4">
                        <p className="text-sm text-red-200">{displayError}</p>
                    </div>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-300 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:bg-cyan-200 hover:shadow-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:bg-cyan-300/60 disabled:shadow-none"
                >
                    {loading ? (
                        <>
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
                            Generating Report... This may take a minute
                        </>
                    ) : (
                        <>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                            </svg>
                            Generate Interview Report
                        </>
                    )}
                </button>

                {loading && (
                    <p className="text-center text-xs text-slate-500">
                        AI is analyzing your resume and generating personalized questions, skill gaps, and preparation plan...
                    </p>
                )}
            </form>
        </div>
    )
}

export default CreateReport
