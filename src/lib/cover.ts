// 沒有首圖時的預設圖：森林裡的小動物與小精靈。
// 同一份 SVG 同時用在頁面上（顏色跟著深淺色主題）與分享預覽圖（固定淺色，轉成 PNG）。

const CREATURE_SVG = {
  tanuki: `
<g>
  <ellipse cx="236" cy="170" rx="17" ry="10" fill="#8a6c4c" transform="rotate(-18 236 170)" />
  <ellipse cx="248" cy="166" rx="7" ry="6" fill="#4a3a2b" transform="rotate(-18 248 166)" />
  <ellipse cx="200" cy="162" rx="31" ry="23" fill="#9a7b58" />
  <ellipse cx="200" cy="167" rx="18" ry="14" fill="#e8d9ba" />
  <ellipse cx="187" cy="181" rx="7" ry="4.5" fill="#4a3a2b" />
  <ellipse cx="213" cy="181" rx="7" ry="4.5" fill="#4a3a2b" />
  <circle cx="175" cy="108" r="9" fill="#6b5138" />
  <circle cx="225" cy="108" r="9" fill="#6b5138" />
  <circle cx="175" cy="109" r="4.5" fill="#d9c3a0" />
  <circle cx="225" cy="109" r="4.5" fill="#d9c3a0" />
  <ellipse cx="200" cy="128" rx="32" ry="25" fill="#b3946c" />
  <ellipse cx="185" cy="128" rx="12" ry="8.5" fill="#4a3a2b" transform="rotate(-24 185 128)" />
  <ellipse cx="215" cy="128" rx="12" ry="8.5" fill="#4a3a2b" transform="rotate(24 215 128)" />
  <circle cx="187" cy="127" r="3.4" fill="#16110c" />
  <circle cx="213" cy="127" r="3.4" fill="#16110c" />
  <circle cx="188.2" cy="125.8" r="1.1" fill="#fbf8ec" />
  <circle cx="214.2" cy="125.8" r="1.1" fill="#fbf8ec" />
  <ellipse cx="200" cy="139" rx="11" ry="8" fill="#f3e8d0" />
  <ellipse cx="200" cy="135" rx="3.8" ry="2.8" fill="#16110c" />
  <path d="M196 142 Q200 146 204 142" fill="none" stroke="#16110c" stroke-width="1.4" stroke-linecap="round" />
  <path d="M200 105 Q190 92 204 86 Q214 96 200 105 Z" fill="#4f8a4a" />
</g>`,
  sprite: `
<g>
  <circle cx="200" cy="140" r="50" fill="#f4e9a6" opacity="0.28" />
  <path d="M200 120 Q203 110 200 102" fill="none" stroke="#4f8a4a" stroke-width="2.6" stroke-linecap="round" />
  <path d="M200 106 Q188 94 182 106 Q190 112 200 106 Z" fill="#4f8a4a" />
  <path d="M200 104 Q212 90 219 101 Q211 109 200 104 Z" fill="#74a85f" />
  <ellipse cx="200" cy="150" rx="25" ry="29" fill="#f8f5e6" />
  <circle cx="191" cy="146" r="3.4" fill="#22301f" />
  <circle cx="209" cy="146" r="3.4" fill="#22301f" />
  <ellipse cx="184" cy="155" rx="4" ry="2.4" fill="#e9a48c" opacity="0.7" />
  <ellipse cx="216" cy="155" rx="4" ry="2.4" fill="#e9a48c" opacity="0.7" />
</g>`,
  owl: `
<g>
  <path d="M172 108 L178 88 L192 104 Z M228 108 L222 88 L208 104 Z" fill="#7a5c3e" />
  <ellipse cx="200" cy="138" rx="34" ry="42" fill="#8a6a48" />
  <ellipse cx="200" cy="152" rx="21" ry="25" fill="#dccaa6" />
  <circle cx="187" cy="124" r="11.5" fill="#fbf8ec" />
  <circle cx="213" cy="124" r="11.5" fill="#fbf8ec" />
  <circle cx="187" cy="124" r="5" fill="#22301f" />
  <circle cx="213" cy="124" r="5" fill="#22301f" />
  <path d="M200 130 L195 139 L205 139 Z" fill="#e8b450" />
</g>`,
  fox: `
<g>
  <ellipse cx="236" cy="168" rx="20" ry="9" fill="#d1703a" transform="rotate(-24 236 168)" />
  <ellipse cx="251" cy="161" rx="7" ry="5" fill="#f8f1e1" transform="rotate(-24 251 161)" />
  <ellipse cx="200" cy="164" rx="28" ry="20" fill="#d1703a" />
  <path d="M168 122 L175 90 L193 116 Z M232 122 L225 90 L207 116 Z" fill="#d1703a" />
  <path d="M164 118 Q200 104 236 118 L200 162 Z" fill="#d1703a" />
  <path d="M181 138 L219 138 L200 162 Z" fill="#f8f1e1" />
  <circle cx="186" cy="128" r="3.6" fill="#22301f" />
  <circle cx="214" cy="128" r="3.6" fill="#22301f" />
  <circle cx="200" cy="158" r="4" fill="#22301f" />
</g>`,
  rabbit: `
<g>
  <ellipse cx="189" cy="96" rx="7" ry="22" fill="#ece5d5" transform="rotate(-8 189 96)" />
  <ellipse cx="211" cy="96" rx="7" ry="22" fill="#ece5d5" transform="rotate(8 211 96)" />
  <ellipse cx="189" cy="98" rx="3" ry="14" fill="#e9b3a3" transform="rotate(-8 189 98)" />
  <ellipse cx="211" cy="98" rx="3" ry="14" fill="#e9b3a3" transform="rotate(8 211 98)" />
  <ellipse cx="200" cy="160" rx="27" ry="23" fill="#ece5d5" />
  <circle cx="200" cy="130" r="21" fill="#f4eee0" />
  <circle cx="192" cy="127" r="3.2" fill="#22301f" />
  <circle cx="208" cy="127" r="3.2" fill="#22301f" />
  <ellipse cx="200" cy="136" rx="3" ry="2.2" fill="#d98a7a" />
</g>`,
  mushroom: `
<g>
  <rect x="185" y="128" width="30" height="50" rx="13" fill="#f4ebd6" />
  <path d="M154 136 Q200 62 246 136 Q200 148 154 136 Z" fill="#c4532f" />
  <circle cx="182" cy="116" r="6" fill="#fbf4e4" />
  <circle cx="208" cy="100" r="7" fill="#fbf4e4" />
  <circle cx="226" cy="124" r="4.5" fill="#fbf4e4" />
  <circle cx="193" cy="156" r="3.2" fill="#22301f" />
  <circle cx="207" cy="156" r="3.2" fill="#22301f" />
  <path d="M196 164 Q200 168 204 164" fill="none" stroke="#22301f" stroke-width="1.6" stroke-linecap="round" />
</g>`,
} as const;

type Creature = keyof typeof CREATURE_SVG;
const CREATURES = Object.keys(CREATURE_SVG) as Creature[];
const TONES = ['leaf', 'water', 'dusk'] as const;
type Tone = (typeof TONES)[number];

export interface Cover {
  creature: Creature;
  tone: Tone;
}

/** 同一個 seed（例如 posts/hello-chouna）永遠對到同一隻動物與同一種天色 */
export function pickCover(seed: string): Cover {
  const hash = [...seed].reduce((sum, char) => (sum * 31 + char.codePointAt(0)!) >>> 0, 7);
  return { creature: CREATURES[hash % CREATURES.length], tone: TONES[Math.floor(hash / CREATURES.length) % TONES.length] };
}

interface Palette {
  sky: string;
  sun: string;
  star: string;
  hillFar: string;
  pines: string;
  hill: string;
}

/** 頁面上用 CSS 變數，深色模式會自動變成夜晚 */
const THEME_PALETTE: Palette = {
  sky: 'var(--sky)',
  sun: 'var(--sun)',
  star: 'var(--star)',
  hillFar: 'var(--leaf-light)',
  pines: 'var(--accent)',
  hill: 'var(--leaf)',
};

/** 分享預覽圖沒有 CSS 可用，顏色寫死成淺色主題（與 global.css 的色票一致） */
const SKY_BY_TONE: Record<Tone, string> = { leaf: '#dde8cf', water: '#d1dee1', dusk: '#f1dccf' };
const staticPalette = (tone: Tone): Palette => ({
  sky: SKY_BY_TONE[tone],
  sun: '#e8b450',
  star: '#b9b08a',
  hillFar: '#74a85f',
  pines: '#2f6b3c',
  hill: '#4f8a4a',
});

function scene({ creature }: Cover, p: Palette) {
  return `
<rect width="400" height="225" style="fill:${p.sky}" />
<circle cx="318" cy="52" r="20" style="fill:${p.sun};opacity:0.85" />
<g style="fill:${p.star}">
  <circle cx="42" cy="38" r="1.6" /><circle cx="96" cy="72" r="1.2" /><circle cx="150" cy="30" r="1.4" />
  <circle cx="236" cy="48" r="1.2" /><circle cx="362" cy="96" r="1.5" /><circle cx="70" cy="112" r="1.1" />
</g>
<path d="M0 176 Q90 128 190 166 T400 150 V225 H0 Z" style="fill:${p.hillFar};opacity:0.45" />
<g style="fill:${p.pines};opacity:0.4">
  <path d="M52 178 L66 132 L80 178 Z" /><path d="M84 182 L94 150 L104 182 Z" /><path d="M318 176 L334 122 L350 176 Z" />
</g>
<path d="M0 192 Q200 148 400 192 V225 H0 Z" style="fill:${p.hill}" />
${CREATURE_SVG[creature]}`;
}

/** 放進頁面 <svg> 裡的內容 */
export const themedScene = (cover: Cover) => scene(cover, THEME_PALETTE);

/** 獨立的 SVG 檔，供轉成分享預覽圖 */
export function standaloneSvg(cover: Cover, width: number, height: number) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">${scene(cover, staticPalette(cover.tone))}</svg>`;
}
