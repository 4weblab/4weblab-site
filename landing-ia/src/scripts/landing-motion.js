const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const elements = document.querySelectorAll('[data-image-reveal]');
  const reveal = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      if (motionPreference.matches) continue;
      target.animate(
        [{ opacity: 0.78, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 360, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
      );
    }
  }, { threshold: 0.24 });

  elements.forEach((element) => reveal.observe(element));
}
