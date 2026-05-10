
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const feedback = document.getElementById('form-feedback');
const form = document.getElementById('contact-form');

const setTheme = (theme) => {
  if (theme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<span class="toggle-icon">☀️</span>';
  } else {
    body.classList.remove('dark-mode');
    themeToggle.innerHTML = '<span class="toggle-icon">🌙</span>';
  }
  localStorage.setItem('portfolio-theme', theme);
};

const storedTheme = localStorage.getItem('portfolio-theme');
setTheme(storedTheme === 'dark' ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const nextTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
  setTheme(nextTheme);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    feedback.textContent = 'Please fill in all required fields.';
    feedback.style.color = '#f97316';
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    feedback.style.color = '#f97316';
    return;
  }

  feedback.textContent = 'Thanks for your message! I will reply soon.';
  feedback.style.color = '#22c55e';
  form.reset();
});