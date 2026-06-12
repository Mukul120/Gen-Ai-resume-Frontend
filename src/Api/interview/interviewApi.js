import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL;
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
})


export const createInterviewReport = async (formData) => {
    try {
        const response = await api.post("/api/interview", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
        return response.data
    } catch (error) {
        throw error.response?.data || error
    }
}


export const getAllInterviewReports = async () => {
    try {
        const response = await api.get("/api/interview")
        return response.data
    } catch (error) {
        throw error.response?.data || error
    }
}


export const getInterviewReportById = async (interviewId) => {
    try {
        const response = await api.get(`/api/interview/report/${interviewId}`)
        return response.data
    } catch (error) {
        throw error.response?.data || error
    }
}


export const generateResumePdf = async (interviewReportId) => {
    try {
        const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, {}, {
            responseType: "blob"
        })
        return response.data
    } catch (error) {
        throw error.response?.data || error
    }
}
