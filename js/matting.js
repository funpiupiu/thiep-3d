// Tách người bằng MODNet (Apache-2.0) chạy trên ONNX Runtime Web (MIT), ngay trong trình duyệt.
import { canvas } from './art.js';

const RUNTIME = './vendor/ort/';
const MODEL = './vendor/modnet/model.onnx';
let session = null;

function loadRuntime() {
  return new Promise((resolve, reject) => {
    if (window.ort) return resolve(window.ort);
    const s = document.createElement('script');
    s.src = `${RUNTIME}ort.wasm.min.js`;
    s.onload = () => resolve(window.ort);
    s.onerror = () => reject(new Error('Thiếu thư viện AI, hãy chạy "npm install" rồi "npm run vendor"'));
    document.head.append(s);
  });
}

async function fetchModel(onProgress) {
  const res = await fetch(MODEL);
  if (!res.ok) throw new Error('Thiếu mô hình AI, hãy chạy "npm run vendor"');
  const total = Number(res.headers.get('content-length')) || 25888640;
  const reader = res.body.getReader();
  const chunks = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.length;
    onProgress(10 + Math.round((got / total) * 40), 'Đang nạp mô hình...');
  }
  const out = new Uint8Array(got);
  let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.length; }
  return out;
}

async function createSession(onProgress) {
  const ort = await loadRuntime();
  ort.env.wasm.wasmPaths = new URL(RUNTIME, document.baseURI).href;
  ort.env.wasm.numThreads = window.crossOriginIsolated ? Math.min(6, navigator.hardwareConcurrency || 4) : 1;
  ort.env.wasm.proxy = true;
  const model = await fetchModel(onProgress);
  onProgress(55, 'Đang khởi động AI...');
  return ort.InferenceSession.create(model, { executionProviders: ['wasm'] });
}

// Cạnh ngắn theo size, chia hết cho 32, giới hạn cạnh dài để không quá chậm.
export function inputSize(w, h, size = 512) {
  const s = Math.min(size / Math.min(w, h), (size * 2) / Math.max(w, h));
  const snap = (v) => Math.max(32, Math.round((v * s) / 32) * 32);
  return [snap(w), snap(h)];
}

// MODNet nhạy với cỡ người trong ảnh nên chạy ba cỡ và lấy phần hợp.
// Trả về mặt nạ: điểm trắng, độ đục là mức thuộc về người.
export async function matte(source, onProgress) {
  const [mask, g] = canvas(source.width, source.height);
  g.globalCompositeOperation = 'lighten';
  const scales = [256, 320, 384];
  for (const [i, size] of scales.entries()) {
    const one = await matteAt(source, onProgress, size);
    onProgress(70 + i * 9, 'Đang tách người...');
    // "lighten" trên nền đen giữ giá trị lớn nhất của từng điểm
    const [flat, fg] = canvas(mask.width, mask.height);
    fg.fillStyle = '#000';
    fg.fillRect(0, 0, flat.width, flat.height);
    fg.drawImage(one, 0, 0);
    g.drawImage(flat, 0, 0);
  }
  g.globalCompositeOperation = 'source-over';
  const img = g.getImageData(0, 0, mask.width, mask.height);
  for (let i = 0; i < img.data.length; i += 4) {
    img.data[i + 3] = img.data[i];
    img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
  }
  g.putImageData(img, 0, 0);
  return mask;
}

async function matteAt(source, onProgress, size) {
  session ??= createSession(onProgress).catch((e) => { session = null; throw e; });
  const run = await session;
  onProgress(65, 'Đang tách người...');
  const [w, h] = inputSize(source.width, source.height, size);
  const [c, g] = canvas(w, h);
  g.fillStyle = '#fff';
  g.fillRect(0, 0, w, h);
  g.imageSmoothingQuality = 'high';
  g.drawImage(source, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h).data;
  const n = w * h;
  const input = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) input[k * n + i] = px[i * 4 + k] / 127.5 - 1;
  const result = await run.run({ [run.inputNames[0]]: new window.ort.Tensor('float32', input, [1, 3, h, w]) });
  const alpha = result[run.outputNames[0]].data;
  const img = g.createImageData(w, h);
  for (let i = 0; i < n; i++) {
    img.data.fill(255, i * 4, i * 4 + 3);
    // đẩy nhẹ về hai đầu để bỏ sương mờ quanh viền
    img.data[i * 4 + 3] = Math.max(0, Math.min(1, (alpha[i] - 0.06) / 0.88)) * 255;
  }
  g.putImageData(img, 0, 0);
  const [mask, mg] = canvas(source.width, source.height);
  mg.imageSmoothingQuality = 'high';
  mg.drawImage(c, 0, 0, mask.width, mask.height);
  return mask;
}
