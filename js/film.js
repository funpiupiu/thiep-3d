// Video dọc tự dựng: đạo diễn cả mạch thiệp thành một đoạn 9:16, quay ngay trong trình duyệt.
import { drawInk, validInk } from './ink.js';
import { createStage } from './scene.js';
import { THEMES, palette } from './themes.js';
import { SERIF, SANS } from './art.js';
import { paintFoil } from './gift.js';
import { hasGift } from './journey.js';
import { setMusic, setTune, musicStream, loadClip, duck, sound, isPlaying } from './music.js';
import { customArtUrls, loadFonts, loadBrand } from './util.js';
import { drawQr } from './qr.js';

export const W = 720;
export const H = 1280;
const TYPES = ['video/mp4;codecs=avc1.64001F,mp4a.40.2', 'video/mp4;codecs=avc1.4D401F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => { const k = clamp(t); return k * k * (3 - 2 * k); };
const between = (t, from, to) => smooth((t - from) / (to - from));

// ---------- Kịch bản ----------
// Trả về các cảnh cùng thời lượng (giây). options.keepSecret: giấu quà và lời bí mật để đăng công khai.
export function planFilm(card, { voiceSeconds = 0, keepSecret = false } = {}) {
  const words = (card.message || '').split(/\s+/).filter(Boolean).length;
  const n = card.memories?.length || 0;
  const each = n > 4 ? 2.5 : 3.2;
  return [
    { id: 'envelope', dur: 3.7 },
    { id: 'open', dur: 7.6 },
    { id: 'letter', dur: clamp(3.4 + words * 0.17, 5, 10) },
    ...(voiceSeconds ? [{ id: 'voice', dur: Math.min(30, voiceSeconds + 0.8) }] : []),
    ...(n ? [{ id: 'memories', dur: 5.6 + (n - 1) * each + 0.6, each }] : []),
    ...(hasGift(card) ? [{ id: 'gift', dur: keepSecret ? 3.4 : 5.4 }] : []),
    { id: 'wish', dur: keepSecret ? 8 : 10 },
    { id: 'end', dur: 4 },
  ];
}
export const filmLength = (card, options) => planFilm(card, options).reduce((s, x) => s + x.dur, 0);

// ---------- Vẽ chữ ----------
function wrap(g, text, width) {
  const lines = [];
  for (const row of String(text || '').split('\n')) {
    let line = '';
    for (const word of row.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (line && g.measureText(next).width > width) { lines.push(line); line = word; } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

// Cỡ chữ lớn nhất vừa khung.
function fitText(g, text, font, width, height, max, min) {
  for (let size = max; ; size -= 2) {
    g.font = font(size);
    const lines = wrap(g, text, width);
    if (lines.length * size * 1.45 <= height || size <= min) return { lines, size, step: size * 1.45 };
  }
}

// Từng từ hiện dần; t là số giây kể từ lúc bắt đầu viết.
function ink(g, block, x, y, t, pace) {
  let i = 0;
  const base = g.globalAlpha;
  block.lines.forEach((line, row) => {
    let left = x - g.measureText(line).width / 2;
    for (const word of line.split(' ')) {
      const k = smooth((t - i++ * pace) / 0.6);
      if (k > 0) {
        g.globalAlpha = base * k;
        g.textAlign = 'left';
        g.fillText(word, left, y + row * block.step + (1 - k) * 8);
      }
      left += g.measureText(`${word} `).width;
    }
  });
  g.globalAlpha = base;
}

function centred(g, text, y, font, colour, width = W - 110) {
  g.font = font;
  g.fillStyle = colour;
  g.textAlign = 'center';
  wrap(g, text, width).forEach((l, i) => g.fillText(l, W / 2, y + i * parseFloat(/(\d+)px/.exec(font)[1]) * 1.35));
}

const serif = (size, style = 'italic 700') => `${style} ${size}px ${SERIF}`;
const sans = (size, weight = 500) => `${weight} ${size}px ${SANS}`;

function sheet(g, x, y, w, h, r, fill) {
  g.save();
  g.shadowColor = 'rgba(50, 25, 10, .4)';
  g.shadowBlur = 46;
  g.shadowOffsetY = 20;
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
  g.restore();
}

function veil(g, colour, alpha) {
  if (alpha <= 0) return;
  g.save();
  g.globalAlpha = clamp(alpha);
  g.fillStyle = colour;
  g.fillRect(0, 0, W, H);
  g.restore();
}

function vignette(g, strength) {
  const v = g.createRadialGradient(W / 2, H * 0.47, W * 0.5, W / 2, H * 0.5, H * 0.66);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, `rgba(40, 18, 8, ${strength})`);
  g.fillStyle = v;
  g.fillRect(0, 0, W, H);
}

// ---------- Phong bì ----------
function drawEnvelope(g, t, card, colours) {
  const theme = THEMES[card.theme];
  const bg = g.createRadialGradient(W / 2, H * 0.4, 20, W / 2, H * 0.45, H * 0.62);
  bg.addColorStop(0, '#fff');
  bg.addColorStop(0.55, colours.page);
  bg.addColorStop(1, colours.line);
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  const ew = 560;
  const eh = 374;
  const x = (W - ew) / 2;
  const y = H * 0.5 - eh / 2 + 40;
  const crack = between(t, 1.1, 1.8);
  const flap = between(t, 1.4, 2.3);
  const rise = between(t, 1.9, 3.1);
  g.save();
  const grow = 1 + between(t, 2.7, 3.7) * 0.32 + Math.sin(t * 2) * 0.004;
  g.translate(W / 2, H / 2);
  g.scale(grow, grow);
  g.translate(-W / 2, -H / 2);
  const deep = colours.deep;
  const shade = (a, c = '0,0,0') => `rgba(${c}, ${a})`;
  const triangle = (pts) => { g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); };
  sheet(g, x, y, ew, eh, 14, deep);
  g.fillStyle = shade(0.22);
  g.beginPath();
  g.roundRect(x, y, ew, eh, 14);
  g.fill();
  const drawFlap = (k) => { // k: 1 úp xuống, -1 lật lên
    triangle([[x + 1, y + 7], [x + ew - 1, y + 7], [W / 2, y + 7 + eh * 0.61 * k]]);
    g.fillStyle = deep;
    g.fill();
    g.fillStyle = shade(k > 0 ? 0.1 : 0.02, k > 0 ? '255,255,255' : '0,0,0');
    g.fill();
  };
  const fold = Math.cos(flap * Math.PI);
  if (fold < 0) drawFlap(fold);
  // thư
  g.save();
  g.beginPath();
  g.rect(0, 0, W, y + eh - 6);
  g.clip();
  g.fillStyle = '#fffaf0';
  g.strokeStyle = '#d9bd7c';
  g.lineWidth = 3;
  g.beginPath();
  g.roundRect(x + 32, y + 26 - rise * 230, ew - 64, eh - 50, 8);
  g.fill();
  g.stroke();
  g.restore();
  // thân trước
  triangle([[x, y + 8], [W / 2, y + eh * 0.56], [x + ew, y + 8], [x + ew, y + eh - 10], [x + ew - 12, y + eh], [x + 12, y + eh], [x, y + eh - 10]]);
  g.fillStyle = deep;
  g.fill();
  const front = g.createLinearGradient(0, y, 0, y + eh);
  front.addColorStop(0, 'rgba(255,255,255,0)');
  front.addColorStop(1, 'rgba(255,255,255,.14)');
  g.fillStyle = front;
  g.fill();
  centred(g, card.to ? `Gửi ${card.to}` : 'Gửi bạn', y + eh * 0.84, serif(44), '#f6dfa4', ew - 60);
  if (fold >= 0) drawFlap(fold);
  // dấu sáp vỡ làm đôi
  for (const side of [-1, 1]) {
    g.save();
    g.globalAlpha = 1 - crack;
    g.translate(W / 2 + side * crack * 70, y + eh * 0.58 + crack * crack * 150);
    g.rotate(side * crack * 1);
    g.beginPath();
    g.rect(side < 0 ? -60 : 0, -60, 60, 120);
    g.clip();
    const wax = g.createRadialGradient(-14, -16, 4, 0, 0, 48);
    wax.addColorStop(0, '#d8505c');
    wax.addColorStop(1, '#8f1c2a');
    g.fillStyle = wax;
    g.beginPath();
    g.arc(0, 0, 44, 0, 7);
    g.fill();
    g.fillStyle = '#ffe6b0';
    g.font = `40px ${SERIF}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(theme.emblem, 0, 2);
    g.restore();
  }
  const glow = between(t, 1.9, 3.2);
  if (glow > 0) {
    const l = g.createRadialGradient(W / 2, y + 40, 10, W / 2, y + 40, 460);
    l.addColorStop(0, `rgba(255, 246, 214, ${0.9 * glow})`);
    l.addColorStop(1, 'rgba(255, 230, 160, 0)');
    g.fillStyle = l;
    g.fillRect(0, 0, W, H);
  }
  g.restore();
  veil(g, '#fff8e6', between(t, 2.9, 3.6));
}

// ---------- Quay ----------
// view(canvas): nơi gọi hiển thị khung hình. Dừng giữa chừng bằng signal.
export async function makeFilm(card, { keepSecret = false, view = () => {}, onProgress = () => {}, signal } = {}) {
  const type = TYPES.find((t) => window.MediaRecorder?.isTypeSupported(t));
  if (!type) throw new Error('Trình duyệt này không hỗ trợ quay video');
  const brand = await loadBrand();
  await loadFonts();
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d', { alpha: false });
  const host = document.createElement('div');
  host.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;opacity:0;pointer-events:none;z-index:-1`;
  host.setAttribute('aria-hidden', 'true');
  document.body.append(host);
  const colours = palette(THEMES[card.theme]);
  const wasPlaying = isPlaying();
  let frame = () => {};
  let stage = null;
  let recorder = null;
  let audio = null;
  let clip = null;
  let cancel = () => {};
  const stopped = new Promise((_, reject) => { cancel = (why) => reject(Object.assign(new Error(why), { name: 'AbortError' })); });
  stopped.catch(() => {});
  const onAbort = () => cancel('Đã dừng');
  const onHide = () => { if (document.hidden) cancel('Video dừng vì bạn rời trang. Hãy giữ trang này mở khi đang dựng'); };
  const onLost = () => cancel('Card đồ hoạ bị ngắt, hãy thử lại');
  signal?.addEventListener('abort', onAbort);
  document.addEventListener('visibilitychange', onHide);
  try {
    stage = createStage(host, { film: true, onFrame: (dom, now) => frame(dom, now) });
    host.firstChild.addEventListener('webglcontextlost', onLost);
    stage.setPaused(true);
    await stage.setCustomArt(await customArtUrls());
    stage.setOpenAngle(card.angle);
    stage.setLight(card.light);
    await stage.build(card);
    stage.setAngle(0);
    stage.setView('top', 0);
    audio = musicStream();
    clip = card.voice ? await loadClip(card.voice).catch(() => null) : null;
    const plan = planFilm(card, { voiceSeconds: clip?.duration || 0, keepSecret });
    let at = 0;
    for (const s of plan) { s.from = at; at += s.dur; }
    const total = at;
    const foil = document.createElement('canvas');
    foil.width = 560;
    foil.height = card.giftImage ? 560 : 280;
    paintFoil(foil, THEMES[card.theme].emblem);
    const giftImage = card.giftImage && !keepSecret ? await loadPicture(card.giftImage) : null;
    if (signal?.aborted) cancel('Đã dừng');

    const ENTER = {
      envelope() { sound('seal', 1.1); sound('paper', 1.5); sound('glow', 2); },
      open() { stage.cinematic(); sound('rise', 1.6); },
      letter() { sound('paper'); stage.setView('close', 3600); },
      voice() { duck(0.18, 0.8); stage.setView('full', 3200); clip.play(); },
      memories() { duck(1, 1.6); stage.setLight('candle', 3000); stage.enterMemories(card.memories); },
      gift() { duck(1, 1.6); stage.leaveMemories(); stage.setLight(card.light, 2400); stage.setView('full', 2600); sound('paper'); },
      wish() { duck(0.3, 1.8); stage.leaveMemories(); stage.setLight('candle', 1900); stage.setView('wide', 2600); },
      end() { stage.setLight(card.light, 2200); stage.setView('full', 2600); stage.burst(); sound('glow'); },
    };
    // việc xảy ra một lần tại mốc thời gian trong cảnh
    const CUES = {
      gift: keepSecret ? [] : [[2.6, () => { sound('glow'); stage.burst(); stage.fireworks(4); }]],
      wish: [[2.6, () => sound('blow')], [4.1, () => stage.setFlame(0)], [5.3, () => { duck(1, 2); sound('glow'); stage.fireworks(9); }]],
      memories: (card.memories || []).slice(1).map((_, i) => [5.6 + i * plan.find((s) => s.id === 'memories')?.each, () => { sound('paper'); stage.showMemory(i + 1, 1900); }]),
    };
    const DRAW = {
      envelope: (t) => drawEnvelope(g, t, card, colours),
      open: (t) => {
        veil(g, '#fff8e6', 1 - between(t, 0, 1.3));
        const show = between(t, 4.4, 5.4);
        if (show) { g.globalAlpha = show; caption(card.cover, H * 0.13, 62); g.globalAlpha = 1; }
      },
      letter: (t, dur) => {
        const k = between(t, 0.5, 1.3) * (1 - between(t, dur - 0.7, dur));
        veil(g, 'rgb(45, 22, 10)', 0.38 * k);
        if (!k) return;
        g.save();
        g.globalAlpha = k;
        g.translate(0, (1 - k) * 50);
        const w = W - 100;
        g.textBaseline = 'alphabetic';
        const body = fitText(g, card.message, (s) => sans(s, 400), w - 110, 520, 40, 22);
        const h = 250 + body.lines.length * body.step + 90;
        const y = (H - h) / 2;
        sheet(g, 50, y, w, h, 26, '#fffdf7');
        g.strokeStyle = '#d9bd7c';
        g.lineWidth = 2;
        g.beginPath();
        g.roundRect(66, y + 16, w - 32, h - 32, 16);
        g.stroke();
        centred(g, card.title, y + 116, serif(50), colours.deep, w - 100);
        g.font = sans(body.size, 400);
        g.fillStyle = '#3d2c1e';
        const n = body.lines.join(' ').split(' ').length;
        ink(g, body, W / 2, y + 210, t - 1.3, Math.min(0.16, (dur - 4) / n));
        g.globalAlpha = k * between(t, dur - 2.8, dur - 2);
        if (validInk(card.ink)) drawInk(g, card.ink, W / 2 - 170, y + h - 135, 340, 100, colours.deep, between(t, dur - 2.8, dur - 1.2));
        else centred(g, card.signature, y + h - 70, serif(34, 'italic 400'), colours.deep, w - 100);
        g.restore();
      },
      voice: (t, dur) => {
        const k = between(t, 0, 0.6) * (1 - between(t, dur - 0.5, dur));
        g.globalAlpha = k;
        caption('Lời nhắn bằng giọng nói', H * 0.83, 40);
        g.fillStyle = '#fff3d2';
        for (let i = 0; i < 25; i++) {
          const h = 10 + 46 * Math.abs(Math.sin(t * 5.3 + i * 0.9) * Math.sin(t * 2.1 + i * 0.37));
          g.beginPath();
          g.roundRect(W / 2 - 250 + i * 20, H * 0.88 - h / 2, 9, h, 5);
          g.fill();
        }
        g.globalAlpha = 1;
      },
      memories: () => vignette(g, 0.5),
      gift: (t, dur) => drawGift(t, dur),
      wish: (t, dur) => {
        const blowing = between(t, 2.6, 4.1);
        if (t < 4.1) stage.setFlame(1 - blowing * 0.85);
        vignette(g, 0.6 * between(t, 0, 2));
        g.globalAlpha = between(t, 1.2, 2.2) * (1 - between(t, 3.9, 4.6));
        caption('Nhắm mắt lại, ước một điều', H * 0.84, 46);
        const said = keepSecret ? 'Chúc điều ước thành hiện thực' : card.secret || 'Chúc điều ước thành hiện thực';
        g.globalAlpha = between(t, 5.2, 5.6) * (1 - between(t, dur - 0.6, dur));
        if (g.globalAlpha > 0) {
          g.save();
          g.shadowColor = '#000';
          g.shadowBlur = 26;
          const block = fitText(g, said, (s) => serif(s), W - 110, 420, 62, 30);
          g.fillStyle = '#fff3d2';
          ink(g, block, W / 2, H * 0.4 - (block.lines.length * block.step) / 2 + block.step, t - 5.5, Math.min(0.2, 2.4 / block.lines.join(' ').split(' ').length));
          g.restore();
        }
        g.globalAlpha = 1;
      },
      end: (t, dur) => {
        g.globalAlpha = between(t, 0.9, 1.8);
        caption(card.title || card.cover, H * 0.13, 58);
        if (card.signature) caption(card.signature, H * 0.84, 40);
        g.globalAlpha = between(t, 1.6, 2.4);
        if (brand.showCredit && brand.credit && !card.pro) caption(brand.credit, H * 0.94, 26, sans(26));
        // mã QR nhỏ ở góc: người xem video quét được để tự làm thiệp
        if (brand.showCredit && !card.pro && /^https:\/\//.test(brand.siteUrl || '')) {
          const size = 132;
          g.save();
          g.globalAlpha = between(t, 1.8, 2.6);
          g.shadowColor = 'rgba(0, 0, 0, .35)';
          g.shadowBlur = 12;
          drawQr(g, brand.siteUrl, W - size - 28, H - size - 28, size);
          g.shadowBlur = 0;
          g.font = sans(17, 600);
          g.textAlign = 'center';
          g.fillStyle = '#fff6e0';
          g.fillText('Quét để làm thiệp', W - size / 2 - 28, H - size - 40);
          g.restore();
        }
        g.globalAlpha = 1;
        veil(g, '#1a0d08', between(t, dur - 0.5, dur));
      },
    };
    function caption(text, y, size, font = serif(size)) {
      g.save();
      g.textBaseline = 'alphabetic';
      g.lineJoin = 'round';
      g.shadowColor = 'rgba(30, 12, 4, .85)';
      g.shadowBlur = 18;
      centred(g, text || '', y, font, '#fff6e0');
      g.shadowBlur = 6;
      centred(g, text || '', y, font, '#fff6e0');
      g.restore();
    }
    function drawGift(t, dur) {
      const k = between(t, 0.2, 0.9) * (1 - between(t, dur - 0.6, dur));
      veil(g, 'rgb(45, 22, 10)', 0.42 * k);
      if (!k) return;
      const x = (W - foil.width) / 2;
      const y = (H - foil.height) / 2;
      g.save();
      g.globalAlpha = k;
      sheet(g, x - 36, y - 130, foil.width + 72, foil.height + 180, 28, '#fffdf7');
      g.textBaseline = 'alphabetic';
      centred(g, keepSecret ? 'Và một món quà' : `Quà của ${card.to?.trim() || 'bạn'} đây`, y - 46, serif(48), colours.deep);
      g.fillStyle = colours.soft;
      g.fillRect(x, y, foil.width, foil.height);
      if (!keepSecret) {
        let room = foil.height;
        if (giftImage) {
          const box = foil.height - (card.gift ? 110 : 40);
          const s = Math.min((foil.width - 60) / giftImage.width, box / giftImage.height);
          g.drawImage(giftImage, W / 2 - (giftImage.width * s) / 2, y + 20 + (box - giftImage.height * s) / 2, giftImage.width * s, giftImage.height * s);
          room = 80;
        }
        if (card.gift?.trim()) {
          const block = fitText(g, card.gift.trim(), (s) => serif(s), foil.width - 70, room - 20, 46, 20);
          g.fillStyle = colours.deep;
          g.textAlign = 'center';
          const top = y + foil.height - room + (room - block.lines.length * block.step) / 2 + block.size;
          block.lines.forEach((l, i) => g.fillText(l, W / 2, top + i * block.step));
        }
      }
      // lớp giấy bạc được cào dần theo các vệt chéo
      const done = keepSecret ? 0 : clamp((t - 1.2) / 1.5);
      if (done < 1) {
        g.beginPath();
        g.rect(x, y, foil.width, foil.height);
        const stripes = 7;
        for (let i = 0; i < stripes; i++) {
          const part = clamp(done * stripes - i);
          if (!part) continue;
          const h = foil.height / stripes;
          const w = foil.width * part;
          // vẽ ngược chiều để khoét lỗ
          g.moveTo(x + (i % 2 ? foil.width - w : 0), y + i * h);
          g.lineTo(x + (i % 2 ? foil.width - w : 0), y + (i + 1) * h);
          g.lineTo(x + (i % 2 ? foil.width : w), y + (i + 1) * h);
          g.lineTo(x + (i % 2 ? foil.width : w), y + i * h);
          g.closePath();
        }
        g.clip('evenodd');
        g.drawImage(foil, x, y);
      }
      g.restore();
    }

    setTune(card.music);
    setMusic(false);
    const stream = new MediaStream([...c.captureStream(30).getVideoTracks(), ...audio.getAudioTracks()]);
    recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 5_000_000, audioBitsPerSecond: 128_000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    const saved = new Promise((resolve, reject) => { recorder.onstop = resolve; recorder.onerror = () => reject(new Error('Không ghi được video')); });
    saved.catch(() => {});

    let began = 0;
    let index = -1;
    let cues = [];
    let finish;
    const played = new Promise((resolve) => { finish = resolve; });
    frame = (dom, now) => {
      if (!began) began = now;
      const t = (now - began) / 1000;
      const i = Math.max(0, plan.findLastIndex((s) => t >= s.from));
      while (index < i) {
        index++;
        ENTER[plan[index].id]();
        cues = [...(CUES[plan[index].id] || [])];
      }
      const s = plan[i];
      const local = t - s.from;
      while (cues.length && local >= cues[0][0]) cues.shift()[1]();
      g.globalAlpha = 1;
      g.textBaseline = 'alphabetic';
      g.drawImage(dom, 0, 0, W, H);
      if (s.id !== 'envelope') vignette(g, 0.2);
      DRAW[s.id](local, s.dur);
      onProgress(Math.min(1, t / total), Math.max(0, total - t));
      if (t >= total) finish();
    };
    view(c);
    setMusic(true);
    stage.setPaused(false);
    recorder.start(500);
    await Promise.race([played, stopped]);
    recorder.stop();
    await saved;
    return { blob: new Blob(chunks, { type }), ext: type.includes('mp4') ? 'mp4' : 'webm', seconds: total };
  } finally {
    frame = () => {};
    signal?.removeEventListener('abort', onAbort);
    document.removeEventListener('visibilitychange', onHide);
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    host.firstChild?.removeEventListener('webglcontextlost', onLost);
    clip?.stop();
    for (const t of audio?.getTracks() || []) t.stop();
    setMusic(false);
    if (wasPlaying) setMusic(true);
    stage?.destroy();
    host.remove();
  }
}

async function loadPicture(src) {
  const img = new Image();
  img.src = src;
  await img.decode().catch(() => {});
  return img.naturalWidth ? img : null;
}
