// Team bingo: "Simon's random trivia before a call involves …".
// Everyone has a card under their own name, all cards can be opened by
// anyone, and one shared team card is crossed off together.
(function () {
  'use strict';

  // The card, row by row, as on the slide from the 2026 year-end event.
  // null is the free square in the middle.
  const CELLS = [
    'Something that was on der Standard yesterday', 'Something about cows ruminating', 'Smart bandages for kids', '“I read this funny paper”', '“We could actually build this”',
    'A completely random fact about Switzerland', '“Let’s try this”', 'Something about Star Trek', 'Beerathlon', 'The energy crisis',
    'Why planes suck', 'Did you see what Meta did?', null, 'How the reviewing processes is doomed', 'Ski Touring trivia',
    'World domination', 'Did you hear this new song?', 'R2 on a paper not related to the meeting', 'The energy crisis', 'French people',
    'Web Conference is dying', 'A terrible UI', 'Something der Standard missed', 'A student in a class said…', 'A completely random fact about Austria',
  ];
  const FREE = CELLS.indexOf(null);
  const TOTAL = CELLS.length - 1;

  // Five rows, five columns, two diagonals.
  const LINES = [];
  for (let i = 0; i < 5; i++) {
    LINES.push([0, 1, 2, 3, 4].map(j => i * 5 + j));
    LINES.push([0, 1, 2, 3, 4].map(j => j * 5 + i));
  }
  LINES.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);

  const ME_KEY = 'fuso-bingo-simon-player';
  const STATE_KEY = 'fuso-bingo-simon-state';

  // ─── Storage ───
  // The page only talks to this small interface:
  //   subscribe(fn)               fn(state) now and after every change
  //   addPlayer(id, name)
  //   setMark(id, cell, on)       a player's own card
  //   clearMarks(id)
  //   setTeamMark(cell, on, by)   the shared team card
  //   clearTeam()
  // state = { players: { id: { name, at } },
  //           marks:   { id: { cell: timestamp } },
  //           team:    { cell: { by, at } } }
  // This store keeps everything on the visitor's own device (and in sync
  // across their tabs). It stands in until a shared backend is connected;
  // `shared: false` makes the page say so.
  function createDeviceStore() {
    const empty = () => ({ players: {}, marks: {}, team: {} });
    const subs = [];
    let state = read();

    function read() {
      try {
        const s = JSON.parse(localStorage.getItem(STATE_KEY));
        if (s && typeof s === 'object') return Object.assign(empty(), s);
      } catch (e) {}
      return empty();
    }
    function commit() {
      try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {}
      subs.forEach(fn => fn(state));
    }
    window.addEventListener('storage', e => {
      if (e.key !== STATE_KEY) return;
      state = read();
      subs.forEach(fn => fn(state));
    });

    return {
      shared: false,
      subscribe(fn) { subs.push(fn); fn(state); },
      addPlayer(id, name) {
        if (!state.players[id]) state.players[id] = { name, at: Date.now() };
        commit();
      },
      setMark(id, cell, on) {
        const marks = state.marks[id] || (state.marks[id] = {});
        if (on) marks[cell] = Date.now(); else delete marks[cell];
        commit();
      },
      clearMarks(id) { delete state.marks[id]; commit(); },
      setTeamMark(cell, on, by) {
        if (on) state.team[cell] = { by, at: Date.now() }; else delete state.team[cell];
        commit();
      },
      clearTeam() { state.team = {}; commit(); },
    };
  }

  const store = createDeviceStore();

  // ─── Helpers ───
  const $ = id => document.getElementById(id);
  const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = name => name.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
  const when = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });

  // Every current team member (assets/team.js) has a card from the start;
  // anyone else can add their name on the page.
  const ROSTER = {};
  if (typeof teamMembers !== 'undefined') teamMembers.forEach(m => { ROSTER[slug(m.name)] = { name: m.name }; });

  // Crossed squares (plus the free one) and the completed lines among them.
  function analyse(marks) {
    const crossed = new Set([FREE]);
    Object.keys(marks || {}).forEach(k => { const i = Number(k); if (i >= 0 && i < CELLS.length) crossed.add(i); });
    const lines = LINES.filter(line => line.every(i => crossed.has(i)));
    const inLine = new Set();
    lines.forEach(line => line.forEach(i => inLine.add(i)));
    return { crossed, inLine, count: crossed.size - 1, bingos: lines.length };
  }
  const bingoTag = n => n
    ? `<span class="bingo-tag"><i class="ph-bold ph-confetti" aria-hidden="true"></i>Bingo${n > 1 ? ' &times;' + n : '!'}</span>`
    : '';
  const statusHtml = a => `<strong>${a.count}</strong> of ${TOTAL} crossed ${bingoTag(a.bingos)}`;

  // ─── Who is playing, and whose card is open ───
  let state = { players: {}, marks: {}, team: {} };
  let players = ROSTER;  // the team plus the names added on the page
  let me = null;       // the name picked on this device
  let viewing = null;  // someone else's card opened from "All Cards"
  try { me = localStorage.getItem(ME_KEY); } catch (e) {}

  function setMe(id) {
    me = id || null;
    viewing = null;
    try { if (me) localStorage.setItem(ME_KEY, me); else localStorage.removeItem(ME_KEY); } catch (e) {}
    render();
  }
  const player = id => (id && players[id]) || null;

  // ─── Cards ───
  const myBoard = $('myBoard');
  const teamBoard = $('teamBoard');

  function buildBoard(board, onToggle) {
    board.innerHTML = CELLS.map((text, i) => text === null
      ? `<div class="bingo-cell is-free" role="img" aria-label="Free square"><i class="ph-bold ph-star" aria-hidden="true"></i></div>`
      : `<button class="bingo-cell" type="button" data-cell="${i}" aria-pressed="false">
          <i class="ph-bold ph-x bingo-cell-x" aria-hidden="true"></i>
          <span class="bingo-cell-text">${escapeHtml(text)}</span>
          <span class="bingo-cell-by"></span>
        </button>`).join('');
    board.addEventListener('click', e => {
      const cell = e.target.closest('button.bingo-cell');
      if (cell) onToggle(Number(cell.dataset.cell), cell.getAttribute('aria-pressed') !== 'true');
    });
  }

  function paintBoard(board, a, locked, byOf) {
    board.classList.toggle('is-locked', locked);
    board.parentElement.classList.toggle('has-bingo', a.bingos > 0);
    board.querySelectorAll('.bingo-cell').forEach((cell, i) => {
      const on = a.crossed.has(i);
      cell.classList.toggle('is-line', a.inLine.has(i));
      if (i === FREE) return;
      cell.classList.toggle('is-crossed', on);
      cell.setAttribute('aria-pressed', String(on));
      if (locked) cell.setAttribute('aria-disabled', 'true'); else cell.removeAttribute('aria-disabled');
      const by = (on && byOf && byOf(i)) || '';
      // First name only: the squares are small.
      cell.querySelector('.bingo-cell-by').textContent = by.split(' ')[0];
      if (by) cell.title = 'Crossed by ' + by; else cell.removeAttribute('title');
    });
  }

  // Asks for a name when someone tries to cross without one.
  function askForName() {
    const hasPlayers = Object.keys(players).length > 0;
    if (!hasPlayers) openAdd(true);
    $('card').scrollIntoView();
    (hasPlayers ? $('playerSelect') : $('addName')).focus();
  }

  buildBoard(myBoard, (cell, on) => {
    if (viewing && viewing !== me) return;
    if (!player(me)) { askForName(); return; }
    store.setMark(me, cell, on);
  });
  buildBoard(teamBoard, (cell, on) => {
    const p = player(me);
    if (!p) { askForName(); return; }
    store.setTeamMark(cell, on, p.name);
  });

  // ─── Rendering ───
  function renderSelect() {
    const select = $('playerSelect');
    const ids = Object.keys(players).sort((a, b) => players[a].name.localeCompare(players[b].name));
    select.innerHTML = `<option value="">${ids.length ? 'Choose your name' : 'No names yet'}</option>` +
      ids.map(id => `<option value="${escapeHtml(id)}">${escapeHtml(players[id].name)}</option>`).join('');
    select.value = player(me) ? me : '';
  }

  function renderMine() {
    const mine = player(me);
    const shownId = viewing && player(viewing) ? viewing : (mine ? me : null);
    const shown = player(shownId);
    const foreign = !!shown && shownId !== me;
    const a = analyse(shownId ? state.marks[shownId] : null);

    paintBoard(myBoard, a, !mine || foreign, null);
    myBoard.setAttribute('aria-label', foreign ? `${shown.name}'s bingo card (read only)` : 'My bingo card');

    const status = $('myStatus');
    if (foreign) {
      status.innerHTML = `<span class="bingo-viewing">Viewing <b>${escapeHtml(shown.name)}</b>’s card (read only)</span>${statusHtml(a)}
        <button class="bingo-link" type="button" id="backToMine"><i class="ph-bold ph-arrow-left" aria-hidden="true"></i>${mine ? 'Back to my card' : 'Close'}</button>`;
    } else if (mine) {
      status.innerHTML = statusHtml(a);
    } else {
      status.textContent = 'Pick or add your name to start crossing.';
    }
    $('myClear').hidden = !mine || foreign || a.count === 0;
  }

  function renderTeam() {
    const mine = player(me);
    const a = analyse(state.team);
    paintBoard(teamBoard, a, !mine, i => state.team[i] && state.team[i].by);

    const as = $('teamAs');
    as.textContent = mine ? mine.name : 'Pick your name under My Card first.';
    as.classList.toggle('is-empty', !mine);
    $('teamStatus').innerHTML = statusHtml(a);
    $('teamClear').hidden = !mine || a.count === 0;

    const latest = Object.keys(state.team)
      .map(k => ({ cell: Number(k), by: state.team[k].by, at: state.team[k].at }))
      .filter(m => CELLS[m.cell])
      .sort((x, y) => y.at - x.at)
      .slice(0, 5);
    $('teamLatest').innerHTML = latest.length
      ? latest.map(m => `<li>${escapeHtml(CELLS[m.cell])}<span class="bingo-latest-meta">${escapeHtml(m.by || 'Someone')} &middot; ${when.format(new Date(m.at))}</span></li>`).join('')
      : '<li class="is-empty">Nothing crossed yet.</li>';
  }

  function renderAll() {
    const list = $('allCards');
    const focused = document.activeElement && document.activeElement.closest('.bingo-mini');
    const focusedId = focused && focused.dataset.id;
    const cards = Object.keys(players).map(id => ({ id, name: players[id].name, a: analyse(state.marks[id]) }))
      .sort((x, y) => y.a.count - x.a.count || x.name.localeCompare(y.name));

    list.innerHTML = cards.length ? cards.map(c => `<button class="bingo-mini${c.id === (viewing || me) ? ' is-current' : ''}" type="button" data-id="${escapeHtml(c.id)}">
        <span class="bingo-mini-name">${escapeHtml(c.name)}</span>
        <span class="bingo-mini-meta">${c.a.count} of ${TOTAL} ${bingoTag(c.a.bingos)}</span>
        <span class="bingo-mini-grid" aria-hidden="true">${CELLS.map((t, i) =>
          `<span class="${i === FREE ? 'is-free' : c.a.crossed.has(i) ? 'is-crossed' : ''}${c.a.inLine.has(i) ? ' is-line' : ''}"></span>`).join('')}</span>
        <span class="bingo-mini-go">Open card<i class="ph-bold ph-arrow-right" aria-hidden="true"></i></span>
      </button>`).join('')
      : '<p class="bingo-empty">No cards yet. Add your name under My Card to start the first one.</p>';

    if (focusedId) {
      const again = Array.from(list.querySelectorAll('.bingo-mini')).find(b => b.dataset.id === focusedId);
      if (again) again.focus();
    }
  }

  function render() {
    renderSelect();
    renderMine();
    renderTeam();
    renderAll();
  }

  // ─── Name picker ───
  function openAdd(open) {
    $('addForm').hidden = !open;
    $('addToggle').setAttribute('aria-expanded', String(open));
  }
  $('addToggle').addEventListener('click', () => {
    const open = $('addForm').hidden;
    openAdd(open);
    if (open) $('addName').focus();
  });
  $('addName').addEventListener('input', e => e.target.setCustomValidity(''));
  $('addForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('addName');
    const name = input.value.replace(/\s+/g, ' ').trim().slice(0, 40);
    const id = slug(name);
    if (!id) {
      input.setCustomValidity('Please enter your name.');
      input.reportValidity();
      return;
    }
    input.value = '';
    openAdd(false);
    // A name that is already on the list is simply picked.
    if (!players[id]) store.addPlayer(id, name);
    setMe(id);
  });
  $('playerSelect').addEventListener('change', e => setMe(e.target.value));

  $('myStatus').addEventListener('click', e => {
    if (e.target.closest('#backToMine')) { viewing = null; render(); }
  });
  $('allCards').addEventListener('click', e => {
    const card = e.target.closest('.bingo-mini');
    if (!card) return;
    viewing = card.dataset.id === me ? null : card.dataset.id;
    render();
    $('card').scrollIntoView();
  });

  $('myClear').addEventListener('click', () => {
    if (player(me) && confirm('Clear all crosses on your card?')) store.clearMarks(me);
  });
  $('teamClear').addEventListener('click', () => {
    if (confirm('Clear the team card for everyone?')) store.clearTeam();
  });

  if (!store.shared) {
    const notice = $('bingoNotice');
    notice.textContent = 'Preview: shared storage is not connected yet, so names and crosses are saved on this device only.';
    notice.hidden = false;
  }

  store.subscribe(s => {
    state = s;
    players = Object.assign({}, state.players, ROSTER);
    if (!Object.keys(players).length) openAdd(true);
    render();
  });

  // ─── Site chrome, as on the main site ───
  // Light/dark toggle.
  (function () {
    const KEY = 'fuso-theme';
    const toggles = document.querySelectorAll('[data-theme-toggle]');
    const root = document.documentElement;
    function apply(theme) {
      if (theme === 'dark') root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      toggles.forEach(t => t.setAttribute('aria-checked', String(theme === 'dark')));
    }
    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    toggles.forEach(t => t.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    }));
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      let stored = null;
      try { stored = localStorage.getItem(KEY); } catch (err) {}
      if (!stored) apply(e.matches ? 'dark' : 'light');
    });
  })();

  // Mobile nav.
  (function () {
    const toggle = $('navToggle');
    const menu = $('navMenu');
    if (!toggle || !menu) return;
    const close = () => { menu.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    const nav = menu.closest('nav');
    nav.addEventListener('click', e => { if (e.target === nav && e.clientY > 56) close(); });
  })();
})();
