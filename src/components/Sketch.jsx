// Little "photos" from life outside work: hiking, cooking, a trail.
export default function Sketch({ kind }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {kind === "peaks" && (
        <>
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6c9a0" />
              <stop offset="1" stopColor="#f3e3cc" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sky)" />
          <circle cx="285" cy="115" r="42" fill="#d23a24" />
          <path d="M0 220 L90 130 L150 180 L230 90 L330 190 L400 150 L400 300 L0 300Z" fill="#8a6f58" />
          <path d="M0 250 L70 200 L160 240 L260 170 L400 240 L400 300 L0 300Z" fill="#4a3b2f" />
          <path d="M0 285 L120 260 L240 280 L400 262 L400 300 L0 300Z" fill="#1f1a15" />
        </>
      )}
      {kind === "bowl" && (
        <>
          <rect width="400" height="300" fill="#2b231e" />
          <ellipse cx="200" cy="200" rx="150" ry="40" fill="#3d322b" />
          <path d="M70 170 Q200 300 330 170Z" fill="#efe6d6" />
          <ellipse cx="200" cy="170" rx="130" ry="26" fill="#d9a441" />
          <circle cx="160" cy="166" r="14" fill="#f4efe6" />
          <circle cx="166" cy="166" r="6" fill="#e5a72a" />
          <path d="M215 160 q20 -10 40 0" stroke="#4f7a3a" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M150 120 q-14 -25 4 -50 M200 115 q-14 -25 4 -55 M250 120 q-14 -25 4 -50" stroke="#efe6d6" strokeOpacity=".45" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M260 150 L380 60 M275 158 L392 74" stroke="#a6734a" strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {kind === "trail" && (
        <>
          <rect width="400" height="300" fill="#c9d4c6" />
          <path d="M0 140 Q120 110 220 135 T400 120 L400 300 L0 300Z" fill="#9fb293" />
          <path d="M0 200 Q140 170 260 205 T400 190 L400 300 L0 300Z" fill="#6f8a63" />
          <path d="M60 300 C120 240 180 230 210 200 S280 160 300 140" stroke="#efe6d6" strokeWidth="6" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
          <circle cx="300" cy="140" r="9" fill="#d23a24" />
        </>
      )}
    </svg>
  );
}
