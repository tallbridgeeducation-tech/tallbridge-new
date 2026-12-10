const requestedView = new URLSearchParams(location.search).get('view');
const views = [...document.querySelectorAll('[data-view]')];
const activeView = views.find((section) => section.dataset.view === requestedView) ?? views[0];
views.forEach((section) => {
  section.hidden = section !== activeView;
});
document.body.dataset.view = activeView.dataset.view;
document.title = activeView.querySelector('h1').textContent + ' | Tall Bridge Education';

const feedback = document.querySelector('.account-feedback');
const demoLink = feedback.querySelector('a');
const demoUrl = 'https://tall-bridge-lizzie.iamfemiolugbade.chatgpt.site/';
const messages = {
  login: 'Live login is unavailable in this preview.',
  reset: 'Password reset is unavailable in this preview.',
};

function showFeedback(message, isLogin) {
  feedback.querySelector('p').textContent = message;
  demoLink.href = isLogin ? 'student.html' : demoUrl + '#onboarding';
  demoLink.textContent = isLogin ? 'Open learner demo' : 'Try the sample assessment';
  feedback.hidden = false;
  demoLink.focus();
}

document.querySelectorAll('[data-provider]').forEach((button) => {
  button.addEventListener('click', () => {
    showFeedback(button.dataset.provider + ' authentication is unavailable in this preview.', requestedView === 'login');
  });
});

document.querySelectorAll('form[data-preview]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const action = form.dataset.preview;
    form.reset();
    if (action === 'signup') {
      location.assign(demoUrl + '#onboarding');
      return;
    }
    showFeedback(messages[action], true);
  });
});
