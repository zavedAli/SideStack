function HeroIllustration({ className = '' }) {
  return (
    <div className={`aspect-[5/4] w-full flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration representing scoped weekend milestones unlocking a fixed startup equity slice"
        className="w-full h-full"
      >
        {/* Subtle drafting backdrop shapes */}
        <circle cx="285" cy="205" r="158" fill="#CFEAE0" fillOpacity="0.48" />
        <circle
          cx="285"
          cy="205"
          r="158"
          stroke="#5B91A3"
          strokeOpacity="0.35"
          strokeWidth="1.25"
          strokeDasharray="6 6"
        />
        <circle
          cx="285"
          cy="205"
          r="116"
          stroke="#2F4A63"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        {/* Back architectural plane (Equity ownership tile) */}
        <rect
          x="212"
          y="58"
          width="244"
          height="176"
          rx="14"
          fill="#131B2B"
        />
        <rect
          x="212"
          y="58"
          width="244"
          height="176"
          rx="14"
          stroke="#2F4A63"
          strokeWidth="1.5"
        />

        {/* Equity slice ring inside dark plane */}
        <circle
          cx="334"
          cy="146"
          r="56"
          stroke="#2F4A63"
          strokeWidth="18"
        />
        <path
          d="M 334 90 A 56 56 0 0 1 388.4 132.4"
          stroke="#CFEAE0"
          strokeWidth="18"
          strokeLinecap="butt"
        />
        <path
          d="M 388.4 132.4 A 56 56 0 0 1 372.6 186.6"
          stroke="#5B91A3"
          strokeWidth="18"
          strokeLinecap="butt"
        />
        {/* Inner precision dot & radial tick */}
        <circle cx="334" cy="146" r="24" fill="#131B2B" stroke="#2F4A63" strokeWidth="1" />
        <circle cx="334" cy="146" r="5" fill="#CFEAE0" />
        <line x1="334" y1="80" x2="334" y2="90" stroke="#CFEAE0" strokeWidth="1.5" />
        <line x1="400" y1="146" x2="390" y2="146" stroke="#5B91A3" strokeWidth="1.5" />

        {/* Subtle geometric bars next to ring */}
        <rect x="234" y="82" width="44" height="6" rx="3" fill="#2F4A63" />
        <rect x="234" y="96" width="28" height="6" rx="3" fill="#5B91A3" fillOpacity="0.65" />
        <rect x="234" y="202" width="60" height="6" rx="3" fill="#CFEAE0" fillOpacity="0.8" />
        <rect x="302" y="202" width="24" height="6" rx="3" fill="#2F4A63" />

        {/* Connecting structural path from weekend block to equity plane */}
        <path
          d="M 156 262 L 156 146 L 212 146"
          stroke="#2F4A63"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="212" cy="146" r="4.5" fill="#2F4A63" />
        <circle cx="156" cy="146" r="4" fill="#5B91A3" />

        {/* Mid floating tile: Weekend schedule blocks */}
        <rect
          x="52"
          y="188"
          width="208"
          height="148"
          rx="14"
          fill="#FFFFFF"
          stroke="#2F4A63"
          strokeWidth="1.5"
        />
        {/* Header rule */}
        <line x1="52" y1="224" x2="260" y2="224" stroke="#E2E8F0" strokeWidth="1.25" />
        <rect x="72" y="202" width="58" height="8" rx="4" fill="#131B2B" />
        <circle cx="236" cy="206" r="5" fill="#5B91A3" />

        {/* 7-column minimal calendar grid, last 2 columns (weekend) highlighted */}
        {[0, 1, 2, 3, 4, 5, 6].map((col) => {
          const isWeekend = col >= 5;
          const x = 72 + col * 24;
          return (
            <g key={col}>
              <rect
                x={x}
                y="240"
                width="18"
                height="18"
                rx="4"
                fill={isWeekend ? '#2F4A63' : '#EEF2F6'}
              />
              <rect
                x={x}
                y="266"
                width="18"
                height="18"
                rx="4"
                fill={isWeekend ? '#CFEAE0' : '#EEF2F6'}
                stroke={isWeekend ? '#5B91A3' : 'none'}
                strokeWidth={isWeekend ? '1' : '0'}
              />
              <rect
                x={x}
                y="292"
                width="18"
                height="18"
                rx="4"
                fill={isWeekend ? '#5B91A3' : '#EEF2F6'}
              />
            </g>
          );
        })}

        {/* Foreground stepping milestone blocks */}
        <g>
          <rect
            x="240"
            y="262"
            width="232"
            height="112"
            rx="14"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.25"
          />
          {/* Step 1 bar */}
          <rect x="262" y="286" width="188" height="16" rx="5" fill="#EEF2F6" />
          <rect x="262" y="286" width="188" height="16" rx="5" fill="#2F4A63" />
          {/* Checkmark on step 1 */}
          <path
            d="M 434 294 L 437.5 297.5 L 443.5 290.5"
            stroke="#CFEAE0"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Step 2 bar */}
          <rect x="262" y="312" width="188" height="16" rx="5" fill="#EEF2F6" />
          <rect x="262" y="312" width="132" height="16" rx="5" fill="#5B91A3" />

          {/* Step 3 bar */}
          <rect x="262" y="338" width="188" height="16" rx="5" fill="#EEF2F6" />
          <rect x="262" y="338" width="72" height="16" rx="5" fill="#CFEAE0" />
        </g>

        {/* Minimal drafting node accent */}
        <rect
          x="104"
          y="88"
          width="34"
          height="34"
          rx="9"
          fill="#CFEAE0"
          stroke="#5B91A3"
          strokeWidth="1.25"
        />
        <path
          d="M 114 105 L 128 105 M 122 99 L 128 105 L 122 111"
          stroke="#131B2B"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Lower left subtle connector line */}
        <path
          d="M 156 336 L 156 364 L 240 364"
          stroke="#5B91A3"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="240" cy="364" r="4" fill="#131B2B" />

        {/* Corner framing ticks */}
        <path d="M 468 48 L 480 48 L 480 60" stroke="#5B91A3" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 42 364 L 42 376 L 54 376" stroke="#5B91A3" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default HeroIllustration;
