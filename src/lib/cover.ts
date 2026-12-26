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
  bear: `
<g>
  <circle cx="178" cy="102" r="10" fill="#2b2a2e" />
  <circle cx="222" cy="102" r="10" fill="#2b2a2e" />
  <circle cx="178" cy="103" r="4.5" fill="#55515a" />
  <circle cx="222" cy="103" r="4.5" fill="#55515a" />
  <ellipse cx="200" cy="160" rx="33" ry="25" fill="#2b2a2e" />
  <path d="M180 146 Q200 176 220 146 Q200 160 180 146 Z" fill="#f3ecd8" />
  <ellipse cx="185" cy="182" rx="9" ry="5" fill="#1b1a1e" />
  <ellipse cx="215" cy="182" rx="9" ry="5" fill="#1b1a1e" />
  <circle cx="200" cy="124" r="27" fill="#2b2a2e" />
  <ellipse cx="200" cy="134" rx="12.5" ry="9.5" fill="#b89a78" />
  <ellipse cx="200" cy="129.5" rx="4.6" ry="3.2" fill="#121214" />
  <path d="M196 137 Q200 141 204 137" fill="none" stroke="#121214" stroke-width="1.4" stroke-linecap="round" />
  <circle cx="188" cy="119" r="3.4" fill="#f6f1e4" />
  <circle cx="212" cy="119" r="3.4" fill="#f6f1e4" />
  <circle cx="188.4" cy="119.4" r="2" fill="#121214" />
  <circle cx="211.6" cy="119.4" r="2" fill="#121214" />
</g>`,
  magpie: `
<g>
  <path d="M178 150 L106 180 L112 190 L184 164 Z" fill="#2a55a3" />
  <path d="M106 180 L112 190 L124 185.5 L118 175 Z" fill="#f6f1e4" />
  <path d="M136 167.5 L141 177 L150 173.5 L145 164 Z" fill="#f6f1e4" />
  <path d="M192 166 L190 181 M204 166 L206 181" fill="none" stroke="#d8432e" stroke-width="2.6" stroke-linecap="round" />
  <ellipse cx="198" cy="150" rx="27" ry="18" fill="#3566bd" transform="rotate(-14 198 150)" />
  <ellipse cx="191" cy="151" rx="19" ry="10" fill="#274f9b" transform="rotate(-14 191 151)" />
  <circle cx="223" cy="130" r="15" fill="#1b1d26" />
  <path d="M235 126 L251 132 L235 137 Z" fill="#d8432e" />
  <circle cx="227" cy="127" r="3.6" fill="#f2c94c" />
  <circle cx="227.4" cy="127" r="1.7" fill="#121214" />
</g>`,
  macaque: `
<g>
  <ellipse cx="231" cy="172" rx="10" ry="4.5" fill="#7a6b5c" transform="rotate(-28 231 172)" />
  <ellipse cx="200" cy="160" rx="28" ry="24" fill="#8b7b6b" />
  <ellipse cx="200" cy="166" rx="16" ry="14" fill="#cdbfab" />
  <ellipse cx="187" cy="182" rx="8" ry="4.5" fill="#6f6052" />
  <ellipse cx="213" cy="182" rx="8" ry="4.5" fill="#6f6052" />
  <circle cx="174" cy="122" r="8" fill="#d9a892" />
  <circle cx="226" cy="122" r="8" fill="#d9a892" />
  <circle cx="200" cy="123" r="25" fill="#8b7b6b" />
  <path d="M200 112 Q186 104 182 120 Q180 140 200 144 Q220 140 218 120 Q214 104 200 112 Z" fill="#e6bca6" />
  <circle cx="192" cy="122" r="2.9" fill="#22201d" />
  <circle cx="208" cy="122" r="2.9" fill="#22201d" />
  <ellipse cx="200" cy="130" rx="2.6" ry="1.8" fill="#9a6f5e" />
  <path d="M194 135 Q200 140 206 135" fill="none" stroke="#22201d" stroke-width="1.4" stroke-linecap="round" />
</g>`,
  deer: `
<g>
  <path d="M193 106 L187 84 M189.5 96 L180 90 M207 106 L213 84 M210.5 96 L220 90" fill="none" stroke="#8a6a48" stroke-width="3.2" stroke-linecap="round" />
  <rect x="186" y="172" width="7" height="12" rx="2.5" fill="#8a5a2e" />
  <rect x="207" y="172" width="7" height="12" rx="2.5" fill="#8a5a2e" />
  <ellipse cx="200" cy="160" rx="27" ry="21" fill="#c98a4b" />
  <circle cx="185" cy="155" r="3" fill="#f6ead2" />
  <circle cx="200" cy="150" r="3" fill="#f6ead2" />
  <circle cx="215" cy="156" r="3" fill="#f6ead2" />
  <circle cx="192" cy="167" r="2.6" fill="#f6ead2" />
  <circle cx="209" cy="168" r="2.6" fill="#f6ead2" />
  <ellipse cx="178" cy="113" rx="11" ry="5.5" fill="#c98a4b" transform="rotate(-24 178 113)" />
  <ellipse cx="222" cy="113" rx="11" ry="5.5" fill="#c98a4b" transform="rotate(24 222 113)" />
  <ellipse cx="179" cy="113.5" rx="6" ry="2.6" fill="#f0d2b0" transform="rotate(-24 179 113.5)" />
  <ellipse cx="221" cy="113.5" rx="6" ry="2.6" fill="#f0d2b0" transform="rotate(24 221 113.5)" />
  <ellipse cx="200" cy="123" rx="17" ry="19" fill="#c98a4b" />
  <ellipse cx="200" cy="134" rx="9" ry="6.5" fill="#f3e3c8" />
  <ellipse cx="200" cy="131.5" rx="3.4" ry="2.5" fill="#22201d" />
  <circle cx="191" cy="120" r="3.1" fill="#22201d" />
  <circle cx="209" cy="120" r="3.1" fill="#22201d" />
</g>`,
  frog: `
<g>
  <ellipse cx="170" cy="172" rx="10" ry="7" fill="#d8552e" />
  <ellipse cx="230" cy="172" rx="10" ry="7" fill="#d8552e" />
  <ellipse cx="200" cy="160" rx="33" ry="22" fill="#5fae4a" />
  <ellipse cx="200" cy="169" rx="21" ry="12" fill="#f3f0dc" />
  <ellipse cx="176" cy="181" rx="10" ry="4.5" fill="#4f9a3d" />
  <ellipse cx="224" cy="181" rx="10" ry="4.5" fill="#4f9a3d" />
  <circle cx="184" cy="139" r="11.5" fill="#5fae4a" />
  <circle cx="216" cy="139" r="11.5" fill="#5fae4a" />
  <circle cx="184" cy="138" r="7.2" fill="#e8842c" />
  <circle cx="216" cy="138" r="7.2" fill="#e8842c" />
  <ellipse cx="184" cy="138" rx="4.6" ry="2.1" fill="#16130f" />
  <ellipse cx="216" cy="138" rx="4.6" ry="2.1" fill="#16130f" />
  <path d="M185 155 Q200 163 215 155" fill="none" stroke="#2f6b2a" stroke-width="1.8" stroke-linecap="round" />
</g>`,
  pangolin: `
<g>
  <path d="M166 150 Q126 160 114 181 Q150 184 172 172 Z" fill="#a07a4f" />
  <ellipse cx="183" cy="181" rx="9" ry="4.5" fill="#7a5a36" />
  <ellipse cx="216" cy="181" rx="9" ry="4.5" fill="#7a5a36" />
  <ellipse cx="198" cy="158" rx="38" ry="23" fill="#a07a4f" />
  <g fill="#b98f5e" stroke="#7a5a36" stroke-width="1.2">
    <circle cx="172" cy="150" r="8" /><circle cx="187" cy="145" r="8" /><circle cx="202" cy="143" r="8" /><circle cx="217" cy="146" r="8" />
    <circle cx="165" cy="162" r="8" /><circle cx="180" cy="159" r="8" /><circle cx="195" cy="157" r="8" /><circle cx="210" cy="158" r="8" /><circle cx="224" cy="160" r="8" />
    <circle cx="143" cy="168" r="6" /><circle cx="154" cy="163" r="6.5" />
  </g>
  <path d="M224 148 Q252 154 264 170 Q246 177 226 172 Z" fill="#cfae84" />
  <circle cx="243" cy="162" r="2.5" fill="#22201d" />
  <circle cx="262" cy="169.5" r="2" fill="#22201d" />
</g>`,
} as const;

export type Creature = keyof typeof CREATURE_SVG;
const CREATURES = Object.keys(CREATURE_SVG) as [Creature, ...Creature[]];
export const CREATURE_IDS = CREATURES;

/** 後台選單上顯示的名稱 */
export const CREATURE_LABEL: Record<Creature, string> = {
  tanuki: '貉',
  sprite: '小精靈',
  owl: '貓頭鷹',
  fox: '狐狸',
  rabbit: '兔子',
  mushroom: '蘑菇',
  bear: '台灣黑熊',
  magpie: '台灣藍鵲',
  macaque: '台灣獼猴',
  deer: '梅花鹿',
  frog: '莫氏樹蛙',
  pangolin: '穿山甲',
};
const TONES = ['leaf', 'water', 'dusk'] as const;
type Tone = (typeof TONES)[number];

export interface Cover {
  creature: Creature;
  tone: Tone;
}

/** 同一個 seed（例如 posts/hello-chouna）永遠對到同一隻動物與同一種天色；有指定動物就用指定的 */
export function pickCover(seed: string, creature?: Creature): Cover {
  const hash = [...seed].reduce((sum, char) => (sum * 31 + char.codePointAt(0)!) >>> 0, 7);
  return {
    creature: creature ?? CREATURES[hash % CREATURES.length],
    tone: TONES[Math.floor(hash / CREATURES.length) % TONES.length],
  };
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
