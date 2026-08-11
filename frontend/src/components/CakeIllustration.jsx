export default function CakeIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 380"
      className={className}
      role="img"
      aria-label="Illustration of a three-tier cake with cherries and icing"
    >
      <ellipse cx="210" cy="345" rx="150" ry="18" fill="#4A2E1F" opacity="0.1" />
      <ellipse cx="210" cy="335" rx="160" ry="20" fill="#F6C9D8" />
      <ellipse cx="210" cy="330" rx="160" ry="20" fill="#FBDCE6" />

      <rect x="90" y="255" width="240" height="70" rx="16" fill="#8B5A2B" />
      <rect x="90" y="255" width="240" height="18" rx="9" fill="#A87441" />

      <rect x="120" y="180" width="180" height="80" rx="16" fill="#DE7C3E" />
      <rect x="120" y="180" width="180" height="18" rx="9" fill="#E8935C" />

      <rect x="150" y="110" width="120" height="75" rx="16" fill="#F8E7C7" />
      <rect x="150" y="110" width="120" height="18" rx="9" fill="#FDF3E0" />

      <path
        d="M150 118
           C158 132 158 100 168 118
           C176 134 178 104 188 120
           C196 132 196 106 206 122
           C214 134 216 108 224 122
           C232 134 234 108 244 120
           C252 132 254 104 262 118
           C266 124 268 112 270 118
           L270 110 L150 110 Z"
        fill="#FBDCE6"
      />

      <circle cx="178" cy="98" r="10" fill="#C7652A" />
      <circle cx="210" cy="92" r="10" fill="#DE7C3E" />
      <circle cx="242" cy="98" r="10" fill="#C7652A" />
      <path d="M178 88 Q182 74 192 72" stroke="#5C3A21" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M210 82 Q214 68 224 66" stroke="#5C3A21" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M242 88 Q246 74 256 72" stroke="#5C3A21" strokeWidth="3" fill="none" strokeLinecap="round" />

      <g stroke="#FFFBF4" strokeWidth="4" strokeLinecap="round">
        <line x1="145" y1="215" x2="152" y2="209" />
        <line x1="170" y1="230" x2="178" y2="226" />
        <line x1="200" y1="210" x2="208" y2="216" />
        <line x1="235" y1="225" x2="242" y2="219" />
        <line x1="265" y1="212" x2="273" y2="217" />
        <line x1="285" y1="235" x2="292" y2="229" />
      </g>

      <g fill="#5C3A21" opacity="0.3">
        <circle cx="115" cy="290" r="4" />
        <circle cx="145" cy="300" r="4" />
        <circle cx="175" cy="288" r="4" />
        <circle cx="245" cy="300" r="4" />
        <circle cx="275" cy="288" r="4" />
        <circle cx="305" cy="298" r="4" />
      </g>
    </svg>
  );
}
