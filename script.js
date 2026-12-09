// ===== Mobile menu =====
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// ===== Scroll reveal =====
const revealObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ===== Active nav link highlighting =====
const links = [...navLinks.querySelectorAll('a')];
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => sectionObs.observe(s));

// ===== Back to top =====
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 500), { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Contact form validation =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const rules = {
  name:    v => v.trim().length >= 2 || 'Please enter your name.',
  email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.',
  subject: v => v.trim().length >= 3 || 'Please enter a subject.',
  message: v => v.trim().length >= 10 || 'Message should be at least 10 characters.'
};
function check(field) {
  const input = form.elements[field];
  const result = rules[field](input.value);
  document.getElementById(field + 'Err').textContent = result === true ? '' : result;
  input.classList.toggle('invalid', result !== true);
  return result === true;
}
Object.keys(rules).forEach(f => form.elements[f].addEventListener('blur', () => check(f)));
form.addEventListener('submit', e => {
  e.preventDefault();
  status.textContent = '';
  const ok = Object.keys(rules).map(check).every(Boolean);
  if (!ok) return;
  // No backend: open the visitor's email app with the message pre-filled.
  // To use a real form service, replace this block with a fetch() to your endpoint.
  const body = `Name: ${form.name.value}\nEmail: ${form.email.value}\n\n${form.message.value}`;
  window.location.href = `mailto:halithanaskath136@gmail.com?subject=${encodeURIComponent(form.subject.value)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Opening your email app… (a backend is needed for direct delivery)';
  form.reset();
});
