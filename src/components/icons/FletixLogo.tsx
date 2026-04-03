export function FletixLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="25" r="15" fill="url(#logoGradient)" opacity="0.9" />
      <path
        d="M12 25 L18 19 L28 29 L18 31 Z"
        fill="white"
        opacity="0.95"
      />
      <text
        x="44"
        y="33"
        fontFamily="Outfit, sans-serif"
        fontWeight="700"
        fontSize="28"
        fill="white"
        letterSpacing="-0.5"
      >
        fletix
      </text>
    </svg>
  );
}
