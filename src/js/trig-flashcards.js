(function () {
  const app = document.getElementById('tf-app');
  if (!app) return;

  // Math is written in TeX and typeset by MathJax (loaded by the site layout).
  const m = s => `\\(${s}\\)`;
  const D = f => m(`\\dfrac{d}{dx}\\big[${f}\\big]`);

  // Right triangle with the right angle at bottom left.
  // leg = vertical side, hyp = hypotenuse, base = bottom side. A label with expr: true is highlighted.
  const lab = (o, x, y, anchor) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" class="tf-lab${o.expr ? ' tf-expr' : ''}">${o.svg}</text>`;
  const tri = (leg, hyp, base, caption) => `
<figure class="tf-tri">
<svg viewBox="0 0 220 150" role="img" aria-label="Right triangle: hypotenuse ${hyp.aria}, vertical side ${leg.aria}, bottom side ${base.aria}">
<polygon points="40,20 40,115 190,115" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
<polyline points="40,103 52,103 52,115" fill="none" stroke="currentColor" stroke-width="1.5"/>
${lab(leg, 30, 72, 'end')}
${lab(hyp, 124, 58, 'start')}
${lab(base, 115, 140, 'middle')}
</svg>
<figcaption>${caption}</figcaption>
</figure>`;
  const iu = '<tspan font-style="italic">u</tspan>';
  const U = { svg: iu, aria: 'u' };
  const ONE = { svg: '1', aria: '1' };
  const TRIANGLES = `<div class="tf-tris">
${tri(U, ONE, { svg: `√(1 − ${iu}²)`, aria: 'square root of 1 minus u squared', expr: true }, 'Hypotenuse 1, side <i>u</i>: arcsin, arccos')}
${tri(U, { svg: `√(1 + ${iu}²)`, aria: 'square root of 1 plus u squared', expr: true }, ONE, 'Sides <i>u</i> and 1: arctan, arccot')}
${tri(ONE, U, { svg: `√(${iu}² − 1)`, aria: 'square root of u squared minus 1', expr: true }, 'Hypotenuse <i>u</i>, side 1: arcsec, arccsc')}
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
      front: `Arc trig functions take a ratio as the input and return an angle (an arc on the unit circle) as the output.<br>
              SOH and CAH ratios run from ${m('-1')} to ${m('1')}. TOA ratios run from ${m('-\\infty')} to ${m('\\infty')}.<br>
              <b>Which quadrant is never used for an output?</b>`,
      back: `<b>Quadrant III.</b><br>
             Outputs only land in Q1, Q2, and −Q1 = Q4 (negative angles from ${m('-\\tfrac{\\pi}{2}')} to ${m('0')}).
             ${quadrantCircle()}
             <table class="tf-signs">
             <tr><th>Input</th><th>Output lands in</th></tr>
             <tr><td>positive</td><td>Q1</td></tr>
             <tr><td>negative: arccos, arccot, arcsec</td><td>Q2</td></tr>
             <tr><td>negative: arcsin, arctan, arccsc</td><td>−Q1 = Q4</td></tr>
             </table>
             <span class="tf-note">Every ratio gets exactly one answer, so Q3 is never needed.</span>` },

    // ---- Arc trig values & ranges: ranges first ----
    { type: 'vals', kind: 'range', front: `Range of ${m('\\arcsin')}`, back: m('\\left[-\\tfrac{\\pi}{2},\\ \\tfrac{\\pi}{2}\\right]'),
      range: { from: -1/2, to: 1/2, closed: [true, true], ends: ['−π/2', 'π/2'] },
      note: 'Right half of the circle, endpoints included.' },
    { type: 'vals', kind: 'range', front: `Range of ${m('\\arccos')}`, back: m('[0,\\ \\pi]'),
      range: { from: 0, to: 1, closed: [true, true], ends: ['0', 'π'] },
      note: 'Top half of the circle, endpoints included.' },
    { type: 'vals', kind: 'range', front: `Range of ${m('\\arctan')}`, back: m('\\left(-\\tfrac{\\pi}{2},\\ \\tfrac{\\pi}{2}\\right)'),
      range: { from: -1/2, to: 1/2, closed: [false, false], ends: ['−π/2', 'π/2'] },
      note: 'Open ends: tan is undefined at ±π/2.' },
    { type: 'vals', kind: 'range', front: `Range of ${m('\\operatorname{arccot}')}`, back: m('(0,\\ \\pi)'),
      range: { from: 0, to: 1, closed: [false, false], ends: ['0', 'π'] },
      note: 'Open ends: cot is undefined at 0 and π.' },
    { type: 'vals', kind: 'range', front: `Range of ${m('\\operatorname{arcsec}')}`, back: m('\\left[0,\\ \\pi\\right],\\ \\theta \\ne \\tfrac{\\pi}{2}'),
      range: { from: 0, to: 1, closed: [true, true], ends: ['0', 'π'], holes: [[1/2, 'π/2']] },
      note: 'Hole at π/2: sec is undefined there.' },
    { type: 'vals', kind: 'range', front: `Range of ${m('\\operatorname{arccsc}')}`, back: m('\\left[-\\tfrac{\\pi}{2},\\ \\tfrac{\\pi}{2}\\right],\\ \\theta \\ne 0'),
      range: { from: -1/2, to: 1/2, closed: [true, true], ends: ['−π/2', 'π/2'], holes: [[0, '0']] },
      note: 'Hole at 0: csc is undefined there.' },

    // ---- Arc trig of negative inputs (each arc function once; each reference triangle twice) ----
    { type: 'vals', kind: 'neg', front: m('\\arcsin\\!\\left(-\\tfrac{1}{2}\\right)'), back: m('-\\dfrac{\\pi}{6}'),
      circle: { t: -1/6, pt: '(√3/2, −1/2)', ang: '−π/6' },
      note: 'Range [−π/2, π/2]. Reference angle π/6 (30‑60‑90 triangle).' },
    { type: 'vals', kind: 'neg', front: m('\\arccos\\!\\left(-\\tfrac{\\sqrt{2}}{2}\\right)'), back: m('\\dfrac{3\\pi}{4}'),
      circle: { t: 3/4, pt: '(−√2/2, √2/2)', ang: '3π/4' },
      note: 'Range [0, π]. Reference angle π/4 (45‑45‑90 triangle).' },
    { type: 'vals', kind: 'neg', front: m('\\arctan\\!\\left(-\\sqrt{3}\\right)'), back: m('-\\dfrac{\\pi}{3}'),
      circle: { t: -1/3, pt: '(1/2, −√3/2)', ang: '−π/3' },
      note: 'Range (−π/2, π/2). Reference angle π/3 (30‑60‑90 triangle).' },
    { type: 'vals', kind: 'neg', front: m('\\operatorname{arccot}(-1)'), back: m('\\dfrac{3\\pi}{4}'),
      circle: { t: 3/4, pt: '(−√2/2, √2/2)', ang: '3π/4' },
      note: 'Range (0, π). Reference angle π/4 (45‑45‑90 triangle).' },
    { type: 'vals', kind: 'neg', front: m('\\operatorname{arcsec}\\!\\left(-\\tfrac{2}{\\sqrt{3}}\\right)'), back: m('\\dfrac{5\\pi}{6}'),
      circle: { t: 5/6, pt: '(−√3/2, 1/2)', ang: '5π/6' },
      note: 'Range [0, π], not π/2. Reference angle π/6 (30‑60‑90 triangle).' },
    { type: 'vals', kind: 'neg', front: m('\\operatorname{arccsc}\\!\\left(-\\tfrac{2}{\\sqrt{3}}\\right)'), back: m('-\\dfrac{\\pi}{3}'),
      circle: { t: -1/3, pt: '(1/2, −√3/2)', ang: '−π/3' },
      note: 'Range [−π/2, π/2], not 0. Reference angle π/3 (30‑60‑90 triangle).' },

    // ---- Range traps ----
    { type: 'vals', kind: 'trap', front: m('\\arcsin\\!\\left(\\sin\\tfrac{7\\pi}{6}\\right)'), back: m('-\\dfrac{\\pi}{6}'),
      circle: { t: -1/6, pt: '(√3/2, −1/2)', ang: '−π/6' },
      note: 'Not 7π/6. sin(7π/6) = −1/2, and arcsin has to land in [−π/2, π/2].' },
    { type: 'vals', kind: 'trap', front: m('\\arccos\\!\\left(\\cos\\tfrac{5\\pi}{4}\\right)'), back: m('\\dfrac{3\\pi}{4}'),
      circle: { t: 3/4, pt: '(−√2/2, √2/2)', ang: '3π/4' },
      note: 'Not 5π/4. cos(5π/4) = −√2/2, and arccos has to land in [0, π].' },

    // ---- Spot the error (chain rule + common mistakes) ----
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\arcsin(3x)\\big] = \\dfrac{1}{\\sqrt{1-9x^2}}')}</div>`,
      back: `<div class="tf-eq">${m('\\dfrac{3}{\\sqrt{1-9x^2}}')}</div><span class="tf-note">Missing ${m("u'")}. Here ${m('u = 3x')}, so ${m("u' = 3")}.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\tan(x^2)\\big] = \\sec^2(x^2)')}</div>`,
      back: `<div class="tf-eq">${m('2x\\sec^2(x^2)')}</div><span class="tf-note">Missing ${m("u'")}. Here ${m('u = x^2')}, so ${m("u' = 2x")}.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\cos(5x)\\big] = 5\\sin(5x)')}</div>`,
      back: `<div class="tf-eq">${m('-5\\sin(5x)')}</div><span class="tf-note">Missing the negative. Cofunction derivatives are negative.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\sec(4x)\\big] = 4\\sec^2(4x)')}</div>`,
      back: `<div class="tf-eq">${m('4\\sec(4x)\\tan(4x)')}</div><span class="tf-note">${m('\\sec^2 u')} is the derivative of tan, not sec.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\csc(x^2)\\big] = -\\csc(x^2)\\cot(x^2)\\cdot x^2')}</div>`,
      back: `<div class="tf-eq">${m('-2x\\csc(x^2)\\cot(x^2)')}</div><span class="tf-note">Multiplied by ${m('u')} instead of ${m("u'")}. Here ${m("u' = 2x")}.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\arctan(e^x)\\big] = \\dfrac{e^x}{\\sqrt{1-e^{2x}}}')}</div>`,
      back: `<div class="tf-eq">${m('\\dfrac{e^x}{1+e^{2x}}')}</div><span class="tf-note">Used the arcsin form. Arctan has a plus and no root.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\operatorname{arccot}(x^3)\\big] = \\dfrac{3x^2}{1+x^6}')}</div>`,
      back: `<div class="tf-eq">${m('-\\dfrac{3x^2}{1+x^6}')}</div><span class="tf-note">Missing the negative. Arc cofunction derivatives are negative too.</span>` },
    { type: 'err',
      front: `Find the error:<div class="tf-eq">${m('\\dfrac{d}{dx}\\big[\\operatorname{arcsec}(2x)\\big] = \\dfrac{2}{2x\\sqrt{4x^2-1}}')}</div>`,
      back: `<div class="tf-eq">${m('\\dfrac{2}{|2x|\\sqrt{4x^2-1}} = \\dfrac{1}{|x|\\sqrt{4x^2-1}}')}</div><span class="tf-note">Missing the absolute value, so the sign is wrong for ${m('x < 0')}.</span>` }
  ];
  const LABEL = { trig: 'Trig derivative', arc: 'Arc trig derivative', trend: 'Trend', range: 'Range', neg: 'Negative input', trap: 'Range trap', err: 'Spot the error' };

  app.innerHTML = `
<div class="kf-filters" role="group" aria-label="Which cards">
<button class="kf-chip" data-filter="all" aria-pressed="true">All cards</button>
<button class="kf-chip" data-filter="trig" aria-pressed="false">Trig derivatives</button>
<button class="kf-chip" data-filter="arc" aria-pressed="false">Arc trig derivatives</button>
<button class="kf-chip" data-filter="trend" aria-pressed="false">Trends</button>
<button class="kf-chip" data-filter="vals" aria-pressed="false">Arc trig values &amp; ranges</button>
<button class="kf-chip" data-filter="err" aria-pressed="false">Spot the error</button>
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


  // Unit circle with the range of an arc trig function drawn as a thick arc.
  // r.from / r.to are in units of π; closed = [start, end]; holes = [[angle, label], ...].
  function rangeCircle(r, caption, small) {
    const R = 70, cx = 150, cy = 100;
    const P = t => [cx + R * Math.cos(t * Math.PI), cy - R * Math.sin(t * Math.PI)];
    const L = (t, d) => [cx + (R + d) * Math.cos(t * Math.PI), cy - (R + d) * Math.sin(t * Math.PI)];
    const [x0, y0] = P(r.from), [xm, ym] = P((r.from + r.to) / 2), [x1, y1] = P(r.to);
    const dot = (t, closed) => { const [x, y] = P(t);
      return `<circle cx="${x}" cy="${y}" r="5.5" fill="${closed ? 'var(--accent)' : '#fff'}" stroke="var(--accent)" stroke-width="2.5"/>`; };
    const txt = (t, s) => { const [x, y] = L(t, 18), c = Math.cos(t * Math.PI);
      const a = Math.abs(c) < 0.1 ? 'middle' : c > 0 ? 'start' : 'end';
      return `<text x="${x}" y="${y + 5}" text-anchor="${a}" class="tf-uc-pt">${s}</text>`; };
    const holes = r.holes || [];
    const svg = `
<svg class="tf-uc${small ? ' tf-uc-sm' : ''}" viewBox="0 0 300 200" role="img" aria-label="Unit circle with the range from ${r.ends[0]} to ${r.ends[1]} highlighted">
<line x1="${cx - R - 14}" y1="${cy}" x2="${cx + R + 14}" y2="${cy}" stroke="#b9b9b9" stroke-width="1"/>
<line x1="${cx}" y1="${cy - R - 14}" x2="${cx}" y2="${cy + R + 14}" stroke="#b9b9b9" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#c9cdd6" stroke-width="1.5"/>
<path d="M ${x0} ${y0} A ${R} ${R} 0 0 0 ${xm} ${ym} A ${R} ${R} 0 0 0 ${x1} ${y1}" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="butt"/>
${dot(r.from, r.closed[0])}${dot(r.to, r.closed[1])}
${holes.map(h => dot(h[0], false)).join('')}
${txt(r.from, r.ends[0])}${txt(r.to, r.ends[1])}
${holes.map(h => txt(h[0], h[1])).join('')}
</svg>`;
    return caption ? `<figure class="tf-tri tf-rc">${svg}<figcaption>${caption}</figcaption></figure>` : svg;
  }


  // Unit circle with Q1, Q2 and Q4 (as −Q1) shaded and Q3 grayed out as never used.
  function quadrantCircle() {
    const R = 82, cx = 160, cy = 108;
    const wedge = (x1, y1, x2, y2, fill) =>
      `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 0 0 ${x2} ${y2} Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
    const t = (x, y, s, cls) => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${s}</text>`;
    return `
<svg class="tf-uc tf-qc" viewBox="0 0 320 218" role="img" aria-label="Unit circle: Q1, Q2 and negative Q1 (Q4) are used for outputs; Q3 is never used">
${wedge(cx + R, cy, cx, cy - R, 'rgba(47,111,222,0.28)')}
${wedge(cx, cy - R, cx - R, cy, 'rgba(47,111,222,0.28)')}
${wedge(cx - R, cy, cx, cy + R, '#e4e4e4')}
${wedge(cx, cy + R, cx + R, cy, 'rgba(47,111,222,0.16)')}
<line x1="${cx - R - 12}" y1="${cy}" x2="${cx + R + 12}" y2="${cy}" stroke="#9aa3b5" stroke-width="1"/>
<line x1="${cx}" y1="${cy - R - 12}" x2="${cx}" y2="${cy + R + 12}" stroke="#9aa3b5" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#9aa3b5" stroke-width="1.5"/>
${t(cx + 40, cy - 30, 'Q1', 'tf-q-lab')}
${t(cx - 40, cy - 30, 'Q2', 'tf-q-lab')}
${t(cx + 41, cy + 38, '−Q1 = Q4', 'tf-q-sm')}
${t(cx - 41, cy + 34, 'Q3', 'tf-q-off')}
${t(cx - 41, cy + 50, 'never used', 'tf-q-off tf-q-xs')}
${t(cx + R + 20, cy + 5, '0', 'tf-uc-pt')}
${t(cx, cy - R - 16, 'π/2', 'tf-uc-pt')}
${t(cx - R - 20, cy + 5, 'π', 'tf-uc-pt')}
${t(cx, cy + R + 28, '−π/2', 'tf-uc-pt')}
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
    if (c.type === 'trend' || c.type === 'err') {
      front.innerHTML = `<div class="kf-text tf-q">${c.front}</div>`;
      back.innerHTML = `<div class="kf-text tf-a">${c.back}</div>`;
    } else {
      front.innerHTML = `<div class="tf-math">${c.front}</div>`;
      back.innerHTML = `<div class="tf-math">${c.back}</div>` +
        (c.circle ? unitCircle(c.circle) : '') +
        (c.range ? rangeCircle(c.range) : '') +
        (c.note ? `<div class="tf-note">${c.note}</div>` : '');
    }
    tags.forEach(el => { el.textContent = LABEL[c.kind || c.type]; });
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
