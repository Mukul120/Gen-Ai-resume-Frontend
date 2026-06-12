import { useState, useRef } from "react"

const FileUpload = ({ onFileSelect, accept = ".pdf", maxSizeMB = 3 }) => {
    const [file, setFile] = useState(null)
    const [dragActive, setDragActive] = useState(false)
    const [error, setError] = useState(null)
    const inputRef = useRef(null)

    const maxSizeBytes = maxSizeMB * 1024 * 1024

    const validateFile = (f) => {
        if (!f) return "No file selected."
        if (accept === ".pdf" && f.type !== "application/pdf") {
            return "Only PDF files are accepted."
        }
        if (f.size > maxSizeBytes) {
            return `File size must be under ${maxSizeMB}MB.`
        }
        return null
    }

    const handleFile = (f) => {
        const err = validateFile(f)
        if (err) {
            setError(err)
            setFile(null)
            onFileSelect(null)
            return
        }
        setError(null)
        setFile(f)
        onFileSelect(f)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0])
        }
    }

    const handleDrag = (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0])
        }
    }

    const removeFile = () => {
        setFile(null)
        setError(null)
        onFileSelect(null)
        if (inputRef.current) inputRef.current.value = ""
    }

    const formatSize = (bytes) => {
        if (bytes < 1024) return `${bytes} B`
        if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`
        return `${(bytes / 1048576).toFixed(1)} MB`
    }

    return (
        <div>
            {!file ? (
                <div
                    onDrop={handleDrop}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onClick={() => inputRef.current?.click()}
                    className={`cursor-pointer rounded-xl border-2 border-dashed px-6 py-10 text-center transition-all duration-300 ${dragActive
                            ? "border-cyan-300 bg-cyan-300/5"
                            : "border-white/10 bg-white/[0.02] hover:border-cyan-300/30 hover:bg-white/[0.04]"
                        }`}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        accept={accept}
                        onChange={handleChange}
                        className="hidden"
                    />

                    <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${dragActive ? "bg-cyan-300/10" : "bg-white/[0.06]"
                        }`}>
                        <svg
                            className={`h-7 w-7 transition-colors duration-300 ${dragActive ? "text-cyan-300" : "text-slate-400"}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                        </svg>
                    </div>

                    <p className="text-sm font-medium text-white">
                        {dragActive ? "Drop your file here" : "Drag & drop your resume PDF"}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                        or <span className="text-cyan-300">click to browse</span> · PDF up to {maxSizeMB}MB
                    </p>
                </div>
            ) : (
                <div className="flex items-center gap-4 rounded-xl border border-emerald-400/20 bg-emerald-500/5 px-5 py-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10">
                        <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">{file.name}</p>
                        <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
                    </div>

                    <button
                        type="button"
                        onClick={removeFile}
                        className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            {error && (
                <p className="mt-2 text-xs text-red-300">{error}</p>
            )}
        </div>
    )
}

export default FileUpload
