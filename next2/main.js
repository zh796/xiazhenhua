// ============================================
// Hash Router + Navigation
// ============================================

// Route map: hash → section id
const ROUTES = {
  '': 'page-home',
  '/': 'page-home',
  '/platform': 'page-platform',
  '/jibie': 'page-jibie',
  '/center': 'page-center',
  '/plan': 'page-plan',
};

// Get current route from hash
function getCurrentRoute() {
  const hash = location.hash.replace('#', '') || '/';
  return hash;
}

// Show the active page section, hide others
function showPage(route) {
  const sectionId = ROUTES[route] || 'page-home';
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.style.display = (sec.id === sectionId) ? '' : 'none';
  });
  // Update nav active state
  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    const isActive = (href === '#' + route);
    link.classList.toggle('active', isActive);
    link.toggleAttribute('aria-current', isActive ? 'page' : null);
  });
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  // Re-trigger entrance animations for newly visible section
  triggerEntranceAnimations();
}

// Navigate to a route
function navigateTo(route) {
  location.hash = route;
}

// Hash change handler
window.addEventListener('hashchange', () => {
  showPage(getCurrentRoute());
});

// ============================================
// Mobile Nav Toggle
// ============================================
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

// ============================================
// Entrance Animations (IntersectionObserver)
// ============================================
let observer = null;

function triggerEntranceAnimations() {
  if (observer) {
    observer.disconnect();
  }

  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // No animation: make all elements fully visible immediately
    document.querySelectorAll('.module-card, .studio-card, .studio-list-card, .jibie-card, .feature-item, .center-block').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // Re-observe elements in the visible section
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  const visibleSection = document.querySelector('.page-section[style=""], .page-section:not([style])');
  if (visibleSection) {
    visibleSection.querySelectorAll('.module-card, .studio-card, .studio-list-card, .jibie-card, .feature-item, .center-block').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 380ms ease-out, transform 380ms ease-out';
      observer.observe(el);
    });
  }
}

// ============================================
// Studio Filtering (platform page)
// ============================================
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  const filterBtns = document.querySelectorAll('.filter-btn');
  const studioCards = document.querySelectorAll('.studio-list-card[data-type]');

  filterBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const type = btn.dataset.filter;
  studioCards.forEach(card => {
    card.style.display = (type === 'all' || card.dataset.type === type) ? '' : 'none';
  });
});

// ============================================
// Init
// ============================================
showPage(getCurrentRoute());
