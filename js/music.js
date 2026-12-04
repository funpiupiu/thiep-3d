// Nhạc hộp tạo bằng WebAudio. 0 là nốt nghỉ; beat là số bước mỗi nốt trầm.
// drum: mỗi ký tự một bước – x trống cái, c chũm chọe, j chuông lục lạc, . nghỉ.
// Giai điệu tự sáng tác, trừ hai bài Giáng Sinh cổ đã thuộc phạm vi công cộng (ghi rõ bên dưới).
export const TUNES = {
  box: { name: 'Hộp nhạc', step: 0.27, beat: 4, melody: [72, 0, 76, 79, 83, 0, 81, 79, 76, 0, 74, 72, 74, 0, 0, 0, 74, 0, 77, 81, 84, 0, 83, 81, 79, 0, 76, 74, 72, 0, 0, 0], bass: [48, 55, 52, 55, 53, 57, 50, 55] },
  waltz: { name: 'Điệu van', step: 0.24, beat: 3, melody: [76, 0, 79, 81, 0, 79, 76, 0, 72, 74, 0, 0, 74, 0, 77, 79, 0, 77, 74, 0, 71, 72, 0, 0, 81, 0, 84, 83, 0, 81, 79, 0, 76, 77, 0, 0, 79, 0, 77, 76, 0, 74, 72, 0, 0, 0, 0, 0], bass: [48, 52, 53, 50, 55, 47, 48, 48, 53, 57, 52, 53, 55, 50, 48, 48] },
  spring: { name: 'Ngày xuân', step: 0.19, beat: 4, melody: [74, 76, 79, 0, 81, 79, 76, 0, 74, 0, 76, 79, 81, 0, 0, 0, 84, 81, 79, 0, 81, 84, 86, 0, 81, 0, 79, 76, 74, 0, 0, 0, 79, 81, 84, 0, 86, 84, 81, 0, 79, 76, 74, 0, 72, 0, 74, 0], bass: [50, 57, 50, 55, 53, 57, 50, 57, 55, 59, 48, 50] },
  lullaby: { name: 'Êm dịu', step: 0.36, beat: 4, melody: [79, 0, 76, 0, 77, 0, 74, 0, 76, 0, 72, 0, 74, 0, 0, 0, 72, 0, 76, 0, 79, 0, 84, 0, 83, 0, 79, 0, 81, 0, 0, 0, 77, 0, 81, 0, 79, 0, 76, 0, 74, 0, 71, 0, 72, 0, 0, 0], bass: [48, 53, 52, 55, 48, 52, 57, 53, 53, 48, 55, 48] },
  jingle: { name: 'Leng keng Noel', step: 0.2, beat: 4, melody: [76, 0, 76, 0, 76, 0, 0, 0, 76, 0, 76, 0, 76, 0, 0, 0, 76, 0, 79, 0, 72, 0, 0, 74, 76, 0, 0, 0, 0, 0, 0, 0, 77, 0, 77, 0, 77, 0, 0, 77, 77, 0, 76, 0, 76, 0, 76, 76, 76, 0, 74, 0, 74, 0, 76, 0, 74, 0, 0, 0, 79, 0, 0, 0, 76, 0, 76, 0, 76, 0, 0, 0, 76, 0, 76, 0, 76, 0, 0, 0, 76, 0, 79, 0, 72, 0, 0, 74, 76, 0, 0, 0, 0, 0, 0, 0, 77, 0, 77, 0, 77, 0, 0, 77, 77, 0, 76, 0, 76, 0, 76, 76, 79, 0, 79, 0, 77, 0, 74, 0, 72, 0, 0, 0, 0, 0, 0, 0], bass: [48, 55, 48, 55, 48, 53, 48, 55, 53, 48, 48, 55, 50, 55, 55, 50, 48, 55, 48, 55, 48, 53, 48, 55, 53, 48, 48, 55, 55, 50, 48, 48], drum: 'j.j.j.j.' },
  // Jingle Bells (James Lord Pierpont, 1857), phạm vi công cộng.
  silent: { name: 'Đêm yên bình', step: 0.24, beat: 6, melody: [79, 0, 0, 81, 79, 0, 76, 0, 0, 0, 0, 0, 79, 0, 0, 81, 79, 0, 76, 0, 0, 0, 0, 0, 86, 0, 0, 0, 86, 0, 83, 0, 0, 0, 0, 0, 84, 0, 0, 0, 84, 0, 79, 0, 0, 0, 0, 0, 81, 0, 0, 0, 81, 0, 84, 0, 0, 83, 81, 0, 79, 0, 0, 81, 79, 0, 76, 0, 0, 0, 0, 0, 81, 0, 0, 0, 81, 0, 84, 0, 0, 83, 81, 0, 79, 0, 0, 81, 79, 0, 76, 0, 0, 0, 0, 0, 86, 0, 0, 0, 86, 0, 89, 0, 0, 86, 83, 0, 84, 0, 0, 0, 0, 0, 88, 0, 0, 0, 0, 0, 84, 0, 0, 79, 76, 0, 79, 0, 0, 77, 74, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], bass: [48, 48, 48, 48, 43, 43, 48, 48, 53, 53, 48, 48, 53, 53, 48, 48, 43, 43, 48, 48, 48, 43, 48, 48] },
  // Silent Night (Franz Xaver Gruber, 1818), phạm vi công cộng.
  tetXuan: { name: 'Hoa xuân', step: 0.18, beat: 4, melody: [72, 0, 74, 76, 79, 0, 76, 74, 72, 0, 69, 0, 72, 0, 0, 0, 74, 0, 76, 79, 81, 0, 79, 76, 79, 0, 0, 0, 0, 0, 0, 0, 84, 0, 81, 79, 81, 0, 79, 76, 74, 0, 76, 0, 79, 0, 0, 0, 76, 0, 74, 72, 69, 0, 72, 74, 72, 0, 0, 0, 0, 0, 0, 0], bass: [48, 55, 45, 52, 50, 55, 48, 55, 53, 48, 50, 55, 45, 52, 48, 48], drum: 'x.......x...x...' },
  tetLan: { name: 'Trống lân', step: 0.16, beat: 8, melody: [79, 0, 79, 81, 84, 0, 81, 79, 76, 0, 79, 0, 76, 74, 72, 0, 74, 0, 74, 76, 79, 0, 76, 74, 72, 0, 69, 0, 72, 0, 0, 0, 84, 0, 84, 0, 81, 79, 81, 0, 79, 0, 76, 79, 81, 0, 0, 0, 79, 0, 76, 74, 72, 0, 74, 76, 72, 0, 0, 0, 72, 0, 0, 0], bass: [48, 43, 50, 48, 53, 48, 43, 48], drum: 'x.x.c...x.x.c...x.x.c.x.x.x.c...' },
  none: { name: 'Không nhạc' },
};

let tune = TUNES.box;
let ctx = null;
let out = null;
let fx = null;
let timer = null;
let step = 0;
let nextTime = 0;

function tone(note, time, length, volume, type, to = out) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
  osc.connect(gain).connect(to);
  osc.start(time);
  osc.stop(time + length + 0.05);
}

function schedule() {
  while (nextTime < ctx.currentTime + 0.4) {
    const note = tune.melody[step % tune.melody.length];
    if (note) {
      tone(note, nextTime, 1.5, 0.13, 'sine');
      tone(note + 12, nextTime, 0.7, 0.03, 'triangle');
    }
    if (step % tune.beat === 0) tone(tune.bass[(step / tune.beat) % tune.bass.length], nextTime, 1.6, 0.07, 'sine');
    const hit = tune.drum?.[step % tune.drum.length];
    if (hit && hit !== '.') DRUMS[hit](nextTime);
    step++;
    nextTime += tune.step;
  }
}

function setup() {
  if (ctx) return;
  ctx = new AudioContext();
  out = ctx.createGain();
  fx = ctx.createGain();
  fx.connect(ctx.destination);
  const delay = ctx.createDelay();
  const feedback = ctx.createGain();
  delay.delayTime.value = 0.29;
  feedback.gain.value = 0.28;
  out.connect(ctx.destination);
  out.connect(delay).connect(feedback).connect(delay);
  feedback.connect(ctx.destination);
}

export const isPlaying = () => Boolean(timer);

export function setMusic(on) {
  if (on === isPlaying()) return;
  if (!on) {
    clearInterval(timer);
    timer = null;
    fade(0, 0.5);
    return;
  }
  if (!tune.melody) return;
  setup();
  ctx.resume();
  fade(1, 1.4);
  step = 0;
  nextTime = ctx.currentTime + 0.06;
  schedule();
  timer = setInterval(schedule, 120);
}

export function setTune(id) {
  const next = TUNES[id] || TUNES.box;
  if (next === tune) return;
  const playing = isPlaying();
  setMusic(false);
  tune = next;
  if (playing) setMusic(true);
}

// Nhạc lớn nhỏ dần, không ngắt đột ngột.
function fade(level, seconds) {
  const t = ctx.currentTime;
  out.gain.cancelScheduledValues(t);
  out.gain.setValueAtTime(out.gain.value, t);
  out.gain.setTargetAtTime(level, t, seconds / 4);
}
export function duck(level, seconds = 1.2) { if (isPlaying()) fade(level, seconds); }

// Tiếng giấy, sáp, hơi thổi: tiếng ồn lọc dải, không dùng tệp âm thanh.
let noise = null;
function hiss(time, length, from, to, volume) {
  if (!noise) {
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = ctx.createBufferSource();
  const band = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  src.buffer = noise;
  src.loop = true;
  band.type = 'bandpass';
  band.Q.value = 0.8;
  band.frequency.setValueAtTime(from, time);
  band.frequency.exponentialRampToValueAtTime(to, time + length);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + length * 0.3);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
  src.connect(band).connect(gain).connect(fx);
  src.start(time, Math.random());
  src.stop(time + length + 0.05);
}
// Trống, chũm chọe, lục lạc cho nhạc nền: đi qua out nên lớn nhỏ cùng nhạc.
function kick(t, from = 120, volume = 0.32) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.22);
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
  osc.connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + 0.35);
}
function metal(t, length, volume) {
  for (const f of [540, 813, 1187, 1620]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = f;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }
}
const DRUMS = {
  x: (t) => kick(t),
  c: (t) => metal(t, 0.35, 0.012),
  j: (t) => { for (let i = 0; i < 3; i++) tone(100 + i * 2, t + i * 0.025, 0.18, 0.012, 'triangle'); },
};
const SOUNDS = {
  seal: (t) => { hiss(t, 0.09, 1800, 700, 0.3); hiss(t + 0.06, 0.12, 3200, 1500, 0.12); },
  paper: (t) => { for (let i = 0; i < 4; i++) hiss(t + i * 0.13 + Math.random() * 0.05, 0.22, 1600 + i * 500, 3800 + Math.random() * 1500, 0.05); },
  rise: (t) => { for (let i = 0; i < 7; i++) hiss(t + i * 0.3 + Math.random() * 0.12, 0.3, 1200 + i * 250, 3000 + i * 250, 0.035); },
  blow: (t) => hiss(t, 0.9, 500, 1400, 0.16),
  glow: (t) => { [72, 76, 79, 84].forEach((n, i) => tone(n, t + i * 0.11, 2.2, 0.06, 'sine', fx)); },
  // chuông nhà thờ: ba hồi, mỗi hồi gồm các hoạ âm lệch như chuông đồng
  bell: (t) => { for (let k = 0; k < 3; k++) for (const [n, v] of [[67, 0.09], [79, 0.05], [82.9, 0.03], [86, 0.025], [91, 0.015]]) tone(n, t + k * 0.9, 3.2, v, 'sine', fx); },
  // lục lạc xe tuần lộc
  sleigh: (t) => { for (let i = 0; i < 10; i++) { const at = t + i * 0.07 + Math.random() * 0.02; tone(98 + Math.random() * 4, at, 0.25, 0.02, 'triangle', fx); tone(105, at, 0.12, 0.012, 'sine', fx); } },
  // lửa lò sưởi lách tách
  crackle: (t) => { for (let i = 0; i < 9; i++) hiss(t + Math.random() * 0.9, 0.03 + Math.random() * 0.04, 2400 + Math.random() * 3000, 900, 0.14); },
  // đèn cây thông lấp lánh
  twinkle: (t) => { [88, 91, 95, 100, 96].forEach((n, i) => tone(n, t + i * 0.08, 0.8, 0.035, 'sine', fx)); },
  // trống lân
  drum: (t) => { kickFx(t); kickFx(t + 0.2); metalFx(t + 0.42); },
};
function kickFx(t) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(130, t);
  osc.frequency.exponentialRampToValueAtTime(45, t + 0.25);
  gain.gain.setValueAtTime(0.4, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
  osc.connect(gain).connect(fx);
  osc.start(t);
  osc.stop(t + 0.4);
}
function metalFx(t) { for (const f of [540, 813, 1187, 1620]) tone(12 * Math.log2(f / 440) + 69, t, 0.4, 0.012, 'square', fx); }
// Chỉ kêu khi người nghe đang bật tiếng.
export function sound(name, delay = 0) {
  if (isPlaying() && SOUNDS[name]) SOUNDS[name](ctx.currentTime + 0.02 + delay);
}

// Tiếng gảy khi chạm vào vật; mỗi lần một nốt cao hơn. Chỉ kêu khi đang bật nhạc.
const PLUCK = [72, 74, 76, 79, 81, 84, 86, 88];
export function pluck(i) {
  if (!isPlaying()) return;
  tone(PLUCK[i % PLUCK.length], ctx.currentTime + 0.01, 0.9, 0.16, 'triangle');
}

// Luồng âm thanh để ghép vào video.
export function musicStream() {
  setup();
  const dest = ctx.createMediaStreamDestination();
  out.connect(dest);
  fx.connect(dest);
  return dest.stream;
}

// Đoạn giọng nói phát qua cùng luồng âm thanh để ghép vào video.
export async function loadClip(src) {
  setup();
  const buffer = await ctx.decodeAudioData(await (await fetch(src)).arrayBuffer());
  let node = null;
  return {
    duration: buffer.duration,
    play() { node = ctx.createBufferSource(); node.buffer = buffer; node.connect(fx); node.start(); },
    stop() { try { node?.stop(); } catch { /* đã dừng */ } },
  };
}
