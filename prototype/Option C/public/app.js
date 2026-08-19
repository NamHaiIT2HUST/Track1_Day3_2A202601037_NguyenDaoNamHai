const slideData = {
  matrix: {
    kicker: 'Slide 20',
    title: 'AI-Fit Matrix',
    image: 'assets/ai-fit-matrix.jpg',
    drawerTitle: 'Quick refresher: ch\u1ecdn c\u01a1 ch\u1ebf AI',
    chipTitle: 'Decision framework',
    chipBody: 'Hai tr\u1ee5c n\u00e0y c\u00f3 th\u1ec3 kh\u00f3 \u00e1p d\u1ee5ng n\u1ebfu ch\u01b0a c\u00f3 v\u00ed d\u1ee5 c\u1ee5 th\u1ec3. Xem gi\u1ea3i th\u00edch nhanh 30 gi\u00e2y?',
    contentEvidence: 'Content signal: hai tr\u1ee5c Ambiguity v\u00e0 Operational Complexity ch\u01b0a c\u00f3 v\u00ed d\u1ee5 \u00e1p d\u1ee5ng ngay tr\u00ean slide.',
    behaviorEvidence: 'Behavior signal: b\u1ea1n \u0111\u00e3 quay l\u1ea1i slide n\u00e0y nhi\u1ec1u l\u1ea7n. H\u1ec7 th\u1ed1ng d\u00f9ng t\u00edn hi\u1ec7u n\u00e0y nh\u01b0 m\u1ed9t g\u1ee3i \u00fd nh\u1eb9, kh\u00f4ng k\u1ebft lu\u1eadn b\u1ea1n ch\u1eafc ch\u1eafn kh\u00f4ng hi\u1ec3u.'
  },
  stakeholder: {
    kicker: 'Slide 29',
    title: 'Stakeholder Grid',
    image: 'assets/stakeholder-grid.jpg',
    drawerTitle: 'Quick refresher: map stakeholder',
    chipTitle: 'Role mapping',
    chipBody: 'M\u1ed9t stakeholder c\u00f3 th\u1ec3 v\u1eeba v\u1eadn h\u00e0nh v\u1eeba ch\u1ecbu tr\u00e1ch nhi\u1ec7m cho m\u1ed9t quy\u1ebft \u0111\u1ecbnh. Xem v\u00ed d\u1ee5 30 gi\u00e2y?',
    contentEvidence: 'Content signal: c\u00e1c vai User, Reviewer, Owner, Legal/Sec v\u00e0 IT/Data c\u00f3 th\u1ec3 ch\u1ed3ng l\u00ean nhau.',
    behaviorEvidence: 'Behavior signal: b\u1ea1n \u0111\u00e3 d\u1eebng l\u00e2u ho\u1eb7c quay l\u1ea1i slide n\u00e0y. \u0110\u00e2y ch\u1ec9 l\u00e0 t\u00edn hi\u1ec7u \u0111\u1ec3 \u0111\u1ec1 xu\u1ea5t, kh\u00f4ng ph\u1ea3i \u0111\u00e1nh gi\u00e1 n\u0103ng l\u1ef1c.'
  }
};

const state = {
  currentSlide: 'matrix',
  proactive: true,
  behavior: false,
  dismissed: new Set(),
  disabled: false
};

const $ = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll('.slide-tab')];
const followupButtons = [...document.querySelectorAll('.followup-mode')];
let suggestionTimer = null;
const SUGGESTION_DELAY_MS = 20000;

function current() {
  return slideData[state.currentSlide];
}

function signalType() {
  return state.behavior ? 'behavior' : 'content';
}

function evidenceText() {
  const data = current();
  return state.behavior ? data.behaviorEvidence : data.contentEvidence;
}

function setChipVisible(visible) {
  $('suggestionChip').classList.toggle('hidden', !visible);
  $('reopenBtn').classList.toggle('hidden', visible || state.disabled);
}

function canShowSuggestion() {
  return state.proactive && !state.disabled && !state.dismissed.has(state.currentSlide);
}

function clearSuggestionTimer() {
  if (suggestionTimer) {
    clearTimeout(suggestionTimer);
    suggestionTimer = null;
  }
}

function scheduleSuggestion() {
  clearSuggestionTimer();
  setChipVisible(false);
  if (!canShowSuggestion()) return;
  const slideAtSchedule = state.currentSlide;
  suggestionTimer = setTimeout(() => {
    suggestionTimer = null;
    if (state.currentSlide === slideAtSchedule && canShowSuggestion()) {
      setChipVisible(true);
    }
  }, SUGGESTION_DELAY_MS);
}

function renderSlide() {
  const data = current();
  $('slideKicker').textContent = data.kicker;
  $('slideTitle').textContent = data.title;
  $('slideImage').src = data.image;
  $('drawerTitle').textContent = data.drawerTitle;
  $('chipTitle').textContent = data.chipTitle;
  $('chipBody').textContent = data.chipBody;
  $('chipEvidence').textContent = evidenceText();
  $('evidenceText').textContent = evidenceText();
  tabs.forEach(tab => tab.classList.toggle('active', tab.dataset.slide === state.currentSlide));
  scheduleSuggestion();
}

async function checkStatus() {
  try {
    const res = await fetch('/api/status');
    const status = await res.json();
    $('statusDot').className = `status-dot ${status.geminiConfigured ? 'ready' : 'demo'}`;
    $('statusTitle').textContent = status.geminiConfigured ? 'Gemini connected' : 'Demo fallback';
    $('statusText').textContent = status.geminiConfigured
      ? `Backend \u0111ang d\u00f9ng ${status.model}.`
      : 'Ch\u01b0a c\u00f3 GEMINI_API_KEY trong server env, app d\u00f9ng fallback local.';
  } catch {
    $('statusDot').className = 'status-dot demo';
    $('statusTitle').textContent = 'Backend offline';
    $('statusText').textContent = 'Kh\u00f4ng g\u1ecdi \u0111\u01b0\u1ee3c server local.';
  }
}

function openDrawer() {
  $('aiDrawer').classList.remove('hidden');
  $('evidenceText').textContent = evidenceText();
}

function closeDrawer() {
  $('aiDrawer').classList.add('hidden');
}

async function requestHelp(mode = 'review', question = '') {
  openDrawer();
  $('aiAnswer').classList.add('loading');
  $('aiAnswer').textContent = 'AI \u0111ang so\u1ea1n gi\u1ea3i th\u00edch nhanh trong context slide...';
  try {
    const res = await fetch('/api/help', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slideId: state.currentSlide,
        signalType: signalType(),
        mode,
        question
      })
    });
    const data = await res.json();
    const source = data.usedGemini ? `Gemini / ${data.model}` : `Fallback local${data.error ? ` / ${data.error}` : ''}`;
    $('aiAnswer').classList.remove('loading');
    $('aiAnswer').textContent = `${data.text}\n\nSource: ${source}`;
    $('evidenceText').textContent = data.evidence || evidenceText();
  } catch (error) {
    $('aiAnswer').classList.remove('loading');
    $('aiAnswer').textContent = `Kh\u00f4ng g\u1ecdi \u0111\u01b0\u1ee3c backend. ${error.message}`;
  }
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    state.currentSlide = tab.dataset.slide;
    renderSlide();
  });
});

$('reviewBtn').addEventListener('click', () => requestHelp('review'));
$('notNowBtn').addEventListener('click', () => {
  clearSuggestionTimer();
  state.dismissed.add(state.currentSlide);
  setChipVisible(false);
});
$('disableBtn').addEventListener('click', () => {
  clearSuggestionTimer();
  state.disabled = true;
  state.proactive = false;
  $('proactiveToggle').checked = false;
  setChipVisible(false);
});
$('reopenBtn').addEventListener('click', () => {
  state.dismissed.delete(state.currentSlide);
  clearSuggestionTimer();
  if (!state.disabled) setChipVisible(true);
});
$('showSuggestionBtn').addEventListener('click', () => {
  clearSuggestionTimer();
  state.disabled = false;
  state.proactive = true;
  $('proactiveToggle').checked = true;
  state.dismissed.delete(state.currentSlide);
  setChipVisible(true);
});
$('resetBtn').addEventListener('click', () => {
  clearSuggestionTimer();
  state.dismissed.clear();
  state.disabled = false;
  state.proactive = true;
  state.behavior = false;
  $('proactiveToggle').checked = true;
  $('behaviorToggle').checked = false;
  $('questionInput').value = '';
  $('aiAnswer').textContent = 'B\u1ea5m Review \u0111\u1ec3 AI gi\u1ea3i th\u00edch nhanh trong context slide.';
  renderSlide();
});
$('behaviorToggle').addEventListener('change', (event) => {
  state.behavior = event.target.checked;
  renderSlide();
});
$('proactiveToggle').addEventListener('change', (event) => {
  state.proactive = event.target.checked;
  state.disabled = !event.target.checked;
  renderSlide();
});
$('closeDrawerBtn').addEventListener('click', closeDrawer);
$('askBtn').addEventListener('click', () => requestHelp('question', $('questionInput').value.trim()));
$('questionInput').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') requestHelp('question', $('questionInput').value.trim());
});
followupButtons.forEach(button => {
  button.addEventListener('click', () => requestHelp(button.dataset.mode));
});

setTimeout(() => renderSlide(), 250);
checkStatus();

