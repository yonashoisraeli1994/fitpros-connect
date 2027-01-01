/* FitPros CONNECT · case study: tabs, the prioritisation matrix, the embedded prototype, reading progress.
   The same file runs the Hebrew page and the English one: every word it shows comes from the page itself. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rtl = document.documentElement.dir === 'rtl';

  /* tabs: one panel visible; arrow keys move between tabs (on a right-to-left page ArrowLeft is "next") */
  $$('[data-tabs]').forEach((root, n) => {
    const tabs = $$('[role=tab]', root), panels = $$('[role=tabpanel]', root);
    const show = (i, focus) => {
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.id = `t${n}-${i}`;
      panels[i].id = `p${n}-${i}`;
      t.setAttribute('aria-controls', panels[i].id);
      panels[i].setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', e => {
        const step = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key];
        if (step) { e.preventDefault(); show((i + step + tabs.length) % tabs.length, true); }
        if (e.key === 'Home') { e.preventDefault(); show(0, true); }
        if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); }
      });
    });
    show(Math.max(0, tabs.findIndex(t => t.getAttribute('aria-selected') === 'true')));
  });

  /* matrix: switch point of view; hovering a hypothesis lights its point, and the other way round.
     A click on either opens the hypothesis: what we assumed, and what in the research supported it. */
  const hyp = document.getElementById('hyp');
  if (hyp) {
    const matrix = hyp.querySelector('.matrix'), who = hyp.querySelector('.mx-y b');
    $$('.seg button', hyp).forEach(b => b.addEventListener('click', () => {
      $$('.seg button', hyp).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      matrix.dataset.view = b.dataset.view;
      who.textContent = b.dataset.who;
    }));
    const hot = (h, on) => $$(`[data-h="${h}"]`, hyp).forEach(el => el.classList.toggle('hot', on));
    const open = (h, on) => $$('.hyp-list li', hyp).forEach(li => {
      const is = on && li.dataset.h === h;
      li.classList.toggle('open', is);
      li.querySelector('button').setAttribute('aria-expanded', is);
      li.querySelector('.hx').hidden = !is;
      hyp.querySelector(`.pt[data-h="${li.dataset.h}"]`).classList.toggle('sel', is);
    });
    $$('.hyp-list li, .pt', hyp).forEach(el => {
      el.addEventListener('mouseenter', () => hot(el.dataset.h, true));
      el.addEventListener('mouseleave', () => hot(el.dataset.h, false));
      (el.matches('.pt') ? el : el.querySelector('button')).addEventListener('click', () =>
        open(el.dataset.h, !hyp.querySelector(`.hyp-list li[data-h="${el.dataset.h}"]`).classList.contains('open')));
    });
    open(hyp.querySelector('.hyp-list [aria-expanded=true]').closest('li').dataset.h, true);
  }

  /* the prototype is a fixed 1920×1080 stage: scale the frame to the width it is given */
  const stage = document.querySelector('.proto-stage');
  if (stage) {
    const fit = () => stage.style.setProperty('--s', stage.clientWidth / 1920);
    new ResizeObserver(fit).observe(stage);
    fit();
    /* The prototype reads its palette from localStorage when it starts. The case study shows it in
       Lime, dark, so those two keys are set for the moment it loads and then put back as they were. */
    const frame = stage.querySelector('iframe');
    const keys = { 'fp-pal': 'lime', 'fp-theme': 'dark' }, kept = {};
    try { for (const k in keys) { kept[k] = localStorage.getItem(k); localStorage.setItem(k, keys[k]); } } catch (e) {}
    frame.addEventListener('load', () => {
      try { for (const k in kept) kept[k] === null ? localStorage.removeItem(k) : localStorage.setItem(k, kept[k]); } catch (e) {}
    }, { once: true });
    frame.src = frame.dataset.src;
  }

  /* Propi peeks in from an edge of the window when one of these comes to the middle of the screen,
     says his line, and withdraws. Each spot has its own size and edge (bottom or side), so he never turns up twice the same way. */
  {
    /* [what brings him in, how wide he is in px, 'l' when he leans in from the side edge instead of rising];
       what he says at each one is written in the page, in its language */
    const SPOTS = [['#background h2', 150, ''], ['#problem h2', 300, ''], ['.matrix', 190, 'l'], ['.flowbox', 110, ''],
      ['#final h3', 240, ''], ['#measure h2', 130, 'l'], ['.foot', 200, '']];
    JSON.parse(document.getElementById('says').textContent).forEach((line, i) => SPOTS[i].push(line));
    const pk = document.querySelector('.peeker'), sign = pk.querySelector('.sign');
    let cur = null;
    pk.querySelector('.pk').append(document.querySelector('.propi-peek svg').cloneNode(true));
    let leaveT = 0, swapT = 0;
    const leave = () => pk.classList.remove('out');
    /* what he stands on changes while the page scrolls under him, so it is read again on every scroll */
    const ground = () => {
      const r = pk.getBoundingClientRect();
      const g = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2).map(e => e.closest('.hero, .sec, .foot')).find(Boolean);
      pk.classList.toggle('lt', !!g && !g.matches('.hero, .dark, .foot'));
    };
    const show = s => {
      const [, w, side, text] = s; cur = s;
      clearTimeout(leaveT); clearTimeout(swapT);
      const busy = pk.classList.contains('out'); leave();
      swapT = setTimeout(() => {
        /* scrolled past before he could come out: he stays away */
        const at = s.el.getBoundingClientRect(); if (at.bottom < 60 || at.top > innerHeight) return;
        pk.classList.toggle('l', side === 'l'); pk.style.setProperty('--w', w + 'px'); sign.textContent = text;
        ground(); void pk.offsetWidth; pk.classList.add('out');
        leaveT = setTimeout(leave, 5200);
      }, busy ? 620 : 30);
    };
    /* A spot calls him when it comes into the middle band of the window (the footer: when nearly all of it shows).
       Read on scroll itself, so it does not depend on the browser getting round to painting a frame. */
    SPOTS.forEach(s => { s.el = document.querySelector(s[0]); });
    const called = s => {
      const r = s.el.getBoundingClientRect(), h = innerHeight;
      return s[0] === '.foot' ? r.top < h && r.bottom <= h + r.height * .1 : r.bottom > h * .35 && r.top < h * .55;
    };
    const check = () => {
      SPOTS.forEach(s => { const now = called(s); if (now && !s.on) show(s); s.on = now; });
      if (!pk.classList.contains('out')) return;
      ground();
      /* he leaves once what he came to talk about has scrolled out of the window */
      const r = cur.el.getBoundingClientRect();
      if (r.bottom < 60 || r.top > innerHeight) { clearTimeout(leaveT); leave(); }
    };
    addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const pupils = [...pk.querySelectorAll('.eyes-open circle[r="1.26"]')];
      let look = 0;
      addEventListener('pointermove', e => {
        if (look || !pk.classList.contains('out')) return;
        look = requestAnimationFrame(() => {
          look = 0;
          const r = pk.getBoundingClientRect(), dx = e.clientX - (r.left + r.width * .5), dy = e.clientY - (r.top + r.height * .5);
          const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160) * 1.1;
          /* his body is turned when he leans in from the side, so the look is turned back into his own frame */
          const a = pk.classList.contains('l') ? (rtl ? -90 : 90) : 0, q = a * Math.PI / 180;
          const x = (dx * Math.cos(q) - dy * Math.sin(q)) / d * k, y = (dx * Math.sin(q) + dy * Math.cos(q)) / d * k;
          pupils.forEach(p => p.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`);
        });
      }, { passive: true });
    }
  }

  /* reading progress and the current section in the top bar */
  const bar = document.querySelector('.prog b');
  const links = $$('.top nav a');
  const secs = links.map(a => document.querySelector(a.getAttribute('href')));
  let tick = false;
  const onScroll = () => {
    tick = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
    const line = innerHeight * 0.35;
    let cur = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= line) cur = i; });
    links.forEach((a, i) => i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* questionnaire bars grow once, when they first come into view */
  const survey = document.querySelector('.survey');
  if (survey && 'IntersectionObserver' in window) {
    survey.classList.add('wait');
    new IntersectionObserver((es, o) => es.forEach(e => {
      if (e.isIntersecting) { survey.classList.remove('wait'); o.disconnect(); }
    }), { threshold: .25 }).observe(survey);
  }

  /* colour palettes: the swatches and the light/dark switch swap the screenshot */
  const pals = document.querySelector('.pals');
  if (pals) {
    const img = pals.querySelector('img'), name = pals.querySelector('.pal-name'), big = pals.querySelector('.pal-propi');
    big.append(document.querySelector('.propi-peek svg').cloneNode(true));
    new IntersectionObserver(es => es.forEach(e => pals.classList.toggle('seen', e.isIntersecting)), { rootMargin: '-20% 0px -45% 0px' }).observe(big);
    const hop = () => { big.classList.remove('hop'); void big.offsetWidth; big.classList.add('hop'); };
    const press = (sel, key, b) => $$(sel, pals).forEach(x => { const on = x === b; x.setAttribute('aria-pressed', on); if (key === 'mode') x.classList.toggle('on', on); });
    const set = () => { img.src = img.getAttribute('src').replace(/pal-[a-z-]+\.webp$/, `pal-${pals.dataset.pal}${pals.dataset.mode === 'dark' ? '-dark' : ''}.webp`); };
    $$('.pal-sw button', pals).forEach(b => b.addEventListener('click', () => { pals.dataset.pal = b.dataset.pal; name.textContent = b.getAttribute('aria-label'); press('.pal-sw button', 'pal', b); set(); hop(); }));
    $$('.seg button', pals).forEach(b => b.addEventListener('click', () => { pals.dataset.mode = b.dataset.mode; press('.seg button', 'mode', b); set(); }));
  }

  /* images open enlarged; Escape, the button or a click outside closes */
  const lb = document.getElementById('lb');
  if (lb && lb.showModal) {
    const big = lb.insertBefore(new Image(), lb.firstChild);
    $$('.shot.zoom img').forEach(img => {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', lb.dataset.zoom + img.alt);
      const open = () => { big.src = img.currentSrc || img.src; big.alt = img.alt; lb.showModal(); };
      img.addEventListener('click', open);
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    lb.addEventListener('click', e => { if (e.target !== big) lb.close(); });
  }
})();
