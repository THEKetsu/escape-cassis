/* Présentation et abonnement : menu mobile, barre opaque au défilement, apparition des blocs. */
(function () {
  document.documentElement.classList.add('js');

  const nav = document.getElementById('nav');
  if (nav) {
    const toggle = nav.querySelector('.nav-toggle');
    // Barre transparente sur la photo d'accroche, opaque dès qu'on descend (ou toujours sur une page sans accroche)
    const solid = () => nav.classList.toggle('solid', !document.querySelector('.hero') || window.scrollY > 40);
    solid();
    window.addEventListener('scroll', solid, { passive: true });
    if (toggle) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      nav.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }));
    }
  }

  // Vidéo verticale : lecture (muette) dès qu'elle est à l'écran, pause dès qu'elle en sort ; un clic met en pause ou relance
  const reel = document.querySelector('.reel');
  if (reel) {
    const video = reel.querySelector('video');
    const play = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    video.addEventListener('play', () => reel.classList.add('playing'));
    video.addEventListener('pause', () => reel.classList.remove('playing'));
    reel.querySelector('.reel-play').addEventListener('click', play);
    video.addEventListener('click', () => (video.paused ? play() : video.pause()));
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) play(); else if (!video.paused) video.pause();
      }), { threshold: 0.5 }).observe(video);
    }
  }

  const blocks = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    blocks.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  blocks.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
})();
