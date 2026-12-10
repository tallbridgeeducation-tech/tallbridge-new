const wechatHref = 'https://u.wechat.com/kOFqnC5POulkkILJzpvz464?s=4';
const supportHref = 'https://wa.me/message/MUXNECAUEGQRH1';
const lizzyWidget = document.createElement('div');
lizzyWidget.className = 'lizzy-widget';
lizzyWidget.innerHTML = `
  <button type="button" class="lizzy-launch" aria-label="Chat with Lizzy" aria-haspopup="dialog">
    <img src="media/lizzy.webp" alt="" width="26" height="32">
  </button>
  <dialog class="lizzy-dialog" aria-labelledby="lizzy-title">
    <header class="lizzy-header">
      <img src="media/lizzy.webp" alt="" width="34" height="40">
      <h2 id="lizzy-title">Chat with Lizzy</h2>
      <form method="dialog"><button type="submit" aria-label="Close Lizzy chat">×</button></form>
    </header>
    <div class="lizzy-log" role="log" aria-label="Chat messages"></div>
    <form class="lizzy-form">
      <label class="lizzy-sr-only" for="lizzy-message">Message Lizzy</label>
      <input id="lizzy-message" placeholder="Type your question" maxlength="220" required>
      <button type="button" class="lizzy-mic" hidden>Voice</button>
      <button type="submit">Send</button>
    </form>
    <p class="lizzy-status" role="status"></p>
    <div class="lizzy-prompts" aria-label="Talk to the support team">
      <a class="lizzy-support" href="${supportHref}">Get support on WhatsApp</a>
      <a class="lizzy-support" href="${wechatHref}">Get support on WeChat</a>
    </div>
  </dialog>`;
document.body.append(lizzyWidget);

const lizzyDialog = lizzyWidget.querySelector('dialog');
const lizzyLog = lizzyWidget.querySelector('.lizzy-log');
const lizzyForm = lizzyWidget.querySelector('.lizzy-form');
const lizzyInput = lizzyForm.querySelector('input');
const lizzyMic = lizzyWidget.querySelector('.lizzy-mic');
const lizzyStatus = lizzyWidget.querySelector('.lizzy-status');

function chatLine(message, speaker = 'Lizzy', link) {
  const line = document.createElement('p');
  line.className = speaker === 'Lizzy' ? 'lizzy-reply' : 'lizzy-user';
  const label = document.createElement('strong');
  label.textContent = speaker;
  line.append(label, document.createTextNode(message));
  if (link) {
    const anchor = document.createElement('a');
    anchor.href = link.href;
    anchor.textContent = link.label;
    line.append(' ', anchor);
  }
  lizzyLog.append(line);
  lizzyLog.scrollTop = lizzyLog.scrollHeight;
}

const words = [
  ['curious', 'wanting to know or learn more', 'I was curious about how birds find their way home.'],
  ['brave', 'ready to try something even if it feels scary', 'It was brave of me to ask a question in class.'],
  ['giggle', 'to laugh quietly or in little bursts', 'The puppet made us giggle.'],
  ['wonder', 'to think about something because you want to know more', 'I wonder what will happen next in the story.'],
  ['cheerful', 'noticeably happy and positive', 'My friend gave me a cheerful wave.'],
  ['patient', 'able to wait or keep trying calmly', 'I was patient while my friend found the right word.'],
  ['imagine', 'to picture something in your mind', 'Imagine a lizard who can talk!'],
];

async function defineWord(word) {
  const sample = words.find(([entry]) => entry === word);
  if (sample) {
    chatLine(`${word}: ${sample[1]}. Example: ${sample[2]}`);
    return;
  }
  lizzyStatus.textContent = 'Looking up that word…';
  try {
    const response = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(word), {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(6500),
    });
    if (response.status === 404) {
      chatLine(`I couldn’t find “${word}”. Check the spelling or try another word.`);
      return;
    }
    if (!response.ok) throw new Error('Dictionary unavailable');
    const entries = await response.json();
    const definition = entries[0]?.meanings?.[0]?.definitions?.[0];
    if (!definition?.definition) throw new Error('No definition returned');
    chatLine(`${word}: ${definition.definition}` + (definition.example ? ` Example: ${definition.example}` : ''));
  } catch {
    chatLine('The dictionary is unavailable right now. Try “meaning of curious” for a word from my practice list.');
  } finally {
    lizzyStatus.textContent = '';
  }
}

// Add approved FAQ answers and common phrasings here.
const lizzyFaqs = [
  { match: /reschedul|change.*(?:time|booking|lesson)|move.*(?:class|lesson)|cancel|refund|complaint|(?:payment|paid|card|charge).*(?:fail|twice|wrong|problem)|(?:missed|late).*(?:lesson|class)/,
    answer: 'The Tall Bridge team can help with changes to an existing lesson or a payment concern.' },
  { match: /join.*(?:class|lesson)|classin|classroom|connection|microphone|camera/,
    answer: 'Open your next lesson in the student portal and select Join class. In this preview, the button opens the ClassIn instructions.' },
  { match: /attendance|monthly report|progress report|export.*(?:report|pdf)/,
    answer: 'You can see attendance under Overview. To save a monthly report, open Progress & reports, select a month, and choose Export report as PDF.' },
];

function respond(message) {
  const text = message.trim().toLowerCase();
  const lookup = text.match(/^(?:define |meaning of |what does )([a-z]{2,30})(?: mean)?[?.!]?$/);
  if (lookup) return defineWord(lookup[1]);
  if (/word of the day|daily word/.test(text)) {
    const [word, meaning, example] = words[Math.floor(Date.now() / 86_400_000) % words.length];
    return chatLine(`Today’s word is ${word}. It means ${meaning}. ${example} Can you use it in a sentence?`);
  }
  const faq = lizzyFaqs.find(({ match }) => match.test(text));
  if (faq) return chatLine(faq.answer);
  if (/support|whats ?app|email|human|contact|reach out|problem|technical|issues?|talk to (someone|a person)/.test(text)) {
    return chatLine('You can message the Tall Bridge team for help with bookings, accounts or finding a class.');
  }
  if (/choose a class|which class|what class|recommend|suitab|class for|lesson for|classes for/.test(text)) {
    return chatLine('For children, Tall Bridge Kids covers reading, writing, speaking, listening and school English. For adults, the tutor directory can help you find conversation or workplace practice. If you’re unsure where to start, the team can help you choose.');
  }
  if (/group coach|corporate training|train our team|my team|business english|healthcare english|customer service|customer support/.test(text)) {
    return chatLine('Tall Bridge Education offers customer support English across industries, with group coaching for teams. See what your team can practise and how we assess progress.', 'Lizzy', {href: 'business.html', label: 'Explore team training'});
  }
  if (/book|trial|calendar|price|cost|pay|time zone/.test(text)) {
    const kids = location.pathname.split('/').at(-1).startsWith('kids');
    return chatLine('To preview a 25-minute trial, choose a tutor, open their calendar and pick a time in your time zone. The sample fee is US$10. Preview bookings do not charge you.', 'Lizzy', {href: kids ? 'kids-tutors.html' : 'tutors.html', label: 'Browse tutors'});
  }
  if (/kids|child|reading|phonics/.test(text)) return chatLine('Tall Bridge Kids has practice for reading, writing, speaking, listening and school English.', 'Lizzy', {href: 'kids.html', label: 'Explore Kids'});
  if (/sign up|log in|account/.test(text)) return chatLine('You can explore the account screens in the preview. Live account access is still being set up.', 'Lizzy', {href: 'account.html', label: 'See account options'});
  if (/tutor|teacher/.test(text)) return chatLine('You can read tutor profiles and see how each tutor teaches before choosing a session.', 'Lizzy', {href: 'tutors.html', label: 'Explore tutors'});
  if (/how was my day|how are you|practice|practise|^hi[!. ]*$|hello/.test(text)) return chatLine('Tell me one thing you did today. You can start with “Today I…”');
  if (/sad|tired|hard|upset|bad day/.test(text)) return chatLine('That sounds like a difficult day. To practise describing it, try “I felt ___ because ___.”');
  if (/today|yesterday|happy|excited|i went|i played|i saw|i had/.test(text)) return chatLine('Let’s add one detail. Where did it happen, or how did you feel? Try answering in a full sentence.');
  chatLine('Could you tell me a little more about what you need help with?');
}

let busy = false;
async function sendChat(value) {
  const message = value.trim();
  if (!message || busy) return;
  busy = true;
  chatLine(message, 'You');
  lizzyInput.value = '';
  try {
    await respond(message);
    chatLine('Would you like to speak with someone? You can reach the Tall Bridge team using either link below.');
  } finally {
    busy = false;
  }
}

function openLizzy() {
  if (!lizzyLog.hasChildNodes()) {
    const [word, meaning, example] = words[Math.floor(Date.now() / 86_400_000) % words.length];
    chatLine('Hi, I’m Lizzy, your English buddy! How’s your day going?');
    chatLine(`Today’s word is ${word}. It means ${meaning}. ${example} Is there anything I can help you with?`);
  }
  if (!lizzyDialog.open) lizzyDialog.showModal();
}

document.addEventListener('click', (event) => {
  if (event.target.closest('.lizzy-launch, [data-open-lizzy]')) openLizzy();
});
lizzyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  sendChat(lizzyInput.value);
});
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (Recognition) {
  const recognition = new Recognition();
  recognition.lang = 'en-GB';
  lizzyMic.hidden = false;
  lizzyMic.title = 'Dictate a message using your browser’s speech recognition';
  lizzyMic.addEventListener('click', () => {
    try {
      recognition.start();
      lizzyMic.disabled = true;
      lizzyStatus.textContent = 'Listening with your browser’s speech recognition…';
    } catch {
      lizzyStatus.textContent = 'Voice is unavailable. You can type your message.';
    }
  });
  recognition.addEventListener('result', (event) => {
    lizzyInput.value = event.results[0][0].transcript.slice(0, 220);
    lizzyInput.focus();
    lizzyStatus.textContent = 'Check your words, then press Send.';
  });
  recognition.addEventListener('error', () => {
    lizzyStatus.textContent = 'Voice is unavailable. You can type your message.';
  });
  recognition.addEventListener('end', () => {
    lizzyMic.disabled = false;
    if (lizzyStatus.textContent.startsWith('Listening')) lizzyStatus.textContent = '';
  });
  lizzyDialog.addEventListener('close', () => recognition.abort());
}
