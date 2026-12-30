/* Profile prototype. State lives in memory; reload (or Start over) resets it.
   Deep links: ?view=learn | profile | settings | picker | level | topics | edit | vocabulary, and ?sheet=courses */
const $ = s => document.querySelector(s);
const lang = id => LANGS.find(l => l.id === id);
const flag = (id, size = 32, cls = '') => `<img class="${cls}" src="img/flags/${id}.png" width="${size}" height="${size}" alt="">`;
const img = (n, w, h) => `<img src="img/${n}" width="${w}" height="${h || w}" alt="">`;
const CHEV = img('ic-chevron.svg', 16);
const isFree = c => FREE.includes(c.to + '<' + c.from);
const pairId = c => c.to + '<' + c.from;
const sum = a => a.reduce((x, y) => x + y, 0);
const bandAt = level => BANDS.filter(b => level >= b.from).pop();
const nextBand = b => BANDS[BANDS.indexOf(b) + 1];
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

let courses, stack, sheet, picker, draft, open, filter, query, flagChanged, justOpened;
const scrolls = {};
const cur = () => courses[0];                       // last opened course is always first
const screen = () => stack[stack.length - 1];

const TOPIC = {};
THEMES.forEach(t => t.subs.forEach(([id, name]) => TOPIC[id] = {id, name, theme:t.id, step:STEP[id] || 2}));
const ordered = ids => ids.map((id, i) => ({...TOPIC[id], i})).sort((a, b) => a.step - b.step || a.i - b.i);

/* ---------- shared pieces ---------- */
const status = () => `<div class="status" aria-hidden="true"><b>9:41</b><img src="img/sb-signal.svg" style="right:64.4px;top:16.6px" alt=""><img src="img/sb-wifi.svg" style="right:44px;top:16.4px" alt=""><img src="img/sb-battery.svg" style="right:14.5px;top:16.16px" alt=""><i></i></div>`;
const back = title => `<div class="appbar"><button class="icon" data-do="back" aria-label="Back">${img('ic-back.svg', 24)}</button><h1>${title}</h1></div>`;
const home = '<div class="home" aria-hidden="true"></div>';
const oct = (label, off) => `<span class="oct ${off ? 'off' : ''}"><svg viewBox="0 0 80 83" aria-hidden="true"><path d="M23 6h34l20 20v31L57 80H23L3 57V26z" fill="${off ? '#e0e7eb' : '#99d8ff'}" stroke="${off ? '#e0e7eb' : '#99d8ff'}" stroke-width="5" stroke-linejoin="round"/><path d="M24 4h32l20 20v28L56 72H24L4 52V24z" fill="${off ? '#f9fafb' : '#e6f5ff'}" stroke="${off ? '#e0e7eb' : '#99d8ff'}" stroke-width="2.5" stroke-linejoin="round"/></svg><b>${label}</b></span>`;
const RIBBON = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 21.5l5-3 5 3L15.500 14"/></svg>';
function tabs(on) {
  const t = [['learn', 'Learn']];
  if (lang(cur().to).script) t.push(['script', 'Script']);
  t.push(['review', 'Review'], ['profile', 'Profile']);
  return `<nav class="tabs" aria-label="Main"><div>${t.map(([id, n]) => `<button data-do="tab" data-id="${id}" class="${id === on ? 'on' : ''}" ${id === on ? 'aria-current="page"' : ''}>${img(`nav-${id}${id === on ? '-on' : ''}.svg`, 24)}${n}</button>`).join('')}</div>${home}</nav>`;
}
const searchBox = (value, label) => `<div class="search"><label class="field">${img('ic-search.svg', 24)}<input id="q" type="text" placeholder="${label}" aria-label="${label}" value="${esc(value)}" autocomplete="off" autocorrect="off" spellcheck="false"></label><button class="x" data-do="clear" aria-label="Clear search" ${value ? '' : 'hidden'}>${img('ic-close.svg', 24)}</button></div>`;

/* ---------- screens ---------- */
const SCREENS = {
  learn() {
    const c = cur(), l = lang(c.to), cls = flagChanged ? 'flagin' : ''; flagChanged = false;
    return `<div style="background:#fff">${status()}<div class="lhead"><button class="icon" data-do="courses" aria-label="${l.name}. Change course">${flag(c.to, 32, cls)}</button><div class="pts"><span>${img('ic-banana.svg', 24)}100000</span><span>${img('ic-flame.svg', 18, 20.45)}96</span></div></div></div>
    <button class="lvl" data-do="go" data-id="level"><span class="grow"><b>${bandAt(c.level).name}</b><span>${img('ic-crown-16.svg', 14, 10.8)}${c.crowns}/225</span></span>${CHEV}</button>
    <div class="body" style="background:#fff"><img src="img/learn-path.png" style="width:100%;height:auto" alt="Lesson path: Getting started"></div>${tabs('learn')}`;
  },
  profile() {
    const c = cur(), l = lang(c.to), n = courses.length - 1;
    const row = (id, ic, w, value, label) => `<button class="stat" data-do="go" data-id="${id}"><span class="ic">${img(ic, w, 22)}</span><span class="grow"><span class="lbl" style="display:block">${value}</span><span class="sm" style="display:block">${label}</span></span>${CHEV}</button>`;
    const w = (ic, wd, h, v, t) => `<div class="card w"><span class="ic">${img(ic, wd, h)}</span><div><div class="lbl">${v}</div><div class="sm">${t}</div></div></div>`;
    const medal = '<div class="medal" style="opacity:.4"><img src="img/badge.svg" style="left:5px;top:2px" alt=""><img src="img/badge-scepter.svg" style="left:19px;top:13px" alt=""><img src="img/badge-star4.svg" style="left:9px;top:6px" alt=""><img src="img/badge-star3.svg" style="left:46px;top:45px" alt=""></div>';
    const locked = `<div class="ach">${medal}<div class="grow"><div class="lbl">Achievement Name</div><div class="sm">Description</div><div style="display:flex;align-items:center;gap:4px;margin-top:4px"><div class="bar grow"><i style="width:33%"></i></div><span class="t3" style="font:400 13px Poppins,sans-serif">1/3</span></div></div></div>`;
    return `${status()}<div class="appbar"><h1 class="root">Profile</h1><button class="icon" data-do="na" data-id="Sharing" aria-label="Share profile">${img('ic-share.svg', 24)}</button><button class="icon" data-do="go" data-id="settings" aria-label="Settings" style="margin-left:-8px">${img('ic-settings.svg', 24)}</button></div>
    <div class="body">
      <div class="card user"><img src="img/avatar.png" width="100" height="100" alt=""><h2>John Doe</h2><div class="sm">j.doe@email.com</div><button class="icon edit" data-do="na" data-id="Edit profile" aria-label="Edit profile">${img('ic-edit.svg', 24)}</button></div>
      <section class="sect"><h2>My course</h2><div class="card" style="overflow:hidden;padding-bottom:12px">
        <button class="crow" data-do="courses">${flag(c.to)}<span class="grow"><span class="lbl" style="display:block">${l.name}</span><span class="sm">${n ? `Courses <span class="badge line">+${n}</span>` : `From ${lang(c.from).name}`}</span></span>${isFree(c) ? '<span class="badge free" style="margin-right:-8px">FREE</span>' : ''}${CHEV}</button><div class="rule"></div>
        ${row('level', 'ic-lesson.svg', 18, bandAt(c.level).id, 'Course level')}
        ${c.topics.length ? row('topics', 'ic-tile.svg', 20, c.topics.length, c.topics.length === 1 ? 'Topic selected' : 'Topics selected') : row('topics', 'ic-tile.svg', 20, 'Choose topics', 'Learn what interests you')}
        ${row('vocabulary', 'ic-words.svg', 18, sum(c.words), 'Vocabulary')}
      </div></section>
      <section class="sect"><h2>Statistics</h2><div class="grid">${w('ic-banana.svg', 24, 24, '100000', 'Total BP')}${w('ic-crown.svg', 22, 17, c.progress + '%', 'Progress')}${w('ic-flame.svg', 18, 20.45, '96', 'Streak')}${w('ic-star.svg', 24, 24, '1', 'Ranking')}</div></section>
      <section class="sect" style="padding-top:24px;padding-bottom:32px"><h2>Achievements</h2><div class="card"><div class="ach"><div class="medal"><img src="img/badge-leaves.svg" style="left:0;top:0" alt=""><img src="img/badge.svg" style="left:5px;top:2px" alt=""><img src="img/badge-banana.svg" style="left:18px;top:18px" alt=""></div><div><div class="lbl">Banana Champ</div><div class="sm">You earned 1500 banana points.</div></div></div>${locked}${locked}<button class="ach" style="width:100%;align-items:center;min-height:64px" data-do="na" data-id="Achievements"><span class="grow">See all achievements</span>${CHEV}</button></div></section>
    </div>${tabs('profile')}`;
  },
  settings() {
    return `<div style="background:#fff">${status()}${back('Settings')}</div><div class="body" style="background:#fff"><div class="setimg"><img src="img/settings.png" alt="Settings: account, romanization, notifications, course preferences, sound, haptic feedback, log out"><button class="opt" data-do="courses" aria-label="Change language: ${lang(cur().to).name}">${flag(cur().to)}<span class="grow">${lang(cur().to).name}</span>${CHEV}</button></div></div>`;
  },
  picker() {
    const s = lang(picker.from);
    return `<div class="screen pick" style="position:relative;flex:1;min-height:0">${status()}${back('Choose your course')}
      <div style="padding:0 16px"><h2>I speak</h2><button class="opt" data-do="source">${flag(s.id)}<span class="grow">${s.name}</span>${CHEV}</button></div>
      <div class="panel"><h2>I want to learn</h2>${searchBox(query, 'Search languages')}<div class="scroll" id="results">${pickerList()}</div></div></div>
      <div class="foot"><button class="btn main" data-do="add" ${picker.to ? '' : 'disabled'}>Continue</button>${home}</div>`;
  },
  level() {
    const c = cur(), b = bandAt(c.level), nx = nextBand(b), end = nx ? nx.from : MAX_LEVEL + 1, left = end - c.level;
    const steps = Array.from({length:end - b.from}, (_, i) => `<i class="${b.from + i < c.level ? 'd' : b.from + i === c.level ? 'n' : ''}"></i>`).join('');
    return `${status()}${back('Course level')}<div class="body">
      <div class="hero"><div class="top"><span style="font-size:24px">${oct(b.id).replace('class="oct ', 'style="width:80px;height:83px" class="oct ')}</span><div><div class="sm" style="display:flex;align-items:center;gap:6px">${flag(c.to, 18)}${lang(c.to).name}</div><h1 style="font-size:20px;line-height:1.35">Level ${c.level}</h1><div class="sm">${b.name}</div></div></div>
        <div class="steps" role="img" aria-label="Level ${c.level - b.from + 1} of ${end - b.from} in ${b.id}">${steps}</div>
        <div class="sm">${nx ? `<b>${plural(left, 'level')}</b> to go until ${nx.id}` : `<b>${left > 1 ? plural(left - 1, 'level') + ' to go</b> until the end of the course' : 'This is the last level</b> of the course'}`}</div></div>
      <div class="sect" style="padding-bottom:4px"><h2>Your path</h2></div><div class="path">${BANDS.map(x => {
        const n = nextBand(x), last = n ? n.from - 1 : MAX_LEVEL, done = c.level > last, now = x === b;
        return `<div class="band ${done ? 'done' : now ? '' : 'off'}">${oct(x.id, !done && !now)}<div class="card"><div class="hd"><span class="lbl">${x.name}</span>${done ? '<span class="badge free">DONE</span>' : now ? '<span class="badge" style="background:var(--sky);color:#006eb2">YOU ARE HERE</span>' : ''}</div><div class="sm">Levels ${x.from}–${last}</div><p class="sm">${x.can}</p><button class="cert ${done ? 'got' : ''}" data-do="cert" data-id="${x.id}">${RIBBON}<span>${done ? `View ${x.id} certificate` : `${x.id} certificate`}</span>${CHEV}</button></div></div>`;
      }).join('')}</div></div><div class="foot"><button class="btn main" data-do="tab" data-id="learn">Keep learning</button>${home}</div>`;
  },
  topics() {
    const c = cur(), list = ordered(c.topics);
    if (!list.length) return `${status()}${back('Topics')}<div class="body"><div class="empty">${img('ic-tile.svg', 56, 62)}<h2>No topics yet</h2><p class="sm">You are on the general ${lang(c.to).name} course. Choose topics to get lessons about what interests you.</p></div></div><div class="foot"><button class="btn main" data-do="edit">Choose topics</button>${home}</div>`;
    return `${status()}${back('Topics')}<div class="body"><p class="lead sm">Your ${lang(c.to).name} course is built from these topics. Each one prepares you for the next.</p>
      <div class="list" style="padding:0 16px 24px">${list.map((t, i) => { const d = TOPIC_DONE[t.id] || 0;
        return `<div class="card tp f-${t.theme}"><span class="dot"></span><div class="grow"><div class="lbl">${i + 1}. ${t.name}</div><div class="sm">${STEP_NAME[t.step]}</div><div class="pr"><div class="bar"><i style="width:${d * 10}%"></i></div>${d}/10 words</div></div></div>`; }).join('')}</div></div>
      <div class="foot"><button class="btn main" data-do="edit">Edit topics</button>${home}</div>`;
  },
  edit() {
    const n = draft.length; let h = '';
    THEMES.forEach(t => {
      const k = t.subs.filter(([id]) => draft.includes(id)).length, op = open.includes(t.id);
      h += `<button class="pill f-${t.id} ${k ? 'has' : ''}" data-do="theme" data-id="${t.id}" aria-expanded="${op}">${t.name}${k ? `<span class="cnt" aria-label="${k} selected">${k}</span>` : ''}</button>`;
      if (op) t.subs.forEach(([id, name], i) => h += `<button class="pill s f-${t.id} ${justOpened === t.id ? 'neu' : ''}" style="animation-delay:${i * 40}ms" data-do="topic" data-id="${id}" aria-pressed="${draft.includes(id)}">${name}</button>`);
    });
    justOpened = null;
    return `${status()}${back('Edit topics')}<div class="body" style="padding:8px 16px 24px"><h2 style="font:700 20px/1.25 Poppins,sans-serif">What do you want to talk about in ${lang(cur().to).name}?</h2><p class="sm" style="margin:8px 0 16px">Tap a topic to see what is inside. Pick as many as you like.</p><div class="pills">${h}</div></div>
      <div class="foot"><button class="btn main" data-do="savetopics" ${same(draft, cur().topics) ? 'disabled' : ''}>${n ? `Save ${plural(n, 'topic')}` : 'Save without topics'}</button>${home}</div>`;
  },
  vocabulary() {
    const c = cur(), [m, l, n] = c.words, all = sum(c.words), name = lang(c.to).name;
    if (!all) return `${status()}${back('Vocabulary')}<div class="body"><div class="empty">${img('ic-words.svg', 50, 61)}<h2>No words yet</h2><p class="sm">Words you meet in your ${name} lessons are collected here.</p></div></div><div class="foot"><button class="btn main" data-do="tab" data-id="learn">Start learning</button>${home}</div>`;
    const F = [['all', 'All', all], [2, 'Mastered', m], [1, 'Learning', l], [0, 'New', n]];
    return `${status()}${back('Vocabulary')}<div class="body"><div class="card total"><div class="big">${all}</div><div class="sm">${name} words so far</div>
        <div class="split" aria-hidden="true">${[m, l, n].map((v, i) => `<i style="flex:${v};background:${SC[2 - i]}"></i>`).join('')}</div>
        <div class="leg">${[['Mastered', m, 2], ['Learning', l, 1], ['New', n, 0]].map(([t, v, s]) => `<div><div class="lbl">${v}</div><div class="sm" style="--c:${SC[s]}">${t}</div></div>`).join('')}</div></div>
      <div class="chips">${F.map(([id, t]) => `<button class="chip" data-do="filter" data-id="${id}" aria-pressed="${String(filter) === String(id)}">${t}</button>`).join('')}</div>
      <div style="padding:0 16px">${searchBox(query, 'Search words')}<div class="card" id="results">${wordList()}</div><div style="height:24px"></div></div></div>
      <div class="foot"><button class="btn main" data-do="na" data-id="Word review">Review words</button>${home}</div>`;
  },
};
const SC = ['#c2ced6', '#009dff', '#26d968'], SN = ['New', 'Learning', 'Mastered'];
const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));

function matches(l) { const q = query.trim().toLowerCase(); return !q || [l.name, l.own, l.alias || ''].join('|').toLowerCase().split(/[|]/).some(s => s.startsWith(q) || s.includes(' ' + q)); }
function pickerList() {
  const r = LANGS.filter(l => l.id !== picker.from && matches(l));
  return r.length ? `<div class="list">${r.map(l => `<button class="opt ${picker.to === l.id ? 'sel' : ''}" data-do="target" data-id="${l.id}" aria-pressed="${picker.to === l.id}">${flag(l.id)}<span class="grow">${l.name}</span>${isFree({to:l.id, from:picker.from}) ? '<span class="badge free">FREE</span>' : ''}</button>`).join('')}</div>` : '<p class="none">No language found</p>';
}
function sourceList() {
  const r = LANGS.filter(matches);
  return r.length ? `<div class="list">${r.map(l => `<button class="opt ${sheet.pick === l.id ? 'sel' : ''}" data-do="setsource" data-id="${l.id}" aria-pressed="${sheet.pick === l.id}">${flag(l.id)}<span class="grow"><span class="lbl" style="display:block">${l.own}</span><span class="sm">${l.name}</span></span></button>`).join('')}</div>` : '<p class="none">No language found</p>';
}
function wordList() {
  const q = query.trim().toLowerCase();
  const r = (WORDS[cur().to] || []).filter(w => (filter === 'all' || w[4] === filter) && (!q || w.slice(0, 3).some(s => s.toLowerCase().includes(q))));
  return r.length ? r.map(w => `<div class="word"><div class="grow"><div class="lbl">${w[0]}</div>${w[1] ? `<div class="rom">${w[1]}</div>` : ''}<div class="sm">${w[2]}</div></div><span class="st" style="--c:${SC[w[4]]}">${SN[w[4]]}</span></div>`).join('') : '<p class="none">No words found</p>';
}

/* ---------- sheets ---------- */
const SHEETS = {
  courses: () => `<div class="grab"><div class="title"><h1 id="sheetTitle">Change course</h1></div></div><div class="in"><p>Change from course in progress or add a new course.</p><div class="list">${courses.map((c, i) => `<button class="opt ${i ? '' : 'sel'}" data-do="switch" data-id="${pairId(c)}" ${i ? '' : 'aria-current="true"'}>${flag(c.to)}<span class="grow"><span class="row"><span class="lbl">${lang(c.to).name}</span><span class="badge line">Level ${c.level}</span></span><span class="sm">From ${lang(c.from).name}</span></span>${isFree(c) ? '<span class="badge free">FREE</span>' : ''}</button>`).join('')}</div></div><div class="acts"><button class="btn main" data-do="picker">Add another course</button><button class="btn" data-do="close">Cancel</button>${home}</div>`,
  source: () => `<div class="grab"><div class="title withx"><button class="icon" data-do="close" aria-label="Close">${img('ic-close.svg', 24)}</button><h1 id="sheetTitle">I speak</h1></div></div><div style="padding:0 16px">${searchBox(query, 'Search languages')}</div><div class="in" id="results" style="flex:1">${sourceList()}</div><div class="acts" style="padding-top:8px"><button class="btn main" data-do="savesource">Save</button>${home}</div>`,
  cert() {
    const b = BANDS.find(x => x.id === sheet.id), n = nextBand(b), need = n ? n.from : MAX_LEVEL + 1, got = cur().level >= need, L = lang(cur().to).name;
    return `<div class="grab"><div class="title"><h1 id="sheetTitle">${b.id} certificate</h1></div></div><div class="in"><div class="paper ${got ? '' : 'off'}">${oct(b.id, !got)}<h3>${L} ${b.id}</h3>${got ? '<div>John Doe</div><div class="sm">Completed with Ling</div>' : '<div class="sm">Not earned yet</div>'}</div><p style="margin:0;text-align:center">${got ? `You finished ${b.name} in ${L}. Nice work!` : `Finish Level ${need - 1} to earn this certificate. You are on Level ${cur().level}.`}</p></div><div class="acts">${got ? '<button class="btn main" data-do="na" data-id="Sharing">Share certificate</button>' : '<button class="btn main" data-do="tab" data-id="learn">Keep learning</button>'}<button class="btn" data-do="close">Close</button>${home}</div>`;
  },
};

/* ---------- render ---------- */
function render(anim) {
  const s = screen(), old = $('#view .body'), key = $('#view').dataset.s;
  if (old && key) scrolls[key] = old.scrollTop;
  $('#view').dataset.s = s;
  $('#view').innerHTML = `<div class="screen ${anim || ''}">${SCREENS[s]()}</div>`;
  const b = $('#view .body'); if (b) b.scrollTop = scrolls[s] || 0;
  const c = cur();
  $('#ctlName').textContent = lang(c.to).name; $('#ctlVal').textContent = 'Level ' + c.level; $('#ctlLevel').value = c.level;
  document.querySelectorAll('#ctlCourses button').forEach(x => x.setAttribute('aria-pressed', (x.dataset.n === 'one') === (courses.length === 1)));
}
let opener;
function openSheet(o) {
  if (!sheet) opener = document.activeElement;
  sheet = o; $('#over').innerHTML = `<div id="scrim" data-do="close"></div><div class="sheet ${o.type === 'source' ? 'tall' : ''}" role="dialog" aria-modal="true" aria-labelledby="sheetTitle" tabindex="-1">${SHEETS[o.type]()}</div>`;
  $('#view').inert = true; $('.sheet').focus({preventScroll:true}); drag();
  const sel = $('.sheet.tall .sel'); if (sel) sel.scrollIntoView({block:'center'});
}
function closeSheet() { if (sheet && sheet.type === 'source') query = ''; sheet = null; $('#over').innerHTML = ''; $('#view').inert = false; if (opener && opener.isConnected) opener.focus({preventScroll:true}); opener = null; }
function drag() {
  const g = $('.grab'), sh = $('.sheet'); let y0 = null;
  g.onpointerdown = e => { if (e.target.closest('button')) return; y0 = e.clientY; g.setPointerCapture(e.pointerId); sh.style.animation = 'none'; };
  g.onpointermove = e => { if (y0 !== null) sh.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; };
  g.onpointerup = g.onpointercancel = e => { if (y0 === null) return; const d = e.clientY - y0; y0 = null; if (d > 90) closeSheet(); else sh.style.transform = ''; };
}
let tt; function toast(h) { const t = $('#toast'); t.innerHTML = h; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }
function go(s) { scrolls[s] = 0; query = ''; filter = 'all'; stack.push(s); render('push'); }
function toTab(s) { stack = [s]; render(); }
function makeCurrent(id) { const i = courses.findIndex(c => pairId(c) === id); courses.unshift(...courses.splice(i, 1)); flagChanged = true; scrolls.learn = 0; }

/* ---------- actions ---------- */
const DO = {
  back() { stack.pop(); if (!stack.length) stack = ['profile']; query = ''; render('pop'); },
  tab(id) { if (sheet) closeSheet(); if (id === 'script' || id === 'review') return DO.na(id === 'script' ? 'Script' : 'Review'); toTab(id); },
  go, na(x) { toast(`${x} isn't part of this prototype`); },
  courses() { openSheet({type:'courses'}); },
  close: closeSheet,
  switch(id) { const change = id !== pairId(cur()); closeSheet(); if (!change) return; makeCurrent(id); render(); toast(`${flag(cur().to, 24)}You are now learning ${lang(cur().to).name}`); },
  picker() { picker = {from:cur().from, to:null}; closeSheet(); go('picker'); },
  source() { query = ''; $('#view #q').value = ''; $('#view #results').innerHTML = pickerList(); openSheet({type:'source', pick:picker.from}); },
  setsource(id) { sheet.pick = id; $('.sheet #results').innerHTML = sourceList(); },
  savesource() { picker.from = sheet.pick; if (picker.to === picker.from) picker.to = null; query = ''; closeSheet(); render(); },
  target(id) { const top = $('#results').scrollTop; picker.to = id; $('#results').innerHTML = pickerList(); $('#results').scrollTop = top; $('[data-do=add]').disabled = false; },
  add() {
    const id = pairId(picker), had = courses.some(c => pairId(c) === id);
    if (!had) courses.push({...picker, level:1, crowns:0, progress:0, words:[0, 0, 0], topics:[]});
    makeCurrent(id); toTab('learn');
    toast(`${flag(cur().to, 24)}${had ? `Welcome back to ${lang(cur().to).name}` : `${lang(cur().to).name} added to your courses`}`);
  },
  cert(id) { openSheet({type:'cert', id}); },
  edit() { draft = [...cur().topics]; open = THEMES.filter(t => t.subs.some(([id]) => draft.includes(id))).map(t => t.id); go('edit'); },
  theme(id) { if (open.includes(id)) open = open.filter(x => x !== id); else { open.push(id); justOpened = id; } render(); refocus('theme', id); },
  topic(id) { draft = draft.includes(id) ? draft.filter(x => x !== id) : [...draft, id]; render(); refocus('topic', id); },
  savetopics() { cur().topics = [...draft]; stack.pop(); render('pop'); toast(draft.length ? 'Your topics are saved' : 'You are on the general course'); },
  filter(id) { filter = id === 'all' ? id : +id; $('#results').innerHTML = wordList(); document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.id === id)); },
  clear(_, el) { query = ''; const r = el.closest('.search'), i = r.querySelector('input'); i.value = ''; el.hidden = true; list(); i.focus(); },
};
const refocus = (d, id) => { const e = $(`[data-do=${d}][data-id=${id}]`); if (e) e.focus({preventScroll:true}); };
function list() { if (sheet) $('.sheet #results').innerHTML = sourceList(); else $('#results').innerHTML = screen() === 'picker' ? pickerList() : wordList(); }

$('#phone').addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) DO[b.dataset.do](b.dataset.id, b); });
$('#phone').addEventListener('input', e => { if (e.target.id !== 'q') return; query = e.target.value; e.target.closest('.search').querySelector('.x').hidden = !query; list(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) closeSheet(); });

/* ---------- side panel ---------- */
function reset(one) { courses = COURSES(); if (one) courses = courses.slice(0, 1); stack = ['profile']; query = ''; filter = 'all'; flagChanged = false; Object.keys(scrolls).forEach(k => delete scrolls[k]); if (sheet) closeSheet(); $('#view').dataset.s = ''; render(); }
$('#ctlCourses').onclick = e => { const b = e.target.closest('button'); if (b) reset(b.dataset.n === 'one'); };
$('#ctlLevel').oninput = e => { cur().level = +e.target.value; if (sheet) closeSheet(); render(); };
$('#ctlReset').onclick = () => reset(false);

reset(false);
const p = new URLSearchParams(location.search), v = p.get('view');
if (v === 'picker') DO.picker(); else if (v === 'edit') DO.edit(); else if (v === 'learn') toTab(v); else if (v !== 'profile' && Object.hasOwn(SCREENS, v || '')) go(v);
$('#view .screen').classList.remove('push');            // a deep link opens in place, without the slide
if (p.get('sheet') === 'courses') DO.courses();
