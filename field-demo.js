// Illustrative data only. Leave a complete static map when motion is unavailable.
(() => {
  const root = document.querySelector('.field-demo');
  if (!root || !('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const button = root.querySelector('button');
  const buildings = root.querySelectorAll('.field-building');
  const stops = root.querySelectorAll('.field-stop');
  const paths = [...root.querySelectorAll('.field-leg')];
  const lengths = paths.map(path => path.getTotalLength());
  const cursor = root.querySelector('.field-cursor');
  const [blocks, count, time] = root.querySelectorAll('.metric strong');
  const totals = [0, 32, 80, 116, 168];
  const times = ['--:--', '14:02', '14:09', '14:17', '14:26'];
  const clamp = n => Math.max(0, Math.min(1, n));
  const duration = 4800;
  let elapsed = duration, frame = 0, last = 0, seen = false, visible = false;

  function draw(ms) {
    let completed = 0, amount = 0;
    cursor.setAttribute('opacity', '0');
    paths.forEach((path, i) => {
      const rise = clamp((ms - i * 115) / 460);
      const phase = ms - 260 - i * 1080;
      const progress = clamp(phase / 680);
      const posted = clamp((phase - 680) / 370);
      buildings[i].setAttribute('transform', 'translate(0 ' + (1-rise)*8 + ')');
      buildings[i].style.opacity = rise * (.6 + .4 * posted);
      path.style.strokeDashoffset = String(1 - progress);
      stops[i].style.opacity = progress === 1 ? '1' : '0';
      stops[i].setAttribute('transform', stops[i].dataset.position +
        ' scale(' + (1 + .45 * Math.sin(Math.PI * posted)) + ')');
      if (progress > 0 && progress < 1) {
        const point = path.getPointAtLength(progress * lengths[i]);
        cursor.setAttribute('cx', point.x);
        cursor.setAttribute('cy', point.y);
        cursor.setAttribute('opacity', '1');
      }
      if (progress === 1) completed++;
      amount += Math.round((totals[i+1] - totals[i]) * posted);
    });
    blocks.textContent = completed + '棟';
    count.textContent = amount + '枚';
    time.textContent = times[completed];
  }

  function tick(now) {
    if (last) elapsed = Math.min(duration, elapsed + now - last);
    last = now;
    draw(elapsed);
    frame = elapsed < duration ? requestAnimationFrame(tick) : 0;
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    button.hidden = motion.matches;
    if (motion.matches) elapsed = duration;
    draw(elapsed);
    if (visible && !document.hidden && elapsed < duration) frame = requestAnimationFrame(tick);
  }
  stops.forEach(stop => { stop.dataset.position = stop.getAttribute('transform'); });
  button.addEventListener('click', () => { elapsed = 0; sync(); });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .25;
    if (visible && !seen) { seen = true; elapsed = 0; }
    sync();
  }, { threshold: [.25] }).observe(root);
})();
