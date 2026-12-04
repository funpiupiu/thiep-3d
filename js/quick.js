// Làm nhanh: vài câu hỏi, ra ngay một tấm thiệp trọn vẹn đúng xưng hô.
import { OCCASIONS } from './occasions.js';
import { THEMES } from './themes.js';
import { RELATIONS, TONES, compose, secretFor, coverFor, lightFor, guessCall } from './compose.js';
import { el } from './util.js';

const $ = (id) => document.getElementById(id);

export function createQuick({ onDone }) {
  const dialog = $('quick');
  const pick = { relation: RELATIONS[1], occasion: 'family', tone: 'warm', theme: '', at: 0 };
  let typed = false; // người dùng tự sửa lời thì không ghi đè

  function chips(box, entries, current, choose) {
    box.replaceChildren(...entries.map(([key, name]) => {
      const b = el('button', { type: 'button', textContent: name });
      b.setAttribute('aria-pressed', String(key === current));
      b.addEventListener('click', () => { choose(key); });
      return b;
    }));
  }
  const focusBack = (box, index) => box.children[index]?.focus({ preventScroll: true });

  function words() {
    const list = compose({ occasion: pick.occasion, tone: pick.tone, you: $('q-you').value, me: $('q-me').value, memory: $('q-memory').value });
    return list[pick.at % list.length];
  }
  function renderWords() { if (!typed) $('q-message').value = words(); }

  function render() {
    chips($('q-relation'), RELATIONS.map((r) => [r.id, r.name]), pick.relation.id, (id) => {
      pick.relation = RELATIONS.find((r) => r.id === id);
      $('q-you').value = (!called && guessCall($('q-to').value)) || pick.relation.you;
      $('q-me').value = pick.relation.me;
      setOccasion(pick.relation.occasions[0]);
      pick.at = 0;
      typed = false;
      render();
      focusBack($('q-relation'), RELATIONS.indexOf(pick.relation));
    });
    const occasions = OCCASIONS.filter((o) => pick.relation.occasions.includes(o.id));
    chips($('q-occasion'), occasions.map((o) => [o.id, o.name]), pick.occasion, (id) => { setOccasion(id); typed = false; render(); focusBack($('q-occasion'), occasions.findIndex((o) => o.id === id)); });
    chips($('q-tone'), TONES, pick.tone, (id) => { pick.tone = id; pick.at = 0; typed = false; render(); focusBack($('q-tone'), TONES.findIndex((t) => t[0] === id)); });
    const themes = scenes();
    $('q-themes').replaceChildren(...themes.map((id) => {
      const b = el('button', { type: 'button' }, el('img', { src: `./thumbs/${id}.jpg`, alt: '', loading: 'lazy' }), el('span', { textContent: THEMES[id].name }));
      b.setAttribute('aria-pressed', String(id === pick.theme));
      b.addEventListener('click', () => { pick.theme = id; render(); focusBack($('q-themes'), themes.indexOf(id)); });
      return b;
    }));
    renderWords();
  }
  // sinh nhật người lớn: hoa và phong cảnh hợp hơn đu quay
  function scenes() {
    if (pick.occasion === 'birthday' && !['kid', 'friend'].includes(pick.relation.id)) return ['bouquet', 'sakura', 'cakePink', 'dalat'];
    return OCCASIONS.find((o) => o.id === pick.occasion).themes.slice(0, 4);
  }
  function setOccasion(id) {
    pick.occasion = id;
    pick.at = 0;
    pick.theme = scenes()[0];
  }

  for (const id of ['q-you', 'q-me', 'q-memory']) $(id).addEventListener('input', renderWords);
  let called = false; // tự sửa cách gọi rồi thì không đoán nữa
  $('q-you').addEventListener('input', () => { called = true; });
  $('q-to').addEventListener('input', () => {
    const guess = guessCall($('q-to').value);
    if (called || !guess) return;
    $('q-you').value = guess;
    renderWords();
  });
  $('q-message').addEventListener('input', () => { typed = true; });
  $('q-again').addEventListener('click', () => { pick.at++; typed = false; renderWords(); });
  $('q-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const to = $('q-to').value.trim();
    const from = $('q-from').value.trim();
    if (!to) { $('q-to').focus(); return; }
    const name = THEMES[pick.theme].defaults;
    dialog.close();
    onDone({
      theme: pick.theme, light: lightFor(pick.occasion), to, title: `Gửi ${to}`.slice(0, 60), cover: coverFor(pick.occasion, $('q-you').value) || name.cover,
      message: $('q-message').value.trim() || words(), signature: from || name.signature,
      secret: secretFor(pick.occasion, $('q-you').value, $('q-me').value),
    });
  });

  return {
    open(to = '', hint = {}) {
      typed = false;
      const rel = RELATIONS.find((r) => r.id === hint.relation);
      if (rel) { pick.relation = rel; $('q-you').value = ''; $('q-me').value = ''; }
      if (hint.occasion && pick.relation.occasions.includes(hint.occasion)) pick.occasion = hint.occasion;
      if (to) { $('q-to').value = to.slice(0, 40); $('q-you').value = guessCall(to); }
      setOccasion(pick.relation.occasions.includes(pick.occasion) ? pick.occasion : pick.relation.occasions[0]);
      $('q-you').value ||= pick.relation.you;
      $('q-me').value ||= pick.relation.me;
      render();
      dialog.showModal();
      $('q-to').focus();
    },
  };
}
