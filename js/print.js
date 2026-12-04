// Thiệp giấy gấp tư: in một mặt giấy A4, gấp đôi hai lần thành thiệp A6.
// Mặt sau có mã QR mở bản 3D. Nửa trên in ngược để khi gấp, mặt trong đứng đúng chiều.
import { validInk, inkBox, inkPaths } from './ink.js';
import { THEMES, palette } from './themes.js';
import { qrSvg } from './qr.js';
import { whenText } from './when.js';
import { guestNames } from './guests.js';

const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// options: poster (ảnh thiệp 3D), link (liên kết mở thiệp), partial (liên kết không kèm ảnh), fonts (CSS), brand
export function printHtml(card, { poster = '', link = '', partial = false, fonts = '', brand = {} } = {}) {
  const theme = THEMES[card.theme] || {};
  const c = palette(theme);
  const ink = validInk(card.ink)
    ? `<svg class="ink" viewBox="${inkBox(card.ink)}" aria-hidden="true">${inkPaths(card.ink).map((d) => `<path d="${d}"/>`).join('')}</svg>` : '';
  const names = guestNames(card).join(', ');
  const memory = card.memories?.[0]?.src || '';
  const when = whenText(card);
  let qr = '';
  if (link) { try { qr = qrSvg(link, { colour: '#1d1410' }); } catch { qr = ''; } }

  const front = `<section class="q front">
    ${poster ? `<img class="poster" src="${poster}" alt="">` : `<div class="emblem big">${esc(theme.emblem)}</div>`}
    <h1>${esc(card.cover || card.title)}</h1>
  </section>`;
  const back = `<section class="q back">
    ${qr ? `<div class="qr">${qr}</div><p class="scan">Quét mã để mở thiệp 3D</p><p class="small">Có nhạc, pháo hoa và lời chúc chuyển động${partial ? '. Bản quét không kèm ảnh và giọng nói' : ''}</p>${when ? `<p class="small">Thiệp mở lúc ${esc(when)}</p>` : ''}`
      : `<div class="emblem">${esc(theme.emblem)}</div>`}
    ${brand.showCredit && brand.credit ? `<p class="credit">${esc(brand.credit)}</p>` : ''}
  </section>`;
  const left = `<section class="q in-left flip">
    ${memory ? `<img class="memory" src="${memory}" alt=""><p class="caption">${esc(card.memories[0].caption)}</p>` : `<div class="emblem big">${esc(theme.emblem)}</div>`}
    ${card.to ? `<p class="to">Gửi ${esc(card.to)}</p>` : ''}
  </section>`;
  const right = `<section class="q in-right flip">
    <h2>${esc(card.title)}</h2>
    <p class="message">${esc(card.message)}</p>
    ${ink}
    <p class="sign">${esc(card.signature)}</p>
    ${names ? `<p class="guests">Cùng ký: ${esc(names)}</p>` : ''}
  </section>`;

  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>${esc(card.cover || 'Thiệp')}</title><style>
${fonts}
@page { size: A4 portrait; margin: 0; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 210mm; height: 297mm; }
body { position: relative; font: 10.5pt/1.55 "Be Vietnam Pro", system-ui, sans-serif; color: #2e2118; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.q { position: absolute; width: 105mm; height: 148.5mm; padding: 9mm; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3mm; text-align: center; overflow: hidden; background: ${c.page || '#fbf3e6'}; }
.front { left: 105mm; top: 148.5mm; padding: 0; justify-content: flex-start; background: ${c.deep || '#6b4526'}; }
.back { left: 0; top: 148.5mm; }
.in-right { left: 0; top: 0; }
.in-left { left: 105mm; top: 0; }
.flip { transform: rotate(180deg); }
.poster { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; }
.front h1 { position: relative; margin-top: 12mm; padding: 3mm 8mm; font: italic 700 19pt/1.25 "Playfair Display", Georgia, serif; color: #fff8ea; text-shadow: 0 1px 6px rgba(0, 0, 0, .55); }
.emblem { width: 22mm; height: 22mm; border-radius: 50%; display: grid; place-items: center; font-size: 13mm; color: #ffe6b0; background: radial-gradient(circle at 35% 30%, ${theme.accent || '#d8505c'}, ${c.deep || '#96202e'} 75%); }
.emblem.big { width: 34mm; height: 34mm; font-size: 19mm; }
.front .emblem { margin-top: 40mm; }
.qr { width: 46mm; padding: 2mm; background: #fff; border-radius: 3mm; }
.qr svg { display: block; width: 100%; height: auto; }
.scan { font-weight: 700; font-size: 11.5pt; color: ${c.deep || '#6b4526'}; }
.small { font-size: 8.5pt; max-width: 70mm; opacity: .8; }
.credit { position: absolute; bottom: 7mm; font-size: 7.5pt; opacity: .6; }
h2 { font: italic 700 15pt/1.3 "Playfair Display", Georgia, serif; color: ${c.deep || '#6b4526'}; }
.message { white-space: pre-line; text-wrap: pretty; }
.ink { width: 36mm; height: 14mm; fill: none; stroke: #4a1d26; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.sign { font: italic 700 12pt "Playfair Display", Georgia, serif; color: ${c.deep || '#6b4526'}; }
.guests { font-size: 8.5pt; opacity: .85; }
.memory { width: 78mm; max-height: 92mm; object-fit: cover; border: 3mm solid #fff; box-shadow: 0 1mm 3mm rgba(0, 0, 0, .25); transform: rotate(-2deg); }
.caption, .to { font: italic 600 12pt "Playfair Display", Georgia, serif; color: ${c.deep || '#6b4526'}; }
.fold { position: absolute; border: 0 dashed #b9a99a; z-index: 2; }
.fold.h { left: 0; right: 0; top: 148.5mm; border-top-width: .2mm; }
.fold.v { top: 0; bottom: 0; left: 105mm; border-left-width: .2mm; }
</style></head><body>
${right}${left}${back}${front}
<i class="fold h"></i><i class="fold v"></i>
</body></html>`;
}
