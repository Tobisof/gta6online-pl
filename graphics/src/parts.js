// Autorskie elementy SVG (symbole): słońce, palma, auto w drifcie, dym, maska.
document.body.insertAdjacentHTML('afterbegin', `
<svg width="0" height="0" style="position:absolute"><defs>
  <linearGradient id="sunG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff0a0"/><stop offset=".45" stop-color="#ffb03d"/><stop offset="1" stop-color="#ff2d8a"/>
  </linearGradient>
  <mask id="sunCuts" maskContentUnits="objectBoundingBox">
    <rect x="0" y="0" width="1" height="1" fill="#fff"/>
    <rect x="0" y=".56" width="1" height=".025" fill="#000"/><rect x="0" y=".64" width="1" height=".035" fill="#000"/>
    <rect x="0" y=".73" width="1" height=".045" fill="#000"/><rect x="0" y=".83" width="1" height=".055" fill="#000"/>
    <rect x="0" y=".94" width="1" height=".07" fill="#000"/>
  </mask>
  <symbol id="sun" viewBox="0 0 200 200"><circle cx="100" cy="100" r="100" fill="url(#sunG)" mask="url(#sunCuts)"/></symbol>

  <symbol id="palm" viewBox="-120 0 260 420">
    <path d="M-6,420 C2,320 -8,220 10,110 C14,90 20,72 26,62 L34,66 C26,90 22,110 20,130 C12,230 22,330 14,420 Z" fill="#12031f"/>
    <g fill="#12031f" transform="translate(30,62)">
      <path d="M0,0 C-40,-34 -96,-30 -128,8 C-90,-10 -52,-6 0,8 Z"/>
      <path d="M0,0 C-30,-6 -78,20 -96,68 C-66,30 -36,16 2,8 Z"/>
      <path d="M0,0 C-6,-40 -40,-70 -84,-74 C-46,-52 -20,-30 -4,4 Z"/>
      <path d="M0,0 C20,-46 62,-62 104,-52 C62,-40 32,-22 4,6 Z"/>
      <path d="M0,0 C40,-20 96,-6 124,36 C86,10 46,4 2,8 Z"/>
      <path d="M0,0 C30,6 70,40 80,92 C58,52 30,26 -2,10 Z"/>
    </g>
  </symbol>

  <linearGradient id="carRim" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#1fe0d0"/><stop offset="1" stop-color="#ff2d8a"/>
  </linearGradient>
  <symbol id="car" viewBox="0 0 620 210">
    <ellipse cx="310" cy="196" rx="300" ry="12" fill="#000" opacity=".45"/>
    <path d="M18,160 C16,138 30,124 58,120 L150,110 C190,74 236,56 300,52 L370,52 C412,54 440,72 474,100 L548,110
             C584,116 604,130 606,154 L604,170 L548,172 A44,44 0 0 0 460,172 L196,172 A44,44 0 0 0 108,172 L22,170 Z"
          fill="#1a0533" stroke="url(#carRim)" stroke-width="4"/>
    <path d="M178,108 C210,82 246,68 296,66 L300,108 Z M316,66 L366,66 C398,68 420,82 446,104 L316,108 Z" fill="#ff7a2f" opacity=".9"/>
    <path d="M40,140 L560,132" stroke="#ff2d8a" stroke-width="3" opacity=".8"/>
    <rect x="566" y="128" width="34" height="10" rx="3" fill="#fff6c0"/>
    <rect x="18" y="130" width="22" height="9" rx="3" fill="#ff2d4a"/>
    <path d="M24,118 L70,114 L68,104 L26,106 Z" fill="#1a0533" stroke="url(#carRim)" stroke-width="3"/>
    <g><circle cx="152" cy="172" r="36" fill="#0a0212"/><circle cx="152" cy="172" r="22" fill="none" stroke="#1fe0d0" stroke-width="4"/>
       <circle cx="152" cy="172" r="6" fill="#1fe0d0"/></g>
    <g><circle cx="504" cy="172" r="36" fill="#0a0212"/><circle cx="504" cy="172" r="22" fill="none" stroke="#1fe0d0" stroke-width="4"/>
       <circle cx="504" cy="172" r="6" fill="#1fe0d0"/></g>
  </symbol>

  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <symbol id="smoke" viewBox="0 0 500 260" overflow="visible">
    <g filter="url(#soft)">
      <circle cx="420" cy="190" r="60" fill="#fff" opacity=".75"/><circle cx="340" cy="160" r="80" fill="#ffd7ec" opacity=".6"/>
      <circle cx="240" cy="140" r="100" fill="#ff9ccc" opacity=".45"/><circle cx="130" cy="120" r="110" fill="#c86bd8" opacity=".32"/>
      <circle cx="40" cy="100" r="100" fill="#8a4bd0" opacity=".2"/>
    </g>
  </symbol>

  <linearGradient id="maskL" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffc94a"/><stop offset=".5" stop-color="#ff7a2f"/><stop offset="1" stop-color="#ff2d8a"/>
  </linearGradient>
  <clipPath id="maskShape"><path d="M120,8 C192,8 230,66 224,146 C218,220 172,288 120,292 C68,288 22,220 16,146 C10,66 48,8 120,8 Z"/></clipPath>
  <symbol id="mask" viewBox="-6 -6 252 310">
    <g clip-path="url(#maskShape)">
      <rect x="0" y="0" width="240" height="300" fill="#1a0533"/>
      <path d="M0,0 L150,0 L80,300 L0,300 Z" fill="url(#maskL)"/>
      <path d="M150,0 L162,0 L92,300 L80,300 Z" fill="#12031f"/>
    </g>
    <path d="M120,8 C192,8 230,66 224,146 C218,220 172,288 120,292 C68,288 22,220 16,146 C10,66 48,8 120,8 Z"
          fill="none" stroke="#1fe0d0" stroke-width="8"/>
    <path d="M38,118 L106,134 L100,156 L46,146 Z" fill="#0a0212" stroke="#12031f" stroke-width="4"/>
    <path d="M202,118 L134,134 L140,156 L194,146 Z" fill="#0a0212" stroke="#ff2d8a" stroke-width="4"/>
    <path d="M120,150 L110,196 L130,196 Z" fill="#12031f" opacity=".55"/>
    <g fill="#0a0212">
      <circle cx="96" cy="232" r="6"/><circle cx="120" cy="236" r="6"/><circle cx="144" cy="232" r="6"/>
      <circle cx="108" cy="254" r="6"/><circle cx="132" cy="254" r="6"/>
    </g>
  </symbol>
</defs></svg>`);
