/* flu–o · interacciones y animaciones */
(() => {
  /* Casos: pestañas y comparador antes/después */
  function initCases(animate) {
    const tabs = document.querySelectorAll('.case-tab');
    const show = (key) => {
      tabs.forEach((t) => { const on = t.id === 'tab-' + key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
      document.querySelectorAll('.case').forEach((c) => { const on = c.id === 'case-' + key; c.hidden = !on; c.classList.toggle('is-active', on); });
      if (animate && window.gsap) gsap.from('#case-' + key + ' .cph', { y: 24, opacity: 0, duration: .7, ease: 'expo.out', stagger: .08 });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    tabs.forEach((t) => t.addEventListener('click', () => show(t.id.replace('tab-', ''))));

  }

  // Datos de contacto: rellenar cuando estén listos
  const CONTACT = {
    email: 'bcervera@heyfluo.es',
    // Formulario «Solicita tu plaza» → tabla «solicitudes» de Supabase (solo inserción, protegida con RLS)
    supabaseUrl: 'https://jakaqszmgachfgeitnfq.supabase.co',
    supabaseAnonKey: 'sb_publishable_N4xtiZERqIdGK-CxETzRew_H1ztsXjb',
  };

  const emailBtn = document.querySelector('[data-contact="email"]');
  if (emailBtn) {
    if (CONTACT.email) { emailBtn.href = 'mailto:' + CONTACT.email; emailBtn.textContent = CONTACT.email; }
    else emailBtn.style.display = 'none';
  }


  /* ---------- Menú Servicios ---------- */
  const dd = document.querySelector('.nav-dd');
  if (dd) {
    const b = dd.querySelector('.nav-dd-btn');
    b.addEventListener('click', (e) => { e.stopPropagation(); const o = dd.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    document.addEventListener('click', () => { dd.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); });
    dd.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => dd.classList.remove('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') dd.classList.remove('open'); });
  }

  /* ---------- Formulario «Solicita tu plaza» ---------- */
  const rform = document.getElementById('rform');
  if (rform) {
    const msg = rform.querySelector('.rmsg');
    const btn = rform.querySelector('button[type="submit"]');
    const fields = ['nombre', 'telefono', 'redes'].map((n) => rform.elements[n]);
    const check = rform.elements.privacidad;
    const validPhone = (v) => v.replace(/[^0-9]/g, '').length >= 9 || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    const validate = () => {
      let ok = true;
      fields.forEach((f) => {
        const bad = !f.value.trim() || (f.name === 'telefono' && !validPhone(f.value));
        f.classList.toggle('bad', bad);
        if (bad) ok = false;
      });
      const fmt = rform.querySelector('input[name=formato]:checked');
      rform.querySelector('.rpick').classList.toggle('bad', !fmt);
      if (!fmt) ok = false;
      check.closest('.rcheck').classList.toggle('bad', !check.checked);
      if (!check.checked) ok = false;
      return ok;
    };
    fields.forEach((f) => { f.addEventListener('input', () => f.classList.remove('bad')); f.addEventListener('change', () => f.classList.remove('bad')); });
    rform.querySelectorAll('input[name=formato]').forEach((r) => r.addEventListener('change', () => rform.querySelector('.rpick').classList.remove('bad')));
    const done = (nombre) => {
      rform.classList.add('sent');
      rform.innerHTML = '<div class="rdone"><i><svg viewBox="0 0 24 24" fill="none" stroke="#0E0E10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><h3>¡Gracias, ' + nombre.replace(/[<>&]/g, '') + '!</h3><p>Nos ponemos en contacto contigo en menos de 24 horas.</p></div>';
    };
    rform.addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.className = 'rmsg'; msg.textContent = '';
      if (rform.elements._gotcha.value) return;
      if (!validate()) { msg.className = 'rmsg err'; msg.textContent = 'Revisa los campos marcados.'; return; }
      const data = {
        nombre: rform.elements.nombre.value.trim(),
        apellidos: '',
        telefono: rform.elements.telefono.value.trim(),
        empresa: 'Instagram: ' + rform.elements.redes.value.trim() + ' · Formato: ' + (rform.querySelector('input[name=formato]:checked') || {}).value,
        privacidad: true,
      };
      data._subject = 'Nueva petición de reunión · flu–o';
      if (!CONTACT.supabaseUrl || !CONTACT.supabaseAnonKey) {
        const body = `Nombre: ${data.nombre}%0D%0AContacto: ${data.telefono}%0D%0A${encodeURIComponent(data.empresa)}`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(data._subject)}&body=${body}`;
        msg.className = 'rmsg ok';
        msg.textContent = 'Te hemos abierto el correo con tus datos: solo tienes que darle a enviar.';
        return;
      }
      btn.disabled = true; btn.querySelector('.rbtn-t').textContent = 'Enviando…';
      try {
        const { _subject, ...row } = data;
        const r = await fetch(CONTACT.supabaseUrl + '/rest/v1/solicitudes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: CONTACT.supabaseAnonKey,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify(row),
        });
        if (!r.ok) throw new Error('send');
        window.location.href = '/gracias';
      } catch (err) {
        btn.disabled = false; btn.querySelector('.rbtn-t').textContent = 'Contáctame';
        msg.className = 'rmsg err';
        msg.textContent = 'No se ha podido enviar. Escríbenos a ' + CONTACT.email;
      }
    });
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) { initCases(false); return; }

  gsap.registerPlugin(ScrollTrigger);
  const EASE = 'expo.out';

  /* ---------- Enlaces internos ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      const y = id === '#top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- HERO: estado inicial ---------- */
  const q = (s) => document.querySelector(s);
  const qa = (s) => gsap.utils.toArray(s);
  const nav = q('#nav');

  gsap.set(nav, { yPercent: -110 });
  gsap.set('.h-eyebrow', { opacity: 0, y: 16 });
  gsap.set('.hero-title .line-in', { yPercent: 115 });
  gsap.set('.h-icons img', { opacity: 0, scale: 0.6, y: 24 });
  gsap.set(['.h-social-txt', '.hero-sub'], { opacity: 0, y: 18 });
  gsap.set('.h-final', { opacity: 0, y: 28 });
  gsap.set('.hs', { opacity: 0, y: 40, scale: 0.97 });
  gsap.set('.h-blob', { opacity: 0, scale: 0.4, rotate: -40 });
  gsap.set('.hc, .hc-kicker, .hc-arrow, .hc-link', { opacity: 0, y: 40 });
  gsap.set('.post', { opacity: 0, scale: 0.85 });
  gsap.set('.toast', { opacity: 0, scale: 0.9, y: 16, filter: 'blur(6px)' });

  /* ---------- HERO: intro del logo (la gota que viaja entre flu y o) ---------- */
  const intro = gsap.timeline({ delay: 0.15 });
  intro
    .from('.bl-flu', { x: -60, opacity: 0, duration: 1, ease: EASE })
    .from('.bl-o', { x: 60, opacity: 0, duration: 1, ease: EASE }, '<')
    .from('.bl-pill', { y: -260, opacity: 0, scaleX: 0.5, scaleY: 1.6, duration: 0.6, ease: 'power3.in' }, 0.25)
    .to('.bl-pill', { scaleX: 1.3, scaleY: 0.7, duration: 0.12, ease: 'power2.out' })
    .to('.bl-pill', { scaleX: 1, scaleY: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    .to('.bl-pill', { x: '-0.09em', duration: 0.35, ease: 'power2.inOut' }, '-=0.3')
    .to('.bl-pill', { x: '0.09em', duration: 0.4, ease: 'power2.inOut' })
    .to('.bl-pill', { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.55)' })
    .from('.bl-tag', { y: 16, opacity: 0, duration: 0.7, ease: EASE }, 0.9)
    .from('.scroll-hint', { opacity: 0, y: 12, duration: 0.6, ease: EASE }, '-=0.5');

  /* ---------- HERO: un solo desplazamiento ---------- */
  const counter = q('.ig-stats .count');
  const countObj = { v: 0 };

  // todo lo de la portada entra de golpe, con calma, tras el primer gesto
  const reveal = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    .to('.hero-biglogo', { scale: 0.32, yPercent: -46, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0)
    .to('.scroll-hint', { opacity: 0, duration: 0.3 }, 0)
    .to(nav, { yPercent: 0, duration: 0.6 }, 0.35)
    .to('.h-eyebrow', { opacity: 1, y: 0, duration: 0.6 }, 0.4)
    .to('.hero-title .line-in', { yPercent: 0, duration: 0.8, stagger: 0.12 }, 0.45)
    .to('.h-blob', { opacity: 1, scale: 0.82, rotate: -14, duration: 1 }, 0.4)
    .to('.h-icons img', { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' }, 0.9)
    .to('.h-social-txt', { opacity: 1, y: 0, duration: 0.6 }, 1.05)
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.6 }, 1.15)
    .to('.h-final', { opacity: 1, y: 0, duration: 0.6 }, 1.3)
    .to('.hs', { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'expo.out' }, 0.75)
    .to('.hc-kicker, .hc, .hc-arrow, .hc-link', { opacity: 1, y: 0, duration: 0.8, stagger: 0.14 }, 0.7)
    .to('.post', { opacity: 1, scale: 1, duration: 0.4, stagger: 0.04 }, 1.3)
    .to(countObj, { v: 128, duration: 0.8, ease: 'power2.out', onUpdate: () => { if (counter) counter.textContent = Math.round(countObj.v); } }, 1.3)
    .to('.toast', { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 0.5, stagger: 0.15 }, 1.6);

  let shown = false;
  const showHero = () => { if (!shown) { shown = true; intro.progress(1); reveal.timeScale(1).play(); window.dispatchEvent(new Event('fluo:hero')); } };
  const hideHero = () => { if (shown) { shown = false; reveal.timeScale(1.6).reverse(); } };

  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: '+=100%',
    pin: true,
    snap: { snapTo: [0, 1], duration: { min: 0.4, max: 0.9 }, delay: 0.05, ease: 'power2.inOut' },
    onUpdate: (self) => {
      if (self.progress > 0.04 && self.direction > 0) showHero();
      if (self.progress < 0.02 && self.direction < 0) hideHero();
    },
  });

  // vida propia de las notificaciones una vez montadas
  qa('.toast').forEach((t, i) => {
    gsap.to(t, { y: '+=8', duration: 2.4 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * 0.3 });
  });

  /* ---------- NAV sobre secciones claras ---------- */
  qa('.sw, .how, .incl, .svc, .faq').forEach((sec) => {
    ScrollTrigger.create({ trigger: sec, start: 'top 36px', end: 'bottom 36px', toggleClass: { targets: nav, className: 'on-light' } });
  });

  /* ---------- Apariciones ---------- */
  gsap.set('.reveal', { opacity: 0, y: 32, filter: 'blur(8px)' });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: EASE, stagger: 0.08, overwrite: true }),
  });

  /* ---------- Frase que se ilumina al deslizar ---------- */
  const st = q('#statement');
  if (st) {
    const green = ['menos', 'de', '1', 'hora'];
    st.innerHTML = st.textContent.trim().split(/\s+/).map((w) => {
      const clean = w.replace(/[.,]/g, '');
      return `<span class="w${green.includes(clean) ? ' g' : ''}">${w}</span>`;
    }).join(' ');
    const words = qa('#statement .w');
    words.forEach((w) => {
      gsap.to(w, {
        color: w.classList.contains('g') ? '#D4FF3A' : '#FFFFFF',
        ease: 'none',
        scrollTrigger: { trigger: w, start: 'top 82%', end: 'top 58%', scrub: true },
      });
    });
  }

  /* ---------- Barras de los pasos ---------- */
  qa('.step-bar i').forEach((bar) => {
    gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: bar, start: 'top 85%', end: 'top 45%', scrub: true } });
  });

  /* ---------- Editor de vídeo ---------- */
  const editor = q('.editor');
  if (editor) {
    gsap.set('.clips i', { scaleX: 0 });
    gsap.set('.ed-sub span', { opacity: 0, y: 10 });
    const ed = gsap.timeline({ paused: true });
    ed.to('.clips i', { scaleX: 1, duration: 0.7, stagger: 0.06, ease: EASE })
      .to('.ed-sub span', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'back.out(2)' }, 0.3);
    ScrollTrigger.create({ trigger: editor, start: 'top 75%', once: true, onEnter: () => ed.play() });

    const tracks = q('.ed-tracks');
    const label = q('.track label');
    gsap.to('.playhead', {
      x: () => tracks.offsetWidth - label.offsetWidth - 16,
      duration: 6,
      ease: 'none',
      repeat: -1,
    });
  }

  /* ---------- Bento: ligera profundidad al deslizar ---------- */
  gsap.to('.b-big .b-n', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.bento', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- Logo final: la gota vuelve a su sitio ---------- */
  gsap.from('.final-logo .pill', { x: '-0.6em', scaleX: 2.2, ease: 'elastic.out(1,0.5)', duration: 1.4, scrollTrigger: { trigger: '.final-logo', start: 'top 80%' } });


  /* ---------- Casos de éxito: pestañas + comparador ---------- */
  initCases(true);
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
