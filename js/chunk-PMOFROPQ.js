import{d as $}from"./chunk-TC4DGXPF.js";import{k as b}from"./chunk-I53SN4I5.js";import{a as p,c as f}from"./chunk-V7TCT54S.js";import"./chunk-AT2ONJUL.js";import"./chunk-ZNXAHHFX.js";import{a as u}from"./chunk-XPIGRTDJ.js";import{a as d,c as h,d as g}from"./chunk-OYE4EVJ6.js";var e=t=>String(t||"").replace(/[&<>"']/g,s=>`&#${s.charCodeAt(0)};`);function T(t,{poster:s="",link:n="",partial:y=!1,fonts:v="",brand:a={}}={}){let o=p[t.theme]||{},i=f(o),k=d(t.ink)?`<svg class="ink" viewBox="${g(t.ink)}" aria-hidden="true">${h(t.ink).map(z=>`<path d="${z}"/>`).join("")}</svg>`:"",l=b(t).join(", "),r=t.memories?.[0]?.src||"",c=$(t),m="";if(n)try{m=u(n,{colour:"#1d1410"})}catch{m=""}let w=`<section class="q front">
    ${s?`<img class="poster" src="${s}" alt="">`:`<div class="emblem big">${e(o.emblem)}</div>`}
    <h1>${e(t.cover||t.title)}</h1>
  </section>`,x=`<section class="q back">
    ${m?`<div class="qr">${m}</div><p class="scan">Quét mã để mở thiệp 3D</p><p class="small">Có nhạc, pháo hoa và lời chúc chuyển động${y?". Bản quét không kèm ảnh và giọng nói":""}</p>${c?`<p class="small">Thiệp mở lúc ${e(c)}</p>`:""}`:`<div class="emblem">${e(o.emblem)}</div>`}
    ${a.showCredit&&a.credit?`<p class="credit">${e(a.credit)}</p>`:""}
  </section>`,q=`<section class="q in-left flip">
    ${r?`<img class="memory" src="${r}" alt=""><p class="caption">${e(t.memories[0].caption)}</p>`:`<div class="emblem big">${e(o.emblem)}</div>`}
    ${t.to?`<p class="to">Gửi ${e(t.to)}</p>`:""}
  </section>`,j=`<section class="q in-right flip">
    <h2>${e(t.title)}</h2>
    <p class="message">${e(t.message)}</p>
    ${k}
    <p class="sign">${e(t.signature)}</p>
    ${l?`<p class="guests">Cùng ký: ${e(l)}</p>`:""}
  </section>`;return`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>${e(t.cover||"Thiệp")}</title><style>
${v}
@page { size: A4 portrait; margin: 0; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 210mm; height: 297mm; }
body { position: relative; font: 10.5pt/1.55 "Be Vietnam Pro", system-ui, sans-serif; color: #2e2118; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.q { position: absolute; width: 105mm; height: 148.5mm; padding: 9mm; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3mm; text-align: center; overflow: hidden; background: ${i.page||"#fbf3e6"}; }
.front { left: 105mm; top: 148.5mm; padding: 0; justify-content: flex-start; background: ${i.deep||"#6b4526"}; }
.back { left: 0; top: 148.5mm; }
.in-right { left: 0; top: 0; }
.in-left { left: 105mm; top: 0; }
.flip { transform: rotate(180deg); }
.poster { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; }
.front h1 { position: relative; margin-top: 12mm; padding: 3mm 8mm; font: italic 700 19pt/1.25 "Playfair Display", Georgia, serif; color: #fff8ea; text-shadow: 0 1px 6px rgba(0, 0, 0, .55); }
.emblem { width: 22mm; height: 22mm; border-radius: 50%; display: grid; place-items: center; font-size: 13mm; color: #ffe6b0; background: radial-gradient(circle at 35% 30%, ${o.accent||"#d8505c"}, ${i.deep||"#96202e"} 75%); }
.emblem.big { width: 34mm; height: 34mm; font-size: 19mm; }
.front .emblem { margin-top: 40mm; }
.qr { width: 46mm; padding: 2mm; background: #fff; border-radius: 3mm; }
.qr svg { display: block; width: 100%; height: auto; }
.scan { font-weight: 700; font-size: 11.5pt; color: ${i.deep||"#6b4526"}; }
.small { font-size: 8.5pt; max-width: 70mm; opacity: .8; }
.credit { position: absolute; bottom: 7mm; font-size: 7.5pt; opacity: .6; }
h2 { font: italic 700 15pt/1.3 "Playfair Display", Georgia, serif; color: ${i.deep||"#6b4526"}; }
.message { white-space: pre-line; text-wrap: pretty; }
.ink { width: 36mm; height: 14mm; fill: none; stroke: #4a1d26; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.sign { font: italic 700 12pt "Playfair Display", Georgia, serif; color: ${i.deep||"#6b4526"}; }
.guests { font-size: 8.5pt; opacity: .85; }
.memory { width: 78mm; max-height: 92mm; object-fit: cover; border: 3mm solid #fff; box-shadow: 0 1mm 3mm rgba(0, 0, 0, .25); transform: rotate(-2deg); }
.caption, .to { font: italic 600 12pt "Playfair Display", Georgia, serif; color: ${i.deep||"#6b4526"}; }
.fold { position: absolute; border: 0 dashed #b9a99a; z-index: 2; }
.fold.h { left: 0; right: 0; top: 148.5mm; border-top-width: .2mm; }
.fold.v { top: 0; bottom: 0; left: 105mm; border-left-width: .2mm; }
</style></head><body>
${j}${q}${x}${w}
<i class="fold h"></i><i class="fold v"></i>
</body></html>`}export{T as printHtml};
