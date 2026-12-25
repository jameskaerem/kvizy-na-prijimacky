// "Přehled chemie" and "Přehled fyziky" are two tabs over one stored subject ('prehled'), so progress and
// backups made while both books shared a tab stay valid. The open tab is the book of the selected section.
let prehledSection = 'chemie';
let prehledSessions = {};
const lastPrehledSection = {chemie: 'chemie', fyzika: 'fyzika'};
const prehledTopics = new Map(Object.entries(PREHLED_TOPICS).map(([key, topic]) => [
  key, {name: topic.name, questions: topic.ids.map(id => PREHLED_QUESTIONS[id - 1])}
]));

function prehledBookOf(key) {
  return PREHLED_TOPICS[key].book || key;
}

function activeTab() {
  return activeSubject === 'prehled' ? prehledBookOf(prehledSection) : activeSubject;
}

function tabConfig() {
  return activeSubject === 'prehled' ? PREHLED_BOOKS[activeTab()] : SUBJECTS[activeSubject];
}

function openTab(id) {
  if (!Object.hasOwn(PREHLED_BOOKS, id)) switchSubject(id);
  else if (activeSubject !== 'prehled') switchSubject('prehled', false, lastPrehledSection[id]);
  else if (activeTab() !== id) {
    changePrehledSection(lastPrehledSection[id]);
    scrollTop();
  }
}

function savedPrehledSection() {
  try {
    const key = localStorage.getItem('prehled-section');
    if (prehledTopics.has(key)) return key;
  } catch (error) {}
  return 'all';
}

function rememberPrehledSection() {
  try { localStorage.setItem('prehled-section', prehledSection); } catch (error) {}
}

function prehledSessionMatches(session, questions) {
  if (!validSession(session)) return false;
  if (session === null) return true;
  const ids = new Set(questions.map(question => question.id));
  return session.target <= ids.size && ids.has(session.currentId) &&
    session.queue.every(id => ids.has(id)) && session.attempts.every(attempt => ids.has(attempt.id));
}

function loadPrehledSections() {
  const saved = data.sections || {};
  prehledSessions = {all: data.session};
  for (const [key, topic] of prehledTopics) {
    prehledSessions[key] = prehledSessionMatches(saved[key], topic.questions) ? saved[key] : null;
  }
  delete data.sections;
  // Up to v2.116.0 a round could cover both books. One that fits a single book continues in its tab,
  // a mixed one stays stored untouched.
  for (const book of Object.keys(PREHLED_BOOKS)) {
    if (prehledSessions.all && !prehledSessions[book] &&
        prehledSessionMatches(prehledSessions.all, prehledTopics.get(book).questions)) {
      prehledSessions[book] = prehledSessions.all;
      prehledSessions.all = null;
    }
  }
}

function prehledStorageData() {
  prehledSessions[prehledSection] = data.session;
  const {all, ...sections} = prehledSessions;
  return { ...data, session: all, sections };
}

function selectPrehledSection(key) {
  prehledSection = prehledTopics.has(key) ? key : 'chemie';
  const book = activeTab();
  lastPrehledSection[book] = prehledSection;
  QUESTIONS = prehledTopics.get(prehledSection).questions;
  BANK_SIZE = QUESTIONS.length;
  data.session = prehledSessions[prehledSection] ?? null;
  $(book + 'Section').value = prehledSection;
}

function changePrehledSection(key) {
  prehledSessions[prehledSection] = data.session;
  selectPrehledSection(key);
  save();
  rememberPrehledSection();
  updateSubjectUI();
  renderHome();
  $('announcement').textContent = '';
}

// Clears one book only; the other book keeps its results and rounds.
function resetPrehledBook() {
  const book = prehledSection;
  if (!Object.hasOwn(PREHLED_BOOKS, book)) return;
  const ids = new Set(PREHLED_TOPICS[book].ids);
  data.progress = Object.fromEntries(Object.entries(data.progress).filter(([id]) => !ids.has(Number(id))));
  data.session = null;
  for (const key of prehledTopics.keys()) if (prehledBookOf(key) === book) prehledSessions[key] = null;
  const shared = prehledSessions.all;
  if (shared && [shared.currentId, ...shared.queue, ...shared.attempts.map(a => a.id)].some(id => ids.has(id))) prehledSessions.all = null;
  save();
  renderHome();
  scrollTop();
}

for (const book of Object.keys(PREHLED_BOOKS)) {
  const select = $(book + 'Section');
  for (const [key, topic] of prehledTopics) {
    if (prehledBookOf(key) !== book) continue;
    const option = element('option', '', (key === book ? 'Celá kniha' : topic.name) + ' · ' + topic.questions.length);
    option.value = key;
    select.append(option);
  }
  select.addEventListener('change', () => changePrehledSection(select.value));
}
