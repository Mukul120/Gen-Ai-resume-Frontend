import { useState, useCallback } from "react"
import {
    createInterviewReport,
    getAllInterviewReports,
    getInterviewReportById,
    generateResumePdf
} from "../Api/interview/interviewApi"


export const useInterview = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const clearError = useCallback(() => setError(null), [])


    const handleCreateReport = async ({ resume, selfDescription, jobDescription }) => {
        try {
            setLoading(true)
            setError(null)

            const formData = new FormData()
            formData.append("resume", resume)
            formData.append("selfDescription", selfDescription)
            formData.append("jobDescription", jobDescription)

            const data = await createInterviewReport(formData)
            return data
        } catch (error) {
            const msg = error.message || "Failed to create interview report."
            setError(msg)
            throw error
        } finally {
            setLoading(false)
        }
    }


    const handleGetAllReports = async () => {
        try {
            setLoading(true)
            setError(null)

            const data = await getAllInterviewReports()
            return data
        } catch (error) {
            const msg = error.message || "Failed to fetch interview reports."
            setError(msg)
            throw error
        } finally {
            setLoading(false)
        }
    }


    const handleGetReportById = async (interviewId) => {
        try {
            setLoading(true)
            setError(null)

            const data = await getInterviewReportById(interviewId)
            return data
        } catch (error) {
            const msg = error.message || "Failed to fetch interview report."
            setError(msg)
            throw error
        } finally {
            setLoading(false)
        }
    }


    const handleGeneratePdf = async (interviewReportId) => {
        try {
            setLoading(true)
            setError(null)

            const blob = await generateResumePdf(interviewReportId)

            const url = window.URL.createObjectURL(blob)
            const link = document.createElement("a")
            link.href = url
            link.download = `resume_${interviewReportId}.pdf`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            window.URL.revokeObjectURL(url)

            return true
        } catch (error) {
            const msg = error.message || "Failed to generate resume PDF."
            setError(msg)
            throw error
        } finally {
            setLoading(false)
        }
    }


    return {
        loading,
        error,
        clearError,
        handleCreateReport,
        handleGetAllReports,
        handleGetReportById,
        handleGeneratePdf
    }
}
