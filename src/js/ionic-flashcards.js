(function () {
  const app = document.getElementById('ic-app');
  if (!app) return;

  // Chemistry helpers: f('Ca3(PO4)2') subscripts the counts; ion('SO4', '2−') adds the charge.
  const f = s => s.replace(/(\d+)/g, '<sub>$1</sub>');
  const ion = (s, q) => `${f(s)}<sup>${q}</sup>`;
  const im = s => `<span class="kf-inline">${s}</span>`;

  // front / back are HTML. big: which side shows a large formula. note: small working line under the back.
  const CARDS = [
    // ---------- Rules ----------
    { type: 'rule', front: 'What is a <b>binary ionic compound</b>?',
      back: 'Two elements: a <b>metal</b> + a <b>nonmetal</b>.',
      note: `The metal is always written first, as in ${im(f('NaCl'))}.` },
    { type: 'rule', front: 'How do you <b>name</b> a binary ionic compound?',
      back: '1. Name the metal (cation).<br>2. Name the nonmetal with the ending changed to <b>-ide</b>.',
      note: `${im(f('MgO'))} → magnesium + oxygen → magnesium <b>oxide</b>` },
    { type: 'rule', front: 'Where does a main-group ion’s <b>charge</b> come from?',
      back: 'Its <b>group number</b> on the periodic table.',
      note: 'Group 1 → 1+, Group 2 → 2+, Group 13 → 3+, Group 15 → 3−, Group 16 → 2−, Group 17 → 1−' },
    { type: 'rule', front: 'In a correct ionic formula, the <b>total charge</b> must equal…',
      back: '<span class="kf-math">0</span>',
      note: `Add ions until the + and − cancel: ${im(f('AlCl3'))} → (+3) + 3(−1) = 0` },
    { type: 'rule', front: 'What is the <b>criss-cross method</b>?',
      back: 'The charge number of one ion becomes the <b>subscript of the other</b>. Drop the + and − signs.',
      note: `${im(ion('Al', '3+') + ' ' + ion('O', '2−'))} → ${im(f('Al2O3'))}` },
    { type: 'rule', front: 'What are the <b>4 steps</b> to go from a name to a formula?',
      back: '1. Write symbols and charges<br>2. Criss-cross the charges<br>3. Reduce and drop 1s<br>4. Check: total charge = 0',
      note: `magnesium bromide: ${im(ion('Mg', '2+') + ' ' + ion('Br', '−'))} → ${im('Mg<sub>1</sub>Br<sub>2</sub>')} → ${im(f('MgBr2'))}` },
    { type: 'rule', front: 'What is a <b>polyatomic ion</b>?',
      back: 'A group of atoms with <b>one charge</b>. The charge belongs to the whole ion, and it stays together as one unit.',
      note: `sulfate, ${im(ion('SO4', '2−'))}: 5 atoms, one 2− charge` },
    { type: 'rule', front: 'Do you add <b>-ide</b> to a polyatomic ion?',
      back: '<b>No.</b> Use the polyatomic ion’s name exactly as written.',
      note: `${im(f('CaCO3'))} is calcium <b>carbonate</b>, not “calcium carbonide.”` },
    { type: 'rule', front: 'When do you need <b>parentheses</b> in a formula?',
      back: 'When you need <b>more than one</b> of a polyatomic ion.',
      note: `${im(f('Mg(OH)2'))} has two hydroxides. ${im(f('MgOH2'))} would be wrong.` },
    { type: 'rule', front: 'What is the only common <b>positive</b> polyatomic ion?',
      back: `<span class="kf-math">${ion('NH4', '+')}</span><br>ammonium`,
      note: 'It is written first, like a metal.' },
    { type: 'rule', front: 'What does the <b>Roman numeral</b> in a name like iron(III) tell you?',
      back: 'The metal’s <b>charge</b>. It is <b>not</b> the number of atoms.',
      note: `iron(III) means ${im(ion('Fe', '3+'))}.` },
    { type: 'rule', front: 'How do you find a transition metal’s charge from its formula?',
      back: 'Work <b>backward from the anion</b>. Subscripts count ions, not charge.',
      note: `${im(f('PbO2'))}: 2(−2) = −4, so lead is ${im(ion('Pb', '4+'))} → lead(IV) oxide` },

    // ---------- Ions ----------
    ...[
      ['F', '−', 'fluoride'], ['Cl', '−', 'chloride'], ['Br', '−', 'bromide'], ['I', '−', 'iodide'],
      ['O', '2−', 'oxide'], ['S', '2−', 'sulfide'], ['N', '3−', 'nitride'], ['P', '3−', 'phosphide'],
      ['NH4', '+', 'ammonium'], ['OH', '−', 'hydroxide'], ['NO3', '−', 'nitrate'], ['NO2', '−', 'nitrite'],
      ['SO4', '2−', 'sulfate'], ['SO3', '2−', 'sulfite'], ['CO3', '2−', 'carbonate'], ['PO4', '3−', 'phosphate'],
      ['C2H3O2', '−', 'acetate'], ['ClO3', '−', 'chlorate'],
      ['Fe', '2+', 'iron(II)'], ['Fe', '3+', 'iron(III)'], ['Cu', '+', 'copper(I)'], ['Cu', '2+', 'copper(II)'],
      ['Pb', '2+', 'lead(II)'], ['Pb', '4+', 'lead(IV)'], ['Sn', '2+', 'tin(II)'], ['Sn', '4+', 'tin(IV)']
    ].map(([s, q, name]) => ({ type: 'ion', front: 'Name this ion:', big: ion(s, q), back: `<span class="ic-ans">${name}</span>` })),

    // ---------- Formula → name ----------
    ...[
      ['K2S', 'potassium sulfide', 'K⁺ and S²⁻'],
      ['Mg3N2', 'magnesium nitride', 'Mg²⁺ and N³⁻'],
      ['AlCl3', 'aluminum chloride', 'Al³⁺ and Cl⁻'],
      ['Al2O3', 'aluminum oxide', 'Al³⁺ and O²⁻'],
      ['MgBr2', 'magnesium bromide', 'Mg²⁺ and Br⁻'],
      ['Al2S3', 'aluminum sulfide', 'Al³⁺ and S²⁻'],
      ['CaCO3', 'calcium carbonate', 'Polyatomic ion: keep “carbonate” as is.'],
      ['Li2CO3', 'lithium carbonate', 'Polyatomic ion: keep “carbonate” as is.'],
      ['NH4Cl', 'ammonium chloride', 'Ammonium is the cation; chlorine → chloride.'],
      ['Ca(NO3)2', 'calcium nitrate', 'Two nitrate ions balance Ca²⁺.'],
      ['FeCl2', 'iron(II) chloride', '2 Cl⁻ = −2, so iron is 2+.'],
      ['FeCl3', 'iron(III) chloride', '3 Cl⁻ = −3, so iron is 3+.'],
      ['Fe2O3', 'iron(III) oxide', '3 O²⁻ = −6, split over 2 Fe → each is 3+.'],
      ['CuSO4', 'copper(II) sulfate', 'SO₄²⁻ is 2−, so copper is 2+.'],
      ['SnF2', 'tin(II) fluoride', '2 F⁻ = −2, so tin is 2+.'],
      ['PbO2', 'lead(IV) oxide', '2 O²⁻ = −4, so lead is 4+ (not lead(II)!).']
    ].map(([fm, name, note]) => ({ type: 'name', front: 'Name this compound:', big: f(fm), back: `<span class="ic-ans">${name}</span>`, note })),

    // ---------- Name → formula ----------
    ...[
      ['barium oxide', 'Ba²⁺ + O²⁻ → charges already cancel', 'BaO'],
      ['magnesium chloride', 'Mg²⁺ + Cl⁻ → need 2 Cl⁻', 'MgCl2'],
      ['aluminum sulfide', 'Al³⁺ + S²⁻ → criss-cross', 'Al2S3'],
      ['sodium carbonate', 'Na⁺ + CO₃²⁻ → need 2 Na⁺', 'Na2CO3'],
      ['potassium phosphate', 'K⁺ + PO₄³⁻ → need 3 K⁺', 'K3PO4'],
      ['magnesium hydroxide', 'Mg²⁺ + OH⁻ → need 2 OH⁻ (parentheses!)', 'Mg(OH)2'],
      ['calcium phosphate', 'Ca²⁺ + PO₄³⁻ → criss-cross', 'Ca3(PO4)2'],
      ['ammonium sulfate', 'NH₄⁺ + SO₄²⁻ → need 2 NH₄⁺', '(NH4)2SO4'],
      ['iron(II) sulfate', 'Fe²⁺ + SO₄²⁻ → charges already cancel', 'FeSO4'],
      ['iron(II) chloride', 'Fe²⁺ + Cl⁻ → need 2 Cl⁻', 'FeCl2'],
      ['copper(I) oxide', 'Cu⁺ + O²⁻ → need 2 Cu⁺', 'Cu2O'],
      ['lead(II) oxide', 'Pb²⁺ + O²⁻ → charges already cancel', 'PbO']
    ].map(([name, note, fm]) => ({ type: 'formula', front: `Write the formula:<br><span class="ic-ans">${name}</span>`, back: `<span class="kf-math">${f(fm)}</span>`, note })),

    // ---------- Spot the error ----------
    { type: 'error', front: `A student wrote magnesium chloride as <span class="ic-wrong">${f('MgCl')}</span>. What’s wrong?`,
      back: `<span class="kf-math">${f('MgCl2')}</span>`,
      note: 'Mg²⁺ needs two Cl⁻ to make the total charge 0.' },
    { type: 'error', front: `A student named ${im(f('PbO2'))} “lead(II) oxide.” What’s wrong?`,
      back: '<span class="ic-ans">lead(IV) oxide</span>',
      note: 'The subscript 2 is not the charge. 2(−2) = −4, so lead is 4+.' },
    { type: 'error', front: `A student named ${im(f('CaCO3'))} “calcium carbonide.” What’s wrong?`,
      back: '<span class="ic-ans">calcium carbonate</span>',
      note: 'Never add -ide to a polyatomic ion.' },
    { type: 'error', front: `A student wrote magnesium hydroxide as <span class="ic-wrong">${f('MgOH2')}</span>. What’s wrong?`,
      back: `<span class="kf-math">${f('Mg(OH)2')}</span>`,
      note: 'Two hydroxide ions need parentheses so the 2 applies to the whole OH⁻.' },
    { type: 'error', front: `A student wrote aluminum oxide as <span class="ic-wrong">${f('AlO')}</span>. What’s wrong?`,
      back: `<span class="kf-math">${f('Al2O3')}</span>`,
      note: 'Al³⁺ and O²⁻ don’t cancel 1:1. Criss-cross: 2(+3) + 3(−2) = 0.' },
    { type: 'error', front: `A student named ${im(f('FeCl3'))} “iron(3) trichloride.” What’s wrong?`,
      back: '<span class="ic-ans">iron(III) chloride</span>',
      note: 'Use a Roman numeral for the charge, and no prefixes like “tri-” for ionic compounds.' }
  ];

  const LABEL = { rule: 'Rule', ion: 'Ion', name: 'Name it', formula: 'Formula', error: 'Spot the error' };

  app.innerHTML = `
<div class="kf-filters" role="group" aria-label="Which cards">
<button class="kf-chip" data-filter="all" aria-pressed="true">All cards</button>
<button class="kf-chip" data-filter="rule" aria-pressed="false">Rules</button>
<button class="kf-chip" data-filter="ion" aria-pressed="false">Ions</button>
<button class="kf-chip" data-filter="name" aria-pressed="false">Formula → name</button>
<button class="kf-chip" data-filter="formula" aria-pressed="false">Name → formula</button>
<button class="kf-chip" data-filter="error" aria-pressed="false">Spot the error</button>
</div>
<div class="kf-stage">
<button class="kf-card" type="button" aria-live="polite">
<div class="kf-face kf-front"><span class="kf-tag"></span><div class="kf-content"></div><div class="kf-hint">Click to see the answer</div></div>
<div class="kf-face kf-back"><span class="kf-tag"></span><div class="kf-content"></div><div class="kf-hint">Click to see the question</div></div>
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

  function buildDeck() {
    deck = order.filter(i => filter === 'all' || CARDS[i].type === filter);
    pos = 0;
    render();
  }

  function render() {
    const c = CARDS[deck[pos]];
    card.classList.remove('kf-flipped');
    front.innerHTML = `<div class="kf-text">${c.front}</div>` + (c.big ? `<div class="kf-math ic-big">${c.big}</div>` : '');
    back.innerHTML = `<div class="kf-text ic-back">${c.back}</div>` + (c.note ? `<span class="tf-note">${c.note}</span>` : '');
    tags.forEach(el => { el.textContent = LABEL[c.type]; });
    counter.textContent = `${pos + 1} / ${deck.length}`;
    bar.style.width = `${((pos + 1) / deck.length) * 100}%`;
    prevBtn.disabled = pos === 0;
    nextBtn.disabled = pos === deck.length - 1;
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
