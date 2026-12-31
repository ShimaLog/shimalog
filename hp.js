// 最初の画面の映像を止める・動かす
(() => {
  const v = document.querySelector('.fv-film video'), b = document.querySelector('.fv-film button');
  if (!v || !b) return;
  if (v.dataset.posterSp && matchMedia('(max-width: 760px)').matches) v.poster = v.dataset.posterSp;
  const mark = () => { b.setAttribute('aria-label', v.paused ? '映像を動かす' : '映像を止める'); b.classList.toggle('off', v.paused); };
  b.addEventListener('click', () => {
    if (v.paused) { delete v.dataset.stopped; v.play().catch(mark); }
    else { v.dataset.stopped = '1'; v.autoplay = false; v.pause(); }
  });
  v.addEventListener('play', mark);
  v.addEventListener('pause', mark);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(mark);
  mark();
})();

// Service: 「LP・サイト制作」「制作の流れ」「Wedding」は、そこまで来たら順にふわっと出す
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const parts = document.querySelectorAll('#site > .inset, #site .work-heading, #site .site-work-images img, #site .caption, #flow h2, #flow .flow-steps li, #flow .contact-button, #wedding .wedding-intro, #wedding .wedding-video, #wedding .wedding-photos > a, #wedding .wedding-link');
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('shown');
    seen.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  parts.forEach(el => { el.classList.add('fade'); seen.observe(el); });
})();
