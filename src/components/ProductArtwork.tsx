import React from 'react';

export type ArtworkId =
  | 'toor-dal'
  | 'mustard-oil'
  | 'groundnut-oil'
  | 'filter-coffee'
  | 'bathing-soap'
  | 'detergent-powder'
  | 'herbal-toothpaste';

interface ProductArtworkProps {
  id: ArtworkId;
  className?: string;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({ id, className = '' }) => {
  switch (id) {
    case 'toor-dal':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Unpolished Toor Dal 1kg pack">
          <defs>
            <linearGradient id="dal-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="dal-pouch" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#FAF7EE" />
              <stop offset="100%" stopColor="#EAE2CE" />
            </linearGradient>
            <linearGradient id="dal-band" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="dal-bowl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D6B26E" />
              <stop offset="100%" stopColor="#8F6A2E" />
            </linearGradient>
            <radialGradient id="dal-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#dal-bg)" />
          <ellipse cx="196" cy="244" rx="126" ry="16" fill="url(#dal-shadow)" />

          {/* Stand-up pouch */}
          <g transform="translate(116, 40)">
            <path d="M18 0 H126 L138 24 V196 Q138 206 126 206 H18 Q6 206 6 196 V24 Z" fill="url(#dal-pouch)" stroke="#D7CEB9" strokeWidth="1.5" />
            <rect x="18" y="0" width="108" height="16" fill="#065F46" rx="2" />
            <rect x="26" y="7" width="92" height="2" fill="#A7F3D0" opacity="0.65" />
            <rect x="10" y="34" width="124" height="58" fill="url(#dal-band)" />
            <text x="72" y="57" textAnchor="middle" fill="#FEF3C7" fontSize="10" fontWeight="700" letterSpacing="1.8" fontFamily="Plus Jakarta Sans, sans-serif">ATMANIRBHAR</text>
            <text x="72" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">TOOR DAL</text>

            {/* Clear pouch window filled with golden dal grains */}
            <rect x="28" y="108" width="88" height="72" rx="14" fill="#F59E0B" stroke="#E5DDD0" strokeWidth="3" />
            <g fill="#FBBF24" opacity="0.9">
              <circle cx="44" cy="126" r="6" /><circle cx="58" cy="124" r="5.5" /><circle cx="72" cy="128" r="6" /><circle cx="88" cy="124" r="5.8" /><circle cx="101" cy="129" r="5.2" />
              <circle cx="40" cy="140" r="5.5" /><circle cx="53" cy="139" r="6" /><circle cx="67" cy="143" r="5.8" /><circle cx="82" cy="138" r="6" /><circle cx="96" cy="143" r="5.5" />
              <circle cx="46" cy="155" r="6" /><circle cx="61" cy="156" r="5.5" /><circle cx="76" cy="154" r="6.2" /><circle cx="91" cy="157" r="5.6" /><circle cx="103" cy="154" r="5" />
              <circle cx="42" cy="168" r="5.2" /><circle cx="56" cy="169" r="5.8" /><circle cx="71" cy="167" r="5.5" /><circle cx="86" cy="169" r="5.8" /><circle cx="99" cy="167" r="5" />
            </g>
            <g fill="#D97706" opacity="0.45">
              <circle cx="48" cy="133" r="4" /><circle cx="64" cy="135" r="4" /><circle cx="79" cy="132" r="4.2" /><circle cx="93" cy="136" r="3.8" />
              <circle cx="50" cy="148" r="4.2" /><circle cx="68" cy="150" r="3.8" /><circle cx="85" cy="149" r="4" />
            </g>
            <path d="M38 114 L78 114 L48 172 L34 172 Z" fill="#FFFFFF" opacity="0.18" />
            <text x="72" y="196" textAnchor="middle" fill="#4B5563" fontSize="9.5" fontWeight="700" letterSpacing="1" fontFamily="DM Sans, sans-serif">UNPOLISHED · 1 KG</text>
          </g>

          {/* Small brass bowl of yellow lentils */}
          <g transform="translate(232, 166)">
            <ellipse cx="44" cy="24" rx="40" ry="15" fill="#EAB308" />
            <ellipse cx="44" cy="20" rx="33" ry="11" fill="#FACC15" />
            <g fill="#FDE047">
              <circle cx="28" cy="18" r="4" /><circle cx="38" cy="14" r="4.2" /><circle cx="48" cy="16" r="4" /><circle cx="59" cy="19" r="3.8" />
              <circle cx="34" cy="23" r="3.8" /><circle cx="46" cy="24" r="4" /><circle cx="54" cy="22" r="3.6" />
            </g>
            <path d="M2 24 C2 58 20 74 44 74 C68 74 86 58 86 24 C74 34 14 34 2 24 Z" fill="url(#dal-bowl)" />
            <ellipse cx="44" cy="24" rx="42" ry="6" fill="none" stroke="#F3E5B5" strokeWidth="1.5" opacity="0.7" />
          </g>
        </svg>
      );

    case 'mustard-oil':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Kachi Ghani Mustard Oil 1L bottle">
          <defs>
            <linearGradient id="mo-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="mo-liquid" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#78350F" />
              <stop offset="28%" stopColor="#D97706" />
              <stop offset="56%" stopColor="#F59E0B" />
              <stop offset="85%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <radialGradient id="mo-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#mo-bg)" />
          <ellipse cx="195" cy="252" rx="95" ry="14" fill="url(#mo-shadow)" />

          {/* Tall glass/PET bottle */}
          <g transform="translate(148, 28)">
            <rect x="33" y="0" width="34" height="22" rx="4" fill="#991B1B" />
            <rect x="31" y="18" width="38" height="7" rx="2" fill="#7F1D1D" />
            <path d="M36 25 H64 L68 58 Q96 76 96 106 V208 Q96 220 82 220 H18 Q4 220 4 208 V106 Q4 76 32 58 Z" fill="url(#mo-liquid)" stroke="#92400E" strokeWidth="1" />
            {/* Bottle reflection */}
            <path d="M18 104 Q18 82 36 66 L36 210 H18 Z" fill="#FFFFFF" opacity="0.16" />
            <path d="M78 108 V208" stroke="#FDE68A" strokeWidth="2.5" opacity="0.35" strokeLinecap="round" />

            {/* Front label */}
            <rect x="8" y="106" width="84" height="88" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <rect x="8" y="106" width="84" height="20" rx="5" fill="#991B1B" />
            <rect x="8" y="120" width="84" height="6" fill="#991B1B" />
            <text x="50" y="120" textAnchor="middle" fill="#FEF3C7" fontSize="8.5" fontWeight="700" letterSpacing="1.2" fontFamily="Plus Jakarta Sans, sans-serif">KACHI GHANI</text>
            <text x="50" y="148" textAnchor="middle" fill="#78350F" fontSize="14.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">MUSTARD</text>
            <text x="50" y="164" textAnchor="middle" fill="#B45309" fontSize="14" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">OIL</text>
            <line x1="22" y1="172" x2="78" y2="172" stroke="#D97706" strokeWidth="1" opacity="0.5" />
            <text x="50" y="185" textAnchor="middle" fill="#4B5563" fontSize="8" fontWeight="700" fontFamily="DM Sans, sans-serif">COLD PRESSED · 1 L</text>
          </g>

          {/* Mustard blossom sprig */}
          <g transform="translate(242, 168)">
            <path d="M16 74 Q22 44 40 20" stroke="#15803D" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M22 54 Q40 48 48 36 Q34 38 22 54 Z" fill="#16A34A" />
            <circle cx="40" cy="20" r="6" fill="#FACC15" />
            <circle cx="48" cy="25" r="5" fill="#EAB308" />
            <circle cx="33" cy="27" r="4.5" fill="#FDE047" />
            <circle cx="42" cy="12" r="4.5" fill="#FDE047" />
          </g>

          {/* Small dipping bowl of oil */}
          <g transform="translate(96, 198)">
            <ellipse cx="32" cy="28" rx="30" ry="12" fill="#D97706" opacity="0.16" />
            <path d="M6 22 C6 42 18 50 32 50 C46 50 58 42 58 22 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
            <ellipse cx="32" cy="22" rx="26" ry="8" fill="#F59E0B" />
            <ellipse cx="26" cy="20" rx="10" ry="3" fill="#FEF3C7" opacity="0.65" />
          </g>
        </svg>
      );

    case 'groundnut-oil':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Cold-Pressed Groundnut Oil 1L bottle">
          <defs>
            <linearGradient id="go-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="go-liquid" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="25%" stopColor="#F59E0B" />
              <stop offset="55%" stopColor="#FCD34D" />
              <stop offset="85%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
            <radialGradient id="go-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#go-bg)" />
          <ellipse cx="195" cy="250" rx="108" ry="14" fill="url(#go-shadow)" />

          {/* Tin / Canister silhouette */}
          <g transform="translate(132, 42)">
            <rect x="44" y="0" width="38" height="16" rx="3" fill="#047857" />
            <rect x="0" y="16" width="126" height="190" rx="12" fill="url(#go-liquid)" stroke="#B45309" strokeWidth="1" />
            <rect x="6" y="20" width="16" height="182" rx="8" fill="#FFFFFF" opacity="0.24" />
            <rect x="0" y="64" width="126" height="106" fill="#FFFFFF" />
            <rect x="0" y="64" width="126" height="22" fill="#047857" />
            <text x="63" y="79" textAnchor="middle" fill="#D1FAE5" fontSize="9" fontWeight="700" letterSpacing="1.5" fontFamily="Plus Jakarta Sans, sans-serif">WOOD PRESSED</text>
            <text x="63" y="112" textAnchor="middle" fill="#102218" fontSize="16" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">GROUNDNUT</text>
            <text x="63" y="132" textAnchor="middle" fill="#047857" fontSize="14.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">PURE OIL</text>
            <line x1="22" y1="142" x2="104" y2="142" stroke="#D1D5DB" strokeWidth="1" />
            <text x="63" y="157" textAnchor="middle" fill="#4B5563" fontSize="9" fontWeight="700" fontFamily="DM Sans, sans-serif">FILTERED · 1 LITRE</text>
            <rect x="0" y="196" width="126" height="10" rx="4" fill="#92400E" opacity="0.25" />
          </g>

          {/* Peanuts cluster */}
          <g transform="translate(248, 212)">
            <ellipse cx="24" cy="18" rx="19" ry="11" transform="rotate(-14 24 18)" fill="#D6A96C" stroke="#A67C42" strokeWidth="1.5" />
            <ellipse cx="48" cy="14" rx="16" ry="9.5" transform="rotate(-14 48 14)" fill="#DFB67E" stroke="#A67C42" strokeWidth="1.5" />
            <ellipse cx="14" cy="30" rx="15" ry="9" transform="rotate(12 14 30)" fill="#C99658" stroke="#8C6231" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'filter-coffee':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Filter Coffee Roast Blend 250g pack">
          <defs>
            <linearGradient id="cf-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="cf-bag" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4E342E" />
              <stop offset="55%" stopColor="#3E2723" />
              <stop offset="100%" stopColor="#261714" />
            </linearGradient>
            <radialGradient id="cf-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#cf-bg)" />
          <ellipse cx="195" cy="246" rx="124" ry="15" fill="url(#cf-shadow)" />

          {/* Matte coffee pouch */}
          <g transform="translate(116, 40)">
            <path d="M10 0 H126 L136 22 V196 Q136 206 124 206 H12 Q0 206 0 196 V22 Z" fill="url(#cf-bag)" />
            <rect x="10" y="0" width="116" height="14" fill="#6D4C41" rx="2" />
            <rect x="16" y="42" width="104" height="122" rx="6" fill="#F5EFE6" />
            <rect x="16" y="42" width="104" height="24" rx="5" fill="#047857" />
            <rect x="16" y="58" width="104" height="8" fill="#047857" />
            <text x="68" y="58" textAnchor="middle" fill="#ECFDF5" fontSize="8.5" fontWeight="700" letterSpacing="1.4" fontFamily="Plus Jakarta Sans, sans-serif">SOUTH INDIAN</text>
            <text x="68" y="92" textAnchor="middle" fill="#261714" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">FILTER</text>
            <text x="68" y="112" textAnchor="middle" fill="#5D4037" fontSize="16" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">COFFEE</text>
            <circle cx="68" cy="133" r="10" fill="#4E342E" />
            <path d="M68 124 Q63 133 68 142" stroke="#F5EFE6" strokeWidth="1.5" fill="none" />
            <text x="68" y="156" textAnchor="middle" fill="#4B5563" fontSize="8.5" fontWeight="700" fontFamily="DM Sans, sans-serif">80:20 CHICORY · 250 G</text>
            {/* Air valve */}
            <circle cx="68" cy="28" r="5" fill="#261714" stroke="#6D4C41" strokeWidth="1.5" />
          </g>

          {/* Traditional steel davara cup silhouette */}
          <g transform="translate(242, 176)">
            <ellipse cx="38" cy="64" rx="34" ry="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.2" />
            <path d="M12 22 H64 L58 60 Q38 68 18 60 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            <ellipse cx="38" cy="22" rx="26" ry="6.5" fill="#6F4E37" />
            <ellipse cx="38" cy="21" rx="21" ry="4.5" fill="#D7B48A" />
            {/* Coffee beans */}
            <ellipse cx="-14" cy="64" rx="8" ry="5.5" transform="rotate(-18 -14 64)" fill="#3E2723" />
            <ellipse cx="2" cy="69" rx="7.5" ry="5" transform="rotate(24 2 69)" fill="#4E342E" />
          </g>
        </svg>
      );

    case 'bathing-soap':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Sandalwood and Neem Bathing Soap Pack of 4">
          <defs>
            <linearGradient id="sp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="sp-box" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="100%" stopColor="#044735" />
            </linearGradient>
            <linearGradient id="sp-bar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D4A359" />
            </linearGradient>
            <radialGradient id="sp-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sp-bg)" />
          <ellipse cx="202" cy="242" rx="134" ry="15" fill="url(#sp-shadow)" />

          {/* Stacked pack of 4 cartons */}
          <g transform="translate(88, 68)">
            <rect x="0" y="0" width="166" height="106" rx="8" fill="url(#sp-box)" />
            <rect x="14" y="18" width="138" height="70" rx="5" fill="#FEFCE8" />
            <text x="83" y="42" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700" letterSpacing="1.6" fontFamily="Plus Jakarta Sans, sans-serif">SANDALWOOD & NEEM</text>
            <text x="83" y="65" textAnchor="middle" fill="#102218" fontSize="20" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">HERBAL SOAP</text>
            <text x="83" y="80" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif">VALUE PACK · 4 × 125 G</text>
          </g>

          <g transform="translate(106, 126)">
            <rect x="0" y="0" width="166" height="96" rx="8" fill="#047857" stroke="#065F46" strokeWidth="1" />
            <rect x="14" y="16" width="138" height="64" rx="5" fill="#FFFFFF" />
            <text x="83" y="41" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700" letterSpacing="1.4" fontFamily="Plus Jakarta Sans, sans-serif">NATURAL OILS</text>
            <text x="83" y="64" textAnchor="middle" fill="#102218" fontSize="18" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">PURE BATH BAR</text>
          </g>

          {/* Exposed creamy sandalwood soap bar */}
          <g transform="translate(218, 178)">
            <rect x="0" y="0" width="102" height="48" rx="18" fill="url(#sp-bar)" stroke="#B7833B" strokeWidth="1.2" />
            <rect x="12" y="9" width="78" height="30" rx="12" fill="none" stroke="#FEF3C7" strokeWidth="1.5" opacity="0.7" />
            <text x="51" y="28" textAnchor="middle" fill="#78350F" fontSize="9" fontWeight="800" letterSpacing="1.4" fontFamily="Plus Jakarta Sans, sans-serif">NEEM</text>
          </g>
        </svg>
      );

    case 'detergent-powder':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Active Detergent Powder 2kg pack">
          <defs>
            <linearGradient id="dt-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="dt-pack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="55%" stopColor="#0369A1" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </linearGradient>
            <radialGradient id="dt-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#dt-bg)" />
          <ellipse cx="200" cy="248" rx="116" ry="15" fill="url(#dt-shadow)" />

          {/* Big 2kg detergent bag */}
          <g transform="translate(116, 36)">
            <path d="M12 0 H156 L168 20 V200 Q168 210 154 210 H14 Q0 210 0 200 V20 Z" fill="url(#dt-pack)" />
            {/* Crimp top & highlight */}
            <rect x="12" y="0" width="144" height="14" rx="2" fill="#38BDF8" opacity="0.65" />
            <path d="M12 24 L42 24 L20 200 L6 200 Z" fill="#FFFFFF" opacity="0.14" />

            {/* White swoosh center card */}
            <path d="M0 78 Q84 52 168 78 V164 Q84 186 0 164 Z" fill="#FFFFFF" />
            <text x="84" y="102" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="700" letterSpacing="1.6" fontFamily="Plus Jakarta Sans, sans-serif">ACTIVE FRESH</text>
            <text x="84" y="130" textAnchor="middle" fill="#0C4A6E" fontSize="22" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">DETERGENT</text>
            <text x="84" y="150" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">POWDER · LEMON</text>

            {/* Clean bubbles */}
            <circle cx="38" cy="48" r="10" fill="#BAE6FD" opacity="0.7" />
            <circle cx="56" cy="36" r="6" fill="#E0F2FE" opacity="0.85" />
            <circle cx="132" cy="44" r="12" fill="#7DD3FC" opacity="0.55" />
            <circle cx="148" cy="58" r="6" fill="#FFFFFF" opacity="0.8" />

            <text x="84" y="196" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700" letterSpacing="1.2" fontFamily="DM Sans, sans-serif">NET WT. 2 KG</text>
          </g>
        </svg>
      );

    case 'herbal-toothpaste':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full ${className}`} role="img" aria-label="Herbal Toothpaste Twin Pack">
          <defs>
            <linearGradient id="tp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F3F4F2" />
              <stop offset="100%" stopColor="#E6EAE6" />
            </linearGradient>
            <linearGradient id="tp-box" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#F3F8F5" />
              <stop offset="100%" stopColor="#DCECE3" />
            </linearGradient>
            <radialGradient id="tp-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A261F" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1A261F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#tp-bg)" />
          <ellipse cx="200" cy="238" rx="138" ry="14" fill="url(#tp-shadow)" />

          {/* Back carton */}
          <g transform="translate(88, 92)">
            <rect x="0" y="0" width="224" height="58" rx="5" fill="#065F46" />
            <text x="112" y="34" textAnchor="middle" fill="#ECFDF5" fontSize="13" fontWeight="800" letterSpacing="1.6" fontFamily="Plus Jakarta Sans, sans-serif">SAVER TWIN PACK · 2 × 150 G</text>
          </g>

          {/* Front carton */}
          <g transform="translate(66, 134)">
            <rect x="0" y="0" width="268" height="72" rx="6" fill="url(#tp-box)" stroke="#BBD8C9" strokeWidth="1.5" />
            <rect x="0" y="0" width="84" height="72" rx="5" fill="#047857" />
            <text x="42" y="33" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700" letterSpacing="1.2" fontFamily="Plus Jakarta Sans, sans-serif">CLOVE</text>
            <text x="42" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">&amp; MINT</text>
            <text x="104" y="34" fill="#102218" fontSize="19" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">Herbal Care</text>
            <text x="104" y="55" fill="#047857" fontSize="11.5" fontWeight="700" fontFamily="DM Sans, sans-serif">Ayurvedic Toothpaste</text>
          </g>

          {/* Tube angled gently on top */}
          <g transform="translate(114, 198) rotate(-4)">
            <rect x="0" y="10" width="160" height="30" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="10" y="10" width="12" height="30" rx="2" fill="#047857" />
            <rect x="34" y="15" width="90" height="20" rx="4" fill="#ECFDF5" />
            <text x="79" y="29" textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="800" letterSpacing="1" fontFamily="Plus Jakarta Sans, sans-serif">HERBAL CARE</text>
            <rect x="158" y="16" width="16" height="18" rx="3" fill="#065F46" />
          </g>
        </svg>
      );
  }
};
