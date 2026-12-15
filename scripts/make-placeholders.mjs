// Generates placeholder SVG artwork. Replace with your own photography before launch.
import { writeFileSync } from 'node:fs';
import { vehicles } from '../src/data/vehicles.js';

const shapes = {
  sedan: 'M60 230 Q70 190 130 185 L200 140 Q230 125 290 125 L420 125 Q470 128 510 170 L600 185 Q640 192 645 230 L645 255 L60 255 Z',
  suv: 'M55 232 Q60 180 110 175 L170 115 Q190 98 240 98 L470 98 Q505 100 525 130 L560 175 L615 182 Q648 190 648 232 L648 258 L55 258 Z',
  van: 'M45 245 L45 120 Q45 80 90 78 L520 78 Q560 80 585 120 L640 185 Q655 200 655 225 L655 258 L45 258 Z',
};
const windows = {
  sedan: '<path d="M215 148 L290 136 L345 136 L345 180 L180 180 Z M360 136 L420 136 Q455 140 485 178 L360 180 Z" fill="#ffffff" opacity=".28"/>',
  suv: '<path d="M185 125 Q200 110 240 110 L330 110 L330 172 L130 172 Z M345 110 L465 110 Q490 112 505 135 L535 172 L345 172 Z" fill="#ffffff" opacity=".28"/>',
  van: '<rect x="80" y="100" width="90" height="62" rx="8" fill="#fff" opacity=".28"/><rect x="185" y="100" width="90" height="62" rx="8" fill="#fff" opacity=".28"/><rect x="290" y="100" width="90" height="62" rx="8" fill="#fff" opacity=".28"/><rect x="395" y="100" width="90" height="62" rx="8" fill="#fff" opacity=".28"/><path d="M500 100 L530 100 Q555 104 570 130 L595 170 L500 170 Z" fill="#fff" opacity=".28"/>',
};
const kind = (c) => (c === 'Sedan' ? 'sedan' : c.includes('Tempo') || c.includes('Van') ? 'van' : 'suv');

for (const v of vehicles) {
  const k = kind(v.category);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6EEE2"/><stop offset="1" stop-color="#EAD9C2"/></linearGradient>
<radialGradient id="sun" cx=".78" cy=".22" r=".35"><stop offset="0" stop-color="${v.accent}" stop-opacity=".35"/><stop offset="1" stop-color="${v.accent}" stop-opacity="0"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#bg)"/><rect width="800" height="600" fill="url(#sun)"/>
<ellipse cx="400" cy="452" rx="320" ry="22" fill="#12161F" opacity=".14"/>
<g transform="translate(50 190)">
<path d="${shapes[k]}" fill="${v.accent}"/>${windows[k]}
<circle cx="170" cy="258" r="44" fill="#12161F"/><circle cx="170" cy="258" r="18" fill="#D9CBB6"/>
<circle cx="${k === 'van' ? 545 : 530}" cy="258" r="44" fill="#12161F"/><circle cx="${k === 'van' ? 545 : 530}" cy="258" r="18" fill="#D9CBB6"/>
</g>
<text x="400" y="560" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" letter-spacing="3" fill="#12161F" opacity=".4">PLACEHOLDER — ADD YOUR PHOTO</text>
</svg>`;
  writeFileSync(`public/images/cars/${v.slug}.svg`, svg);
}

const scene = (name, sky1, sky2, layers, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky1}"/><stop offset="1" stop-color="${sky2}"/></linearGradient></defs>
<rect width="1200" height="800" fill="url(#s)"/>${extra}${layers}</svg>`;

const dunes = (c) => `<path d="M0 560 Q200 470 420 540 T860 520 T1200 500 V800 H0Z" fill="${c[0]}"/><path d="M0 640 Q300 560 600 630 T1200 600 V800 H0Z" fill="${c[1]}"/><path d="M0 720 Q350 660 700 720 T1200 700 V800 H0Z" fill="${c[2]}"/>`;
const peaks = (c) => `<path d="M0 520 L180 300 L320 440 L520 220 L720 460 L900 280 L1200 500 V800 H0Z" fill="${c[0]}"/><path d="M520 220 L580 290 L545 300 L520 270 L495 300 L470 290Z" fill="#fff" opacity=".85"/><path d="M900 280 L950 340 L915 345 L900 325 L880 345 L860 335Z" fill="#fff" opacity=".85"/><path d="M0 620 L240 470 L460 600 L700 480 L980 620 L1200 540 V800 H0Z" fill="${c[1]}"/><path d="M0 720 Q400 650 800 720 T1200 700 V800 H0Z" fill="${c[2]}"/>`;
const fort = (c) => `<path d="M300 520 V420 h30 v-20 h20 v20 h40 v-40 h20 v-20 h30 v20 h20 v40 h60 v-60 h25 v-25 h30 v25 h25 v60 h60 v-30 h20 v30 h40 v100Z" fill="${c}"/>`;
const dome = (c) => `<path d="M520 520 V420 Q520 330 600 300 Q680 330 680 420 V520Z M600 300 V260" stroke="${c}" stroke-width="6" fill="${c}"/><rect x="430" y="380" width="18" height="140" fill="${c}"/><rect x="752" y="380" width="18" height="140" fill="${c}"/>`;
const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".9"/>`;
const trees = (c) => Array.from({ length: 14 }, (_, i) => `<path d="M${40 + i * 85} 700 l22 -70 l22 70Z" fill="${c}"/>`).join('');

const places = {
  hero: scene('hero', '#1B2235', '#E8833A', `<g transform="translate(760 230) scale(.62)">${fort('#2A1F2D')}</g>` + dunes(['#9A4E2E', '#6E3524', '#3A1E1C']), sun(1010, 330, 80, '#F7C873')),
  rajasthan: scene('rajasthan', '#F2B46A', '#F6E2BE', fort('#8C4A2F') + dunes(['#D9935A', '#C27443', '#9A5532']), sun(900, 220, 70, '#FFF3D6')),
  agra: scene('agra', '#F4C9A0', '#FBEBDD', dome('#F8F3EC') + `<rect y="520" width="1200" height="280" fill="#7C9A8A"/><rect x="560" y="520" width="80" height="280" fill="#9CC3D2"/>`, sun(260, 200, 60, '#FFFFFF')),
  himalaya: scene('himalaya', '#8DB4D6', '#E8EEF4', peaks(['#4F6B86', '#2F4A5E', '#1D2F3B'])),
  himachal: scene('himachal', '#A7C7DD', '#F0F4EE', peaks(['#6E8C9E', '#3D6A55', '#284A3A']) + trees('#1F3A2C')),
  wildlife: scene('wildlife', '#E9B872', '#F5E3C3', `<path d="M0 560 Q300 520 600 560 T1200 550 V800 H0Z" fill="#9C8B4E"/>` + trees('#4B5A2E') + `<path d="M0 740 Q600 700 1200 740 V800 H0Z" fill="#5C4A2C"/>`, sun(950, 240, 70, '#FFF0D0')),
  vrindavan: scene('vrindavan', '#F3A9A0', '#FCE7D8', dome('#C2536B') + `<rect y="520" width="1200" height="280" fill="#E6B98A"/>`, sun(250, 220, 60, '#FFF6E8')),
};
for (const [n, svg] of Object.entries(places)) writeFileSync(`public/images/places/${n}.svg`, svg);

writeFileSync('public/images/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#12161F"/><path d="M14 44 L32 14 L50 44Z" fill="#E8833A"/><circle cx="32" cy="38" r="5" fill="#F6EEE2"/></svg>`);
writeFileSync('public/images/og-image.svg', places.hero);
console.log('placeholders written');
