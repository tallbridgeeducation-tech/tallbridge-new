import { tutors as generalTutors } from './tutor-data.js';
import { kidsTutors } from './kids-tutor-data.js';

const main = document.querySelector('#tutor-main');
const kidsDirectory = main.dataset.directory === 'kids';
const directoryPage = kidsDirectory ? 'kids-tutors.html' : 'tutors.html';
const kidsIds = new Set(kidsTutors.map(({ id }) => id));
const isKidsTutor = (person) => kidsIds.has(person.id);
const tutors = kidsDirectory ? kidsTutors : [...generalTutors, ...kidsTutors];
const params = new URLSearchParams(location.search);
const tutor = tutors.find(({ id }) => id === params.get('tutor'));
const portrait = ({ id }) => `media/tutors/${id}.webp`;
function avatar(person, size) {
  if (!isKidsTutor(person)) return `<img src="${portrait(person)}" alt="" width="${size}" height="${size}">`;
  const initials = person.name.split(' ').map((part) => part[0]).join('');
  return `<span class="tutor-avatar" aria-hidden="true" style="--avatar-size: ${size}px">${initials}</span>`;
}
const tags = (values) => `<ul class="tags">${values.map((value) => `<li>${value}</li>`).join('')}</ul>`;
const subjectFilter = kidsDirectory ? 'specialty' : 'industry';
const fields = {
  ...(!kidsDirectory && { audience: (person) => [isKidsTutor(person) ? 'Kids' : 'Adults & business'] }),
  [subjectFilter]: (person) => (kidsDirectory ? person.specialties : person.industries ?? []),
  interest: (person) => person.interests,
};
const filterOptions = (key) => [...new Set(tutors.flatMap(fields[key]))].sort();
const option = (value, label = value) => {
  const element = new Option(label, value);
  return element;
};

function showDirectory() {
  main.innerHTML = `
    <section class="directory-intro">
      <h1>${kidsDirectory ? 'Meet the Kids tutors' : 'Find your English tutor'}</h1>
      <p>${kidsDirectory ? 'Find a tutor who can turn your child’s interests into English practice, from puppet conversations to making their own comics.' : 'Find English tutors for children, everyday conversation and the workplace.'}</p>
    </section>
    <form class="filters" aria-label="Filter tutors">
      ${kidsDirectory ? '' : '<label>Learning for<select name="audience"><option value="">All learners</option></select></label>'}
      <label>${kidsDirectory ? 'Learning focus' : 'Industry'}<select name="${subjectFilter}"><option value="">${kidsDirectory ? 'All learning focuses' : 'All industries'}</option></select></label>
      <label>Interests<select name="interest"><option value="">All interests</option></select></label>
      <button type="reset" class="text-button">Clear filters</button>
    </form>
    <p class="results-count" role="status"></p>
    <section class="tutor-grid" aria-label="Tutor results"></section>`;
  const form = main.querySelector('form');
  const grid = main.querySelector('.tutor-grid');
  const count = main.querySelector('.results-count');
  const select = Object.fromEntries(Object.keys(fields).map((key) => [key, form.elements.namedItem(key)]));

  for (const key of Object.keys(fields)) {
    const values = filterOptions(key);
    select[key].append(...values.map((value) => option(value)));
    if (values.includes(params.get(key))) select[key].value = params.get(key);
  }

  function render() {
    if (!kidsDirectory) {
      const childFocus = select.audience.value === 'Kids';
      select.industry.disabled = childFocus;
      if (childFocus) select.industry.value = '';
    }
    const keys = Object.keys(fields);
    const matches = tutors.filter((person) => keys.every((key) => !select[key].value || fields[key](person).includes(select[key].value)));
    const query = new URLSearchParams();
    for (const key of keys) {
      if (select[key].value) query.set(key, select[key].value);
    }
    const directory = query.size ? `${directoryPage}?${query}` : directoryPage;
    history.replaceState(null, '', directory);
    count.textContent = `${matches.length} ${matches.length === 1 ? 'sample tutor' : 'sample tutors'}`;
    grid.innerHTML = matches.map((person) => {
      query.set('tutor', person.id);
      return `<article class="tutor-card">
        <div class="card-heading">${avatar(person, 60)}
          <div><h2>${person.name}</h2><p>${person.location}</p></div></div>
        <p class="card-role">${kidsDirectory ? '' : `${fields.audience(person)[0]} · `}${person.role}</p>
        <p class="card-summary">${person.summary}</p>
        ${tags(person.interests)}
        <a class="tutor-button secondary" href="${directoryPage}?${query}" aria-label="Meet ${person.name}">Meet tutor</a>
      </article>`;
    }).join('') || '<p class="empty">No tutors match these filters. Try changing one of your selections.</p>';
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('change', render);
  form.addEventListener('reset', () => requestAnimationFrame(render));
  render();
}

const learnerZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const zones = [...new Set([learnerZone, 'Africa/Lagos', 'America/New_York', 'America/Los_Angeles', 'America/Toronto', 'Asia/Hong_Kong', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney', 'Europe/London', 'Europe/Madrid', 'UTC'])];
const format = (date, timeZone, options) =>
  new Intl.DateTimeFormat(document.documentElement.lang, { timeZone, ...options }).format(date);
const dayFormatters = new Map();
function dayKey(date, zone) {
  if (!dayFormatters.has(zone)) {
    dayFormatters.set(zone, new Intl.DateTimeFormat('sv-SE', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }));
  }
  return dayFormatters.get(zone).format(date);
}
const clock = { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' };
const dateTime = { ...clock, weekday: 'short', month: 'short', day: 'numeric' };
const endOf = (slot) => new Date(slot.getTime() + 25 * 60_000);

function upcomingSlots(person, now) {
  const slots = [];
  const day = new Date(now);
  day.setUTCHours(0, 0, 0, 0);
  for (let offset = 0; offset < 90; offset += 1) {
    for (const hour of person.hours) {
      const slot = new Date(day);
      slot.setUTCHours(hour);
      const localDay = new Intl.DateTimeFormat('en', { timeZone: person.zone, weekday: 'short' }).format(slot);
      const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(localDay);
      if (slot.getTime() > now.getTime() + (30 * 60_000) && person.days.includes(weekday)) slots.push(slot);
    }
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return slots;
}

function showProfile(person) {
  const isKids = isKidsTutor(person);
  document.body.classList.add('tutor-profile-page');
  document.title = `Meet ${person.name} | Tall Bridge Education`;
  params.delete('tutor');
  const directory = params.size ? `${directoryPage}?${params}` : directoryPage;
  main.innerHTML = `
    <a class="back-link" href="${directory}">${kidsDirectory ? 'Back to Kids tutors' : 'Back to tutors'}</a>
    <div class="profile-grid">
      <article class="profile-info">
        <div class="profile-heading">${avatar(person, 86)}
          <div><p class="muted">Sample tutor · ${person.location}</p><h1>${person.name}</h1><p class="profile-role">${person.role}</p></div></div>
        <section><h2>About me</h2><p>${person.bio}</p></section>
        <section><h2>What we can practise</h2><ul class="lesson-list">${person.lessons.map((lesson) => `<li>${lesson}</li>`).join('')}</ul></section>
        ${isKids ? `<section><h2>Teaching experience</h2><p>${person.experience}</p></section><section><h2>Learning focus</h2>${tags(person.specialties)}</section>` : `<section><h2>Industries</h2>${tags(person.industries)}</section>`}
        <section><h2>${isKids ? 'What I love' : 'Interests'}</h2>${tags(person.interests)}</section>
      </article>
      <aside class="profile-side">
        ${isKids ? `<section class="panel intro-video">
          <h2>Introduction video</h2>
          <video controls playsinline preload="none" poster="media/kids-intros/${person.id}.webp" aria-label="Sample introduction for ${person.name}">
            <source src="media/kids-intros/${person.id}.mp4" type="video/mp4">
          </video>
          <p class="muted">Illustrated introduction for this sample profile.</p>
        </section>` : `<section class="panel intro-video">
          <h2>Introduction video</h2>
          <video controls playsinline preload="none" poster="${portrait(person)}" aria-label="Sample introduction video">
            <source src="media/tutors/${person.id}.mp4" type="video/mp4">
          </video>
          <p class="muted">Illustrative footage</p>
        </section>`}
        <section class="panel booking">
          <h2>Book a trial class</h2>
          <p>25 minutes · One-time fee</p>
          <p class="trial-price"><strong>US$10</strong> <span>Sample price</span></p>
          <button class="tutor-button" id="book-session" type="button">Book a session</button>
        </section>
      </aside>
    </div>
    <dialog class="schedule-dialog" aria-labelledby="schedule-title">
      <form method="dialog"><button class="dialog-close" aria-label="Close calendar">×</button></form>
      <h2 id="schedule-title">Find a time with ${person.name.split(' ')[0]}</h2>
      <p class="muted">25-minute trial · US$10 sample fee</p>
      <div class="schedule-layout">
        <section aria-label="Choose a date">
          <div class="calendar-nav">
            <button type="button" id="previous-days" aria-label="Previous month">‹</button>
            <h3 id="calendar-month" aria-live="polite"></h3>
            <button type="button" id="next-days" aria-label="Next month">›</button>
          </div>
          <div class="calendar-weekdays" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          <div class="calendar-days"></div>
        </section>
        <section class="time-panel" aria-label="Session time">
          <p id="choose-date">Choose an available date to see session times.</p>
          <div id="time-controls" hidden>
            <h3 id="chosen-day" aria-live="polite"></h3>
            <label for="zone">Your time zone</label>
            <select id="zone"></select>
            <p id="availability-message" class="muted" role="status"></p>
            <fieldset id="time-options" hidden><legend>Available times</legend><div class="slots"></div></fieldset>
            <button class="tutor-button" id="review" type="button" disabled>Review trial booking</button>
          </div>
        </section>
      </div>
    </dialog>
    <dialog class="trial-dialog" aria-labelledby="trial-title">
      <form method="dialog"><button class="dialog-close" aria-label="Close">×</button></form>
      <h2 id="trial-title">Review your trial</h2>
      <dl></dl>
      <p id="booking-note">Preview only. No payment will be taken and the tutor will not be notified.</p>
      <button id="confirm" class="tutor-button" type="button">Confirm demo booking</button>
    </dialog>`;

  const zoneSelect = main.querySelector('#zone');
  const dayList = main.querySelector('.calendar-days');
  const previousDays = main.querySelector('#previous-days');
  const nextDays = main.querySelector('#next-days');
  const slotList = main.querySelector('.slots');
  const review = main.querySelector('#review');
  const schedule = main.querySelector('.schedule-dialog');
  const dialog = main.querySelector('.trial-dialog');
  const timeControls = main.querySelector('#time-controls');
  const timeOptions = main.querySelector('#time-options');
  const availability = main.querySelector('#availability-message');
  const confirm = dialog.querySelector('#confirm');
  const slots = upcomingSlots(person, new Date());
  let selected = null;
  let selectedDay = '';
  const monthOf = (key) => new Date(key.slice(0, 7) + '-01T00:00:00Z');
  const monthOffset = (date, amount) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + amount, 1));
  const currentMonth = monthOf(dayKey(new Date(), learnerZone));
  let month = currentMonth;
  const lastMonth = monthOf(dayKey(slots.at(-1), learnerZone));
  zoneSelect.append(option('', 'Select your time zone'), ...zones.map((zone) =>
    option(zone, zone.replaceAll('_', ' ') + (zone === learnerZone ? ' (detected)' : ''))));

  function renderSlots() {
    const zone = zoneSelect.value;
    selected = null;
    review.disabled = true;
    const matching = zone ? slots.filter((slot) => dayKey(slot, zone) === selectedDay) : [];
    timeOptions.hidden = matching.length === 0;
    availability.textContent = zone
      ? (matching.length ? '' : 'No sessions on this date in your time zone. Choose another date.')
      : 'Select your time zone to see available times.';
    slotList.replaceChildren(...matching.map((slot) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'trial-time';
      radio.value = slot.toISOString();
      const time = document.createElement('span');
      time.textContent = format(slot, zone, { hour: 'numeric', minute: '2-digit' });
      label.append(radio, time);
      radio.addEventListener('change', () => {
        selected = slot;
        review.disabled = false;
      });
      return label;
    }));
  }

  function renderCalendar() {
    const zone = zoneSelect.value || learnerZone;
    const availableDays = new Set(slots.map((slot) => dayKey(slot, zone)));
    const offset = (month.getUTCDay() + 6) % 7;
    const totalDays = new Date(monthOffset(month, 1).getTime() - 1).getUTCDate();
    main.querySelector('#calendar-month').textContent = format(month, 'UTC', { month: 'long', year: 'numeric' });
    previousDays.disabled = month <= currentMonth;
    nextDays.disabled = month >= lastMonth;
    dayList.replaceChildren(...Array.from({ length: Math.ceil((offset + totalDays) / 7) * 7 }, (_, index) => {
      const number = index - offset + 1;
      if (number < 1 || number > totalDays) return document.createElement('span');
      const date = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth(), number));
      const key = dayKey(date, 'UTC');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = number;
      button.disabled = !availableDays.has(key);
      button.setAttribute('aria-label', format(date, 'UTC', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }));
      button.setAttribute('aria-pressed', String(key === selectedDay));
      button.addEventListener('click', () => {
        selectedDay = key;
        dayList.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        main.querySelector('#choose-date').hidden = true;
        timeControls.hidden = false;
        main.querySelector('#chosen-day').textContent = format(date, 'UTC', { weekday: 'long', month: 'long', day: 'numeric' });
        renderSlots();
        if (!zoneSelect.value) zoneSelect.focus();
      });
      return button;
    }));
  }

  zoneSelect.addEventListener('change', () => {
    renderCalendar();
    renderSlots();
  });
  previousDays.addEventListener('click', () => {
    month = monthOffset(month, -1);
    renderCalendar();
    if (previousDays.disabled) nextDays.focus();
  });
  nextDays.addEventListener('click', () => {
    month = monthOffset(month, 1);
    renderCalendar();
    if (nextDays.disabled) previousDays.focus();
  });
  const bookButton = main.querySelector('#book-session');
  bookButton.addEventListener('click', () => schedule.showModal());
  dialog.addEventListener('close', () => {
    if (!confirm.hidden) {
      schedule.showModal();
      review.focus();
    } else {
      bookButton.focus();
    }
  });
  review.addEventListener('click', () => {
    if (!selected) return;
    dialog.querySelector('h2').textContent = 'Review your trial';
    dialog.querySelector('#booking-note').textContent = 'Preview only. No payment will be taken and the tutor will not be notified.';
    confirm.hidden = false;
    const row = (name, value) => `<dt>${name}</dt><dd>${value}</dd>`;
    dialog.querySelector('dl').innerHTML =
      row('Tutor', person.name) +
      row('Your time', format(selected, zoneSelect.value, dateTime)) +
      row('Tutor time', format(selected, person.zone, dateTime)) +
      row('Duration', '25 minutes') + row('One-time fee', 'US$10 (sample)');
    schedule.close();
    dialog.showModal();
  });
  confirm.addEventListener('click', () => {
    if (!selected) return;
    const record = {
      tutorId: person.id,
      startsAt: selected.toISOString(),
      endsAt: endOf(selected).toISOString(),
      learnerTimeZone: zoneSelect.value,
      tutorTimeZone: person.zone,
      status: 'demo',
    };
    let saved = true;
    try {
      localStorage.setItem(`tall-bridge-trial:${person.id}`, JSON.stringify(record));
    } catch {
      saved = false;
    }
    dialog.querySelector('h2').textContent = 'Demo booking complete';
    dialog.querySelector('#booking-note').textContent = saved
      ? 'Saved in this browser. No payment was taken or notification sent.'
      : 'The demo booking was completed for this session. No payment was taken or notification sent.';
    confirm.hidden = true;
    dialog.querySelector('.dialog-close').focus();
  });
  renderCalendar();
  if (!isKids && location.hash === '#book-session') schedule.showModal();
}

if (tutor) showProfile(tutor);
else showDirectory();
