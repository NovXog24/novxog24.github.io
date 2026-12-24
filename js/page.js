// The page itself: pick a part, play a film, start the flight. No trackers, nothing from other websites.
const root = document.documentElement, $ = (s) => document.querySelector(s);

// ---- pick what fits the machine you have
const form = $('#pick'), rows = [...document.querySelectorAll('.parts>li')], count = $('#count');
form?.addEventListener('change', () => {
  const have = form.elements.have.value; let n = 0;
  for (const row of rows) { row.hidden = have !== 'all' && !row.dataset.for.split(' ').includes(have); if (!row.hidden) n++; }
  count.textContent = have === 'all' ? '' : n === 1 ? '1 thing fits.' : `${n} things fit.`;
});

// ---- films play when you ask for them, and never before
const box = $('#cinema'), screen = $('#cinema video');
const light = screen.canPlayType('video/mp4; codecs="av01.0.05M.08"') === 'probably', pick = (file) => light ? file.replace('.mp4', '.av1.mp4') : file;   // half the size where the browser can
for (const b of document.querySelectorAll('[data-film]')) b.addEventListener('click', () => {
  screen.src = pick(innerWidth < innerHeight ? b.dataset.film : b.dataset.wide || b.dataset.film); screen.setAttribute('aria-label', b.dataset.about); box.showModal(); screen.play().catch(() => {});
});
$('#cinema button').addEventListener('click', () => box.close());
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
box.addEventListener('close', () => { screen.pause(); screen.removeAttribute('src'); screen.load(); flight?.go(); });

// ---- the flight. Without it the page is complete: same words, still pictures
let flight = null;
const land = () => { flight?.stop(); flight = null; root.classList.remove('live', 'lit'); };
if (root.classList.contains('live')) {
  const button = $('#calm'), cover = $('#downloads .solid'); let paused = false, covered = false;
  const update = () => { root.classList.toggle('under', covered); if (!flight) return; if (paused || covered || box.open) flight.stop(); else flight.go(); };
  const begin = async () => {
    try {
      const { start } = await import('./stage.js');
      flight = await start({ tissue: $('#tissue'), machines: $('#machines'), media: 'media/', stops: ['#hello', '#psp', '#toughbook', '#macbook', '#downloads .intro'].map($), onFirst: () => { root.classList.add('lit'); setTimeout(() => flight?.moving(), 2500); }, onTooSlow: land });
      button.addEventListener('click', () => { paused = !paused; button.classList.toggle('off', paused); button.title = paused ? 'Play motion' : 'Pause motion'; button.setAttribute('aria-label', button.title); update(); });
      new IntersectionObserver(() => { covered = cover.getBoundingClientRect().top < 0; update(); }, { threshold: [0, .02, .1, .5, 1] }).observe(cover);
      addEventListener('scroll', () => { const now = cover.getBoundingClientRect().top < 0; if (now !== covered) { covered = now; update(); } }, { passive: true });
      for (const b of document.querySelectorAll('[data-film]')) b.addEventListener('click', update);
      window.flight = flight; update();
    } catch (e) { console.info('Still pictures instead of the flight:', e.message); land(); }
  };
  const soon = () => ('requestIdleCallback' in window ? requestIdleCallback(begin, { timeout: 1200 }) : setTimeout(begin, 200));
  if (document.readyState === 'complete') soon(); else addEventListener('load', soon);
}
