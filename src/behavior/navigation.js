const trigger = document.querySelector('.menu-toggle');
const menu = document.getElementById(trigger.getAttribute('aria-controls'));
const compactNavigation = window.matchMedia('(max-width: 1060px)');

function closeMenu() {
  trigger.setAttribute('aria-expanded', 'false');
}

trigger.addEventListener('click', () => {
  const open = trigger.getAttribute('aria-expanded') === 'true';
  trigger.setAttribute('aria-expanded', String(!open));
});
compactNavigation.addEventListener('change', closeMenu);
menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (compactNavigation.matches && link) {
    closeMenu();
    if (link.getAttribute('href').startsWith('#')) {
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
    }
  }
});
trigger.closest('header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    trigger.focus();
  }
});
