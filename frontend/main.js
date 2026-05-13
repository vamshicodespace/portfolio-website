/* ==============================================
   VAMSHI PORTFOLIO — main.js
   Clean, modular, performance-optimized
   ============================================== */

'use strict';

// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 800);
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');
const body        = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
  body.classList.remove('dark-mode');
  body.classList.add('light-mode');
  themeIcon.className = 'fa-solid fa-sun';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ===== HAMBURGER / MOBILE MENU =====
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobLinks   = document.querySelectorAll('.mob-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

mobLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ===== TYPING EFFECT =====
const roles = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'UI/UX Designer',
  'React Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing');

function type() {
  const current = roles[roleIndex];
  const displayed = current.substring(0, charIndex);
  if (typingEl) typingEl.textContent = displayed;

  const typeSpeed   = isDeleting ? 60 : 100;
  const pauseEnd    = 1600;
  const pauseStart  = 300;

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; type(); }, pauseEnd);
    return;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, pauseStart);
    return;
  }

  charIndex += isDeleting ? -1 : 1;
  setTimeout(type, typeSpeed);
}

type();

// ===== SCROLL PROGRESS BAR =====
const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
  const scrollTop    = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}, { passive: true });

// ===== NAVBAR: STICKY + ACTIVE LINK =====
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

const onScroll = () => {
  // Sticky
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Back to top
  const backTop = document.getElementById('back-top');
  if (backTop) backTop.classList.toggle('visible', window.scrollY > 400);

  // Active link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};

window.addEventListener('scroll', onScroll, { passive: true });

// ===== BACK TO TOP =====
const backTop = document.getElementById('back-top');
if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== CUSTOM CURSOR =====
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  }
}, { passive: true });

// Smooth follower with RAF
function animateFollower() {
  if (follower) {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Hover effect on interactive elements
const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .c-card');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor?.classList.add('active');
    follower?.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor?.classList.remove('active');
    follower?.classList.remove('active');
  });
});

// ===== SKILL FILTER TABS =====
const tabs       = document.querySelectorAll('.skill-tab');
const skillCards = document.querySelectorAll('.skill-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    skillCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) card.style.animation = 'none';
    });
  });
});

// ===== SKILL PROGRESS BARS (Intersection Observer) =====
const skillFills = document.querySelectorAll('.skill-fill');

const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width  = target.dataset.width || '0';
      target.style.width = width + '%';
      barObserver.unobserve(target);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => barObserver.observe(fill));

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect   = this.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const ripple = document.createElement('span');

    ripple.classList.add('ripple');
    ripple.style.cssText = `
      left: ${x}px;
      top: ${y}px;
      width: 1px;
      height: 1px;
    `;

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {

    let valid = true;

    // Name
    const nameInput = document.getElementById('name');
    const nameErr   = document.getElementById('name-err');
    if (nameInput.value.trim().length < 2) {
      nameInput.classList.add('error');
      nameErr.textContent = 'Please enter your name.';
      valid = false;
    } else {
      nameInput.classList.remove('error');
      nameErr.textContent = '';
    }

    // Email
    const emailInput = document.getElementById('email');
    const emailErr   = document.getElementById('email-err');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
      emailInput.classList.add('error');
      emailErr.textContent = 'Please enter a valid email.';
      valid = false;
    } else {
      emailInput.classList.remove('error');
      emailErr.textContent = '';
    }

    // Message
    const msgInput = document.getElementById('message');
    const msgErr   = document.getElementById('msg-err');
    if (msgInput.value.trim().length < 10) {
      msgInput.classList.add('error');
      msgErr.textContent = 'Message must be at least 10 characters.';
      valid = false;
    } else {
      msgInput.classList.remove('error');
      msgErr.textContent = '';
    }

    if (!valid) {
      e.preventDefault();
      return;
    }

    // Animate button
    const btn  = document.getElementById('submit-btn');
    const span = btn.querySelector('span');
    if (btn && span) {
      btn.disabled  = true;
      span.textContent = 'Sending...';
    }
    // Form will submit naturally to formsubmit.co
  });

  // Live validation cleanup
  ['name', 'email', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => el.classList.remove('error'));
    }
  });
}

// ===== SMOOTH SCROLL for nav links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
