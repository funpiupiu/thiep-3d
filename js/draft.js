// Bản nháp tự lưu trong IndexedDB (ảnh có thể lớn hơn giới hạn localStorage).
function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('thiep3d', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('draft');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run(mode, action) {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('draft', mode);
      const req = action(tx.objectStore('draft'));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
    });
  } finally { db.close(); }
}

export const loadDraft = () => run('readonly', (s) => s.get('current')).catch(() => null);
export const saveDraft = (draft) => run('readwrite', (s) => s.put(draft, 'current')).catch(() => {});

// Lịch sử hoàn tác: ảnh dùng chung chuỗi nên mỗi bước rất nhẹ.
const copy = (card) => ({ ...card, layers: card.layers.map((l) => ({ ...l })), guests: (card.guests || []).map((g) => ({ ...g })), memories: (card.memories || []).map((m) => ({ ...m })), tweaks: Object.fromEntries(Object.entries(card.tweaks).map(([k, t]) => [k, { ...t }])) });
export function createHistory(initial) {
  let past = [];
  let future = [];
  let present = copy(initial);
  return {
    push(card) { past.push(present); if (past.length > 60) past.shift(); present = copy(card); future = []; },
    reset(card) { past = []; future = []; present = copy(card); },
    undo() { if (!past.length) return null; future.push(present); present = past.pop(); return copy(present); },
    redo() { if (!future.length) return null; past.push(present); present = future.pop(); return copy(present); },
    // Sau khi lưu, ảnh đổi từ data URL sang tệp: cập nhật mọi bước để không tải lại ảnh cũ.
    remap(map) {
      for (const c of [...past, present, ...future]) {
        c.backdrop = map.get(c.backdrop) || c.backdrop;
        c.giftImage = map.get(c.giftImage) || c.giftImage;
        c.voice = map.get(c.voice) || c.voice;
        for (const m of c.memories || []) m.src = map.get(m.src) || m.src;
        for (const l of c.layers) l.src = map.get(l.src) || l.src;
      }
    },
    get canUndo() { return past.length > 0; },
    get canRedo() { return future.length > 0; },
  };
}
