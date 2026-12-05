import{a as E}from"./chunk-XPIGRTDJ.js";import{a as T}from"./chunk-ZNXAHHFX.js";var o=18.5,f={w:210,h:297},v=10,H=l=>String(l??"").replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`),t=l=>Math.round(l*100)/100,W=l=>(l*o/10).toFixed(1).replace(".",",");function Q(l,x=document){let e=Math.round(Math.max(l.width,l.height)*.012)+4,u=(i,h)=>Object.assign(x.createElement("canvas"),{width:i,height:h}),g=u(l.width+e*2,l.height+e*2),c=g.getContext("2d"),w=(i,h)=>{let r=u(g.width,g.height),a=r.getContext("2d");for(let p=0;p<24;p++){let m=p/24*Math.PI*2;a.drawImage(l,e+Math.cos(m)*i,e+Math.sin(m)*i)}return a.globalCompositeOperation="source-in",a.fillStyle=h,a.fillRect(0,0,r.width,r.height),r};return c.drawImage(w(e-1,"#8a8a8a"),0,0),c.drawImage(w(e-3,"#ffffff"),0,0),c.drawImage(l,e,e),{canvas:g,pad:e}}function L(l,x,e,u=6){let g=[[]],c=0,w=0,i=0;for(let h of[...l].sort((r,a)=>a.h-r.h))c>0&&c+h.w>x&&(c=0,w+=i+u,i=0),w>0&&w+h.h>e&&(g.push([]),c=0,w=0,i=0),g.at(-1).push({...h,x:c,y:w}),c+=h.w+u,i=Math.max(i,h.h);return g}function P(l,x){let e=l.plan,u=e.anchor<0?0:x[e.anchor].D;return{width:e.thin?6:Math.max(8,e.sw*o),tread:(l.D-u)*o,riser:e.Hs*o,tab:v}}function V(l,x,e,u){let{width:g,tread:c,riser:w,tab:i}=P(x,e),h=i*2+c+w,r=x.lift*o,a=x.plan,p=a.anchor<0?"trang sau":`hình ${a.anchor+1}`,m=[i,i+c,i+c+w];return{w:Math.max(h,78),h:g+9,svg:(k,M)=>`<g transform="translate(${t(k)} ${t(M)})">
      <rect x="0" y="0" width="${t(i)}" height="${t(g)}" class="glue"/><rect x="${t(h-i)}" y="0" width="${t(i)}" height="${t(g)}" class="glue"/>
      <rect x="0" y="0" width="${t(h)}" height="${t(g)}" class="cut"/>
      ${m.map(B=>`<line x1="${t(B)}" y1="0" x2="${t(B)}" y2="${t(g)}" class="fold"/>`).join("")}
      ${r>1?`<line x1="${t(h-i-r)}" y1="0" x2="${t(h-i-r)}" y2="${t(g)}" class="mark"/>`:""}
      <text x="${t(i/2)}" y="${t(g/2+1.2)}" class="tiny" text-anchor="middle">A</text>
      <text x="${t(h-i/2)}" y="${t(g/2+1.2)}" class="tiny" text-anchor="middle">B</text>
      <text x="${t(i+c/2)}" y="${t(g/2+1.2)}" class="tiny" text-anchor="middle">${l}</text>
      <text x="0" y="${t(g+5)}" class="small">Dải ${l}${u?` (${H(u)})`:""}: A dán vào ${p}, B dán xuống đáy</text>
    </g>`}}function K(l,x){let e=x.w*o,u=x.zf*o,g=x.h*o,c=v,w=c*2+u+g;return{w:Math.max(w,110),h:e+9,svg:(i,h)=>`<g transform="translate(${t(i)} ${t(h)})">
      <rect x="${t(c)}" y="0" width="${t(u+g)}" height="${t(e)}" fill="${x.color}" opacity=".85"/>
      <rect x="0" y="0" width="${t(c)}" height="${t(e)}" class="glue"/><rect x="${t(w-c)}" y="0" width="${t(c)}" height="${t(e)}" class="glue"/>
      <rect x="0" y="0" width="${t(w)}" height="${t(e)}" class="cut"/>
      ${[c,c+u,c+u+g].map(r=>`<line x1="${t(r)}" y1="0" x2="${t(r)}" y2="${t(e)}" class="fold"/>`).join("")}
      <text x="0" y="${t(e+5)}" class="small">Bậc ${l}: A dán vào trang sau, B dán xuống đáy (mặt màu quay ra ngoài)</text>
    </g>`}}function Y(l,x,e,{link:u="",fonts:g="",brand:c={},sample:w=!1}={}){let i=T.W*o,h=T.H*o,r=(f.w-i)/2,a=f.h/2,p=s=>r+(s+T.W/2)*o,m=x.items,k=[];m.forEach((s,$)=>{let y=s.plan,n=$+1,d=y.thin?6:Math.max(8,y.sw*o),b=p(y.sx)-d/2,A=a+s.D*o,z=s.D*o>v+1;if(k.push(`<rect x="${t(b)}" y="${t(z?A-v:A)}" width="${t(d)}" height="${v}" class="spot"/>`),k.push(`<line x1="${t(Math.max(r,p(s.x-s.w/2)))}" y1="${t(A)}" x2="${t(Math.min(r+i,p(s.x+s.w/2)))}" y2="${t(A)}" class="base"/>`),k.push(`<text x="${t(b+d/2)}" y="${t(z?A-v/2+1.3:A+v/2+1.3)}" class="num" text-anchor="middle">${n}B</text>`),y.anchor<0){let q=a-y.Hs*o,I=y.Hs*o<v+1;k.push(`<rect x="${t(b)}" y="${t(I?q-v:q)}" width="${t(d)}" height="${v}" class="spot"/>`),k.push(`<text x="${t(b+d/2)}" y="${t(I?q-v/2+1.3:q+v/2+1.3)}" class="num" text-anchor="middle">${n}A</text>`)}}),x.platforms.forEach((s,$)=>{let y=`T${$+1}`,n=p(s.x-s.w/2),d=s.w*o;k.push(`<rect x="${t(n)}" y="${t(a-s.h*o-(s.h*o<v+1?v:0))}" width="${t(d)}" height="${v}" class="spot"/><text x="${t(n+4)}" y="${t(a-s.h*o+4)}" class="num">${y}A</text>`),k.push(`<rect x="${t(n)}" y="${t(a+s.zf*o-(s.zf*o>v+1?v:0))}" width="${t(d)}" height="${v}" class="spot"/><text x="${t(n+4)}" y="${t(a+s.zf*o-3)}" class="num">${y}B</text>`)});let M=`<section class="page"><svg viewBox="0 0 ${f.w} ${f.h}" width="${f.w}mm" height="${f.h}mm">
    <text x="${r}" y="${t(a-h-5)}" class="h">Trang 1 · Đế thiệp: cắt theo viền ngoài, gấp đôi theo nét giữa, mặt in vào trong</text>
    <image href="${e.wall}" x="${t(r)}" y="${t(a-h)}" width="${t(i)}" height="${t(h)}" preserveAspectRatio="none"/>
    <image href="${e.floor}" x="${t(r)}" y="${t(a)}" width="${t(i)}" height="${t(h)}" preserveAspectRatio="none"/>
    ${k.join(`
`)}
    <rect x="${t(r)}" y="${t(a-h)}" width="${t(i)}" height="${t(h*2)}" class="cut"/>
    <line x1="${t(r-6)}" y1="${a}" x2="${t(r+i+6)}" y2="${a}" class="fold"/>
    <text x="${t(r)}" y="${t(a+h+6)}" class="small">Ô nét đứt số "nB": chỗ dán chân dải đỡ. Vạch đậm: chỗ đặt chân hình. Ô "nA": đầu dải dán vào trang sau.</text>
  </svg></section>`,B=[];m.forEach((s,$)=>{let y=e.pieces[$],n=(s.w+y.padUnits*2)*o,d=(s.h+y.padUnits*2)*o;B.push({w:n,h:d+6,svg:(b,A)=>`<g transform="translate(${t(b)} ${t(A)})"><image href="${y.url}" x="0" y="0" width="${t(n)}" height="${t(d)}"/><circle cx="5" cy="${t(d+1)}" r="4" class="badge"/><text x="5" y="${t(d+2.4)}" class="badgeText" text-anchor="middle">${$+1}</text></g>`})}),m.forEach((s,$)=>B.push(V($+1,s,m,s.label))),x.platforms.forEach((s,$)=>B.push(K(`T${$+1}`,s)));let j={w:f.w-20,h:f.h-30},R=L(B,j.w,j.h).map((s,$,y)=>`<section class="page"><svg viewBox="0 0 ${f.w} ${f.h}" width="${f.w}mm" height="${f.h}mm">
    <text x="10" y="14" class="h">Trang ${$+2} · Hình và dải đỡ${y.length>1?` (${$+1}/${y.length})`:""}: cắt theo viền xám, gấp theo nét đứt</text>
    ${s.map(n=>n.svg(10+n.x,20+n.y)).join(`
`)}
  </svg></section>`),C="";if(u)try{C=E(u,{colour:"#1d1410"})}catch{C=""}let D=m.map((s,$)=>{let y=s.plan,n=y.anchor<0?`ô ${$+1}A trên trang sau`:`mặt trước hình ${y.anchor+1}, cao ${W(y.Hs-m[y.anchor].lift)} cm tính từ chân hình`;return`<tr><td>${$+1}</td><td><img src="${e.pieces[$].url}" alt="" style="height:13mm;max-width:24mm;object-fit:contain"></td><td>Dán đầu A vào ${n}; đầu B vào ô ${$+1}B trên đáy. Dán hình ${$+1} lên đoạn đứng của dải${s.lift>.05?", chân hình ở vạch đỏ":", chân hình chạm đáy"}.</td></tr>`}).join(""),S=`<section class="page guide">
    <h1>Thiệp giấy 3D tự gấp · ${H(l.cover||l.title||"")}</h1>
    <p>Bản in này dựng đúng tấm thiệp 3D trên web theo cơ học gấp giấy thật: mỗi hình đứng trên một dải đỡ gấp hình hộp, luôn song song với trang sau, và nằm rạp khi gấp thiệp lại.</p>
    <ol>
      <li>In <b>tỉ lệ 100%</b>, khổ A4, giấy dày 160–230 g/m². Đế thiệp (trang 1) nên dùng giấy dày nhất.</li>
      <li>Cắt đế thiệp theo viền ngoài, gấp đôi theo nét đứt giữa, mặt in vào trong.</li>
      <li>Cắt từng hình theo <b>viền xám</b>, cắt các dải đỡ theo viền liền. Miết các nét đứt thật kỹ (dùng thước và bút hết mực).</li>
      <li>Gấp mỗi dải thành hình chữ Z như hình vẽ: đầu A, đoạn ngang, đoạn đứng, đầu B.</li>
      <li>Dán theo thứ tự số tăng dần (hình phía sau trước) theo bảng dưới.</li>
      <li>Mở thiệp chừng 90°, chỉnh nhẹ cho các dải thẳng rồi để keo khô. Gấp lại: mọi hình nằm rạp vào trong.</li>
    </ol>
    <svg class="diagram" viewBox="0 0 120 70" width="80mm" height="47mm">
      <line x1="10" y1="60" x2="110" y2="60" class="base"/><line x1="10" y1="60" x2="10" y2="5" class="base"/>
      <polyline points="10,25 70,25 70,60" class="strip"/><rect x="66" y="12" width="12" height="48" class="figure"/>
      <text x="13" y="21" class="tiny">A</text><text x="35" y="22" class="tiny">đoạn ngang</text><text x="80" y="45" class="tiny">đoạn đứng + hình</text><text x="72" y="67" class="tiny">B</text>
      <text x="2" y="40" class="tiny" transform="rotate(-90 4 40)">trang sau</text><text x="40" y="68" class="tiny">đáy</text>
    </svg>
    <table><tr><th>Số</th><th>Hình</th><th>Cách dán</th></tr>${D}${x.platforms.map((s,$)=>`<tr><td>T${$+1}</td><td>Bậc thềm</td><td>Dán A vào ô T${$+1}A trên trang sau, B vào ô T${$+1}B trên đáy, mặt màu quay ra.</td></tr>`).join("")}</table>
    ${C?`<div class="tag"><div class="qr">${C}</div><p>Cắt thẻ này dán mặt ngoài thiệp. Quét để mở bản 3D có nhạc${l.voice?" và giọng nói":""}.</p></div>`:""}
    ${c.showCredit&&c.credit?`<p class="credit">${H(c.credit)}</p>`:""}
  </section>`;return`<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Thiệp giấy 3D tự gấp</title><style>${g}
    @page { size: A4; margin: 0; }
    * { box-sizing: border-box; margin: 0; }
    body { font-family: "Be Vietnam Pro", system-ui, sans-serif; color: #2c2220; background: #e9e4dc; }
    .page { position: relative; width: 210mm; height: 297mm; margin: 0 auto 8mm; background: #fff; overflow: hidden; page-break-after: always; break-after: page; }
    .page svg { display: block; }
    .cut { fill: none; stroke: #555; stroke-width: .3; }
    .fold { stroke: #b0322e; stroke-width: .35; stroke-dasharray: 2 1.4; }
    .glue { fill: #e9e4dc; }
    .mark { stroke: #d42a2a; stroke-width: .5; }
    .spot { fill: rgba(255,255,255,.55); stroke: #b0322e; stroke-width: .35; stroke-dasharray: 1.2 .8; }
    .base { stroke: #2c2220; stroke-width: .7; }
    .num { font-size: 3.2px; font-weight: 700; fill: #b0322e; }
    .h { font-size: 4.2px; font-weight: 700; fill: #2c2220; }
    .small { font-size: 3px; fill: #4a3a2c; }
    .tiny { font-size: 2.6px; fill: #4a3a2c; }
    .badge { fill: #b0322e; } .badgeText { font-size: 4px; font-weight: 700; fill: #fff; }
    .strip { fill: none; stroke: #b0322e; stroke-width: 1.4; } .figure { fill: #f4c98a; stroke: #4a3a2c; stroke-width: .4; }
    .guide { padding: 16mm 16mm; height: auto; min-height: 297mm; overflow: visible; }
    .guide tr { break-inside: avoid; }
    .guide h1 { font: italic 700 22px "Playfair Display", serif; margin-bottom: 4mm; }
    .guide p, .guide li { font-size: 12.5px; line-height: 1.55; }
    .guide ol { margin: 4mm 0 4mm 5mm; }
    .guide table { width: 100%; border-collapse: collapse; margin-top: 4mm; font-size: 11.5px; }
    .guide th, .guide td { border: 1px solid #d8cfc2; padding: 4px 6px; text-align: left; vertical-align: top; }
    .guide .diagram { display: block; margin: 2mm 0; }
    .tag { display: flex; gap: 5mm; align-items: center; margin-top: 6mm; width: 95mm; padding: 4mm; border: 1px dashed #777; border-radius: 3mm; }
    .tag .qr { width: 30mm; flex: none; } .tag .qr svg { width: 100%; height: auto; display: block; } .tag p { font-size: 11px; }
    .credit { margin-top: 5mm; font-size: 10px; opacity: .7; }
    .sample { position: fixed; inset: 0; display: grid; place-items: center; pointer-events: none; font: 700 34px "Be Vietnam Pro", sans-serif; color: rgba(176,50,46,.16); transform: rotate(-30deg); white-space: nowrap; }
    @media print { body { background: none; } .page { margin: 0; } .sample { position: fixed; } }
  </style></head><body>${w?'<div class="sample">Bản xem thử · Gói Trọn Vẹn để in bản sạch</div>':""}${M}${R.join("")}${S}</body></html>`}function U(l,x,e,{link:u="",fonts:g="",brand:c={},sample:w=!1,lines:i}={}){let h=x.kiri,r=T.W*o,a=T.H*o,p=(f.w-r)/2,m=f.h/2,k=n=>p+(n+T.W/2)*o,M=n=>m-n*o,B=n=>n.map(([d,b],A)=>`${A?"L":"M"}${t(k(d))} ${t(M(b))}`).join(" "),j=h.all.map(n=>{let d=n.parent<0?n.H:-h.all[n.parent].D+n.at;return`<rect x="${t(k(n.x0))}" y="${t(M(d))}" width="${t((n.x1-n.x0)*o)}" height="${t((d+n.D)*o)}" fill="${h.paper}"/>`}).join(""),R=h.all.map((n,d)=>{let b=n.parent<0?n.H:-h.all[n.parent].D+n.at,A=b-n.L,z=(n.x1-n.x0)*o;return`<image href="${e.paints[d].tread}" x="${t(k(n.x0))}" y="${t(M(b))}" width="${t(z)}" height="${t(n.L*o)}" preserveAspectRatio="none"/><image href="${e.paints[d].riser}" x="${t(k(n.x0))}" y="${t(M(-n.D+n.top))}" width="${t(z)}" height="${t(n.top*o)}" preserveAspectRatio="none"/>`}).join(""),C=[...h.all.flatMap(n=>n.holes.map(d=>d.map(([b,A])=>[b,-n.D+A]))),...h.wallHoles||[]].map(n=>`<path d="${B(n)} Z" class="gone"/>`).join(""),D=(n,d)=>n.map(b=>`<path d="${B(b)}" class="${d}"/>`).join(""),S=`<section class="page"><svg viewBox="0 0 ${f.w} ${f.h}" width="${f.w}mm" height="${f.h}mm">
    <text x="${p}" y="${t(m-a-5)}" class="h">Trang 1 · Tờ cắt: cắt các nét liền, gấp theo nét đứt. Không cần dán hình rời</text>
    <image href="${e.sheet}" x="${t(p)}" y="${t(m-a)}" width="${t(r)}" height="${t(a)}" preserveAspectRatio="none"/>
    <g transform="translate(0 ${t(m+a)}) scale(1 -1)"><image href="${e.ground}" x="${t(p)}" y="0" width="${t(r)}" height="${t(a)}" preserveAspectRatio="none"/></g>
    ${j}${R}${C}
    <rect x="${t(p)}" y="${t(m-a)}" width="${t(r)}" height="${t(a*2)}" class="edge"/>
    ${D(i.cut,"kcut under")}${D(i.cut,"kcut")}
    ${D(i.valley,"kvalley under")}${D(i.valley,"kvalley")}
    ${D(i.mountain,"kmountain under")}${D(i.mountain,"kmountain")}
    <g transform="translate(${t(p)} ${t(m+a+7)})">
      <line x1="0" y1="0" x2="12" y2="0" class="kcut"/><text x="14" y="1" class="small">cắt</text>
      <line x1="30" y1="0" x2="42" y2="0" class="kvalley"/><text x="44" y="1" class="small">gấp lõm (gấp vào trong)</text>
      <line x1="95" y1="0" x2="107" y2="0" class="kmountain"/><text x="109" y="1" class="small">gấp lồi (gấp ra ngoài)</text>
    </g>
  </svg></section>`,G=`<section class="page"><svg viewBox="0 0 ${f.w} ${f.h}" width="${f.w}mm" height="${f.h}mm">
    <text x="${p}" y="${t(m-a-5)}" class="h">Trang 2 · Tấm lót: cắt theo viền, gấp đôi, dán phía sau tờ cắt</text>
    <image href="${e.backWall}" x="${t(p)}" y="${t(m-a)}" width="${t(r)}" height="${t(a)}" preserveAspectRatio="none"/>
    <image href="${e.backFloor}" x="${t(p)}" y="${m}" width="${t(r)}" height="${t(a)}" preserveAspectRatio="none"/>
    <rect x="${t(p)}" y="${t(m-a)}" width="${t(r)}" height="${t(a*2)}" class="cut"/>
    <line x1="${t(p-6)}" y1="${m}" x2="${t(p+r+6)}" y2="${m}" class="fold"/>
    <text x="${t(p)}" y="${t(m+a+7)}" class="small">Màu tấm lót hiện ra qua cửa sổ, ngôi sao và các ô trống sau mỗi khối, như có đèn sáng phía sau.</text>
  </svg></section>`,s="";if(u)try{s=E(u,{colour:"#1d1410"})}catch{s=""}let $=`<section class="page guide">
    <h1>Thiệp kirigami một tờ · ${H(l.cover||l.title||"")}</h1>
    <p>Cả cảnh được cắt và gấp từ <b>một tờ giấy</b>, không dán hình rời: mỗi khối là một dải hộp gấp xẻ ra từ chính tờ giấy, mái và chóp được khoét từ đoạn ngang. Mở thiệp ra là cảnh tự dựng lên, gấp lại là nằm phẳng.</p>
    <ol>
      <li>In <b>tỉ lệ 100%</b> trên giấy A4 dày 160–200 g/m² (tờ cắt) và giấy thường hoặc giấy màu (tấm lót).</li>
      <li>Đặt tờ cắt lên tấm kê, cắt mọi <b>nét liền</b> bằng dao rọc giấy và thước. Khoét bỏ các ô cửa sổ, ngôi sao. Không cắt các nét đứt.</li>
      <li>Miết các nét gấp bằng bút hết mực. Cắt tờ theo viền ngoài.</li>
      <li>Gấp đôi tờ theo nét lõm ở giữa, rồi nhẹ tay đẩy từng khối ra phía trước: nét lõm gấp vào, nét lồi gấp ra. Bắt đầu từ khối giữa, sau đó tới các khối hai bên và khối nhỏ phía trước.</li>
      <li>Gấp phẳng, ép dưới sách vài phút cho nếp gấp vào nếp.</li>
      <li>Cắt tấm lót, gấp đôi, dán lên mặt sau tờ cắt. Chỉ phết keo ở viền ngoài, tránh phần sau các khối.</li>
    </ol>
    <svg class="diagram" viewBox="0 0 140 70" width="92mm" height="46mm">
      <line x1="10" y1="60" x2="130" y2="60" class="base"/><line x1="10" y1="60" x2="10" y2="5" class="base"/>
      <polyline points="10,28 60,28 60,60" class="strip"/>
      <text x="20" y="25" class="tiny">đoạn ngang (nét lõm ở trang sau)</text><text x="62" y="27" class="tiny">nét lồi ở góc</text><text x="62" y="45" class="tiny">thân khối</text><text x="58" y="67" class="tiny">nét lõm ở đáy</text>
    </svg>
    <p>Mẹo: giấy càng dày, khối càng đứng vững. Nếu một khối bị kẹt khi gấp, kiểm tra xem đã cắt hết hai nét liền hai bên khối chưa.</p>
    ${s?`<div class="tag"><div class="qr">${s}</div><p>Cắt thẻ này dán mặt ngoài thiệp. Quét để mở bản 3D có nhạc${l.voice?" và giọng nói":""}.</p></div>`:""}
    ${c.showCredit&&c.credit?`<p class="credit">${H(c.credit)}</p>`:""}
  </section>`;return Y(l,{items:[],platforms:[]},{wall:"",floor:"",pieces:[]},{fonts:g,brand:c,sample:w}).replace(/<body>[\s\S]*<\/body>/,`<body>${w?'<div class="sample">Bản xem thử · Gói Trọn Vẹn để in bản sạch</div>':""}${S}${G}${$}</body>`).replace("</style>",`.edge { fill: none; stroke: #222; stroke-width: .35; }
    .gone { fill: rgba(255,255,255,.55); }
    .under { stroke: #fff !important; stroke-width: .9 !important; stroke-dasharray: none !important; opacity: .7; }
    .kcut { fill: none; stroke: #1d1410; stroke-width: .35; }
    .kvalley { fill: none; stroke: #c0302a; stroke-width: .4; stroke-dasharray: 2 1.2; }
    .kmountain { fill: none; stroke: #1f5aa8; stroke-width: .4; stroke-dasharray: 3 1 .6 1; }
  </style>`)}export{o as S,U as kiriSheetHtml,Y as kirigamiHtml,Q as outlined,L as pack,P as stripMm};
