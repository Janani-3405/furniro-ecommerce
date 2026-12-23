function Logo({ className = "w-10 h-7" }) {
    return (
        <svg
            viewBox="0 0 50 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <path
                d="M4 28L16 6L25 22L34 6L46 28"
                stroke="#B88E2F"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12 28L25 6L38 28"
                stroke="#B88E2F"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default Logo;