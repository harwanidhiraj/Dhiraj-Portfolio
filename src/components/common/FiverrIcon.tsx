interface FiverrIconProps {
  className?: string;
}

const FiverrIcon = ({ className = "w-5 h-5" }: FiverrIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M13 7h-2a3 3 0 0 0-3 3v8" />
    <path d="M5 11h7" />
    <path d="M16 11v7" />
    <circle cx="16" cy="7.5" r="0.75" fill="currentColor" stroke="none" />
  </svg>
);

export default FiverrIcon;
