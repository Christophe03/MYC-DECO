export function BogolanDivider() {
  return (
    <div
      className="w-full h-3 bg-light-surface-container-low flex items-center justify-center overflow-hidden border-b border-light-outline-variant"
      aria-hidden="true"
    >
      <svg
        className="w-full h-3"
        preserveAspectRatio="none"
        viewBox="0 0 1200 12"
        fill="none"
      >
        <pattern
          id="bogolan-line"
          x="0"
          y="0"
          width="48"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 6L12 1L24 6L12 11Z"
            stroke="#B5651D"
            strokeWidth="1"
            opacity="0.45"
          />
          <path
            d="M24 6L36 1L48 6L36 11Z"
            stroke="#1F2A5A"
            strokeWidth="1"
            opacity="0.45"
          />
          <circle cx="24" cy="6" r="1.5" fill="#C9A24B" opacity="0.7" />
        </pattern>
        <rect width="1200" height="12" fill="url(#bogolan-line)" />
      </svg>
    </div>
  );
}
