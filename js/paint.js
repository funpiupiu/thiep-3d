// Hiệu ứng tranh minh hoạ: chuyển sắc theo khối, viền sáng/tối, vân giấy màu nước.
const make = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
};

export function mix(hex, target, amount) {
  const full = hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex;
  const to = target === 'light' ? [255, 248, 232] : [70, 30, 40];
  const rgb = [1, 3, 5].map((i, k) => Math.round(parseInt(full.slice(i, i + 2), 16) * (1 - amount) + to[k] * amount));
  return `rgb(${rgb.join(',')})`;
}

// Màu đặc dạng #hex được đổi thành chuyển sắc, sáng ở góc trên trái.
export function volume(g, color, x, y, w, h) {
  if (typeof color !== 'string' || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) || Math.max(w, h) < 14) return color;
  const grad = g.createLinearGradient(x, y, x + w * 0.7, y + h);
  grad.addColorStop(0, mix(color, 'light', 0.28));
  grad.addColorStop(0.5, color);
  grad.addColorStop(1, mix(color, 'dark', 0.22));
  return grad;
}

let grain = null;
function grainTile() {
  if (grain) return grain;
  const [c, g] = make(256, 256);
  const img = g.createImageData(256, 256);
  let seed = 17;
  for (let i = 0; i < img.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const v = seed % 2 ? 255 : 60;
    img.data.set([v, v * 0.95, v * 0.86, seed % 34], i);
  }
  g.putImageData(img, 0, 0);
  return (grain = c);
}

// Dải mép của hình theo hướng (dx, dy), tô một màu.
function rim(source, dx, dy, color) {
  const [c, g] = make(source.width, source.height);
  g.drawImage(source, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = color;
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-out';
  g.drawImage(source, dx, dy);
  return c;
}

export function paintFinish(canvas) {
  const g = canvas.getContext('2d');
  const { width: w, height: h } = canvas;
  const d = Math.max(3, Math.round(Math.min(w, h) * 0.012));
  const shadow = rim(canvas, -d, -d, 'rgba(70,25,30,.55)');
  const light = rim(canvas, d * 0.6, d * 0.6, 'rgba(255,246,220,.75)');

  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-atop';
  g.filter = `blur(${d * 0.7}px)`;
  g.drawImage(shadow, 0, 0);
  g.filter = `blur(${d * 0.25}px)`;
  g.drawImage(light, 0, 0);
  g.filter = 'none';

  let seed = 29;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) {
    const x = rand() * w, y = rand() * h, r = (0.05 + rand() * 0.14) * Math.max(w, h);
    const spot = g.createRadialGradient(x, y, 0, x, y, r);
    const tint = i % 2 ? '255,236,200' : '130,60,70';
    spot.addColorStop(0, `rgba(${tint},.11)`);
    spot.addColorStop(1, `rgba(${tint},0)`);
    g.fillStyle = spot;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  g.fillStyle = g.createPattern(grainTile(), 'repeat');
  g.fillRect(0, 0, w, h);
  g.restore();
  return canvas;
}

// Viền giấy trắng quanh hình cắt, giống thiệp dựng thật.
export function paperEdge(source, r) {
  const [white, wg] = make(source.width, source.height);
  wg.drawImage(source, 0, 0);
  wg.globalCompositeOperation = 'source-in';
  wg.fillStyle = '#fffaf0';
  wg.fillRect(0, 0, white.width, white.height);
  const [out, g] = make(source.width, source.height);
  for (let i = 0; i < 20; i++) g.drawImage(white, Math.cos((i / 20) * Math.PI * 2) * r, Math.sin((i / 20) * Math.PI * 2) * r);
  g.drawImage(source, 0, 0);
  return out;
}
