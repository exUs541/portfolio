/* exUs541 – Startseite: Produkte nach Bereichen, Suche, Detail-Panel, Zeitplan */
(function () {
  'use strict';

  var X = window.EXUS;
  var icon = X.icon;
  var pick = X.pick;

  /* ---------- Dynamische Texte (DE/EN) ---------- */
  var S = {
    'status.live': { de: 'Verfügbar', en: 'Available' },
    'status.beta': { de: 'Beta – nutzbar', en: 'Beta – usable' },
    'status.dev': { de: 'In Entwicklung', en: 'In development' },
    'type.vr': { de: 'VR-App', en: 'VR app' },
    'type.android': { de: 'Android-App', en: 'Android app' },
    'type.game': { de: 'PC-Spiel', en: 'PC game' },
    'type.mod': { de: 'PC-Spiel-Mod', en: 'PC game mod' },
    'type.desktop': { de: 'PC-Anwendung', en: 'PC application' },
    'type.extension': { de: 'Browser-Extension', en: 'Browser extension' },
    'f.vr': { de: 'VR-Apps', en: 'VR apps' },
    'f.android': { de: 'Android-Apps', en: 'Android apps' },
    'f.game': { de: 'PC-Spiele', en: 'PC games' },
    'f.mod': { de: 'Spiele-Mods', en: 'Game mods' },
    'f.desktop': { de: 'PC-Anwendungen', en: 'PC applications' },
    'f.extension': { de: 'Browser-Extensions', en: 'Browser extensions' },
    /* Namen der Bereiche (Übersicht und Zeitstrahl) */
    'area.extension': { de: 'Browser-Extensions', en: 'Browser extensions' },
    'area.windows': { de: 'Windows & Spiele', en: 'Windows & games' },
    'area.vr': { de: 'VR', en: 'VR' },
    'area.android': { de: 'Android', en: 'Android' },
    'stat.live': { de: 'Verfügbar', en: 'Available' },
    'stat.beta': { de: 'Beta', en: 'Beta' },
    'stat.dev': { de: 'In Entwicklung', en: 'In development' },
    'stat.next': { de: 'Nächster Release', en: 'Next release' },
    'list.more': { de: 'Mehr anzeigen', en: 'Show more' },
    'list.less': { de: 'Weniger anzeigen', en: 'Show less' },
    'list.only': { de: 'nur „{x}“', en: '“{x}” only' },
    'count.one': { de: '{n} Lösung', en: '{n} solution' },
    'count.many': { de: '{n} Lösungen', en: '{n} solutions' },
    'eta.expected': { de: 'Voraussichtlich', en: 'Expected' },
    'eta.open': { de: 'Termin offen', en: 'Date open' },
    'eta.openLong': { de: 'Noch kein fester Termin', en: 'No fixed date yet' },
    'soon': { de: 'geplant', en: 'planned' },
    'stage.1': { de: 'Idee', en: 'Idea' },
    'stage.2': { de: 'Entwicklung', en: 'Development' },
    'stage.3': { de: 'Test & Store', en: 'Testing & store' },
    'stage.4': { de: 'Verfügbar', en: 'Available' },
    'stage.label': { de: 'Fortschritt', en: 'Progress' },
    'd.status': { de: 'Aktueller Stand', en: 'Current status' },
    'd.eta': { de: 'Geplante Lieferung', en: 'Planned delivery' },
    'd.features': { de: 'Das kann es', en: 'What it does' },
    'd.where': { de: 'Wo erhältlich', en: 'Where to get it' },
    'd.platform': { de: 'Plattform', en: 'Platform' },
    'd.more': { de: 'Mehr Details', en: 'More details' },
    'd.github': { de: 'Quellcode auf GitHub', en: 'Source on GitHub' },
    'd.basedOn': { de: 'Basiert auf {name}', en: 'Based on {name}' },
    'd.feedback': { de: 'Feedback geben', en: 'Give feedback' },
    'd.disclaimer': { de: 'Termine sind Zielwerte, keine Zusagen – wir entwickeln neben dem Beruf.', en: 'Dates are targets, not promises – we build this alongside our jobs.' },
    'd.liveNote': { de: 'Veröffentlicht und sofort nutzbar.', en: 'Released and ready to use.' },
    'd.nudge': { de: 'Gefällt dir das Projekt? Mit deiner Unterstützung können wir schneller liefern.', en: 'Like this project? With your support we can deliver faster.' },
    'd.close': { de: 'Schließen', en: 'Close' },
    'tl.now': { de: 'Heute', en: 'Today' },
    'tl.label': { de: 'Zeitstrahl', en: 'Timeline' },
    'tl.later': { de: 'Später', en: 'Later' },
    'tl.release': { de: 'Release', en: 'Release' },
    'tl.beta': { de: 'Erste Beta', en: 'First beta' },
    'tl.update': { de: 'Update', en: 'Update' },
    'tl.updates': { de: '{n} Updates', en: '{n} updates' },
    'tl.releasePlusOne': { de: 'Release + 1 Update', en: 'Release + 1 update' },
    'tl.releasePlus': { de: 'Release + {n} Updates', en: 'Release + {n} updates' },
    'tl.planned': { de: 'Geplant', en: 'Planned' },
    'tl.version': { de: 'Version {v}', en: 'Version {v}' },
    'tl.versions': { de: 'Version {a} bis {v}', en: 'Version {a} to {v}' },
    'tl.news': { de: 'Das ist neu', en: 'What is new' },
    'tl.inRelease': { de: 'Das steckt im Release', en: 'What is in this release' },
    'tl.plan': { de: 'Das ist geplant', en: 'What is planned' },
    'tl.noNotes': { de: 'Für diese Version gibt es noch keine ausführlichen Notizen.', en: 'There are no detailed notes for this version yet.' },
    'tl.showAll': { de: 'Alle {n} anzeigen', en: 'Show all {n}' },
    'tl.less': { de: 'Weniger anzeigen', en: 'Show less' },
    'tl.about': { de: 'Alles über {name}', en: 'All about {name}' },
    'tl.more': { de: 'Ebenfalls in diesem Zeitraum', en: 'Also in this period' },
    'tl.earlier': { de: 'Ältere Monate zeigen', en: 'Show earlier months' },
    'tl.newer': { de: 'Neuere Monate zeigen', en: 'Show later months' },
    'tl.rowsMore': { de: '{n} weitere zeigen', en: 'Show {n} more' },
    'tl.rowsLess': { de: 'Weniger Zeilen zeigen', en: 'Show fewer rows' },
    'note.new': { de: 'Neu', en: 'New' },
    'note.improved': { de: 'Verbessert', en: 'Improved' },
    'note.fixed': { de: 'Behoben', en: 'Fixed' },
    'hist.first': { de: 'Erste Version {v}', en: 'First version {v}' },
    'hist.beta': { de: 'Erste Beta', en: 'First beta' },
    'hist.update': { de: 'Update {v}', en: 'Update {v}' },
    'hist.all': { de: 'Alle {n} Einträge zeigen', en: 'Show all {n} entries' },
    'd.history': { de: 'Verlauf', en: 'History' },
    'empty.t': { de: 'Dazu haben wir (noch) nichts gefunden.', en: 'We have not found anything for that (yet).' },
    'empty.d': { de: 'Probiere einen anderen Filter oder Suchbegriff.', en: 'Try another filter or search term.' },
    'load.err': { de: 'Die Projektliste konnte nicht geladen werden. Bitte später erneut versuchen.', en: 'The project list could not be loaded. Please try again later.' }
  };
  function s(key, vars) {
    var str = pick(S[key]) || key;
    if (vars) Object.keys(vars).forEach(function (k) { str = str.replace('{' + k + '}', vars[k]); });
    return str;
  }
  var MONTHS = {
    de: ['Januar – März', 'April – Juni', 'Juli – September', 'Oktober – Dezember'],
    en: ['January – March', 'April – June', 'July – September', 'October – December']
  };

  /* ---------- Zustand ---------- */
  var data = null;
  var projects = [];
  var events = []; /* Verlauf aus history.json, nach Datum sortiert */
  var notes = {}; /* Neuerungen je Projekt aus releases.json */
  /* Reihenfolge der Arten. Neue Art: hier + Bereich unten + Farbe in style.css + Texte oben ergänzen. */
  var TYPES = ['extension', 'desktop', 'mod', 'game', 'vr', 'android'];
  var TYPE_ICON = { vr: 'vr', android: 'phone', game: 'gamepad', mod: 'gamepad', desktop: 'monitor', extension: 'puzzle' };
  /* Ein Bereich ist ein Block in der Übersicht und eine Gruppe im Zeitstrahl. Arten ohne Eintrag bekommen einen eigenen Block am Ende. */
  var AREAS = [
    { id: 'extension', types: ['extension'] },
    { id: 'windows', types: ['desktop', 'mod', 'game'] },
    { id: 'vr', types: ['vr'] },
    { id: 'android', types: ['android'] }
  ];
  var LIST_FIRST = 10; /* so viele Zeilen zeigt ein Bereich zuerst, damit die Seite auch mit sehr vielen Projekten kurz bleibt */
  var LIST_STEP = 20;
  var STATUS_RANK = { live: 0, beta: 1, dev: 2 };
  var IS_EDGE = /\bEdg(e|A|iOS)?\//.test(navigator.userAgent || '');
  var state = { status: 'all', q: '', more: {}, tlSel: null, tlAll: false, tlPage: 0, tlExtra: 0 };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var drawer = null;

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function typeIcon(type) { return TYPE_ICON[type] || 'grid'; }
  function typeLabel(type) { return S['type.' + type] ? s('type.' + type) : type; }
  function typePlural(type) { return S['f.' + type] ? s('f.' + type) : type; }

  /* ---------- Tags (im Detail-Panel; ein Klick sucht danach) ---------- */
  function tagList(p) {
    var tags = (p.tags && pick(p.tags)) || [];
    if (!tags.length) return '';
    return '<ul class="tags d-tags">' + tags.map(function (tag) {
      return '<li><button type="button" class="tag-btn" data-tag="' + esc(tag) + '">' + esc(tag) + '</button></li>';
    }).join('') + '</ul>';
  }
  function byId(id) { for (var i = 0; i < projects.length; i++) if (projects[i].id === id) return projects[i]; return null; }
  function parseEta(eta) {
    var m = /^(\d{4})-Q([1-4])$/.exec(eta || '');
    if (m) return { kind: 'q', year: +m[1], q: +m[2], key: +m[1] * 10 + +m[2] };
    if (eta === 'open') return { kind: 'open' };
    return null;
  }
  function etaLabel(e) { return e.kind === 'q' ? 'Q' + e.q + ' ' + e.year : s('eta.open'); }
  function etaRange(e) { return e.kind === 'q' ? MONTHS[X.lang][e.q - 1] + ' ' + e.year : s('eta.openLong'); }
  function supportUrl() {
    var list = (data.site && data.site.support) || [];
    return list.length ? list[0].url : 'https://www.patreon.com/c/exus541';
  }

  /* ---------- Bausteine ---------- */
  function projectIcon(p, big) {
    var cls = 'pi' + (big ? ' pi-lg' : '');
    if (p.icon) return '<img class="' + cls + '" src="' + esc(p.icon) + '" alt="" width="' + (big ? 64 : 48) + '" height="' + (big ? 64 : 48) + '" loading="lazy" decoding="async">';
    return '<span class="' + cls + ' pi-glyph t-' + p.type + '">' + icon(typeIcon(p.type)) + '</span>';
  }
  function badge(p) {
    return '<span class="badge badge-' + p.status + '"><i class="dot"></i>' + esc(s('status.' + p.status)) + '</span>';
  }
  var KIND_ICON = { chrome: 'chrome', edge: 'edge', web: 'globe', github: 'github', play: 'play', meta: 'vr', soon: 'clock' };
  /* Kurze Namen für die Buttons in den Zeilen – dass es der jeweilige Store ist, versteht man auch so */
  var KIND_SHORT = { chrome: 'Chrome', edge: 'Edge', github: 'Download', meta: 'Meta Store' };
  function shortLabel(a) { return KIND_SHORT[a.kind] || pick(a.label); }
  function stepper(p) {
    var html = '<ol class="stepper" aria-label="' + esc(s('stage.label')) + '">';
    for (var i = 1; i <= 4; i++) {
      var cls = i < p.stage ? 'done' : (i === p.stage ? 'current' : 'todo');
      if (p.stage === 4) cls = 'done';
      html += '<li class="' + cls + '"' + (i === p.stage ? ' aria-current="step"' : '') + '><span class="node">' + (cls === 'done' ? icon('check') : '') + '</span><span class="lbl">' + esc(s('stage.' + i)) + '</span></li>';
    }
    return html + '</ol>';
  }
  function previewOf(p) { return (X.lang === 'de' && p.previewDe) ? p.previewDe : p.preview; }
  /* Fundorte in der Reihenfolge der Daten; im Edge-Browser steht der Edge-Link vorn. */
  function availOrdered(p) {
    var list = (p.availability || []).slice();
    if (IS_EDGE) {
      var edge = list.filter(function (a) { return a.kind === 'edge' && a.url; });
      list = edge.concat(list.filter(function (a) { return edge.indexOf(a) === -1; }));
    }
    return list;
  }
  /* ---------- Bereiche ---------- */
  function presentTypes() {
    var extra = [];
    projects.forEach(function (p) { if (TYPES.indexOf(p.type) === -1 && extra.indexOf(p.type) === -1) extra.push(p.type); });
    return TYPES.concat(extra).filter(function (t) { return projects.some(function (p) { return p.type === t; }); });
  }
  function areaOf(type) {
    for (var i = 0; i < AREAS.length; i++) if (AREAS[i].types.indexOf(type) > -1) return AREAS[i];
    return { id: type, types: [type] };
  }
  /* Nur Bereiche, in denen es Projekte gibt, in fester Reihenfolge */
  function areaList() {
    var list = AREAS.slice();
    presentTypes().forEach(function (t) { if (!list.some(function (a) { return a.types.indexOf(t) > -1; })) list.push({ id: t, types: [t] }); });
    return list.filter(function (a) { return projects.some(function (p) { return a.types.indexOf(p.type) > -1; }); });
  }
  function areaTitle(a) { return S['area.' + a.id] ? s('area.' + a.id) : typePlural(a.id); }

  /* ---------- Übersicht: je Bereich eine Liste, eine Zeile je Produkt ---------- */
  function rowHtml(p, mixed) {
    var eta = p.status === 'live' ? null : parseEta(p.eta);
    var links = availOrdered(p).filter(function (a) { return a.url; });
    var actions = links.map(function (a) {
      var full = esc(pick(a.label));
      return '<a class="btn btn-sm btn-ghost" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer" title="' + full + '" aria-label="' + esc(p.name) + ': ' + full + '">' +
        icon(KIND_ICON[a.kind] || 'globe') + '<span>' + esc(shortLabel(a)) + '</span></a>';
    }).join('');
    var when = eta ? '<span class="row-eta">' + esc(eta.kind === 'q' ? s('eta.expected') + ' ' + etaLabel(eta) : s('eta.open')) + '</span>' : '';
    return '<li class="row t-' + esc(p.type) + '">' + projectIcon(p) +
      '<div class="row-text"><div class="row-title"><h4><button type="button" class="row-open" data-open="' + esc(p.id) + '">' + esc(p.name) + '</button></h4>' +
      (mixed ? '<span class="row-type">' + esc(typeLabel(p.type)) + '</span>' : '') +
      (p.status === 'live' ? '' : badge(p) + when) + '</div>' +
      '<p>' + esc(pick(p.tagline)) + '</p></div>' +
      (actions ? '<div class="row-actions">' + actions + '</div>' : '') +
      icon('arrow-right', 'row-go') + '</li>';
  }
  /* Verfügbares zuerst, dann Beta und in Entwicklung; darin die Reihenfolge aus projects.json */
  function byStatus(a, b) { return (STATUS_RANK[a.status] - STATUS_RANK[b.status]) || ((a.order || 0) - (b.order || 0)); }
  function areaHtml(area, items) {
    var extra = state.more[area.id] || 0;
    var shown = Math.min(items.length, LIST_FIRST + extra);
    var mixed = area.types.length > 1;
    function btn(step, label, ic) { return '<button type="button" class="btn btn-ghost btn-sm" data-list="' + esc(area.id) + '" data-step="' + step + '"><span>' + esc(s(label)) + '</span>' + icon(ic) + '</button>'; }
    var more = (shown < items.length ? btn(1, 'list.more', 'chevron-down') : '') + (extra ? btn(-1, 'list.less', 'chevron-up') : '');
    return '<section class="area" id="bereich-' + esc(area.id) + '" aria-labelledby="h-' + esc(area.id) + '">' +
      '<header class="area-head"><span class="area-ico t-' + esc(area.types[0]) + '">' + icon(typeIcon(area.types[0])) + '</span>' +
      '<h3 id="h-' + esc(area.id) + '">' + esc(areaTitle(area)) + '</h3><em>' + items.length + '</em></header>' +
      '<ul class="rows">' + items.slice(0, shown).map(function (p) { return rowHtml(p, mixed); }).join('') + '</ul>' +
      (more ? '<div class="show-more">' + more + '</div>' : '') + '</section>';
  }

  /* ---------- Suche und Stand ---------- */
  function haystack(p) {
    if (p.hay) return p.hay; /* einmal bauen: bei vielen Projekten wird bei jedem Tastendruck gesucht */
    var parts = [p.name, p.id];
    ['type.', 'f.'].forEach(function (pre) { if (S[pre + p.type]) parts.push(S[pre + p.type].de, S[pre + p.type].en); });
    ['tagline', 'description'].forEach(function (k) { parts.push(p[k] && p[k].de, p[k] && p[k].en); });
    ['tags', 'features', 'platforms'].forEach(function (k) {
      if (p[k]) { parts = parts.concat(p[k].de || [], p[k].en || []); }
    });
    return (p.hay = parts.join(' ').toLowerCase());
  }
  function matches(p) {
    if (state.status !== 'all' && p.status !== state.status) return false;
    return !state.q || haystack(p).indexOf(state.q.toLowerCase()) > -1;
  }
  function renderList() {
    var list = projects.filter(matches);
    var jump = '', html = '';
    areaList().forEach(function (area) {
      var items = list.filter(function (p) { return area.types.indexOf(p.type) > -1; }).sort(byStatus);
      var inner = '<span class="ficon">' + icon(typeIcon(area.types[0])) + '</span>' + esc(areaTitle(area)) + '<em>' + items.length + '</em>';
      var cls = 'fchip t-' + esc(area.types[0]);
      jump += items.length ? '<a class="' + cls + '" href="#bereich-' + esc(area.id) + '">' + inner + '</a>' : '<span class="' + cls + ' is-off">' + inner + '</span>';
      if (items.length) html += areaHtml(area, items);
    });
    $('#jump').innerHTML = jump;
    $('#results').innerHTML = html || '<div class="empty"><p><strong>' + esc(s('empty.t')) + '</strong></p><p>' + esc(s('empty.d')) + '</p></div>';
    var filtered = state.status !== 'all' || !!state.q;
    var n = list.length;
    $('#result-count').textContent = filtered
      ? s(n === 1 ? 'count.one' : 'count.many', { n: n }) + (state.status !== 'all' ? ' · ' + s('list.only', { x: s('status.' + state.status) }) : '')
      : '';
    $('#reset-filters').hidden = !filtered;
  }
  /* Mehr oder weniger Zeilen in einem Bereich; der gedrückte (oder verbliebene) Button bleibt an seiner Stelle */
  function moreInList(btn) {
    var id = btn.getAttribute('data-list'), step = +btn.getAttribute('data-step'), top = btn.getBoundingClientRect().top;
    state.more[id] = step > 0 ? (state.more[id] || 0) + LIST_STEP : 0;
    renderList();
    var next = $('[data-list="' + id + '"][data-step="' + step + '"]') || $('[data-list="' + id + '"]');
    if (!next) return;
    next.focus({ preventScroll: true });
    if (step < 0) window.scrollBy({ top: next.getBoundingClientRect().top - top, behavior: 'instant' });
  }

  function syncUrl() {
    var qs = new URLSearchParams();
    if (state.status !== 'all') qs.set('status', state.status);
    if (state.q) qs.set('q', state.q);
    var str = qs.toString();
    try { history.replaceState(null, '', location.pathname + (str ? '?' + str : '') + location.hash); } catch (e) { /* ignorieren */ }
  }
  function update() { renderList(); syncUrl(); }
  /* Sprung aus den Kennzahlen: Übersicht auf einen Stand filtern und dorthin scrollen */
  function showStatus(status) {
    state.status = status; state.q = ''; $('#search').value = '';
    update();
    $('#loesungen').scrollIntoView({ behavior: 'smooth' });
  }
  function search(text) {
    state.status = 'all'; state.q = text; $('#search').value = text;
    update();
    $('#loesungen').scrollIntoView({ behavior: 'smooth' });
  }

  /* Liest ?status= und ?q=; alte Links mit ?tag= werden zur Suche, ?typ= springt zum Bereich (Rückgabe) */
  function readUrl() {
    var qs = new URLSearchParams(location.search);
    var st = qs.get('status'), t = qs.get('typ'), tag = qs.get('tag');
    if (['live', 'beta', 'dev'].indexOf(st) > -1) state.status = st;
    state.q = qs.get('q') || (tag ? tag.split(',')[0].replace(/-/g, ' ') : '');
    $('#search').value = state.q;
    if (t === 'app') t = 'android';
    return presentTypes().indexOf(t) > -1 ? 'bereich-' + areaOf(t).id : '';
  }

  /* ---------- Hero-Kennzahlen ---------- */
  function nextRelease() {
    var best = null;
    projects.forEach(function (p) {
      var e = parseEta(p.eta);
      if (e && e.kind === 'q' && (!best || e.key < best.key)) best = e;
    });
    if (!best) return null;
    var names = projects.filter(function (p) { var e = parseEta(p.eta); return e && e.key === best.key; }).map(function (p) { return p.name; });
    return { label: etaLabel(best), names: names };
  }
  function renderStats() {
    function n(st) { return projects.filter(function (p) { return p.status === st; }).length; }
    var next = nextRelease();
    var html = ['live', 'beta', 'dev'].map(function (st) {
      return '<li><button type="button" class="stat stat-' + st + '" data-stat="' + st + '"><b>' + n(st) + '</b><span>' + esc(s('stat.' + st)) + '</span></button></li>';
    }).join('');
    if (next) {
      var who = next.names.slice(0, 2).join(', ') + (next.names.length > 2 ? ' +' + (next.names.length - 2) : '');
      html += '<li><a class="stat stat-next" href="#zeitplan"><b>' + esc(next.label) + '</b><span>' + esc(s('stat.next')) + ' · ' + esc(who) + '</span></a></li>';
    }
    $('#hero-stats').innerHTML = html;
  }

  /* ---------- Zeitstrahl: nach Bereichen, eine Zeile je Produkt, eine Spalte je Monat, dahinter die geplanten Quartale ----------
     Daten: history.json (wann), releases.json (was ist neu), projects.json (geplante Termine).
     Zeigen nennt Produkt, Art und Datum; Klick öffnet die Neuerungen unter der Zeile; Klick auf eine Neuerung öffnet das Seitenmenü. */
  var TL_NARROW = window.matchMedia('(max-width: 719px)');
  var TL_NOTES = 6;   /* so viele Neuerungen zeigt das Feld vor „Alle anzeigen“ */
  var TL_ROWS = 15;   /* so viele Zeilen stehen zuerst da */
  var TL_MORE = 25;   /* so viele kommen je Klick dazu */
  var NOTE_ICON = { new: 'sparkles', improved: 'trend', fixed: 'wrench' };
  var NOTE_ORDER = { new: 0, improved: 1, fixed: 2 };
  var tlModel = null;

  function toDate(iso) { var d = iso.split('-'); return new Date(+d[0], +d[1] - 1, +d[2] || 1); }
  function fmt(date, opts) { return date.toLocaleDateString(X.lang === 'de' ? 'de-DE' : 'en-GB', opts); }
  function longDate(iso) { return fmt(toDate(iso), { day: 'numeric', month: 'short', year: 'numeric' }); }
  function dateSpan(from, to) {
    if (from === to) return longDate(to);
    return toDate(from).getDate() + (X.lang === 'de' ? '.' : '') + '–' + longDate(to);
  }
  function eventLabel(ev) {
    if (ev.kind !== 'first') return s('hist.update', { v: ev.version });
    return ev.version ? s('hist.first', { v: ev.version }) : s('hist.beta');
  }
  function monthNo(date) { return date.getFullYear() * 12 + date.getMonth(); }
  function groupKey(ev) { return ev.project + '_' + ev.date.slice(0, 7); }

  /* Ein Zeichen je Produkt und Monat; geplante Termine sind eigene Zeichen in derselben Zeile.
     state.tlPage blättert in ältere Monate zurück (0 = bis heute, mit den Plänen) */
  function buildTimeline(today) {
    var all = {}, byProject = {}, rows = [], known = {};
    projects.forEach(function (p) { known[p.id] = p; });
    function rowOf(p) {
      if (!byProject[p.id]) rows.push(byProject[p.id] = { p: p, cells: {}, start: null, plan: 0 });
      return byProject[p.id];
    }
    events.forEach(function (ev) {
      var p = known[ev.project];
      if (!p) return;
      var key = groupKey(ev), row = rowOf(p), month = monthNo(toDate(ev.date));
      if (!all[key]) all[key] = row.cells['m' + month] = { key: key, p: p, list: [] };
      all[key].list.push(ev);
      if (row.start === null) row.start = month;
    });
    var quarters = {}, later = false;
    projects.forEach(function (p) {
      var e = parseEta(p.eta);
      if (!e) return;
      var node = all['plan_' + p.id] = { key: 'plan_' + p.id, p: p, eta: e, planned: true };
      var row = rowOf(p);
      if (e.kind === 'q') { quarters[e.key] = e; row.cells['q' + e.key] = node; row.plan = e.key; }
      else { later = true; row.cells.later = node; row.plan = 99999; }
    });
    /* Je Bereich: Veröffentlichtes in der Reihenfolge des ersten Releases, dahinter reine Pläne nach Termin */
    var order = areaList().map(function (a) { return a.id; });
    function areaPos(row) { return order.indexOf(areaOf(row.p.type).id); }
    rows.sort(function (a, b) {
      return (areaPos(a) - areaPos(b)) || ((a.start === null) - (b.start === null)) || (a.start === null ? a.plan - b.plan : 0);
    });

    var now = monthNo(today);
    var first = rows.reduce(function (m, r) { return r.start === null ? m : Math.min(m, r.start); }, now);
    var span = TL_NARROW.matches ? 9 : 12; /* so viele Monate stehen nebeneinander */
    var pages = Math.ceil((now - first + 1) / span);
    state.tlPage = Math.max(0, Math.min(state.tlPage, pages - 1));
    var to = now - state.tlPage * span;
    var cols = [];
    for (var m = Math.max(first, to - span + 1); m <= to; m++) cols.push({ key: 'm' + m, month: m, now: m === now, date: new Date(Math.floor(m / 12), m % 12, 1) });
    if (!state.tlPage) {
      Object.keys(quarters).sort().forEach(function (k) { cols.push({ key: 'q' + k, eta: quarters[k] }); });
      if (later) cols.push({ key: 'later' });
    } else {
      rows = rows.filter(function (r) { return r.start !== null && r.start <= to; });
    }
    return { rows: limitRows(rows, to, TL_ROWS + state.tlExtra), found: rows.length, cols: cols, nodes: all, pages: pages, today: today };
  }

  /* Passen nicht alle Zeilen hin, bleiben die mit dem Ereignis oder Termin nahe am rechten Monat `to`; die Reihenfolge bleibt */
  function limitRows(rows, to, max) {
    if (rows.length <= max) return rows;
    function distance(row) {
      return Object.keys(row.cells).reduce(function (min, key) {
        var n = row.cells[key];
        var month = !n.planned ? +key.slice(1) : n.eta.kind === 'q' ? n.eta.year * 12 + (n.eta.q - 1) * 3 : Infinity;
        if (state.tlPage && (n.planned || month > to)) return min;
        return Math.min(min, Math.abs(month - to));
      }, Infinity);
    }
    var keep = rows.map(function (r, i) { return { i: i, d: distance(r), start: r.start || 0 }; })
      .sort(function (a, b) { return (a.d - b.d) || (b.start - a.start) || (a.i - b.i); })
      .slice(0, max).map(function (k) { return k.i; }).sort(function (a, b) { return a - b; });
    return keep.map(function (i) { return rows[i]; });
  }

  function isRelease(n) { return !n.planned && n.list[0].kind === 'first'; }
  function nodeKind(n) {
    if (n.planned) return s('tl.planned');
    var more = n.list.length - 1;
    if (isRelease(n)) {
      if (!more) return n.list[0].version ? s('tl.release') : s('tl.beta');
      return s(more === 1 ? 'tl.releasePlusOne' : 'tl.releasePlus', { n: more });
    }
    return more ? s('tl.updates', { n: n.list.length }) : s('tl.update');
  }
  function nodeWhen(n) {
    if (n.planned) return n.eta.kind === 'q' ? etaLabel(n.eta) : s('eta.openLong');
    return dateSpan(n.list[0].date, n.list[n.list.length - 1].date);
  }
  function nodeVersions(n) {
    if (n.planned) return n.p.etaWhat && n.eta.kind === 'q' ? pick(n.p.etaWhat) : s('status.' + n.p.status);
    var v = n.list.map(function (ev) { return ev.version; }).filter(Boolean);
    if (!v.length) return '';
    return v.length === 1 ? s('tl.version', { v: v[0] }) : s('tl.versions', { a: v[0], v: v[v.length - 1] });
  }
  function nodeIcon(n) { return n.planned ? 'clock' : isRelease(n) ? 'rocket' : 'refresh'; }
  function nodeClass(n) { return n.planned ? 'is-planned' : isRelease(n) ? 'is-release' : 'is-update'; }
  function kindPill(n) { return '<span class="yt-kind ' + nodeClass(n) + '">' + icon(nodeIcon(n)) + esc(nodeKind(n)) + '</span>'; }

  function nodeHtml(n, delay) {
    var label = n.p.name + ', ' + nodeKind(n) + ', ' + nodeWhen(n);
    return '<button type="button" class="yt-node yt-mark ' + nodeClass(n) + '" data-tl-node="' + esc(n.key) + '" aria-label="' + esc(label) + '" aria-expanded="false" style="--d:' + delay + 'ms">' +
      icon(nodeIcon(n)) + '</button>';
  }

  /* Neuerungen eines Symbols: alle Einträge aus releases.json, deren Version in diesem Monat erschienen ist */
  function notesFor(n) {
    if (n.planned) return [];
    return (notes[n.p.id] || []).map(function (note, i) {
      var ev = n.list.filter(function (e) { return (e.version || null) === (note.v || null); })[0];
      return ev ? { note: note, i: i, ev: ev } : null;
    }).filter(Boolean).sort(function (a, b) {
      return (NOTE_ORDER[a.note.type] - NOTE_ORDER[b.note.type]) || a.ev.date.localeCompare(b.ev.date) || a.i - b.i;
    });
  }
  function noteType(note) { return NOTE_ICON[note.type] ? note.type : 'improved'; }
  function changeRow(n, row) {
    var type = noteType(row.note);
    return '<li><button type="button" class="yt-change" data-tl-note="' + esc(n.p.id) + ':' + row.i + '">' +
      '<i class="yt-type is-' + type + '">' + icon(NOTE_ICON[type]) + '</i>' +
      '<span><b>' + esc(pick(row.note.title)) + '</b><small>' + esc(s('note.' + type) + (row.ev.version ? ' · ' + row.ev.version : '') + ' · ' + longDate(row.ev.date)) + '</small></span>' +
      icon('arrow-right', 'yt-go') + '</button></li>';
  }

  function panelHtml(n) {
    var rows = notesFor(n);
    var body;
    if (n.planned) {
      body = '<h4>' + esc(s('tl.plan')) + '</h4><p class="yt-text">' + esc(pick(n.p.stageNote || n.p.tagline)) + '</p>';
    } else if (rows.length) {
      body = '<h4>' + esc(s(isRelease(n) ? 'tl.inRelease' : 'tl.news')) + '</h4><ul class="yt-changes">' +
        (state.tlAll ? rows : rows.slice(0, TL_NOTES)).map(function (r) { return changeRow(n, r); }).join('') + '</ul>' +
        (rows.length > TL_NOTES ? '<button type="button" class="link-btn" data-tl-all aria-expanded="' + state.tlAll + '">' + esc(state.tlAll ? s('tl.less') : s('tl.showAll', { n: rows.length })) + icon(state.tlAll ? 'chevron-up' : 'chevron-down') + '</button>' : '');
    } else {
      body = '<p class="yt-text">' + esc(s('tl.noNotes')) + '</p>';
    }
    return '<header class="yt-panel-head">' + projectIcon(n.p) +
      '<div><h3>' + esc(n.p.name) + '</h3><p>' + kindPill(n) + '<span>' + esc(nodeWhen(n)) + '</span>' +
      (nodeVersions(n) ? '<span>' + esc(nodeVersions(n)) + '</span>' : '') + '</p></div>' +
      '<button type="button" class="icon-btn" data-tl-close aria-label="' + esc(s('d.close')) + '">' + icon('x') + '</button></header>' +
      body +
      '<footer class="yt-panel-foot"><button type="button" class="link-btn" data-open="' + esc(n.p.id) + '">' + esc(s('tl.about', { name: n.p.name })) + icon('arrow-right') + '</button></footer>';
  }

  function colClass(cols, i) {
    var c = cols[i];
    return (c.now ? ' is-now' : '') + (c.date ? '' : ' is-future') + (!c.date && i && cols[i - 1].date ? ' is-edge' : '');
  }

  /* Kopfzeile: Jahr beim ersten Mal und bei jedem Wechsel, darunter Monat, „Heute“, Quartal oder „Später“ */
  function headHtml(model) {
    var year = null;
    return model.cols.map(function (c, i) {
      var y = c.date ? c.date.getFullYear() : c.eta ? c.eta.year : year;
      var show = y !== year;
      year = y;
      var long, short, title = '';
      if (c.date) {
        long = c.now ? s('tl.now') : fmt(c.date, { month: 'short' });
        short = fmt(c.date, { month: 'narrow' });
        title = c.now ? fmt(model.today, { day: 'numeric', month: 'long', year: 'numeric' }) : fmt(c.date, { month: 'long', year: 'numeric' });
      } else if (c.eta) {
        long = short = 'Q' + c.eta.q;
        title = etaLabel(c.eta);
      } else {
        long = title = s('tl.later');
        short = '…';
      }
      return '<span class="yt-col' + colClass(model.cols, i) + '" title="' + esc(title) + '"><small>' + (show ? y : '') + '</small>' +
        '<b><span class="yt-long">' + esc(long) + '</span><span class="yt-short">' + esc(short) + '</span></b></span>';
    }).join('');
  }

  /* Die Linie einer Zeile läuft vom ersten Release bis heute */
  function cellsHtml(row, cols, delay) {
    return cols.map(function (c, i) {
      var line = c.date && row.start !== null && c.month >= row.start;
      var n = row.cells[c.key];
      return '<div class="yt-cell' + colClass(cols, i) + (line ? ' has-line' + (c.month === row.start ? ' is-start' : '') : '') + '">' +
        (n ? nodeHtml(n, delay + i * 30) : '') + '</div>';
    }).join('');
  }

  function lanesHtml(model) {
    var html = '<div class="yt-lanes"><div class="yt-row yt-head" aria-hidden="true"><span class="yt-corner"></span><div class="yt-track">' + headHtml(model) + '</div></div>';
    var group = null;
    model.rows.forEach(function (row, r) {
      var p = row.p, area = areaOf(p.type);
      if (area.id !== group) {
        group = area.id;
        html += '<div class="yt-row yt-group"><span class="yt-area">' + esc(areaTitle(area)) + '</span><div class="yt-track" aria-hidden="true">' +
          model.cols.map(function (c, i) { return '<div class="yt-cell' + colClass(model.cols, i) + '"></div>'; }).join('') + '</div></div>';
      }
      html += '<div class="yt-row"><button type="button" class="yt-name" data-open="' + esc(p.id) + '" title="' + esc(p.name) + '">' +
        projectIcon(p) + '<span>' + esc(p.shortName || p.name) + '</span></button>' +
        '<div class="yt-track">' + cellsHtml(row, model.cols, r * 20) + '</div></div>';
    });
    return html + '<div class="yt-tip" role="tooltip" hidden></div></div>';
  }

  function pagerHtml(model) {
    function btn(attr, label) { return '<button type="button" class="link-btn" ' + attr + '>' + esc(label) + '</button>'; }
    var rest = model.found - model.rows.length;
    var html = (rest > 0 ? btn('data-tl-rows="1"', s('tl.rowsMore', { n: Math.min(TL_MORE, rest) })) : '') +
      (state.tlExtra && model.found > TL_ROWS ? btn('data-tl-rows="-1"', s('tl.rowsLess')) : '') +
      (state.tlPage < model.pages - 1 ? btn('data-tl-page="1"', s('tl.earlier')) : '') +
      (state.tlPage > 0 ? btn('data-tl-page="-1"', s('tl.newer')) : '');
    return html ? '<div class="yt-pager">' + html + '</div>' : '';
  }

  function moreRows(btn) {
    var step = +btn.getAttribute('data-tl-rows'), top = btn.getBoundingClientRect().top;
    state.tlExtra = step > 0 ? state.tlExtra + TL_MORE : 0;
    renderTimeline();
    var next = $('[data-tl-rows="' + step + '"]') || $('[data-tl-rows]');
    if (!next) return;
    next.focus({ preventScroll: true });
    /* Beim Zuklappen rutscht die Seite nach oben: Button an derselben Stelle halten */
    if (step < 0) window.scrollBy({ top: next.getBoundingClientRect().top - top, behavior: 'instant' });
  }

  var tlRendered = false;
  function renderTimeline() {
    var box = $('#timeline');
    tlModel = buildTimeline(new Date());
    if (state.tlSel && !tlModel.nodes[state.tlSel]) state.tlSel = null;
    box.setAttribute('aria-label', s('tl.label'));
    box.classList.toggle('is-updating', tlRendered); /* beim Filtern nicht jedes Mal neu einblenden */
    tlRendered = true;
    box.innerHTML = (tlModel.found ? lanesHtml(tlModel) : '<div class="yt-empty"><p><strong>' + esc(s('empty.t')) + '</strong></p><p>' + esc(s('empty.d')) + '</p></div>') +
      pagerHtml(tlModel) + '<div class="yt-panel" id="tl-panel" hidden></div>';
    $('#tl-legend').innerHTML = [['is-release', 'rocket', 'tl.release'], ['is-update', 'refresh', 'tl.update'], ['is-planned', 'clock', 'tl.planned']].map(function (l) {
      return '<li><i class="yt-mark ' + l[0] + '">' + icon(l[1]) + '</i>' + esc(s(l[2])) + '</li>';
    }).join('');
    renderPanel();
  }
  function turnPage(step) {
    state.tlPage += step;
    state.tlSel = null;
    renderTimeline();
    var btn = $('[data-tl-page="' + step + '"]') || $('[data-tl-page]');
    if (btn) btn.focus({ preventScroll: true });
  }

  /* Feld mit den Neuerungen des gewählten Zeichens, direkt unter dessen Zeile (ohne den Zeitstrahl neu aufzubauen, damit der Fokus bleibt) */
  function renderPanel() {
    var box = $('#timeline'), panel = $('#tl-panel');
    var n = state.tlSel && tlModel.nodes[state.tlSel];
    var sel = null;
    box.querySelectorAll('[data-tl-node]').forEach(function (btn) {
      var on = !!n && btn.getAttribute('data-tl-node') === n.key;
      if (on) sel = btn;
      btn.classList.toggle('sel', on);
      btn.setAttribute('aria-expanded', String(on));
    });
    panel.hidden = !sel;
    if (!sel) { panel.innerHTML = ''; return; }
    panel.innerHTML = panelHtml(n);
    var row = sel.closest('.yt-row');
    row.parentNode.insertBefore(panel, row.nextSibling);
    placeCaret();
  }
  function placeCaret() {
    var panel = $('#tl-panel'), btn = $('.yt-node.sel');
    if (!panel || panel.hidden || !btn) return;
    var b = btn.getBoundingClientRect(), p = panel.getBoundingClientRect();
    panel.style.setProperty('--caret', Math.max(22, Math.min(p.width - 22, b.left + b.width / 2 - p.left)).toFixed(1) + 'px');
  }
  function selectNode(key) {
    state.tlSel = state.tlSel === key ? null : key;
    state.tlAll = false;
    hideTip();
    renderPanel();
    if (state.tlSel) $('#tl-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function closePanel() {
    var key = state.tlSel;
    state.tlSel = null;
    renderPanel();
    var btn = $('[data-tl-node="' + key + '"]');
    if (btn) btn.focus({ preventScroll: true });
  }

  function showTip(btn) {
    var lanes = btn.closest('.yt-lanes');
    var n = tlModel.nodes[btn.getAttribute('data-tl-node')];
    if (!lanes || !n) return;
    var tip = $('.yt-tip', lanes);
    tip.innerHTML = '<b>' + esc(n.p.name) + '</b>' + kindPill(n) + '<span>' + esc(nodeWhen(n)) + '</span>';
    tip.hidden = false;
    var b = btn.getBoundingClientRect(), box = lanes.getBoundingClientRect();
    var half = tip.offsetWidth / 2, top = b.top - box.top;
    tip.style.left = Math.max(half, Math.min(box.width - half, b.left - box.left + b.width / 2)) + 'px';
    var above = top - tip.offsetHeight - 10;
    tip.style.top = (above >= -30 ? above : top + b.height + 10) + 'px';
  }
  function hideTip() { var tip = $('.yt-tip'); if (tip) tip.hidden = true; }

  function bindTimeline() {
    var box = $('#timeline');
    box.addEventListener('pointerover', function (e) {
      var btn = e.target.closest('.yt-node');
      if (btn && e.pointerType !== 'touch') showTip(btn);
    });
    box.addEventListener('pointerout', function (e) { if (e.target.closest('.yt-node')) hideTip(); });
    box.addEventListener('focusin', function (e) { if (e.target.matches('.yt-node:focus-visible')) showTip(e.target); });
    box.addEventListener('focusout', hideTip);
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && state.tlSel) closePanel(); });
    /* schmal stehen weniger Monate nebeneinander */
    if (TL_NARROW.addEventListener) TL_NARROW.addEventListener('change', function () { if (data) renderTimeline(); });
    window.addEventListener('resize', placeCaret);
  }

  /* Seitenmenü zu einer einzelnen Neuerung; ref = "<projekt>:<Index in releases.json>" */
  function openChange(ref) {
    var parts = ref.split(':'), p = byId(parts[0]), index = +parts[1];
    var note = p && (notes[p.id] || [])[index];
    if (!note || !drawer || !tlModel) return;
    var ev = events.filter(function (e) { return e.project === p.id && (e.version || null) === (note.v || null); })[0];
    if (!ev) return;
    var n = tlModel.nodes[groupKey(ev)];
    var type = noteType(note);
    var h = '<div class="drawer-panel">';
    h += '<header class="drawer-head">' + projectIcon(p, true) +
      '<div class="drawer-title"><div class="badges"><span class="yt-kind is-' + type + '">' + icon(NOTE_ICON[type]) + esc(s('note.' + type)) + '</span></div>' +
      '<h2 id="drawer-title">' + esc(pick(note.title)) + '</h2></div>' +
      '<button type="button" class="icon-btn" data-close aria-label="' + esc(s('d.close')) + '">' + icon('x') + '</button></header>';
    h += '<div class="drawer-scroll">';
    h += '<p class="yt-meta"><b>' + esc(p.name) + '</b><span>' + esc(eventLabel(ev)) + '</span><span>' + esc(longDate(ev.date)) + '</span></p>';
    if (note.text) h += '<p class="d-lead">' + esc(pick(note.text)) + '</p>';
    if ((pick(note.points) || []).length) {
      h += '<ul class="checks">' + pick(note.points).map(function (pt) { return '<li>' + icon('check') + '<span>' + esc(pt) + '</span></li>'; }).join('') + '</ul>';
    }
    var others = n ? notesFor(n).filter(function (r) { return r.i !== index; }) : [];
    if (others.length) h += '<section class="d-block"><h3>' + esc(s('tl.more')) + '</h3><ul class="yt-changes is-single">' + others.map(function (r) { return changeRow(n, r); }).join('') + '</ul></section>';
    h += '<section class="d-block"><h3>' + esc(s('d.where')) + '</h3><div class="where">' + whereButtons(p) + '</div></section>';
    h += '<div class="d-links"><button type="button" class="link-btn" data-open="' + esc(p.id) + '">' + esc(s('tl.about', { name: p.name })) + icon('arrow-right') + '</button>' +
      '<a class="link" href="feedback.html?projekt=' + encodeURIComponent(p.id) + '">' + icon('message') + esc(s('d.feedback')) + '</a></div>';
    h += '</div></div>';
    showDrawer(h, '', ref);
  }

  /* Verlauf eines Projekts im Detail-Panel, neueste zuerst */
  function historyBlock(id) {
    var past = events.filter(function (ev) { return ev.project === id; }).reverse();
    if (!past.length) return '';
    function list(items) {
      return '<ol class="d-history">' + items.map(function (ev) {
        return '<li><time datetime="' + esc(ev.date) + '">' + esc(fmt(toDate(ev.date), { day: 'numeric', month: 'short', year: 'numeric' })) + '</time><span>' + esc(eventLabel(ev)) + '</span></li>';
      }).join('') + '</ol>';
    }
    return '<section class="d-block"><h3>' + esc(s('d.history')) + '</h3>' + list(past.slice(0, 5)) +
      (past.length > 5 ? '<details class="d-more"><summary>' + esc(s('hist.all', { n: past.length })) + '</summary>' + list(past.slice(5)) + '</details>' : '') + '</section>';
  }

  /* ---------- Detail-Panel ---------- */
  function whereButtons(p) {
    return availOrdered(p).map(function (a, i) {
      if (a.url) return '<a class="btn ' + (i === 0 ? 'btn-dark' : 'btn-ghost') + '" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' + icon(KIND_ICON[a.kind] || 'globe') + '<span>' + esc(pick(a.label)) + '</span>' + icon('arrow-up-right', 'i-sm') + '</a>';
      return '<span class="where-soon">' + icon(KIND_ICON[a.kind] || 'clock') + '<span>' + esc(pick(a.label)) + (a.kind !== 'soon' ? ' · ' + esc(s('soon')) : '') + '</span></span>';
    }).join('');
  }
  function showDrawer(html, pid, note) {
    drawer.innerHTML = html;
    drawer.dataset.pid = pid;
    drawer.dataset.note = note;
    if (!drawer.open) {
      drawer.showModal();
      document.documentElement.classList.add('no-scroll');
    }
    var sc = $('.drawer-scroll', drawer);
    if (sc) sc.scrollTop = 0;
  }
  function openProject(id, silent) {
    var p = byId(id);
    if (!p || !drawer) return;
    var eta = parseEta(p.eta);
    var h = '<div class="drawer-panel">';
    h += '<header class="drawer-head">' + projectIcon(p, true) +
      '<div class="drawer-title"><div class="badges"><span class="tag tag-type t-' + esc(p.type) + '">' + esc(typeLabel(p.type)) + '</span>' + badge(p) + '</div>' +
      '<h2 id="drawer-title">' + esc(p.name) + '</h2></div>' +
      '<button type="button" class="icon-btn" data-close aria-label="' + esc(s('d.close')) + '">' + icon('x') + '</button></header>';
    h += '<div class="drawer-scroll">';
    if (p.preview) h += '<img class="drawer-img" src="' + esc(previewOf(p)) + '" alt="" decoding="async">';
    h += '<p class="d-lead">' + esc(pick(p.description)) + '</p>';
    h += tagList(p);

    h += '<section class="d-block"><h3>' + esc(s('d.status')) + '</h3>' + stepper(p) +
      '<p class="muted">' + esc(p.stageNote ? pick(p.stageNote) : (p.status === 'live' ? s('d.liveNote') : '')) + '</p></section>';

    if (eta) {
      h += '<section class="d-block"><h3>' + esc(s('d.eta')) + '</h3><div class="eta-card">' + icon('calendar') +
        '<div><strong>' + esc(eta.kind === 'q' ? s('eta.expected') + ' ' + etaLabel(eta) : s('eta.open')) + '</strong>' +
        '<span>' + esc(etaRange(eta) + (p.etaWhat && eta.kind === 'q' ? ' · ' + pick(p.etaWhat) : '')) + '</span></div></div>' +
        '<p class="muted small">' + esc(s('d.disclaimer')) + '</p></section>';
    }

    h += historyBlock(p.id);

    if ((pick(p.features) || []).length) {
      h += '<section class="d-block"><h3>' + esc(s('d.features')) + '</h3><ul class="checks">' +
        pick(p.features).map(function (f) { return '<li>' + icon('check') + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul></section>';
    }

    h += '<section class="d-block"><h3>' + esc(s('d.where')) + '</h3><div class="where">' + whereButtons(p) + '</div></section>';

    h += '<section class="d-block"><h3>' + esc(s('d.platform')) + '</h3><p>' + esc((pick(p.platforms) || []).join(' · ')) + '</p>' +
      (p.note ? '<p class="note">' + icon('alert') + '<span>' + esc(pick(p.note)) + '</span></p>' : '') + '</section>';

    var links = '';
    if (p.detail) links += '<a class="link" href="' + esc(p.detail) + '">' + icon('arrow-right') + esc(s('d.more')) + '</a>';
    if (p.github) links += '<a class="link" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">' + icon('github') + esc(s('d.github')) + '</a>';
    if (p.basedOn) links += '<a class="link" href="' + esc(p.basedOn.url) + '" target="_blank" rel="noopener noreferrer">' + icon('github') + esc(s('d.basedOn', { name: p.basedOn.name })) + '</a>';
    links += '<a class="link" href="feedback.html?projekt=' + encodeURIComponent(p.id) + '">' + icon('message') + esc(s('d.feedback')) + '</a>';
    h += '<div class="d-links">' + links + '</div>';

    h += '<aside class="nudge">' + icon('heart') + '<p>' + esc(s('d.nudge')) + '</p><a class="btn btn-warm btn-sm" href="' + esc(supportUrl()) + '" target="_blank" rel="noopener noreferrer">' + icon('patreon') + '<span>Patreon</span></a></aside>';
    h += '</div></div>';

    showDrawer(h, id, '');
    if (!silent) {
      try { history.replaceState(null, '', location.pathname + location.search + '#projekt-' + id); } catch (e) { /* ignorieren */ }
    }
  }
  function onDrawerClosed() {
    document.documentElement.classList.remove('no-scroll');
    drawer.dataset.pid = '';
    drawer.dataset.note = '';
    if (/^#projekt-/.test(location.hash)) {
      try { history.replaceState(null, '', location.pathname + location.search + '#loesungen'); } catch (e) { /* ignorieren */ }
    }
  }
  function openFromHash() {
    var m = /^#projekt-([\w-]+)$/.exec(location.hash);
    if (m && byId(m[1])) openProject(m[1], true);
  }

  /* ---------- Start ---------- */
  function renderAll() {
    if (!data) return;
    renderStats();
    renderList();
    renderTimeline();
    var d = $('#drawer');
    if (d && d.open && d.dataset.pid) openProject(d.dataset.pid, true);
    else if (d && d.open && d.dataset.note) openChange(d.dataset.note);
  }

  function bind() {
    drawer = $('#drawer');
    drawer.addEventListener('close', onDrawerClosed);
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.closest('[data-close]')) drawer.close();
    });
    document.addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) { openProject(open.getAttribute('data-open')); return; }
      var more = e.target.closest('[data-list]');
      if (more) { moreInList(more); return; }
      var tag = e.target.closest('[data-tag]');
      if (tag) { drawer.close(); search(tag.getAttribute('data-tag')); return; }
      var node = e.target.closest('[data-tl-node]');
      if (node) { selectNode(node.getAttribute('data-tl-node')); return; }
      var note = e.target.closest('[data-tl-note]');
      if (note) { openChange(note.getAttribute('data-tl-note')); return; }
      if (e.target.closest('[data-tl-close]')) { closePanel(); return; }
      var page = e.target.closest('[data-tl-page]');
      if (page) { turnPage(+page.getAttribute('data-tl-page')); return; }
      var tlr = e.target.closest('[data-tl-rows]');
      if (tlr) { moreRows(tlr); return; }
      if (e.target.closest('[data-tl-all]')) { state.tlAll = !state.tlAll; renderPanel(); $('[data-tl-all]').focus({ preventScroll: true }); return; }
      var st = e.target.closest('[data-stat]');
      if (st) showStatus(st.getAttribute('data-stat'));
    });
    bindTimeline();
    $('#search').addEventListener('input', function (e) { state.q = e.target.value.trim(); update(); });
    $('#reset-filters').addEventListener('click', function () {
      state.status = 'all'; state.q = '';
      $('#search').value = '';
      update();
    });
    window.addEventListener('hashchange', openFromHash);
  }

  function start() {
    bind();
    function load(url) { return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    /* Ohne Verlauf oder Neuerungen bleibt die Seite nutzbar: der Zeitstrahl zeigt dann weniger */
    Promise.all([load('projects.json'), load('history.json').catch(function () { return { events: [] }; }), load('releases.json').catch(function () { return { notes: {} }; })])
      .then(function (loaded) {
        var json = loaded[0];
        events = (loaded[1].events || []).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
        notes = loaded[2].notes || {};
        data = json;
        projects = json.projects.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
        projects.forEach(function (p) { if (p.type === 'app') p.type = 'android'; }); /* alter Typname */
        var area = readUrl();
        renderAll();
        syncSupport();
        syncUrl();
        /* Die Abschnitte entstehen erst jetzt: Sprungziele (Bereich, Zeitplan, Über uns) noch einmal anfahren */
        var anchor = area || (/^#(?!projekt-)[\w-]+$/.test(location.hash) ? location.hash.slice(1) : '');
        var target = anchor && document.getElementById(anchor);
        if (target) target.scrollIntoView({ behavior: 'instant' });
        openFromHash();
      })
      .catch(function () {
        $('#results').innerHTML = '<div class="empty"><p>' + esc(s('load.err')) + '</p></div>';
      });
  }

  /* Weitere Spendenseiten aus projects.json neben dem Patreon-Button anzeigen */
  function syncSupport() {
    var box = $('#support-actions');
    if (!box || !data.site || !data.site.support) return;
    box.innerHTML = data.site.support.map(function (sp) {
      return '<a class="btn ' + (sp.primary ? 'btn-warm' : 'btn-ghost') + '" href="' + esc(sp.url) + '" target="_blank" rel="noopener noreferrer">' + icon(sp.icon || 'heart') + '<span>' + esc(pick(sp.label)) + '</span></a>';
    }).join('');
    var soc = $('#socials');
    if (soc && data.site.socials) {
      soc.innerHTML = data.site.socials.map(function (so) {
        return '<li><a href="' + esc(so.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(so.label) + '">' + icon(so.icon) + '</a></li>';
      }).join('');
    }
  }

  X.onLang(function () {
    if (!data) return;
    renderAll();
    syncSupport();
  });
  X.ready(start);
})();
