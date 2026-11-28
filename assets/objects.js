/* 직접 그린 오브제 SVG. 공식 그림을 쓰지 않고 일반적인 사물(칼, 가면, 까마귀, 등꽃, 등롱, 달)만 그린다. */
(function(){
let uid=0;
const O={};

/* 일륜도: color = 칼날 색. 대각선으로 놓이고, .unsheathe 클래스면 칼날이 뽑혀 나온다 */
O.katana=(color="#9fb4c8",opt={})=>{
  const id="k"+(++uid);
  return `<svg viewBox="0 0 200 200" class="obj-katana ${opt.anim?"unsheathe":""}" aria-hidden="true">
  <defs>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f4f1ea"/><stop offset=".42" stop-color="#c9ccd6"/>
      <stop offset=".55" stop-color="${color}"/><stop offset="1" stop-color="${color}"/>
    </linearGradient>
    <clipPath id="${id}c"><rect class="k-clip" x="-10" y="80" width="210" height="40"/></clipPath>
    <filter id="${id}g"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <g transform="rotate(-40 100 100)">
    <g clip-path="url(#${id}c)">
      <path d="M62 96 L186 92 Q196 93 199 100 Q190 101 186 103 L62 104 Z" fill="${color}" opacity=".55" filter="url(#${id}g)"/>
      <path d="M62 96 L186 92 Q196 93 199 100 Q190 101 186 103 L62 104 Z" fill="url(#${id}b)"/>
      <path d="M64 101 L186 99" stroke="#ffffff" stroke-opacity=".6" stroke-width=".8"/>
    </g>
    <rect x="56" y="93" width="7" height="14" rx="1.5" fill="#c8a35a"/>
    <ellipse cx="53" cy="100" rx="4" ry="15" fill="#1a1210" stroke="#c8a35a" stroke-width="1.5"/>
    <rect x="8" y="94" width="42" height="12" rx="4" fill="#2a1a14"/>
    <path d="M10 94 l6 12 l6-12 l6 12 l6-12 l6 12 l6-12" fill="none" stroke="#e9b25f" stroke-width="1.6" stroke-opacity=".85"/>
    <rect x="3" y="95" width="7" height="10" rx="2" fill="#c8a35a"/>
  </g></svg>`;
};

/* 여우 가면 */
O.mask=(accent="#d4554b")=>`<svg viewBox="0 0 200 200" aria-hidden="true">
  <path d="M100 30 C70 30 52 40 44 22 C40 52 36 80 44 112 C54 150 80 176 100 182 C120 176 146 150 156 112 C164 80 160 52 156 22 C148 40 130 30 100 30Z" fill="#f2ece0"/>
  <path d="M50 34 C54 52 60 60 72 64" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
  <path d="M150 34 C146 52 140 60 128 64" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
  <path d="M64 96 Q78 84 90 98" fill="none" stroke="#1a1b2a" stroke-width="5" stroke-linecap="round"/>
  <path d="M110 98 Q122 84 136 96" fill="none" stroke="#1a1b2a" stroke-width="5" stroke-linecap="round"/>
  <path d="M60 110 Q70 116 80 112 M120 112 Q130 116 140 110" stroke="${accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M100 52 L96 72 L104 72Z" fill="${accent}"/>
  <path d="M92 150 Q100 156 108 150" stroke="#1a1b2a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="140" r="5" fill="#1a1b2a"/>
</svg>`;

/* 까마귀 */
O.crow=()=>`<svg viewBox="0 0 200 120" aria-hidden="true">
  <g fill="#0a0a12">
    <path class="wing-up" d="M96 60 C70 20 40 14 8 22 C40 34 60 46 80 66Z"/>
    <path d="M70 66 C90 52 130 50 150 58 L176 54 L158 66 C150 80 120 86 96 82 L60 92 L74 76Z"/>
    <path class="wing-down" d="M104 64 C124 30 150 22 182 26 C156 40 136 52 118 72Z" opacity=".9"/>
  </g>
  <circle cx="152" cy="60" r="2.2" fill="#efe2b6"/>
</svg>`;

/* 등꽃 송이 (위에서 늘어진 모양) */
O.wisteria=(c1="#e8a0b4",c2="#c4748d")=>{
  let s="";const rows=9;
  for(let i=0;i<rows;i++){const n=Math.max(1,4-Math.floor(i/2.5)),w=46-i*4;
    for(let j=0;j<n;j++){const x=100+(j-(n-1)/2)*(w/Math.max(1,n-1)||0)+(i%2?4:-4),y=24+i*17,r=9-i*.6;
      s+=`<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="${r}" ry="${(r*1.2).toFixed(1)}" fill="${i%2?c2:c1}" opacity="${(1-i*.06).toFixed(2)}"/>`}}
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M60 10 Q100 22 140 10" stroke="#5a4a3a" stroke-width="4" fill="none"/><path d="M100 16 V180" stroke="#5a4a3a" stroke-width="1.5" opacity=".5"/>${s}</svg>`;
};

/* 초승달 */
O.moon=()=>{const id="m"+(++uid);return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><mask id="${id}"><rect width="200" height="200" fill="#fff"/><circle cx="128" cy="78" r="70" fill="#000"/></mask></defs><circle cx="100" cy="100" r="78" fill="#efe2b6" mask="url(#${id})"/></svg>`};

/* 종이 등롱 */
O.lantern=(c="#d4554b")=>`<svg viewBox="0 0 200 200" aria-hidden="true">
  <path d="M100 6 V30" stroke="#5a4a3a" stroke-width="2"/>
  <rect x="76" y="28" width="48" height="10" rx="2" fill="#2a2433"/>
  <path d="M76 38 C42 60 42 140 76 162 H124 C158 140 158 60 124 38Z" fill="${c}"/>
  <path d="M76 38 C42 60 42 140 76 162 H124 C158 140 158 60 124 38Z" fill="url(#lg)" opacity=".0"/>
  <g stroke="#1a1b2a" stroke-opacity=".35" stroke-width="2" fill="none">
    <path d="M58 60 H142 M50 80 H150 M48 100 H152 M50 120 H150 M58 140 H142"/>
  </g>
  <ellipse cx="100" cy="100" rx="22" ry="36" fill="#ffe7a8" opacity=".35"/>
  <rect x="76" y="162" width="48" height="10" rx="2" fill="#2a2433"/>
  <path d="M92 172 v16 M100 172 v20 M108 172 v16" stroke="#c8a35a" stroke-width="2"/>
</svg>`;

/* 오리지널 혈귀 (반응속도 게임용) */
O.demon=(eye="#d4554b")=>`<svg viewBox="0 0 200 200" aria-hidden="true">
  <path d="M60 70 L48 18 L84 56Z M140 70 L152 18 L116 56Z" fill="#05050a"/>
  <path d="M100 40 C150 40 170 80 166 120 C162 160 132 186 100 186 C68 186 38 160 34 120 C30 80 50 40 100 40Z" fill="#07070d"/>
  <path d="M60 104 L92 112 L66 120Z M140 104 L108 112 L134 120Z" fill="${eye}"/>
  <path d="M70 150 L80 140 L90 152 L100 140 L110 152 L120 140 L130 150" fill="none" stroke="#efe2b6" stroke-width="3"/>
</svg>`;

/* 사이트 로고: 원 안의 칼 한 줄 */
O.logo=()=>`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#efe2b6" stroke-width="1.6"/><path d="M9 31 L31 9" stroke="#e5562b" stroke-width="2.4" stroke-linecap="round"/><path d="M12 28 l-3 3" stroke="#c8a35a" stroke-width="4" stroke-linecap="round"/></svg>`;

/* 결과 밑의 붓 자국 */
O.brush=(c="#e5562b")=>`<svg class="brush-under" viewBox="0 0 300 20" aria-hidden="true"><path d="M6 12 C60 4 120 16 180 9 S270 8 294 11" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/></svg>`;

window.OBJ=O;
})();
