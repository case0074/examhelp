import { questions as allQuestions } from './questions';
import type { Question, ExamState } from './types';

// ─── State ───────────────────────────────────────────────────────────────────

const state: ExamState = {
  questions: [...allQuestions],
  currentIndex: 0,
  answers: new Map(),
  shuffled: false,
  filterTopic: null,
};

// Derived: filtered + optionally shuffled list
let activeQuestions: Question[] = [...allQuestions];

function rebuild(): void {
  const base =
    state.filterTopic === null
      ? [...allQuestions]
      : allQuestions.filter(
          (q) => q.topic === state.filterTopic || (state.filterTopic === 0 && q.topic === 0)
        );
  if (state.shuffled) {
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
  }
  activeQuestions = base;
  // reset to start but keep answers
  state.currentIndex = 0;
}

function currentQuestion(): Question {
  return activeQuestions[state.currentIndex];
}

// ─── DOM helpers ─────────────────────────────────────────────────────────────

function el<T extends HTMLElement>(selector: string): T {
  return document.querySelector<T>(selector)!;
}

// ─── Render ──────────────────────────────────────────────────────────────────

function render(): void {
  renderHeader();
  renderTopicFilter();
  renderCard();
  renderNav();
}

function renderHeader(): void {
  const total = activeQuestions.length;
  const answered = activeQuestions.filter((q) => state.answers.has(q.id)).length;
  const correct = activeQuestions.filter((q) => {
    const ans = state.answers.get(q.id);
    return ans !== undefined && ans === q.correctIndex;
  }).length;

  el('#score-answered').textContent = String(answered);
  el('#score-correct').textContent = String(correct);
  el('#score-total').textContent = String(total);
  el('#score-pct').textContent =
    answered > 0 ? `${Math.round((correct / answered) * 100)}%` : '—';

  // Progress bar: fraction of questions navigated (current position)
  const pct = total > 1 ? Math.round((state.currentIndex / (total - 1)) * 100) : 100;
  el<HTMLElement>('#progress-fill').style.width = `${pct}%`;
}

function renderTopicFilter(): void {
  const select = el<HTMLSelectElement>('#topic-select');
  // only build once
  if (select.dataset.built === '1') return;
  select.dataset.built = '1';

  const topics: { value: number; label: string }[] = [
    { value: -1, label: 'All Topics' },
    { value: 1, label: 'T1 – Intro to HCI' },
    { value: 2, label: 'T2 – History & Key People' },
    { value: 3, label: 'T3 – Human Capabilities / MHP' },
    { value: 4, label: 'T4 – Task Analysis' },
    { value: 5, label: 'T5 – Five Design Sheets' },
    { value: 6, label: 'T6 – Design Principles & Guidelines' },
    { value: 7, label: 'T7 – Dialogue Design' },
    { value: 8, label: 'T8 – Cognitive Processes & Principles' },
    { value: 9, label: 'T9 – User Modeling / GOMS / KLM / Laws' },
    { value: 10, label: 'T10 – Case Studies' },
    { value: 11, label: 'T11 – Errors, Slips & Documentation' },
    { value: 12, label: 'T12 – Evaluation & Experiments' },
    { value: 13, label: 'T13 – Data Visualization' },
    { value: 14, label: 'T14 – Advanced UX' },
    { value: 0, label: 'Cross-Topic Synthesis' },
  ];

  topics.forEach(({ value, label }) => {
    const opt = document.createElement('option');
    opt.value = String(value);
    opt.textContent = label;
    select.appendChild(opt);
  });
}

function renderCard(): void {
  const q = currentQuestion();
  const answered = state.answers.has(q.id);
  const chosenIdx = state.answers.get(q.id);

  const idx = state.currentIndex;
  const total = activeQuestions.length;

  el('#question-counter').textContent = `Question ${idx + 1} of ${total}`;
  el('#topic-badge').textContent = q.topicName;
  el('#type-badge').textContent = q.type === 'tf' ? 'True / False' : 'Multiple Choice';
  el('#question-text').textContent = q.text;

  const optContainer = el('#options-container');
  optContainer.innerHTML = '';

  q.options.forEach((optText, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = optText;

    if (answered) {
      btn.disabled = true;
      if (i === q.correctIndex) {
        btn.classList.add('correct');
      } else if (i === chosenIdx) {
        btn.classList.add('wrong');
      } else {
        btn.classList.add('dim');
      }
    }

    btn.addEventListener('click', () => handleAnswer(q, i));
    optContainer.appendChild(btn);
  });

  const explBox = el('#explanation-box');
  if (answered) {
    const wasCorrect = chosenIdx === q.correctIndex;
    explBox.className = 'explanation-box ' + (wasCorrect ? 'correct-bg' : 'wrong-bg');
    explBox.innerHTML = `
      <span class="expl-verdict">${wasCorrect ? '✓ Correct!' : '✗ Incorrect'}</span>
      <p class="expl-text">${q.explanation}</p>
    `;
    explBox.style.display = 'block';
  } else {
    explBox.style.display = 'none';
    explBox.className = 'explanation-box';
  }
}

function renderNav(): void {
  el<HTMLButtonElement>('#btn-prev').disabled = state.currentIndex === 0;
  el<HTMLButtonElement>('#btn-next').disabled =
    state.currentIndex === activeQuestions.length - 1;
}

// ─── Interactions ─────────────────────────────────────────────────────────────

function handleAnswer(q: Question, chosenIdx: number): void {
  if (state.answers.has(q.id)) return;
  state.answers.set(q.id, chosenIdx);
  renderCard();
  renderHeader();
  renderNav();
}

function bindEvents(): void {
  el('#btn-prev').addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderCard();
      renderNav();
      renderHeader();
    }
  });

  el('#btn-next').addEventListener('click', () => {
    if (state.currentIndex < activeQuestions.length - 1) {
      state.currentIndex++;
      renderCard();
      renderNav();
      renderHeader();
    }
  });

  el<HTMLSelectElement>('#topic-select').addEventListener('change', (e) => {
    const val = parseInt((e.target as HTMLSelectElement).value, 10);
    state.filterTopic = val === -1 ? null : val;
    rebuild();
    render();
  });

  el<HTMLInputElement>('#shuffle-toggle').addEventListener('change', (e) => {
    state.shuffled = (e.target as HTMLInputElement).checked;
    rebuild();
    render();
  });

  el('#btn-reset').addEventListener('click', () => {
    if (confirm('Reset all answers and restart the current question set?')) {
      state.answers.clear();
      state.currentIndex = 0;
      render();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (state.currentIndex < activeQuestions.length - 1) {
        state.currentIndex++;
        renderCard();
        renderNav();
        renderHeader();
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        renderCard();
        renderNav();
        renderHeader();
      }
    }
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  rebuild();
  render();
});
