// Thu lời nhắn bằng giọng nói, tối đa 60 giây.
export const MAX_SECONDS = 60;

export async function startRecording(onTick) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error('Trình duyệt này không hỗ trợ thu âm');
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => {
    throw new Error('Chưa dùng được micro. Hãy cho phép micro trong trình duyệt');
  });
  // MP4 phát được trên mọi điện thoại; WebM là phương án dự phòng.
  const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported(t));
  const recorder = new MediaRecorder(stream, { mimeType: type, audioBitsPerSecond: 64000 });
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  const started = Date.now();
  const stop = () => { if (recorder.state !== 'inactive') recorder.stop(); };
  const timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - started) / 1000);
    onTick(seconds);
    if (seconds >= MAX_SECONDS) stop();
  }, 250);
  const result = new Promise((resolve, reject) => {
    recorder.onstop = () => {
      clearInterval(timer);
      for (const t of stream.getTracks()) t.stop();
      if (Date.now() - started < 800) { reject(new Error('Đoạn thu quá ngắn')); return; }
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(new Blob(chunks, { type: type.split(';')[0] }));
    };
  });
  recorder.start();
  return { stop, result };
}
