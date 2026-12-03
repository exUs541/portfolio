/* exUs541 – Startseite: Projekt-Übersicht, Filter, Detail-Panel, Zeitplan */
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
    'f.all': { de: 'Alle', en: 'All' },
    'f.vr': { de: 'VR-Apps', en: 'VR apps' },
    'f.android': { de: 'Android-Apps', en: 'Android apps' },
    'f.game': { de: 'PC-Spiele', en: 'PC games' },
    'f.mod': { de: 'Spiele-Mods', en: 'Game mods' },
    'f.desktop': { de: 'PC-Anwendungen', en: 'PC applications' },
    'f.extension': { de: 'Browser-Extensions', en: 'Browser extensions' },
    /* Kurze Namen der Bereiche im Netz */
    'area.vr': { de: 'VR', en: 'VR' },
    'area.android': { de: 'Android', en: 'Android' },
    'area.desktop': { de: 'Windows', en: 'Windows' },
    'net.rest': { de: '{n} weitere in {name} – in der Übersicht zeigen', en: '{n} more in {name} – show in the overview' },
    'net.restShort': { de: 'weitere zeigen', en: 'show more' },
    'net.area.one': { de: '{name}: {n} Projekt – klicken, um es offen zu halten', en: '{name}: {n} project – click to keep it open' },
    'net.area.many': { de: '{name}: {n} Projekte – klicken, um sie offen zu halten', en: '{name}: {n} projects – click to keep them open' },
    'tags.more': { de: 'Alle Tags ({n})', en: 'All tags ({n})' },
    'tags.less': { de: 'Weniger Tags', en: 'Fewer tags' },
    'd.tags': { de: 'Tags', en: 'Tags' },
    'stat.live': { de: 'Verfügbar', en: 'Available' },
    'stat.beta': { de: 'Beta', en: 'Beta' },
    'stat.dev': { de: 'In Entwicklung', en: 'In development' },
    'stat.next': { de: 'Nächster Release', en: 'Next release' },
    'g.works.t': { de: 'In Arbeit', en: 'In the works' },
    'g.works.d': { de: 'Apps, die gerade entstehen – mit aktuellem Stand und geplantem Termin.', en: 'Apps taking shape right now – with current status and planned date.' },
    'g.live.t': { de: 'Heute verfügbar', en: 'Available today' },
    'g.live.d': { de: 'Fertige Lösungen, die du sofort nutzen kannst.', en: 'Finished solutions you can use right away.' },
    'live.more': { de: 'Mehr anzeigen', en: 'Show more' },
    'live.less': { de: 'Weniger anzeigen', en: 'Show less' },
    'count.one': { de: '{n} Lösung', en: '{n} solution' },
    'count.many': { de: '{n} Lösungen', en: '{n} solutions' },
    'details': { de: 'Details', en: 'Details' },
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
    'tl.countPart': { de: 'Die {shown} aktuellsten von {n} Lösungen', en: 'The {shown} most current of {n} solutions' },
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
  /* Reihenfolge = Reihenfolge der Filter und Abschnitte. Neue Art: hier + Farbe in style.css + Texte oben ergänzen. */
  var TYPES = ['vr', 'android', 'game', 'mod', 'desktop', 'extension'];
  var TYPE_ICON = { vr: 'vr', android: 'phone', game: 'gamepad', mod: 'gamepad', desktop: 'monitor', extension: 'puzzle' };
  var TAGS_COLLAPSED = 8;
  var NET_LEAVES = 8; /* so viele Plätze hat ein Bereich im Netz höchstens; reicht das nicht, führt der letzte zur gefilterten Übersicht */
  var NET_TOTAL = 18; /* so viele Plätze haben alle Bereiche zusammen; sonst überlappen sie im Netz */
  var IS_EDGE = /\bEdg(e|A|iOS)?\//.test(navigator.userAgent || '');
  var state = { type: 'all', status: 'all', q: '', tags: [], tagsOpen: false, more: { works: 0, live: 0 }, netPinned: {}, tlSel: null, tlAll: false, tlPage: 0, tlType: 'all', tlStatus: 'all', tlQ: '', tlExtra: 0 };
  var tagMap = {};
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

  /* ---------- Tags ---------- */
  /* Jedes Tag gibt es je Projekt auf Deutsch und Englisch (gleiche Reihenfolge). Der Schlüssel ist die englische Schreibweise. */
  function slug(t) { return String(t).toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-+|-+$/g, ''); }
  function buildTags() {
    tagMap = {};
    projects.forEach(function (p) {
      var de = (p.tags && p.tags.de) || [], en = (p.tags && p.tags.en) || [];
      p.tagKeys = [];
      for (var i = 0; i < Math.max(de.length, en.length); i++) {
        var e = en[i] || de[i], d = de[i] || en[i], k = slug(e);
        if (!k || p.tagKeys.indexOf(k) > -1) continue;
        if (!tagMap[k]) tagMap[k] = { key: k, de: d, en: e, n: 0 };
        tagMap[k].n++;
        p.tagKeys.push(k);
      }
    });
  }
  function tagLabel(k) { var t = tagMap[k]; return t ? (X.lang === 'en' ? t.en : t.de) : k; }
  function hasTags(p, keys) { return keys.every(function (k) { return (p.tagKeys || []).indexOf(k) > -1; }); }
  function tagList(p, cls) {
    if (!(p.tagKeys || []).length) return '';
    return '<ul class="tags' + (cls ? ' ' + cls : '') + '">' + p.tagKeys.map(function (k) {
      return '<li><button type="button" class="tag-btn" data-tag="' + esc(k) + '" aria-pressed="' + (state.tags.indexOf(k) > -1) + '">' + esc(tagLabel(k)) + '</button></li>';
    }).join('') + '</ul>';
  }
  function toggleTag(k) {
    var i = state.tags.indexOf(k);
    if (i > -1) state.tags.splice(i, 1); else state.tags.push(k);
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
  /* Kurze Namen für die Buttons auf den Kacheln – dass es der jeweilige Store ist, versteht man auch so */
  var KIND_SHORT = { chrome: 'Chrome', edge: 'Edge' };
  function shortLabel(a) { return KIND_SHORT[a.kind] || pick(a.label); }
  function chip(a) {
    var label = esc(pick(a.label));
    var ic = icon(KIND_ICON[a.kind] || 'globe');
    if (a.url) return '<a class="chip chip-link" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' + ic + '<span>' + label + '</span></a>';
    return '<span class="chip chip-soon">' + ic + '<span>' + label + (a.kind !== 'soon' ? ' · ' + esc(s('soon')) : '') + '</span></span>';
  }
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
  /* Symbol der Art oben rechts auf der Karte (Farbe + Form zeigen: VR-App, Android-App, PC-Spiel, ...) */
  function typeBadge(p) {
    return '<span class="type-ico" role="img" aria-label="' + esc(typeLabel(p.type)) + '">' + icon(typeIcon(p.type)) + '</span>';
  }
  function typeMeta(p, all) {
    var plat = pick(p.platforms) || [];
    /* kleine Karten: bei Browser-Extensions reicht die Art (die Plattform zeigt der Store-Button) */
    var tail = all ? plat.join(' · ') : (p.type === 'extension' ? '' : (plat[0] || ''));
    return '<p class="meta"><span class="tlabel">' + esc(typeLabel(p.type)) + '</span>' + (tail ? ' · ' + esc(tail) : '') + '</p>';
  }

  function cardLarge(p) {
    var eta = parseEta(p.eta);
    var media = p.preview
      ? '<img src="' + esc(previewOf(p)) + '" alt="" loading="lazy" decoding="async" width="960" height="540">'
      : '<span class="ph t-' + p.type + '">' + icon(typeIcon(p.type)) + '</span>';
    var etaRow = eta
      ? '<div class="eta-row">' + icon('calendar') + '<strong>' + esc(eta.kind === 'q' ? s('eta.expected') + ' ' + etaLabel(eta) : s('eta.open')) + '</strong>' +
        (p.etaWhat && eta.kind === 'q' ? '<span>' + esc(pick(p.etaWhat)) + '</span>' : '') + '</div>'
      : '';
    return '<article class="card card-lg t-' + p.type + '">' + typeBadge(p) +
      '<div class="card-media">' + media + badge(p) + '</div>' +
      '<div class="card-body">' +
        '<div class="card-head">' + projectIcon(p) +
          '<div><h3><button type="button" class="card-open" data-open="' + esc(p.id) + '">' + esc(p.name) + '</button></h3>' +
          typeMeta(p, false) + '</div></div>' +
        '<p class="tagline">' + esc(pick(p.tagline)) + '</p>' +
        tagList(p) +
        etaRow + stepper(p) +
        '<div class="chips">' + availOrdered(p).map(chip).join('') + '</div>' +
      '</div></article>';
  }

  function cardSmall(p) {
    var links = availOrdered(p).filter(function (a) { return a.url; });
    var action = links.length
      ? '<div class="stores">' + links.map(function (a, i) {
          var full = esc(pick(a.label));
          return '<a class="btn btn-sm ' + (i === 0 ? 'btn-dark' : 'btn-ghost') + '" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer" title="' + full + '" aria-label="' + full + '">' +
            icon(KIND_ICON[a.kind] || 'globe') + '<span>' + esc(shortLabel(a)) + '</span></a>';
        }).join('') + '</div>'
      : '';
    return '<article class="card card-sm t-' + p.type + (links.length > 1 ? ' multi' : '') + '">' + typeBadge(p) +
      '<div class="card-head">' + projectIcon(p) +
        '<div><h3><button type="button" class="card-open" data-open="' + esc(p.id) + '">' + esc(p.name) + '</button></h3>' +
        typeMeta(p, false) + '</div></div>' +
      '<p class="tagline">' + esc(pick(p.tagline)) + '</p>' +
      tagList(p) +
      '<div class="card-foot">' + action + '<span class="more"><span class="more-t">' + esc(s('details')) + '</span>' + icon('arrow-right') + '</span></div>' +
    '</article>';
  }

  /* ---------- Filter ---------- */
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
  function matches(p, ignore) {
    if (ignore !== 'type' && state.type !== 'all' && p.type !== state.type) return false;
    if (ignore !== 'status' && state.status !== 'all' && p.status !== state.status) return false;
    if (ignore !== 'tags' && state.tags.length && !hasTags(p, state.tags)) return false;
    if (state.q && haystack(p).indexOf(state.q.toLowerCase()) === -1) return false;
    return true;
  }
  function presentTypes() {
    var extra = [];
    projects.forEach(function (p) { if (TYPES.indexOf(p.type) === -1 && extra.indexOf(p.type) === -1) extra.push(p.type); });
    return TYPES.concat(extra).filter(function (t) { return projects.some(function (p) { return p.type === t; }); });
  }

  function renderFilters() {
    var types = ['all'].concat(presentTypes());
    var statuses = ['all', 'live', 'beta', 'dev'];
    function count(kind, val) {
      return projects.filter(function (p) {
        if (!matches(p, kind)) return false;
        return val === 'all' || p[kind] === val;
      }).length;
    }
    var th = '', sh = '', tg = '';
    types.forEach(function (t) {
      var cls = t === 'all' ? 'fchip' : 'fchip t-' + t;
      var dot = t === 'all' ? '' : '<span class="ficon">' + icon(typeIcon(t)) + '</span>';
      th += '<button type="button" class="' + cls + '" data-ftype="' + t + '" aria-pressed="' + (state.type === t) + '">' + dot + esc(t === 'all' ? s('f.all') : typePlural(t)) + '<em>' + count('type', t) + '</em></button>';
    });
    statuses.forEach(function (t) {
      var label = t === 'all' ? s('f.all') : s('status.' + t);
      sh += '<button type="button" class="fchip" data-fstatus="' + t + '" aria-pressed="' + (state.status === t) + '">' + esc(label) + '<em>' + count('status', t) + '</em></button>';
    });

    /* Tags: die häufigsten zuerst; die übrigen klappen auf ("Alle Tags") */
    var keys = Object.keys(tagMap).sort(function (a, b) {
      return (tagMap[b].n - tagMap[a].n) || tagLabel(a).localeCompare(tagLabel(b), X.lang);
    });
    var shown = state.tagsOpen ? keys : keys.filter(function (k, i) { return i < TAGS_COLLAPSED || state.tags.indexOf(k) > -1; });
    shown.forEach(function (k) {
      var on = state.tags.indexOf(k) > -1;
      var n = projects.filter(function (p) { return matches(p, 'tags') && hasTags(p, state.tags.concat(on ? [] : [k])); }).length;
      tg += '<button type="button" class="fchip fchip-tag" data-ftag="' + esc(k) + '" aria-pressed="' + on + '"' + (!on && !n ? ' disabled' : '') + '>' + esc(tagLabel(k)) + '<em>' + n + '</em></button>';
    });
    if (keys.length > TAGS_COLLAPSED) {
      tg += '<button type="button" class="link-btn" data-tags-toggle aria-expanded="' + state.tagsOpen + '">' + esc(state.tagsOpen ? s('tags.less') : s('tags.more', { n: keys.length })) + '</button>';
    }
    $('#filter-type').innerHTML = th;
    $('#filter-status').innerHTML = sh;
    $('#filter-tags').innerHTML = tg;
  }

  /* „In Arbeit“ und „Heute verfügbar“ zeigen zuerst wenige Kacheln, „Mehr anzeigen“ hängt weitere an.
     Gebaut wird nur, was zu sehen ist – so bleibt die Seite auch mit sehr vielen Projekten leicht. */
  var GROUPS = {
    works: { first: 6, step: 12, card: cardLarge, grid: 'grid-lg' },
    live: { first: 8, step: 24, card: cardSmall, grid: 'grid-sm' }
  };
  var groupLists = {};

  /* Gleiche Arten stehen beieinander (Reihenfolge der Arten, dann Reihenfolge in projects.json) */
  function byTypeOrder(a, b) {
    var ia = TYPES.indexOf(a.type), ib = TYPES.indexOf(b.type);
    return ((ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)) || ((a.order || 0) - (b.order || 0));
  }
  function shownCount(key) { return Math.min(groupLists[key].length, GROUPS[key].first + state.more[key]); }
  function cardsHtml(key, from, to) { return groupLists[key].slice(from, to).map(GROUPS[key].card).join(''); }
  function moreHtml(key) {
    var shown = shownCount(key);
    function btn(what, label, ic) { return '<button type="button" class="btn btn-ghost" data-cards-' + what + '="' + key + '"><span>' + esc(s(label)) + '</span>' + icon(ic) + '</button>'; }
    return (shown < groupLists[key].length ? btn('more', 'live.more', 'chevron-down') : '') +
      (shown > GROUPS[key].first ? btn('less', 'live.less', 'chevron-up') : '');
  }
  function groupHtml(key) {
    var more = moreHtml(key);
    return '<section class="group" aria-labelledby="g-' + key + '"><div class="group-head"><h3 id="g-' + key + '">' + esc(s('g.' + key + '.t')) + '</h3><p>' + esc(s('g.' + key + '.d')) + '</p></div>' +
      '<div class="grid ' + GROUPS[key].grid + '" data-cards="' + key + '">' + cardsHtml(key, 0, shownCount(key)) + '</div>' +
      (more ? '<div class="show-more" data-cards-buttons="' + key + '">' + more + '</div>' : '') + '</section>';
  }
  /* Buttons neu setzen und den Fokus auf dem gedrückten (oder dem verbliebenen) halten */
  function syncMore(key, pressed) {
    var box = $('[data-cards-buttons="' + key + '"]');
    box.innerHTML = moreHtml(key);
    var btn = $('[data-cards-' + pressed + ']', box) || $('button', box);
    if (btn) btn.focus({ preventScroll: true });
    return btn;
  }
  function showMore(key) {
    var grid = $('[data-cards="' + key + '"]'), from = shownCount(key);
    state.more[key] += GROUPS[key].step;
    grid.insertAdjacentHTML('beforeend', cardsHtml(key, from, shownCount(key)));
    syncMore(key, 'more');
    observeReveal(grid);
  }
  function showLess(key, pressed) {
    var top = pressed.getBoundingClientRect().top;
    var grid = $('[data-cards="' + key + '"]');
    state.more[key] = 0;
    while (grid.children.length > GROUPS[key].first) grid.removeChild(grid.lastElementChild);
    var btn = syncMore(key, 'less');
    /* Beim Zuklappen rutscht die Seite nach oben: Button an derselben Stelle halten */
    if (btn) window.scrollBy({ top: btn.getBoundingClientRect().top - top, behavior: 'instant' });
  }

  var firstRender = true;
  function renderGrid() {
    var list = projects.filter(function (p) { return matches(p); });
    groupLists.works = list.filter(function (p) { return p.status !== 'live'; }).sort(byTypeOrder);
    groupLists.live = list.filter(function (p) { return p.status === 'live'; }).sort(byTypeOrder);
    var html = ['works', 'live'].filter(function (k) { return groupLists[k].length; }).map(groupHtml).join('');
    if (!list.length) {
      html = '<div class="empty"><p><strong>' + esc(s('empty.t')) + '</strong></p><p>' + esc(s('empty.d')) + '</p></div>';
    }
    var box = $('#results');
    box.innerHTML = html;
    box.classList.toggle('is-updating', !firstRender);
    firstRender = false;
    var n = list.length;
    $('#result-count').textContent = s(n === 1 ? 'count.one' : 'count.many', { n: n });
    var showReset = state.type !== 'all' || state.status !== 'all' || state.q || state.tags.length;
    $('#reset-filters').hidden = !showReset;
    observeReveal(box);
  }

  function syncUrl() {
    var qs = new URLSearchParams();
    if (state.type !== 'all') qs.set('typ', state.type);
    if (state.status !== 'all') qs.set('status', state.status);
    if (state.q) qs.set('q', state.q);
    if (state.tags.length) qs.set('tag', state.tags.join(','));
    var str = qs.toString();
    try { history.replaceState(null, '', location.pathname + (str ? '?' + str : '') + location.hash); } catch (e) { /* ignorieren */ }
  }
  function update() { renderFilters(); renderGrid(); syncUrl(); }
  /* Sprung aus Kennzahlen oder Netz: Übersicht auf Art bzw. Stand filtern und dorthin scrollen */
  function showInList(type, status) {
    state.type = type; state.status = status; state.q = ''; state.tags = []; $('#search').value = '';
    update();
    $('#loesungen').scrollIntoView({ behavior: 'smooth' });
  }

  function readUrl() {
    var qs = new URLSearchParams(location.search);
    var t = qs.get('typ'), st = qs.get('status');
    if (t === 'app') t = 'android'; /* alter Link */
    if (presentTypes().indexOf(t) > -1) state.type = t;
    if (['live', 'beta', 'dev'].indexOf(st) > -1) state.status = st;
    if (qs.get('q')) state.q = qs.get('q');
    if (qs.get('tag')) state.tags = qs.get('tag').split(',').filter(function (k) { return tagMap[k]; });
    $('#search').value = state.q;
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

  /* ---------- Zeitstrahl: eine Zeile je Produkt, eine Spalte je Monat, dahinter die geplanten Quartale ----------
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
    /* Veröffentlichtes in der Reihenfolge des ersten Releases, dahinter reine Pläne nach Termin */
    rows.sort(function (a, b) {
      return ((a.start === null) - (b.start === null)) || (a.start === null ? a.plan - b.plan : 0);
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
    /* Die Spalten gelten für alle Produkte, damit die Zeitachse beim Filtern stehen bleibt */
    var inTime = rows;
    rows = rows.filter(function (r) { return tlMatches(r.p); });
    var found = rows.length;
    return { rows: limitRows(rows, to, TL_ROWS + state.tlExtra), found: found, inTime: inTime, cols: cols, nodes: all, pages: pages, today: today };
  }

  function tlMatches(p, ignore) {
    if (ignore !== 'type' && state.tlType !== 'all' && p.type !== state.tlType) return false;
    if (ignore !== 'status' && state.tlStatus !== 'all' && p.status !== state.tlStatus) return false;
    return !state.tlQ || haystack(p).indexOf(state.tlQ.toLowerCase()) > -1;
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
    model.rows.forEach(function (row, r) {
      var p = row.p;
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

  /* Filter über dem Zeitstrahl: Art, Stand und Suche. Gezählt wird, was im gezeigten Zeitraum eine Zeile hat */
  function renderTimelineFilters(model) {
    function chips(kind, values, current, label) {
      var pool = model.inTime.filter(function (r) { return tlMatches(r.p, kind); });
      return values.map(function (v) {
        var n = v === 'all' ? pool.length : pool.filter(function (r) { return r.p[kind] === v; }).length;
        var typed = kind === 'type' && v !== 'all';
        return '<button type="button" class="fchip' + (typed ? ' t-' + v : '') + '" data-tl-' + kind + '="' + v + '" aria-pressed="' + (current === v) + '"' + (!n && current !== v ? ' disabled' : '') + '>' +
          (typed ? '<span class="ficon">' + icon(typeIcon(v)) + '</span>' : '') + esc(label(v)) + '<em>' + n + '</em></button>';
      }).join('');
    }
    $('#tl-type').innerHTML = chips('type', ['all'].concat(presentTypes()), state.tlType, function (v) { return v === 'all' ? s('f.all') : typePlural(v); });
    $('#tl-status').innerHTML = chips('status', ['all', 'live', 'beta', 'dev'], state.tlStatus, function (v) { return v === 'all' ? s('f.all') : s('status.' + v); });
    var n = model.found;
    $('#tl-count').textContent = n > model.rows.length ? s('tl.countPart', { shown: model.rows.length, n: n }) : s(n === 1 ? 'count.one' : 'count.many', { n: n });
    $('#tl-reset').hidden = state.tlType === 'all' && state.tlStatus === 'all' && !state.tlQ;
  }
  function filterTimeline() {
    state.tlSel = null;
    state.tlExtra = 0;
    renderTimeline();
  }
  function pickTimelineFilter(btn) {
    var kind = btn.hasAttribute('data-tl-type') ? 'type' : 'status';
    var value = btn.getAttribute('data-tl-' + kind);
    state[kind === 'type' ? 'tlType' : 'tlStatus'] = value;
    filterTimeline();
    $('[data-tl-' + kind + '="' + value + '"]').focus({ preventScroll: true });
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
    renderTimelineFilters(tlModel);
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

  /* ---------- Netz: Bereiche (Arten) und ihre Projekte ---------- */
  var NET_MIN = 760;   /* ab dieser Breite als Netz, darunter als Baum */
  var NET_GAP = 0.5;   /* Abstand zwischen zwei Bereichen, gemessen in Projekt-Plätzen */
  var netWidth = 0;
  var netHover = null; /* Bereich, auf den gerade gezeigt wird */
  var netTimer = 0;

  function areaLabel(type) { return S['area.' + type] ? s('area.' + type) : typePlural(type); }

  /* Plätze je Bereich: bei vielen vollen Bereichen weniger als NET_LEAVES, aber mindestens 3 */
  function netCap(sizes) {
    var cap = NET_LEAVES;
    while (cap > 3 && sizes.reduce(function (sum, n) { return sum + Math.min(n, cap); }, 0) > NET_TOTAL) cap--;
    return cap;
  }

  function renderNet() {
    var box = $('#net');
    var html = '<svg class="net-lines" aria-hidden="true" focusable="false"></svg>' +
      '<div class="net-core">exUs<span>541</span></div><ul class="net-areas">';
    var types = presentTypes();
    var groups = types.map(function (t) { return projects.filter(function (p) { return p.type === t; }); });
    var cap = netCap(groups.map(function (items) { return items.length; }));
    types.forEach(function (t, i) {
      var items = groups[i];
      var label = areaLabel(t);
      var hint = esc(s(items.length === 1 ? 'net.area.one' : 'net.area.many', { name: label, n: items.length }));
      var shown = items.length > cap ? items.slice(0, cap - 1) : items;
      var rest = items.length - shown.length;
      var restHint = rest ? esc(s('net.rest', { n: rest, name: label })) : '';
      html += '<li class="net-area t-' + esc(t) + '" data-group="' + esc(t) + '">' +
        '<button type="button" class="net-hub" data-area="' + esc(t) + '" title="' + hint + '" aria-label="' + hint + '" aria-expanded="false">' + icon(typeIcon(t)) + '<span>' + esc(label) + '</span><em>' + items.length + '</em></button>' +
        '<ul class="net-leaves">' + shown.map(function (p) {
          var tip = esc(p.name + ' · ' + s('status.' + p.status));
          return '<li><button type="button" class="net-leaf' + (p.status === 'live' ? '' : ' is-wip') + '" data-open="' + esc(p.id) + '" title="' + tip + '" aria-label="' + tip + '">' +
            projectIcon(p) + '<span class="net-name">' + esc(p.name) + '</span></button></li>';
        }).join('') +
        (rest ? '<li><button type="button" class="net-leaf net-rest" data-net-rest="' + esc(t) + '" title="' + restHint + '" aria-label="' + restHint + '"><b>+' + rest + '</b><span class="net-name">' + esc(s('net.restShort')) + '</span></button></li>' : '') +
        '</ul></li>';
    });
    box.innerHTML = html + '</ul>';
    netHover = null;
    netWidth = 0;
    layoutNet();
    applyNet();
  }

  /* Ellipse mit gemessenen Bogenlängen: 0 = unterster Punkt, positive Werte laufen im Uhrzeigersinn.
     Gemessen wird in Kachelgrößen (sx breit, sy hoch), damit gleiche Abschnitte gleich viel Platz bieten. */
  function ellipseArc(a, b, sx, sy) {
    var STEPS = 720, len = [0], px = 0, py = b;
    for (var i = 1; i <= STEPS; i++) {
      var t = Math.PI / 2 + i / STEPS * 2 * Math.PI;
      var x = a * Math.cos(t), y = b * Math.sin(t);
      len.push(len[i - 1] + Math.cbrt(Math.pow(Math.abs(x - px) / sx, 3) + Math.pow(Math.abs(y - py) / sy, 3)));
      px = x; py = y;
    }
    var total = len[STEPS];
    return {
      length: total,
      angle: function (pos) {
        pos = ((pos % total) + total) % total;
        var i = 1;
        while (i < STEPS && len[i] < pos) i++;
        return Math.PI / 2 + (i - 1 + (pos - len[i - 1]) / (len[i] - len[i - 1])) / STEPS * 2 * Math.PI;
      }
    };
  }

  /* Positionen (relativ zur Mitte) für eine Ellipse mit den Halbachsen a und b: Projekte mit gleichem Abstand
     außen, jeder Bereich zwischen der Mitte und seinen Projekten. Der erste Bereich liegt mittig unten. */
  function netPositions(a, b, sizes, sx, sy) {
    var arc = ellipseArc(a, b, sx, sy);
    var slot = arc.length / sizes.reduce(function (sum, n) { return sum + n + NET_GAP; }, 0);
    var offset = -(sizes[0] + NET_GAP) / 2;
    return sizes.map(function (n) {
      var mid = arc.angle((offset + (n + NET_GAP) / 2) * slot);
      var group = { hub: [a * 0.55 * Math.cos(mid), b * 0.55 * Math.sin(mid)], leaves: [] };
      for (var j = 0; j < n; j++) {
        var t = arc.angle((offset + NET_GAP / 2 + j + 0.5) * slot);
        group.leaves.push([a * Math.cos(t), b * Math.sin(t)]);
      }
      offset += n + NET_GAP;
      return group;
    });
  }

  /* Boxen als [x, y, halbe Breite, halbe Höhe] */
  function netCollides(boxes) {
    return boxes.some(function (p, i) {
      return boxes.slice(i + 1).some(function (q) { return Math.abs(p[0] - q[0]) < p[2] + q[2] + 3 && Math.abs(p[1] - q[1]) < p[3] + q[3] + 3; });
    });
  }

  /* Netz-Ansicht: Der größte Bereich liegt unten; die Höhe wächst, bis nichts mehr überlappt. */
  function layoutNet() {
    var box = $('#net');
    var w = box.clientWidth;
    if (!data || w === netWidth) return;
    netWidth = w;
    var radial = w >= NET_MIN;
    box.classList.toggle('net-radial', radial);
    var svg = $('.net-lines', box);
    svg.innerHTML = '';
    if (!radial) {
      box.style.height = '';
      box.querySelectorAll('.net-hub, .net-leaf').forEach(function (el) { el.style.left = el.style.top = ''; });
      return;
    }
    var areas = Array.prototype.slice.call(box.querySelectorAll('.net-area'));
    if (!areas.length) return;
    var sizes = areas.map(function (el) { return el.querySelectorAll('.net-leaf').length; });
    var biggest = sizes.indexOf(Math.max.apply(null, sizes));
    areas = areas.slice(biggest).concat(areas.slice(0, biggest));
    sizes = sizes.slice(biggest).concat(sizes.slice(0, biggest));

    /* Maße wie in style.css: Mitte 116 (+ Rand), Bereich 118 × 76, Projekt leafW × 120 */
    var leafW = Math.max(104, Math.min(120, Math.round(w / 9))), leafH = 120;
    var a = (w - leafW) / 2, b = 260, plan, boxes;
    do {
      b += 20;
      plan = netPositions(a, b, sizes, leafW, leafH);
      boxes = [[0, 0, 62, 62]];
      plan.forEach(function (group) {
        boxes.push([group.hub[0], group.hub[1], 59, 38]);
        group.leaves.forEach(function (p) { boxes.push([p[0], p[1], leafW / 2, leafH / 2]); });
      });
    } while (b < 900 && netCollides(boxes));
    var cx = w / 2, cy = b + leafH / 2 + 4;
    box.style.setProperty('--leaf-w', leafW + 'px');
    box.style.height = 2 * cy + 'px';
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + 2 * cy);

    function place(el, x, y) { el.style.left = x.toFixed(1) + 'px'; el.style.top = y.toFixed(1) + 'px'; }
    function xy(x, y) { return x.toFixed(1) + ' ' + y.toFixed(1); }
    var trunks = '', twigs = '';
    areas.forEach(function (area, i) {
      var type = area.getAttribute('data-group');
      var attrs = ' data-group="' + esc(type) + '"';
      var hx = cx + plan[i].hub[0], hy = cy + plan[i].hub[1];
      place(area.querySelector('.net-hub'), hx, hy);
      trunks += '<path class="trunk t-' + esc(type) + '"' + attrs + ' d="M' + xy(cx, cy) + ' L' + xy(hx, hy) + '"/>';
      Array.prototype.forEach.call(area.querySelectorAll('.net-leaf'), function (leaf, j) {
        var lx = cx + plan[i].leaves[j][0], ly = cy + plan[i].leaves[j][1];
        place(leaf, lx, ly);
        /* Kurve: verlässt den Bereich von der Mitte weg und kommt von innen beim Projekt an */
        var dist = Math.hypot(lx - hx, ly - hy);
        var hl = Math.hypot(hx - cx, hy - cy) || 1, ll = Math.hypot(lx - cx, ly - cy) || 1;
        var c1 = xy(hx + (hx - cx) / hl * dist * 0.28, hy + (hy - cy) / hl * dist * 0.28);
        var c2 = xy(lx - (lx - cx) / ll * dist * 0.35, ly - (ly - cy) / ll * dist * 0.35);
        twigs += '<path class="t-' + esc(type) + (leaf.classList.contains('is-wip') ? ' is-wip' : '') + '"' + attrs + ' d="M' + xy(hx, hy) + ' C' + c1 + ' ' + c2 + ' ' + xy(lx, ly) + '"/>';
      });
    });
    svg.innerHTML = twigs + trunks;
    applyNet();
  }

  /* Projekte eines Bereichs sind nur sichtbar, solange darauf gezeigt wird oder er per Klick offen gehalten wird */
  function applyNet() {
    $('#net').querySelectorAll('[data-group]').forEach(function (el) {
      var group = el.getAttribute('data-group');
      var pinned = !!state.netPinned[group];
      el.classList.toggle('open', pinned || netHover === group);
      el.classList.toggle('pinned', pinned);
      var hub = el.querySelector('.net-hub');
      if (hub) hub.setAttribute('aria-expanded', String(pinned || netHover === group));
    });
  }
  function hoverNet(group, delay) {
    clearTimeout(netTimer);
    if (group === netHover) return;
    if (!delay) { netHover = group; applyNet(); return; }
    netTimer = setTimeout(function () { netHover = group; applyNet(); }, delay);
  }
  function toggleNet(group) {
    clearTimeout(netTimer);
    if (state.netPinned[group]) { delete state.netPinned[group]; netHover = null; }
    else state.netPinned[group] = true;
    applyNet();
  }
  function groupOf(target) {
    var hit = target.closest('.net-hub, .net-leaf');
    return hit ? hit.closest('[data-group]').getAttribute('data-group') : null;
  }
  function bindNet() {
    var box = $('#net');
    /* Maus und Stift: Zeigen öffnet. Über freier Fläche bleibt der Bereich offen, damit man die Projekte erreicht.
       Auf Touch-Geräten öffnet nur das Antippen. */
    box.addEventListener('pointerover', function (e) {
      if (e.pointerType === 'touch') return;
      var group = groupOf(e.target);
      if (group) hoverNet(group, netHover && netHover !== group ? 120 : 0);
      else clearTimeout(netTimer);
    });
    box.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') hoverNet(null, 250); });
    box.addEventListener('focusin', function (e) {
      var group = groupOf(e.target);
      if (group && e.target.matches(':focus-visible')) hoverNet(group);
    });
    box.addEventListener('focusout', function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) hoverNet(null); });
    if ('ResizeObserver' in window) new ResizeObserver(function () { requestAnimationFrame(layoutNet); }).observe(box);
    else window.addEventListener('resize', layoutNet);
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
    h += tagList(p, 'd-tags');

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

  /* ---------- Einblend-Animation ---------- */
  var io = null;
  function observeReveal(root) {
    var els = (root || document).querySelectorAll('.card, .reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    }
    els.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
  }

  /* ---------- Start ---------- */
  function renderAll() {
    if (!data) return;
    renderStats();
    renderFilters();
    renderGrid();
    renderTimeline();
    renderNet();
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
      var ft = e.target.closest('[data-ftype]');
      if (ft) { state.type = ft.getAttribute('data-ftype'); update(); return; }
      var fs = e.target.closest('[data-fstatus]');
      if (fs) { state.status = fs.getAttribute('data-fstatus'); update(); return; }
      var ftag = e.target.closest('[data-ftag]');
      if (ftag) { toggleTag(ftag.getAttribute('data-ftag')); update(); return; }
      var tgl = e.target.closest('[data-tags-toggle]');
      if (tgl) { state.tagsOpen = !state.tagsOpen; renderFilters(); return; }
      var cm = e.target.closest('[data-cards-more]');
      if (cm) { showMore(cm.getAttribute('data-cards-more')); return; }
      var cl = e.target.closest('[data-cards-less]');
      if (cl) { showLess(cl.getAttribute('data-cards-less'), cl); return; }
      var nr = e.target.closest('[data-net-rest]');
      if (nr) { showInList(nr.getAttribute('data-net-rest'), 'all'); return; }
      var tag = e.target.closest('[data-tag]');
      if (tag) {
        toggleTag(tag.getAttribute('data-tag'));
        var fromDrawer = drawer && drawer.contains(tag);
        if (fromDrawer) drawer.close();
        update();
        if (fromDrawer) $('#loesungen').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      var area = e.target.closest('[data-area]');
      if (area) { toggleNet(area.getAttribute('data-area')); return; }
      var node = e.target.closest('[data-tl-node]');
      if (node) { selectNode(node.getAttribute('data-tl-node')); return; }
      var note = e.target.closest('[data-tl-note]');
      if (note) { openChange(note.getAttribute('data-tl-note')); return; }
      if (e.target.closest('[data-tl-close]')) { closePanel(); return; }
      var page = e.target.closest('[data-tl-page]');
      if (page) { turnPage(+page.getAttribute('data-tl-page')); return; }
      var tlf = e.target.closest('[data-tl-type], [data-tl-status]');
      if (tlf) { pickTimelineFilter(tlf); return; }
      var tlr = e.target.closest('[data-tl-rows]');
      if (tlr) { moreRows(tlr); return; }
      if (e.target.closest('[data-tl-all]')) { state.tlAll = !state.tlAll; renderPanel(); $('[data-tl-all]').focus({ preventScroll: true }); return; }
      var st = e.target.closest('[data-stat]');
      if (st) showInList('all', st.getAttribute('data-stat'));
    });
    bindNet();
    bindTimeline();
    $('#search').addEventListener('input', function (e) { state.q = e.target.value.trim(); update(); });
    $('#tl-search').addEventListener('input', function (e) { state.tlQ = e.target.value.trim(); filterTimeline(); });
    $('#tl-reset').addEventListener('click', function () {
      state.tlType = 'all'; state.tlStatus = 'all'; state.tlQ = '';
      $('#tl-search').value = '';
      filterTimeline();
    });
    $('#reset-filters').addEventListener('click', function () {
      state.type = 'all'; state.status = 'all'; state.q = ''; state.tags = [];
      $('#search').value = '';
      update();
    });
    window.addEventListener('hashchange', openFromHash);
  }

  function start() {
    bind();
    observeReveal(document);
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
        buildTags();
        readUrl();
        renderAll();
        syncSupport();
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
