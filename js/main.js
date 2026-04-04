/* ==========================================================
   FAQ Défimédoc — main.js
   ========================================================== */

/* ── Accordion ─────────────────────────────────────────── */
function toggle(btn) {
  const item   = btn.closest('.accordion-item');
  const isOpen = item.classList.contains('open');
  // Ferme tous les items du même groupe accordion
  item.closest('.accordion').querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
  // Ouvre celui-ci si c'était fermé
  if (!isOpen) item.classList.add('open');
}

/* ── Sidebar — surlignage au scroll ────────────────────── */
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
