/* ============================================
   MediCare+ — Main JavaScript
   Global functionality: Navbar, Theme, Scroll, 
   Components injection, Page loader
   ============================================ */

// ─── Navbar HTML ───
function getNavbar(activePage) {
  const links = [
    { href: 'index.html', label: 'Home', id: 'home' },
    { href: 'pages/services.html', label: 'Services', id: 'services' },
    { href: 'pages/doctors.html', label: 'Doctors', id: 'doctors' },
    { href: 'pages/appointment.html', label: 'Appointment', id: 'appointment' },
    { href: 'pages/contact.html', label: 'Contact', id: 'contact' }
  ];

  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix = isSubPage ? '../' : '';

  return `
  <nav class="navbar" id="mainNav">
    <div class="nav-container">
      <a href="${prefix}index.html" class="nav-logo">
        <span class="logo-icon">🏥</span>
        MediCare<span class="logo-plus">+</span>
      </a>
      <div class="nav-links" id="navLinks">
        ${links.map(l => {
          let href = l.id === 'home' ? `${prefix}index.html` : `${prefix}pages/${l.id}.html`;
          if (l.id === 'home' && !isSubPage) href = 'index.html';
          if (l.id !== 'home' && isSubPage) href = `${l.id}.html`;
          return `<a href="${href}" class="nav-link ${activePage === l.id ? 'active' : ''}">${l.label}</a>`;
        }).join('')}
      </div>
      <div class="nav-actions">
        <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">☀️</button>
        <a href="${isSubPage ? '' : 'pages/'}appointment.html" class="btn btn-primary nav-cta">Book Now</a>
        <button class="nav-hamburger" id="navHamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>`;
}

// ─── Footer HTML ───
function getFooter() {
  const isSubPage = window.location.pathname.includes('/pages/');
  const prefix = isSubPage ? '../' : '';

  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${prefix}index.html" class="nav-logo">
            <span class="logo-icon">🏥</span>
            MediCare<span class="logo-plus">+</span>
          </a>
          <p>Providing world-class healthcare with compassion and cutting-edge technology. Your health is our priority.</p>
          <div class="footer-social">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
        <div class="footer-column">
          <h4>Quick Links</h4>
          <a href="${prefix}index.html">Home</a>
          <a href="${prefix}pages/services.html">Services</a>
          <a href="${prefix}pages/doctors.html">Doctors</a>
          <a href="${prefix}pages/appointment.html">Appointment</a>
          <a href="${prefix}pages/contact.html">Contact</a>
        </div>
        <div class="footer-column">
          <h4>Services</h4>
          <a href="${prefix}pages/services.html">Cardiology</a>
          <a href="${prefix}pages/services.html">Neurology</a>
          <a href="${prefix}pages/services.html">Orthopedics</a>
          <a href="${prefix}pages/services.html">Dermatology</a>
          <a href="${prefix}pages/services.html">Pediatrics</a>
        </div>
        <div class="footer-column">
          <h4>Newsletter</h4>
          <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:1rem;">Get health tips & updates delivered to your inbox.</p>
          <form class="newsletter-form" id="newsletterForm">
            <input type="email" placeholder="Enter your email" required>
            <button type="submit">→</button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 MediCare+. All rights reserved.</p>
        <div class="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>`;
}

// ─── Chat Widget HTML ───
function getChatWidget() {
  return `
  <div class="chat-widget" id="chatWidget">
    <div class="chat-window" id="chatWindow">
      <div class="chat-header">
        <div class="chat-header-avatar">🤖</div>
        <div class="chat-header-info">
          <h4>MediCare+ Assistant</h4>
          <span>● Online</span>
        </div>
      </div>
      <div class="chat-messages" id="chatMessages">
        <div class="chat-msg bot">Hi! 👋 I'm your MediCare+ assistant. How can I help you today?</div>
      </div>
      <div class="chat-input-area">
        <input type="text" id="chatInput" placeholder="Type a message..." />
        <button id="chatSend">➤</button>
      </div>
    </div>
    <button class="chat-toggle" id="chatToggle">
      💬
      <span class="chat-badge">1</span>
    </button>
  </div>`;
}

// ─── Back to Top ───
function getBackToTop() {
  return `<button class="back-to-top" id="backToTop" aria-label="Back to top">↑</button>`;
}

// ─── Toast Container ───
function getToastContainer() {
  return `<div class="toast-container" id="toastContainer"></div>`;
}

// ─── Page Loader ───
function getPageLoader() {
  return `<div class="page-loader" id="pageLoader"><div class="loader-spinner"></div></div>`;
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Determine active page
  const path = window.location.pathname;
  let activePage = 'home';
  if (path.includes('services')) activePage = 'services';
  else if (path.includes('doctors')) activePage = 'doctors';
  else if (path.includes('appointment')) activePage = 'appointment';
  else if (path.includes('contact')) activePage = 'contact';

  // Inject components
  document.body.insertAdjacentHTML('afterbegin', getPageLoader());
  document.body.insertAdjacentHTML('afterbegin', getNavbar(activePage));

  const mainContent = document.getElementById('mainContent');
  if (mainContent) {
    mainContent.insertAdjacentHTML('afterend', getFooter());
  } else {
    document.body.insertAdjacentHTML('beforeend', getFooter());
  }

  document.body.insertAdjacentHTML('beforeend', getChatWidget());
  document.body.insertAdjacentHTML('beforeend', getBackToTop());
  document.body.insertAdjacentHTML('beforeend', getToastContainer());

  // Initialize all features
  initPageLoader();
  initNavbar();
  initScrollReveal();
  initChatWidget();
  initBackToTop();
  initNewsletter();
});

// ─── Page Loader ───
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('loaded'), 300);
    setTimeout(() => loader.remove(), 800);
  });
}

// ─── Navbar ───
function initNavbar() {
  const nav = document.getElementById('mainNav');
  const hamburger = document.getElementById('navHamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ─── Scroll Reveal ───
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ─── Chat Widget ───
function initChatWidget() {
  const toggle = document.getElementById('chatToggle');
  const window_ = document.getElementById('chatWindow');
  const input = document.getElementById('chatInput');
  const send = document.getElementById('chatSend');
  const messages = document.getElementById('chatMessages');
  const badge = toggle.querySelector('.chat-badge');

  let isOpen = false;

  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    window_.classList.toggle('open', isOpen);
    if (isOpen) {
      badge.style.display = 'none';
      input.focus();
    }
  });

  const botResponses = [
    "I'd be happy to help! You can book an appointment through our Appointment page.",
    "Our doctors are available Monday through Saturday. Would you like to schedule a visit?",
    "For emergencies, please call our 24/7 helpline at +1 (555) 123-4567.",
    "We offer a wide range of services including Cardiology, Neurology, Orthopedics, and more!",
    "You can find our clinic at 123 Medical Drive, Healthcare City. We're open 8AM to 10PM.",
    "Thank you for reaching out! Is there anything else I can help you with?",
  ];

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    messages.innerHTML += `<div class="chat-msg user">${text}</div>`;
    input.value = '';
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      const resp = botResponses[Math.floor(Math.random() * botResponses.length)];
      messages.innerHTML += `<div class="chat-msg bot">${resp}</div>`;
      messages.scrollTop = messages.scrollHeight;
    }, 800 + Math.random() * 700);
  }

  send.addEventListener('click', sendMessage);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

// ─── Back to Top ───
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Newsletter ───
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thank you for subscribing! 🎉', 'success');
    form.reset();
  });
}

// ─── Toast Notification ───
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}
