(function () {
  const app = document.getElementById('tf-app');
  if (!app) return;

  // Math is written in TeX and typeset by MathJax (loaded by the site layout).
  const m = s => `\\(${s}\\)`;
  const D = f => m(`\\dfrac{d}{dx}\\big[${f}\\big]`);

  // Right triangle with the right angle at bottom left.
  // leg = vertical side label, hyp = hypotenuse label, base = bottom side (the expression).
  const tri = (leg, hyp, base, caption) => `
<figure class="tf-tri">
<svg viewBox="0 0 220 150" role="img" aria-label="Right triangle: hypotenuse ${hyp.aria}, side ${leg.aria}, third side ${base.aria}">
<polygon points="40,20 40,115 190,115" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<polyline points="40,103 52,103 52,115" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="30" y="72" text-anchor="end" class="tf-lab">${leg.svg}</text>
<text x="124" y="58" text-anchor="start" class="tf-lab">${hyp.svg}</text>
<text x="115" y="140" text-anchor="middle" class="tf-lab tf-expr">${base.svg}</text>
</svg>
<figcaption>${caption}</figcaption>
</figure>`;
  const U = { svg: '<tspan font-style="italic">u</tspan>', aria: 'u' };
  const ONE = { svg: '1', aria: '1' };
  const TRIANGLES = `<div class="tf-tris">
${tri(U, ONE, { svg: '√(1 − <tspan font-style="italic">u</tspan>²)', aria: 'square root of 1 minus u squared' }, 'Hypotenuse 1, side <i>u</i>: arcsin, arccos')}
${tri(ONE, U, { svg: '√(<tspan font-style="italic">u</tspan>² − 1)', aria: 'square root of u squared minus 1' }, 'Hypotenuse <i>u</i>, side 1: arcsec, arccsc')}
</div>`;

  // front = question side, back = answer side
  const CARDS = [
    // ---- Six trig functions ----
    { type: 'trig', front: D('\\sin u'), back: m("\\cos u \\cdot u'") },
    { type: 'trig', front: D('\\cos u'), back: m("-\\sin u \\cdot u'") },
    { type: 'trig', front: D('\\tan u'), back: m("\\sec^2 u \\cdot u'") },
    { type: 'trig', front: D('\\cot u'), back: m("-\\csc^2 u \\cdot u'") },
    { type: 'trig', front: D('\\sec u'), back: m("\\sec u \\tan u \\cdot u'") },
    { type: 'trig', front: D('\\csc u'), back: m("-\\csc u \\cot u \\cdot u'") },

    // ---- Six arc trig functions ----
    { type: 'arc', front: D('\\arcsin u'), back: m("\\dfrac{u'}{\\sqrt{1-u^2}}") },
    { type: 'arc', front: D('\\arccos u'), back: m("-\\dfrac{u'}{\\sqrt{1-u^2}}") },
    { type: 'arc', front: D('\\arctan u'), back: m("\\dfrac{u'}{1+u^2}") },
    { type: 'arc', front: D('\\operatorname{arccot} u'), back: m("-\\dfrac{u'}{1+u^2}") },
    { type: 'arc', front: D('\\operatorname{arcsec} u'), back: m("\\dfrac{u'}{|u|\\sqrt{u^2-1}}") },
    { type: 'arc', front: D('\\operatorname{arccsc} u'), back: m("-\\dfrac{u'}{|u|\\sqrt{u^2-1}}") },

    // ---- Trends ----
    { type: 'trend',
      front: 'How do all the cofunction derivatives differ from their pair functions’ derivatives?',
      back: `<b>Cofunction derivatives are negative.</b><br>
             ${m('\\cos, \\cot, \\csc')} and ${m('\\arccos, \\operatorname{arccot}, \\operatorname{arccsc}')} all start with a minus sign.` },
    { type: 'trend',
      front: `How does the derivative of ${m('\\arccos u')} compare to the derivative of ${m('\\arcsin u')}?`,
      back: `<b>They are exact opposites.</b> The same is true for arccot / arctan and arccsc / arcsec.
             <span class="tf-note">Why: ${m('\\arcsin u + \\arccos u = \\tfrac{\\pi}{2}')}, a constant, so their derivatives add to 0.</span>` },
    { type: 'trend',
      front: `How does the derivative of ${m('\\arctan u')} compare to the derivative of ${m('\\arcsin u')}?`,
      back: `<b>Arctan has a plus and no root:</b><br>${m("\\dfrac{u'}{1+u^2}")} vs. ${m("\\dfrac{u'}{\\sqrt{1-u^2}}")}
             <span class="tf-note">That’s because arctan’s denominator ${m('1+u^2')} represents a hypotenuse squared (legs 1 and ${m('u')}), while arcsin’s ${m('\\sqrt{1-u^2}')} represents a missing side on a right triangle (hypotenuse 1, side ${m('u')}).</span>` },
    { type: 'trend',
      front: 'Which two derivatives contain sec? Which two contain csc?',
      back: `${m('\\tan')} and ${m('\\sec')} both give sec: ${m('\\sec^2 u')} and ${m('\\sec u \\tan u')}.<br>
             Their cofunctions ${m('\\cot')} and ${m('\\csc')} mirror them with csc and a minus sign: ${m('-\\csc^2 u')} and ${m('-\\csc u \\cot u')}.` },
    { type: 'trend',
      front: 'What do all six arc trig derivatives have in common?',
      back: `<b>All the expressions represent combinations of geometric lengths on a triangle with a side or a hypotenuse equal to ${m('u')} or 1.</b>
             ${TRIANGLES}
             <span class="tf-note">Only three shapes appear: ${m('\\sqrt{1-u^2}')}, ${m('1+u^2')}, and ${m('|u|\\sqrt{u^2-1}')}.</span>` },
    { type: 'trend',
      front: 'Arc trig of a negative input: which quadrant is the answer in?',
      back: `<b>arcsin, arctan, arccsc:</b> a negative angle, ${m('-\\theta_{\\text{ref}}')} (Quadrant IV).<br>
             <b>arccos, arccot, arcsec:</b> ${m('\\pi - \\theta_{\\text{ref}}')} (Quadrant II).` },

    // ---- Arc trig of negative inputs (each arc function once; each reference triangle twice) ----
    { type: 'neg', front: m('\\arcsin\\!\\left(-\\tfrac{1}{2}\\right)'), back: m('-\\dfrac{\\pi}{6}'),
      circle: { t: -1/6, pt: '(√3/2, −1/2)', ang: '−π/6' },
      note: 'Range [−π/2, π/2]. Reference angle π/6 (30‑60‑90 triangle).' },
    { type: 'neg', front: m('\\arccos\\!\\left(-\\tfrac{\\sqrt{2}}{2}\\right)'), back: m('\\dfrac{3\\pi}{4}'),
      circle: { t: 3/4, pt: '(−√2/2, √2/2)', ang: '3π/4' },
      note: 'Range [0, π]. Reference angle π/4 (45‑45‑90 triangle).' },
    { type: 'neg', front: m('\\arctan\\!\\left(-\\sqrt{3}\\right)'), back: m('-\\dfrac{\\pi}{3}'),
      circle: { t: -1/3, pt: '(1/2, −√3/2)', ang: '−π/3' },
      note: 'Range (−π/2, π/2). Reference angle π/3 (30‑60‑90 triangle).' },
    { type: 'neg', front: m('\\operatorname{arccot}(-1)'), back: m('\\dfrac{3\\pi}{4}'),
      circle: { t: 3/4, pt: '(−√2/2, √2/2)', ang: '3π/4' },
      note: 'Range (0, π). Reference angle π/4 (45‑45‑90 triangle).' },
    { type: 'neg', front: m('\\operatorname{arcsec}\\!\\left(-\\tfrac{2}{\\sqrt{3}}\\right)'), back: m('\\dfrac{5\\pi}{6}'),
      circle: { t: 5/6, pt: '(−√3/2, 1/2)', ang: '5π/6' },
      note: 'Range [0, π], not π/2. Reference angle π/6 (30‑60‑90 triangle).' },
    { type: 'neg', front: m('\\operatorname{arccsc}\\!\\left(-\\tfrac{2}{\\sqrt{3}}\\right)'), back: m('-\\dfrac{\\pi}{3}'),
      circle: { t: -1/3, pt: '(1/2, −√3/2)', ang: '−π/3' },
      note: 'Range [−π/2, π/2], not 0. Reference angle π/3 (30‑60‑90 triangle).' }
  ];
  const LABEL = { trig: 'Trig derivative', arc: 'Arc trig derivative', trend: 'Trend', neg: 'Negative input' };

  app.innerHTML = `
<div class="kf-filters" role="group" aria-label="Which cards">
<button class="kf-chip" data-filter="all" aria-pressed="true">All cards</button>
<button class="kf-chip" data-filter="trig" aria-pressed="false">Trig derivatives</button>
<button class="kf-chip" data-filter="arc" aria-pressed="false">Arc trig derivatives</button>
<button class="kf-chip" data-filter="trend" aria-pressed="false">Trends</button>
<button class="kf-chip" data-filter="neg" aria-pressed="false">Negative inputs</button>
</div>
<div class="kf-stage">
<button class="kf-card" type="button" aria-live="polite">
<div class="kf-face kf-front"><span class="kf-tag"></span><div class="kf-content"></div><div class="kf-hint">Click to see the back</div></div>
<div class="kf-face kf-back"><span class="kf-tag"></span><div class="kf-content"></div><div class="kf-hint">Click to see the front</div></div>
</button>
</div>
<div class="kf-progress"><div></div></div>
<div class="kf-controls">
<button class="kf-btn" data-act="prev">← Previous</button>
<span class="kf-counter"></span>
<button class="kf-btn" data-act="next">Next →</button>
</div>
<div class="kf-row2">
<button class="kf-btn kf-ghost" data-act="shuffle">Shuffle</button>
<button class="kf-btn kf-ghost" data-act="reset">Original order</button>
</div>
<p class="kf-keys"><kbd>Space</kbd> flip · <kbd>←</kbd> <kbd>→</kbd> move between cards</p>`;

  const card = app.querySelector('.kf-card');
  const front = app.querySelector('.kf-front .kf-content');
  const back = app.querySelector('.kf-back .kf-content');
  const tags = app.querySelectorAll('.kf-tag');
  const counter = app.querySelector('.kf-counter');
  const bar = app.querySelector('.kf-progress > div');
  const prevBtn = app.querySelector('[data-act="prev"]');
  const nextBtn = app.querySelector('[data-act="next"]');

  let filter = 'all';
  let order = CARDS.map((_, i) => i);
  let deck = [];
  let pos = 0;


  // Unit circle showing the arc from 0 to the answer angle, the terminal point,
  // and the shaded reference triangle. c.t is the angle in units of π.
  function unitCircle(c) {
    const R = 80, cx = 160, cy = 105, th = c.t * Math.PI;
    const X = a => cx + a, Y = a => cy - a;
    const px = R * Math.cos(th), py = R * Math.sin(th);
    const r = 24, ax = r * Math.cos(th), ay = r * Math.sin(th);
    const sweep = th < 0 ? 1 : 0;
    const ptx = X(px + (px >= 0 ? 9 : -9)), pty = Y(py + (py >= 0 ? 6 : -16));
    const anchor = px >= 0 ? 'start' : 'end';
    return `
<svg class="tf-uc" viewBox="0 0 320 210" role="img" aria-label="Unit circle: angle ${c.ang} ends at the point ${c.pt}">
<defs><marker id="tf-ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/></marker></defs>
<line x1="${cx - R - 14}" y1="${cy}" x2="${cx + R + 14}" y2="${cy}" stroke="#b9b9b9" stroke-width="1"/>
<line x1="${cx}" y1="${cy - R - 14}" x2="${cx}" y2="${cy + R + 14}" stroke="#b9b9b9" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="1.5"/>
<polygon points="${cx},${cy} ${X(px)},${cy} ${X(px)},${Y(py)}" fill="rgba(47,111,222,0.13)" stroke="currentColor" stroke-width="1.5"/>
<line x1="${cx}" y1="${cy}" x2="${X(px)}" y2="${Y(py)}" stroke="currentColor" stroke-width="2.5"/>
<path d="M ${X(r)} ${cy} A ${r} ${r} 0 0 ${sweep} ${X(ax)} ${Y(ay)}" fill="none" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#tf-ah)"/>
<circle cx="${X(px)}" cy="${Y(py)}" r="4" fill="currentColor"/>
<text x="${ptx}" y="${pty}" text-anchor="${anchor}" class="tf-uc-pt">${c.pt}</text>
</svg>`;
  }

  function typeset() {
    const MJ = window.MathJax;
    if (MJ && MJ.typesetPromise) {
      if (MJ.typesetClear) MJ.typesetClear([card]);
      MJ.typesetPromise([card]).catch(() => {});
    }
    // If MathJax hasn't loaded yet, its startup pass typesets the page.
  }

  function render() {
    const c = CARDS[deck[pos]];
    card.classList.remove('kf-flipped');
    if (c.type === 'trend') {
      front.innerHTML = `<div class="kf-text tf-q">${c.front}</div>`;
      back.innerHTML = `<div class="kf-text tf-a">${c.back}</div>`;
    } else {
      front.innerHTML = `<div class="tf-math">${c.front}</div>`;
      back.innerHTML = `<div class="tf-math">${c.back}</div>` +
        (c.circle ? unitCircle(c.circle) : '') +
        (c.note ? `<div class="tf-note">${c.note}</div>` : '');
    }
    tags.forEach(el => { el.textContent = LABEL[c.type]; });
    counter.textContent = `${pos + 1} / ${deck.length}`;
    bar.style.width = `${((pos + 1) / deck.length) * 100}%`;
    prevBtn.disabled = pos === 0;
    nextBtn.disabled = pos === deck.length - 1;
    typeset();
  }

  function buildDeck() {
    deck = order.filter(i => filter === 'all' || CARDS[i].type === filter);
    pos = 0;
    render();
  }

  function flip() { card.classList.toggle('kf-flipped'); }
  function go(step) {
    const n = pos + step;
    if (n < 0 || n >= deck.length) return;
    pos = n;
    render();
  }

  card.addEventListener('click', flip);
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  app.querySelector('[data-act="shuffle"]').addEventListener('click', () => {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    buildDeck();
  });
  app.querySelector('[data-act="reset"]').addEventListener('click', () => {
    order = CARDS.map((_, i) => i);
    buildDeck();
  });
  app.querySelectorAll('.kf-chip').forEach(b => b.addEventListener('click', () => {
    app.querySelectorAll('.kf-chip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    filter = b.dataset.filter;
    buildDeck();
  }));
  document.addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === ' ' || e.key === 'Enter') {
      if (e.target.tagName === 'BUTTON' && e.target !== card && e.key === 'Enter') return;
      e.preventDefault();
      flip();
    }
  });

  buildDeck();
})();
