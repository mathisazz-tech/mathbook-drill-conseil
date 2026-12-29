/* MathDrill — module « Tables » : tables de multiplication de 1 à 25, au choix.
   Module autonome : son propre stockage (mathdrill.tables.v1), ne touche pas à la progression mathdrill.v3. */
var TABLES = (function () {
  "use strict";
  var KEY = "mathdrill.tables.v1", MAXT = 25;
  var $ = function (id) { return document.getElementById(id); };
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }

  // ---------- stockage ----------
  var T = null;
  function blank() { return { v: 1, prefs: { sel: [2, 3, 4, 5, 6, 7, 8, 9], mx: 10, n: 20, order: "mix" }, facts: {}, sessions: [] }; }
  function load() {
    try { T = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { T = null; }
    if (!T || !T.prefs) T = blank();
    T.facts = T.facts || {}; T.sessions = T.sessions || [];
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(T)); } catch (e) {} }
  function fkey(a, b) { return Math.min(a, b) + "x" + Math.max(a, b); }

  // ---------- astuce de calcul mental (toujours vérifiée) ----------
  function tip(a, b) {
    var r = a * b;
    return mk(a, b);
    function mk(a, b) {
      var x = Math.max(a, b), y = Math.min(a, b);
      if (y === 1) return x + " × 1 = " + x + ".";
      if (a === 10 || b === 10) { var o = a === 10 ? b : a; return o + " × 10 : on colle un zéro → " + fmt(r) + "."; }
      if (a === 20 || b === 20) { var o2 = a === 20 ? b : a; return o2 + " × 20 = " + o2 + " × 2 × 10 = " + (o2 * 2) + " × 10 = " + fmt(r) + "."; }
      if (a === b) return sq(a);
      if (a === 25 || b === 25) { var o3 = a === 25 ? b : a;
        if (o3 % 4 === 0) return "25 = 100 ÷ 4 : " + o3 + " ÷ 4 = " + (o3 / 4) + ", × 100 → " + fmt(r) + ".";
        return "25 = 100 ÷ 4 : " + o3 + " × 100 = " + fmt(o3 * 100) + ", ÷ 4 (moitié de moitié : " + fmt(o3 * 50) + " → " + fmt(r) + ")."; }
      if (a === 5 || b === 5) { var o4 = a === 5 ? b : a; return "5 = 10 ÷ 2 : " + o4 + " × 10 = " + (o4 * 10) + ", moitié → " + fmt(r) + "."; }
      if ((a === 15 || b === 15)) { var o5 = a === 15 ? b : a;
        if (o5 % 2 === 0) return "Moitié / double : " + o5 + " × 15 = " + (o5 / 2) + " × 30 = " + fmt(r) + ".";
        return o5 + " × 15 = " + o5 + " × 10 + moitié = " + (o5 * 10) + " + " + (o5 * 5) + " = " + fmt(r) + "."; }
      if (a === 9 || b === 9 || a === 19 || b === 19) { var n9 = (a === 9 || a === 19) ? a : b, o6 = n9 === a ? b : a, up = n9 + 1;
        return n9 + " = " + up + " − 1 : " + o6 + " × " + up + " = " + (o6 * up) + ", − " + o6 + " → " + fmt(r) + "."; }
      if ((a === 11 || b === 11)) { var o7 = a === 11 ? b : a;
        if (o7 < 10) return o7 + " × 11 : on écrit le chiffre deux fois → " + r + ".";
        return o7 + " × 11 = " + o7 + " × 10 + " + o7 + " = " + (o7 * 10) + " + " + o7 + " = " + fmt(r) + "."; }
      if (x === y + 2) { var m = y + 1; return "Encadrent " + m + " : " + m + "² − 1 = " + (m * m) + " − 1 = " + fmt(r) + "."; }
      if (x <= 10) { // fait de base : ancrer sur ×5
        if (x > 5) return "Pars de 5 × " + y + " = " + (5 * y) + ", ajoute " + (x - 5) + " × " + y + " = " + ((x - 5) * y) + " → " + fmt(r) + ".";
        return y + " × " + x + " = " + Array(y + 1).join("+" + x).slice(1).split("+").join(" + ") + " → " + fmt(r) + ".";
      }
      // décomposer le plus grand facteur en dizaines + unités, gauche → droite
      var d = Math.floor(x / 10) * 10, u = x - d;
      if (u >= 8 && x < 25) { var up2 = d + 10; return x + " = " + up2 + " − " + (up2 - x) + " : " + up2 + " × " + y + " = " + (up2 * y) + ", − " + (up2 - x) + " × " + y + " = " + ((up2 - x) * y) + " → " + fmt(r) + "."; }
      return "Gauche → droite : " + d + " × " + y + " = " + (d * y) + ", + " + u + " × " + y + " = " + (u * y) + " → " + fmt(r) + ".";
    }
    function sq(n) {
      if (n % 10 === 5) { var k = (n - 5) / 10; return "Carré en 5 : " + k + " × " + (k + 1) + " = " + (k * (k + 1)) + ", on colle 25 → " + fmt(r) + "."; }
      var near = n > 15 ? 20 : 10, dd = n - near;
      if (n < 10) return n + "² = " + fmt(r) + " (à connaître par cœur).";
      return "(" + near + (dd >= 0 ? " + " + dd : " − " + (-dd)) + ")² : " + (near * near) + (dd >= 0 ? " + " : " − ") + "2 × " + near + " × " + Math.abs(dd) + " + " + (dd * dd) + " = " + (near * near) + (dd >= 0 ? " + " : " − ") + (2 * near * Math.abs(dd)) + " + " + (dd * dd) + " → " + fmt(r) + ".";
    }
  }

  // ---------- construction de la série ----------
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function buildQueue(o) {
    var all = [];
    o.sel.forEach(function (t) { for (var b = o.mn; b <= o.mx; b++) all.push([t, b]); });
    if (o.order === "seq") return o.n ? all.slice(0, o.n) : all;
    var q = [];
    if (!o.n) return shuffle(all).map(function (p) { return Math.random() < 0.5 ? p : [p[1], p[0]]; });
    while (q.length < o.n) { var batch = shuffle(all.slice()); for (var i = 0; i < batch.length && q.length < o.n; i++) { var p = batch[i]; if (q.length && q[q.length - 1][0] === p[0] && q[q.length - 1][1] === p[1]) continue; q.push(Math.random() < 0.5 ? p : [p[1], p[0]]); } }
    return q;
  }
  function weakFacts() {
    return Object.keys(T.facts).map(function (k) { var f = T.facts[k]; return { k: k, f: f }; })
      .filter(function (x) { return x.f.n - x.f.ok > 0 || x.f.slow; })
      .sort(function (x, y) { return ((y.f.n - y.f.ok) - (x.f.n - x.f.ok)) || (y.f.last || 0) - (x.f.last || 0); });
  }

  // ---------- écran de réglage ----------
  var P, R = null, keyOn = false;
  function open() { if (!T) load(); P = T.prefs; if (R && !R.done) renderRun(); else renderSetup(); }
  function opt(v, cur) { var h = ""; for (var i = 1; i <= MAXT; i++) h += '<option value="' + i + '"' + (i === cur ? " selected" : "") + ">" + i + "</option>"; return h; }
  function renderSetup() {
    keyOn = false;
    var sel = P.sel.slice().sort(function (a, b) { return a - b; });
    var lo = sel.length ? sel[0] : 1, hi = sel.length ? sel[sel.length - 1] : MAXT;
    var h = '<h2 style="margin:4px 0 2px">Tables de multiplication</h2><p class="small">Choisis les tables à travailler (de 1 à 25), puis jusqu\'à quel multiplicateur.</p>';
    h += '<div class="card"><div class="lbl tlbl">Tables</div><div class="row" style="gap:6px;margin-bottom:8px">De la table de <select id="tbLo">' + opt(0, lo) + '</select> à <select id="tbHi">' + opt(0, hi) + "</select></div>";
    h += '<div class="tgrid" id="tbGrid">';
    for (var i = 1; i <= MAXT; i++) h += '<button data-t="' + i + '"' + (P.sel.indexOf(i) >= 0 ? ' class="on"' : "") + ">" + i + "</button>";
    h += '</div><div class="row" style="margin-top:8px"><button class="ghost" data-pre="2-9">2 à 9</button><button class="ghost" data-pre="11-19">11 à 19</button><button class="ghost" data-pre="12-25">12 à 25</button><button class="ghost" data-pre="1-25">Toutes</button><button class="ghost" data-pre="none">Aucune</button></div></div>';
    h += '<div class="card"><div class="lbl tlbl">Multiplier par</div><div class="seg" id="tbMx">' + [10, 12, 20, 25].map(function (m) { return '<button data-m="' + m + '"' + (P.mx === m ? ' class="on"' : "") + ">×1 à ×" + m + "</button>"; }).join("") + "</div>";
    h += '<div class="lbl tlbl" style="margin-top:12px">Nombre de questions</div><div class="seg" id="tbN">' + [10, 20, 30, 50, 0].map(function (n) { return '<button data-n="' + n + '"' + (P.n === n ? ' class="on"' : "") + ">" + (n || "Tout") + "</button>"; }).join("") + "</div>";
    h += '<div class="lbl tlbl" style="margin-top:12px">Ordre</div><div class="seg" id="tbO"><button data-o="mix"' + (P.order === "mix" ? ' class="on"' : "") + '>Mélangé</button><button data-o="seq"' + (P.order === "seq" ? ' class="on"' : "") + ">Dans l'ordre</button></div></div>";
    h += '<p class="small" id="tbSum"></p><button class="pri big" id="tbGo">Commencer</button>';
    var wf = weakFacts();
    h += '<div class="row" style="margin-top:8px"><button id="tbLook">Voir les tables choisies</button>' + (wf.length ? '<button id="tbWeak">Revoir mes erreurs (' + wf.length + ")</button>" : "") + "</div>";
    h += '<div id="tbLookBox"></div>';
    $("tbBody").innerHTML = h;
    function sync() {
      P.sel.sort(function (a, b) { return a - b; });
      each("#tbGrid button", function (b) { b.classList.toggle("on", P.sel.indexOf(+b.dataset.t) >= 0); });
      var tot = P.sel.length * P.mx, n = P.n ? Math.min(P.n, P.order === "seq" ? tot : P.n) : tot;
      $("tbSum").textContent = P.sel.length ? (P.sel.length === 1 ? "Table de " + P.sel[0] : P.sel.length + " tables (" + rangeTxt(P.sel) + ")") + " · ×1 à ×" + P.mx + " · " + n + " questions" : "Choisis au moins une table.";
      $("tbGo").disabled = !P.sel.length;
      if (P.sel.length) { $("tbLo").value = P.sel[0]; $("tbHi").value = P.sel[P.sel.length - 1]; }
      $("tbLookBox").innerHTML = "";
      save();
    }
    function setRange(a, b) { P.sel = []; for (var i = Math.min(a, b); i <= Math.max(a, b); i++) P.sel.push(i); sync(); }
    $("tbLo").onchange = $("tbHi").onchange = function () { setRange(+$("tbLo").value, +$("tbHi").value); };
    each("#tbGrid button", function (b) { b.onclick = function () { var t = +b.dataset.t, i = P.sel.indexOf(t); if (i >= 0) P.sel.splice(i, 1); else P.sel.push(t); sync(); }; });
    each("[data-pre]", function (b) { b.onclick = function () { var p = b.dataset.pre; if (p === "none") { P.sel = []; sync(); } else { var q = p.split("-"); setRange(+q[0], +q[1]); } }; });
    each("#tbMx button", function (b) { b.onclick = function () { P.mx = +b.dataset.m; each("#tbMx button", function (x) { x.classList.toggle("on", x === b); }); sync(); }; });
    each("#tbN button", function (b) { b.onclick = function () { P.n = +b.dataset.n; each("#tbN button", function (x) { x.classList.toggle("on", x === b); }); sync(); }; });
    each("#tbO button", function (b) { b.onclick = function () { P.order = b.dataset.o; each("#tbO button", function (x) { x.classList.toggle("on", x === b); }); sync(); }; });
    $("tbGo").onclick = function () { if (!P.sel.length) return; start(buildQueue({ sel: P.sel, mn: 1, mx: P.mx, n: P.n, order: P.order }), rangeTxt(P.sel)); };
    $("tbLook").onclick = function () { $("tbLookBox").innerHTML = P.sel.length ? P.sel.map(function (t) { var r = '<div class="card"><b>Table de ' + t + "</b><div class=\"tlook\">"; for (var b = 1; b <= P.mx; b++) r += "<span>" + t + " × " + b + " = <b>" + fmt(t * b) + "</b></span>"; return r + "</div></div>"; }).join("") : ""; };
    if ($("tbWeak")) $("tbWeak").onclick = function () { var q = []; wf.slice(0, 30).forEach(function (x) { var p = x.k.split("x"); q.push([+p[0], +p[1]], [+p[1], +p[0]]); }); start(shuffle(q).slice(0, Math.max(10, Math.min(30, wf.length * 2))), "mes erreurs"); };
    sync();
  }
  function rangeTxt(sel) {
    var s = sel.slice().sort(function (a, b) { return a - b; }), parts = [], i = 0;
    while (i < s.length) { var j = i; while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++; parts.push(j > i ? s[i] + "–" + s[j] : String(s[i])); i = j + 1; }
    return parts.join(", ");
  }

  // ---------- série ----------
  function start(q, label) { R = { q: q, i: 0, ok: 0, first: 0, errs: [], label: label, t0: Date.now(), times: [], done: false }; renderRun(); }
  function renderRun() {
    if (R.i >= R.q.length) return finish();
    keyOn = true;
    var p = R.q[R.i], a = p[0], b = p[1], val = "", locked = false, qt = Date.now();
    var h = '<div class="topbar"><span>Tables · ' + escH(R.label) + "</span><span>" + (R.i + 1) + " / " + R.q.length + " · ✓ " + R.ok + '</span></div>';
    h += '<div class="card" style="text-align:center"><div class="tq">' + a + " × " + b + '</div><div class="disp"><span class="val empty" id="tbVal">ta réponse</span></div>';
    h += '<div class="pad tpad">' + ["7", "8", "9", "⌫", "4", "5", "6", "OK", "1", "2", "3", "0"].map(function (k) { return '<button class="' + (k === "OK" ? "ok" : k === "⌫" ? "op" : k === "0" ? "zero" : "") + '" data-k="' + k + '">' + (k === "OK" ? "Valider" : k) + "</button>"; }).join("") + "</div>";
    h += '<div id="tbRes"></div></div><div class="row" style="justify-content:space-between"><button class="ghost" id="tbStop">Arrêter</button><button class="ghost" id="tbSkip">Je ne sais pas</button></div>';
    $("tbBody").innerHTML = h;
    function paint() { var v = $("tbVal"); v.textContent = val ? fmt(val) : "ta réponse"; v.classList.toggle("empty", !val); }
    function judge(given) {
      locked = true; var good = given === a * b, k = fkey(a, b), f = T.facts[k] || (T.facts[k] = { n: 0, ok: 0 }), dt = (Date.now() - qt) / 1000;
      f.n++; f.last = Date.now(); R.times.push(dt);
      if (good) { f.ok++; R.ok++; f.slow = dt > 6 ? 1 : 0; if (!p[2]) R.first++; }
      else { R.errs.push({ a: a, b: b, g: given }); if (!p[2]) { R.q.splice(Math.min(R.q.length, R.i + 4), 0, [a, b, 1]); } }
      save();
      var res = $("tbRes");
      if (good) { res.innerHTML = '<div class="res ok">Juste · ' + fmt(a * b) + (dt > 6 ? '<div class="sub">Juste mais lent (' + Math.round(dt) + " s) : " + escH(tip(a, b)) + "</div>" : "") + "</div>"; setTimeout(next, dt > 6 ? 2200 : 550); }
      else { res.innerHTML = '<div class="res ko">' + (given === null ? "" : "Non, pas " + fmt(given) + ". ") + a + " × " + b + " = " + fmt(a * b) + '<div class="sub">' + escH(tip(a, b)) + '</div><div class="sub small">Elle reviendra un peu plus loin.</div></div><button class="pri big" id="tbNext">Suivant</button>'; $("tbNext").onclick = next; }
    }
    function next() { if (!keyOn) return; R.i++; renderRun(); }
    function press(k) {
      if (locked) { if (k === "OK" && $("tbNext")) next(); return; }
      if (k === "OK") { if (val) judge(+val); return; }
      if (k === "⌫") val = val.slice(0, -1); else if (val.length < 4) val = (val === "0" ? "" : val) + k;
      paint();
    }
    each("#tbBody .tpad button", function (b) { b.onclick = function () { press(b.dataset.k); }; });
    $("tbSkip").onclick = function () { if (!locked) judge(null); };
    $("tbStop").onclick = function () { finish(); };
    R.press = press;
  }
  function finish() {
    keyOn = false; R.done = true;
    var n = R.times.length, avg = n ? R.times.reduce(function (x, y) { return x + y; }, 0) / n : 0;
    if (n) { T.sessions.push({ at: Date.now(), label: R.label, n: n, ok: R.ok, avg: Math.round(avg * 10) / 10 }); if (T.sessions.length > 200) T.sessions = T.sessions.slice(-200); save(); }
    var uniq = {}, errs = R.errs.filter(function (e) { var k = e.a + "x" + e.b; if (uniq[k]) return false; uniq[k] = 1; return true; });
    var h = '<h2 style="margin:4px 0">Série terminée</h2><div class="card"><p style="font-size:20px;margin:0"><b>' + R.ok + " / " + n + "</b> justes" + (n ? " · " + Math.round(avg * 10) / 10 + " s par calcul" : "") + "</p>";
    h += '<p class="small">Du premier coup : ' + R.first + " · erreurs : " + R.errs.length + "</p></div>";
    if (errs.length) h += '<div class="card"><div class="lbl tlbl">À retenir</div>' + errs.map(function (e) { return "<p><b>" + e.a + " × " + e.b + " = " + fmt(e.a * e.b) + "</b>" + (e.g !== null ? ' <span class="small">(tu as dit ' + fmt(e.g) + ")</span>" : "") + '<br><span class="small">' + escH(tip(e.a, e.b)) + "</span></p>"; }).join("") + "</div>";
    h += '<div class="row">' + (errs.length ? '<button class="pri" id="tbRedo">Refaire mes erreurs</button>' : "") + '<button id="tbAgain">Même série</button><button id="tbBack">Changer les tables</button></div>';
    var last = T.sessions.slice(-5).reverse();
    if (last.length) h += '<div class="card"><div class="lbl tlbl">Dernières séries</div>' + last.map(function (s) { return '<p class="small">' + new Date(s.at).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }) + " · " + escH(s.label) + " · " + s.ok + "/" + s.n + " · " + s.avg + " s</p>"; }).join("") + "</div>";
    $("tbBody").innerHTML = h;
    var redo = errs.map(function (e) { return [e.a, e.b]; });
    if ($("tbRedo")) $("tbRedo").onclick = function () { var q = shuffle(redo.concat(redo.map(function (p) { return [p[1], p[0]]; }))); start(q, "mes erreurs"); };
    $("tbAgain").onclick = function () { start(buildQueue({ sel: P.sel, mn: 1, mx: P.mx, n: P.n, order: P.order }), rangeTxt(P.sel)); };
    $("tbBack").onclick = function () { R = null; renderSetup(); };
  }
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  document.addEventListener("keydown", function (e) {
    if (!keyOn || !R || !R.press || $("v-tables").classList.contains("hide")) return;
    var k = e.key;
    if (/^[0-9]$/.test(k)) R.press(k); else if (k === "Backspace") R.press("⌫"); else if (k === "Enter") R.press("OK"); else return;
    e.preventDefault();
  });

  return { open: open, leave: function () { keyOn = false; }, tip: tip, buildQueue: buildQueue, _load: load };
})();
if (typeof module !== "undefined") module.exports = TABLES;
