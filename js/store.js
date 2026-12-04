// Nơi lưu thiệp: server local (mặc định) hoặc ngay trong trình duyệt khi chạy bản web tĩnh.
export const STATIC = document.querySelector('meta[name="app-mode"]')?.content === 'static';

export async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(path, { ...options, headers: options.body ? { 'Content-Type': 'application/json' } : {} });
  } catch { throw new Error('Không kết nối được server. Hãy chạy lại start.bat'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Lỗi ${res.status}`);
  return data;
}

function run(mode, action) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('thiep3d-cards', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('cards', { keyPath: 'id' });
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('cards', mode);
      const req = action(tx.objectStore('cards'));
      tx.oncomplete = () => { db.close(); resolve(req.result); };
      tx.onerror = tx.onabort = () => { db.close(); reject(new Error('Trình duyệt không còn chỗ lưu')); };
    };
  });
}

const local = {
  async save(card, id) {
    const saved = { ...structuredClone(card), id: id || [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join(''), updatedAt: new Date().toISOString() };
    await run('readwrite', (s) => s.put(saved));
    return saved;
  },
  async list() { return (await run('readonly', (s) => s.getAll())).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)); },
  async get(id) {
    const card = await run('readonly', (s) => s.get(id));
    if (!card) throw new Error('Thiệp không tồn tại');
    return card;
  },
  remove: (id) => run('readwrite', (s) => s.delete(id)),
  link: () => '',
  matting: async () => false,
};

const remote = {
  save: (card, id) => api(id ? `/api/cards/${id}` : '/api/cards', { method: id ? 'PUT' : 'POST', body: JSON.stringify(card) }),
  list: () => api('/api/cards'),
  get: (id) => api(`/api/cards/${id}`),
  remove: (id) => api(`/api/cards/${id}`, { method: 'DELETE' }),
  link: (id) => `${location.origin}/c/${id}`,
  matting: async () => (await api('/api/matte')).available,
};

export const store = STATIC ? local : remote;
