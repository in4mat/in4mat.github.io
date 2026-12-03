/*
 * in4mat.github.io — Concept, design, implementation & deployment: in4mat
 * Copyright (c) 2026 in4mat. All rights reserved. See LICENSE.
 */
(function (root) {
  'use strict';

  var SKINS = [
    ['crt', 'CRT Green', '#060a06'],
    ['sunset', 'Sunset', '#170a2b'],
    ['violet', 'Violet', '#12061c'],
    ['carapace', 'Carapace', '#100d09'],
    ['amber', 'Amber', '#120c05'],
    ['parchment', 'Parchment', '#d9cfb8']
  ];

  var MODES = ['engineer', 'recruiter', 'rpg'];
  var STORAGE_KEY = 'in4mat-term-v2';
  var SESSION_BOOT_KEY = 'in4mat-booted-v1';

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function asciiBar(value, max, width) {
    var w = width || 10;
    var safeMax = max > 0 ? max : 5;
    var clamped = Math.max(0, Math.min(safeMax, Number(value) || 0));
    var filled = Math.round((clamped / safeMax) * w);
    var empty = Math.max(0, w - filled);
    return '<span class="mt"><span class="fl">' + '█'.repeat(filled) + '</span>' +
      '<span class="em">' + '░'.repeat(empty) + '</span> ' + clamped + '/' + safeMax + '</span>';
  }

  function modeText(obj, mode) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[mode] || obj.engineer || obj.recruiter || '';
  }

  function badgeClass(status) {
    var s = String(status || '').toUpperCase();
    if (s === 'SHIPPED') return 'shipped';
    if (s.indexOf('BETA') !== -1 || s === 'ACTIVE') return 'beta';
    if (s === 'PRIVATE') return 'private';
    return 'rd';
  }

  function viewToHash(to) {
    if (!to || to === 'boot' || to === 'overview') return '#overview';
    if (to === 'plain') return '#brief';
    if (to.indexOf('d:') === 0) return '#module/' + encodeURIComponent(to.slice(2));
    return '#' + to;
  }

  function hashToView(hash, dossier) {
    var raw = String(hash || '').replace(/^#/, '').trim();
    if (!raw || raw === 'overview') return 'overview';
    if (raw === 'brief' || raw === 'plain') return 'plain';
    var valid = ['skills', 'missions', 'loadout', 'strengths', 'comms', 'career', 'sim', 'search', 'help'];
    if (valid.indexOf(raw) !== -1) return raw;
    if (raw.indexOf('module/') === 0) {
      var id = decodeURIComponent(raw.slice(7));
      var exists = dossier && (dossier.domains || []).some(function (d) { return d.id === id; });
      return exists ? 'd:' + id : 'overview';
    }
    return 'overview';
  }

  function searchDossier(dossier, query) {
    var q = String(query || '').trim().toLowerCase();
    var egg = null;
    if (dossier.easterEggs && Object.prototype.hasOwnProperty.call(dossier.easterEggs, q)) {
      egg = { cmd: q, text: dossier.easterEggs[q] };
    }
    if (q.length < 2) {
      return { egg: egg, hits: [] };
    }

    var hits = [];
    function pushHit(tag, target, text) {
      if (hits.length >= 40) return;
      if (String(text).toLowerCase().indexOf(q) !== -1) {
        hits.push({ tag: tag, target: target, text: String(text).slice(0, 175) });
      }
    }

    (dossier.domains || []).forEach(function (d) {
      pushHit('MODULE ' + d.code, 'd:' + d.id, d.name + ' — ' + d.summary.engineer + ' ' + d.summary.recruiter);
      if (d.diagramTitle) {
        pushHit('MODULE ' + d.code, 'd:' + d.id, 'Diagram: ' + d.diagramTitle);
      }
      (d.highlights || []).forEach(function (h) {
        pushHit('MODULE ' + d.code, 'd:' + d.id, d.name + ': ' + h);
      });
      (d.specs || []).forEach(function (sp) {
        pushHit('MODULE ' + d.code, 'd:' + d.id, sp[0] + ': ' + sp[1]);
      });
    });

    (dossier.skills || []).forEach(function (cat) {
      (cat.items || []).forEach(function (it) {
        pushHit('1 SKILLS', 'skills', cat.category + ' · ' + it.name + ' — ' + it.note);
      });
    });

    (dossier.missions || []).forEach(function (m) {
      pushHit('2 MISSIONS', 'missions',
        m.title + ' [' + m.status + '] · ' + m.stack + ' · ' + m.problem + ' · ' + m.approach + ' · ' + m.outcome
      );
    });

    (dossier.loadout || []).forEach(function (l) {
      pushHit('3 LOADOUT', 'loadout', l.slot + ': ' + l.value);
    });

    (dossier.strengths || []).forEach(function (st) {
      pushHit('4 STRENGTHS', 'strengths', st.title + ' — ' + st.engineer + ' ' + st.recruiter);
    });

    (dossier.edges || []).forEach(function (ed) {
      pushHit('4 EDGES', 'strengths', ed.title + ' — ' + ed.detail);
    });

    if (dossier.comms) {
      Object.keys(dossier.comms).forEach(function (k) {
        if (k === 'linkedin') {
          pushHit('C CAREER', 'career', 'LinkedIn / Career Timeline — press [C] (1984 CRT rules apply)');
          return;
        }
        pushHit('5 COMMS', 'comms', k.toUpperCase() + ': ' + dossier.comms[k]);
      });
    }

    return { egg: egg, hits: hits };
  }

  function scoreSimulator(dossier, answers) {
    var scenarios = (dossier.simulator && dossier.simulator.scenarios) || [];
    var aligned = 0;
    var answered = 0;
    var breakdown = [];
    scenarios.forEach(function (sc, idx) {
      var pickKey = answers[idx];
      if (!pickKey) return;
      answered += 1;
      var chosen = sc.options.filter(function (o) { return o.key === pickKey; })[0];
      var isAligned = pickKey === sc.defaultCall;
      if (isAligned) aligned += 1;
      breakdown.push({
        domain: sc.domain,
        title: sc.title,
        pickKey: pickKey,
        tag: chosen ? chosen.tag : '',
        defaultCall: sc.defaultCall,
        aligned: isAligned
      });
    });

    var summary;
    if (aligned === scenarios.length) {
      summary = '4/4 aligned with IN4MAT\'s default engineering calls — we share the same bias toward IaC baselines, structural risk triage, and defense-in-depth boundaries.';
    } else if (aligned >= 2) {
      summary = aligned + '/' + scenarios.length + ' aligned with IN4MAT\'s defaults — healthy overlap with distinct instincts on speed vs upfront platform investment.';
    } else {
      summary = aligned + '/' + scenarios.length + ' aligned with IN4MAT\'s defaults — different architectural priorities! That contrast is usually where the best design reviews happen.';
    }

    return {
      aligned: aligned,
      answered: answered,
      total: scenarios.length,
      summary: summary,
      breakdown: breakdown
    };
  }

  var API = {
    SKINS: SKINS,
    MODES: MODES,
    esc: esc,
    asciiBar: asciiBar,
    modeText: modeText,
    badgeClass: badgeClass,
    viewToHash: viewToHash,
    hashToView: hashToView,
    searchDossier: searchDossier,
    scoreSimulator: scoreSimulator
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }

  if (typeof document === 'undefined') {
    return;
  }

  var D = root.IN4MAT_DOSSIER;
  if (!D) {
    return;
  }

  var view = document.getElementById('view');
  var bar = document.getElementById('bar');
  var fk = document.getElementById('fk');
  var screen = document.getElementById('screen');
  var skinBtn = document.getElementById('skinBtn');
  var modeBtn = document.getElementById('modeBtn');
  var degaussBtn = document.getElementById('degaussBtn');
  var pwrBtn = document.getElementById('pwrBtn');
  var toastEl = document.getElementById('toast');
  var standbyEl = document.getElementById('standby');
  var standbyMsg = document.getElementById('standbyMsg');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  var cur = 'overview';
  var mode = 'engineer';
  var job = 0;
  var poweredOff = false;
  var toastTimer = 0;
  var degaussTimer = 0;
  var fridayTimers = [];
  var simState = { step: 0, answers: [], lastPick: null, done: false };
  var serialState = { hex: null, serial: null };
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function savePref(suffix, val) {
    try { localStorage.setItem(STORAGE_KEY + '-' + suffix, val); } catch (e) { /* ignore */ }
  }

  function loadPref(suffix) {
    try { return localStorage.getItem(STORAGE_KEY + '-' + suffix); } catch (e) { return null; }
  }

  function hasSessionBooted() {
    try { return sessionStorage.getItem(SESSION_BOOT_KEY) === '1'; } catch (e) { return false; }
  }

  function markSessionBooted() {
    try { sessionStorage.setItem(SESSION_BOOT_KEY, '1'); } catch (e) { /* ignore */ }
  }

  function domainById(id) {
    for (var i = 0; i < D.domains.length; i++) {
      if (D.domains[i].id === id) return D.domains[i];
    }
    return D.domains[0];
  }

  function viewLabel() {
    if (cur === 'boot') return 'BOOT';
    if (cur === 'overview') return 'OVERVIEW';
    if (cur === 'skills') return '1 SKILLS';
    if (cur === 'missions') return '2 MISSIONS';
    if (cur === 'loadout') return '3 LOADOUT';
    if (cur === 'strengths') return '4 STRENGTHS';
    if (cur === 'comms') return '5 COMMS';
    if (cur === 'career') return 'C ERR 0x00CV';
    if (cur === 'sim') return 'G DILEMMAS';
    if (cur === 'search') return '/ SEARCH';
    if (cur === 'plain') return 'P BRIEF';
    if (cur === 'help') return '? HELP';
    if (cur.indexOf('d:') === 0) return 'MODULE ' + domainById(cur.slice(2)).code;
    return cur.toUpperCase();
  }

  function renderChrome() {
    var snTag = 'SN: 0x' + (serialState.hex || '----');
    bar.innerHTML =
      '<span>' + esc(D.meta.displayName) + ' · ' + esc(viewLabel()) + ' · [' + esc(mode.toUpperCase()) + ']</span>' +
      '<span>' + esc(D.meta.statusBadge) + ' · ' + esc(snTag) + ' · v' + esc(D.meta.version) + '</span>';

    var navItems = [
      ['M', 'OVERVIEW', 'overview'],
      ['1', 'SKILLS', 'skills'],
      ['2', 'MISSIONS', 'missions'],
      ['3', 'LOADOUT', 'loadout'],
      ['4', 'STRENGTHS', 'strengths'],
      ['5', 'COMMS', 'comms'],
      ['C', 'CAREER', 'career'],
      ['G', 'PLAY', 'sim'],
      ['/', 'SEARCH', 'search'],
      ['P', 'BRIEF', 'plain'],
      ['?', 'HELP', 'help']
    ];

    fk.innerHTML = navItems.map(function (it) {
      var active = (cur === it[2]) || (it[2] === 'overview' && cur.indexOf('d:') === 0);
      return '<button type="button" data-go="' + it[2] + '"' +
        (active ? ' aria-current="true"' : '') + '><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span></button>';
    }).join('');

    var activeBtn = fk.querySelector('[aria-current="true"]');
    if (activeBtn && activeBtn.scrollIntoView) {
      activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function renderModeStrip() {
    var modeMeta = D.modes.filter(function (m) { return m.id === mode; })[0] || D.modes[0];
    return '<div class="mode-strip">' +
      '<span class="dim">VIEW MODE [V]:</span>' +
      '<div class="mode-pills">' +
      D.modes.map(function (m) {
        return '<button type="button" class="pill" data-mode="' + esc(m.id) + '" aria-pressed="' + (m.id === mode ? 'true' : 'false') + '">' + esc(m.label) + '</button>';
      }).join('') +
      '</div>' +
      '<span class="dim">' + esc(modeMeta.hint) + '</span>' +
      '</div>';
  }

  function vBoot(cold) {
    var lines = D.domains.map(function (d) {
      var pad = (d.id + ' .....................').slice(0, 22);
      return '<p>  ' + esc(pad) + ' <span class="ok">[ONLINE]</span></p>';
    }).join('');
    var coldNote = cold
      ? '<p class="warn">COLD BOOT RECOVERY: CHECKING BACKUPS... <span class="ok">[12-MO RETENTION OK]</span> · BLAMING DNS... <span class="dim">[SKIPPED]</span></p>'
      : '';
    return '<p class="ok">IN4MAT-OS v' + esc(D.meta.version) + ' // ENGINEERING CONSOLE</p>' +
      coldNote +
      '<p>Initializing core subsystems...</p>' +
      lines +
      '<p>Profile build: <strong>' + esc(D.meta.updated) + '</strong> · Mode: <strong>' + esc(mode.toUpperCase()) + '</strong></p>' +
      '<p class="dim">Press any key or click to enter console.</p>';
  }

  function vOverview() {
    var h = renderModeStrip();
    h += '<p><strong>' + esc(D.meta.displayName) + '</strong> — ' + esc(D.meta.headline || '') + '</p>';
    h += '<p>' + esc(modeText(D.meta.tagline, mode)) + '</p>';
    h += '<button type="button" class="banner" data-go="missions"><span><b>▲ LIVE</b> ' +
      esc(modeText(D.meta.banner, mode)) + '</span><span class="dim">[2] MISSIONS &amp; REPOS →</span></button>';

    h += '<div class="hint">Four core domains online. Select a module (Arrow keys + Enter, or click) to inspect details and ASCII architecture diagrams.</div>';

    h += '<div class="cards">';
    D.domains.forEach(function (d) {
      h += '<button type="button" class="card" data-go="d:' + esc(d.id) + '">' +
        '<span class="sn">' + esc(d.name) + '</span>' +
        '<span class="hull" aria-hidden="true">' + esc(d.hull) + '</span>' +
        (mode === 'rpg' ? '<span class="accent">Class: ' + esc(d.rpgClass) + '</span>' : '') +
        '<span>' + esc(modeText(d.summary, mode)) + '</span>' +
        d.meters.map(function (m) {
          return '<span class="meta-row"><span class="dim">' + esc(m.label) + '</span>' + asciiBar(m.value, m.max, 10) + '</span>';
        }).join('') +
        '<span class="go">[Enter] inspect ' + esc(d.code) + '</span>' +
        '</button>';
    });
    h += '</div>';

    h += '<p class="dim">Operator: <strong>' + esc(D.meta.handle) + '</strong> · Direct contact under [5] COMMS · Career timeline under [C] CAREER · Shortcuts: [?]</p>';
    return h;
  }

  function vDomain(id) {
    var d = domainById(id);
    var idx = D.domains.indexOf(d);
    var prev = D.domains[(idx - 1 + D.domains.length) % D.domains.length];
    var next = D.domains[(idx + 1) % D.domains.length];

    var h = '<h2>MODULE ' + esc(d.code) + ' // ' + esc(d.name) + '</h2>';
    h += '<pre aria-hidden="true">' + esc(d.hull) + '</pre>';
    if (mode === 'rpg') {
      h += '<p class="accent"><strong>RPG Class:</strong> ' + esc(d.rpgClass) + ' · Core Rank ' + asciiBar(d.level, d.maxLevel, 10) + '</p>';
    }
    h += '<p>' + esc(modeText(d.summary, mode)) + '</p>';

    if (d.diagram) {
      h += '<h3>' + esc(d.diagramTitle || 'Architecture Diagram') + '</h3>';
      h += '<pre class="arch-diagram">' + esc(d.diagram) + '</pre>';
    }

    h += '<h3>Telemetry & Proficiency</h3>';
    h += '<dl class="kv">' + d.meters.map(function (m) {
      return '<dt>' + esc(m.label) + '</dt><dd>' + asciiBar(m.value, m.max, 14) + '</dd>';
    }).join('') + '</dl>';

    h += '<h3>Key Capabilities</h3><ul>' + d.highlights.map(function (item) {
      return '<li>' + esc(item) + '</li>';
    }).join('') + '</ul>';

    h += '<h3>Specifications</h3><dl class="kv">' + d.specs.map(function (sp) {
      var val;
      if (sp[2]) {
        var isMail = /^mailto:/i.test(sp[2]);
        val = '<a href="' + esc(sp[2]) + '"' + (isMail ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' + esc(sp[1]) + (isMail ? ' [Request Beta ✉]' : ' ↗') + '</a>';
      } else {
        val = esc(sp[1]);
      }
      return '<dt>' + esc(sp[0]) + '</dt><dd>' + val + '</dd>';
    }).join('') + '</dl>';

    h += '<div class="actions">' +
      '<button type="button" class="btn alt" data-go="overview">[Esc] Overview</button>' +
      '<button type="button" class="btn alt" data-go="d:' + esc(prev.id) + '">[←] ' + esc(prev.name) + '</button>' +
      '<button type="button" class="btn alt" data-go="d:' + esc(next.id) + '">[→] ' + esc(next.name) + '</button>' +
      '<button type="button" class="btn" data-go="missions">[2] Missions &amp; Repos</button>' +
      '</div>';
    return h;
  }

  function vSkills() {
    var h = '<h2>1. SKILLS MATRIX // AWS · IAC · SYSTEMS · AI</h2>';
    h += '<p class="hint">Honest self-rating (1 = basics, 2 = hands-on / active study, 3 = solid daily practice, 4 = long-term core strength, 5 = deep niche specialist — deliberately reserved). Press [/] to search.</p>';
    D.skills.forEach(function (group) {
      h += '<h3>' + esc(group.category) + '</h3>';
      h += '<div class="tw"><table><thead><tr><th>Capability</th><th>Level</th><th>Scope & Notes</th></tr></thead><tbody>';
      group.items.forEach(function (it) {
        h += '<tr><td>' + esc(it.name) + '</td><td>' + asciiBar(it.level, it.max, 10) + '</td><td>' + esc(it.note) + '</td></tr>';
      });
      h += '</tbody></table></div>';
    });
    return h;
  }

  function vMissions() {
    var h = '<h2>2. MISSIONS & BUILDS</h2>';
    h += '<p class="hint">Current AI/security builds (top) and enterprise AWS/IT architecture patterns (bottom). Mode: <strong>' + esc(mode.toUpperCase()) + '</strong>.</p>';
    h += '<div class="mission-grid">';
    D.missions.forEach(function (m) {
      h += '<article class="panel mission-card">' +
        '<div class="mission-head"><span class="badge ' + badgeClass(m.status) + '">' + esc(m.status) + '</span><span class="dim">' + esc(m.domain) + '</span></div>' +
        '<h3>' + esc(m.title) + '</h3>' +
        '<p>' + esc(modeText(m.summary, mode)) + '</p>' +
        '<div class="mission-fields">' +
        '<p class="mission-field"><span class="mission-label">Problem:</span>' + esc(m.problem) + '</p>' +
        '<p class="mission-field"><span class="mission-label">Approach:</span>' + esc(m.approach) + '</p>' +
        '<p class="mission-field"><span class="mission-label">Stack:</span><code>' + esc(m.stack) + '</code></p>' +
        '<p class="mission-field"><span class="mission-label">Outcome:</span>' + esc(m.outcome) + '</p>' +
        '</div>' +
        (m.url || m.ctaHref ? '<div class="mission-links actions">' +
          (m.url ? '<a class="btn" href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">' + esc(m.urlLabel || 'Open Repository ↗') + '</a>' : '') +
          (m.ctaHref ? '<a class="btn" href="' + esc(m.ctaHref) + '">' + esc(m.ctaLabel || 'Request Access ✉') + '</a>' : '') +
          (m.ctaCopy ? '<button type="button" class="btn alt" data-copy-mission="' + esc(m.id) + '">Copy Request Template</button>' : '') +
          '</div>' : '') +
        '</article>';
    });
    h += '</div>';
    h += '<div class="actions">' +
      '<button type="button" class="btn alt" data-go="career">[C] Load Full Career Timeline &amp; Dates...</button>' +
      '</div>';
    return h;
  }

  function vLoadout() {
    var h = '<h2>3. OPERATOR LOADOUT</h2>';
    h += '<p class="hint">Daily tools, environments, and building blocks behind IN4MAT systems and prototypes.</p>';
    h += '<div class="tw"><table><thead><tr><th>Slot</th><th>Equipment & Stack</th></tr></thead><tbody>';
    D.loadout.forEach(function (row) {
      h += '<tr><td>' + esc(row.slot) + '</td><td>' + esc(row.value) + '</td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div class="actions">' +
      '<button type="button" class="btn alt" data-go="sim">[G] Architectural Dilemmas</button>' +
      '<button type="button" class="btn danger" id="fridayDeploy">[!] DEPLOY TO PROD (FRI 16:59)</button>' +
      '</div><div id="fridayOut" aria-live="polite"></div>';
    return h;
  }

  function vStrengths() {
    var h = '<h2>4. STRENGTHS & HONEST EDGES [' + esc(mode.toUpperCase()) + ' VIEW]</h2>';
    h += renderModeStrip();
    D.strengths.forEach(function (st, idx) {
      h += '<div class="panel">' +
        '<h3>0' + (idx + 1) + ' · ' + esc(st.title) + '</h3>' +
        '<p>' + esc(modeText(st, mode)) + '</p>' +
        '</div>';
    });
    if (D.edges && D.edges.length) {
      h += '<h3>Known Edges & Honest Boundaries</h3>';
      h += '<p class="hint">Being clear about what I am not makes collaboration faster and more trustworthy.</p>';
      D.edges.forEach(function (ed) {
        h += '<div class="panel">' +
          '<h3>' + esc(ed.title) + '</h3>' +
          '<p>' + esc(ed.detail) + '</p>' +
          '</div>';
      });
    }
    return h;
  }

  function vComms() {
    var c = D.comms;
    var h = '<h2>5. COMMS & AVAILABILITY</h2>';
    h += '<p class="hint">Direct channels for technical discussions, beta testing, or engineering roles.</p>';
    h += '<dl class="kv">' +
      '<dt>Operator</dt><dd><strong>' + esc(D.meta.handle) + '</strong></dd>' +
      '<dt>Status</dt><dd><span class="ok">' + esc(D.meta.statusBadge) + '</span> · ' + esc(D.meta.availability) + '</dd>' +
      '<dt>Email</dt><dd><a href="mailto:' + esc(c.email) + '"><code>' + esc(c.email) + '</code></a></dd>' +
      '<dt>GitHub</dt><dd><a href="' + esc(c.github) + '" target="_blank" rel="noopener noreferrer">' + esc(c.github) + '</a></dd>' +
      '<dt>Beta Testing</dt><dd><code>dead-drop</code> (encrypted AI agent exchange — private beta) · <a href="' + esc(D.missions[0].ctaHref) + '">Request Beta Access ✉</a></dd>' +
      '<dt>Open To</dt><dd>' + esc(c.openTo) + '</dd>' +
      '</dl>';

    h += '<div class="actions">' +
      '<button type="button" class="btn" id="copyEmail">Copy Email</button>' +
      '<button type="button" class="btn alt" data-go="career">[C] Career Timeline</button>' +
      '<button type="button" class="btn alt" data-go="plain">[P] One-Page Brief</button>' +
      '<button type="button" class="btn alt" data-go="sim">[G] Architectural Dilemmas</button>' +
      '</div><p id="copyMsg" class="dim" aria-live="polite"></p>';
    return h;
  }

  function vCareer() {
    var cleanUrl = String(D.comms.linkedin || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
    return '<h2>C. CAREER TIMELINE // SYSTEM FAULT</h2>' +
      '<div class="err-banner"><b>▲ ERROR 0x00CV</b> — MODULE <code>HR_EMPLOYMENT_HISTORY.SYS</code> NOT FOUND ON THIS MONITOR.</div>' +
      '<p>Nice try! This 14&quot; monochrome GitHub console is built for engineering focus, systems thinking, and live builds — not corporate employment tables.</p>' +
      '<p>Want the full career timeline, dates, and formal CV? <strong>Hyperlinks were not invented in 1984.</strong> Grab your phone, snap a photo of this CRT screen, and type the address below into your browser by hand:</p>' +
      '<div class="no-copy-box" title="No clicking, no copy-paste — 1984 CRT rules!">' +
      '<span class="dim">══ MANUAL ENTRY REQUIRED (NO HYPERLINK · NO COPY) ══</span>' +
      '<span class="no-copy-url">' + esc(cleanUrl) + '</span>' +
      '<span class="dim">[ CAMERA + KEYBOARD RECOMMENDED ]</span>' +
      '</div>' +
      '<p class="dim">(No hidden clickable link anywhere on this console. Real engineers type URLs uphill both ways.)</p>' +
      '<div class="actions">' +
      '<button type="button" class="btn" data-go="overview">[M] Back to Overview</button>' +
      '<button type="button" class="btn alt" data-go="sim">[G] Architectural Dilemmas</button>' +
      '<button type="button" class="btn alt" data-go="comms">[5] Direct Email / Comms</button>' +
      '</div>';
  }

  function vSim() {
    var scenarios = D.simulator.scenarios;
    var h = '<h2>G. ARCHITECTURAL DILEMMAS // TRADE-OFF SIMULATOR</h2>';

    if (simState.done) {
      var res = scoreSimulator(D, simState.answers);
      h += '<div class="panel">' +
        '<p class="ok"><strong>TRADE-OFF DEBRIEF COMPLETE</strong></p>' +
        '<h3>Alignment with IN4MAT defaults: ' + asciiBar(res.aligned, res.total, 12) + '</h3>' +
        '<p>' + esc(res.summary) + '</p>' +
        '</div>';

      h += '<h3>Decision Comparison</h3><ul>';
      res.breakdown.forEach(function (row) {
        h += '<li><strong>' + esc(row.domain) + ':</strong> You picked <code>[' + esc(row.pickKey) + '] ' + esc(row.tag) +
          '</code> · IN4MAT default: <code>[' + esc(row.defaultCall) + ']</code>' +
          (row.aligned ? ' <span class="ok">(matched)</span>' : ' <span class="dim">(different trade-off)</span>') + '</li>';
      });
      h += '</ul>';

      h += '<div class="actions">' +
        '<button type="button" class="btn" id="simReset">[R] Run Again</button>' +
        '<button type="button" class="btn alt" data-go="missions">[2] See Real Builds</button>' +
        '<button type="button" class="btn alt" data-go="comms">[5] Comms</button>' +
        '</div>';
      return h;
    }

    var sc = scenarios[simState.step];
    h += '<p class="hint">' + esc(D.simulator.intro) + '</p>';
    h += '<p>Progress: <strong>DILEMMA ' + (simState.step + 1) + '/' + scenarios.length + '</strong> · Domain: <span class="accent">' +
      esc(sc.domain) + '</span></p>';

    h += '<div class="panel"><h3>' + esc(sc.title) + '</h3><p>' + esc(sc.prompt) + '</p>';

    if (!simState.lastPick) {
      h += '<div class="choice-list">';
      sc.options.forEach(function (opt) {
        h += '<button type="button" class="choice" data-sim-pick="' + esc(opt.key) + '"><b>[' + esc(opt.key) + ']</b><span>' + esc(opt.label) + '</span></button>';
      });
      h += '</div><p class="dim">Press A, B, or C on your keyboard (or click an option). All three options are realistic — every choice carries a real cost.</p>';
    } else {
      var chosen = sc.options.filter(function (o) { return o.key === simState.lastPick; })[0];
      h += '<div class="sim-feedback">' +
        '<p><strong>Your pick [' + esc(chosen.key) + '] · ' + esc(chosen.tag) + '</strong></p>' +
        '<p><strong>Trade-off:</strong> ' + esc(chosen.tradeoff) + '</p>' +
        '<p class="in4mat-pick"><strong>IN4MAT\'s call (default [' + esc(sc.defaultCall) + ']):</strong> ' + esc(chosen.in4matNote) + '</p>' +
        '</div>' +
        '<div class="actions">' +
        '<button type="button" class="btn" id="simNext">' +
        (simState.step + 1 < scenarios.length ? '[Enter] Next Dilemma →' : '[Enter] View Trade-Off Debrief →') +
        '</button>' +
        '<button type="button" class="btn alt" id="simReset">Restart</button>' +
        '</div>';
    }
    h += '</div>';
    return h;
  }

  function vSearch() {
    return '<h2>/ SEARCH CONSOLE</h2>' +
      '<label for="q" class="dim">Type at least 2 characters (e.g. aws, dead-drop, python, podman, cdk, audit) — or hidden commands like "degauss", "dns", "bill", "rm -rf /", "secret".</label>' +
      '<input id="q" class="q" type="text" autocomplete="off" spellcheck="false" placeholder="Search systems, skills, missions, or terminal commands...">' +
      '<div id="hits"></div>';
  }

  function renderSearchResults(rawQuery) {
    var result = searchDossier(D, rawQuery);
    var out = '';
    if (result.egg) {
      out += '<div class="easter-box"><strong>⚡ TERMINAL RESPONSE [' + esc(result.egg.cmd) + ']:</strong><br>' + esc(result.egg.text) + '</div>';
    }
    if (result.hits.length) {
      out += result.hits.map(function (hit) {
        return '<button type="button" class="hit" data-go="' + esc(hit.target) + '"><b>[' + esc(hit.tag) + ']</b> ' + esc(hit.text) + '</button>';
      }).join('');
    } else if (String(rawQuery || '').trim().length >= 2 && !result.egg) {
      out += '<p class="dim">No matching records found. Try "aws", "dead-drop", "python", "podman", "cdk", or "secret".</p>';
    }
    return out;
  }

  function vPlain() {
    var c = D.comms;
    var cleanLinkedin = String(c.linkedin || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
    var briefMode = mode === 'recruiter' ? 'recruiter' : 'engineer';
    var h = '<div class="actions no-print" style="margin:0 0 .85rem">' +
      '<button type="button" class="btn" id="printBtn">Print / Save PDF</button>' +
      '<button type="button" class="btn alt" data-go="career">[C] Career Timeline</button>' +
      '<button type="button" class="btn alt" data-go="overview">[Esc] Back to CRT Console</button>' +
      '</div>';

    h += '<article class="plain-sheet">' +
      '<h2>' + esc(c.email) + '</h2>' +
      '<p><strong>' + esc(D.meta.headline) + '</strong></p>' +
      '<p>' + esc(modeText(D.meta.tagline, briefMode)) + '</p>';

    h += '<h3>Core Focus Areas</h3><ul>' + D.domains.map(function (d) {
      return '<li><strong>' + esc(d.name) + ':</strong> ' + esc(modeText(d.summary, briefMode)) + '</li>';
    }).join('') + '</ul>';

    h += '<h3>Selected Engineering Builds &amp; Outcomes</h3><ul>' + D.missions.map(function (m) {
      var repoLink = m.url
        ? ' (<a href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">GitHub repo</a>)'
        : '';
      return '<li><strong>' + esc(m.title) + '</strong>' + repoLink + ' — ' + esc(m.outcome) +
        ' <em>Stack: ' + esc(m.stack) + '.</em></li>';
    }).join('') + '</ul>';

    h += '<h3>Technical Strengths &amp; Honest Boundaries</h3><ul>' +
      D.strengths.map(function (st) { return '<li><strong>' + esc(st.title) + ':</strong> ' + esc(modeText(st, briefMode)) + '</li>'; }).join('') +
      D.edges.map(function (ed) { return '<li><strong>Boundary — ' + esc(ed.title) + ':</strong> ' + esc(ed.detail) + '</li>'; }).join('') +
      '</ul>';

    h += '<h3>Full Career History</h3>' +
      '<p>Employment timeline and formal resume are maintained on LinkedIn: <code>' + esc(cleanLinkedin) + '</code> (1984 rules apply — no hyperlinks).</p>' +
      '</article>';
    return h;
  }

  function vHelp() {
    var shortcuts = [
      ['M, Esc', 'Return to Overview (4 domain modules)'],
      ['Arrows + Enter', 'Select a domain card and inspect its details & diagrams'],
      ['← →', 'Switch between adjacent modules inside detail view'],
      ['1 – 5', 'Jump to Skills, Missions, Loadout, Strengths, Comms'],
      ['C', 'Attempt to load Full Career Timeline (1984 CRT experience)'],
      ['G', 'Launch Architectural Dilemmas (real trade-offs, A/B/C keys)'],
      ['V', 'Cycle perspective mode: Engineer / Recruiter / RPG'],
      ['T', 'Cycle 6 CRT skins & matching desk backdrops'],
      ['/', 'Search across the console (plus hidden terminal commands)'],
      ['P', 'Open clean One-Page Printable Brief'],
      ['↑ ↓, PgUp, PgDn', 'Scroll current console screen'],
      ['?', 'Show this help screen']
    ];
    return '<h2>? KEYBOARD & CONSOLE HELP</h2>' +
      '<dl class="kv">' + shortcuts.map(function (r) {
        return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>';
      }).join('') + '</dl>' +
      '<div class="service-plate">' +
      '<div class="service-plate-head"><span>FACTORY SERVICE PLATE · EST. 1984</span><span id="serviceSerial">SER. NO. ' + esc(serialState.serial || ((D.meta.serialPrefix || '00-IN4MAT-') + '----')) + '</span></div>' +
      '<dl>' +
      '<dt>MODEL</dt><dd>IN4MAT-TERM 14&quot; MONO CRT</dd>' +
      '<dt>AUTHOR</dt><dd>in4mat — concept, design, implementation &amp; deployment (All Rights Reserved)</dd>' +
      '<dt>WEIGHT</dt><dd>18.4 kg (0 KB React · 0 external JS frameworks)</dd>' +
      '<dt>BACKEND</dt><dd>Static GitHub Pages + zero-cookie edge HEX serial endpoint</dd>' +
      '<dt>TELEMETRY</dt><dd>Anonymous daily-salted visit count (HEX serial) · zero cookies or browser storage</dd>' +
      '<dt>CLOUD BILL</dt><dd>$0.00 / month (GitHub Pages + Cloudflare Workers Free)</dd>' +
      '<dt>BUILT WITH</dt><dd>Human architecture + verification-first AI workflows</dd>' +
      '<dt>WARRANTY</dt><dd>Void if deployed to production on Friday 16:59</dd>' +
      '</dl></div>';
  }

  function reveal(slow) {
    var my = ++job;
    if (cur !== 'boot' || reduce) return;
    var nodes = Array.prototype.slice.call(view.querySelectorAll('p'));
    if (!nodes.length) return;
    nodes.forEach(function (el) { el.classList.add('hid'); });
    var i = 0;
    var tick = 0;
    (function step() {
      if (my !== job) return;
      if (slow && (tick++ % 5)) {
        requestAnimationFrame(step);
        return;
      }
      nodes[i++].classList.remove('hid');
      if (i < nodes.length) requestAnimationFrame(step);
    })();
  }

  function showAll() {
    job++;
    Array.prototype.forEach.call(view.querySelectorAll('.hid'), function (el) {
      el.classList.remove('hid');
    });
  }

  function clearFridayTimers() {
    fridayTimers.forEach(clearTimeout);
    fridayTimers = [];
  }

  function showToast(msg, ms) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.hidden = false;
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, ms || 2400);
  }

  function triggerDegauss() {
    if (poweredOff) return;
    clearTimeout(degaussTimer);
    screen.classList.remove('degaussing');
    void screen.offsetWidth;
    if (!reduce) {
      screen.classList.add('degaussing');
      degaussTimer = setTimeout(function () {
        screen.classList.remove('degaussing');
      }, 1300);
    }
    showToast('⚡ DEGAUSS COMPLETE · PHOSPHOR REALIGNED', 2500);
  }

  function togglePower() {
    if (!poweredOff) {
      poweredOff = true;
      clearFridayTimers();
      if (pwrBtn) pwrBtn.classList.add('is-off');
      if (toastEl) toastEl.hidden = true;
      if (reduce) {
        standbyEl.hidden = false;
        standbyMsg.textContent = 'Nice. You just powered off production. Click the power LED (or press Enter) to cold-boot.';
        standbyMsg.classList.add('vis');
      } else {
        screen.classList.remove('crt-waking');
        screen.classList.add('crt-shutting');
        setTimeout(function () {
          if (!poweredOff) return;
          standbyEl.hidden = false;
          standbyMsg.textContent = 'Nice. You just powered off production. Click the power LED (or press Enter) to cold-boot.';
          standbyMsg.classList.remove('vis');
          setTimeout(function () {
            if (poweredOff) standbyMsg.classList.add('vis');
          }, 550);
        }, 500);
      }
      return;
    }

    poweredOff = false;
    if (pwrBtn) pwrBtn.classList.remove('is-off');
    standbyEl.hidden = true;
    standbyMsg.classList.remove('vis');
    screen.classList.remove('crt-shutting');
    if (!reduce) {
      screen.classList.add('crt-waking');
      setTimeout(function () { screen.classList.remove('crt-waking'); }, 450);
    }
    go('boot', { cold: true, skipHash: true });
    setTimeout(function () {
      if (cur === 'boot' && !poweredOff) go('overview');
    }, 2400);
  }

  function runFridayDeploy() {
    var out = document.getElementById('fridayOut');
    if (!out) return;
    clearFridayTimers();
    var lines = [
      '<p class="warn">&gt; Pushing unreviewed changes directly to prod (Friday 16:59)...</p>',
      '<p class="bad">&gt; ▲ ALERT: PAGERDUTY RINGING · AUDITORS TYPING...</p>',
      '<p class="ok">&gt; ✔ BLOCKED BY CI/CD GATE. Weekend saved. Nice try — nobody ships cowboy changes on Friday 16:59.</p>'
    ];
    if (reduce) {
      out.innerHTML = '<div class="friday-box">' + lines.join('') + '</div>';
      return;
    }
    out.innerHTML = '<div class="friday-box" id="fridayLog">' + lines[0] + '</div>';
    fridayTimers.push(setTimeout(function () {
      var box = document.getElementById('fridayLog');
      if (box) box.insertAdjacentHTML('beforeend', lines[1]);
    }, 750));
    fridayTimers.push(setTimeout(function () {
      var box = document.getElementById('fridayLog');
      if (box) box.insertAdjacentHTML('beforeend', lines[2]);
    }, 1550));
  }

  function syncHash(to) {
    if (to === 'boot') return;
    var nextHash = viewToHash(to);
    if (window.location && window.location.hash !== nextHash) {
      try {
        window.history.pushState(null, '', nextHash);
      } catch (e) {
        window.location.hash = nextHash;
      }
    }
  }

  function go(to, opts) {
    clearFridayTimers();
    cur = to;
    if (!(opts && opts.skipHash)) {
      syncHash(to);
    }
    var html = '';
    if (to === 'boot') html = vBoot(opts && opts.cold);
    else if (to === 'overview') html = vOverview();
    else if (to === 'skills') html = vSkills();
    else if (to === 'missions') html = vMissions();
    else if (to === 'loadout') html = vLoadout();
    else if (to === 'strengths') html = vStrengths();
    else if (to === 'comms') html = vComms();
    else if (to === 'career') html = vCareer();
    else if (to === 'sim') html = vSim();
    else if (to === 'search') html = vSearch();
    else if (to === 'plain') html = vPlain();
    else if (to === 'help') html = vHelp();
    else if (to.indexOf('d:') === 0) html = vDomain(to.slice(2));
    else html = vOverview();

    view.innerHTML = html;
    view.scrollTop = 0;
    renderChrome();
    if (to === 'boot') reveal(true);

    if (to === 'search') {
      var input = document.getElementById('q');
      if (input) input.focus();
    } else if (!(opts && opts.keepFocus)) {
      view.focus({ preventScroll: true });
    }
  }

  function setSkin(id) {
    var chosen = SKINS.filter(function (s) { return s[0] === id; })[0] || SKINS[0];
    document.documentElement.setAttribute('data-skin', chosen[0]);
    screen.setAttribute('data-skin', chosen[0]);
    if (themeColorMeta && chosen[2]) {
      themeColorMeta.setAttribute('content', chosen[2]);
    }
    skinBtn.textContent = 'SKIN: ' + chosen[1] + ' [T]';
    savePref('skin', chosen[0]);
  }

  function nextSkin() {
    if (poweredOff) return;
    var current = screen.getAttribute('data-skin');
    var idx = 0;
    SKINS.forEach(function (s, i) { if (s[0] === current) idx = i; });
    setSkin(SKINS[(idx + 1) % SKINS.length][0]);
  }

  function setMode(next) {
    if (MODES.indexOf(next) === -1) next = MODES[0];
    mode = next;
    modeBtn.textContent = 'MODE: ' + mode.toUpperCase() + ' [V]';
    savePref('mode', mode);
    if (cur !== 'boot') go(cur, { skipHash: true });
  }

  function nextMode() {
    if (poweredOff) return;
    var idx = MODES.indexOf(mode);
    setMode(MODES[(idx + 1) % MODES.length]);
  }

  function pickSimOption(key) {
    if (simState.done || simState.lastPick) return;
    var sc = D.simulator.scenarios[simState.step];
    if (!sc) return;
    var valid = sc.options.some(function (o) { return o.key === key; });
    if (!valid) return;
    simState.answers[simState.step] = key;
    simState.lastPick = key;
    go('sim', { skipHash: true });
  }

  function advanceSim() {
    if (!simState.lastPick) return;
    simState.lastPick = null;
    if (simState.step + 1 < D.simulator.scenarios.length) {
      simState.step += 1;
    } else {
      simState.done = true;
    }
    go('sim', { skipHash: true });
  }

  function resetSim() {
    simState = { step: 0, answers: [], lastPick: null, done: false };
    go('sim', { skipHash: true });
  }

  function copyText(text, okMsg, fallbackMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg, 2800);
      }).catch(function () {
        showToast(fallbackMsg, 3200);
      });
    } else {
      showToast(fallbackMsg, 3200);
    }
  }

  function copyMissionTemplate(id) {
    var m = D.missions.filter(function (x) { return x.id === id; })[0];
    if (!m || !m.ctaCopy) return;
    copyText(m.ctaCopy, 'Copied beta access request template to clipboard.', 'Email: ' + D.comms.email);
  }

  function copyEmail() {
    var msg = document.getElementById('copyMsg');
    var email = D.comms.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        if (msg) msg.textContent = 'Copied "' + email + '" to clipboard.';
      }).catch(function () {
        if (msg) msg.textContent = 'Copy manually: ' + email;
      });
    } else if (msg) {
      msg.textContent = 'Copy manually: ' + email;
    }
  }

  document.addEventListener('click', function (e) {
    if (poweredOff) {
      if (e.target.id === 'pwrBtn' || (standbyEl && standbyEl.contains(e.target))) {
        togglePower();
      }
      return;
    }
    if (e.target.id === 'pwrBtn') { togglePower(); return; }
    if (e.target.id === 'degaussBtn') { triggerDegauss(); return; }
    if (cur === 'boot') {
      go('overview');
      return;
    }
    var navTarget = e.target.closest && e.target.closest('[data-go]');
    if (navTarget) {
      go(navTarget.getAttribute('data-go'));
      return;
    }
    var modeTarget = e.target.closest && e.target.closest('[data-mode]');
    if (modeTarget) {
      setMode(modeTarget.getAttribute('data-mode'));
      return;
    }
    var simPick = e.target.closest && e.target.closest('[data-sim-pick]');
    if (simPick) {
      pickSimOption(simPick.getAttribute('data-sim-pick'));
      return;
    }
    var copyMissionBtn = e.target.closest && e.target.closest('[data-copy-mission]');
    if (copyMissionBtn) {
      copyMissionTemplate(copyMissionBtn.getAttribute('data-copy-mission'));
      return;
    }
    if (e.target.id === 'simNext') { advanceSim(); return; }
    if (e.target.id === 'simReset') { resetSim(); return; }
    if (e.target.id === 'copyEmail') { copyEmail(); return; }
    if (e.target.id === 'fridayDeploy') { runFridayDeploy(); return; }
    if (e.target.id === 'printBtn') { window.print(); return; }
    if (view.contains(e.target)) showAll();
  });

  skinBtn.addEventListener('click', nextSkin);
  modeBtn.addEventListener('click', nextMode);

  document.addEventListener('copy', function (e) {
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    e.preventDefault();
  });

  document.addEventListener('cut', function (e) {
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    e.preventDefault();
  });

  window.addEventListener('hashchange', function () {
    if (poweredOff) return;
    var target = hashToView(window.location.hash, D);
    if (target !== cur) {
      go(target, { skipHash: true });
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'q') {
      var val = e.target.value;
      var hitsEl = document.getElementById('hits');
      if (hitsEl) hitsEl.innerHTML = renderSearchResults(val);
      if (String(val || '').trim().toLowerCase() === 'degauss') {
        triggerDegauss();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (poweredOff) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePower();
      }
      return;
    }
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA') {
      if (e.key === 'Escape') go('overview');
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;

    if (cur === 'boot') {
      e.preventDefault();
      go('overview');
      return;
    }

    if (cur === 'sim') {
      if (!simState.done && !simState.lastPick && (k === 'a' || k === 'b' || k === 'c')) {
        e.preventDefault();
        pickSimOption(k.toUpperCase());
        return;
      }
      if (!simState.done && simState.lastPick && k === 'Enter') {
        e.preventDefault();
        advanceSim();
        return;
      }
      if (simState.done && k === 'r') {
        e.preventDefault();
        resetSim();
        return;
      }
    }

    if (k === 'm' || k === 'Escape') { e.preventDefault(); go('overview'); return; }
    if (k === '1') { go('skills'); return; }
    if (k === '2') { go('missions'); return; }
    if (k === '3') { go('loadout'); return; }
    if (k === '4') { go('strengths'); return; }
    if (k === '5') { go('comms'); return; }
    if (k === 'c') { go('career'); return; }
    if (k === 'g') { go('sim'); return; }
    if (k === '/') { e.preventDefault(); go('search'); return; }
    if (k === 'p') { go('plain'); return; }
    if (k === '?') { go('help'); return; }
    if (k === 't') { nextSkin(); return; }
    if (k === 'v') { nextMode(); return; }

    var cards = Array.prototype.slice.call(view.querySelectorAll('.card'));
    if (cur === 'overview' && cards.length && (k === 'ArrowRight' || k === 'ArrowLeft')) {
      var ci = cards.indexOf(document.activeElement);
      var delta = k === 'ArrowRight' ? 1 : -1;
      cards[(ci + delta + cards.length) % cards.length].focus();
      e.preventDefault();
      return;
    }

    if (cur.indexOf('d:') === 0 && (k === 'ArrowRight' || k === 'ArrowLeft')) {
      var ids = D.domains.map(function (d) { return d.id; });
      var di = ids.indexOf(cur.slice(2));
      var nextIdx = (di + (k === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length;
      go('d:' + ids[nextIdx]);
      return;
    }

    if (k === 'ArrowDown' || k === 'ArrowUp') {
      view.scrollTop += (k === 'ArrowDown' ? 1 : -1) * 60;
      e.preventDefault();
      return;
    }

    if (k === 'PageDown' || k === 'PageUp') {
      view.scrollTop += (k === 'PageUp' ? -1 : 1) * view.clientHeight * 0.85;
      e.preventDefault();
      return;
    }

    if (k === ' ' && tg !== 'BUTTON' && tg !== 'A') {
      view.scrollTop += view.clientHeight * 0.85;
      e.preventDefault();
    }
  });

  function initSerialCounter() {
    var endpoint = D.meta && D.meta.serialEndpoint;
    if (!endpoint || typeof fetch !== 'function') return;
    if (window.location && window.location.protocol === 'file:') return;
    if (navigator && navigator.webdriver === true) return;

    function fire() {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 2000) : 0;
      var opts = {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        cache: 'no-store'
      };
      if (ctrl) opts.signal = ctrl.signal;

      fetch(endpoint, opts).then(function (r) {
        if (!r.ok) return null;
        return r.json();
      }).then(function (data) {
        if (!data || typeof data.hex !== 'string') return;
        serialState.hex = data.hex;
        serialState.serial = typeof data.serial === 'string'
          ? data.serial
          : (D.meta.serialPrefix || '00-IN4MAT-') + data.hex;
        renderChrome();
        var plateEl = document.getElementById('serviceSerial');
        if (plateEl) plateEl.textContent = 'SER. NO. ' + serialState.serial;
      }).catch(function () {
        /* Silent fallback: CRT works identically offline or behind blockers */
      }).finally(function () {
        if (timer) clearTimeout(timer);
      });
    }

    if (document.prerendering) {
      document.addEventListener('prerenderingchange', fire, { once: true });
    } else {
      fire();
    }
  }

  var savedSkin = loadPref('skin');
  var savedMode = loadPref('mode');
  if (savedMode && MODES.indexOf(savedMode) !== -1) {
    mode = savedMode;
  }
  modeBtn.textContent = 'MODE: ' + mode.toUpperCase() + ' [V]';
  setSkin(savedSkin || 'crt');

  var initialHash = window.location ? window.location.hash : '';
  var startTarget = hashToView(initialHash, D);

  if (initialHash && startTarget !== 'overview') {
    markSessionBooted();
    go(startTarget, { skipHash: true });
  } else if (reduce || hasSessionBooted()) {
    go('overview', { skipHash: true });
  } else {
    markSessionBooted();
    go('boot', { skipHash: true });
    setTimeout(function () {
      if (cur === 'boot' && !poweredOff) go('overview');
    }, 1300);
  }

  initSerialCounter();

  root.__in4mat = {
    go: go,
    setSkin: setSkin,
    setMode: setMode,
    showAll: showAll,
    degauss: triggerDegauss,
    togglePower: togglePower,
    dossier: function () { return D; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
