/* ═══════════════════════════════════════════════════════════
   SWYN — Main JavaScript
   Handles: sticky nav, hamburger menu, smooth scroll,
   modals, scroll-triggered fade-ins
   ═══════════════════════════════════════════════════════════ */

// ── DOM References ──────────────────────────────────────
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const clientModal = document.getElementById('clientModal');
const expertModal = document.getElementById('expertModal');

// ── Sticky Nav ──────────────────────────────────────────
function handleScroll() {
  if (window.scrollY > 60) {
    nav.classList.add('nav--scrolled');
  } else {
    nav.classList.remove('nav--scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // initial check

// ── Hamburger Menu ──────────────────────────────────────
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('nav__hamburger--open');
  navLinks.classList.toggle('nav__links--open');
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('nav__hamburger--open');
    navLinks.classList.remove('nav__links--open');
  });
});

// ── Smooth Scroll ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = nav.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  });
});

// ── Modal Management ────────────────────────────────────
function openModal(modal) {
  modal.classList.add('modal--open');
  document.body.classList.add('no-scroll');
}

function closeModal(modal) {
  modal.classList.remove('modal--open');
  document.body.classList.remove('no-scroll');
}

// Open client form modal
document.getElementById('openClientForm').addEventListener('click', () => {
  openModal(clientModal);
});

// Open expert form modal
document.getElementById('openExpertForm').addEventListener('click', () => {
  openModal(expertModal);
});

// Also open client modal from hero "Tell us what you need" and nav "Hire an expert"
document.querySelectorAll('a[href="#hire"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const hireSection = document.getElementById('hire');
    const navHeight = nav.offsetHeight;
    const targetPosition = hireSection.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  });
});

// Close modals via backdrop or close button
document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', () => {
    const modalId = el.getAttribute('data-close');
    const modal = document.getElementById(modalId);
    if (modal) closeModal(modal);
  });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal--open').forEach(modal => {
      closeModal(modal);
    });
  }
});

// ── Form Submission (prevent default for now) ───────────
document.querySelectorAll('.form').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log('Form submitted:', data);

    // Show a simple thank you state
    const modal = form.closest('.modal');
    const content = modal.querySelector('.modal__content');
    content.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem;">
        <h2 style="font-family: var(--font-display); font-weight: 700; font-size: 1.75rem; color: var(--text-cream); margin-bottom: 1rem;">
          Thank you.
        </h2>
        <p style="color: var(--text-mid); font-size: 0.9375rem; margin-bottom: 2rem;">
          We've received your submission. Someone from SWYN will be in touch shortly.
        </p>
        <button class="btn btn--ghost" onclick="location.reload()" style="display: inline-flex;">
          Close
        </button>
      </div>
    `;
  });
});

// ── Scroll-triggered Fade-in Animations ─────────────────
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in--visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px',
  }
);

fadeElements.forEach((el) => {
  fadeObserver.observe(el);
});

// ── Staggered fade-in for grid items ────────────────────
const staggerContainers = document.querySelectorAll('.stats, .steps, .functions-grid, .bench-stats');

staggerContainers.forEach(container => {
  const children = container.children;
  Array.from(children).forEach((child, index) => {
    child.style.opacity = '0';
    child.style.transform = 'translateY(20px)';
    child.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s`;
  });

  const staggerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          Array.from(entry.target.children).forEach(child => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          });
          staggerObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  staggerObserver.observe(container);
});
