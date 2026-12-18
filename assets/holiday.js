// Holiday greeting, shown until 4 January 2027 (inclusive, visitor's local
// time): the hero logo becomes a FuSo cookie, and each click takes a bite.
// After that date the script does nothing; delete it and its <script> tags.
(function () {
  if (new Date() >= new Date(2027, 0, 5)) return;
  const logo = document.getElementById('heroLogo');
  const box = logo && logo.closest('.hero-logo');
  if (!box) return;

  // One caption per state: whole, six bites, gone.
  const T = {
    en: { alt: 'FuSo logo, baked at 180 °C. Click to take a bite.',
          lines: ['Logo temporarily edible. Happy holidays!', 'Mmh, sprinkles.', 'Save some for the team.', 'Studies show one more cannot hurt.',
                  'Our circuits run on sugar.', 'Peer review: delicious.', 'Last bite. Promise.', 'All gone. Click to bake a fresh one.'] },
    de: { alt: 'FuSo-Logo, gebacken bei 180 °C. Klicken zum Abbeissen.',
          lines: ['Logo vorübergehend essbar. Frohe Festtage!', 'Mmh, Streusel.', 'Lass dem Team noch etwas übrig.', 'Studien zeigen: Einer geht noch.',
                  'Unsere Schaltkreise laufen mit Zucker.', 'Peer Review: köstlich.', 'Letzter Bissen. Versprochen.', 'Alles weg. Klicken für ein frisches.'] },
    fr: { alt: 'Logo FuSo, cuit à 180 °C. Cliquez pour croquer.',
          lines: ['Logo provisoirement comestible. Joyeuses fêtes !', 'Mmh, des vermicelles.', "Gardez-en pour l'équipe.", 'Les études le montrent : encore une bouchée.',
                  'Nos circuits tournent au sucre.', 'Évaluation par les pairs : délicieux.', 'Dernière bouchée. Promis.', 'Plus rien. Cliquez pour en cuire un autre.'] },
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

  logo.src = 'assets/images/events/fuso-cookie-logo.webp?v=2';
  logo.alt = t.alt;
  logo.setAttribute('role', 'button');
  logo.tabIndex = 0;
  box.classList.add('hero-logo--cookie');

  const caption = document.createElement('p');
  caption.className = 'holiday-caption';
  caption.setAttribute('aria-live', 'polite');
  caption.textContent = t.lines[0];
  box.appendChild(caption);

  let bites = 0;
  function bite() {
    bites = (bites + 1) % (BITES.length + 2);
    const m = bites <= BITES.length ? mask(bites) : '';
    logo.style.webkitMaskImage = logo.style.maskImage = m;
    box.classList.toggle('cookie-gone', bites > BITES.length);
    caption.textContent = t.lines[bites];
  }
  logo.addEventListener('click', bite);
  logo.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bite(); }
  });
})();
