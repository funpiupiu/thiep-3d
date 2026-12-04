// Nghe hơi thổi vào micro để thổi nến. Không ghi âm, không gửi đi đâu; tắt micro ngay khi xong.
export const canBreathe = () => Boolean(navigator.mediaDevices?.getUserMedia && (window.AudioContext || window.webkitAudioContext));

// Hơi thổi: tiếng ồn mạnh, dồn ở tần số thấp. Nền phòng được đo rồi trừ đi.
export function blowing(bins, floor) {
  let low = 0, high = 0;
  const cut = Math.max(4, Math.floor(bins.length * 0.06)), top = Math.floor(bins.length * 0.5);
  for (let i = 1; i < cut; i++) low += bins[i];
  for (let i = cut; i < top; i++) high += bins[i];
  low /= cut - 1;
  high /= top - cut;
  return { level: low, on: low > Math.max(120, floor + 45) && low > high * 1.15 };
}

export async function listenBreath(onChange) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  await ctx.resume().catch(() => {});
  const node = ctx.createAnalyser();
  node.fftSize = 1024;
  node.smoothingTimeConstant = 0.4;
  ctx.createMediaStreamSource(stream).connect(node);
  const bins = new Uint8Array(node.frequencyBinCount);
  let floor = 0, seen = 0, streak = 0, on = false;
  const timer = setInterval(() => {
    node.getByteFrequencyData(bins);
    const r = blowing(bins, floor);
    // nửa giây đầu đo tiếng nền (nhạc, quạt) nhưng không để quá cao
    if (seen++ < 10) { floor = Math.max(floor, Math.min(110, r.level)); return; }
    streak = r.on ? streak + 1 : Math.max(0, streak - 1);
    const next = streak >= 2;
    if (next !== on) { on = next; onChange(on); }
    streak = Math.min(streak, 4);
  }, 50);
  return function stop() {
    clearInterval(timer);
    for (const t of stream.getTracks()) t.stop();
    ctx.close().catch(() => {});
  };
}
