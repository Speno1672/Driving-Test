/* Show me, tell me – practice quiz */
(function () {
  "use strict";

  var STORE_KEY = "tell-me-quiz-v1";
  var TOPICS = ["Brakes", "Tyres", "Head restraint", "Lights", "Power steering", "Under the bonnet"];
  // page background, card background, question box, answer border
  var THEMES = {
    white:  ["#F4F4F4", "#FFFFFF", "#FEFBD6", "#D2D2D2"],
    cream:  ["#FAF3E3", "#FFFDF7", "#FFF0BF", "#CFC6B0"],
    blue:   ["#E3EEFA", "#F8FBFF", "#FFF7D1", "#C3CFDC"],
    green:  ["#E6F3E1", "#F9FDF7", "#FFF7D1", "#C3D3BD"],
    yellow: ["#FCF6CF", "#FFFEF5", "#FFFFFF", "#D8CFA0"]
  };
  var SWATCHES = [["white", "White", "#FFFFFF"], ["cream", "Cream", "#FAF3E3"], ["blue", "Blue", "#E3EEFA"], ["green", "Green", "#E6F3E1"], ["yellow", "Yellow", "#FCF6CF"]];
  var SIZES = [["Small", 0.9, 13], ["Medium", 1, 16], ["Large", 1.12, 19], ["Extra large", 1.25, 22]];
  var FONT_STD = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  var FONT_EASY = 'Lexend, Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

  var app = document.getElementById("app");
  var Q = Array.isArray(window.TELL_ME_QUESTIONS) ? window.TELL_ME_QUESTIONS.filter(validQuestion) : [];

  var settings = { dys: false, font: "std", size: 1, bg: "white", speak: true };
  var last = { order: [], optOrder: [] };
  var state = freshState("start");

  function validQuestion(q) {
    return q && typeof q.q === "string" && Array.isArray(q.o) && q.o.length === 4 &&
      q.o.every(function (o) { return typeof o === "string"; });
  }

  function freshState(screen) {
    return { screen: screen, back: "start", order: [], optOrder: [], pos: 0, answers: [], flags: [], hint: false, t0: 0, t1: 0, showAll: false };
  }

  /* ---------- saving settings ---------- */
  function load() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      var s = d && d.settings;
      if (s) {
        if (typeof s.dys === "boolean") settings.dys = s.dys;
        if (s.font === "std" || s.font === "easy") settings.font = s.font;
        if (s.size === 0 || s.size === 1 || s.size === 2 || s.size === 3) settings.size = s.size;
        if (THEMES.hasOwnProperty(s.bg)) settings.bg = s.bg;
        if (typeof s.speak === "boolean") settings.speak = s.speak;
      }
      var l = d && d.last;
      if (l && isIndexList(l.order) && Array.isArray(l.optOrder)) {
        last.order = l.order;
        last.optOrder = l.optOrder.map(function (o) { return isPerm(o) ? o : null; });
      }
    } catch (e) { /* storage blocked or corrupt: use defaults */ }
  }
  function save() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify({ settings: settings, last: last })); } catch (e) { /* ignore */ }
  }
  function isIndexList(a) {
    return Array.isArray(a) && a.every(function (x) { return typeof x === "number" && x >= 0 && x < Q.length; });
  }
  function isPerm(a) {
    return Array.isArray(a) && a.length === 4 && [0, 1, 2, 3].every(function (x) { return a.indexOf(x) !== -1; });
  }

  /* ---------- helpers ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }
  function same(a, b) {
    return a.length === b.length && a.every(function (x, i) { return x === b[i]; });
  }
  function allIdx() { return Q.map(function (q, i) { return i; }); }
  function total() { return state.order.length; }
  function curIndex() { return state.order[Math.min(state.pos, total() - 1)]; }
  function curQ() { return Q[curIndex()] || Q[0]; }
  function curOpts() { var o = state.optOrder[curIndex()]; return isPerm(o) ? o : [0, 1, 2, 3]; }
  function wrongList() { return state.order.filter(function (i) { return state.answers[i] !== 0; }); }

  /* ---------- reading aloud ---------- */
  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  }
  function speakQuestion() {
    try {
      var ss = window.speechSynthesis;
      if (!ss || typeof window.SpeechSynthesisUtterance !== "function") {
        flash("Read aloud isn't available in this browser.");
        return;
      }
      var q = curQ();
      var text = q.q + ". " + curOpts().map(function (oi, k) { return "Answer " + (k + 1) + ". " + q.o[oi]; }).join(". ");
      ss.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.95;
      ss.speak(u);
    } catch (e) {
      flash("Read aloud isn't available in this browser.");
    }
  }
  function flash(msg) {
    var el = document.createElement("div");
    el.setAttribute("role", "status");
    el.textContent = msg;
    el.style.cssText = "position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#222;color:#fff;padding:10px 14px;border-radius:8px;font-size:14px;z-index:9;max-width:90%;text-align:center";
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  }

  /* ---------- quiz flow ---------- */
  function begin(list) {
    if (!list || !list.length) list = allIdx();
    var prev = last.order;
    var order = shuffle(list);
    for (var t = 0; list.length > 1 && t < 60 && (same(order, prev) || (prev.length > 0 && order[0] === prev[0])); t++) order = shuffle(list);
    var optOrder = [];
    for (var i = 0; i < Q.length; i++) {
      var old = isPerm(last.optOrder[i]) ? last.optOrder[i] : null;
      var o = shuffle([0, 1, 2, 3]);
      for (var k = 0; old && k < 60 && o.indexOf(0) === old.indexOf(0); k++) o = shuffle([0, 1, 2, 3]);
      optOrder.push(o);
    }
    var answers = [], flags = [];
    for (var n = 0; n < Q.length; n++) { answers.push(null); flags.push(false); }
    stopSpeech();
    state = { screen: "quiz", back: "start", order: order, optOrder: optOrder, pos: 0, answers: answers, flags: flags, hint: false, t0: Date.now(), t1: 0, showAll: false };
    last = { order: order.slice(), optOrder: optOrder.map(function (x) { return x.slice(); }) };
    save();
    render(true);
  }

  function go(screen) {
    stopSpeech();
    state.screen = screen;
    render(true);
  }

  var actions = {
    start: function () { begin(allIdx()); },
    restart: function () { begin(allIdx()); },
    retry: function () { begin(wrongList()); },
    home: function () { go("start"); },
    settings: function () {
      if (state.screen !== "settings") state.back = state.screen;
      go("settings");
    },
    "close-settings": function () {
      var back = state.back;
      if (back === "quiz" && !total()) back = "start";
      go(back === "settings" ? "start" : (back || "start"));
    },
    pick: function (arg) {
      var oi = parseInt(arg, 10);
      if (!(oi >= 0 && oi <= 3)) return;
      state.answers[curIndex()] = oi;
      render(false);
    },
    prev: function () {
      if (state.pos > 0) { stopSpeech(); state.pos--; state.hint = false; render(true); }
    },
    next: function () {
      stopSpeech();
      if (state.pos >= total() - 1) {
        state.t1 = Date.now();
        state.showAll = false;
        state.screen = "results";
      } else {
        state.pos++;
        state.hint = false;
      }
      render(true);
    },
    flag: function () { var i = curIndex(); state.flags[i] = !state.flags[i]; render(false); },
    hint: function () { state.hint = !state.hint; render(false); },
    speak: function () { speakQuestion(); },
    "toggle-all": function () { state.showAll = !state.showAll; render(false); },
    "set-dys": function () {
      var on = !settings.dys;
      settings.dys = on;
      settings.font = on ? "easy" : "std";
      if (on && settings.bg === "white") settings.bg = "cream";
      if (!on && settings.bg === "cream") settings.bg = "white";
      save(); render(false);
    },
    "set-font": function (arg) { if (arg === "std" || arg === "easy") { settings.font = arg; save(); render(false); } },
    "set-size": function (arg) { var n = parseInt(arg, 10); if (n >= 0 && n <= 3) { settings.size = n; save(); render(false); } },
    "set-bg": function (arg) { if (THEMES.hasOwnProperty(arg)) { settings.bg = arg; save(); render(false); } },
    "set-speak": function () { settings.speak = !settings.speak; if (!settings.speak) stopSpeech(); save(); render(false); }
  };

  /* ---------- icons ---------- */
  var I = {
    back: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 5l-7 7 7 7"/></svg>',
    speaker: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    restart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 4v5h5"/></svg>',
    prev: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m13.5 8-4 4 4 4"/></svg>',
    next: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m10.5 8 4 4-4 4"/></svg>',
    flag: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/></svg>',
    text: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7V5h16v2"/><path d="M12 5v14"/><path d="M9 19h6"/></svg>',
    bulb: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    bulbSmall: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F7A15" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    tick: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    cross: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    flagSmall: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/></svg>',
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    swatchTick: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F8516" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>'
  };

  /* ---------- screens ---------- */
  function startView() {
    return '' +
      '<header class="top home"><h1>Show me, tell me</h1><p>Tell me questions practice quiz</p></header>' +
      '<main class="home">' +
        '<section class="card intro">' +
          '<strong>' + Q.length + ' tell me questions</strong>' +
          '<span class="small">Each question has 4 answers to choose from. You won\'t see which are right until the end, when you get your score and stats.</span>' +
          '<span class="small">Use Flag to mark questions you\'re unsure about, and Hint if you\'re stuck.</span>' +
          '<span class="small">Every time you finish, the questions and answers are mixed into a new order.</span>' +
        '</section>' +
        '<button class="btn primary" data-action="start" data-key="start">Start quiz</button>' +
        '<button class="btn" data-action="settings" data-key="open-settings">Settings</button>' +
        '<div class="grow"></div>' +
        '<p class="note">Questions and answers are based on GOV.UK\'s car \'show me, tell me\' guidance. Contains public sector information licensed under the Open Government Licence v3.0.</p>' +
      '</main>';
  }

  function quizView() {
    var q = curQ(), qi = curIndex(), n = total(), num = Math.min(state.pos, n - 1) + 1;
    var sel = state.answers[qi], flagged = !!state.flags[qi], isLast = state.pos >= n - 1;
    var opts = curOpts().map(function (oi, k) {
      var on = sel === oi;
      return '<button class="opt" data-action="pick" data-arg="' + oi + '" data-key="opt-' + k + '" aria-pressed="' + on + '">' +
        '<span class="radio" aria-hidden="true"></span><span>' + esc(q.o[oi]) + '</span></button>';
    }).join("");
    return '' +
      '<header class="top">' +
        '<div class="top-row">' +
          '<button class="icon-btn left" data-action="home" data-key="home" aria-label="Back to start">' + I.back + '</button>' +
          '<div class="top-actions">' +
            (settings.speak ? '<button class="icon-btn" data-action="speak" data-key="speak" aria-label="Read question aloud"><span class="round">' + I.speaker + '</span></button>' : '') +
            '<button class="icon-btn" data-action="restart" data-key="restart" aria-label="Restart quiz"><span class="round">' + I.restart + '</span></button>' +
          '</div>' +
        '</div>' +
        '<h1>Question ' + num + '/' + n + '</h1>' +
        '<div class="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + num + '"><span style="width:' + (num / n * 100).toFixed(1) + '%"></span></div>' +
      '</header>' +
      '<main>' +
        '<div class="qbox"><p>' + esc(q.q) + '</p></div>' +
        (state.hint ? '<div class="hintbox">' + I.bulbSmall + '<span><strong>Hint:</strong> ' + esc(q.hint || "No hint for this one.") + '</span></div>' : '') +
        '<div class="grow"></div>' +
        '<div class="label-row"><span>Select one answer</span>' + (flagged ? '<span class="pill flag">Flagged</span>' : '') + '</div>' +
        '<div class="options">' + opts + '</div>' +
      '</main>' +
      '<nav class="bar" aria-label="Quiz controls">' +
        '<button data-action="prev" data-key="prev"' + (state.pos === 0 ? ' disabled' : '') + '>' + I.prev + 'Previous</button>' +
        '<button data-action="flag" data-key="flag" aria-pressed="' + flagged + '"' + (flagged ? ' class="flagged"' : '') + '>' + I.flag + (flagged ? 'Flagged' : 'Flag') + '</button>' +
        '<button data-action="settings" data-key="text">' + I.text + 'Text</button>' +
        '<button data-action="hint" data-key="hint" aria-pressed="' + state.hint + '"' + (state.hint ? ' class="on"' : '') + '>' + I.bulb + 'Hint</button>' +
        '<button data-action="next" data-key="next"' + (isLast ? ' class="finish"' : '') + '>' + I.next + (isLast ? 'Finish' : 'Next') + '</button>' +
      '</nav>';
  }

  function settingsView() {
    var easy = settings.font === "easy";
    var sizes = SIZES.map(function (s, i) {
      return '<button data-action="set-size" data-arg="' + i + '" data-key="size-' + i + '" aria-label="' + s[0] + '" aria-pressed="' + (settings.size === i) + '" style="font-size:' + s[2] + 'px">A</button>';
    }).join("");
    var swatches = SWATCHES.map(function (s) {
      var on = settings.bg === s[0];
      return '<button class="swatch" data-action="set-bg" data-arg="' + s[0] + '" data-key="bg-' + s[0] + '" aria-pressed="' + on + '"><i style="background:' + s[2] + '">' + (on ? I.swatchTick : '') + '</i>' + s[1] + '</button>';
    }).join("");
    return '' +
      '<header class="top tight">' +
        '<button class="icon-btn left" data-action="close-settings" data-key="close-settings" aria-label="Back">' + I.back + '</button>' +
        '<h1>Settings</h1>' +
      '</header>' +
      '<main class="settings">' +
        '<h2 class="group-title">Reading support</h2>' +
        '<section class="card list">' +
          '<div class="row"><div class="row-text"><b>Dyslexia-friendly mode</b><span>Easy-read font, bigger text and more space between letters and lines</span></div>' +
            '<button class="switch" role="switch" data-action="set-dys" data-key="dys" aria-checked="' + settings.dys + '" aria-label="Dyslexia-friendly mode"></button></div>' +
          '<div class="row stack"><span class="row-title">Font</span><div class="seg two">' +
            '<button data-action="set-font" data-arg="std" data-key="font-std" aria-pressed="' + !easy + '" style="font-family:' + esc(FONT_STD) + '">Standard</button>' +
            '<button data-action="set-font" data-arg="easy" data-key="font-easy" aria-pressed="' + easy + '" style="font-family:' + esc(FONT_EASY) + '">Easy-read</button>' +
          '</div></div>' +
          '<div class="row stack"><span class="row-title">Text size</span><div class="seg four">' + sizes + '</div></div>' +
          '<div class="row stack"><span class="row-title">Background colour</span><div class="swatches">' + swatches + '</div></div>' +
          '<div class="row"><div class="row-text"><b>Read questions aloud</b><span>Shows a speaker button that reads the question and all 4 answers</span></div>' +
            '<button class="switch" role="switch" data-action="set-speak" data-key="speak-switch" aria-checked="' + settings.speak + '" aria-label="Read questions aloud"></button></div>' +
        '</section>' +
        '<p class="note" style="margin:6px 4px 0;font-size:13px">The questions and answers are mixed into a new order every time you finish a quiz. Your settings are saved on this device.</p>' +
      '</main>';
  }

  function resultsView() {
    var ord = state.order, n = ord.length, correct = 0, flaggedN = 0, skipped = 0;
    ord.forEach(function (i) {
      if (state.answers[i] === 0) correct++;
      if (state.flags[i]) flaggedN++;
      if (state.answers[i] === null || state.answers[i] === undefined) skipped++;
    });
    var wrong = wrongList();
    var pct = n ? Math.round(correct / n * 100) : 0;
    var secs = state.t1 && state.t0 ? Math.max(1, Math.round((state.t1 - state.t0) / 1000)) : 0;
    var mins = Math.floor(secs / 60);
    var time = mins > 0 ? mins + "m " + (secs % 60) + "s" : secs + "s";
    var topics = TOPICS.map(function (name) {
      var qs = ord.filter(function (i) { return Q[i].topic === name; });
      var c = qs.filter(function (i) { return state.answers[i] === 0; }).length;
      if (!qs.length) return "";
      return '<div class="topic"><span>' + esc(name) + '</span><span class="bar-track"><i style="width:' + Math.round(c / qs.length * 100) + '%"></i></span><b>' + c + '/' + qs.length + '</b></div>';
    }).join("");
    var list = state.showAll ? ord : wrong;
    var cards = list.map(function (i) {
      var a = state.answers[i], ok = a === 0, none = a === null || a === undefined, q = Q[i];
      return '<article class="card answer">' +
        '<div class="answer-head"><b>' + esc(q.short || ("Question " + (i + 1))) + (state.flags[i] ? ' · flagged' : '') + '</b>' +
          '<span class="tag ' + (ok ? 'good' : 'bad') + '">' + (ok ? 'Correct' : (none ? 'Skipped' : 'Wrong')) + '</span></div>' +
        '<p class="you ' + (ok ? 'good' : 'bad') + '"><strong>You said:</strong> ' + (none ? 'No answer' : esc(q.o[a])) + '</p>' +
        (ok ? '' : '<p class="right"><strong>Correct:</strong> ' + esc(q.o[0]) + '</p>') +
      '</article>';
    }).join("");
    return '' +
      '<header class="top tight">' +
        '<button class="icon-btn left" data-action="home" data-key="home" aria-label="Back to start">' + I.back + '</button>' +
        '<h1>Your results</h1>' +
        '<p>Tell me questions · ' + n + ' in this round</p>' +
      '</header>' +
      '<main class="results">' +
        '<section class="card score">' +
          '<div class="ring"><svg width="112" height="112" viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="48" fill="none" stroke="#E6E6E6" stroke-width="12"/>' +
            (correct ? '<circle cx="56" cy="56" r="48" fill="none" stroke="#1F8516" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (pct / 100 * 301.6).toFixed(1) + ' 302" transform="rotate(-90 56 56)"/>' : '') +
            '</svg><div><b>' + pct + '%</b><small>score</small></div></div>' +
          '<div class="score-text"><b>' + correct + ' out of ' + n + ' correct</b><span>' +
            (wrong.length ? 'Your answers are below. Go over the ' + wrong.length + ' you missed.' : 'Every answer was right. Nice work.') + '</span></div>' +
        '</section>' +
        '<div class="stats">' +
          '<div class="card stat"><span class="stat-icon good">' + I.tick + '</span><div><b>' + correct + '</b><span>Correct</span></div></div>' +
          '<div class="card stat"><span class="stat-icon bad">' + I.cross + '</span><div><b>' + (n - correct) + '</b><span>' + (skipped ? 'Wrong or skipped' : 'Wrong') + '</span></div></div>' +
          '<div class="card stat"><span class="stat-icon flag">' + I.flagSmall + '</span><div><b>' + flaggedN + '</b><span>Flagged</span></div></div>' +
          '<div class="card stat"><span class="stat-icon time">' + I.clock + '</span><div><b>' + time + '</b><span>Time taken</span></div></div>' +
        '</div>' +
        '<section class="card topics"><h2>By topic</h2>' + topics + '</section>' +
        '<h2 class="review-title">' + (state.showAll ? 'All your answers' : 'Answers you got wrong') + '</h2>' +
        (cards || '<p class="card full-marks">Full marks. You got every question right.</p>') +
        '<button class="btn slim" data-action="toggle-all" data-key="toggle-all">' + (state.showAll ? 'Show only wrong answers' : 'Show all ' + n + ' answers') + '</button>' +
        (wrong.length ? '<button class="btn primary" data-action="retry" data-key="retry">Retry the ' + wrong.length + ' you got wrong</button>' : '') +
        '<button class="btn plain" data-action="restart" data-key="again">Start again</button>' +
        '<p class="note center">Your next round will have the questions and answers in a new order.</p>' +
      '</main>';
  }

  function errorView() {
    return '' +
      '<header class="top home"><h1>Something went wrong</h1><p>Sorry, the quiz hit a problem.</p></header>' +
      '<main class="home"><section class="card oops"><span class="small">Tap the button to start a fresh quiz. Your settings are kept.</span></section>' +
      '<button class="btn primary" data-action="restart" data-key="start">Start a new quiz</button></main>';
  }

  /* ---------- drawing ---------- */
  function applyTheme() {
    var th = THEMES[settings.bg] || THEMES.white;
    var easy = settings.font === "easy";
    var st = app.style;
    st.setProperty("--page", th[0]);
    st.setProperty("--card", th[1]);
    st.setProperty("--qbox", th[2]);
    st.setProperty("--line", th[3]);
    st.setProperty("--font", easy ? FONT_EASY : FONT_STD);
    st.setProperty("--ls", settings.dys ? "0.02em" : "normal");
    st.setProperty("--ws", settings.dys ? "0.12em" : "normal");
    st.setProperty("--ink", settings.dys ? "#1E1E1E" : "#111111");
    st.setProperty("--m", String((SIZES[settings.size] || SIZES[1])[1]));
    st.setProperty("--dq", settings.dys ? "1.1" : "1");
    st.setProperty("--do", settings.dys ? "1.1" : "1");
    st.setProperty("--lhq", settings.dys ? "1.5" : "1.3");
    st.setProperty("--lho", settings.dys ? "1.6" : "1.4");
    app.classList.toggle("easy", easy);
    document.body.style.background = window.innerWidth > 520 ? "#E2E2E2" : th[0];
  }

  function viewKey() { return state.screen + ":" + (state.screen === "quiz" ? state.pos : ""); }

  function render(toTop) {
    var oldMain = app.querySelector("main");
    var keep = !toTop && oldMain && app.getAttribute("data-view") === viewKey();
    var scroll = keep ? oldMain.scrollTop : 0;
    var active = document.activeElement && app.contains(document.activeElement) ? document.activeElement.getAttribute("data-key") : null;
    var html;
    try {
      if (!Q.length) throw new Error("No questions loaded");
      if (state.screen === "quiz" && !total()) state.screen = "start";
      if (state.screen === "results" && !total()) state.screen = "start";
      html = state.screen === "quiz" ? quizView()
        : state.screen === "settings" ? settingsView()
        : state.screen === "results" ? resultsView()
        : startView();
    } catch (e) {
      report(e);
      html = errorView();
      state = freshState("start");
    }
    applyTheme();
    app.innerHTML = html;
    app.setAttribute("data-view", viewKey());
    var main = app.querySelector("main");
    if (main) main.scrollTop = scroll;
    if (active) {
      var el = app.querySelector('[data-key="' + active + '"]');
      if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
    }
  }

  function report(e) {
    if (window.console && console.error) console.error("Tell me quiz:", e);
  }

  /* ---------- events ---------- */
  app.addEventListener("click", function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (!el || el.disabled || !app.contains(el)) return;
    var fn = actions[el.getAttribute("data-action")];
    if (!fn) return;
    try {
      fn(el.getAttribute("data-arg"));
    } catch (e) {
      report(e);
      state = freshState("start");
      app.innerHTML = errorView();
    }
  });

  window.addEventListener("resize", function () { applyTheme(); });

  window.addEventListener("pagehide", stopSpeech);

  if ("serviceWorker" in navigator && window.location.protocol === "https:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* offline mode not available */ });
    });
  }

  load();
  render(true);
})();
