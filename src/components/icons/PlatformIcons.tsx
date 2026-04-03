export function AndroidIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.523 15.34a1.13 1.13 0 0 0 1.132-1.13 1.13 1.13 0 0 0-1.132-1.131 1.13 1.13 0 0 0-1.131 1.13 1.13 1.13 0 0 0 1.131 1.131m-11.045 0a1.13 1.13 0 0 0 1.131-1.13 1.13 1.13 0 0 0-1.13-1.131 1.13 1.13 0 0 0-1.132 1.13 1.13 1.13 0 0 0 1.131 1.131m11.402-4.424 2.001-3.466a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152l-2.027 3.51a12.26 12.26 0 0 0-5.134-1.11 12.26 12.26 0 0 0-5.134 1.11l-2.027-3.51a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l2.001 3.466C3.46 12.14 1.5 14.985 1.5 18.225h21c0-3.24-1.96-6.085-4.62-7.309" />
    </svg>
  );
}

export function AppleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export function WebAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function ArgentinaFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 24" className={className}>
      <rect width="36" height="8" fill="#74ACDF" />
      <rect y="8" width="36" height="8" fill="white" />
      <rect y="16" width="36" height="8" fill="#74ACDF" />
      <circle cx="18" cy="12" r="3" fill="#F6B40E" />
    </svg>
  );
}
