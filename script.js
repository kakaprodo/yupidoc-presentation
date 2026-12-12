(() => {
  /* ---------- fill in the text from content.js ---------- */
  const CONTENT = window.CONTENT || {};
  const lookup = key => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), CONTENT);
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const format = t => esc(String(t))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/==(.+?)==/g, '<span class="grad">$1</span>')
    .replace(/\n/g, '<br>');
  document.querySelectorAll('[data-text]').forEach(el => {
    const v = lookup(el.dataset.text);
    if (v === undefined) { console.warn('Missing text in content.js:', el.dataset.text); el.textContent = '[' + el.dataset.text + ']'; }
    else el.innerHTML = format(v);
  });
  document.querySelectorAll('[data-title-key]').forEach(el => {
    el.dataset.title = lookup(el.dataset.titleKey) || '';
  });

  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const total = slides.length;
  const bar = document.querySelector('.progress-bar');
  const cntCur = document.querySelector('.cnt-cur');
  const cntTotal = document.querySelector('.cnt-total');
  const cntTitle = document.querySelector('.cnt-title');
  const dotsWrap = document.getElementById('dots');
  const hint = document.getElementById('hint');
  const blobs = [...document.querySelectorAll('.blob')];

  let cur = 0;
  let shown = 0;

  const pad = n => String(n).padStart(2, '0');
  const stepsOf = s => [...s.querySelectorAll('.step')];

  /* ---------- scale the 1920×1080 stage to the window ---------- */
  function fit() {
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty('--scale', s);
  }
  window.addEventListener('resize', fit);
  fit();

  /* ---------- background blob choreography per slide ---------- */
  const blobPos = [
    [['0vw', '0vh', 1], ['0vw', '0vh', 1], ['0vw', '0vh', 1]],
    [['40vw', '10vh', 1.1], ['-10vw', '-20vh', .9], ['-30vw', '-30vh', 1.2]],
    [['10vw', '40vh', .9], ['-40vw', '-10vh', 1.1], ['20vw', '-40vh', 1]],
    [['35vw', '30vh', 1.3], ['-35vw', '-30vh', 1.3], ['-10vw', '-10vh', .8]],
    [['-5vw', '50vh', 1], ['-50vw', '0vh', 1], ['30vw', '-30vh', 1.1]],
    [['30vw', '-5vh', 1.2], ['-20vw', '-40vh', 1], ['-25vw', '0vh', 1.2]],
    [['25vw', '25vh', 1.4], ['-25vw', '-25vh', 1.4], ['0vw', '-20vh', 1]],
  ];
  function moveBlobs(i) {
    const p = blobPos[i % blobPos.length];
    blobs.forEach((b, k) => {
      b.style.setProperty('--x', p[k][0]);
      b.style.setProperty('--y', p[k][1]);
      b.style.setProperty('--s', p[k][2]);
    });
  }

  /* ---------- dots ---------- */
  slides.forEach((s, i) => {
    const d = document.createElement('button');
    d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    d.addEventListener('click', e => { e.stopPropagation(); go(i, false); });
    dotsWrap.appendChild(d);
  });
  const dots = [...dotsWrap.children];
  cntTotal.textContent = pad(total);

  /* ---------- render ---------- */
  function renderSteps() {
    const s = slides[cur];
    stepsOf(s).forEach((el, i) => {
      const on = i < shown;
      el.classList.toggle('shown', on);
      const c = el.dataset.slideClass;
      if (c) c.split(/\s+/).forEach(k => s.classList.toggle(k, on));   // supports several classes
    });
    const steps = stepsOf(s).length;
    const frac = steps ? shown / steps : 1;
    bar.style.width = ((cur + frac) / total) * 100 + '%';
  }

  function go(i, revealAll) {
    if (i < 0 || i >= total) return;
    const changed = i !== cur;
    cur = i;
    slides.forEach((s, k) => {
      s.classList.toggle('active', k === cur);
      s.classList.toggle('past', k < cur);
      if (changed && k !== cur) {
        // reset slide-level state classes on slides we leave
        stepsOf(s).forEach(el => { el.classList.remove('shown'); if (el.dataset.slideClass) s.classList.remove(...el.dataset.slideClass.split(/\s+/)); });
      }
    });
    shown = revealAll ? stepsOf(slides[cur]).length : 0;
    renderSteps();
    stage.classList.toggle('is-first', cur === 0);
    dots.forEach((d, k) => d.classList.toggle('on', k === cur));
    cntCur.textContent = pad(cur + 1);
    cntTitle.textContent = slides[cur].dataset.title || '';
    moveBlobs(cur);
    history.replaceState(null, '', '#' + (cur + 1));
  }

  function next() {
    hideHint();
    const n = stepsOf(slides[cur]).length;
    if (shown < n) { shown++; renderSteps(); }
    else go(cur + 1, false);
  }
  function prev() {
    if (shown > 0) { shown--; renderSteps(); }
    else go(cur - 1, true);
  }

  /* ---------- input ---------- */
  document.addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' ', 'Enter', 'ArrowDown'].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') go(0, false);
    else if (e.key === 'End') go(total - 1, true);
    else if (e.key === 'f' || e.key === 'F') toggleFs();
  });
  // No click-anywhere navigation: use the keyboard arrows (or the small buttons).
  document.getElementById('prevBtn').addEventListener('click', e => { e.stopPropagation(); prev(); });
  document.getElementById('nextBtn').addEventListener('click', e => { e.stopPropagation(); next(); });
  document.getElementById('fsBtn').addEventListener('click', e => { e.stopPropagation(); toggleFs(); });

  let tx = null;
  document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
    tx = null;
  });

  function toggleFs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }
  let hintTimer = setTimeout(hideHint, 7000);
  function hideHint() { hint?.classList.add('gone'); clearTimeout(hintTimer); }

  /* ---------- cover carousel (built from CONTENT.cover.carousel) ---------- */
  const car = document.getElementById('carousel');
  const shots = (CONTENT.cover && CONTENT.cover.carousel) || [];
  if (car && shots.length) {
    const stageEl = car.querySelector('.car-stage');
    const tabsEl = car.querySelector('.car-tabs');
    const DURATION = 4000;
    const items = shots.map(s => {
      const f = document.createElement('figure');
      f.className = 'car-item';
      f.innerHTML = '<div class="car-bar"><i></i><i></i><i></i><span></span></div><img alt="">';
      f.querySelector('span').textContent = s.label || '';
      f.querySelector('img').src = s.image;
      f.querySelector('img').alt = s.label || '';
      stageEl.appendChild(f);
      return f;
    });
    const tabs = shots.map((s, i) => {
      const b = document.createElement('button');
      b.className = 'car-tab';
      b.innerHTML = '<span class="car-label"></span><span class="car-fill"></span>';
      b.querySelector('.car-label').textContent = s.label || '';
      b.addEventListener('click', e => { e.stopPropagation(); show(i, true); });
      tabsEl.appendChild(b);
      return b;
    });
    let active = 0, timer = null;
    function show(i, manual) {
      active = (i + items.length) % items.length;
      items.forEach((el, k) => {
        const pos = (k - active + items.length) % items.length; // 0 = front
        el.dataset.pos = pos > 2 ? 'hidden' : pos;
      });
      tabs.forEach((t, k) => {
        t.classList.toggle('on', k === active);
        const fill = t.querySelector('.car-fill');
        fill.style.animation = 'none'; void fill.offsetWidth; fill.style.animation = '';
      });
      clearTimeout(timer);
      timer = setTimeout(() => show(active + 1), DURATION);
    }
    car.style.setProperty('--car-dur', DURATION + 'ms');
    show(0);
  }

  /* ---------- generated art: gears ---------- */
  document.querySelectorAll('[data-gear]').forEach(p => {
    const [teeth, ro, ri] = p.dataset.gear.split(',').map(Number);
    const step = (Math.PI * 2) / teeth;
    let d = '';
    for (let t = 0; t < teeth; t++) {
      const a = t * step;
      const pts = [
        [ri, a], [ro, a + step * 0.15], [ro, a + step * 0.45], [ri, a + step * 0.6],
      ];
      pts.forEach(([r, ang], k) => {
        const x = (r * Math.cos(ang)).toFixed(2), y = (r * Math.sin(ang)).toFixed(2);
        d += (t === 0 && k === 0 ? 'M' : 'L') + x + ' ' + y + ' ';
      });
      // arc along root to next tooth
      const na = (t + 1) * step;
      d += `A${ri} ${ri} 0 0 1 ${(ri * Math.cos(na)).toFixed(2)} ${(ri * Math.sin(na)).toFixed(2)} `;
    }
    p.setAttribute('d', d + 'Z');
  });

  /* ---------- generated art: constellation (seeded, deterministic) ---------- */
  const svg = document.querySelector('.constellation');
  if (svg) {
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const NS = 'http://www.w3.org/2000/svg';
    const pts = [];
    for (let i = 0; i < 70; i++) {
      let x = rnd() * 1920, y = rnd() * 1080;
      // keep the centre calmer so the question stays readable
      const dx = (x - 960) / 960, dy = (y - 540) / 540;
      if (dx * dx + dy * dy < 0.28) { x = x < 960 ? x - 380 : x + 380; }
      pts.push([x, y]);
    }
    const g = document.createElementNS(NS, 'g');
    pts.forEach((a, i) => {
      pts.slice(i + 1).forEach(b => {
        const len = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (len < 230) {
          const l = document.createElementNS(NS, 'line');
          l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]);
          l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
          l.style.setProperty('--len', len.toFixed(0));
          l.style.setProperty('--d', (rnd() * 1.4).toFixed(2) + 's');
          g.appendChild(l);
        }
      });
    });
    pts.forEach(([x, y]) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', x); c.setAttribute('cy', y);
      c.setAttribute('r', (1.8 + rnd() * 2.6).toFixed(1));
      c.style.setProperty('--d', (-rnd() * 3).toFixed(2) + 's');
      g.appendChild(c);
    });
    svg.appendChild(g);
  }

  /* ---------- start ---------- */
  const fromHash = parseInt(location.hash.slice(1), 10);
  const revealParam = new URLSearchParams(location.search).has("reveal");
  if (revealParam) document.body.classList.add("reveal-all");
  go(Number.isFinite(fromHash) ? Math.min(Math.max(fromHash - 1, 0), total - 1) : 0, revealParam);
  // force the first render to animate even though cur didn't change
  slides[cur].classList.add('active');
})();

/* ---------- Slide 2: overwhelmed employee looks at every document ---------- */
(() => {
  const slide = document.querySelector('.s-story');
  const nb = slide && slide.querySelector('.newbie');
  if (!nb) return;
  const bits = [...slide.querySelectorAll('.bit')];
  const links = [...slide.querySelectorAll('.nb-links line')];
  const vec = bits.map(b => {
    const x = parseFloat(b.style.getPropertyValue('--x')), y = parseFloat(b.style.getPropertyValue('--y'));
    const d = Math.hypot(x, y) || 1;
    return [x / d, y / d];
  });
  let timer = null, cur = -1, delay = 700;

  function look() {
    let n;
    do { n = Math.floor(Math.random() * bits.length); } while (n === cur);
    if (cur >= 0) { bits[cur].classList.remove('looked'); links[cur] && links[cur].classList.remove('on'); }
    cur = n;
    const [ux, uy] = vec[n];
    nb.style.setProperty('--hx', ux * 7 + 'px'); nb.style.setProperty('--hy', uy * 6 + 'px');
    nb.style.setProperty('--ex', ux * 4 + 'px'); nb.style.setProperty('--ey', uy * 4 + 'px');
    bits[n].classList.add('looked'); links[n] && links[n].classList.add('on');
    delay = Math.max(260, delay * 0.9);          // looks around faster and faster
    timer = setTimeout(look, delay);
  }
  function start() { if (timer) return; delay = 700; nb.classList.add('overwhelmed'); timer = setTimeout(look, 450); }
  function stop() {
    clearTimeout(timer); timer = null; nb.classList.remove('overwhelmed');
    if (cur >= 0) { bits[cur].classList.remove('looked'); links[cur] && links[cur].classList.remove('on'); }
    cur = -1; ['--hx', '--hy', '--ex', '--ey'].forEach(v => nb.style.removeProperty(v));
  }
  const sync = () => {
    const on = slide.classList.contains('active') && slide.classList.contains('overwhelm') && !slide.classList.contains('converged');
    on ? start() : stop();
  };
  new MutationObserver(sync).observe(slide, { attributes: true, attributeFilter: ['class'] });
  sync();
})();

/* ---------- Slide 4: "Read more" on earlier steps that are shrunk and truncated ---------- */
document.querySelectorAll('.q-more').forEach(btn => {
  const target = document.querySelector('.s-question .' + btn.dataset.for);
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = target.classList.toggle('expanded');
    btn.textContent = open ? 'Show less' : 'Read more';
    btn.blur();                                   // keep →/Space for slide navigation
  });
});
(() => {
  const slide = document.querySelector('.s-question');
  if (!slide) return;
  const btns = [...slide.querySelectorAll('.q-more')];
  const check = () => setTimeout(() => btns.forEach(btn => {
    const t = slide.querySelector('.' + btn.dataset.for);
    if (t.classList.contains('expanded')) { btn.classList.remove('not-needed'); return; }
    btn.classList.toggle('not-needed', t.scrollHeight <= t.clientHeight + 2);   // hide when nothing is cut off
  }), 650);
  new MutationObserver(check).observe(slide, { attributes: true, attributeFilter: ['class'] });
  check();
})();
