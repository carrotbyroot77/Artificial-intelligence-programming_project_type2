// 화면 전환과 상태 (1단계: 저장·시급 없음)
import { QUESTIONS, judge, ORDERS, STAMPS, reasonFor, pickClosing } from './judge.js';

const $ = (id) => document.getElementById(id);
const screens = { court: $('screen-court'), quiz: $('screen-quiz'), verdict: $('screen-verdict') };

const state = { item: '', price: 0, answers: [], seq: 0 };

function show(name) {
  for (const [k, el] of Object.entries(screens)) el.hidden = k !== name;
  window.scrollTo(0, 0);
}

/* ---------- 입정 ---------- */
const itemEl = $('item');
const priceEl = $('price');
const startBtn = $('btn-start');

function parsePrice(text) {
  const digits = text.replace(/,/g, '');
  if (!/^\d+$/.test(digits)) return NaN;
  return Number(digits);
}

function validate(showErrors) {
  const item = itemEl.value.trim();
  const priceText = priceEl.value.trim();
  const price = parsePrice(priceText);
  const itemOk = item.length >= 1 && item.length <= 20;
  const priceOk = Number.isInteger(price) && price >= 1 && price <= 99999999;
  if (showErrors) {
    $('item-error').textContent = itemOk ? '' : '물건 이름을 적어 주십시오';
    $('price-error').textContent = priceOk ? '' : '가격은 숫자로 적어 주십시오';
  }
  startBtn.disabled = !(itemOk && priceOk);
  return itemOk && priceOk;
}

itemEl.addEventListener('input', () => {
  validate(false);
  if (itemEl.value.trim()) $('item-error').textContent = '';
});
itemEl.addEventListener('blur', () => { if (itemEl.value !== '') validate(true); });

priceEl.addEventListener('input', () => {
  const digits = priceEl.value.replace(/\D/g, '').slice(0, 8);
  priceEl.value = digits ? Number(digits).toLocaleString('en-US') : '';
  validate(false);
  if (!startBtn.disabled || !priceEl.value) $('price-error').textContent = '';
});
priceEl.addEventListener('blur', () => { if (priceEl.value !== '') validate(true); });

$('btn-example').addEventListener('click', () => {
  itemEl.value = '무선 헤드폰';
  priceEl.value = '389,000';
  $('item-error').textContent = '';
  $('price-error').textContent = '';
  validate(false);
});

$('court-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate(true)) return;
  state.item = itemEl.value.trim();
  state.price = parsePrice(priceEl.value);
  state.answers = [];
  showQuestion();
  show('quiz');
});

/* ---------- 심문 ---------- */
function showQuestion() {
  const i = state.answers.length;
  const q = QUESTIONS[i];
  $('progress').textContent = `심문 ${i + 1}/${QUESTIONS.length}`;
  $('question').textContent = q.text;
  const box = $('options');
  box.replaceChildren();
  q.options.forEach((label, score) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', () => answer(score));
    box.append(b);
  });
}

function answer(score) {
  state.answers.push(score);
  if (state.answers.length < QUESTIONS.length) showQuestion();
  else renderVerdict();
}

$('btn-prev').addEventListener('click', () => {
  if (state.answers.length === 0) { show('court'); return; }
  state.answers.pop();
  showQuestion();
});

/* ---------- 판결 ---------- */
function renderVerdict() {
  const result = judge(state.answers);
  state.seq += 1;
  const caseNo = `${new Date().getFullYear()}지름${String(state.seq).padStart(4, '0')}`;
  const now = new Date();
  const dateText = `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일`;

  const card = $('card');
  card.replaceChildren();
  const add = (tag, cls, text, parent = card) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.textContent = text;
    parent.append(el);
    return el;
  };
  add('h2', '', '살까 말까 재판소 판결');
  add('p', 'caseno', caseNo);
  const dl = document.createElement('dl');
  card.append(dl);
  add('dt', '', '사건명', dl);
  add('dd', '', `${state.item} 구매 청구`, dl);
  add('dt', '', '청구 금액', dl);
  add('dd', '', `${state.price.toLocaleString('en-US')}원`, dl);
  add('dt', '', '주문', dl);
  add('dd', 'order', ORDERS[result.verdict], dl);
  add('dt', '', '이유', dl);
  add('dd', '', reasonFor(result), dl);
  add('p', 'closing', pickClosing(result.verdict));
  add('p', 'date', `${dateText} 선고`);
  add('div', 'stamp', STAMPS[result.verdict]);

  show('verdict');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  card.classList.remove('reveal');
  if (reduce) {
    $('announce').hidden = true;
    card.hidden = false;
    $('verdict-bar').hidden = false;
  } else {
    $('announce').hidden = false;
    card.hidden = true;
    $('verdict-bar').hidden = true;
    setTimeout(() => {
      $('announce').hidden = true;
      card.hidden = false;
      card.classList.add('reveal');
      $('verdict-bar').hidden = false;
    }, 1000);
  }
}

$('btn-again').addEventListener('click', () => {
  itemEl.value = '';
  priceEl.value = '';
  $('item-error').textContent = '';
  $('price-error').textContent = '';
  validate(false);
  show('court');
});

validate(false);
