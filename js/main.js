/* FAQ Défimédoc — main.js */

// Charge Google Analytics (uniquement si l'utilisateur a accepté les cookies)
function loadGA() {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-YY4L3EQF3Y';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'G-YY4L3EQF3Y');
}

// Bandeau cookies
(function () {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const choice = localStorage.getItem('cookie-choice');
  if (choice) {
    banner.classList.add('hidden');
    if (choice === 'accepted') loadGA();
    return;
  }

  document.getElementById('cookie-accept').addEventListener('click', function () {
    localStorage.setItem('cookie-choice', 'accepted');
    banner.classList.add('hidden');
    loadGA();
  });

  document.getElementById('cookie-refuse').addEventListener('click', function () {
    localStorage.setItem('cookie-choice', 'refused');
    banner.classList.add('hidden');
  });
})();

// Accordion
function toggle(btn) {
  const item   = btn.closest('.accordion-item');
  const isOpen = item.classList.contains('open');
  item.closest('.accordion').querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Ouvre l'accordéon ciblé par l'ancre de l'URL (ex. #tuto-mcps) et défile jusqu'à lui
function openFromHash() {
  const item = document.getElementById(location.hash.slice(1));
  if (!item || !item.classList.contains('accordion-item')) return;
  if (!item.classList.contains('open')) toggle(item.querySelector('.accordion-btn'));
  item.scrollIntoView();
}
window.addEventListener('hashchange', openFromHash);
openFromHash();
document.fonts.ready.then(openFromHash); // recale après le chargement des polices, qui décale la page

// Surlignage du lien sidebar au scroll
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.faq-section');
  const navLinks = document.querySelectorAll('.sidebar nav a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.sidebar nav a[href="#${e.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));
});
