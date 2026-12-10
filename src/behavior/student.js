import { tutors } from './tutor-data.js';
import { kidsTutors } from './kids-tutor-data.js';

const view = document.querySelector('#student-view');
const links = [...document.querySelectorAll('.student-nav a')];
const now = new Date();
const monthLabel = (date) => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(date);
const dateLabel = (date) => new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(date);
const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
const periodOptions = [currentMonth, previousMonth];
let period = monthKey(previousMonth);

const history = [
  ['Asking follow-up questions', 'maya', 26, 'Attended', 'You asked a clear follow-up question without a prompt.', 'Try asking two follow-up questions about one topic.'],
  ['Sharing a story', 'sofia', 23, 'Attended', 'Your story had a clear beginning and ending.', 'Use “first”, “then”, and “finally” to connect the middle.'],
  ['Everyday conversation', 'maya', 18, 'Missed'],
  ['Meeting someone new', 'maya', 15, 'Attended', 'You introduced yourself and asked an opening question.', 'Add a detail about something you enjoy.'],
  ['Talking about your interests', 'sofia', 11, 'Attended', 'You gave a reason for your opinion.', 'Ask the other person what they think.'],
  ['Speaking in complete sentences', 'maya', 7, 'Attended', 'You used complete sentences to describe your routine.', 'Practise switching between past and present.'],
  ['Getting started', 'maya', 4, 'Cancelled'],
].map(([topic, tutorId, day, status, strength, practice], index) => ({
  id: `sample-${index + 1}`, topic, tutorId, date: new Date(previousMonth.getFullYear(), previousMonth.getMonth(), day, 16),
  status, strength, practice, minutes: status === 'Attended' ? 25 : 0,
}));

const milestones = [
  { title: 'Introduce yourself', status: 'completed', evidence: 'Maya heard you introduce yourself and ask an opening question.' },
  { title: 'Ask a follow-up question', status: 'completed', evidence: 'Maya heard you ask a clear follow-up question without a prompt.' },
  { title: 'Keep a conversation going', status: 'current', evidence: 'You can ask follow-up questions with a cue from your tutor.', goal: 'Ask two follow-up questions without a prompt.', practice: 'Ask someone about their weekend. Follow up with “What happened next?” and “How did you feel about it?”' },
  { title: 'Handle an everyday situation', status: 'upcoming', evidence: 'Practise asking for information, making a request, and checking what you heard.' },
  { title: 'Tell a story clearly', status: 'upcoming', evidence: 'Use “first”, “then”, and “finally” to retell an experience in order.' },
];

function learningPath(showDetails = false) {
  const completed = milestones.filter(({ status }) => status === 'completed').length;
  const current = milestones.find(({ status }) => status === 'current');
  const labels = { completed: 'Achieved', current: 'In progress', upcoming: 'Coming up' };
  return `<section class="portal-panel learning-path" aria-labelledby="learning-path-heading">
    <h2 id="learning-path-heading">Everyday English learning path</h2>
    <p>${completed} of ${milestones.length} milestones achieved</p>
    <ol class="path-track">
      ${milestones.map(({ title, status }, index) => `<li class="path-step ${status}"${status === 'current' ? ' aria-current="step"' : ''}>
        <span class="path-number" aria-hidden="true">${index + 1}</span>
        <strong>${title}</strong><small>${labels[status]}</small>
      </li>`).join('')}
    </ol>
    ${showDetails ? `<div class="path-details">${milestones.map(({ title, evidence }, index) => `<details><summary>Milestone ${index + 1} · ${title}</summary><p>${evidence}</p></details>`).join('')}</div>` :
    `<div class="path-practice"><h3>${current.title}</h3><p><strong>Current goal</strong> · ${current.goal}</p><p><strong>Practise before your next class</strong> · ${current.practice}</p>
    <a class="student-text-link" href="#progress">View milestone details</a></div>`}
  </section>`;
}

const allTutors = [...tutors, ...kidsTutors];
const tutorName = (id) => allTutors.find((tutor) => tutor.id === id)?.name ?? 'Tall Bridge tutor';
const duration = (minutes) => minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} hr ${minutes % 60} min`;
const nextSample = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2, 16);

function getBookings() {
  try {
    return Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i))
      .filter((key) => key?.startsWith('tall-bridge-trial:')).flatMap((key) => {
        try {
          const record = JSON.parse(localStorage.getItem(key));
          const date = new Date(record.startsAt);
          if (record.status === 'demo' && date > now && allTutors.some((tutor) => tutor.id === record.tutorId)) {
            return [{ date, tutorId: record.tutorId, topic: 'Trial lesson', sample: false }];
          }
        } catch {}
        return [];
      }).sort((a, b) => a.date - b.date);
  } catch { return []; }
}

function stats(lessons) {
  const attended = lessons.filter((lesson) => lesson.status === 'Attended');
  return {
    attended: attended.length,
    eligible: lessons.filter((lesson) => lesson.status !== 'Cancelled').length,
    missed: lessons.filter((lesson) => lesson.status === 'Missed').length,
    cancelled: lessons.filter((lesson) => lesson.status === 'Cancelled').length,
    minutes: attended.reduce((sum, lesson) => sum + lesson.minutes, 0),
    tutors: new Set(attended.map((lesson) => lesson.tutorId)).size,
  };
}

const periodLessons = () => history.filter((lesson) => monthKey(lesson.date) === period);
const heading = (title, note = '') => `<header class="portal-heading"><h1>${title}</h1>${note ? `<p>${note}</p>` : ''}</header>`;
const demoStudent = { firstName: 'Alex' };
const summaryCards = ({ attended, eligible, minutes, tutors: tutorCount }) => `<dl class="portal-stats">
  <div class="portal-attendance"><dt>Lessons attended</dt><dd>${attended}<small> of ${eligible} scheduled</small></dd><span class="portal-ring" style="--attendance: ${eligible ? attended / eligible * 100 : 0}%" aria-hidden="true"></span></div>
  <div><dt>Lesson time</dt><dd>${duration(minutes)}</dd></div>
  <div><dt>Tutors learned with</dt><dd>${tutorCount}</dd></div>
</dl>`;

function lessonRows(lessons) {
  return `<div class="portal-history">${lessons.map((lesson) => `<article class="portal-lesson">
    <div><strong>${lesson.topic}</strong><p>${tutorName(lesson.tutorId)} · ${dateLabel(lesson.date)}</p></div>
    <span class="portal-status ${lesson.status.toLowerCase()}">${lesson.status}</span>
    ${lesson.strength ? `<details><summary>View tutor feedback</summary><p><strong>Went well:</strong> ${lesson.strength}</p><p><strong>Practise next:</strong> ${lesson.practice}</p></details>` : ''}
    <button class="student-button" type="button" data-open-lizzy>Get help with this lesson</button>
  </article>`).join('')}</div>`;
}

function upcomingLessons() {
  const booked = getBookings();
  return booked.length ? booked : [{ date: nextSample, tutorId: 'maya', topic: 'Keep a conversation going', sample: true }];
}

function renderCalendar() {
  const picker = document.querySelector('#calendar-month');
  const [year, month] = picker.value.split('-').map(Number);
  const first = new Date(year, month - 1, 1);
  const records = [...history, ...upcomingLessons()].filter(({ date }) => monthKey(date) === picker.value);
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const offset = (first.getDay() + 6) % 7;
  const days = Array.from({ length: new Date(year, month, 0).getDate() }, (_, index) => {
    const day = index + 1;
    const lessons = records.filter(({ date }) => date.getDate() === day);
    const finished = lessons.length > 0 && lessons.every(({ status }) => status === 'Attended');
    const scheduled = lessons.some(({ status }) => !status);
    const label = lessons.map(({ status }) => status === 'Attended' ? 'Completed' : status ?? 'Scheduled').join(', ');
    return `<span class="calendar-day ${scheduled ? 'scheduled' : finished ? 'completed' : ''}"${label ? ` title="${label}"` : ''}>${day}${label ? `<span class="calendar-sr"> ${label}</span>` : ''}${finished ? '<b aria-hidden="true">×</b>' : ''}</span>`;
  });
  document.querySelector('#calendar-days').innerHTML = [
    ...weekdays.map((day) => `<strong>${day}</strong>`),
    ...Array.from({ length: offset }, () => '<span aria-hidden="true"></span>'),
    ...days,
  ].join('');
}

function overview() {
  const upcoming = upcomingLessons();
  const booking = upcoming[0];
  const months = [...new Set([...periodOptions, ...upcoming.map(({ date }) => date)].map(monthKey))].sort();
  return `<header class="portal-welcome">
      <h1></h1>
    </header>
    <div class="portal-overview-grid">
    <aside class="portal-schedule" aria-label="Lesson schedule">
    <section class="portal-panel portal-calendar" aria-labelledby="calendar-title">
      <h2 id="calendar-title">Lesson calendar</h2>
      <label>Month<select id="calendar-month">${months.map((key) => {
        const [year, month] = key.split('-').map(Number);
        return `<option value="${key}"${key === monthKey(booking.date) ? ' selected' : ''}>${monthLabel(new Date(year, month - 1, 1))}</option>`;
      }).join('')}</select></label>
      <div id="calendar-days" class="calendar-days" aria-live="polite"></div>
    </section>
    <section class="portal-next" aria-labelledby="next-lesson"><div><p>${booking.sample ? 'Next lesson · Sample' : 'Next lesson · Demo booking'}</p>
      <h2 id="next-lesson">${booking.topic}</h2><p>${tutorName(booking.tutorId)} · ${dateLabel(booking.date)}</p>
    </div><button class="student-button" type="button" data-classroom>Join class</button></section>
    </aside>
    <section class="portal-learning" aria-label="Learning overview">
    <h2>Learning at a glance</h2>
    ${summaryCards(stats(history))}
    ${learningPath()}
    <h2>Recent lessons</h2>${lessonRows(history.slice(0, 2))}
    <a class="student-text-link portal-more" href="#lessons">View all lessons</a></section></div>`;
}

function lessons() {
  const attended = history.filter((lesson) => lesson.status === 'Attended');
  const learnedWith = [...new Set(attended.map((lesson) => lesson.tutorId))];
  const upcoming = upcomingLessons();
  return `${heading('Lessons')}
    <h2>Upcoming</h2><div class="portal-history">${upcoming.map((lesson) => `<article class="portal-lesson">
      <div><strong>${lesson.topic}</strong><p>${tutorName(lesson.tutorId)} · ${dateLabel(lesson.date)}</p></div>
      <span class="portal-status">${lesson.sample ? 'Sample' : 'Demo booking'}</span>
      <button class="student-button" type="button" data-classroom>Join class</button></article>`).join('')}</div>
    <h2>Tutors I’ve learned with</h2><div class="portal-pair">${learnedWith.map((id) => {
      const s = stats(attended.filter((lesson) => lesson.tutorId === id));
      return `<article class="portal-panel"><h3>${tutorName(id)}</h3><p>${s.attended} lessons · ${duration(s.minutes)}</p>
      <a class="student-text-link" href="tutors.html?tutor=${id}">View profile</a></article>`;
    }).join('')}</div>
    <h2>Lesson history</h2>${lessonRows(history)}`;
}

function progress() {
  return `${heading('Progress & reports', 'Lesson time shows how much you’ve practised. Milestones reflect what your tutor has seen you do.')}
    ${learningPath(true)}
    <section class="portal-panel path-check-in"><h2>Next tutor check-in</h2>
      <progress aria-label="Lessons toward the next check-in" value="${stats(history).attended}" max="8"></progress>
      <p class="portal-note">${stats(history).attended} of 8 attended lessons before your next check-in.</p>
    </section>
    <section class="portal-panel portal-report" aria-labelledby="monthly-report">
      <div class="portal-report-head"><h2 id="monthly-report">Monthly learning report</h2>
      <label>Month<select id="report-month">${periodOptions.map((date) => `<option value="${monthKey(date)}"${period === monthKey(date) ? ' selected' : ''}>${monthLabel(date)}</option>`).join('')}</select></label></div>
      <div id="report-content"></div>
    </section>`;
}

function renderReport() {
  const records = periodLessons();
  const s = stats(records);
  const latest = records.find((lesson) => lesson.status === 'Attended');
  document.querySelector('#report-content').innerHTML = records.length ? `
    ${summaryCards(s)}<p>${s.missed} missed · ${s.cancelled} cancelled</p>
    <p><strong>What improved:</strong> ${latest?.strength ?? 'Feedback pending.'}</p>
    <p><strong>Next focus:</strong> ${latest?.practice ?? 'Your tutor will suggest a focus after your next lesson.'}</p>
    <button class="student-button" type="button" data-print aria-describedby="report-export-note">Export report as PDF</button><p class="portal-note" id="report-export-note" data-print>Choose Save as PDF in your browser’s print dialog.</p>` :
    '<p>No lesson records for this month yet.</p>';
}

function help() {
  return `${heading('Help')}<section class="portal-panel"><button class="student-button" type="button" data-open-lizzy>Chat with Lizzy</button></section>`;
}

const pages = { overview, lessons, progress, help };
function render(focus = false) {
  const requested = location.hash.slice(1);
  const key = Object.hasOwn(pages, requested) ? requested : 'overview';
  for (const link of links) {
    if (link.hash === '#' + key) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  view.innerHTML = pages[key]();
  if (key === 'overview') {
    renderCalendar();
    view.querySelector('.portal-welcome h1').textContent = `Welcome back, ${demoStudent.firstName}`;
  }
  if (key === 'progress') renderReport();
  if (focus) {
    view.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

view.addEventListener('click', (event) => {
  const target = event.target.closest('[data-classroom], [data-print]');
  if (!target) return;
  if (target.hasAttribute('data-classroom')) document.querySelector('#classroom').showModal();
  if (target.hasAttribute('data-print')) window.print();
});
view.addEventListener('change', (event) => {
  if (event.target.id === 'calendar-month') renderCalendar();
  if (event.target.id !== 'report-month') return;
  period = event.target.value;
  renderReport();
});
window.addEventListener('hashchange', () => render(true));
render();
