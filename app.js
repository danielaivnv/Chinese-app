// ─── State ───────────────────────────────────
const state = {
  screen       : 'home',  // 'home' | 'mode' | 'audio' | 'lesson' | 'result'
  lessonId     : null,
  mode         : null,    // 'audio' | 'text' | 'mixed'
  exerciseIdx  : 0,
  answers      : [],
  selectedOption: null,
  showFeedback : false,
  feedbackCorrect: false,
  correctAnswerText: '',
  audioRevealed: false,
  cardFlipped  : false,
  matchSelected: null,
  matchedPairs : [],
  matchWrongFlash: null,
  inputValue   : '',
  hintShown    : false,
  matchOrder   : null,
};

function setState(u) { Object.assign(state, u); render(); }

// ─── Helpers ─────────────────────────────────
function getLesson()    { return LESSONS.find(l => l.id === state.lessonId); }
function getExercises() { const l = getLesson(); return l ? l.exercises[state.mode] : []; }
function getCurrent()   { return getExercises()[state.exerciseIdx]; }

function resetEx() {
  return {
    selectedOption: null, showFeedback: false, feedbackCorrect: false,
    correctAnswerText: '', audioRevealed: false, cardFlipped: false,
    matchSelected: null, matchedPairs: [], matchWrongFlash: null,
    inputValue: '', hintShown: false, matchOrder: null,
  };
}

// ─── Navigation ──────────────────────────────
function goHome()       { setState({ screen: 'home', lessonId: null, mode: null, exerciseIdx: 0, answers: [] }); }
function selectLesson(id) { setState({ screen: 'mode', lessonId: id }); }
function goMode()       { setState({ screen: 'mode' }); }

function selectMode(mode) {
  if (mode === 'audio') {
    setState({ screen: 'audio', mode });
  } else {
    setState({ screen: 'lesson', mode, exerciseIdx: 0, answers: [], ...resetEx() });
  }
}

function nextExercise() {
  const exs = getExercises();
  if (state.exerciseIdx + 1 >= exs.length) {
    setState({ screen: 'result' });
  } else {
    setState({ exerciseIdx: state.exerciseIdx + 1, ...resetEx() });
  }
}

function submitAnswer(correct, userAnswer, correctAnswer) {
  const ex = getCurrent();
  setState({
    answers: [...state.answers, { correct, userAnswer: userAnswer || '', correctAnswer: correctAnswer || '', question: ex.question, char: ex.char || '' }],
    showFeedback: true, feedbackCorrect: correct, correctAnswerText: correctAnswer,
  });
}

// ─── Render ───────────────────────────────────
function render() {
  const app = document.getElementById('app');
  switch (state.screen) {
    case 'home':   app.innerHTML = renderHome();   break;
    case 'mode':   app.innerHTML = renderMode();   break;
    case 'audio':  app.innerHTML = renderAudio();  break;
    case 'lesson': app.innerHTML = renderLesson(); break;
    case 'result': app.innerHTML = renderResult(); break;
  }
  bindEvents();
  if (state.screen === 'result') animateArc();
  if (state.screen === 'lesson') {
    const inp = document.getElementById('text-input');
    if (inp) { inp.value = state.inputValue; if (!state.showFeedback) inp.focus(); }
  }
}

// ─── Home ─────────────────────────────────────
function renderHome() {
  return `<div class="screen">
    <div class="home-header">
      <div class="home-logo">汉语学习</div>
      <div class="home-tagline">Learn Chinese · English ↔ Chinese</div>
    </div>
    <div class="lessons-list">
      ${LESSONS.map(l => `
        <div class="lesson-card" data-action="select-lesson" data-id="${l.id}">
          <div class="lesson-emoji">${l.emoji}</div>
          <div class="lesson-info">
            <div class="lesson-number">Lesson ${l.id}</div>
            <div class="lesson-title">${l.title}</div>
            <div class="lesson-desc">${l.description}</div>
          </div>
          <div class="lesson-arrow">›</div>
        </div>`).join('')}
    </div>
  </div>`;
}

// ─── Mode select ──────────────────────────────
function renderMode() {
  const l = getLesson();
  return `<div class="screen mode-screen">
    <div class="header">
      <button class="back-btn" data-action="go-home">Lessons</button>
      <div class="header-title">${l.emoji} ${l.title}</div>
      <div class="header-subtitle">Choose your study mode</div>
    </div>
    <div class="mode-list">
      <div class="mode-card" data-action="select-mode" data-mode="audio">
        <div class="mode-icon">🎧</div>
        <div class="mode-title">Audio Lecture</div>
        <div class="mode-when">Best for: commute, walking, eyes-free</div>
        <div class="mode-desc">Sit back and listen. No interaction needed.</div>
      </div>
      <div class="mode-card" data-action="select-mode" data-mode="text">
        <div class="mode-icon">📖</div>
        <div class="mode-title">Text Only</div>
        <div class="mode-when">Best for: silent places</div>
        <div class="mode-desc">Flashcards, characters and matching — no audio.</div>
      </div>
      <div class="mode-card recommended" data-action="select-mode" data-mode="mixed">
        <div class="mode-badge">Recommended</div>
        <div class="mode-icon">🔀</div>
        <div class="mode-title">Mixed Practice</div>
        <div class="mode-when">Best for: focused study</div>
        <div class="mode-desc">Audio, reading, typing and matching combined.</div>
      </div>
    </div>
  </div>`;
}

// ─── Audio placeholder ────────────────────────
function renderAudio() {
  const l = getLesson();
  return `<div class="screen">
    <div class="header">
      <button class="back-btn" data-action="go-mode">Modes</button>
      <div class="header-title">${l.emoji} ${l.title} · 🎧 Audio</div>
    </div>
    <div class="audio-placeholder">
      <div class="audio-ph-icon">🎧</div>
      <div class="audio-ph-title">Audio Lecture</div>
      <div class="audio-ph-sub">${l.title} — ${l.words.length} words</div>
      <button class="audio-ph-btn" disabled>▶ Coming soon</button>
      <div class="audio-ph-note">Audio narration will be available soon.<br>Try Text or Mixed mode for now.</div>
    </div>
    <div class="result-actions" style="padding:16px">
      <button class="btn-secondary" data-action="go-mode">← Choose another mode</button>
    </div>
  </div>`;
}

// ─── Lesson / exercises ───────────────────────
function renderLesson() {
  const l   = getLesson();
  const exs = getExercises();
  const ex  = getCurrent();
  const pct = (state.exerciseIdx / exs.length) * 100;
  const label = { text: '📖 Text', mixed: '🔀 Mixed' }[state.mode];

  return `<div class="screen lesson-screen">
    <div class="header">
      <button class="back-btn" data-action="go-mode">Modes</button>
      <div class="header-title">${l.title} · ${label}</div>
      <div class="progress-bar-wrap">
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="progress-label">${state.exerciseIdx + 1} / ${exs.length}</div>
      </div>
    </div>
    <div class="exercise-area">
      <div class="exercise-question">${ex.question}</div>
      ${renderExercise(ex)}
    </div>
    ${renderFeedback()}
    <div class="action-area">${renderActionBtn(ex)}</div>
  </div>`;
}

function renderExercise(ex) {
  switch (ex.type) {
    case 'audio_choice': return renderAudioChoice(ex);
    case 'choice':       return renderChoice(ex);
    case 'flashcard':    return renderFlashcard(ex);
    case 'match_pairs':  return renderMatch(ex);
    case 'text_input':   return renderTextInput(ex);
  }
}

function renderAudioChoice(ex) {
  const opts = ex.options.map((o, i) => {
    let cls = 'option-btn';
    if (state.showFeedback) {
      if (i === ex.correct) cls += ' correct';
      else if (i === state.selectedOption) cls += ' wrong';
    } else if (i === state.selectedOption) cls += ' selected';
    return `<button class="${cls}" data-action="select-option" data-index="${i}" ${state.showFeedback ? 'disabled' : ''}>${o}</button>`;
  }).join('');
  return `
    <div class="audio-card">
      <button class="audio-btn ${state.audioRevealed ? 'played' : ''}" data-action="play-audio">🔊</button>
      <div class="audio-reveal ${state.audioRevealed ? 'visible' : ''}">
        <div class="char char-lg">${ex.char}</div>
        <div class="pinyin">${ex.pinyin}</div>
      </div>
      ${state.audioRevealed ? `<button class="replay-btn" data-action="play-audio">↻ Again</button>` : ''}
    </div>
    <div class="options-grid">${opts}</div>`;
}

function renderChoice(ex) {
  const isPinyin = ex.subtype === 'char_to_pinyin';
  const opts = ex.options.map((o, i) => {
    let cls = `option-btn${isPinyin ? ' wide' : ''}`;
    if (state.showFeedback) {
      if (i === ex.correct) cls += ' correct';
      else if (i === state.selectedOption) cls += ' wrong';
    } else if (i === state.selectedOption) cls += ' selected';
    return `<button class="${cls}" data-action="select-option" data-index="${i}" ${state.showFeedback ? 'disabled' : ''}>${o}</button>`;
  }).join('');
  return `
    <div class="char-display">
      <div class="char char-xl">${ex.char}</div>
      ${ex.subtype === 'char_to_translation' && ex.pinyin ? `<div class="pinyin">${ex.pinyin}</div>` : ''}
    </div>
    <div class="${isPinyin ? 'options-col' : 'options-grid'}">${opts}</div>`;
}

function renderFlashcard(ex) {
  return `
    <div class="flashcard-wrap" data-action="flip-card">
      <div class="flashcard ${state.cardFlipped ? 'flipped' : ''}">
        <div class="flashcard-face flashcard-front">
          <div class="char char-xl">${ex.char}</div>
          <div class="hint">Tap to flip</div>
        </div>
        <div class="flashcard-face flashcard-back">
          <div class="emoji">${ex.emoji || '📚'}</div>
          <div class="translation">${ex.translation}</div>
          <div class="pinyin">${ex.pinyin}</div>
        </div>
      </div>
    </div>
    <div class="flashcard-continue text-center">
      ${state.cardFlipped
        ? '<span style="color:var(--green);font-weight:600">✓ Got it! Tap Next</span>'
        : '<span style="color:var(--text-secondary)">Tap the card to reveal</span>'}
    </div>`;
}

function renderMatch(ex) {
  const pairs = ex.pairs;
  if (!state.matchOrder) {
    const o = pairs.map((_, i) => i);
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
    state.matchOrder = o;
  }
  const left = pairs.map((p, i) => {
    const matched  = state.matchedPairs.some(m => m.leftIdx === i);
    const selected = state.matchSelected?.side === 'left' && state.matchSelected.index === i;
    const wrong    = state.matchWrongFlash?.side === 'left' && state.matchWrongFlash.index === i;
    let cls = 'match-item match-char';
    if (matched) cls += ' matched'; else if (selected) cls += ' selected'; else if (wrong) cls += ' wrong-flash';
    return `<div class="${cls}" data-action="match-select" data-side="left" data-index="${i}" ${matched ? 'data-matched="true"' : ''}>${p.char}</div>`;
  }).join('');
  const right = state.matchOrder.map((orig, disp) => {
    const matched  = state.matchedPairs.some(m => m.rightIdx === disp);
    const selected = state.matchSelected?.side === 'right' && state.matchSelected.index === disp;
    const wrong    = state.matchWrongFlash?.side === 'right' && state.matchWrongFlash.index === disp;
    let cls = 'match-item';
    if (matched) cls += ' matched'; else if (selected) cls += ' selected'; else if (wrong) cls += ' wrong-flash';
    return `<div class="${cls}" data-action="match-select" data-side="right" data-index="${disp}" ${matched ? 'data-matched="true"' : ''}>${pairs[orig].match}</div>`;
  }).join('');
  const allDone = state.matchedPairs.length === pairs.length;
  return `<div>
    ${allDone ? '<div class="feedback-bar visible" style="display:block;margin-bottom:12px"><div class="feedback-title">✓ All matched!</div></div>' : ''}
    <div class="match-container">
      <div class="match-col">${left}</div>
      <div class="match-col">${right}</div>
    </div>
    ${!allDone ? `<div class="text-center mt-12" style="color:var(--text-secondary);font-size:13px">${state.matchedPairs.length} / ${pairs.length}</div>` : ''}
  </div>`;
}

function renderTextInput(ex) {
  let cls = 'text-input';
  if (state.showFeedback) cls += state.feedbackCorrect ? ' correct-input' : ' wrong-input';
  return `
    <div class="char-display">
      <div class="char char-xl">${ex.char}</div>
      <div class="pinyin">${ex.pinyin}</div>
    </div>
    <div class="input-wrap">
      <input id="text-input" class="${cls}" type="text"
        placeholder="Type the English translation…"
        autocomplete="off" autocorrect="off" spellcheck="false"
        ${state.showFeedback ? 'disabled' : ''} />
      ${!state.showFeedback ? `<button class="hint-btn" data-action="show-hint">💡</button>` : ''}
    </div>
    ${state.hintShown ? `<div class="hint-text">Starts with "<strong>${ex.hint}</strong>"</div>` : ''}`;
}

function renderFeedback() {
  if (!state.showFeedback) return '<div class="feedback-bar"></div>';
  const ex = getCurrent();
  if (ex.type === 'match_pairs' || ex.type === 'flashcard') return '<div class="feedback-bar"></div>';
  const ok = state.feedbackCorrect;
  return `<div class="feedback-bar visible${ok ? '' : ' wrong'}">
    <div class="feedback-title">${ok ? '✓ Correct!' : '✗ Incorrect'}</div>
    ${!ok ? `<div class="feedback-correct">Correct: <strong>${state.correctAnswerText}</strong></div>` : ''}
  </div>`;
}

function renderActionBtn(ex) {
  if (ex.type === 'match_pairs')
    return `<button class="btn-primary" data-action="next" ${state.matchedPairs.length < ex.pairs.length ? 'disabled' : ''}>Next →</button>`;
  if (ex.type === 'flashcard')
    return `<button class="btn-primary" data-action="next" ${!state.cardFlipped ? 'disabled' : ''}>Next →</button>`;
  if (ex.type === 'text_input')
    return state.showFeedback
      ? `<button class="btn-primary" data-action="next">Next →</button>`
      : `<button class="btn-primary" data-action="submit-text">Check</button>`;
  return state.showFeedback
    ? `<button class="btn-primary" data-action="next">Next →</button>`
    : `<button class="btn-primary" data-action="check-answer" ${state.selectedOption === null ? 'disabled' : ''}>Check</button>`;
}

// ─── Result ───────────────────────────────────
function renderResult() {
  const ans     = state.answers;
  const correct = ans.filter(a => a.correct).length;
  const total   = ans.length;
  const pct     = total ? Math.round(correct / total * 100) : 0;
  const stars   = pct === 100 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  const mistakes = ans.filter(a => !a.correct);
  const r = 50, circ = 2 * Math.PI * r;

  return `<div class="screen result-screen">
    <div class="result-hero">
      <div class="result-score-wrap">
        <svg class="result-score-svg" width="120" height="120" viewBox="0 0 120 120">
          <circle class="result-score-bg" cx="60" cy="60" r="${r}"/>
          <circle class="result-score-arc" cx="60" cy="60" r="${r}"
            stroke-dasharray="${circ}" stroke-dashoffset="${circ}"
            id="result-arc" data-target="${circ * (1 - pct / 100)}"/>
        </svg>
        <div class="result-score-text">
          <div class="result-score-num">${correct}</div>
          <div class="result-score-total">of ${total}</div>
        </div>
      </div>
      <div class="result-stars">${stars}</div>
      <div class="result-title">${pct === 100 ? 'Perfect!' : pct >= 60 ? 'Good job!' : 'Keep going!'}</div>
      <div class="result-subtitle">${correct} of ${total} correct</div>
    </div>
    <div class="result-body">
      ${mistakes.length ? '<div class="section-label">Mistakes</div>' : ''}
      ${mistakes.length === 0
        ? `<div class="all-correct-msg"><div class="emoji">🎉</div><p>All correct!</p></div>`
        : mistakes.map(m => `
          <div class="mistake-item">
            <div class="mistake-question">${m.char ? `"${m.char}"` : m.question}</div>
            <div class="mistake-your">${m.userAnswer || '—'}</div>
            <div class="mistake-correct">${m.correctAnswer}</div>
          </div>`).join('')}
    </div>
    <div class="result-actions">
      <button class="btn-primary"   data-action="retry">Try again</button>
      <button class="btn-secondary" data-action="go-home">← Lessons</button>
    </div>
  </div>`;
}

function animateArc() {
  const arc = document.getElementById('result-arc');
  if (!arc) return;
  requestAnimationFrame(() => setTimeout(() => { arc.style.strokeDashoffset = arc.dataset.target; }, 50));
}

// ─── Events ───────────────────────────────────
function bindEvents() {
  const app = document.getElementById('app');
  app.addEventListener('click',   handleClick);
  app.addEventListener('input',   e => { if (e.target.id === 'text-input') state.inputValue = e.target.value; });
  app.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const ex = getCurrent();
    if (!ex) return;
    if (ex.type === 'text_input' && !state.showFeedback) {
      checkText(document.getElementById('text-input')?.value.trim() || '');
    } else if (state.showFeedback && ex.type !== 'match_pairs') {
      nextExercise();
    }
  });
}

function handleClick(e) {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  switch (el.dataset.action) {
    case 'select-lesson':  selectLesson(parseInt(el.dataset.id)); break;
    case 'go-home':        goHome(); break;
    case 'go-mode':        goMode(); break;
    case 'select-mode':    selectMode(el.dataset.mode); break;

    case 'play-audio': {
      const ex = getCurrent();
      setState({ audioRevealed: true });
      if (window.speechSynthesis) {
        const u = new SpeechSynthesisUtterance(ex.char);
        u.lang = 'zh-CN'; u.rate = 0.7;
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      }
      break;
    }

    case 'select-option':
      if (!state.showFeedback) setState({ selectedOption: parseInt(el.dataset.index) });
      break;

    case 'check-answer': {
      const ex = getCurrent();
      if (state.selectedOption === null) return;
      const ok = state.selectedOption === ex.correct;
      submitAnswer(ok, ex.options[state.selectedOption], ex.options[ex.correct]);
      break;
    }

    case 'flip-card': {
      if (state.cardFlipped) return;
      const ex = getCurrent();
      state.cardFlipped = true;
      submitAnswer(true, ex.translation, ex.translation);
      break;
    }

    case 'match-select': {
      if (el.dataset.matched === 'true') return;
      handleMatch(el.dataset.side, parseInt(el.dataset.index));
      break;
    }

    case 'show-hint': setState({ hintShown: true }); break;

    case 'submit-text':
      checkText(document.getElementById('text-input')?.value.trim() || state.inputValue);
      break;

    case 'next': {
      const ex = getCurrent();
      if (ex.type === 'match_pairs') {
        if (state.matchedPairs.length === ex.pairs.length) {
          submitAnswer(true, 'All pairs', 'All pairs');
          setTimeout(nextExercise, 80);
        }
        return;
      }
      nextExercise();
      break;
    }

    case 'retry': setState({ screen: 'lesson', exerciseIdx: 0, answers: [], ...resetEx() }); break;
  }
}

function handleMatch(side, index) {
  const ex    = getCurrent();
  const isMatched = side === 'left'
    ? state.matchedPairs.some(m => m.leftIdx === index)
    : state.matchedPairs.some(m => m.rightIdx === index);
  if (isMatched) return;

  const prev = state.matchSelected;
  if (!prev)                               { setState({ matchSelected: { side, index } }); return; }
  if (prev.side === side && prev.index === index) { setState({ matchSelected: null }); return; }
  if (prev.side === side)                  { setState({ matchSelected: { side, index } }); return; }

  const leftIdx   = side === 'left' ? index : prev.index;
  const rightDisp = side === 'right' ? index : prev.index;
  if (leftIdx === state.matchOrder[rightDisp]) {
    setState({ matchedPairs: [...state.matchedPairs, { leftIdx, rightIdx: rightDisp }], matchSelected: null });
  } else {
    setState({ matchWrongFlash: { side: 'left', index: leftIdx }, matchSelected: null });
    setTimeout(() => setState({ matchWrongFlash: null }), 600);
  }
}

function checkText(value) {
  if (!value) return;
  const ex = getCurrent();
  const ok = ex.correctAnswers.some(a => a.toLowerCase() === value.toLowerCase());
  submitAnswer(ok, value, ex.correctAnswers[0]);
}

// ─── Boot ────────────────────────────────────
document.addEventListener('DOMContentLoaded', render);
