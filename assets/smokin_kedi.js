/**
 * Smokin Kedi (KK-02B) — Cuter, Plush Tuxedo Cat Variant
 * Classic black-and-cream tuxedo mask (inverted V nose blaze + white bib + mittens + terracotta bow-tie).
 * Designed to pair with Defter-Bot (DB-01) in Cinecode videos.
 *
 * Views: 'front', 'three-quarter', 'side', 'back'
 * Moods: 'curious', 'panic', 'sleepy', 'amazed', 'confused', 'happy'
 */

(function (global) {
  let _uid = 0;
  function uid(prefix) {
    _uid += 1;
    return `${prefix}_${_uid}`;
  }

  function sharedDefs(idPrefix) {
    return `
      <defs>
        <linearGradient id="${idPrefix}_fur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#35353E"/>
          <stop offset="50%" stop-color="#24242B"/>
          <stop offset="100%" stop-color="#17171D"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_furSoft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#454552"/>
          <stop offset="100%" stop-color="#25252D"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_white" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF9"/>
          <stop offset="70%" stop-color="#F6F0E4"/>
          <stop offset="100%" stop-color="#E7DEC9"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_bow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EB804B"/>
          <stop offset="55%" stop-color="#CF5F2E"/>
          <stop offset="100%" stop-color="#A6461E"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_spark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF7CC"/>
          <stop offset="55%" stop-color="#FFD166"/>
          <stop offset="100%" stop-color="#E67A45"/>
        </linearGradient>
        <linearGradient id="${idPrefix}_ear" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FAD0C9"/>
          <stop offset="100%" stop-color="#EFA39A"/>
        </linearGradient>
      </defs>`;
  }

  function sparkle(x, y, r, idPrefix, sw = 1.6) {
    return `
      <path d="M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z"
            fill="url(#${idPrefix}_spark)" stroke="#1E1C1A" stroke-width="${sw}" stroke-linejoin="round"/>`;
  }

  function bowtie(cx, cy, idPrefix, scale = 1) {
    const ink = '#1E1C1A';
    const bow = `url(#${idPrefix}_bow)`;
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <!-- Left ribbon -->
        <path d="M -4 -3 L -22 -13 Q -27 -13 -27 0 Q -27 13 -22 13 L -4 3 Z" fill="${bow}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Right ribbon -->
        <path d="M 4 -3 L 22 -13 Q 27 -13 27 0 Q 27 13 22 13 L 4 3 Z" fill="${bow}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Fold lines -->
        <line x1="-10" y1="-2" x2="-18" y2="-5" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/>
        <line x1="10" y1="-2" x2="18" y2="-5" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/>
        <!-- Center knot -->
        <rect x="-7" y="-7" width="14" height="14" rx="5" fill="${bow}" stroke="${ink}" stroke-width="2.8"/>
        ${sparkle(0, 0, 5.2, idPrefix, 1.1)}
      </g>`;
  }

  function renderCuteFace(mood, cx, cy, idPrefix, shiftX = 0) {
    const ink = '#1E1C1A';
    const x = cx + shiftX;

    // Cute soft pink triangle nose
    const nose = `<path d="M ${x - 5.5} ${cy + 10} Q ${x} ${cy + 7} ${x + 5.5} ${cy + 10} Q ${x} ${cy + 16} ${x - 5.5} ${cy + 10} Z" fill="#F2959B" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`;

    // Rosy kawaii blushes
    const blush = `
      <ellipse cx="${x - 39}" cy="${cy + 13}" rx="10.5" ry="6" fill="#F2959B" opacity="0.48"/>
      <ellipse cx="${x + 39}" cy="${cy + 13}" rx="10.5" ry="6" fill="#F2959B" opacity="0.48"/>`;

    // Soft short whiskers
    const whiskers = `
      <g stroke="${ink}" stroke-width="2.2" stroke-linecap="round" opacity="0.72">
        <line x1="${x - 52}" y1="${cy + 7}" x2="${x - 68}" y2="${cy + 4}"/>
        <line x1="${x - 52}" y1="${cy + 15}" x2="${x - 68}" y2="${cy + 18}"/>
        <line x1="${x + 52}" y1="${cy + 7}" x2="${x + 68}" y2="${cy + 4}"/>
        <line x1="${x + 52}" y1="${cy + 15}" x2="${x + 68}" y2="${cy + 18}"/>
      </g>`;

    let eyes = '';
    let mouth = '';

    switch (mood) {
      case 'panic':
        eyes = `
          <circle cx="${x - 26}" cy="${cy - 3}" r="15.5" fill="#FFFDF9" stroke="${ink}" stroke-width="3"/>
          <circle cx="${x + 26}" cy="${cy - 3}" r="15.5" fill="#FFFDF9" stroke="${ink}" stroke-width="3"/>
          <circle cx="${x - 26}" cy="${cy - 3}" r="4.5" fill="${ink}"/>
          <circle cx="${x + 26}" cy="${cy - 3}" r="4.5" fill="${ink}"/>
          <circle cx="${x - 22}" cy="${cy - 7}" r="2.2" fill="#FFF"/>
          <circle cx="${x + 30}" cy="${cy - 7}" r="2.2" fill="#FFF"/>
          <path d="M ${x - 38} ${cy - 22} Q ${x - 26} ${cy - 28} ${x - 14} ${cy - 20}" fill="none" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round"/>
          <path d="M ${x + 14} ${cy - 20} Q ${x + 26} ${cy - 28} ${x + 38} ${cy - 22}" fill="none" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round"/>`;
        mouth = `
          <ellipse cx="${x}" cy="${cy + 24}" rx="8.5" ry="7.5" fill="#3B2428" stroke="${ink}" stroke-width="2.4"/>
          <path d="M ${x - 5} ${cy + 27} Q ${x} ${cy + 23} ${x + 5} ${cy + 27}" fill="#F2959B"/>`;
        break;

      case 'sleepy':
        eyes = `
          <path d="M ${x - 38} ${cy - 2} Q ${x - 26} ${cy + 6} ${x - 14} ${cy - 2}" fill="none" stroke="#FFFDF9" stroke-width="4" stroke-linecap="round"/>
          <path d="M ${x + 14} ${cy - 2} Q ${x + 26} ${cy + 6} ${x + 38} ${cy - 2}" fill="none" stroke="#FFFDF9" stroke-width="4" stroke-linecap="round"/>
          <path d="M ${x - 36} ${cy - 2} Q ${x - 26} ${cy + 4} ${x - 16} ${cy - 2}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
          <path d="M ${x + 16} ${cy - 2} Q ${x + 26} ${cy + 4} ${x + 36} ${cy - 2}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
        mouth = `
          <path d="M ${x - 8} ${cy + 20} Q ${x - 4} ${cy + 25} ${x} ${cy + 19} Q ${x + 4} ${cy + 25} ${x + 8} ${cy + 20}" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
        break;

      case 'amazed':
        eyes = `
          <circle cx="${x - 26}" cy="${cy - 3}" r="16" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
          <circle cx="${x + 26}" cy="${cy - 3}" r="16" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
          <circle cx="${x - 26}" cy="${cy - 3}" r="13.5" fill="none" stroke="#FFD166" stroke-width="2" opacity="0.5"/>
          <circle cx="${x + 26}" cy="${cy - 3}" r="13.5" fill="none" stroke="#FFD166" stroke-width="2" opacity="0.5"/>
          ${sparkle(x - 26, cy - 4, 10, idPrefix, 1.1)}
          ${sparkle(x + 26, cy - 4, 10, idPrefix, 1.1)}
          <circle cx="${x - 18}" cy="${cy + 5}" r="2.5" fill="#FFF"/>
          <circle cx="${x + 34}" cy="${cy + 5}" r="2.5" fill="#FFF"/>`;
        mouth = `
          <path d="M ${x - 11} ${cy + 19} Q ${x - 5.5} ${cy + 27} ${x} ${cy + 19} Q ${x + 5.5} ${cy + 27} ${x + 11} ${cy + 19}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;
        break;

      case 'confused':
        eyes = `
          <circle cx="${x - 26}" cy="${cy - 3}" r="15" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
          <circle cx="${x - 22}" cy="${cy - 8}" r="5.5" fill="#FFF"/>
          <circle cx="${x - 30}" cy="${cy + 3}" r="2.4" fill="#FFF"/>
          <path d="M ${x - 35} ${cy + 5} Q ${x - 26} ${cy + 11} ${x - 17} ${cy + 5}" fill="none" stroke="#FFD166" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>

          <circle cx="${x + 26}" cy="${cy - 2}" r="11" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
          <circle cx="${x + 29}" cy="${cy - 5}" r="3.8" fill="#FFF"/>
          <circle cx="${x + 23}" cy="${cy + 2}" r="1.8" fill="#FFF"/>

          <path d="M ${x - 38} ${cy - 22} Q ${x - 26} ${cy - 28} ${x - 14} ${cy - 21}" fill="none" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round"/>
          <path d="M ${x + 15} ${cy - 16} L ${x + 36} ${cy - 18}" fill="none" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round"/>`;
        mouth = `
          <path d="M ${x - 10} ${cy + 22} Q ${x - 4} ${cy + 18} ${x} ${cy + 22} Q ${x + 4} ${cy + 26} ${x + 10} ${cy + 21}" fill="none" stroke="${ink}" stroke-width="2.7" stroke-linecap="round"/>`;
        break;

      case 'happy':
        eyes = `
          <path d="M ${x - 38} ${cy} Q ${x - 26} ${cy - 14} ${x - 14} ${cy}" fill="none" stroke="#FFFDF9" stroke-width="4.6" stroke-linecap="round"/>
          <path d="M ${x + 14} ${cy} Q ${x + 26} ${cy - 14} ${x + 38} ${cy}" fill="none" stroke="#FFFDF9" stroke-width="4.6" stroke-linecap="round"/>
          <path d="M ${x - 38} ${cy} Q ${x - 26} ${cy - 14} ${x - 14} ${cy}" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M ${x + 14} ${cy} Q ${x + 26} ${cy - 14} ${x + 38} ${cy}" fill="none" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/>`;
        mouth = `
          <path d="M ${x - 12} ${cy + 18} Q ${x - 6} ${cy + 28} ${x} ${cy + 19} Q ${x + 6} ${cy + 28} ${x + 12} ${cy + 18}" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
        break;

      case 'curious':
      default:
        // Big glossy kawaii tuxedo-cat eyes with warm honey rim + dual shine!
        eyes = `
          <circle cx="${x - 26}" cy="${cy - 3}" r="15.5" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
          <path d="M ${x - 36} ${cy + 4} Q ${x - 26} ${cy + 12} ${x - 16} ${cy + 4}" fill="none" stroke="#FFD166" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
          <circle cx="${x - 20}" cy="${cy - 8}" r="5.6" fill="#FFF"/>
          <circle cx="${x - 31}" cy="${cy + 3}" r="2.5" fill="#FFF"/>

          <circle cx="${x + 26}" cy="${cy - 3}" r="15.5" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
          <path d="M ${x + 16} ${cy + 4} Q ${x + 26} ${cy + 12} ${x + 36} ${cy + 4}" fill="none" stroke="#FFD166" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
          <circle cx="${x + 32}" cy="${cy - 8}" r="5.6" fill="#FFF"/>
          <circle cx="${x + 21}" cy="${cy + 3}" r="2.5" fill="#FFF"/>`;
        mouth = `
          <path d="M ${x - 11} ${cy + 19} Q ${x - 5.5} ${cy + 27} ${x} ${cy + 19} Q ${x + 5.5} ${cy + 27} ${x + 11} ${cy + 19}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;
        break;
    }

    return `${blush}${eyes}${nose}${mouth}${whiskers}`;
  }

  function renderTuxedoHeadFront(cx, cy, idPrefix, scale = 1) {
    const ink = '#1E1C1A';
    const fur = `url(#${idPrefix}_fur)`;
    const white = `url(#${idPrefix}_white)`;
    const earIn = `url(#${idPrefix}_ear)`;

    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale}) translate(${-cx}, ${-cy})">
        <!-- Soft rounded cute ears -->
        <path d="M 74 96 Q 64 58 72 42 Q 76 34 86 42 L 122 66 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 83 87 Q 78 62 82 53 L 110 71 Z" fill="${earIn}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>

        <path d="M 216 96 Q 226 58 218 42 Q 214 34 204 42 L 168 66 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 207 87 Q 212 62 208 53 L 180 71 Z" fill="${earIn}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>

        <!-- Chubby plush head with tiny cheek tufts -->
        <path d="M 145 60 C 194 60 223 88 223 128 C 223 136 229 142 221 146 C 216 174 186 190 145 190 C 104 190 74 174 69 146 C 61 142 67 136 67 128 C 67 88 96 60 145 60 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>

        <!-- Classic Smokin (Tuxedo) White Face Mask with cute inverted-V nose blaze! -->
        <path d="M 145 104 Q 152 124 166 132 Q 192 130 206 148 C 202 174 178 188 145 188 C 112 188 88 174 84 148 Q 98 130 124 132 Q 138 124 145 104 Z" fill="${white}"/>

        <!-- Clean outer head contour over mask -->
        <path d="M 145 60 C 194 60 223 88 223 128 C 223 136 229 142 221 146 C 216 174 186 190 145 190 C 104 190 74 174 69 146 C 61 142 67 136 67 128 C 67 88 96 60 145 60 Z" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      </g>`;
  }

  function renderFullBody(view, mood, idPrefix) {
    const ink = '#1E1C1A';
    const fur = `url(#${idPrefix}_fur)`;
    const furSoft = `url(#${idPrefix}_furSoft)`;
    const white = `url(#${idPrefix}_white)`;
    const earIn = `url(#${idPrefix}_ear)`;

    const shadow = `<ellipse cx="145" cy="306" rx="${view === 'side' ? 60 : 74}" ry="13" fill="#2A241E" opacity="0.18"/>`;

    if (view === 'front') {
      return `
        ${shadow}
        <!-- Fluffy white-tipped tail -->
        <path d="M 192 278 C 244 274 252 222 226 206 C 212 198 202 212 214 222" fill="none" stroke="${ink}" stroke-width="21" stroke-linecap="round"/>
        <path d="M 192 278 C 244 274 252 222 226 206 C 212 198 202 212 214 222" fill="none" stroke="#24242B" stroke-width="13" stroke-linecap="round"/>
        <path d="M 226 206 C 212 198 202 212 214 222" fill="none" stroke="#FFFDF9" stroke-width="12" stroke-linecap="round"/>

        <!-- Chubby Tuxedo Body -->
        <path d="M 92 282 C 86 234 102 186 145 186 C 188 186 204 234 198 282 C 196 298 178 302 145 302 C 112 302 94 298 92 282 Z" fill="${fur}" stroke="${ink}" stroke-width="4"/>
        <!-- Classic Tuxedo V-Shirt Bib -->
        <path d="M 114 192 L 176 192 Q 178 242 145 276 Q 112 242 114 192 Z" fill="${white}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Tiny tuxedo shirt buttons -->
        <circle cx="145" cy="228" r="2.6" fill="#24242B"/>
        <circle cx="145" cy="244" r="2.6" fill="#24242B"/>

        <!-- Chubby white paws (mittens) -->
        <path d="M 118 240 L 114 288" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M 172 240 L 176 288" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="122" cy="296" rx="19" ry="11.5" fill="${white}" stroke="${ink}" stroke-width="3.5"/>
        <ellipse cx="168" cy="296" rx="19" ry="11.5" fill="${white}" stroke="${ink}" stroke-width="3.5"/>
        <line x1="116" y1="296" x2="116" y2="305" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
        <line x1="126" y1="296" x2="126" y2="305" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
        <line x1="164" y1="296" x2="164" y2="305" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
        <line x1="174" y1="296" x2="174" y2="305" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>

        <!-- Head -->
        ${renderTuxedoHeadFront(145, 126, idPrefix, 1)}
        ${renderCuteFace(mood, 145, 132, idPrefix)}

        <!-- Signature Terracotta Bow-Tie -->
        ${bowtie(145, 194, idPrefix, 0.95)}
      `;
    }

    if (view === 'three-quarter') {
      return `
        ${shadow}
        <!-- Tail left -->
        <path d="M 100 278 C 58 268 54 218 80 204 C 92 198 100 210 90 220" fill="none" stroke="${ink}" stroke-width="21" stroke-linecap="round"/>
        <path d="M 100 278 C 58 268 54 218 80 204 C 92 198 100 210 90 220" fill="none" stroke="#24242B" stroke-width="13" stroke-linecap="round"/>
        <path d="M 80 204 C 92 198 100 210 90 220" fill="none" stroke="#FFFDF9" stroke-width="12" stroke-linecap="round"/>

        <!-- Body angled right -->
        <path d="M 96 282 C 90 234 108 186 148 186 C 190 186 202 232 196 282 C 194 298 178 302 146 302 C 114 302 98 298 96 282 Z" fill="${fur}" stroke="${ink}" stroke-width="4"/>
        <!-- Tuxedo V-bib shifted right -->
        <path d="M 130 192 L 184 192 Q 186 240 160 274 Q 130 242 130 192 Z" fill="${white}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="160" cy="228" r="2.5" fill="#24242B"/>
        <circle cx="160" cy="244" r="2.5" fill="#24242B"/>

        <!-- White mitten paws -->
        <ellipse cx="132" cy="296" rx="19" ry="11.5" fill="${white}" stroke="${ink}" stroke-width="3.5"/>
        <ellipse cx="174" cy="296" rx="18" ry="11" fill="${white}" stroke="${ink}" stroke-width="3.5"/>
        <path d="M 122 242 L 122 288" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>

        <!-- Back ear (right) -->
        <path d="M 200 94 Q 214 58 214 44 Q 212 37 204 42 L 172 68 Z" fill="${furSoft}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 196 86 L 206 56 L 182 72 Z" fill="${earIn}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>

        <!-- Front ear (left) -->
        <path d="M 76 98 Q 68 58 76 42 Q 80 34 90 42 L 128 68 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 86 89 Q 82 62 86 53 L 116 73 Z" fill="${earIn}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>

        <!-- Chubby 3/4 Head -->
        <path d="M 148 60 C 196 60 224 88 224 128 C 224 136 229 142 221 146 C 216 174 188 190 148 190 C 106 190 78 174 72 146 C 65 142 70 136 70 128 C 70 88 98 60 148 60 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <!-- White tuxedo mask shifted right -->
        <path d="M 160 104 Q 168 124 180 132 Q 202 130 214 148 C 210 174 188 188 158 188 C 126 188 104 174 100 148 Q 114 130 140 132 Q 152 124 160 104 Z" fill="${white}"/>
        <path d="M 148 60 C 196 60 224 88 224 128 C 224 136 229 142 221 146 C 216 174 188 190 148 190 C 106 190 78 174 72 146 C 65 142 70 136 70 128 C 70 88 98 60 148 60 Z" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>

        ${renderCuteFace(mood, 152, 132, idPrefix, 7)}
        ${bowtie(160, 194, idPrefix, 0.92)}
      `;
    }

    if (view === 'side') {
      return `
        ${shadow}
        <!-- Fluffy white-tipped tail sweeping up -->
        <path d="M 104 282 C 66 274 60 214 84 196 C 96 186 106 200 94 214" fill="none" stroke="${ink}" stroke-width="21" stroke-linecap="round"/>
        <path d="M 104 282 C 66 274 60 214 84 196 C 96 186 106 200 94 214" fill="none" stroke="#24242B" stroke-width="13" stroke-linecap="round"/>
        <path d="M 84 196 C 96 186 106 200 94 214" fill="none" stroke="#FFFDF9" stroke-width="12" stroke-linecap="round"/>

        <!-- Chubby side seated body -->
        <path d="M 102 286 C 94 244 108 188 148 188 C 178 188 190 230 186 294 L 112 296 C 104 296 103 292 102 286 Z" fill="${fur}" stroke="${ink}" stroke-width="4"/>
        <!-- White chest bib side -->
        <path d="M 166 196 Q 188 232 184 284 L 166 284 Q 168 238 156 202 Z" fill="${white}"/>
        <!-- White mitten paws -->
        <ellipse cx="176" cy="296" rx="22" ry="11.5" fill="${white}" stroke="${ink}" stroke-width="3.5"/>
        <ellipse cx="128" cy="296" rx="18" ry="10.5" fill="${white}" stroke="${ink}" stroke-width="3.5"/>

        <!-- Rounded side ear -->
        <path d="M 110 96 Q 116 54 124 40 Q 128 34 136 42 L 162 72 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 120 88 L 128 54 L 150 74 Z" fill="${earIn}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>

        <!-- Soft round side head -->
        <path d="M 94 126 C 94 88 122 62 156 62 C 186 62 206 86 208 118 L 217 128 Q 221 134 213 140 L 206 144 C 204 170 182 188 152 188 C 118 188 94 160 94 126 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
        <!-- White tuxedo snout & chin -->
        <path d="M 166 134 L 214 132 Q 218 139 207 146 C 202 170 184 185 160 186 Q 154 156 166 134 Z" fill="${white}"/>
        <path d="M 94 126 C 94 88 122 62 156 62 C 186 62 206 86 208 118 L 217 128 Q 221 134 213 140 L 206 144 C 204 170 182 188 152 188 C 118 188 94 160 94 126 Z" fill="none" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>

        <!-- Glossy side eye + pink nose + blush -->
        <ellipse cx="186" cy="118" rx="10" ry="13.5" fill="#1C191F" stroke="${ink}" stroke-width="2.6"/>
        <circle cx="190" cy="113" r="4" fill="#FFF"/>
        <circle cx="184" cy="123" r="2" fill="#FFF"/>
        <ellipse cx="172" cy="136" rx="8" ry="4.5" fill="#F2959B" opacity="0.45"/>
        <circle cx="214" cy="130" r="4.5" fill="#F2959B" stroke="${ink}" stroke-width="2"/>
        <path d="M 192 148 Q 202 152 208 145" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Side bow-tie -->
        ${bowtie(182, 194, idPrefix, 0.78)}
      `;
    }

    // Back View
    return `
      ${shadow}
      <!-- Back Body -->
      <path d="M 92 282 C 86 234 102 186 145 186 C 188 186 204 234 198 282 C 196 298 178 302 145 302 C 112 302 94 298 92 282 Z" fill="${fur}" stroke="${ink}" stroke-width="4"/>
      <!-- Soft back collar band -->
      <path d="M 104 186 Q 145 200 186 186 L 187 197 Q 145 211 103 197 Z" fill="url(#${idPrefix}_bow)" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="137" y="191" width="16" height="10" rx="4" fill="#FFD166" stroke="${ink}" stroke-width="2.2"/>

      <!-- Back Ears -->
      <path d="M 74 96 Q 64 58 72 42 Q 76 34 86 42 L 122 66 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 216 96 Q 226 58 218 42 Q 214 34 204 42 L 168 66 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>

      <!-- Back Head -->
      <path d="M 145 60 C 194 60 223 88 223 128 C 223 136 229 142 221 146 C 216 174 186 190 145 190 C 104 190 74 174 69 146 C 61 142 67 136 67 128 C 67 88 96 60 145 60 Z" fill="${fur}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Subtle soft coat highlight on top of head -->
      <path d="M 118 76 Q 145 68 172 76" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.12"/>

      <!-- Fluffy curled tail with white tip -->
      <path d="M 145 292 C 145 264 198 258 194 224 C 191 206 170 206 174 224" fill="none" stroke="${ink}" stroke-width="21" stroke-linecap="round"/>
      <path d="M 145 292 C 145 264 198 258 194 224 C 191 206 170 206 174 224" fill="none" stroke="#24242B" stroke-width="13" stroke-linecap="round"/>
      <path d="M 194 224 C 191 206 170 206 174 224" fill="none" stroke="#FFFDF9" stroke-width="12" stroke-linecap="round"/>
    `;
  }

  function renderCloseup(mood, idPrefix) {
    const ink = '#1E1C1A';
    const fur = `url(#${idPrefix}_fur)`;
    const white = `url(#${idPrefix}_white)`;

    let extras = '';
    if (mood === 'curious') {
      extras = `<text x="234" y="64" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="30" fill="#CF5F2E" stroke="${ink}" stroke-width="1.4">?</text>`;
    } else if (mood === 'panic') {
      extras = `
        <path d="M 232 66 Q 242 84 232 90 Q 222 84 232 66 Z" fill="#6EC6FF" stroke="${ink}" stroke-width="2.4"/>
        <path d="M 52 84 Q 59 96 52 101 Q 45 96 52 84 Z" fill="#6EC6FF" stroke="${ink}" stroke-width="2"/>`;
    } else if (mood === 'sleepy') {
      extras = `
        <text x="220" y="56" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="18" fill="#6B6155">z</text>
        <text x="234" y="42" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="24" fill="#6B6155">Z</text>`;
    } else if (mood === 'amazed') {
      extras = `
        ${sparkle(44, 62, 10, idPrefix)}
        ${sparkle(246, 66, 9, idPrefix)}`;
    } else if (mood === 'confused') {
      extras = `
        <text x="230" y="62" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="26" fill="#CF5F2E">?</text>
        <text x="46" y="68" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="20" fill="#6B6155">?</text>`;
    } else if (mood === 'happy') {
      extras = `
        ${sparkle(48, 66, 8, idPrefix)}
        ${sparkle(242, 60, 10, idPrefix)}`;
    }

    return `
      <!-- Tuxedo Shoulders & V-Bib -->
      <path d="M 76 234 Q 84 190 145 186 Q 206 190 214 234 Z" fill="${fur}" stroke="${ink}" stroke-width="4"/>
      <path d="M 114 192 L 176 192 Q 174 224 145 234 Q 116 224 114 192 Z" fill="${white}" stroke="${ink}" stroke-width="2.4"/>

      <!-- Head Closeup -->
      ${renderTuxedoHeadFront(145, 126, idPrefix, 1.03)}
      ${renderCuteFace(mood, 145, 132, idPrefix)}

      <!-- Bow-tie -->
      ${bowtie(145, 198, idPrefix, 1.02)}
      ${extras}
    `;
  }

  function renderSmokinKedi(opts = {}) {
    const mode = opts.mode || 'full'; // 'full' | 'closeup'
    const view = opts.view || 'front';
    const mood = opts.mood || 'curious';
    const width = opts.width || 240;
    const idPrefix = uid('sk');

    if (mode === 'closeup') {
      const h = Math.round(width * (236 / 290));
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 236" width="${width}" height="${h}" role="img" aria-label="Smokin Kedi ${mood}">
        ${sharedDefs(idPrefix)}
        ${renderCloseup(mood, idPrefix)}
      </svg>`;
    }

    const h = Math.round(width * (326 / 290));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 326" width="${width}" height="${h}" role="img" aria-label="Smokin Kedi ${view}">
      ${sharedDefs(idPrefix)}
      ${renderFullBody(view, mood, idPrefix)}
    </svg>`;
  }

  global.SmokinKedi = { render: renderSmokinKedi };
})(typeof window !== 'undefined' ? window : globalThis);
