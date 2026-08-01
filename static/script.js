// ===================== Year =====================
document.getElementById('year').textContent = new Date().getFullYear();

// ===================== Header scroll state =====================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ===================== Mobile menu =====================
const menuBtn = document.getElementById('menuBtn');
const navbar = document.getElementById('navbar');

menuBtn.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  menuBtn.classList.toggle('open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

navbar.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ===================== Active nav link on scroll =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a[data-nav]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => navObserver.observe(sec));

// ===================== Scroll reveal =====================
const revealTargets = document.querySelectorAll(
  '.about-grid, .exp-entry, .project-card, .skill-group, .edu-item, .contact-grid'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

// ===================== Phone mockup view cycler =====================
const views = document.querySelectorAll('.view');
const renderLabel = document.getElementById('renderLabel');
const labels = ['rendering: WalletScreen.kt', 'rendering: MatchCard.kt', 'rendering: DynamicFormSheet.kt'];
let viewIndex = 0;

if (views.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    views[viewIndex].classList.remove('is-active');
    viewIndex = (viewIndex + 1) % views.length;
    views[viewIndex].classList.add('is-active');
    if (renderLabel) renderLabel.textContent = labels[viewIndex];
  }, 3200);
}

// ===================== Contact form =====================
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const toast = document.getElementById('toast');

let toastTimer;
function showToast(message, isError = false) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.toggle('error', isError);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (result.success) {
      showToast('Message sent — I\'ll reply soon.');
      form.reset();
    } else {
      showToast(result.error || 'Something went wrong. Try again.', true);
    }
  } catch (err) {
    showToast('Network error. Please try again later.', true);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send message';
  }
});
