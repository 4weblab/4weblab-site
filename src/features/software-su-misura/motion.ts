const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const film = document.querySelector<HTMLVideoElement>('.apps-quote');

if (film && 'IntersectionObserver' in window && film.canPlayType('video/mp4')) {
  let visible = false;
  const sync = () => {
    if (!visible || reduced.matches || document.hidden) {
      film.pause();
      return;
    }
    if (!film.src) film.src = film.dataset.movie!;
    film.play().catch(() => { /* Rimane visibile il fotogramma iniziale. */ });
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .4;
    sync();
  }, { threshold: .4 }).observe(film);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
}

if ('IntersectionObserver' in window) {
  const entrances = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (!reduced.matches) target.classList.add('in-view');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -10%' });
  document.querySelectorAll('.apps-devices, .apps-process, .apps-clarity-gallery, .apps-flight')
    .forEach((element) => entrances.observe(element));
}
