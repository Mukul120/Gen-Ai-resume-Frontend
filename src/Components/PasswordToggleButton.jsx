const PasswordToggleButton = ({ visible, onToggle }) => {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            title={visible ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 transition hover:text-cyan-200 "
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
            >
                {visible ? (
                    <>
                        <path d="M3 3l18 18" />
                        <path d="M10.58 10.58a2 2 0 0 0 2.84 2.84" />
                        <path d="M9.88 4.24A10.7 10.7 0 0 1 12 4c5 0 9 5 9 5s-1.04 1.3-2.68 2.62" />
                        <path d="M6.61 6.61C4.43 8.09 3 10 3 10s4 5 9 5a10.8 10.8 0 0 0 4.06-.8" />
                    </>
                ) : (
                    <>
                        <path d="M3 12s4-5 9-5 9 5 9 5-4 5-9 5-9-5-9-5Z" />
                        <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                    </>
                )}
            </svg>
        </button>
    )
}

export default PasswordToggleButton
