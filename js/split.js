// Xưởng bóc tách: sửa mặt nạ bằng tay, xem các phần, tải về và đưa vào thiệp.
import { canvas } from './art.js';
import { clone, colourMask, findParts, cleanBackground, layersFromParts, frameLayer, outline, smartAdd, fillMissing, flowerBase, looksCut } from './cutout.js';

const $ = (id) => document.getElementById(id);
const COLORS = ['#ffd23c', '#4cd8ff', '#ff7ab0', '#8cf07a', '#c79bff', '#ff9a4c'];

export function download(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
}

// JPEG không có độ trong suốt nên trải ảnh lên nền sáng trước khi nén.
function toJpeg(image) {
  const [c, g] = canvas(image.width, image.height);
  g.fillStyle = '#f3e8d6';
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(image, 0, 0);
  return c.toDataURL('image/jpeg', 0.88);
}

export function openStudio({ source: photo, mask }) {
  const source = clone(photo); // bản được vẽ bù, ảnh gốc giữ nguyên
  const dialog = $('studio');
  const view = $('studio-canvas');
  view.width = source.width;
  view.height = source.height;
  view.style.transform = '';
  const g = view.getContext('2d');
  const original = clone(mask);
  const [subject, sg] = canvas(source.width, source.height);

  let lassos = [];
  let history = [];
  let parts = [];
  let skipped = [];
  let flowered = [];
  let tool = 'erase';
  let stroke = null;
  let pointer = null;
  let busy = false;
  const abort = new AbortController();
  const on = (target, type, handler) => target.addEventListener(type, handler, { signal: abort.signal });

  // Bỏ chọn được ghi nhớ theo tâm của phần, để giữ nguyên sau khi sửa mặt nạ.
  const centre = (p) => [(p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2];
  const listed = (list, p) => list.some(([x, y, kind]) => kind === p.kind && x >= p.x0 && x <= p.x1 && y >= p.y0 && y <= p.y1);
  const without = (list, p) => list.filter((mark) => !listed([mark], p));
  const isSkipped = (p) => listed(skipped, p);
  const finished = (p) => (listed(flowered, p) ? flowerBase(p.image) : p.image);
  const SMART = ['smart', 'smart-off', 'fill'];
  let zoom = { k: 1, x: 0, y: 0 };
  const fingers = new Map();
  let pinch = null;

  const brush = () => Number($('brush').value) * Math.max(source.width, source.height) / 1000 / zoom.k;

  function render() {
    g.clearRect(0, 0, view.width, view.height);
    g.globalAlpha = 0.28;
    g.drawImage(source, 0, 0);
    g.globalAlpha = 1;
    sg.globalCompositeOperation = 'copy';
    sg.drawImage(source, 0, 0);
    sg.globalCompositeOperation = 'destination-in';
    sg.drawImage(mask, 0, 0);
    g.drawImage(subject, 0, 0);

    const unit = Math.max(view.width, view.height) / 600;
    g.lineWidth = unit * 1.5;
    g.font = `700 ${unit * 14}px sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    parts.forEach((p, i) => {
      const color = COLORS[i % COLORS.length];
      g.strokeStyle = color;
      g.globalAlpha = isSkipped(p) ? 0.35 : 1;
      g.setLineDash(p.kind === 'object' ? [] : [unit * 6, unit * 4]);
      g.strokeRect(p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0);
      const [cx] = centre(p);
      g.fillStyle = color;
      g.beginPath(); g.arc(cx, p.y0 + unit * 13, unit * 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1a1208';
      g.fillText(i + 1, cx, p.y0 + unit * 13);
      g.globalAlpha = 1;
    });
    g.setLineDash([]);

    if (stroke && tool === 'frame') {
      g.strokeStyle = '#fff';
      g.lineWidth = unit * 2;
      const [a, b] = [stroke.points[0], stroke.last];
      g.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    }
    if (stroke?.points && tool === 'lasso') {
      g.strokeStyle = '#fff';
      g.lineWidth = unit * 2;
      g.beginPath();
      stroke.points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    }
    if (stroke && SMART.includes(tool)) {
      g.strokeStyle = tool === 'smart' ? 'rgba(76, 216, 255, .5)' : tool === 'smart-off' ? 'rgba(255, 90, 70, .5)' : 'rgba(255, 122, 176, .55)';
      g.lineWidth = brush();
      g.lineCap = g.lineJoin = 'round';
      g.beginPath();
      stroke.points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.lineTo(stroke.last[0] + 0.01, stroke.last[1]);
      g.stroke();
      g.lineCap = 'butt';
    }
    if (pointer && tool !== 'lasso' && tool !== 'frame') {
      g.strokeStyle = '#fff';
      g.lineWidth = unit;
      g.beginPath(); g.arc(...pointer, tool === 'cut' ? unit * 3 : brush() / 2, 0, Math.PI * 2); g.stroke();
    }
  }

  function renderList() {
    const list = $('parts');
    list.replaceChildren();
    if (!parts.length) list.append(Object.assign(document.createElement('p'), { textContent: 'Chưa có phần nào. Dùng "Khoanh vùng" hoặc "Khôi phục" để chọn.' }));
    parts.forEach((p, i) => {
      const row = document.createElement('div');
      row.className = 'part';
      row.style.borderColor = COLORS[i % COLORS.length];
      const check = Object.assign(document.createElement('input'), { type: 'checkbox', checked: !isSkipped(p) });
      check.setAttribute('aria-label', `Dùng phần ${i + 1}`);
      check.addEventListener('change', () => {
        if (check.checked) skipped = without(skipped, p);
        else skipped.push([...centre(p), p.kind]);
        render();
      });
      const thumb = Object.assign(document.createElement('img'), { src: finished(p).toDataURL(), alt: '' });
      const name = Object.assign(document.createElement('span'), { textContent: `${i + 1}. ${p.kind === 'object' ? 'Vùng khoanh' : 'Chủ thể'}` });
      if (p.kind === 'person' && !listed(flowered, p) && looksCut(p.image)) name.append(Object.assign(document.createElement('em'), { textContent: 'Có thể thiếu chân' }));
      const save = Object.assign(document.createElement('button'), { type: 'button', className: 'link', textContent: 'Tải PNG' });
      save.addEventListener('click', () => download(($('s-sticker').checked ? outline(finished(p)) : finished(p)).toDataURL('image/png'), `phan-${i + 1}.png`));
      const hide = Object.assign(document.createElement('button'), { type: 'button', className: 'link', textContent: 'Hoa che chân', title: 'Trồng bụi hoa che phần bị cắt cụt ở đáy' });
      hide.setAttribute('aria-pressed', String(listed(flowered, p)));
      hide.addEventListener('click', () => {
        flowered = listed(flowered, p) ? without(flowered, p) : [...flowered, [...centre(p), p.kind]];
        hide.setAttribute('aria-pressed', String(listed(flowered, p)));
        thumb.src = finished(p).toDataURL();
      });
      row.append(check, thumb, name, hide, save);
      list.append(row);
    });
  }

  function refresh() {
    parts = findParts(source, mask, lassos);
    renderList();
    render();
    $('undo').disabled = !history.length;
  }

  function remember() {
    history.push({ mask: clone(mask), source: tool === 'fill' ? clone(source) : null, lassos: [...lassos] });
    if (history.length > 15) history.shift();
  }

  function restore(state) {
    const mg = mask.getContext('2d');
    mg.globalCompositeOperation = 'copy';
    mg.drawImage(state.mask, 0, 0);
    mg.globalCompositeOperation = 'source-over';
    lassos = state.lassos;
    if (state.source) {
      const pg = source.getContext('2d');
      pg.globalCompositeOperation = 'copy';
      pg.drawImage(state.source, 0, 0);
      pg.globalCompositeOperation = 'source-over';
    }
  }

  function paint(from, to) {
    const mg = mask.getContext('2d');
    mg.globalCompositeOperation = tool === 'restore' ? 'source-over' : 'destination-out';
    mg.strokeStyle = '#fff';
    mg.lineCap = 'round';
    mg.lineWidth = tool === 'cut' ? Math.max(5, Math.max(source.width, source.height) / 220) : brush();
    mg.beginPath();
    mg.moveTo(...from);
    mg.lineTo(to[0] + 0.01, to[1]);
    mg.stroke();
    mg.globalCompositeOperation = 'source-over';
  }

  const point = (e) => {
    const r = view.getBoundingClientRect();
    return [(e.clientX - r.left) * view.width / r.width, (e.clientY - r.top) * view.height / r.height];
  };

  // Phóng to quanh một điểm màn hình; không cho ảnh trôi khỏi khung.
  const wrap = view.parentElement;
  function applyZoom() {
    const w = view.offsetWidth, h = view.offsetHeight;
    zoom.x = Math.min(0, Math.max(w * (1 - zoom.k), zoom.x));
    zoom.y = Math.min(0, Math.max(h * (1 - zoom.k), zoom.y));
    view.style.transform = zoom.k > 1 ? `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.k})` : '';
    $('zoom-fit').disabled = zoom.k <= 1;
  }
  function zoomAt(k, cx, cy) {
    const r = view.getBoundingClientRect();
    const next = Math.min(8, Math.max(1, k));
    zoom.x += (cx - r.left) * (1 - next / zoom.k);
    zoom.y += (cy - r.top) * (1 - next / zoom.k);
    zoom.k = next;
    applyZoom();
    render();
  }
  const step = (f) => { const r = wrap.getBoundingClientRect(); zoomAt(zoom.k * f, r.left + r.width / 2, r.top + r.height / 2); };
  on($('zoom-in'), 'click', () => step(1.6));
  on($('zoom-out'), 'click', () => step(1 / 1.6));
  on($('zoom-fit'), 'click', () => { zoom = { k: 1, x: 0, y: 0 }; applyZoom(); render(); });
  wrap.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomAt(zoom.k * Math.exp(-e.deltaY / 400), e.clientX, e.clientY);
  }, { signal: abort.signal, passive: false });
  const spread = () => {
    const [a, b] = [...fingers.values()];
    return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.max(10, Math.hypot(a[0] - b[0], a[1] - b[1])) };
  };

  on(view, 'pointerdown', (e) => {
    if (busy) return;
    view.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (e.button === 1) { pinch = { pan: [e.clientX, e.clientY] }; e.preventDefault(); return; }
    if (fingers.size === 2) {
      // ngón thứ hai chạm xuống: bỏ nét vừa chớm, chuyển sang phóng to và kéo
      if (stroke) { stroke = null; restore(history.pop()); }
      pinch = spread();
      pointer = null;
      render();
      return;
    }
    if (fingers.size > 1 || pinch) return;
    const p = point(e);
    remember();
    stroke = { last: p, points: [p] };
    if (!['lasso', 'frame', ...SMART].includes(tool)) paint(p, p);
    render();
  });
  on(view, 'pointermove', (e) => {
    if (busy) return;
    if (fingers.has(e.pointerId)) fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch?.pan) {
      zoom.x += e.clientX - pinch.pan[0];
      zoom.y += e.clientY - pinch.pan[1];
      pinch.pan = [e.clientX, e.clientY];
      applyZoom();
      return;
    }
    if (pinch) {
      if (fingers.size !== 2) return;
      const now = spread();
      zoom.x += now.x - pinch.x;
      zoom.y += now.y - pinch.y;
      applyZoom();
      zoomAt(zoom.k * now.d / pinch.d, now.x, now.y);
      pinch = now;
      return;
    }
    pointer = point(e);
    if (stroke) {
      if (tool === 'lasso' || SMART.includes(tool)) stroke.points.push(pointer);
      else if (tool !== 'frame') paint(stroke.last, pointer);
      stroke.last = pointer;
    }
    render();
  });
  on(view, 'pointerleave', () => { pointer = null; render(); });
  // Tách lại theo màu trong khung vừa kéo, phần ngoài khung giữ nguyên.
  async function frameCut(a, b) {
    const x0 = Math.max(0, Math.min(a[0], b[0])), y0 = Math.max(0, Math.min(a[1], b[1]));
    const x1 = Math.min(source.width, Math.max(a[0], b[0])), y1 = Math.min(source.height, Math.max(a[1], b[1]));
    if (x1 - x0 < 20 || y1 - y0 < 20) { history.pop(); return; }
    busy = true;
    $('studio-state').textContent = 'Đang tách trong khung...';
    try {
      const cut = await colourMask(source, [x0, y0, x1, y1]);
      const mg = mask.getContext('2d');
      mg.clearRect(x0, y0, x1 - x0, y1 - y0);
      mg.drawImage(cut, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
      $('studio-state').textContent = '';
    } catch (e) {
      history.pop();
      $('studio-state').textContent = e.message;
    } finally { busy = false; }
  }

  // Chạy công cụ nặng, lỗi thì trả lại như cũ. Không cho đóng giữa chừng ghi dở.
  async function heavy(text, job) {
    busy = true;
    for (const id of ['undo', 'reset-mask', 'studio-apply']) $(id).disabled = true;
    $('studio-state').textContent = text;
    try { await job(); $('studio-state').textContent = ''; } catch (e) {
      history.pop();
      $('studio-state').textContent = e.message;
    } finally {
      busy = false;
      for (const id of ['undo', 'reset-mask', 'studio-apply']) $(id).disabled = false;
    }
  }

  const finish = async (e) => {
    fingers.delete(e.pointerId);
    if (pinch) { if (!fingers.size) pinch = null; return; }
    if (!stroke || busy) return;
    const { points, last } = stroke;
    if (SMART.includes(tool)) {
      const size = brush();
      if (tool !== 'fill') await heavy('Đang bám theo mép...', () => smartAdd(source, mask, points, size, tool === 'smart-off'));
      else await heavy('Đang vẽ bù phần bị che...', () => fillMissing(source, mask, points, size));
      stroke = null;
      if (!abort.signal.aborted) refresh();
      return;
    }
    stroke = null;
    if (tool === 'frame') { await frameCut(points[0], last); if (!abort.signal.aborted) refresh(); return; }
    if (tool === 'lasso') {
      const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
      const tooSmall = points.length < 3 || Math.max(...xs) - Math.min(...xs) < 12 || Math.max(...ys) - Math.min(...ys) < 12;
      if (tooSmall || lassos.length >= 8) history.pop();
      else lassos = [...lassos, points];
    }
    refresh();
  };
  on(view, 'pointerup', finish);
  on(view, 'pointercancel', finish);

  const pickTool = (name) => {
    tool = name;
    for (const b of $('tools').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.tool === name));
  };
  for (const b of $('tools').querySelectorAll('button')) on(b, 'click', () => pickTool(b.dataset.tool));
  on($('undo'), 'click', () => { const state = history.pop(); if (state) { restore(state); refresh(); } });
  on($('reset-mask'), 'click', () => { tool === 'fill' ? remember() : history.push({ mask: clone(mask), source: clone(source), lassos: [...lassos] }); restore({ mask: original, source: photo, lassos: [] }); skipped = []; flowered = []; refresh(); });
  on($('dl-original'), 'click', () => download(photo.toDataURL('image/png'), 'anh-goc.png'));
  on($('dl-background'), 'click', () => download(cleanBackground(photo, mask, lassos).toDataURL('image/png'), 'nen-da-xoa.png'));
  on($('dl-all'), 'click', async () => {
    for (const [i, p] of parts.entries()) {
      download(finished(p).toDataURL('image/png'), `phan-${i + 1}.png`);
      await new Promise((r) => setTimeout(r, 350));
    }
  });

  return new Promise((resolve) => {
    let result = null;
    on($('studio-apply'), 'click', () => {
      const layers = layersFromParts(parts.filter((p) => !isSkipped(p)).map((p) => ({ ...p, image: finished(p) })), $('s-sticker').checked);
      if ($('s-frame').checked) layers.push(frameLayer(photo));
      const mode = $('s-backdrop').value;
      const backdrop = mode === 'none' ? '' : toJpeg(mode === 'original' ? photo : cleanBackground(photo, mask, lassos));
      result = { layers, backdrop };
      dialog.close();
    });
    on($('studio-cancel'), 'click', () => dialog.close());
    on(dialog, 'close', () => { abort.abort(); resolve(result); });
    $('s-backdrop').value = 'none';
    $('s-frame').checked = false;
    $('studio-state').textContent = '';
    pickTool('erase');
    applyZoom();
    dialog.showModal();
    refresh();
  });
}
