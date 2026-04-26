export default function Logo({ className = "h-9 w-auto" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#00C2B8" />
            <stop offset="1" stopColor="#0A4FB0" />
          </linearGradient>
        </defs>
        <path
          fill="url(#lg)"
          d="M32 4c4 10 16 16 16 30a16 16 0 1 1-32 0C16 22 28 16 32 4z"
        />
        <path
          fill="#fff"
          opacity=".85"
          d="M32 22c2 6 8 8 8 16a8 8 0 1 1-16 0c0-6 6-8 8-16z"
        />
      </svg>
      <div className="leading-none">
        <div className="font-display text-lg font-bold tracking-wide text-white">
          LPG
        </div>
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/60">
          Management
        </div>
      </div>
    </div>
  );
}
