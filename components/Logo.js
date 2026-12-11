"use client";

// Freedom Home Design monogram — gold-framed diamond with an "F".
export default function Logo({ className = "", withText = true, dark = false }) {
  const ink = dark ? "#f7f3ec" : "#1b2a4a";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect
          x="4" y="4" width="32" height="32"
          transform="rotate(45 20 20)"
          stroke="#c2a052" strokeWidth="1.2"
        />
        <rect
          x="8.5" y="8.5" width="23" height="23"
          transform="rotate(45 20 20)"
          stroke="#c2a052" strokeWidth="0.7" opacity="0.55"
        />
        <text
          x="20" y="26" textAnchor="middle"
          fontFamily="Cormorant, Georgia, serif"
          fontSize="20" fontWeight="600" fill={ink}
        >
          F
        </text>
      </svg>
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className="display text-[19px] font-semibold tracking-wide"
            style={{ color: ink }}
          >
            Freedom Home
          </span>
          <span className="text-[9px] tracking-[0.35em] text-gold uppercase mt-0.5">
            Design
          </span>
        </span>
      )}
    </span>
  );
}
