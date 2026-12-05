export function PartnerLogos() {
  return (
    <div
      dir="ltr"
      className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
    >
      {/* 1. ÖSD Prüfungszentrum */}
      <div className="flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-4 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#bae6fd] hover:shadow-md">
        <svg
          viewBox="0 0 220 120"
          className="h-full w-full max-w-[165px]"
          role="img"
          aria-label="ÖSD Prüfungszentrum"
        >
          {/* Umlaut droplets above ö */}
          <path
            d="M46 21c0-4 4-8 4-8s4 4 4 8a4 4 0 0 1-8 0Z"
            fill="#008fd5"
          />
          <path
            d="M62 21c0-4 4-8 4-8s4 4 4 8a4 4 0 0 1-8 0Z"
            fill="#008fd5"
          />
          {/* ö s d */}
          <circle cx="58" cy="49" r="14" fill="none" stroke="#008fd5" strokeWidth="5.5" />
          <text
            x="108"
            y="63"
            textAnchor="middle"
            fill="#008fd5"
            fontFamily="Manrope, Inter, Arial, sans-serif"
            fontWeight="700"
            fontSize="45"
          >
            s
          </text>
          <text
            x="156"
            y="63"
            textAnchor="middle"
            fill="#008fd5"
            fontFamily="Manrope, Inter, Arial, sans-serif"
            fontWeight="700"
            fontSize="45"
          >
            d
          </text>
          {/* Prüfungszentrum */}
          <text
            x="110"
            y="86"
            textAnchor="middle"
            fill="#0c4a6e"
            fontFamily="Manrope, Inter, Arial, sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="0.5"
          >
            Prüfungszentrum
          </text>
          {/* Blue curved smile */}
          <path
            d="M34 95 Q110 118 186 95 Q110 109 34 95 Z"
            fill="#008fd5"
          />
        </svg>
      </div>

      {/* 2. SBC Strong Bridge Consulting */}
      <div className="flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-4 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#cbd5e1] hover:shadow-md">
        <svg
          viewBox="0 0 220 120"
          className="h-full w-full max-w-[170px]"
          role="img"
          aria-label="SBC Strong Bridge Consulting"
        >
          <rect x="28" y="24" width="52" height="46" fill="#1b2b5e" />
          <rect x="84" y="24" width="52" height="46" fill="#525a66" />
          <rect x="140" y="24" width="52" height="46" fill="#1b2b5e" />
          <text
            x="54"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="36"
          >
            S
          </text>
          <text
            x="110"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="36"
          >
            B
          </text>
          <text
            x="166"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="36"
          >
            C
          </text>
          <line x1="22" y1="78" x2="198" y2="78" stroke="#1b2b5e" strokeWidth="2" />
          <text
            x="110"
            y="95"
            textAnchor="middle"
            fill="#1b2b5e"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="10.2"
            letterSpacing="1.2"
          >
            STRONG BRIDGE CONSULTING
          </text>
        </svg>
      </div>

      {/* 3. Goethe-Institut */}
      <div className="flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-4 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#bef264] hover:shadow-md">
        <svg
          viewBox="0 0 230 120"
          className="h-full w-full max-w-[175px]"
          role="img"
          aria-label="Goethe-Institut"
        >
          <g fill="none" stroke="#84bd00" strokeWidth="3.8" strokeLinecap="butt">
            {/* Concentric broken rings opening toward top-right */}
            <path d="M84 36 A36 36 0 1 0 92 78" />
            <path d="M79 41 A29 29 0 1 0 85 74" />
            <path d="M74 46 A22 22 0 1 0 79 70" />
            <path d="M69 51 A15 15 0 1 0 73 66" />
            <path d="M64 56 A8 8 0 1 0 67 62" />
          </g>
          {/* Small green circle in top-right opening */}
          <circle cx="84" cy="40" r="8.5" fill="none" stroke="#84bd00" strokeWidth="3.6" />
          <text
            x="105"
            y="60"
            fill="#84bd00"
            fontFamily="Manrope, Arial, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="1"
          >
            GOETHE
          </text>
          <text
            x="105"
            y="84"
            fill="#84bd00"
            fontFamily="Manrope, Arial, sans-serif"
            fontWeight="700"
            fontSize="18.5"
            letterSpacing="1"
          >
            INSTITUT
          </text>
        </svg>
      </div>

      {/* 4. OGS Ouakkar German Solutions */}
      <div className="flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-4 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#fde68a] hover:shadow-md">
        <svg
          viewBox="0 0 220 120"
          className="h-full w-full max-w-[170px]"
          role="img"
          aria-label="OGS Ouakkar German Solutions"
        >
          {/* Graduation cap over O */}
          <g transform="translate(26,14) rotate(-14)">
            <polygon points="24,0 48,10 24,20 0,10" fill="#111827" />
            <path d="M10 14 v9 c0 4 28 4 28 0 v-9" fill="#1f2937" />
            <line x1="6" y1="12" x2="6" y2="27" stroke="#111827" strokeWidth="2.2" />
            <circle cx="6" cy="28" r="2.2" fill="#c9a227" />
          </g>

          {/* Stylized O */}
          <circle cx="56" cy="60" r="22" fill="none" stroke="#1b5e20" strokeWidth="9" />
          <circle cx="56" cy="60" r="15.5" fill="none" stroke="#b91c1c" strokeWidth="3.5" />

          {/* Stylized G with upward red arrow */}
          <text
            x="105"
            y="78"
            textAnchor="middle"
            fill="#16365d"
            fontFamily="Manrope, Arial Black, sans-serif"
            fontWeight="900"
            fontSize="54"
          >
            G
          </text>
          <path
            d="M93 66 L121 44 L114 40 L132 36 L126 53 L121 48 L96 71 Z"
            fill="#c81e1e"
          />

          {/* Stylized S */}
          <text
            x="156"
            y="78"
            textAnchor="middle"
            fill="#c8a028"
            fontFamily="Manrope, Arial Black, sans-serif"
            fontWeight="900"
            fontSize="54"
          >
            S
          </text>
          <circle cx="156" cy="58" r="5" fill="#92400e" opacity="0.28" />

          <text
            x="110"
            y="102"
            textAnchor="middle"
            fill="#1f2937"
            fontFamily="Manrope, Inter, Arial, sans-serif"
            fontWeight="700"
            fontSize="12.5"
            letterSpacing="0.2"
          >
            Ouakkar German Solutions
          </text>
        </svg>
      </div>

      {/* 5. ALMANASSIK */}
      <div className="flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-4 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#bfdbfe] hover:shadow-md">
        <svg
          viewBox="0 0 210 120"
          className="h-full w-full max-w-[160px]"
          role="img"
          aria-label="Almanassik"
        >
          {/* Minaret top-left */}
          <path
            d="M78 13 L81 20 L81 29 L75 29 L75 20 Z"
            fill="#163868"
          />
          <rect x="73" y="29" width="10" height="4" rx="1" fill="#2b6cb0" />
          <rect x="74" y="34" width="8" height="14" fill="#163868" />
          {/* Mosque dome & archway */}
          <path
            d="M70 76 L70 50 Q105 24 140 50 L140 76"
            fill="none"
            stroke="#163868"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M78 76 L78 54 Q105 33 132 54 L132 76"
            fill="none"
            stroke="#3b7699"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Isometric gold Kaaba icon */}
          <polygon points="105,49 121,57 105,65 89,57" fill="#dfc49c" />
          <polygon points="89,57 105,65 105,82 89,74" fill="#c7a069" />
          <polygon points="121,57 105,65 105,82 121,74" fill="#b3884d" />
          <polygon points="89,61 105,69 121,61 121,64 105,72 89,64" fill="#7c5b2e" opacity="0.55" />

          <text
            x="105"
            y="102"
            textAnchor="middle"
            fill="#163868"
            fontFamily="Manrope, Inter, Arial, sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="1.2"
          >
            ALMANASSIK
          </text>
        </svg>
      </div>

      {/* 6. Hestermann */}
      <div className="flex h-32 items-center justify-center rounded-2xl border border-[#e6eff2] bg-white p-3.5 shadow-[0_6px_20px_rgba(11,45,91,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-[#fde047] hover:shadow-md">
        <svg
          viewBox="0 0 132 120"
          className="h-full w-full max-w-[116px]"
          role="img"
          aria-label="Hestermann - Your Work In Our Hands"
        >
          <rect x="6" y="4" width="120" height="112" rx="10" fill="#f5d018" />
          {/* Concentric amber/brown circle mark */}
          <circle cx="66" cy="27" r="17" fill="none" stroke="#b45309" strokeWidth="1.8" opacity="0.85" />
          <circle cx="66" cy="27" r="13.2" fill="none" stroke="#d97706" strokeWidth="1.6" />
          <circle cx="66" cy="27" r="9.6" fill="none" stroke="#92400e" strokeWidth="1.6" />
          <circle cx="66" cy="27" r="6" fill="none" stroke="#b45309" strokeWidth="1.6" />
          <circle cx="66" cy="27" r="2.5" fill="#78350f" />

          <text
            x="66"
            y="59"
            textAnchor="middle"
            fill="#1f2937"
            fontFamily="Manrope, Arial, sans-serif"
            fontWeight="800"
            fontSize="10.8"
            letterSpacing="1.4"
          >
            HESTERMANN
          </text>
          <text
            x="66"
            y="69"
            textAnchor="middle"
            fill="#1f2937"
            fontFamily="Manrope, Arial, sans-serif"
            fontWeight="800"
            fontSize="6.4"
            letterSpacing="0.8"
          >
            YOUR WORK IN OUR
          </text>
          <text
            x="66"
            y="77"
            textAnchor="middle"
            fill="#1f2937"
            fontFamily="Manrope, Arial, sans-serif"
            fontWeight="800"
            fontSize="6.4"
            letterSpacing="0.8"
          >
            HANDS
          </text>

          {/* Clasped handshake emblem */}
          <g transform="translate(46,81)">
            <path
              d="M2 15 L10 8 L20 14 L30 8 L38 15 L32 23 L26 20 L20 27 L14 20 L8 23 Z"
              fill="#1f2937"
            />
            <path
              d="M14 14 L20 19 L26 14"
              fill="none"
              stroke="#f5d018"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <line x1="16" y1="22" x2="24" y2="22" stroke="#f5d018" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
