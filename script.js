'use strict';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const topLink = document.querySelector('#back-to-top');
const progress = document.querySelector('.reading-progress');
let framePending = false;
function updateScroll() {
  const y = window.scrollY;
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (distance > 0 ? Math.min(1, Math.max(0, y / distance)) : 0) + ')';
  topLink.hidden = y < 520;
  framePending = false;
}
function queueScroll() {
  if (!framePending) {
    framePending = true;
    requestAnimationFrame(updateScroll);
  }
}
addEventListener('scroll', queueScroll, { passive: true });
addEventListener('resize', queueScroll);
updateScroll();
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.dataset.reveal = 'shown';
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.1 });
  for (const panel of document.querySelectorAll('.panel:not(.counter-panel)')) {
    if (panel.getBoundingClientRect().top > window.innerHeight) {
      panel.dataset.reveal = 'waiting';
      observer.observe(panel);
    }
  }
}
const copy = document.querySelector('#copy-email-btn');
const status = document.querySelector('#copy-status');
if (navigator.clipboard && window.isSecureContext) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      status.textContent = 'Email copied.';
    } catch {
      status.textContent = 'Could not copy. You can select the address instead.';
    }
  });
} else {
  copy.hidden = true;
}
