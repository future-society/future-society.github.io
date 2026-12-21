// Holiday greeting, shown until 4 January 2027 (inclusive, visitor's local
// time): the hero logo becomes a FuSo cookie, and each click takes a bite.
// After that date the script does nothing; delete it and its <script> tags.
(function () {
  if (new Date() >= new Date(2027, 0, 5)) return;
  const logo = document.getElementById('heroLogo');
  const box = logo && logo.closest('.hero-logo');
  if (!box) return;

  // One caption per state: whole, six bites, gone. The click after "gone"
  // restores the original logo for the rest of the visit. Each bite points to one
  // of our projects: [text, project, url].
  const P = {
    cocoda: 'https://snsf-cocoda.github.io/', flag: 'https://www.flag-safe.ch', solid: 'https://sosy2027.org',
    justice: 'https://arcl.unil.ch/', cslaw: 'https://cslaweurope.org/', realities: 'https://doi.org/10.1145/3715336.3735709',
  };
  const T = {
    en: { alt: 'FuSo logo, baked at 180 °C. Click to take a bite.',
          lines: ['Happy holidays! This logo is edible. Go on, take a bite.',
                  ['Systemic risk assessment of this cookie: delicious.', 'CoCoDa', P.cocoda],
                  ['Sprinkles: flagged safe.', 'Flag&Safe', P.flag],
                  ['Every crumb keeps its own data.', 'Solid Symposium 2027', P.solid],
                  ['Do you have a right to another bite?', 'Bridging Justice', P.justice],
                  ['Shared with colleagues across Europe.', 'CS & Law Europe', P.cslaw],
                  ['In your personalized reality, the cookie is still whole.', 'Personalized Realities', P.realities],
                  'All gone. Click to get the plain logo back.'] },
    de: { alt: 'FuSo-Logo, gebacken bei 180 °C. Klicken zum Abbeissen.',
          lines: ['Frohe Festtage! Dieses Logo ist essbar. Nur zu, beiss ab.',
                  ['Systemrisiko-Prüfung dieses Kekses: köstlich.', 'CoCoDa', P.cocoda],
                  ['Streusel: als sicher geflaggt.', 'Flag&Safe', P.flag],
                  ['Jeder Krümel verwaltet seine eigenen Daten.', 'Solid Symposium 2027', P.solid],
                  ['Gibt es ein Recht auf noch einen Bissen?', 'Bridging Justice', P.justice],
                  ['Geteilt mit Kolleg·innen in ganz Europa.', 'CS & Law Europe', P.cslaw],
                  ['In deiner personalisierten Realität ist der Keks noch ganz.', 'Personalized Realities', P.realities],
                  'Alles weg. Klicken für das schlichte Logo.'] },
    fr: { alt: 'Logo FuSo, cuit à 180 °C. Cliquez pour croquer.',
          lines: ['Joyeuses fêtes ! Ce logo se mange. Allez, croquez.',
                  ['Évaluation des risques systémiques de ce biscuit : délicieux.', 'CoCoDa', P.cocoda],
                  ['Vermicelles : signalés sans danger.', 'Flag&Safe', P.flag],
                  ['Chaque miette garde ses propres données.', 'Solid Symposium 2027', P.solid],
                  ['Avez-vous droit à une autre bouchée ?', 'Bridging Justice', P.justice],
                  ["Partagé avec des collègues dans toute l'Europe.", 'CS & Law Europe', P.cslaw],
                  ['Dans votre réalité personnalisée, le biscuit est encore entier.', 'Personalized Realities', P.realities],
                  'Plus rien. Cliquez pour retrouver le logo habituel.'] },
  };
  const t = T[document.documentElement.lang] || T.en;

  // Each bite is two overlapping circles [x%, y%, radius%] cut out of the
  // cookie, edge first, then deeper. After the last bite the cookie is gone.
  const BITES = [
    [[90, 8, 15], [99, 24, 12]],
    [[2, 62, 14], [8, 80, 12]],
    [[38, 2, 13], [18, 12, 11]],
    [[88, 86, 16], [70, 100, 14]],
    [[100, 50, 18], [94, 64, 14]],
    [[25, 95, 18], [45, 102, 15]],
  ];
  function mask(n) {
    const layers = BITES.slice(0, n).flat()
      .map(([x, y, r]) => `radial-gradient(circle at ${x}% ${y}%, transparent ${r}%, #000 ${r + 0.5}%)`);
    return layers.join(', ');
  }

  const original = { src: logo.getAttribute('src'), alt: logo.alt };
  logo.src = 'assets/images/events/fuso-cookie-logo.webp?v=2';
  logo.alt = t.alt;
  logo.setAttribute('role', 'button');
  logo.tabIndex = 0;
  // cookie-untouched: wiggles now and then until the first bite.
  box.classList.add('hero-logo--cookie', 'cookie-untouched');

  const caption = document.createElement('p');
  caption.className = 'holiday-caption';
  caption.setAttribute('aria-live', 'polite');
  show(t.lines[0]);
  box.appendChild(caption);

  function show(line) {
    caption.replaceChildren();
    if (typeof line === 'string') { caption.textContent = line; return; }
    const [text, project, url] = line;
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i>';
    a.prepend(project + ' ');
    caption.append(text + ' ', a);
  }

  let bites = 0;
  function bite() {
    box.classList.remove('cookie-untouched');
    if (bites > BITES.length) return restore();
    bites++;
    const m = bites <= BITES.length ? mask(bites) : '';
    logo.style.webkitMaskImage = logo.style.maskImage = m;
    box.classList.toggle('cookie-gone', bites > BITES.length);
    show(t.lines[bites]);
  }
  function key(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bite(); }
  }
  function restore() {
    logo.removeEventListener('click', bite);
    logo.removeEventListener('keydown', key);
    logo.style.webkitMaskImage = logo.style.maskImage = '';
    logo.src = original.src;
    logo.alt = original.alt;
    logo.removeAttribute('role');
    logo.removeAttribute('tabindex');
    box.classList.remove('hero-logo--cookie', 'cookie-gone');
    caption.remove();
  }
  logo.addEventListener('click', bite);
  logo.addEventListener('keydown', key);
})();
