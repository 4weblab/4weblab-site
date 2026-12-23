const gallery = document.querySelector<HTMLOListElement>('.launch-stage-grid');

if (gallery) {
  const buttons = Array.from(gallery.querySelectorAll('button'));
  const wrap = (index: number) => (index + buttons.length) % buttons.length;
  let active = 1;

  function select(index: number) {
    active = wrap(index);
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === active));
      button.dataset.position = ['center', 'right', 'left'][wrap(i - active)];
    });
  }

  buttons.forEach((button, i) => {
    button.disabled = false;
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      select(i + (event.key === 'ArrowRight' ? 1 : -1));
      buttons[active].focus({ preventScroll: true });
    });
  });
  select(active);
  gallery.classList.add('is-interactive');

  let start: Touch | undefined;
  gallery.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : undefined;
  }, { passive: true });
  gallery.addEventListener('touchend', (event) => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      select(active + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });
}

const preview = document.querySelector<HTMLElement>('.lp-compare');
const slider = preview?.querySelector('input');
if (preview && slider) {
  const update = () => {
    preview.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% grafica, ' + (100 - slider.valueAsNumber) + '% bozza');
  };
  slider.addEventListener('input', update);
  update();
  preview.dataset.ready = '';
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8%', threshold: 0.1 });

  document.querySelectorAll(
    '.launch-stage-grid, .launch-cases > div, .lp-compare, .launch-steps li, .lp-paths, .launch-estimate, .launch-pointer'
  ).forEach((item) => observer.observe(item));
}

