// Bốn mẫu kirigami một tờ (origamic architecture). Toạ độ: x từ -5 tới 5, độ sâu D từ gáy, độ cao từ đáy.
// Mỗi thiết kế được kiểm tra bằng checkKiri: cắt gấp được từ một tờ giấy, gấp phẳng khi đóng thiệp.
import { shape, hole } from './kiri.js';

const mirror = (steps) => steps.map((s) => ({
  ...s, paint: s.paint, x0: -s.x1, x1: -s.x0,
  crown: (s.crown || []).map((c) => c.map(([u, v]) => [-u, v]).reverse()).reverse(),
  holes: (s.holes || []).map((h) => h.map(([u, v]) => [-u, v])),
}));

// Gác chuông có chóp và thánh giá trên mái tam giác của gian giữa
function nave(u0, u1, H, roof, spireTop) {
  const m = (u0 + u1) / 2;
  const spire = shape.spire(m, 0.36, roof - 0.05, spireTop).filter(([, v]) => v > roof - 0.06);
  return [[u0 + 0.25, H], [m - 0.18, roof - 0.05], ...spire.slice(1, -1), [m + 0.18, roof - 0.05], [u1 - 0.25, H]];
}

const churchTower = { paint: { style: 'stone', body: '#efe0c0', crown: '#2f4f9a', gold: '#f0c040', trim: '#c9a24a', top: '#5a76b8', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'garland' }] }, x0: -2.15, x1: -1.3, D: 2.1, H: 2.8, crown: [shape.spire(-1.725, 0.52, 2.8, 4.45)], holes: [hole.arch(-1.725, 1.25, 0.3, 0.8), hole.circle(-1.725, 2.4, 0.15), hole.arch(-1.725, 0.25, 0.3, 0.6)] };
const churchPines = { paint: { style: 'hedge', snow: true, tree: 'pine', crown: '#2f8a4f', top: '#ffffff', deco: [{ t: 'lights' }, { t: 'gifts' }] }, x0: -4.7, x1: -2.5, D: 3.0, H: 0.8, crown: [shape.pine(-4.05, 0.95, 0.8, 2.75), shape.pine(-3.05, 0.8, 0.8, 2.3)], holes: [] };

const marketHouse = (o) => ({ ...o, holes: o.holes || [] });

export const KIRI_THEMES = {
  kiriMarket: {
    id: 'kiriMarket', name: 'Phố Noel Rực Rỡ', emblem: '❄', accent: '#b3263e', snow: true, globe: true,
    paper: '#fff6f0', floor: '#1d2f5a', coverBg: '#7a1630', props: [],
    kiri: {
      photo: { x: -3.85, s: 3.3, w: 1.6, h: 1.85, tilt: -5 },
      paper: '#fffaf2', ink: '#fff3d0', text: 5.35, sky: ['#101a44', '#1f2f6a', '#3a3a8a'], ground: '#1d2f5a', decor: ['stars', 'aurora', 'snow'], floor: 'snow cobble',
      steps: [
        // 0: cây thông lớn giữa phố, quà dưới gốc
        { paint: { style: 'pastel', tree: 'pine', body: '#fbe8d8', crown: '#2f8a4f', top: '#ffffff', deco: [{ t: 'gifts' }, { t: 'lights' }] }, x0: -0.7, x1: 0.7, D: 2.5, H: 0.55, crown: [shape.pine(0, 1.1, 0.55, 2.8, 4)] },
        // 1: tiệm bánh đầu hồi bậc thang
        marketHouse({ paint: { style: 'brick', body: '#e05a4a', crown: '#7a2a22', snow: true, trim: '#fff3e0', top: '#ffffff', shutters: '#2f6a4a', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'sign', u: -1.43, v: 1.06, w: 0.62, h: 0.18, text: 'Tiệm Bánh', bg: '#2f6a4a' }] }, x0: -2.05, x1: -0.8, D: 1.6, H: 2.3, crown: [shape.stepped(-1.9, -0.95, 2.3, 3.4, 3)], holes: hole.grid(-1.8, 1.3, 2, 2, 0.28, 0.3, 0.28, 0.2) }),
        // 2: tiệm hoa mái vòm củ hành
        marketHouse({ paint: { style: 'brick', body: '#3f7ac8', crown: '#f0b030', gold: '#ffe27a', trim: '#fff3e0', top: '#f0c050', shutters: '#f0c040', sills: '#ffffff', deco: [{ t: 'sign', u: -2.8, v: 1.7, w: 0.62, h: 0.18, text: 'Hoa Tươi', bg: '#f0c040', fg: '#2a3a5a' }, { t: 'boxes', u: -3.15, v: 0.98, w: 0.34 }, { t: 'boxes', u: -2.45, v: 0.98, w: 0.34 }, { t: 'lights' }] }, x0: -3.45, x1: -2.15, D: 2.0, H: 1.8, crown: [shape.onion(-2.8, 0.7, 1.8, 3.2)], holes: [hole.arch(-3.15, 1.0, 0.26, 0.55), hole.arch(-2.45, 1.0, 0.26, 0.55)] }),
        // 3: nhà gỗ vàng có ống khói
        marketHouse({ paint: { style: 'wood', body: '#f0b030', crown: '#5a3a6a', snow: true, trim: '#ffffff', top: '#ffffff', shutters: '#c8402a', sills: '#ffffff', deco: [{ t: 'wreath', u: -4.17, v: 1.05, r: 0.08 }, { t: 'lights' }] }, x0: -4.8, x1: -3.55, D: 2.6, H: 1.3, crown: [shape.gable(-4.7, -3.95, 1.3, 2.3), shape.chimney(-3.85, -3.7, 1.3, 0.15, 2.05)], holes: [hole.rect(-4.6, 0.6, 0.26, 0.3), hole.rect(-4.05, 0.6, 0.26, 0.3)] }),
        // 4: tháp đồng hồ mái vòm
        marketHouse({ paint: { style: 'stone', body: '#f4e2c4', crown: '#2f8a6a', trim: '#c9a24a', top: '#2f8a6a', deco: [{ t: 'clock', u: 1.275, v: 2.3, r: 0.2 }, { t: 'garland' }, { t: 'lights' }] }, x0: 0.8, x1: 1.75, D: 1.6, H: 2.7, crown: [shape.dome(0.95, 1.6, 2.7, 3.6)], holes: [hole.arch(1.275, 1.35, 0.3, 0.6), hole.arch(1.275, 0.2, 0.34, 0.75)] }),
        // 5: tiệm kẹo tím
        marketHouse({ paint: { style: 'brick', body: '#8a4ab8', crown: '#3a2a4a', snow: true, trim: '#ffffff', top: '#ffffff', shutters: '#f0c040', sills: '#ffffff', deco: [{ t: 'awning', u0: 1.9, u1: 3.15, v: 0.95, h: 0.13, colors: ['#e8403a', '#ffffff'] }, { t: 'sign', u: 2.52, v: 1.6, w: 0.6, h: 0.18, text: 'Kẹo Ngọt', bg: '#e8403a' }, { t: 'lights' }] }, x0: 1.85, x1: 3.2, D: 2.1, H: 1.7, crown: [shape.gable(1.97, 2.98, 1.7, 2.65)], holes: hole.grid(2.05, 1.0, 2, 1, 0.3, 0.3, 0.35, 0) }),
        // 6: tiệm quà xanh ngọc
        marketHouse({ paint: { style: 'brick', body: '#2fa08a', crown: '#7a2a22', snow: true, trim: '#ffffff', top: '#ffffff', sills: '#ffffff', deco: [{ t: 'sign', u: 4.05, v: 0.95, w: 0.62, h: 0.18, text: 'Đồ Chơi', bg: '#7a2a22' }, { t: 'lights' }] }, x0: 3.3, x1: 4.8, D: 2.7, H: 1.2, crown: [shape.stepped(3.45, 4.25, 1.2, 2.0, 2)], holes: hole.grid(3.5, 0.2, 2, 1, 0.3, 0.55, 0.55, 0) }),
        // 7: quầy hàng trước tiệm bánh
        { paint: { style: 'wood', body: '#c8783a', crown: '#e8403a', top: '#e8403a', deco: [{ t: 'awning', u0: -1.85, u1: -1.15, v: 0.48, h: 0.1, colors: ['#e8403a', '#ffffff'] }] }, x0: -1.85, x1: -1.15, D: 3.4, parent: 1, at: 0.5, crown: [shape.gable(-1.72, -1.28, 0.5, 0.85)] },
        // 8: người tuyết trước tiệm kẹo
        { paint: { style: 'hedge', snow: true, crown: '#ffffff', top: '#ffffff', deco: [{ t: 'rect', top: true, u: 2.35, v: 1.03, w: 0.3, h: 0.06, color: '#e8403a' }, { t: 'rect', top: true, u: 2.33, v: 1.32, w: 0.34, h: 0.03, color: '#2b2224' }, { t: 'rect', top: true, u: 2.4, v: 1.34, w: 0.2, h: 0.1, color: '#2b2224' }, { t: 'dot', u: 2.5, v: 0.85, r: 0.025, color: '#2b2224' }, { t: 'dot', u: 2.5, v: 0.72, r: 0.025, color: '#2b2224' }, { t: 'dot', u: 2.46, v: 1.18, r: 0.018, color: '#2b2224' }, { t: 'dot', u: 2.54, v: 1.18, r: 0.018, color: '#2b2224' }] }, x0: 2.05, x1: 2.95, D: 3.3, parent: 5, at: 0.45, crown: [shape.snowman(2.5, 0.45, 0.3)] },
        // 9: cột đèn trước tiệm hoa
        { paint: { style: 'stone', body: '#5a4a3a', crown: '#2b2224', top: '#5a4a3a', deco: [{ t: 'glow', u: -2.55, v: 1.38, r: 0.07, color: '#ffd24a' }] }, x0: -2.85, x1: -2.25, D: 3.4, parent: 2, at: 0.3, crown: [shape.lamp(-2.55, 0.3, 1.5)] },
        // 10: hộp quà trước cây thông
        { paint: { style: 'pastel', body: '#e8403a', crown: '#3a7ad8', top: '#3a7ad8', deco: [{ t: 'rect', top: true, u: -0.22, v: 0.35, w: 0.04, h: 0.4, color: '#ffd24a' }] }, x0: -0.55, x1: 0.15, D: 3.3, parent: 0, at: 0.35, crown: [shape.gift(-0.4, 0.0, 0.35, 0.75)] },
      ],
      wallHoles: [hole.star(-4.0, 4.6, 0.2), hole.star(-2.2, 4.9, 0.14), hole.star(2.3, 4.7, 0.18), hole.star(4.2, 4.3, 0.15), hole.star(0, 4.95, 0.28, 4), hole.star(3.3, 3.9, 0.1)],
    },
    petals: ['#ffffff', '#ffe27a', '#ff8a9a'],
    defaults: { music: 'jingle', cover: 'Phố Noel Rực Rỡ', title: 'Merry Christmas', message: 'Gửi bạn cả một con phố Noel: tiệm bánh thơm, tiệm hoa, tiệm kẹo, cây thông lấp lánh và tuyết rơi. Giáng Sinh vui nhé!', signature: 'Thân thương' },
  },
  kiriHoian: {
    id: 'kiriHoian', name: 'Phố Hội Đèn Lồng', emblem: '❖', accent: '#8a2a20',
    paper: '#fbf0dc', floor: '#1a3a5a', coverBg: '#6a2418', props: [],
    kiri: {
      photo: { x: 3.85, s: 3.1, w: 1.6, h: 1.85, tilt: 5 },
      paper: '#fff8ea', ink: '#ffe9a8', text: 5.35, sky: ['#0a1a3a', '#1a2f5a', '#2a4a7a'], ground: '#1a3a5a', decor: ['stars', 'moon', 'bokeh'], floor: 'river',
      steps: [
        { paint: { body: '#f2c14e', crown: '#8a3a24', ridge: '#5a2a1a', shutters: '#2f6a4a', trim: '#7a4a22', top: '#8a3a24', deco: [{ t: 'lanterns', u0: -4.75, u1: -3.65, v: 1.55, n: 3 }, { t: 'balcony', u0: -4.7, u1: -3.7, v: 0.78 }] }, x0: -4.8, x1: -3.6, D: 1.7, H: 1.6, crown: [shape.curved(-4.65, -3.75, 1.6, 2.35, 0.18)], holes: [hole.rect(-4.55, 1.0, 0.26, 0.3), hole.rect(-3.95, 1.0, 0.26, 0.3)] },
        { paint: { body: '#e8a83a', crown: '#7a3020', ridge: '#f0c040', shutters: '#2a5a8a', trim: '#7a4a22', top: '#7a3020', deco: [{ t: 'balcony', u0: -3.45, u1: -2.25, v: 1.25 }, { t: 'lanterns', u0: -3.5, u1: -2.2, v: 2.05, n: 4 }, { t: 'sign', u: -2.85, v: 0.45, w: 0.5, h: 0.2, text: 'Lụa', bg: '#8a2a1a' }] }, x0: -3.5, x1: -2.2, D: 2.2, H: 2.1, crown: [shape.pagoda(-3.37, -2.33, 2.1, 3.2, 2)], holes: hole.grid(-3.35, 0.75, 2, 2, 0.26, 0.3, 0.38, 0.4) },
        { paint: { style: 'lacquer', body: '#c8502a', crown: '#7a2a1a', ridge: '#f0c040', trim: '#f0c040', top: '#7a2a1a', deco: [{ t: 'lanterns', u0: -1.9, u1: 1.9, v: 1.05, n: 7, colors: ['#e8303a', '#f0a020', '#d84aa0', '#3a9a6a'] }] }, x0: -2.0, x1: 2.0, D: 2.8, H: 1.1, crown: [shape.curved(-1.7, 1.7, 1.1, 1.9, 0.25)], holes: [hole.arch(0, 0.12, 1.0, 0.72)] },
        { paint: { body: '#f6d06a', crown: '#8a3a24', ridge: '#5a2a1a', shutters: '#2f6a4a', trim: '#7a4a22', top: '#8a3a24', deco: [{ t: 'balcony', u0: 2.25, u1: 3.45, v: 1.2 }, { t: 'lanterns', u0: 2.2, u1: 3.5, v: 1.95, n: 4 }, { t: 'sign', u: 2.85, v: 0.45, w: 0.5, h: 0.2, text: 'Trà', bg: '#2f6a4a' }] }, x0: 2.2, x1: 3.5, D: 2.2, H: 2.0, crown: [shape.curved(2.35, 3.35, 2.0, 2.8, 0.2)], holes: hole.grid(2.35, 0.75, 2, 2, 0.26, 0.3, 0.38, 0.4) },
        { paint: { body: '#e07a3a', crown: '#7a3020', ridge: '#f0c040', shutters: '#2a5a8a', trim: '#7a4a22', top: '#7a3020', deco: [{ t: 'lanterns', u0: 3.65, u1: 4.75, v: 1.45, n: 3 }] }, x0: 3.6, x1: 4.8, D: 1.7, H: 1.5, crown: [shape.curved(3.75, 4.65, 1.5, 2.25, 0.18)], holes: [hole.rect(3.75, 0.9, 0.26, 0.3), hole.rect(4.35, 0.9, 0.26, 0.3)] },
        { paint: { body: '#2a5a8a', crown: '#8a4a22', top: '#2a5a8a', deco: [{ t: 'glow', u: -1.3, v: 0.95, r: 0.06, color: '#ff5a4a' }] }, x0: -1.85, x1: -0.75, D: 3.8, parent: 2, at: 0.3, crown: [shape.boat(-1.72, -0.88, 0.3, 1.1)] },
        { paint: { body: '#2a5a8a', crown: '#8a4a22', top: '#2a5a8a', deco: [{ t: 'glow', u: 1.3, v: 0.95, r: 0.06, color: '#ffb020' }] }, x0: 0.75, x1: 1.85, D: 4.2, parent: 2, at: 0.3, crown: [shape.boat(0.88, 1.72, 0.3, 1.1)] },
      ],
      wallHoles: [hole.star(-3.6, 4.7, 0.16), hole.star(-1.4, 4.4, 0.12), hole.star(1.4, 4.9, 0.14), hole.star(4.3, 4.6, 0.12)],
    },
    petals: ['#ff5a4a', '#ffb020', '#ffe27a'],
    defaults: { music: 'lullaby', cover: 'Phố Hội Mùa Đèn', title: 'Gửi Một Người Xa', message: 'Gửi bạn một góc phố cổ cắt bằng giấy: đèn lồng soi xuống sông, thuyền nhỏ trôi qua cầu. Mong một ngày mình cùng đi lại.', signature: 'Hẹn ngày gặp lại' },
  },
  kiriChurch: {
    id: 'kiriChurch', name: 'Nhà Thờ Cắt Giấy', emblem: '★', accent: '#2a3a8a', snow: true, globe: true,
    paper: '#f6f4fb', floor: '#262f66', coverBg: '#1c2458', props: [],
    kiri: {
      photo: { x: -3.6, s: 3.05, w: 1.55, h: 1.8, tilt: -5 },
      paper: '#fbf8f1', ink: '#fff3d0', text: 5.35, sky: ['#141a4a', '#2a2a6e', '#4a3a86'], ground: '#232a5e', decor: ['stars', 'aurora', 'moon'], floor: 'cobble carpet',
      steps: [
        { paint: { style: 'stone', body: '#f3e6cc', crown: '#3f62b0', gold: '#f0c040', trim: '#c9a24a', top: '#6a86c8', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'garland' }, { t: 'wreath', u: 0, v: 1.72, r: 0.42 }] }, x0: -1.3, x1: 1.3, D: 2.1, H: 2.2, crown: [nave(-1.3, 1.3, 2.2, 3.05, 4.15)], holes: [hole.circle(0, 1.72, 0.3), hole.star(0, 1.72, 0.17), hole.arch(-0.85, 0.95, 0.28, 0.75), hole.arch(0.85, 0.95, 0.28, 0.75)] },
        churchTower, ...mirror([churchTower]),
        churchPines, ...mirror([churchPines]),
        { paint: { style: 'wood', body: '#b8783a', crown: '#e8c46a', trim: '#7a4a22', top: '#d8b060', deco: [{ t: 'lights' }] }, x0: -0.55, x1: 0.55, D: 3.5, parent: 0, at: 0.85, crown: [shape.gable(-0.42, 0.42, 0.85, 1.4)], holes: [hole.star(0, 0.47, 0.2)] },
      ],
      wallHoles: [hole.star(-3.5, 4.55, 0.24), hole.star(3.4, 4.8, 0.2), hole.star(-2.4, 5.0, 0.12), hole.star(4.3, 4.3, 0.14), hole.star(-4.5, 4.0, 0.12), hole.star(2.6, 4.25, 0.1), hole.star(0, 4.75, 0.26, 4)],
    },
    petals: ['#ffffff', '#ffe27a', '#a8c8ff'],
    defaults: { music: 'silent', cover: 'Đêm Thánh Cắt Giấy', title: 'Mừng Chúa Giáng Sinh', message: 'Chúc bạn một mùa Giáng Sinh an lành, ấm áp và bình yên như ánh sáng toả ra từ nhà thờ đêm nay.', signature: 'Thân chúc' },
  },
  kiriVillage: {
    id: 'kiriVillage', name: 'Làng Tuyết Cắt Giấy', emblem: '❄', accent: '#1f5a48', snow: true, globe: true,
    paper: '#f4f8fd', floor: '#1d4a3c', coverBg: '#16324e', props: [],
    kiri: {
      photo: { x: -3.4, s: 2.9, w: 1.55, h: 1.8, tilt: -4 },
      paper: '#fdfbf6', ink: '#fff6dc', text: 5.3, sky: ['#0c2a3c', '#14445a', '#2a7080'], ground: '#173a48', decor: ['stars', 'aurora', 'snowHills', 'snow'], floor: 'snow',
      steps: [
        { paint: { style: 'brick', body: '#c8483a', crown: '#5a3a2a', snow: true, trim: '#fff3e0', top: '#ffffff', shutters: '#2f6a4a', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'wreath', u: -0.12, v: 0.98, r: 0.1 }, { t: 'boxes', u: -0.77, v: 0.95, w: 0.42 }, { t: 'boxes', u: 0.68, v: 0.95, w: 0.42 }, { t: 'garland' }] }, x0: -1.2, x1: 1.2, D: 1.8, H: 1.8, crown: [shape.gable(-1.1, 0.72, 1.8, 2.95), shape.chimney(0.82, 1.02, 1.8, 0.2, 2.65)], holes: [hole.rect(-0.95, 0.95, 0.36, 0.38), hole.rect(0.5, 0.95, 0.36, 0.38), hole.arch(-0.12, 0.12, 0.42, 0.72) ] },
        { paint: { style: 'brick', body: '#3f74b8', crown: '#3a2a4a', snow: true, trim: '#fff3e0', top: '#ffffff', shutters: '#f0c040', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'garland' }] }, x0: -3.45, x1: -1.75, D: 2.6, H: 1.3, crown: [shape.gable(-3.3, -1.9, 1.3, 2.35)], holes: [hole.rect(-3.2, 0.55, 0.3, 0.32), hole.rect(-2.05 - 0.3, 0.55, 0.3, 0.32), hole.heart(-2.6, 0.95, 0.18)] },
        { paint: { style: 'brick', body: '#f0b030', crown: '#7a3a2a', snow: true, trim: '#fff3e0', top: '#ffffff', shutters: '#c8402a', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'wreath', u: 2.6, v: 1.2, r: 0.1 }, { t: 'garland' }] }, x0: 1.75, x1: 3.45, D: 2.4, H: 1.5, crown: [shape.gable(1.9, 3.0, 1.5, 2.55), shape.chimney(3.12, 3.28, 1.5, 0.16, 2.3)], holes: [hole.rect(2.0, 0.6, 0.3, 0.34), hole.rect(2.8, 0.6, 0.3, 0.34), hole.arch(2.45, 0.12, 0.3, 0.5)] },
        { paint: { style: 'hedge', snow: true, tree: 'pine', crown: '#2f8a4f', top: '#ffffff', deco: [{ t: 'lights' }] }, x0: -4.75, x1: -3.65, D: 2.0, H: 0.45, crown: [shape.pine(-4.2, 0.85, 0.45, 2.25)], holes: [] },
        { paint: { style: 'hedge', snow: true, tree: 'pine', crown: '#3f9a5a', top: '#ffffff', deco: [{ t: 'lights' }] }, x0: 3.65, x1: 4.75, D: 2.2, H: 0.45, crown: [shape.pine(4.2, 0.85, 0.45, 2.45)], holes: [] },
        { paint: { style: 'hedge', snow: true, tree: 'pine', crown: '#2f7a45', top: '#ffffff', deco: [{ t: 'lights' }] }, x0: -1.0, x1: -0.45, D: 3.3, parent: 0, at: 0.75, crown: [shape.pine(-0.725, 0.34, 0.75, 1.75, 2)], holes: [] },
        { paint: { style: 'hedge', snow: true, crown: '#ffffff', top: '#ffffff', deco: [{ t: 'rect', top: true, u: -2.75, v: 0.98, w: 0.3, h: 0.06, color: '#e8403a' }, { t: 'rect', top: true, u: -2.73, v: 1.25, w: 0.26, h: 0.03, color: '#2b2224' }, { t: 'rect', top: true, u: -2.69, v: 1.27, w: 0.18, h: 0.07, color: '#2b2224' }, { t: 'dot', u: -2.6, v: 0.8, r: 0.025, color: '#2b2224' }, { t: 'dot', u: -2.6, v: 0.68, r: 0.025, color: '#2b2224' }, { t: 'dot', u: -2.64, v: 1.12, r: 0.018, color: '#2b2224' }, { t: 'dot', u: -2.56, v: 1.12, r: 0.018, color: '#2b2224' }, { t: 'rect', top: true, u: -2.6, v: 1.06, w: 0.09, h: 0.025, color: '#f08a2a' }] }, x0: -3.05, x1: -2.15, D: 3.8, parent: 1, at: 0.4, crown: [shape.snowman(-2.6, 0.4, 0.28)], holes: [] },
      ],
      wallHoles: [hole.circle(3.3, 4.45, 0.38), hole.star(-3.4, 4.6, 0.22, 6), hole.star(-1.6, 4.9, 0.15, 6), hole.star(1.5, 4.35, 0.17, 6), hole.star(-4.4, 3.4, 0.13, 6), hole.star(4.4, 3.6, 0.12, 6), hole.star(0.3, 4.95, 0.12, 6)],
    },
    petals: ['#ffffff', '#dcefff', '#ffe9a8'],
    defaults: { music: 'jingle', cover: 'Làng Tuyết Đêm Đông', title: 'Merry Christmas', message: 'Gửi bạn một ngôi làng nhỏ bằng giấy, có tuyết rơi, có ánh đèn và có chỗ để lòng mình trở về.', signature: 'Thân thương' },
  },
  kiriTet: {
    id: 'kiriTet', name: 'Cổng Làng Đón Tết', emblem: '福', accent: '#b3201c', lixi: true,
    paper: '#fff4e4', floor: '#8a1a1a', coverBg: '#8a1418', props: [],
    kiri: {
      photo: { x: -3.5, s: 3.0, w: 1.55, h: 1.8, tilt: -5 },
      paper: '#fff9ee', ink: '#ffe9a8', text: 5.35, sky: ['#8a0e14', '#b3201c', '#d8502a'], ground: '#7a1014', decor: ['fireworks', 'lanterns'], floor: 'tiles petals',
      steps: [
        { paint: { style: 'lacquer', body: '#c8282a', crown: '#7a2a1a', ridge: '#f0c040', trim: '#f0c040', top: '#8a3a22', deco: [{ t: 'banner', u: -0.62, v: 0.2, w: 0.22, h: 1.1, words: ['An', 'Khang'], bg: '#7a0c10' }, { t: 'banner', u: 0.62, v: 0.2, w: 0.22, h: 1.1, words: ['Thịnh', 'Vượng'], bg: '#7a0c10' }, { t: 'sign', u: 0, v: 1.7, w: 0.72, h: 0.22, text: 'Chúc Xuân', bg: '#f0c040', fg: '#8a1a1a' }, { t: 'lanterns', u0: -0.95, u1: 0.95, v: 1.95, n: 5 }, { t: 'lights' }] }, x0: -1.0, x1: 1.0, D: 2.2, H: 2.0, crown: [shape.curved(-0.85, 0.85, 2.0, 2.95, 0.28)], holes: [hole.arch(0, 0.14, 0.72, 1.3), hole.circle(-0.62, 1.55, 0.12), hole.circle(0.62, 1.55, 0.12)] },
        { paint: { style: 'lacquer', body: '#b8201e', crown: '#7a2a1a', ridge: '#f0c040', trim: '#f0c040', top: '#8a3a22', deco: [{ t: 'lanterns', u0: -1.92, u1: -1.03, v: 1.42, n: 2 }] }, x0: -1.95, x1: -1.0, D: 2.2, H: 1.45, crown: [shape.curved(-1.82, -1.13, 1.45, 2.1, 0.22)], holes: [hole.arch(-1.475, 0.14, 0.42, 0.82), hole.circle(-1.475, 1.18, 0.1)] },
        { paint: { style: 'lacquer', body: '#b8201e', crown: '#7a2a1a', ridge: '#f0c040', trim: '#f0c040', top: '#8a3a22', deco: [{ t: 'lanterns', u0: 1.03, u1: 1.92, v: 1.42, n: 2 }] }, x0: 1.0, x1: 1.95, D: 2.2, H: 1.45, crown: [shape.curved(1.13, 1.82, 1.45, 2.1, 0.22)], holes: [hole.arch(1.475, 0.14, 0.42, 0.82), hole.circle(1.475, 1.18, 0.1)] },
        { paint: { style: 'pot', body: '#2a5aa8', crown: '#3f7a34', flowers: ['#ffd21f', '#ffe45c', '#f9b800', '#fff3a0'], top: '#3f7a34' }, x0: -4.45, x1: -2.55, D: 2.8, H: 0.55, crown: [shape.blossom(-3.5, 1.35, 0.55, 2.6)], holes: [] },
        { paint: { style: 'pot', body: '#2a5aa8', crown: '#3f7a34', flowers: ['#f48fb1', '#f8bbd0', '#ec6f98', '#ffffff'], top: '#3f7a34' }, x0: 2.55, x1: 4.45, D: 2.8, H: 0.55, crown: [shape.blossom(3.5, 1.35, 0.55, 2.6)], holes: [] },
      ],
      wallHoles: [hole.star(-3.3, 4.5, 0.32, 8), hole.star(3.2, 4.75, 0.28, 8), hole.star(-1.4, 4.9, 0.16, 8), hole.star(1.6, 4.3, 0.14, 8), hole.circle(-4.4, 4.2, 0.1), hole.circle(4.5, 4.0, 0.1), hole.star(0, 4.45, 0.2, 8)],
    },
    petals: ['#ffd21f', '#f48fb1', '#d81f1f'],
    defaults: { music: 'tetXuan', cover: 'Xuân Về Cổng Làng', title: 'Chúc Mừng Năm Mới', message: 'Xuân về qua cổng làng, mai đào nở thắm. Kính chúc cả nhà năm mới an khang, vạn sự như ý.', signature: 'Con cháu kính chúc' },
  },
  kiriLove: {
    id: 'kiriLove', name: 'Lâu Đài Tình Yêu', emblem: '♥', accent: '#a8325a',
    paper: '#fff4f6', floor: '#a8325a', coverBg: '#7c2a50', props: [],
    kiri: {
      photo: { x: -3.85, s: 3.25, w: 1.5, h: 1.75, tilt: -6 },
      paper: '#fffaf8', ink: '#fff0f4', text: 5.35, sky: ['#5a1a44', '#9a2f6c', '#e0709a'], ground: '#7a2448', decor: ['bokeh', 'hearts', 'stars'], floor: 'petals',
      steps: [
        { paint: { style: 'pastel', body: '#f8c8d8', crown: '#e0508a', trim: '#ffffff', top: '#f0a0c0', sills: '#ffffff', deco: [{ t: 'lights' }, { t: 'garland' }, { t: 'boxes', u: -0.7, v: 0.9, w: 0.36 }, { t: 'boxes', u: 0.7, v: 0.9, w: 0.36 }] }, x0: -1.1, x1: 1.1, D: 2.0, H: 2.3, crown: [shape.battlement(-1.0, 1.0, 2.3, 0.3, 5)], holes: [hole.heart(0, 1.55, 0.36), hole.arch(-0.7, 0.9, 0.24, 0.6), hole.arch(0.7, 0.9, 0.24, 0.6)] },
        { paint: { style: 'pastel', body: '#e0c8f4', crown: '#8a4ab8', gold: '#ffd24a', trim: '#ffffff', top: '#b890e0', deco: [{ t: 'lights' }] }, x0: -2.0, x1: -1.1, D: 2.0, H: 2.9, crown: [shape.flag(-1.55, 0.56, 2.9, 4.35)], holes: [hole.arch(-1.55, 1.6, 0.28, 0.7), hole.heart(-1.55, 0.75, 0.14)] },
        { paint: { style: 'pastel', body: '#e0c8f4', crown: '#8a4ab8', gold: '#ffd24a', trim: '#ffffff', top: '#b890e0', deco: [{ t: 'lights' }] }, x0: 1.1, x1: 2.0, D: 2.0, H: 2.9, crown: [shape.flag(1.55, 0.56, 2.9, 4.35)], holes: [hole.arch(1.55, 1.6, 0.28, 0.7), hole.heart(1.55, 0.75, 0.14)] },
        { paint: { style: 'pastel', body: '#ffd8b0', crown: '#e0508a', trim: '#ffffff', top: '#f0a0a0' }, x0: -3.4, x1: -2.4, D: 2.7, H: 1.7, crown: [shape.spire(-2.9, 0.6, 1.7, 3.1, false)], holes: [hole.arch(-2.9, 0.6, 0.26, 0.6)] },
        { paint: { style: 'pastel', body: '#ffd8b0', crown: '#e0508a', trim: '#ffffff', top: '#f0a0a0' }, x0: 2.4, x1: 3.4, D: 2.7, H: 1.7, crown: [shape.spire(2.9, 0.6, 1.7, 3.1, false)], holes: [hole.arch(2.9, 0.6, 0.26, 0.6)] },
        { paint: { style: 'hedge', crown: '#3f8a4a', flowers: ['#f48fb1', '#ffffff', '#ffd0e0'], top: '#3f8a4a' }, x0: -4.75, x1: -3.8, D: 3.4, H: 0.45, crown: [shape.blossom(-4.28, 0.62, 0.45, 1.55)], holes: [] },
        { paint: { style: 'hedge', crown: '#3f8a4a', flowers: ['#f48fb1', '#ffffff', '#ffd0e0'], top: '#3f8a4a' }, x0: 3.8, x1: 4.75, D: 3.4, H: 0.45, crown: [shape.blossom(4.28, 0.62, 0.45, 1.55)], holes: [] },
        { paint: { style: 'pastel', body: '#fff0f4', crown: '#e0508a', trim: '#f0a0c0', top: '#f8c8d8' }, x0: -0.5, x1: 0.5, D: 3.3, parent: 0, at: 0.7, crown: [shape.gable(-0.36, 0.36, 0.7, 1.2)], holes: [hole.heart(0, 0.4, 0.13)] },
      ],
      wallHoles: [hole.heart(-3.3, 4.5, 0.26), hole.heart(3.4, 4.7, 0.22), hole.heart(-1.9, 4.95, 0.14), hole.heart(2.2, 4.25, 0.12), hole.heart(0, 4.75, 0.2), hole.star(-4.4, 3.8, 0.1), hole.star(4.4, 3.9, 0.1)],
    },
    petals: ['#f48fb1', '#ffffff', '#ffd28a'],
    defaults: { music: 'waltz', cover: 'Lâu Đài Của Hai Ta', title: 'Gửi Người Thương', message: 'Tấm thiệp này cắt từ một tờ giấy, như hai ta cùng chung một câu chuyện. Yêu thương mãi nhé.', signature: 'Thương thật nhiều' },
  },
};
