/* flu–o · portada: el software trabajando en directo */
(() => {
  const root = document.querySelector('.hs');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const typed = $('.hs-typed'), go = $('.hs-go'), foot = $('.hs-foot'), count = $('.hs-count'), time = $('.hs-time');
  const toast = $('.hs-toast'), postImg = $('.hs-post img'), heart = $('.hs-heart'), likes = $('.hs-lk');
  const slots = [...root.querySelectorAll('.hs-slot')];
  const C = 'assets/casos/';
  const RUNS = [
    { prompt: 'Prepárame la semana', imgs: ['hidrogest-p1-despues.jpg', 'hidrogest-p2-despues.jpg', 'hidrogest-p3-despues.jpg', 'hidrogest-p4-despues.jpg', 'hidrogest-p2-despues.jpg'], n: '5 piezas listas', t: 'en 38 segundos', likes: 128 },
    { prompt: 'Semana del catálogo de invierno', imgs: ['criscolor-p1-despues.jpg', 'criscolor-p2-despues.jpg', 'criscolor-p3-despues.jpg', 'criscolor-p4-despues.jpg', 'criscolor-p2-despues.jpg'], n: '5 piezas listas', t: 'en 41 segundos', likes: 214 },
  ];
  // the story slots (Tue, Fri) use the second image cropped tall; fine for a preview
  slots.forEach((s) => { const i = document.createElement('img'); i.alt = ''; i.decoding = 'async'; s.appendChild(i); });
  RUNS.forEach((r) => r.imgs.forEach((f) => { const im = new Image(); im.src = C + f; }));

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let alive = true, visible = true, onScreen = true, started = false, run = 0;
  const until = async () => { while (!visible) await wait(250); };

  const finalState = (r) => {
    typed.textContent = r.prompt;
    slots.forEach((s, i) => { s.firstChild.src = C + r.imgs[i]; s.classList.add('in'); });
    count.textContent = r.n; time.textContent = r.t; foot.classList.add('in'); toast.classList.add('in');
    postImg.src = C + r.imgs[0]; likes.textContent = r.likes;
  };

  async function loop() {
    while (alive) {
      const r = RUNS[run % RUNS.length]; run++;
      await until();
      // reset
      root.classList.remove('loading'); foot.classList.remove('in'); toast.classList.remove('in');
      slots.forEach((s) => s.classList.remove('in'));
      typed.textContent = '';
      await wait(500);
      // type the request
      for (const ch of r.prompt) { typed.textContent += ch; await wait(ch === ' ' ? 55 : 38 + Math.random() * 30); }
      await wait(350);
      go.classList.add('press'); await wait(160); go.classList.remove('press');
      // generating
      root.classList.add('loading');
      await wait(1100);
      for (let i = 0; i < slots.length; i++) {
        slots[i].firstChild.src = C + r.imgs[i];
        slots[i].classList.add('in');
        await wait(200);
      }
      root.classList.remove('loading');
      count.textContent = r.n; time.textContent = r.t;
      foot.classList.add('in');
      await wait(900);
      // published on Instagram
      postImg.style.opacity = 0; await wait(250);
      postImg.src = C + r.imgs[0]; postImg.style.opacity = 1;
      toast.classList.add('in');
      heart.classList.remove('pop'); void heart.offsetWidth; heart.classList.add('pop');
      const from = Math.max(0, r.likes - 40);
      for (let v = from; v <= r.likes; v += 4) { likes.textContent = v; await wait(30); }
      likes.textContent = r.likes;
      await wait(3600);
    }
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.IntersectionObserver) { finalState(RUNS[0]); return; }

  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; visible = onScreen && !document.hidden; }, { threshold: 0.15 }).observe(root);
  document.addEventListener('visibilitychange', () => { visible = onScreen && !document.hidden; });

  const start = () => { if (started) return; started = true; setTimeout(loop, 700); };
  window.addEventListener('fluo:hero', start);
  // without GSAP the hero is already visible: start straight away
  window.addEventListener('load', () => { if (!window.gsap) start(); });
})();
