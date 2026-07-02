/**
 * OSAID — Open Source AI Development
 * Logo mark: a diamond split into four quadrants by a subtle cross,
 * with a circuit-node dot at center. Represents structure, openness,
 * and intelligence. Rendered as a crisp SVG at any size.
 */

const Logo = ({ size = 38, showText = true }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: showText ? 10 : 0 }}>
    {/* ── Icon mark ── */}
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="OSAID logo mark"
    >
      <defs>
        <linearGradient id="gTop" x1="22" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E8C87A" />
          <stop offset="100%" stopColor="#D4A853" />
        </linearGradient>
        <linearGradient id="gBottom" x1="22" y1="22" x2="22" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C09640" />
          <stop offset="100%" stopColor="#A8822E" />
        </linearGradient>
        <linearGradient id="gLeft" x1="2" y1="22" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D4A853" />
          <stop offset="100%" stopColor="#C09640" />
        </linearGradient>
        <linearGradient id="gRight" x1="22" y1="22" x2="42" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0B865" />
          <stop offset="100%" stopColor="#D4A853" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer diamond outline */}
      <path
        d="M22 2 L42 22 L22 42 L2 22 Z"
        fill="none"
        stroke="#D4A85330"
        strokeWidth="0.6"
      />

      {/* Top-left quadrant */}
      <path
        d="M22 22 L2 22 L22 2 Z"
        fill="url(#gTop)"
        opacity="0.95"
      />

      {/* Top-right quadrant */}
      <path
        d="M22 22 L42 22 L22 2 Z"
        fill="url(#gRight)"
        opacity="0.75"
      />

      {/* Bottom-left quadrant */}
      <path
        d="M22 22 L2 22 L22 42 Z"
        fill="url(#gLeft)"
        opacity="0.6"
      />

      {/* Bottom-right quadrant */}
      <path
        d="M22 22 L42 22 L22 42 Z"
        fill="url(#gBottom)"
        opacity="0.85"
      />

      {/* Thin inner cross lines */}
      <line x1="22" y1="2" x2="22" y2="42" stroke="#08080890" strokeWidth="0.5" />
      <line x1="2" y1="22" x2="42" y2="22" stroke="#08080890" strokeWidth="0.5" />

      {/* Center node */}
      <circle cx="22" cy="22" r="3" fill="#0A0806" />
      <circle cx="22" cy="22" r="1.5" fill="url(#gTop)" />

      {/* Corner accent dots */}
      <circle cx="22" cy="4.5"  r="1.2" fill="#E8C87A" opacity="0.9" />
      <circle cx="39.5" cy="22" r="1.2" fill="#D4A853" opacity="0.7" />
      <circle cx="22" cy="39.5" r="1.2" fill="#A8822E" opacity="0.7" />
      <circle cx="4.5"  cy="22" r="1.2" fill="#D4A853" opacity="0.7" />
    </svg>

    {/* ── Wordmark ── */}
    {showText && (
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, userSelect: 'none' }}>
        <span
          style={{
            fontSize: size * 0.45,
            fontWeight: 800,
            letterSpacing: '0.04em',
            background: 'linear-gradient(135deg, #E8C87A 0%, #D4A853 50%, #C09640 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          AI Solutions
        </span>
      </div>
    )}
  </div>
);

export default Logo;
