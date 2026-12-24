/* FAQ Défimédoc — main.js */

let gaActive = false; // vrai uniquement après acceptation des cookies

// Charge Google Analytics (uniquement si l'utilisateur a accepté les cookies)
function loadGA() {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-YY4L3EQF3Y';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', 'G-YY4L3EQF3Y');
  gaActive = true;
}

// Envoie un événement à Google Analytics ; sans acceptation, rien n'est envoyé ni mis en attente
function track(name, params) {
  if (gaActive) gtag('event', name, params);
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
function setOpen(item, open) {
  item.classList.toggle('open', open);
  item.querySelector('.accordion-btn').setAttribute('aria-expanded', open);
}

function toggle(btn) {
  const item   = btn.closest('.accordion-item');
  const isOpen = item.classList.contains('open');
  item.closest('.accordion').querySelectorAll('.accordion-item.open').forEach(i => setOpen(i, false));
  if (!isOpen) {
    setOpen(item, true);
    track('faq_open', { question_id: item.id });
  }
}

// Recherche : filtre questions et réponses, sans tenir compte des accents ni des majuscules
const clearSearch = (function () {
  const input    = document.getElementById('faq-search');
  const status   = document.getElementById('search-status');
  const noResult = document.getElementById('no-result');
  const sections = [...document.querySelectorAll('.faq-section')];
  const normalize = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/’/g, "'").replace(/œ/g, 'oe').replace(/\s+/g, ' ').trim();
  const items = [...document.querySelectorAll('.accordion-item')]
    .map(el => {
      const section = el.closest('.faq-section'); // « factures mfo » doit trouver la question de la rubrique MFO
      return { el, text: normalize([section.id, section.querySelector('h2').textContent, el.textContent].join(' ')) };
    });
  let timer, lastSent;

  function filter() {
    const words = normalize(input.value).split(' ').filter(Boolean)
      .map(w => w.length > 3 ? w.replace(/[sx]$/, '') : w); // « factures » trouve aussi « facture »
    let count = 0;
    items.forEach(({ el, text }) => {
      el.hidden = !words.every(w => text.includes(w));
      if (!el.hidden) count++;
    });
    sections.forEach(s => { s.hidden = !s.querySelector('.accordion-item:not([hidden])'); });
    noResult.hidden = count > 0;
    status.textContent = !words.length ? '' : count === 0 ? 'Aucun résultat' : count + (count > 1 ? ' résultats' : ' résultat');

    clearTimeout(timer);
    if (count === 0) timer = setTimeout(trackNoResult, 1500);
  }

  // Jamais d'envoi si la recherche contient un e-mail (même en cours de saisie : « prenom.nom ») ou un chiffre
  function trackNoResult() {
    const term = normalize(input.value);
    if (term.length < 3 || term === lastSent || /[@\p{N}]|\S\.\S/u.test(term)) return;
    lastSent = term;
    track('faq_search_no_result', { search_term: term.slice(0, 100) });
  }

  function clear() {
    if (!input.value) return false;
    input.value = '';
    filter();
    return true;
  }

  input.addEventListener('input', filter);
  input.addEventListener('keydown', e => { if (e.key === 'Escape') clear(); });
  // Un lien interne peut viser une section masquée par la recherche
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    clear();
    if (link.hash === location.hash) openFromHash(); // même lien recliqué : hashchange ne se déclenche pas
  }, true);
  return clear;
})();

// Bouton « Copier le lien » dans chaque réponse
document.querySelectorAll('.accordion-item[id]').forEach(item => {
  const label    = 'Copier le lien';
  const question = item.querySelector('.accordion-btn-text').lastChild.textContent.trim();
  const btn      = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-link';
  btn.textContent = label;
  btn.setAttribute('aria-label', label + ' vers : ' + question);
  btn.addEventListener('click', async () => {
    const url = location.origin + location.pathname + '#' + item.id;
    try {
      await navigator.clipboard.writeText(url);
    } catch (e) {
      prompt('Copiez ce lien :', url);
      return;
    }
    btn.textContent = 'Lien copié';
    const status = document.getElementById('search-status');
    status.textContent = 'Lien copié';
    setTimeout(() => { btn.textContent = label; status.textContent = ''; }, 2000);
  });
  item.querySelector('.accordion-body-inner').appendChild(btn);
});

// Année du pied de page
document.getElementById('annee').textContent = new Date().getFullYear();

// Ouvre l'accordéon ciblé par l'ancre de l'URL (ex. #tuto-mcps) et défile jusqu'à lui
function openFromHash() {
  const item = document.getElementById(location.hash.slice(1));
  if (!item || !item.classList.contains('accordion-item')) return;
  // Sans animation : une réponse qui se replie au-dessus décalerait l'arrivée
  const bodies = item.closest('.accordion').querySelectorAll('.accordion-body');
  bodies.forEach(b => { b.style.transition = 'none'; });
  if (!item.classList.contains('open')) toggle(item.querySelector('.accordion-btn'));
  item.scrollIntoView();
  requestAnimationFrame(() => bodies.forEach(b => { b.style.transition = ''; }));
}
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (clearSearch() && target) target.scrollIntoView();
  openFromHash();
});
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
