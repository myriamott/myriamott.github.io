// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// En-tête et barre RDV mobile selon le défilement
const header = document.querySelector('.site-header');
const mobileCta = document.querySelector('.mobile-cta');
const onScroll = () => {
  header.classList.toggle('scrolled', scrollY > 10);
  mobileCta.classList.toggle('show', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Apparition douce des sections
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

document.getElementById('annee').textContent = new Date().getFullYear();

// Défilé des affiches de l'Apéro Psycho
document.querySelectorAll('.posters').forEach(box => {
  const track = box.querySelector('.posters-track');
  const prev = box.querySelector('.prev');
  const next = box.querySelector('.next');
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const update = () => {
    prev.disabled = track.scrollLeft < 5;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 5;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: smooth }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: smooth }));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});

// Médias : ouvre la liste du média choisi, une seule à la fois
const mediaBtns = document.querySelectorAll('.media-grid button');
mediaBtns.forEach(btn => btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  mediaBtns.forEach(b => {
    const on = b === btn && open;
    b.setAttribute('aria-expanded', on);
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
  });
  if (open) document.getElementById(btn.getAttribute('aria-controls')).scrollIntoView({ block: 'nearest' });
}));

// Vidéos YouTube : chargées seulement au clic (page plus rapide, pas de cookies avant lecture)
document.querySelectorAll('.video-facade').forEach(btn => btn.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?autoplay=1&rel=0`;
  f.title = btn.getAttribute('aria-label').replace('Lire la vidéo : ', '');
  f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  btn.replaceWith(f);
}));
