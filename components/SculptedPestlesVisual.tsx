export function SculptedPestlesVisual() {
  return (
    <div
      className="relative w-full h-full bg-gradient-to-br from-[#F4E7D8] via-[#EBD7C0] to-[#DFC3A3] flex items-center justify-center overflow-hidden"
      role="img"
      aria-label="Trio de pilons traditionnels en bois sculpté avec anneaux pyrogravés bogolan"
    >
      {/* Subtle wall plaster texture pattern */}
      <svg
        className="w-full h-full"
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="woodDark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B2314" />
            <stop offset="35%" stopColor="#6B3E21" />
            <stop offset="70%" stopColor="#4F2C16" />
            <stop offset="100%" stopColor="#2A170B" />
          </linearGradient>
          <linearGradient id="woodWarm" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#563119" />
            <stop offset="40%" stopColor="#8C5229" />
            <stop offset="75%" stopColor="#6D3D1C" />
            <stop offset="100%" stopColor="#3B200E" />
          </linearGradient>
          <linearGradient id="woodAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#482914" />
            <stop offset="38%" stopColor="#7C4722" />
            <stop offset="72%" stopColor="#5D3317" />
            <stop offset="100%" stopColor="#2F190B" />
          </linearGradient>
          <radialGradient id="studioGlow" cx="30%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#FFF7EE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#C99E72" stopOpacity="0.1" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill="url(#studioGlow)" />

        {/* Subtle geometric frame echo */}
        <line x1="28" y1="268" x2="372" y2="268" stroke="#934B00" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="28" y1="274" x2="372" y2="274" stroke="#1F2A5A" strokeOpacity="0.16" strokeWidth="1" />

        {/* Ground shadows */}
        <ellipse cx="124" cy="256" rx="22" ry="6" fill="#2A170B" fillOpacity="0.16" />
        <ellipse cx="200" cy="260" rx="26" ry="7" fill="#2A170B" fillOpacity="0.2" />
        <ellipse cx="276" cy="256" rx="22" ry="6" fill="#2A170B" fillOpacity="0.16" />

        {/* Left Pestle */}
        <g transform="translate(106, 52)">
          <path
            d="M12 0 C22 0 26 8 25 22 L21 102 C20 120 26 150 28 178 C29 194 24 202 18 202 C12 202 7 194 8 178 C10 150 16 120 15 102 L11 22 C10 8 14 0 12 0 Z"
            fill="url(#woodWarm)"
          />
          {/* Bogolan pyrographed collar */}
          <rect x="13" y="88" width="10" height="28" rx="1" fill="#1A1A1A" />
          <path d="M13 94 L18 90 L23 94 L18 98 Z" fill="#C9A24B" />
          <path d="M13 102 L23 102" stroke="#B5651D" strokeWidth="2.5" />
          <path d="M13 110 L18 106 L23 110 L18 114 Z" fill="#FAF6F0" fillOpacity="0.85" />
          {/* Top terracotta ring */}
          <rect x="11" y="24" width="14" height="6" rx="2" fill="#B5651D" />
          <line x1="11" y1="33" x2="25" y2="33" stroke="#1A1A1A" strokeWidth="1.5" />
          {/* Lower engraved band */}
          <rect x="9" y="168" width="18" height="7" rx="2" fill="#1A1A1A" fillOpacity="0.85" />
          <line x1="10" y1="171.5" x2="26" y2="171.5" stroke="#C9A24B" strokeWidth="1.5" strokeDasharray="3 2" />
        </g>

        {/* Center Tall Hero Pestle */}
        <g transform="translate(178, 28)">
          <path
            d="M22 0 C32 0 36 10 34 28 L29 114 C28 134 35 168 38 202 C39 220 32 230 22 230 C12 230 5 220 6 202 C9 168 16 134 15 114 L10 28 C8 10 12 0 22 0 Z"
            fill="url(#woodDark)"
          />
          {/* Central bogolan frieze */}
          <rect x="14" y="96" width="16" height="42" rx="1.5" fill="#1A1A1A" />
          <rect x="14" y="96" width="16" height="4" fill="#B5651D" />
          <rect x="14" y="134" width="16" height="4" fill="#B5651D" />
          <path d="M15 108 L22 102 L29 108 L22 114 Z" stroke="#FAF6F0" strokeWidth="1.4" fill="none" />
          <circle cx="22" cy="108" r="2" fill="#C9A24B" />
          <path d="M15 124 L22 118 L29 124 L22 130 Z" stroke="#C9A24B" strokeWidth="1.4" fill="none" />
          <circle cx="22" cy="124" r="2" fill="#FAF6F0" />
          {/* Upper collar */}
          <rect x="10" y="28" width="24" height="9" rx="2" fill="#B5651D" />
          <path d="M11 32.5 L15 29.5 L19 32.5 L23 29.5 L27 32.5 L31 29.5 L33 32.5" stroke="#FAF6F0" strokeWidth="1.2" fill="none" />
          {/* Lower collar */}
          <rect x="7" y="190" width="30" height="10" rx="2" fill="#1F2A5A" />
          <path d="M9 195 L35 195" stroke="#C9A24B" strokeWidth="1.8" strokeDasharray="4 3" />
        </g>

        {/* Right Pestle */}
        <g transform="translate(258, 56)">
          <path
            d="M18 0 C26 0 30 9 28 24 L24 100 C23 118 29 148 31 174 C32 190 26 198 18 198 C10 198 4 190 5 174 C7 148 13 118 12 100 L8 24 C6 9 10 0 18 0 Z"
            fill="url(#woodAmber)"
          />
          {/* Bogolan middle grip */}
          <rect x="11" y="84" width="14" height="30" rx="1" fill="#1A1A1A" />
          <line x1="11" y1="90" x2="25" y2="90" stroke="#C9A24B" strokeWidth="2" />
          <path d="M12 99 L18 94 L24 99 L18 104 Z" fill="#B5651D" />
          <line x1="11" y1="108" x2="25" y2="108" stroke="#FAF6F0" strokeOpacity="0.85" strokeWidth="1.6" />
          {/* Top ring */}
          <rect x="8" y="24" width="20" height="7" rx="2" fill="#1A1A1A" />
          <line x1="9" y1="27.5" x2="27" y2="27.5" stroke="#B5651D" strokeWidth="2" />
          {/* Bottom ring */}
          <rect x="6" y="164" width="24" height="7" rx="2" fill="#B5651D" />
          <circle cx="12" cy="167.5" r="1.4" fill="#FAF6F0" />
          <circle cx="18" cy="167.5" r="1.4" fill="#FAF6F0" />
          <circle cx="24" cy="167.5" r="1.4" fill="#FAF6F0" />
        </g>
      </svg>
    </div>
  );
}
