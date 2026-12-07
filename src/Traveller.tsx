import React from "react";

/**
 * The Traveller — the series' lead, drawn once here and reused identically in
 * every shot so the character is instantly recognisable:
 * deep-violet hooded robe, gold trim, glowing eight-point sigil pendant,
 * face hidden in shadow with two faint gold ember-eyes, crystal staff.
 * Pure SVG/CSS — no borrowed art.
 */
export const Traveller: React.FC<{
  scale?: number;
  showStaff?: boolean;
  halo?: boolean;
}> = ({ scale = 1, showStaff = true, halo = false }) => {
  return (
    <svg
      width={420 * scale}
      height={720 * scale}
      viewBox="0 0 420 720"
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="cloakGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2273" />
          <stop offset="45%" stopColor="#2A1650" />
          <stop offset="100%" stopColor="#12082B" />
        </linearGradient>
        <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A2E8C" />
          <stop offset="100%" stopColor="#241145" />
        </linearGradient>
        <radialGradient id="orbGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#BFF3FF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#7FE7FF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7FE7FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sigilGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#FFD97A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFD97A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="haloGrad" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFD97A" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#C9A7FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#C9A7FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {halo && <circle cx="210" cy="300" r="290" fill="url(#haloGrad)" />}

      {/* staff */}
      {showStaff && (
        <g>
          <circle cx="352" cy="128" r="72" fill="url(#orbGlow)" />
          <rect x="347" y="128" width="10" height="540" rx="5" fill="#8A6D3B" />
          <rect x="347" y="128" width="4" height="540" rx="2" fill="#FFD97A" opacity="0.7" />
          <circle cx="352" cy="118" r="30" fill="#D8F7FF" />
          <circle cx="352" cy="118" r="30" fill="none" stroke="#FFD97A" strokeWidth="3" />
          <circle cx="344" cy="110" r="8" fill="#FFFFFF" />
        </g>
      )}

      {/* cloak */}
      <path
        d="M210 258 C 128 288 96 430 84 566 L 74 668 L 346 668 L 336 566 C 324 430 292 288 210 258 Z"
        fill="url(#cloakGrad)"
        stroke="#FFD97A"
        strokeWidth="3"
        strokeOpacity="0.85"
      />
      {/* cloak folds */}
      <path d="M170 320 L 158 640" stroke="#1A0C38" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
      <path d="M210 330 L 210 650" stroke="#1A0C38" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
      <path d="M250 320 L 262 640" stroke="#1A0C38" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
      {/* hem trim */}
      <path d="M80 640 Q 210 672 340 640" fill="none" stroke="#FFD97A" strokeWidth="4" strokeOpacity="0.9" />
      {/* shoulders + clasp */}
      <circle cx="210" cy="292" r="14" fill="#FFD97A" />
      <circle cx="210" cy="292" r="7" fill="#7A4A12" />

      {/* sigil pendant — glowing eight-point star in a ring */}
      <circle cx="210" cy="368" r="52" fill="url(#sigilGlow)" />
      <circle cx="210" cy="368" r="27" fill="#1A0C38" stroke="#FFD97A" strokeWidth="3" />
      <g stroke="#FFD97A" strokeWidth="2.5" strokeLinecap="round">
        <line x1="210" y1="348" x2="210" y2="388" />
        <line x1="190" y1="368" x2="230" y2="368" />
        <line x1="196" y1="354" x2="224" y2="382" />
        <line x1="224" y1="354" x2="196" y2="382" />
      </g>
      <circle cx="210" cy="368" r="6" fill="#FFD97A" />

      {/* hood */}
      <path
        d="M210 34 C 146 34 112 106 120 182 C 126 236 152 268 210 268 C 268 268 294 236 300 182 C 308 106 274 34 210 34 Z"
        fill="url(#hoodGrad)"
        stroke="#FFD97A"
        strokeWidth="3.5"
        strokeOpacity="0.9"
      />
      {/* face shadow */}
      <ellipse cx="210" cy="168" rx="52" ry="72" fill="#0B0618" />
      {/* ember eyes */}
      <ellipse cx="190" cy="162" rx="7" ry="4.5" fill="#FFD97A" />
      <ellipse cx="230" cy="162" rx="7" ry="4.5" fill="#FFD97A" />
      <circle cx="190" cy="162" r="12" fill="#FFD97A" opacity="0.18" />
      <circle cx="230" cy="162" r="12" fill="#FFD97A" opacity="0.18" />
    </svg>
  );
};
