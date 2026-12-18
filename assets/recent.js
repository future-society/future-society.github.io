// "Recently at FuSo" reel at the top of #events, shared by the EN/DE/FR pages.
// To add an event, add an entry at the top of RECENT (newest first).
// - type: 'event' (wide card, scene photo) or 'talk' (narrow card, portrait)
// - date / end: ISO start date, optional end day for multi-day events
// - sub: string, or { en, de, fr } when it needs translating
// - img: referenced in place (repo path or external URL), never copied;
//   no pictures of Simon or Aurelia
// - credit: [text, url] for photos whose license requires attribution
// - links: [labelKey, href, icon], labelKey from LABELS below
(function () {
  const reel = document.getElementById('recentReel');
  if (!reel) return;

  const X = 'event-slides/christmas-event-2026/assets/';
  const W = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';

  const RECENT = [
    { type: 'event', date: '2026-12-08', title: 'FuSo Christmas Event',
      sub: { en: 'For our team', de: 'Für unser Team', fr: 'Pour notre équipe' },
      img: 'assets/images/events/christmas-2026-cookies.jpg',
      links: [['slides', 'event-slides/christmas-event-2026/', 'ph-presentation-chart']] },
    { type: 'talk', date: '2026-11-24', title: 'Drivers of AI regulation', sub: 'Bruno Caprettini',
      img: X + 'bruno-caprettini-talk.jpg',
      links: [['speaker', 'https://brunocaprettini.com/', 'ph-user']] },
    { type: 'talk', date: '2026-11-16', title: 'Digital Fairness Act',
      sub: { en: 'Online discussion', de: 'Online-Diskussion', fr: 'Discussion en ligne' },
      img: W + '7/75/Berlaymont_EU_Building-Brussels.jpg/960px-Berlaymont_EU_Building-Brussels.jpg',
      credit: ['acediscovery, CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Berlaymont_EU_Building-Brussels.jpg'],
      links: [['proposal', 'https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2407', 'ph-file-text']] },
    { type: 'event', date: '2026-11-13', title: 'Seminar Digitalität in der Sozialen Arbeit',
      sub: { en: 'Guest session, ZHAW School of Social Work', de: 'Gastbeitrag, ZHAW Departement Soziale Arbeit', fr: 'Intervention, ZHAW Département de travail social' },
      img: 'https://www.zhaw.ch/storage/_processed_/1/c/csm_zhaw-sozialearbeit-toniareal_01_79b79e38ae.webp',
      links: [['website', 'https://www.zhaw.ch/de/sozialearbeit', 'ph-arrow-up-right']] },
    { type: 'talk', date: '2026-11-10', title: 'Beyond Chatbots: LLMs and Access to Justice', sub: 'Hannes Westermann',
      img: 'event-slides/legal-hackathon/assets/hannes-westermann.jpg',
      links: [['speaker', 'https://www.maastrichtuniversity.nl/h-westermann', 'ph-user']] },
    { type: 'event', date: '2026-11-07', end: 8, title: 'Legal Hackathon Vol. 1', sub: 'University of St.Gallen',
      img: X + 'hack-the-law-teams.jpg',
      links: [['website', 'https://www.legalhackathons.org/', 'ph-arrow-up-right'], ['slides', 'event-slides/legal-hackathon/', 'ph-presentation-chart'], ['video', 'https://youtu.be/HAbP1kL6aXQ', 'ph-video-camera']] },
    { type: 'talk', date: '2026-11-06', title: 'Open Terms Archive', sub: 'Matti Schneider',
      img: X + 'matti-schneider-talk.jpg',
      links: [['project', 'https://opentermsarchive.org/en/', 'ph-arrow-up-right']] },
    { type: 'event', date: '2026-11-04', title: 'Social Media goes Social',
      sub: { en: 'Expert discussion, Konrad-Adenauer-Stiftung', de: 'Fachgespräch, Konrad-Adenauer-Stiftung', fr: "Discussion d'experts, Konrad-Adenauer-Stiftung" },
      img: W + '0/04/Konrad-Adenauer-Stiftung_Haupteingang.jpg/960px-Konrad-Adenauer-Stiftung_Haupteingang.jpg',
      links: [['slides', 'event-slides/kas-social-media-goes-social/', 'ph-presentation-chart']] },
    { type: 'event', date: '2026-11-04', title: 'Legal Design Workshop', sub: '',
      img: X + 'event-legal-design.jpg',
      links: [['website', 'https://www.legaldesignworkshop.org/', 'ph-arrow-up-right']] },
    { type: 'event', date: '2026-10-27', title: 'Closing the Loop: Sustainability in Fashion and Textiles', sub: 'Circular Lab',
      img: X + 'event-closing-the-loop.jpg',
      links: [['website', 'https://sustainable-fashion.github.io/', 'ph-arrow-up-right']] },
    { type: 'talk', date: '2026-10-27', title: 'Kids-fluencer', sub: 'Isabelle Wildhaber',
      img: 'https://faa.unisg.ch/fileadmin/_processed_/2/8/csm_Isabelle_L3A3118_CWF_51042a2eeb.jpg',
      links: [['speaker', 'https://faa.unisg.ch/en/chairs-and-research/chair-wildhaber/', 'ph-user']] },
    { type: 'talk', date: '2026-10-13', title: 'Wi-Fi Sensing and Privacy', sub: 'Bruno Rodrigues',
      img: X + 'bruno-rodrigues-talk.jpg',
      links: [['speaker', 'https://www.bruno-br.com/', 'ph-user']] },
    { type: 'event', date: '2026-10-12', title: 'International Workshop on Reality Mediation',
      sub: { en: 'Co-located with UbiComp/ISWC 2026', de: 'Im Rahmen der UbiComp/ISWC 2026', fr: 'Dans le cadre de UbiComp/ISWC 2026' },
      img: 'https://reality-mediation.github.io/2026/figures/profile_takuro_yonezawa_2.JPG',
      links: [['website', 'https://reality-mediation.github.io/2026/', 'ph-arrow-up-right']] },
    { type: 'event', date: '2026-10-01', title: 'AI+Social Media Track', sub: 'AI+X Summit',
      img: X + 'ai-x-panel.jpg',
      links: [['slides', 'event-slides/ai+x/', 'ph-presentation-chart'], ['summit', 'https://www.plusx.ai/', 'ph-arrow-up-right']] },
    { type: 'talk', date: '2026-09-29', title: 'Who gets to encode the law?', sub: 'Jake Stein',
      img: X + 'jake-stein-talk.jpg',
      links: [['speaker', 'https://theodi.org/profile/jake-stein/', 'ph-user']] },
    { type: 'event', date: '2026-09-28', title: 'Joint Research Meeting on Computing for Reality Mediation',
      sub: { en: 'With Nagoya University', de: 'Mit der Universität Nagoya', fr: "Avec l'Université de Nagoya" },
      img: X + 'event-japan-visit.jpg',
      links: [['website', 'https://internet-of-realities.org/', 'ph-arrow-up-right']] },
    { type: 'talk', date: '2026-09-24', title: 'Wenn der Feed die Welt erklärt', sub: 'Simon Mayer',
      img: 'https://www.smartfeld.ch/wp-content/uploads/2023/12/Licht_Daten_SM_O_10_0031.jpg',
      links: [['website', 'https://www.smartfeld.ch/events/webinar-wenn-der-feed-die-welt-erklaert/', 'ph-arrow-up-right']] },
    { type: 'talk', date: '2026-09-17', title: 'States of Play in Researcher Data Access', sub: 'LK Seiling',
      img: 'https://kgi.georgetown.edu/wp-content/uploads/2025/01/autorenfoto-Lukas-Seiling.png',
      links: [['speaker', 'https://kgi.georgetown.edu/people/lk-seiling/', 'ph-user']] },
    { type: 'talk', date: '2026-09-15', title: 'Certifying Recommender Algorithms', sub: 'Giovanni de Toni',
      img: X + 'giovanni-de-toni-speaking.jpg',
      links: [['speaker', 'https://detoni.me/', 'ph-user']] },
    { type: 'event', date: '2026-07-06', end: 7, title: 'Everyday Law Workshop', sub: 'Lausanne',
      img: W + 'e/eb/Anthropole_UNIL.jpg/960px-Anthropole_UNIL.jpg',
      credit: ['SlvrKy, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Anthropole_UNIL.jpg'],
      links: [] },
    { type: 'event', date: '2026-06-09', title: 'KEK Workshop "Meinungsmarkt oder Meinungsmacht?!"', sub: '',
      img: 'https://www.kek-online.de/fileadmin/_processed_/9/4/csm_diemedienanstalten-260609-KEKWorkshop2026-0244-Web_6dd3941ce9.jpg',
      links: [['website', 'https://www.kek-online.de/kek-workshop-2026-meinungsmarkt-oder-meinungsmacht/', 'ph-arrow-up-right']] },
  ];

  const LABELS = {
    en: { slides: 'Slides', video: 'Video', website: 'Website', speaker: 'Speaker', proposal: 'Proposal', project: 'Project', summit: 'Summit', talk: 'Talk', photo: 'Photo', pause: 'Pause slideshow', play: 'Play slideshow' },
    de: { slides: 'Folien', video: 'Video', website: 'Website', speaker: 'Person', proposal: 'Vorschlag', project: 'Projekt', summit: 'Summit', talk: 'Vortrag', photo: 'Foto', pause: 'Diashow anhalten', play: 'Diashow abspielen' },
    fr: { slides: 'Diapositives', video: 'Vidéo', website: 'Site web', speaker: 'Intervenant·e', proposal: 'Proposition', project: 'Projet', summit: 'Sommet', talk: 'Conférence', photo: 'Photo', pause: 'Mettre le diaporama en pause', play: 'Lancer le diaporama' },
  };
  const lang = LABELS[document.documentElement.lang] ? document.documentElement.lang : 'en';
  const L = LABELS[lang];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const day = e => { const d = new Date(e.date + 'T12:00'); return d.getDate() + (e.end ? '–' + e.end : ''); };
  const month = (e, opts) => new Date(e.date + 'T12:00').toLocaleDateString(lang, opts);

  function card(e) {
    const sub = typeof e.sub === 'object' ? e.sub[lang] : e.sub;
    const tag = e.type === 'talk' ? `<span class="rcard-tag">${L.talk}</span>` : '';
    const links = e.links.map(([key, href, icon]) =>
      `<a href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}><i class="ph-bold ${icon}" aria-hidden="true"></i>${L[key]}</a>`).join('');
    return `<article class="rcard rcard--${e.type}">
      <img class="rcard-img" src="${esc(e.img)}" alt="">
      <p class="rcard-date">${day(e)} ${month(e, { month: 'short' })}${tag}</p>
      <p class="rcard-title">${esc(e.title)}</p>
      ${sub ? `<p class="rcard-sub">${esc(sub)}</p>` : ''}
      ${links ? `<div class="rcard-links">${links}</div>` : ''}
      ${e.credit ? `<p class="rcard-credit">${L.photo}: <a href="${esc(e.credit[1])}" target="_blank" rel="noopener">${esc(e.credit[0])}</a></p>` : ''}
    </article>`;
  }

  const groups = [];
  RECENT.forEach(e => {
    const m = month(e, { month: 'short', year: 'numeric' });
    if (!groups.length || groups[groups.length - 1].m !== m) groups.push({ m, items: [] });
    groups[groups.length - 1].items.push(e);
  });
  reel.innerHTML = groups.map(g =>
    `<div class="reel-month"><p class="reel-month-label"><span>${esc(g.m)}</span></p><div class="reel-cards">${g.items.map(card).join('')}</div></div>`).join('');

  // Arrows step one card at a time; past the last card, wrap to the first.
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = reel.closest('.reel-wrap');
  const cards = Array.from(reel.querySelectorAll('.rcard'));
  const prev = wrap.querySelector('.reel-arrow--prev');
  function step(dir) {
    const x = reel.scrollLeft, base = reel.getBoundingClientRect().left;
    const pad = parseFloat(getComputedStyle(reel).scrollPaddingLeft) || 0;
    const pos = cards.map(c => c.getBoundingClientRect().left - base + x - pad);
    const atEnd = x + reel.clientWidth >= reel.scrollWidth - 2;
    let target;
    if (dir > 0) target = atEnd ? 0 : (pos.find(p => p > x + 2) ?? 0);
    else target = (pos.slice().reverse().find(p => p < x - 2) ?? 0);
    glide(target);
  }
  // Own easing instead of scrollTo smooth: the browser's version is short and
  // fights scroll-snap, which made the auto-advance look jerky. Snap is off
  // while gliding and back on once the reel has landed.
  let anim;
  function glide(target) {
    cancelAnimationFrame(anim);
    if (still) { reel.scrollLeft = target; return; }
    const from = reel.scrollLeft, dist = target - from, t0 = performance.now();
    const dur = Math.min(1600, 900 + Math.abs(dist) * 0.3);
    reel.style.scrollSnapType = 'none';
    const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    (function frame(now) {
      const t = Math.min(1, (now - t0) / dur);
      reel.scrollLeft = from + dist * ease(t);
      if (t < 1) anim = requestAnimationFrame(frame);
      else reel.style.scrollSnapType = '';
    })(t0);
  }
  wrap.querySelectorAll('.reel-arrow').forEach(b =>
    b.addEventListener('click', () => { step(+b.dataset.dir); restart(); }));
  reel.addEventListener('scroll', () => { prev.disabled = reel.scrollLeft < 2; });
  prev.disabled = true;

  // Auto-advance every 10 s (instant jumps for reduced motion). Pauses while
  // hovered or while keyboard focus is inside; focus left on an arrow by a
  // mouse click does not pause it. The play/pause button in the top right
  // corner stops it until pressed again.
  let timer, paused = false, stopped = false;
  function restart() { clearInterval(timer); timer = setInterval(() => { if (!paused && !stopped) step(1); }, 10000); }
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'reel-toggle';
  function showToggle() {
    toggle.setAttribute('aria-label', stopped ? L.play : L.pause);
    toggle.title = stopped ? L.play : L.pause;
    toggle.innerHTML = `<i class="ph-bold ${stopped ? 'ph-play' : 'ph-pause'}" aria-hidden="true"></i>`;
  }
  toggle.addEventListener('click', () => { stopped = !stopped; showToggle(); restart(); });
  showToggle();
  reel.closest('.recent').appendChild(toggle);
  wrap.addEventListener('mouseenter', () => { paused = true; });
  wrap.addEventListener('mouseleave', () => { paused = false; });
  wrap.addEventListener('focusin', e => { paused = e.target.matches(':focus-visible'); });
  wrap.addEventListener('focusout', () => { paused = false; });
  restart();
})();
