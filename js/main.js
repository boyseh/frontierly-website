// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const header = document.querySelector('.site-header');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // Close menu after tapping a nav link
  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Before/After draggable comparison slider
(function initCompareSlider() {
  const frame = document.getElementById('compare');
  const before = document.getElementById('compareBefore');
  const handle = document.getElementById('compareHandle');
  if (!frame || !before || !handle) return;

  const frameEl = frame.querySelector('.compare-frame');
  let dragging = false;

  function setPosition(percent) {
    const clamped = Math.min(100, Math.max(0, percent));
    before.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    handle.style.left = `${clamped}%`;
  }

  function percentFromClientX(clientX) {
    const rect = frameEl.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  function onMove(clientX) {
    setPosition(percentFromClientX(clientX));
  }

  // Mouse
  frameEl.addEventListener('mousedown', (e) => {
    dragging = true;
    onMove(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) onMove(e.clientX);
  });
  window.addEventListener('mouseup', () => { dragging = false; });

  // Touch
  frameEl.addEventListener('touchstart', (e) => {
    dragging = true;
    onMove(e.touches[0].clientX);
  }, { passive: true });
  frameEl.addEventListener('touchmove', (e) => {
    if (dragging) onMove(e.touches[0].clientX);
  }, { passive: true });
  frameEl.addEventListener('touchend', () => { dragging = false; });

  // Keyboard accessibility: focus the handle and use arrow keys
  handle.setAttribute('tabindex', '0');
  handle.setAttribute('role', 'slider');
  handle.setAttribute('aria-label', 'Drag to compare before and after');
  handle.setAttribute('aria-valuemin', '0');
  handle.setAttribute('aria-valuemax', '100');
  handle.style.pointerEvents = 'auto';
  handle.style.cursor = 'ew-resize';

  let currentPercent = 50;
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { currentPercent = Math.max(0, currentPercent - 5); setPosition(currentPercent); }
    if (e.key === 'ArrowRight') { currentPercent = Math.min(100, currentPercent + 5); setPosition(currentPercent); }
    handle.setAttribute('aria-valuenow', String(Math.round(currentPercent)));
  });

  setPosition(50);
})();

// Contact form — placeholder submit handling until a real destination is wired up
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Thanks! This form isn't connected to anything yet — for now, please email hello@frontierly.com directly.");
  });
}
