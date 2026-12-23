/* FitZone: mobile navigation, class filtering and demo form interaction. */
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

// Filter schedule table without reloading the page.
const filters = document.querySelectorAll('.filter');
const rows = document.querySelectorAll('tbody tr[data-category]');
const scheduleStatus = document.getElementById('schedule-status');
function filterSchedule(category) {
  let count = 0;
  rows.forEach(row => {
    const visible = category === 'All' || row.dataset.category === category;
    row.hidden = !visible;
    if (visible) count++;
  });
  filters.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  scheduleStatus.textContent = category === 'All' ? 'Showing all ' + count + ' classes.' : 'Showing ' + count + ' ' + category.toLowerCase() + ' classes.';
}
filters.forEach(button => button.addEventListener('click', () => filterSchedule(button.dataset.filter)));
document.querySelectorAll('[data-program]').forEach(link => link.addEventListener('click', () => filterSchedule(link.dataset.program)));

// Selecting a membership plan pre-fills the registration form.
const plan = document.getElementById('plan');
const form = document.getElementById('join-form');
const formStatus = document.getElementById('form-status');
form.querySelector('button[type=submit]').disabled = false;
document.querySelectorAll('[data-plan]').forEach(link => link.addEventListener('click', () => {
  plan.value = link.dataset.plan;
  formStatus.hidden = true;
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  if (!name) {
    form.elements.name.setCustomValidity('Please enter a name.');
    form.elements.name.reportValidity();
    return;
  }
  const chosen = plan.value;
  formStatus.textContent = 'Thank you, ' + name + '! Your ' + chosen + ' demo request is complete. No information was sent or saved.';
  form.reset();
  formStatus.hidden = false;
});
form.elements.name.addEventListener('input', () => form.elements.name.setCustomValidity(''));
form.addEventListener('input', () => { formStatus.hidden = true; });
document.getElementById('year').textContent = new Date().getFullYear();
