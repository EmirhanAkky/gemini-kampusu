/**
 * Defter-Bot (DB-01) — Reusable Editorial SVG Mascot Component
 * Warm notebook-paper + terracotta-amber + charcoal-ink style for Cinecode videos.
 *
 * Views: 'front', 'three-quarter', 'side', 'back'
 * Moods: 'calm', 'excited', 'shocked', 'shush', 'focused', 'empathetic'
 */

(function (global) {
  let _uid = 0;

  function uid(prefix) {
    _uid += 1;
    return `${prefix}_${_uid}`;
  }

  function renderVisorEyes(mood, cx, cy, idPrefix) {
    const glowFilter = `url(#${idPrefix}_glow)`;
    const eyeFill = '#FFD166';
    const eyeHi = '#FFF7D6';

    switch (mood) {
      case 'excited':
        return `
          <g filter="${glowFilter}">
            <ellipse cx="${cx - 21}" cy="${cy}" rx="12" ry="15" fill="${eyeFill}"/>
            <ellipse cx="${cx + 21}" cy="${cy}" rx="12" ry="15" fill="${eyeFill}"/>
            <circle cx="${cx - 17}" cy="${cy - 5}" r="4.2" fill="${eyeHi}"/>
            <circle cx="${cx + 25}" cy="${cy - 5}" r="4.2" fill="${eyeHi}"/>
            <circle cx="${cx - 24}" cy="${cy + 5}" r="2.1" fill="${eyeHi}" opacity="0.85"/>
            <circle cx="${cx + 18}" cy="${cy + 5}" r="2.1" fill="${eyeHi}" opacity="0.85"/>
            <path d="M ${cx - 8} ${cy + 19} Q ${cx} ${cy + 26} ${cx + 8} ${cy + 19}" fill="none" stroke="${eyeFill}" stroke-width="3.2" stroke-linecap="round"/>
          </g>`;

      case 'shocked':
        return `
          <g filter="${glowFilter}">
            <circle cx="${cx - 22}" cy="${cy - 1}" r="14" fill="none" stroke="${eyeFill}" stroke-width="4.2"/>
            <circle cx="${cx - 22}" cy="${cy - 1}" r="4.5" fill="${eyeFill}"/>
            <circle cx="${cx + 22}" cy="${cy - 1}" r="10.5" fill="none" stroke="${eyeFill}" stroke-width="4.2"/>
            <circle cx="${cx + 22}" cy="${cy - 1}" r="3.5" fill="${eyeFill}"/>
            <ellipse cx="${cx}" cy="${cy + 19}" rx="4.5" ry="5.5" fill="${eyeFill}"/>
          </g>`;

      case 'shush':
        return `
          <g filter="${glowFilter}">
            <path d="M ${cx - 33} ${cy - 2} Q ${cx - 21} ${cy - 11} ${cx - 9} ${cy - 2}" fill="none" stroke="${eyeFill}" stroke-width="4.5" stroke-linecap="round"/>
            <ellipse cx="${cx + 21}" cy="${cy}" rx="10" ry="10.5" fill="${eyeFill}"/>
            <ellipse cx="${cx + 24}" cy="${cy - 2}" rx="3.5" ry="4" fill="#161A22"/>
            <circle cx="${cx + 25.5}" cy="${cy - 4}" r="1.7" fill="${eyeHi}"/>
            <path d="M ${cx + 8} ${cy - 15} L ${cx + 31} ${cy - 11}" stroke="${eyeFill}" stroke-width="3.2" stroke-linecap="round"/>
          </g>`;

      case 'focused':
        return `
          <g filter="${glowFilter}">
            <path d="M ${cx - 35} ${cy - 9} L ${cx - 8} ${cy - 2} L ${cx - 8} ${cy + 7} Q ${cx - 21} ${cy + 13} ${cx - 34} ${cy + 5} Z" fill="${eyeFill}"/>
            <path d="M ${cx + 35} ${cy - 9} L ${cx + 8} ${cy - 2} L ${cx + 8} ${cy + 7} Q ${cx + 21} ${cy + 13} ${cx + 34} ${cy + 5} Z" fill="${eyeFill}"/>
            <circle cx="${cx - 17}" cy="${cy + 2}" r="2.6" fill="${eyeHi}"/>
            <circle cx="${cx + 17}" cy="${cy + 2}" r="2.6" fill="${eyeHi}"/>
            <line x1="${cx - 9}" y1="${cy + 20}" x2="${cx + 9}" y2="${cy + 20}" stroke="${eyeFill}" stroke-width="3.2" stroke-linecap="round"/>
          </g>`;

      case 'empathetic':
        return `
          <g filter="${glowFilter}">
            <path d="M ${cx - 34} ${cy + 1} Q ${cx - 21} ${cy - 9} ${cx - 9} ${cy - 8} L ${cx - 9} ${cy + 6} Q ${cx - 21} ${cy + 12} ${cx - 34} ${cy + 6} Z" fill="${eyeFill}"/>
            <path d="M ${cx + 34} ${cy + 1} Q ${cx + 21} ${cy - 9} ${cx + 9} ${cy - 8} L ${cx + 9} ${cy + 6} Q ${cx + 21} ${cy + 12} ${cx + 34} ${cy + 6} Z" fill="${eyeFill}"/>
            <circle cx="${cx - 18}" cy="${cy}" r="2.8" fill="${eyeHi}"/>
            <circle cx="${cx + 18}" cy="${cy}" r="2.8" fill="${eyeHi}"/>
            <path d="M ${cx - 9} ${cy + 22} Q ${cx} ${cy + 16} ${cx + 9} ${cy + 22}" fill="none" stroke="${eyeFill}" stroke-width="3.2" stroke-linecap="round"/>
          </g>`;

      case 'calm':
      default:
        return `
          <g filter="${glowFilter}">
            <rect x="${cx - 33}" y="${cy - 6}" width="24" height="14" rx="7" fill="${eyeFill}"/>
            <rect x="${cx + 9}" y="${cy - 6}" width="24" height="14" rx="7" fill="${eyeFill}"/>
            <circle cx="${cx - 17}" cy="${cy - 2}" r="2.8" fill="${eyeHi}"/>
            <circle cx="${cx + 25}" cy="${cy - 2}" r="2.8" fill="${eyeHi}"/>
            <path d="M ${cx - 7} ${cy + 17} Q ${cx} ${cy + 22} ${cx + 7} ${cy + 17}" fill="none" stroke="${eyeFill}" stroke-width="3" stroke-linecap="round" opacity="0.9"/>
          </g>`;
    }
  }

  function sharedDefs(idPrefix) {
    return `
      <defs>
        <linearGradient id="${idPrefix}_body" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F7F1E3"/>
          <stop offset="55%" stop-color="#EAE0CA"/>
          <stop offset="100%" stop-color="#D6C7AA"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_accent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E67A45"/>
          <stop offset="55%" stop-color="#CF5F2E"/>
          <stop offset="100%" stop-color="#A6461E"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_accentLight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F0945E"/>
          <stop offset="100%" stop-color="#CF5F2E"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6A7382"/>
          <stop offset="50%" stop-color="#454C57"/>
          <stop offset="100%" stop-color="#2B3038"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_visor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#232A38"/>
          <stop offset="40%" stop-color="#141821"/>
          <stop offset="100%" stop-color="#0D1017"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_spark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF5C2"/>
          <stop offset="50%" stop-color="#FFD166"/>
          <stop offset="100%" stop-color="#E67A45"/>
        </linearGradient>
        <filter id="${idPrefix}_glow" x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="2.4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>`;
  }

  function sparkle(x, y, r, idPrefix) {
    return `
      <path d="M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z"
            fill="url(#${idPrefix}_spark)" stroke="#1E1C1A" stroke-width="2" stroke-linejoin="round"/>`;
  }

  function renderFullBody(view, mood, idPrefix) {
    const ink = '#1E1C1A';
    const bodyGrad = `url(#${idPrefix}_body)`;
    const accentGrad = `url(#${idPrefix}_accent)`;
    const metalGrad = `url(#${idPrefix}_metal)`;
    const visorGrad = `url(#${idPrefix}_visor)`;

    // Ground shadow
    const shadow = `<ellipse cx="145" cy="306" rx="${view === 'side' ? 54 : 74}" ry="13" fill="#2A241E" opacity="0.18"/>`;

    if (view === 'front') {
      return `
        ${shadow}
        <!-- Antenna + Gemini Sparkle -->
        <line x1="145" y1="54" x2="145" y2="30" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="136" y="48" width="18" height="10" rx="4" fill="${metalGrad}" stroke="${ink}" stroke-width="3"/>
        ${sparkle(145, 22, 13, idPrefix)}

        <!-- Legs / Boots -->
        <rect x="108" y="266" width="22" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
        <rect x="160" y="266" width="22" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 98 286 Q 98 276 112 276 L 132 276 Q 136 276 136 286 L 136 298 Q 136 303 130 303 L 103 303 Q 98 303 98 298 Z" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 154 286 Q 154 276 168 276 L 188 276 Q 192 276 192 286 L 192 298 Q 192 303 187 303 L 160 303 Q 154 303 154 298 Z" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>

        <!-- Arms -->
        <path d="M 76 198 Q 52 210 56 240" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
        <path d="M 76 198 Q 52 210 56 240" fill="none" stroke="#5A6270" stroke-width="5" stroke-linecap="round"/>
        <circle cx="56" cy="244" r="10.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>

        <path d="M 214 198 Q 238 210 234 240" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
        <path d="M 214 198 Q 238 210 234 240" fill="none" stroke="#5A6270" stroke-width="5" stroke-linecap="round"/>
        <circle cx="234" cy="244" r="10.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>

        <!-- Torso (Notebook Chassis) -->
        <rect x="86" y="178" width="118" height="94" rx="20" fill="${bodyGrad}" stroke="${ink}" stroke-width="4"/>
        <!-- Shoulder accents -->
        <rect x="74" y="186" width="16" height="24" rx="7" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
        <rect x="200" y="186" width="16" height="24" rx="7" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
        <!-- Chest panel (Notebook lined card + pocket) -->
        <rect x="103" y="194" width="84" height="58" rx="10" fill="#FBF7EE" stroke="${ink}" stroke-width="2.8"/>
        <line x1="112" y1="210" x2="178" y2="210" stroke="#D5C8B0" stroke-width="2"/>
        <line x1="112" y1="222" x2="178" y2="222" stroke="#D5C8B0" stroke-width="2"/>
        <line x1="112" y1="234" x2="160" y2="234" stroke="#D5C8B0" stroke-width="2"/>
        <line x1="120" y1="196" x2="120" y2="250" stroke="#E67A45" stroke-width="1.8" opacity="0.65"/>
        <!-- Tiny status LEDs -->
        <circle cx="168" cy="242" r="3.5" fill="#43B581" stroke="${ink}" stroke-width="1.5"/>
        <circle cx="179" cy="242" r="3.5" fill="#FFD166" stroke="${ink}" stroke-width="1.5"/>
        <!-- Waist trim -->
        <rect x="94" y="256" width="102" height="12" rx="5" fill="${accentGrad}" stroke="${ink}" stroke-width="2.8"/>

        <!-- Neck -->
        <rect x="122" y="164" width="46" height="18" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>

        <!-- Head (Retro Monitor + Notebook Top Cap) -->
        <rect x="68" y="56" width="154" height="114" rx="28" fill="${accentGrad}" stroke="${ink}" stroke-width="4"/>
        <rect x="74" y="62" width="142" height="100" rx="23" fill="${bodyGrad}" stroke="${ink}" stroke-width="3"/>
        <!-- Ear bolts / Spiral accents -->
        <rect x="57" y="96" width="14" height="32" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>
        <rect x="219" y="96" width="14" height="32" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>
        <!-- Visor Screen -->
        <rect x="87" y="76" width="116" height="74" rx="17" fill="${visorGrad}" stroke="${ink}" stroke-width="3.5"/>
        <!-- Screen reflection -->
        <path d="M 96 86 Q 112 80 135 82" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.16"/>
        ${renderVisorEyes(mood, 145, 110, idPrefix)}
        <!-- Rivets -->
        <circle cx="81" cy="70" r="2.2" fill="${ink}" opacity="0.5"/>
        <circle cx="209" cy="70" r="2.2" fill="${ink}" opacity="0.5"/>
      `;
    }

    if (view === 'three-quarter') {
      return `
        ${shadow}
        <!-- Antenna -->
        <line x1="152" y1="54" x2="156" y2="30" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="142" y="48" width="18" height="10" rx="4" fill="${metalGrad}" stroke="${ink}" stroke-width="3"/>
        ${sparkle(157, 22, 13, idPrefix)}

        <!-- Back arm (partially hidden) -->
        <path d="M 206 196 Q 228 210 222 238" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
        <path d="M 206 196 Q 228 210 222 238" fill="none" stroke="#4D5461" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="222" cy="242" r="9.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3"/>

        <!-- Legs -->
        <rect x="114" y="266" width="21" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
        <rect x="160" y="266" width="21" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 106 286 Q 106 276 120 276 L 141 276 Q 146 276 146 286 L 146 298 Q 146 303 140 303 L 111 303 Q 106 303 106 298 Z" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 155 286 Q 155 276 169 276 L 190 276 Q 195 276 195 286 L 195 298 Q 195 303 189 303 L 160 303 Q 155 303 155 298 Z" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>

        <!-- Torso (3/4 depth) -->
        <rect x="86" y="178" width="114" height="94" rx="20" fill="#C9B99B" stroke="${ink}" stroke-width="4"/>
        <rect x="104" y="178" width="96" height="94" rx="18" fill="${bodyGrad}" stroke="${ink}" stroke-width="3.5"/>
        <!-- Spiral binding on left edge -->
        <g stroke="${ink}" stroke-width="3" fill="none">
          <path d="M 90 194 C 80 194 80 204 94 204"/>
          <path d="M 90 212 C 80 212 80 222 94 222"/>
          <path d="M 90 230 C 80 230 80 240 94 240"/>
          <path d="M 90 248 C 80 248 80 258 94 258"/>
        </g>
        <!-- Chest lined panel shifted right -->
        <rect x="118" y="194" width="70" height="56" rx="9" fill="#FBF7EE" stroke="${ink}" stroke-width="2.6"/>
        <line x1="126" y1="210" x2="180" y2="210" stroke="#D5C8B0" stroke-width="2"/>
        <line x1="126" y1="222" x2="180" y2="222" stroke="#D5C8B0" stroke-width="2"/>
        <line x1="126" y1="234" x2="168" y2="234" stroke="#D5C8B0" stroke-width="2"/>
        <line x1="133" y1="196" x2="133" y2="248" stroke="#E67A45" stroke-width="1.8" opacity="0.65"/>
        <rect x="110" y="256" width="84" height="11" rx="5" fill="${accentGrad}" stroke="${ink}" stroke-width="2.6"/>

        <!-- Front arm -->
        <rect x="88" y="188" width="18" height="26" rx="8" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
        <path d="M 94 212 Q 74 230 84 252" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
        <path d="M 94 212 Q 74 230 84 252" fill="none" stroke="#5A6270" stroke-width="5" stroke-linecap="round"/>
        <circle cx="85" cy="255" r="10.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>

        <!-- Neck -->
        <rect x="126" y="164" width="44" height="18" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>

        <!-- Head (3/4 turned slightly right) -->
        <rect x="68" y="56" width="152" height="114" rx="28" fill="${accentGrad}" stroke="${ink}" stroke-width="4"/>
        <rect x="84" y="60" width="134" height="104" rx="24" fill="${bodyGrad}" stroke="${ink}" stroke-width="3.2"/>
        <!-- Side ear dial on left -->
        <ellipse cx="75" cy="112" rx="11" ry="18" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>
        <circle cx="75" cy="112" r="4.5" fill="${accentGrad}" stroke="${ink}" stroke-width="2"/>
        <!-- Visor shifted right -->
        <rect x="102" y="76" width="106" height="74" rx="17" fill="${visorGrad}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 111 86 Q 128 80 150 82" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.16"/>
        ${renderVisorEyes(mood, 158, 110, idPrefix)}
      `;
    }

    if (view === 'side') {
      return `
        ${shadow}
        <!-- Antenna -->
        <line x1="145" y1="54" x2="145" y2="30" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="136" y="48" width="18" height="10" rx="4" fill="${metalGrad}" stroke="${ink}" stroke-width="3"/>
        ${sparkle(145, 22, 13, idPrefix)}

        <!-- Leg -->
        <rect x="134" y="266" width="22" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 122 286 Q 122 276 138 276 L 164 276 Q 174 276 174 288 L 174 298 Q 174 303 168 303 L 127 303 Q 122 303 122 298 Z" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>

        <!-- Torso (Side profile with backpack notebook spine) -->
        <rect x="104" y="178" width="84" height="94" rx="20" fill="${bodyGrad}" stroke="${ink}" stroke-width="4"/>
        <!-- Back spine pack -->
        <rect x="92" y="188" width="18" height="72" rx="7" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
        <!-- Spiral rings along back -->
        <g stroke="${ink}" stroke-width="3" fill="none">
          <path d="M 96 198 C 84 198 84 208 98 208"/>
          <path d="M 96 218 C 84 218 84 228 98 228"/>
          <path d="M 96 238 C 84 238 84 248 98 248"/>
        </g>
        <rect x="108" y="256" width="76" height="11" rx="5" fill="${accentGrad}" stroke="${ink}" stroke-width="2.6"/>

        <!-- Side Arm -->
        <circle cx="148" cy="202" r="14" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
        <path d="M 148 212 Q 152 232 158 248" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
        <path d="M 148 212 Q 152 232 158 248" fill="none" stroke="#5A6270" stroke-width="5" stroke-linecap="round"/>
        <circle cx="159" cy="252" r="10.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>

        <!-- Neck -->
        <rect x="128" y="164" width="34" height="18" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>

        <!-- Head (Side profile) -->
        <rect x="90" y="56" width="114" height="114" rx="28" fill="${accentGrad}" stroke="${ink}" stroke-width="4"/>
        <rect x="96" y="62" width="102" height="100" rx="23" fill="${bodyGrad}" stroke="${ink}" stroke-width="3"/>
        <!-- Curved visor edge on right -->
        <path d="M 184 76 L 196 76 Q 204 76 204 88 L 204 138 Q 204 150 196 150 L 184 150 Q 178 150 178 140 L 178 86 Q 178 76 184 76 Z" fill="${visorGrad}" stroke="${ink}" stroke-width="3.5"/>
        <!-- Glowing eye sliver -->
        <rect x="187" y="102" width="10" height="14" rx="5" fill="#FFD166" filter="url(#${idPrefix}_glow)"/>
        <!-- Side ear dial -->
        <circle cx="136" cy="112" r="17" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>
        <circle cx="136" cy="112" r="7" fill="${accentGrad}" stroke="${ink}" stroke-width="2.4"/>
        <!-- Vent lines -->
        <line x1="106" y1="84" x2="122" y2="84" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
        <line x1="106" y1="92" x2="122" y2="92" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
      `;
    }

    // Back view
    return `
      ${shadow}
      <!-- Antenna -->
      <line x1="145" y1="54" x2="145" y2="30" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="136" y="48" width="18" height="10" rx="4" fill="${metalGrad}" stroke="${ink}" stroke-width="3"/>
      ${sparkle(145, 22, 13, idPrefix)}

      <!-- Legs -->
      <rect x="108" y="266" width="22" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
      <rect x="160" y="266" width="22" height="22" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
      <rect x="100" y="278" width="36" height="25" rx="8" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>
      <rect x="154" y="278" width="36" height="25" rx="8" fill="${accentGrad}" stroke="${ink}" stroke-width="3.5"/>

      <!-- Arms -->
      <path d="M 76 198 Q 52 210 56 240" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 76 198 Q 52 210 56 240" fill="none" stroke="#5A6270" stroke-width="5" stroke-linecap="round"/>
      <circle cx="56" cy="244" r="10.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>

      <path d="M 214 198 Q 238 210 234 240" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M 214 198 Q 238 210 234 240" fill="none" stroke="#5A6270" stroke-width="5" stroke-linecap="round"/>
      <circle cx="234" cy="244" r="10.5" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>

      <!-- Torso Back -->
      <rect x="86" y="178" width="118" height="94" rx="20" fill="${bodyGrad}" stroke="${ink}" stroke-width="4"/>
      <rect x="74" y="186" width="16" height="24" rx="7" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
      <rect x="200" y="186" width="16" height="24" rx="7" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
      <!-- Notebook Spine Backpack -->
      <rect x="104" y="188" width="82" height="68" rx="11" fill="${accentGrad}" stroke="${ink}" stroke-width="3"/>
      <!-- Spiral rings down center -->
      <g stroke="${ink}" stroke-width="2.6" fill="#EAE0CA">
        <rect x="112" y="198" width="66" height="28" rx="6" fill="#F7F1E3" stroke="${ink}" stroke-width="2.4"/>
      </g>
      <text x="145" y="217" text-anchor="middle" font-family="'Space Mono', 'Consolas', monospace" font-weight="700" font-size="14" fill="${ink}">DB-01</text>
      <!-- USB-C / Charge Port -->
      <rect x="131" y="236" width="28" height="10" rx="5" fill="#1E1C1A"/>
      <rect x="136" y="239.5" width="18" height="3" rx="1.5" fill="#FFD166"/>

      <!-- Neck -->
      <rect x="122" y="164" width="46" height="18" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>

      <!-- Head Back -->
      <rect x="68" y="56" width="154" height="114" rx="28" fill="${accentGrad}" stroke="${ink}" stroke-width="4"/>
      <rect x="74" y="62" width="142" height="100" rx="23" fill="${bodyGrad}" stroke="${ink}" stroke-width="3"/>
      <rect x="57" y="96" width="14" height="32" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>
      <rect x="219" y="96" width="14" height="32" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.2"/>
      <!-- Back ventilation grille + spiral clasp -->
      <rect x="96" y="82" width="98" height="62" rx="12" fill="#DDD0B8" stroke="${ink}" stroke-width="2.8"/>
      <line x1="112" y1="98" x2="178" y2="98" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <line x1="112" y1="110" x2="178" y2="110" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <line x1="112" y1="122" x2="178" y2="122" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <circle cx="145" cy="134" r="4" fill="#E67A45" stroke="${ink}" stroke-width="1.8"/>
    `;
  }

  function renderCloseup(mood, idPrefix) {
    const ink = '#1E1C1A';
    const bodyGrad = `url(#${idPrefix}_body)`;
    const accentGrad = `url(#${idPrefix}_accent)`;
    const metalGrad = `url(#${idPrefix}_metal)`;
    const visorGrad = `url(#${idPrefix}_visor)`;

    let extras = '';
    if (mood === 'shush') {
      // Cute hand raising a finger to visor for shush!
      extras = `
        <g transform="translate(110, 152)">
          <rect x="27" y="-22" width="14" height="34" rx="7" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
          <circle cx="34" cy="14" r="14" fill="${accentGrad}" stroke="${ink}" stroke-width="3.2"/>
          <line x1="25" y1="13" x2="43" y2="13" stroke="${ink}" stroke-width="2.2" opacity="0.35"/>
        </g>`;
    } else if (mood === 'shocked') {
      // Sweat drop on side
      extras = `
        <path d="M 220 72 Q 230 90 220 96 Q 210 90 220 72 Z" fill="#6EC6FF" stroke="${ink}" stroke-width="2.5"/>`;
    } else if (mood === 'excited') {
      // Little joy sparks around head
      extras = `
        ${sparkle(48, 66, 9, idPrefix)}
        ${sparkle(242, 74, 8, idPrefix)}`;
    }

    return `
      <!-- Bust shoulders -->
      <path d="M 78 228 Q 84 188 122 184 L 168 184 Q 206 188 212 228 Z" fill="${bodyGrad}" stroke="${ink}" stroke-width="4"/>
      <rect x="116" y="198" width="58" height="28" rx="6" fill="#FBF7EE" stroke="${ink}" stroke-width="2.5"/>
      <line x1="124" y1="210" x2="166" y2="210" stroke="#D5C8B0" stroke-width="2"/>
      <line x1="124" y1="220" x2="156" y2="220" stroke="#D5C8B0" stroke-width="2"/>
      <!-- Neck -->
      <rect x="120" y="168" width="50" height="20" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>

      <!-- Antenna -->
      <line x1="145" y1="54" x2="145" y2="28" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="135" y="48" width="20" height="10" rx="4" fill="${metalGrad}" stroke="${ink}" stroke-width="3"/>
      ${sparkle(145, 20, 14, idPrefix)}

      <!-- Head Closeup (slightly larger scale) -->
      <rect x="58" y="54" width="174" height="122" rx="31" fill="${accentGrad}" stroke="${ink}" stroke-width="4.2"/>
      <rect x="65" y="61" width="160" height="106" rx="25" fill="${bodyGrad}" stroke="${ink}" stroke-width="3.2"/>
      <!-- Ear bolts -->
      <rect x="46" y="96" width="15" height="36" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
      <rect x="229" y="96" width="15" height="36" rx="6" fill="${metalGrad}" stroke="${ink}" stroke-width="3.5"/>
      <!-- Visor -->
      <rect x="80" y="76" width="130" height="78" rx="18" fill="${visorGrad}" stroke="${ink}" stroke-width="3.8"/>
      <path d="M 92 87 Q 116 80 144 83" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.16"/>
      ${renderVisorEyes(mood, 145, 112, idPrefix)}
      <!-- Corner screws -->
      <circle cx="73" cy="70" r="2.4" fill="${ink}" opacity="0.5"/>
      <circle cx="217" cy="70" r="2.4" fill="${ink}" opacity="0.5"/>
      ${extras}
    `;
  }

  function renderDefterBot(opts = {}) {
    const mode = opts.mode || 'full'; // 'full' | 'closeup'
    const view = opts.view || 'front';
    const mood = opts.mood || 'calm';
    const width = opts.width || 240;
    const idPrefix = uid('db');

    if (mode === 'closeup') {
      const h = Math.round(width * (236 / 290));
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 236" width="${width}" height="${h}" role="img" aria-label="Defter-Bot ${mood}">
        ${sharedDefs(idPrefix)}
        ${renderCloseup(mood, idPrefix)}
      </svg>`;
    }

    const h = Math.round(width * (326 / 290));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 326" width="${width}" height="${h}" role="img" aria-label="Defter-Bot ${view}">
      ${sharedDefs(idPrefix)}
      ${renderFullBody(view, mood, idPrefix)}
    </svg>`;
  }

  global.DefterBot = { render: renderDefterBot };
})(typeof window !== 'undefined' ? window : globalThis);
