(() => {
  const hero = document.querySelector('[data-cinema-hero]');
  if (!hero) return;
  const shots = [...hero.querySelectorAll('.cinema-shot')];
  const video = hero.querySelector('[data-cinema-video]');
  const toggle = hero.querySelector('[data-cinema-toggle]');
  if (!shots.length || !toggle || !video) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = [2800, 8000, 5200];
  let active = 0, elapsed = 0, last = 0, paused = motion.matches, visible = true;
  toggle.hidden = false;
  function syncVideo() {
    if (active === 1 && !paused && visible && !document.hidden) {
      video.muted = true;
      video.play().catch(() => {});
    } else video.pause();
  }
  function syncPause() {
    hero.classList.toggle('is-paused', paused);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? 'Play hero motion' : 'Pause hero motion');
    toggle.title = paused ? 'Play motion' : 'Pause motion';
    syncVideo();
  }
  function select(index) {
    const previous = active;
    active = index;
    if (previous !== index && index === 1 && video.readyState) video.currentTime = 0;
    shots.forEach((shot, i) => shot.classList.toggle('is-active', i === index));
    elapsed = 0;
    syncVideo();
  }
  function tick(time) {
    const delta = last ? Math.min(time - last, 100) : 0;
    last = time;
    if (!paused && visible && !document.hidden) {
      elapsed += delta;
      if (elapsed >= duration[active]) select((active + 1) % shots.length);
    }
    requestAnimationFrame(tick);
  }
  toggle.addEventListener('click', () => { paused = !paused; syncPause(); });
  motion.addEventListener('change', e => { if (e.matches) { paused = true; select(0); syncPause(); } });
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting; syncVideo();
  }, {threshold: .2}).observe(hero);
  document.addEventListener('visibilitychange', () => { last = 0; syncVideo(); });
  select(0); syncPause(); requestAnimationFrame(tick);
})();
