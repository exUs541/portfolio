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
    'tl.none': { de: 'Keine Veröffentlichung', en: 'No releases' },
    'tl.noneNow': { de: 'In diesem Monat noch keine Veröffentlichung', en: 'No release yet this month' },
    'tl.earlier': { de: '{n} frühere anzeigen', en: 'Show {n} earlier' },
    'tl.less': { de: 'Weniger anzeigen', en: 'Show less' },
    'tl.back': { de: 'Früher', en: 'Earlier' },
    'tl.forward': { de: 'Später', en: 'Later' },
    'tl.toToday': { de: 'Zu heute springen', en: 'Jump to today' },
    'hist.first': { de: 'Erste Version {v}', en: 'First version {v}' },
    'hist.firstShort': { de: 'Erste Version', en: 'First version' },
    'hist.beta': { de: 'Erste Beta', en: 'First beta' },
    'hist.update': { de: 'Update {v}', en: 'Update {v}' },
    'hist.updates': { de: '{n} Updates, bis {v}', en: '{n} updates, up to {v}' },
    'hist.firstPlusOne': { de: '{first} + {n} Update, bis {v}', en: '{first} + {n} update, up to {v}' },
    'hist.firstPlus': { de: '{first} + {n} Updates, bis {v}', en: '{first} + {n} updates, up to {v}' },
    'hist.all': { de: 'Alle {n} Einträge zeigen', en: 'Show all {n} entries' },
    'd.history': { de: 'Verlauf', en: 'History' },
    'tl.later': { de: 'Später / offen', en: 'Later / open' },
    'tl.laterSub': { de: 'Noch ohne festen Termin', en: 'No fixed date yet' },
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
  /* Reihenfolge = Reihenfolge der Filter und Abschnitte. Neue Art: hier + Farbe in style.css + Texte oben ergänzen. */
  var TYPES = ['vr', 'android', 'game', 'mod', 'desktop', 'extension'];
  var TYPE_ICON = { vr: 'vr', android: 'phone', game: 'gamepad', mod: 'gamepad', desktop: 'monitor', extension: 'puzzle' };
  var TAGS_COLLAPSED = 8;
  var LIVE_COLLAPSED = 8; /* so viele Kacheln zeigt „Heute verfügbar“ vor „Mehr anzeigen“ */
  var IS_EDGE = /\bEdg(e|A|iOS)?\//.test(navigator.userAgent || '');
  var state = { type: 'all', status: 'all', q: '', tags: [], tagsOpen: false, liveOpen: false, netPinned: {}, tlOpen: {} };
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
    var parts = [p.name, p.id];
    ['type.', 'f.'].forEach(function (pre) { if (S[pre + p.type]) parts.push(S[pre + p.type].de, S[pre + p.type].en); });
    ['tagline', 'description'].forEach(function (k) { parts.push(p[k] && p[k].de, p[k] && p[k].en); });
    ['tags', 'features', 'platforms'].forEach(function (k) {
      if (p[k]) { parts = parts.concat(p[k].de || [], p[k].en || []); }
    });
    return parts.join(' ').toLowerCase();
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

  /* Kacheln einer Gruppe in einem Raster: gleiche Arten stehen beieinander (Reihenfolge der Arten, dann Reihenfolge in projects.json) */
  function gridOf(list, cardFn, gridCls) {
    var sorted = list.slice().sort(function (a, b) {
      var ia = TYPES.indexOf(a.type), ib = TYPES.indexOf(b.type);
      return ((ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)) || ((a.order || 0) - (b.order || 0));
    });
    return '<div class="grid ' + gridCls + '">' + sorted.map(cardFn).join('') + '</div>';
  }

  /* „Heute verfügbar“: zugeklappt nur die ersten Kacheln. Blendet nur ein und aus (kein neues Rendern), damit der Fokus auf dem Button bleibt. */
  function syncLiveLimit() {
    var btn = $('[data-live-toggle]');
    if (!btn) return;
    document.querySelectorAll('#results .grid-sm > .card').forEach(function (card, i) {
      card.hidden = !state.liveOpen && i >= LIVE_COLLAPSED;
    });
    btn.setAttribute('aria-expanded', state.liveOpen);
    btn.innerHTML = '<span>' + esc(s(state.liveOpen ? 'live.less' : 'live.more')) + '</span>' + icon(state.liveOpen ? 'chevron-up' : 'chevron-down');
  }
  function toggleLive(btn) {
    var before = btn.getBoundingClientRect().top;
    state.liveOpen = !state.liveOpen;
    syncLiveLimit();
    /* Beim Zuklappen rutscht die Seite nach oben: Button an derselben Stelle halten */
    if (!state.liveOpen) window.scrollBy({ top: btn.getBoundingClientRect().top - before, behavior: 'instant' });
  }

  var firstRender = true;
  function renderGrid() {
    var list = projects.filter(function (p) { return matches(p); });
    var works = list.filter(function (p) { return p.status !== 'live'; });
    var live = list.filter(function (p) { return p.status === 'live'; });
    var html = '';
    if (works.length) {
      html += '<section class="group" aria-labelledby="g-works"><div class="group-head"><h3 id="g-works">' + esc(s('g.works.t')) + '</h3><p>' + esc(s('g.works.d')) + '</p></div>' +
        gridOf(works, cardLarge, 'grid-lg') + '</section>';
    }
    if (live.length) {
      html += '<section class="group" aria-labelledby="g-live"><div class="group-head"><h3 id="g-live">' + esc(s('g.live.t')) + '</h3><p>' + esc(s('g.live.d')) + '</p></div>' +
        gridOf(live, cardSmall, 'grid-sm') +
        (live.length > LIVE_COLLAPSED ? '<div class="show-more"><button type="button" class="btn btn-ghost" data-live-toggle></button></div>' : '') +
        '</section>';
    }
    if (!list.length) {
      html = '<div class="empty"><p><strong>' + esc(s('empty.t')) + '</strong></p><p>' + esc(s('empty.d')) + '</p></div>';
    }
    var box = $('#results');
    box.innerHTML = html;
    syncLiveLimit();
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
      html += '<li><a class="stat stat-next" href="#zeitplan"><b>' + esc(next.label) + '</b><span>' + esc(s('stat.next')) + ' · ' + esc(next.names.join(', ')) + '</span></a></li>';
    }
    $('#hero-stats').innerHTML = html;
  }

  /* ---------- Zeitstrahl: Verlauf aus history.json, dann Heute und die Termine aus projects.json ---------- */
  var TL_VISIBLE = 5; /* so viele Einträge zeigt ein Monat vor „frühere anzeigen“ */

  function toDate(iso) { var d = iso.split('-'); return new Date(+d[0], +d[1] - 1, +d[2] || 1); }
  function fmt(date, opts) { return date.toLocaleDateString(X.lang === 'de' ? 'de-DE' : 'en-GB', opts); }
  function shortDate(iso) { return fmt(toDate(iso), { day: 'numeric', month: 'short' }); }
  function monthKey(date) { return date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2); }
  function dateSpan(from, to) {
    if (from === to) return shortDate(to);
    return toDate(from).getDate() + (X.lang === 'de' ? '.' : '') + '–' + shortDate(to);
  }
  function eventLabel(ev) {
    if (ev.kind !== 'first') return s('hist.update', { v: ev.version });
    return ev.version ? s('hist.first', { v: ev.version }) : s('hist.beta');
  }
  /* Mehrere Einträge eines Projekts im selben Monat werden zu einer Zeile zusammengefasst */
  function monthSummary(list) {
    var last = list[list.length - 1];
    if (list.length === 1) return eventLabel(last);
    if (list[0].kind !== 'first') return s('hist.updates', { n: list.length, v: last.version });
    var more = list.length - 1;
    return s(more === 1 ? 'hist.firstPlusOne' : 'hist.firstPlus', { first: list[0].version ? s('hist.firstShort') : s('hist.beta'), n: more, v: last.version });
  }

  function tlItem(p, text, when, cls) {
    return '<li><button type="button" class="tl-item' + cls + '" data-open="' + esc(p.id) + '">' + projectIcon(p) +
      '<span><b>' + esc(p.name) + '</b><small>' + esc(text) + '</small>' + (when ? '<small class="tl-when">' + esc(when) + '</small>' : '') + '</span></button></li>';
  }

  function monthColumn(key, today) {
    var isNow = key === monthKey(today);
    var byProject = {};
    events.forEach(function (ev) {
      if (ev.date.slice(0, 7) === key && byId(ev.project)) (byProject[ev.project] = byProject[ev.project] || []).push(ev);
    });
    var rows = Object.keys(byProject).map(function (id) { var list = byProject[id]; return { p: byId(id), list: list, last: list[list.length - 1].date }; })
      .sort(function (a, b) { return a.last.localeCompare(b.last) || a.p.name.localeCompare(b.p.name); });
    var open = !!state.tlOpen[key];
    var hidden = Math.max(0, rows.length - TL_VISIBLE);
    var items = rows.slice(open ? 0 : hidden).map(function (r) {
      return tlItem(r.p, monthSummary(r.list), dateSpan(r.list[0].date, r.last), r.list[0].kind === 'first' ? ' is-first' : '');
    }).join('');
    var more = hidden ? '<button type="button" class="tl-more" data-tl-more="' + key + '" aria-expanded="' + open + '">' + esc(open ? s('tl.less') : s('tl.earlier', { n: hidden })) + '</button>' : '';
    var date = toDate(key);
    var title = isNow ? s('tl.now') : fmt(date, { month: 'long' });
    var sub = isNow ? fmt(today, { day: 'numeric', month: 'long', year: 'numeric' }) : String(date.getFullYear());
    var body = rows.length ? more + '<ul class="tl-list">' + items + '</ul>' : '<p class="tl-none">' + esc(isNow ? s('tl.noneNow') : s('tl.none')) + '</p>';
    return { cls: isNow ? 'now' : 'past' + (rows.length ? '' : ' tl-quiet'), title: title, sub: sub, body: body };
  }

  function renderTimeline() {
    var today = new Date();
    var cols = [];
    var cursor = events.length ? toDate(events[0].date.slice(0, 7)) : new Date(today.getFullYear(), today.getMonth(), 1);
    while (monthKey(cursor) <= monthKey(today)) {
      cols.push(monthColumn(monthKey(cursor), today));
      cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
    }
    var quarters = {};
    var open = [];
    projects.forEach(function (p) {
      var e = parseEta(p.eta);
      if (!e) return;
      if (e.kind === 'open') { open.push(p); return; }
      (quarters[e.key] = quarters[e.key] || { e: e, items: [] }).items.push(p);
    });
    function planned(items, text) { return '<ul class="tl-list">' + items.map(function (p) { return tlItem(p, text(p), '', ' is-planned'); }).join('') + '</ul>'; }
    Object.keys(quarters).sort().forEach(function (k) {
      var q = quarters[k];
      cols.push({ cls: 'future', title: etaLabel(q.e), sub: etaRange(q.e), body: planned(q.items, function (p) { return pick(p.etaWhat); }) });
    });
    if (open.length) cols.push({ cls: 'future tl-later', title: s('tl.later'), sub: s('tl.laterSub'), body: planned(open, function (p) { return s('status.' + p.status); }) });
    var box = $('#timeline');
    box.setAttribute('aria-label', s('tl.label'));
    box.innerHTML = cols.map(function (c) {
      return '<li class="tl-col tl-' + c.cls + '"><span class="tl-node" aria-hidden="true"></span><h3>' + esc(c.title) + '</h3><p class="tl-sub">' + esc(c.sub) + '</p>' + c.body + '</li>';
    }).join('');
    document.querySelectorAll('[data-tl-step]').forEach(function (btn) {
      var step = btn.getAttribute('data-tl-step');
      var label = s(step === '-1' ? 'tl.back' : step === '1' ? 'tl.forward' : 'tl.toToday');
      btn.setAttribute('aria-label', label);
      btn.title = label;
      if (step === '0') btn.textContent = s('tl.now');
    });
    syncSteps();
  }

  /* Ausgangslage: der Vormonat steht links, daneben Heute und die Zukunft */
  function showToday(smooth) {
    var scroller = $('#tl-scroll');
    var now = $('.tl-now', scroller);
    if (!now) return;
    var first = now.previousElementSibling || now;
    scroller.scrollTo({ left: first.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    syncSteps();
  }
  function syncSteps() {
    var sc = $('#tl-scroll');
    $('[data-tl-step="-1"]').disabled = sc.scrollLeft <= 7;
    $('[data-tl-step="1"]').disabled = sc.scrollLeft >= sc.scrollWidth - sc.clientWidth - 7;
  }
  function stepTimeline(step) {
    if (!step) { showToday(true); return; }
    var sc = $('#tl-scroll');
    sc.scrollBy({ left: step * Math.max(240, sc.clientWidth * 0.7), behavior: 'smooth' });
  }
  function toggleMonth(month) {
    state.tlOpen[month] = !state.tlOpen[month];
    var left = $('#tl-scroll').scrollLeft;
    renderTimeline();
    $('#tl-scroll').scrollLeft = left;
    $('[data-tl-more="' + month + '"]').focus({ preventScroll: true });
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

  function renderNet() {
    var box = $('#net');
    var html = '<svg class="net-lines" aria-hidden="true" focusable="false"></svg>' +
      '<div class="net-core">exUs<span>541</span></div><ul class="net-areas">';
    presentTypes().forEach(function (t) {
      var items = projects.filter(function (p) { return p.type === t; });
      var label = areaLabel(t);
      var hint = esc(s(items.length === 1 ? 'net.area.one' : 'net.area.many', { name: label, n: items.length }));
      html += '<li class="net-area t-' + esc(t) + '" data-group="' + esc(t) + '">' +
        '<button type="button" class="net-hub" data-area="' + esc(t) + '" title="' + hint + '" aria-label="' + hint + '" aria-expanded="false">' + icon(typeIcon(t)) + '<span>' + esc(label) + '</span><em>' + items.length + '</em></button>' +
        '<ul class="net-leaves">' + items.map(function (p) {
          var tip = esc(p.name + ' · ' + s('status.' + p.status));
          return '<li><button type="button" class="net-leaf' + (p.status === 'live' ? '' : ' is-wip') + '" data-open="' + esc(p.id) + '" title="' + tip + '" aria-label="' + tip + '">' +
            projectIcon(p) + '<span class="net-name">' + esc(p.name) + '</span></button></li>';
        }).join('') + '</ul></li>';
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

    h += '<section class="d-block"><h3>' + esc(s('d.where')) + '</h3><div class="where">' +
      availOrdered(p).map(function (a, i) {
        if (a.url) return '<a class="btn ' + (i === 0 ? 'btn-dark' : 'btn-ghost') + '" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' + icon(KIND_ICON[a.kind] || 'globe') + '<span>' + esc(pick(a.label)) + '</span>' + icon('arrow-up-right', 'i-sm') + '</a>';
        return '<span class="where-soon">' + icon(KIND_ICON[a.kind] || 'clock') + '<span>' + esc(pick(a.label)) + (a.kind !== 'soon' ? ' · ' + esc(s('soon')) : '') + '</span></span>';
      }).join('') + '</div></section>';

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

    drawer.innerHTML = h;
    drawer.dataset.pid = id;
    if (!drawer.open) {
      drawer.showModal();
      document.documentElement.classList.add('no-scroll');
    }
    var sc = $('.drawer-scroll', drawer);
    if (sc) sc.scrollTop = 0;
    if (!silent) {
      try { history.replaceState(null, '', location.pathname + location.search + '#projekt-' + id); } catch (e) { /* ignorieren */ }
    }
  }
  function onDrawerClosed() {
    document.documentElement.classList.remove('no-scroll');
    drawer.dataset.pid = '';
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
    showToday();
    renderNet();
    var d = $('#drawer');
    if (d && d.open && d.dataset.pid) openProject(d.dataset.pid, true);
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
      var lt = e.target.closest('[data-live-toggle]');
      if (lt) { toggleLive(lt); return; }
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
      var step = e.target.closest('[data-tl-step]');
      if (step) { stepTimeline(+step.getAttribute('data-tl-step')); return; }
      var month = e.target.closest('[data-tl-more]');
      if (month) { toggleMonth(month.getAttribute('data-tl-more')); return; }
      var st = e.target.closest('[data-stat]');
      if (st) showInList('all', st.getAttribute('data-stat'));
    });
    bindNet();
    $('#tl-scroll').addEventListener('scroll', syncSteps, { passive: true });
    window.addEventListener('resize', syncSteps);
    $('#search').addEventListener('input', function (e) { state.q = e.target.value.trim(); update(); });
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
    /* Ohne Verlauf bleibt die Seite nutzbar: der Zeitstrahl zeigt dann nur Heute und die Termine */
    Promise.all([load('projects.json'), load('history.json').catch(function () { return { events: [] }; })])
      .then(function (loaded) {
        var json = loaded[0];
        events = (loaded[1].events || []).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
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
