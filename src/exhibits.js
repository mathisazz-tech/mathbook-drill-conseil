/* MathDrill — module « Exhibits » : 100 mini-cases enchaînés sur des exhibits (tableaux, graphiques).
   Données : EXDATA (exdata1..4.js). Module autonome : stockage mathdrill.exhibits.v1, inclus dans la sauvegarde. */
var EXHIBITS = (function () {
  "use strict";
  var KEY = "mathdrill.exhibits.v1";
  var D = typeof EXDATA !== "undefined" ? EXDATA : { cases: [], fam: {} };
  var $ = function (id) { return document.getElementById(id); };
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function escH(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fnum(n, dec) {
    if (typeof n !== "number" || !isFinite(n)) return String(n);
    var d = dec != null ? dec : (Math.abs(n) >= 100 || n === Math.round(n) ? 0 : Math.abs(n) >= 10 ? 1 : 2);
    var s = Math.abs(n).toFixed(d).split("."), i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
    var r = i + (s[1] && +s[1] ? "," + s[1].replace(/0+$/, "") : "");
    return (n < 0 ? "−" : "") + r;
  }

  // ---------- stockage ----------
  var X = null;
  function blank() { return { v: 1, done: {}, prefs: { fam: 0 } }; }
  function load() {
    try { X = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { X = null; }
    if (!X || !X.done) X = blank();
    X.prefs = X.prefs || { fam: 0 };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(X)); } catch (e) {} }
  function exportData() { if (!X) load(); return X; }
  function importData(o) {
    if (!X) load();
    if (!o || !o.done) return 0;
    var n = 0;
    Object.keys(o.done).forEach(function (id) {
      var a = X.done[id], b = o.done[id];
      if (!b) return;
      if (!a) { X.done[id] = b; n++; return; }
      // union : on garde le meilleur résultat et le total d'essais
      var best = (b.ok / (b.n || 1)) > (a.ok / (a.n || 1)) ? b : a;
      X.done[id] = { at: Math.max(a.at || 0, b.at || 0), ok: best.ok, n: best.n, tries: Math.max(a.tries || 1, b.tries || 1) };
    });
    save();
    return n;
  }
  function statusOf(id) {
    var d = X.done[id];
    if (!d) return "";
    return d.ok === d.n ? "green" : d.ok >= d.n / 2 ? "orange" : "red";
  }

  // ---------- rendu des exhibits (SVG) ----------
  var PAL = ["var(--acc)", "var(--orange)", "var(--green)", "#8a6fd1", "var(--grey)"];
  function wrapTxt(s, max) {
    var w = String(s).split(" "), lines = [], cur = "";
    w.forEach(function (x) { if ((cur + " " + x).trim().length > max && cur) { lines.push(cur); cur = x; } else cur = (cur + " " + x).trim(); });
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.fs || 11) + '" fill="' + (o.fill || "var(--ink)") + '" text-anchor="' + (o.a || "middle") + '"' + (o.b ? ' font-weight="700"' : "") + ">" + escH(s) + "</text>";
  }
  function head(x) {
    return '<div class="exh-t">' + escH(x.t) + (x.u ? ' <span class="small">(' + escH(x.u) + ")</span>" : "") + "</div>";
  }
  function foot(x) { return x.n ? '<div class="small exh-n">' + escH(x.n) + "</div>" : ""; }
  function isNumCell(s) { return /^[−\-+]?[\d\s  .,]+\s?(%|€|\$|k€|M€|Md€|×|x|ans|jours|h)?$/.test(String(s).trim()) || /^[\d,.]+\s?(€|\$)?\s?\/\s?\w+/.test(String(s).trim()); }
  function renderTable(x) {
    var h = head(x) + '<div class="tblwrap"><table class="ex"><thead><tr>';
    x.h.forEach(function (c, j) { h += "<th" + (j ? ' class="n"' : "") + ">" + escH(c) + "</th>"; });
    h += "</tr></thead><tbody>";
    x.r.forEach(function (r) {
      var tot = /^total/i.test(String(r[0]));
      h += "<tr" + (tot ? ' style="font-weight:700"' : "") + ">";
      r.forEach(function (c, j) { h += "<td" + (j && (isNumCell(c) || c === "–" || c === "?") ? ' class="n"' : "") + ">" + escH(c) + "</td>"; });
      h += "</tr>";
    });
    return h + "</tbody></table></div>" + foot(x);
  }
  function legend(s) {
    if (s.length < 2) return "";
    return '<div class="exh-leg">' + s.map(function (se, i) { return '<span><i style="background:' + PAL[i % PAL.length] + '"></i>' + escH(se.n) + "</span>"; }).join("") + "</div>";
  }
  function vbars(cats, series, dec, stack, o) {
    o = o || {};
    var W = 310, H = 200, top = 20, bot = 40, left = 8, right = 8;
    var max = 0;
    cats.forEach(function (_, i) {
      if (stack) { var t = 0; series.forEach(function (s) { t += s.v[i]; }); max = Math.max(max, t); }
      else series.forEach(function (s) { max = Math.max(max, s.v[i]); });
    });
    if (o.cap) max = Math.max(max, o.cap);
    max = max || 1;
    var ph = H - top - bot, cw = (W - left - right) / cats.length, g = '<svg viewBox="0 0 ' + W + " " + H + '" class="exh-svg" role="img">';
    g += '<line x1="' + left + '" y1="' + (H - bot) + '" x2="' + (W - right) + '" y2="' + (H - bot) + '" stroke="var(--line)"/>';
    cats.forEach(function (c, i) {
      var x0 = left + i * cw;
      if (stack) {
        var bw = Math.min(70, cw * 0.55), bx = x0 + (cw - bw) / 2, y = H - bot, tot = 0;
        series.forEach(function (s, k) {
          var v = s.v[i], hh = v / max * ph; tot += v;
          if (v > 0) {
            g += '<rect x="' + bx + '" y="' + (y - hh) + '" width="' + bw + '" height="' + hh + '" fill="' + PAL[k % PAL.length] + '" stroke="var(--card)" stroke-width="1"/>';
            if (hh > 13) g += txt(bx + bw / 2, y - hh / 2 + 4, fnum(v, dec) + (o.pct ? " %" : ""), { fs: 10, fill: "#fff", b: 1 });
          }
          y -= hh;
        });
        if (!o.pct) g += txt(bx + bw / 2, y - 5, fnum(tot, dec), { b: 1 });
      } else {
        var n = series.length, gw = cw * 0.78, bw2 = Math.min(46, gw / n), gx = x0 + (cw - bw2 * n) / 2;
        series.forEach(function (s, k) {
          var v = s.v[i], hh = Math.max(0, v) / max * ph, bx2 = gx + k * bw2;
          g += '<rect x="' + (bx2 + 1) + '" y="' + (H - bot - hh) + '" width="' + (bw2 - 2) + '" height="' + hh + '" rx="2" fill="' + PAL[k % PAL.length] + '"/>';
          g += txt(bx2 + bw2 / 2, H - bot - hh - 5, fnum(v, dec), { fs: n > 2 ? 9.5 : 11, b: 1 });
        });
      }
      wrapTxt(c, Math.max(6, Math.floor(cw / 6.2))).forEach(function (l, j) { g += txt(x0 + cw / 2, H - bot + 14 + j * 12, l, { fill: "var(--mute)" }); });
    });
    if (o.cap) { var cy = H - bot - o.cap / max * ph; g += '<line x1="' + left + '" y1="' + cy + '" x2="' + (W - right) + '" y2="' + cy + '" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 4"/>' + '<rect x="' + (left + 2) + '" y="' + (cy - 16) + '" width="' + Math.min(W - left - right - 4, (o.capn || "Capacité").length * 5.6 + 8) + '" height="13" rx="3" fill="var(--card)"/>' + txt(left + 6, cy - 6, o.capn || "Capacité", { a: "start", fs: 10.5, fill: "var(--red)", b: 1 }); }
    return g + "</svg>";
  }
  function hbars(cats, s, dec) {
    var W = 300, rowH = 30, lw = 105, H = cats.length * rowH + 8, max = 0;
    s.v.forEach(function (v) { max = Math.max(max, v); });
    var pw = W - lw - 56, g = '<svg viewBox="0 0 ' + W + " " + H + '" class="exh-svg" role="img">';
    cats.forEach(function (c, i) {
      var y = 4 + i * rowH, w = s.v[i] / (max || 1) * pw;
      g += txt(lw - 6, y + rowH / 2 + 4, c, { a: "end", fs: 11.5 });
      g += '<rect x="' + lw + '" y="' + (y + 5) + '" width="' + w + '" height="' + (rowH - 10) + '" rx="2" fill="' + PAL[0] + '"/>';
      g += txt(lw + w + 5, y + rowH / 2 + 4, fnum(s.v[i], dec), { a: "start", b: 1 });
    });
    return g + "</svg>";
  }
  function renderBars(x) {
    var h = head(x);
    if (x.hz && x.s.length === 1) return h + hbars(x.x, x.s[0], x.dec) + foot(x);
    if (!x.stack && x.s.length > 1) {
      var mx = x.s.map(function (s) { return Math.max.apply(null, s.v.map(Math.abs)) || 1; });
      var ratio = Math.max.apply(null, mx) / Math.min.apply(null, mx);
      if (ratio > 4 || x.s.some(function (s) { return /\(/.test(s.n); })) {
        // échelles différentes : un petit graphique par série
        return h + '<div class="exh-multi">' + x.s.map(function (s, k) {
          return '<div><div class="small" style="font-weight:600">' + escH(s.n) + "</div>" + vbars(x.x, [{ n: s.n, v: s.v }], x.dec, false).replace(/var\(--acc\)/g, PAL[k % PAL.length]) + "</div>";
        }).join("") + "</div>" + foot(x);
      }
    }
    return h + legend(x.s) + vbars(x.x, x.s, x.dec, x.stack, { pct: x.pct, cap: x.cap, capn: x.capn }) + foot(x);
  }
  function renderLine(x) {
    var W = 310, H = 190, top = 22, bot = 30, left = 20, right = 20, max = 0, min = Infinity;
    x.s.forEach(function (s) { s.v.forEach(function (v) { max = Math.max(max, v); min = Math.min(min, v); }); });
    min = Math.min(0, min);
    var ph = H - top - bot, n = x.x.length, step = (W - left - right) / Math.max(1, n - 1);
    function Y(v) { return top + (max - v) / ((max - min) || 1) * ph; }
    var g = '<svg viewBox="0 0 ' + W + " " + H + '" class="exh-svg" role="img"><line x1="' + left + '" y1="' + Y(min) + '" x2="' + (W - right) + '" y2="' + Y(min) + '" stroke="var(--line)"/>';
    x.s.forEach(function (s, k) {
      var pts = s.v.map(function (v, i) { return (left + i * step) + "," + Y(v); }).join(" ");
      g += '<polyline points="' + pts + '" fill="none" stroke="' + PAL[k % PAL.length] + '" stroke-width="2.5"/>';
      s.v.forEach(function (v, i) {
        g += '<circle cx="' + (left + i * step) + '" cy="' + Y(v) + '" r="4" fill="' + PAL[k % PAL.length] + '"/>';
        g += txt(left + i * step, Y(v) - 9, fnum(v), { b: 1 });
      });
    });
    x.x.forEach(function (c, i) { g += txt(left + i * step, H - 10, c, { fill: "var(--mute)" }); });
    return head(x) + legend(x.s) + g + "</svg>" + foot(x);
  }
  function renderBubbles(x) {
    var W = 310, H = 230, l = 34, r = 14, t = 14, b = 34, xs = x.pts.map(function (p) { return p.x; }), ys = x.pts.map(function (p) { return p.y; });
    var x0 = 0, x1 = Math.max.apply(null, xs) * 1.2, y0 = 0, y1 = Math.max.apply(null, ys) * 1.25, smax = Math.max.apply(null, x.pts.map(function (p) { return p.s; }));
    function PX(v) { return l + (v - x0) / (x1 - x0) * (W - l - r); }
    function PY(v) { return H - b - (v - y0) / (y1 - y0) * (H - t - b); }
    var g = '<svg viewBox="0 0 ' + W + " " + H + '" class="exh-svg" role="img">';
    g += '<line x1="' + l + '" y1="' + (H - b) + '" x2="' + (W - r) + '" y2="' + (H - b) + '" stroke="var(--line)"/><line x1="' + l + '" y1="' + t + '" x2="' + l + '" y2="' + (H - b) + '" stroke="var(--line)"/>';
    [0.5, 1].forEach(function (f) { var vx = Math.round(x1 * f / 1.2), vy = Math.round(y1 * f / 1.25); g += txt(PX(vx), H - b + 13, vx, { fs: 10, fill: "var(--mute)" }) + txt(l - 4, PY(vy) + 3, vy, { fs: 10, fill: "var(--mute)", a: "end" }); });
    g += txt((l + W - r) / 2, H - 6, x.ax[0], { fs: 10.5, fill: "var(--mute)" });
    g += '<text x="10" y="' + ((t + H - b) / 2) + '" font-size="10.5" fill="var(--mute)" text-anchor="middle" transform="rotate(-90 10 ' + ((t + H - b) / 2) + ')">' + escH(x.ax[1]) + "</text>";
    x.pts.forEach(function (p, i) {
      var rr = 8 + 22 * Math.sqrt(p.s / smax);
      g += '<circle cx="' + PX(p.x) + '" cy="' + PY(p.y) + '" r="' + rr + '" fill="' + PAL[i % PAL.length] + '" fill-opacity=".55" stroke="' + PAL[i % PAL.length] + '"/>';
      g += txt(PX(p.x), PY(p.y) + 4, p.n, { b: 1, fs: 12 });
    });
    g += "</svg>";
    var leg = '<table class="ex"><thead><tr><th></th><th class="n">' + escH(x.ax[0]) + '</th><th class="n">' + escH(x.ax[1]) + '</th><th class="n">' + escH(x.ax[2]) + "</th></tr></thead><tbody>" + x.pts.map(function (p) { return "<tr><td><b>" + escH(p.n) + '</b></td><td class="n">' + fnum(p.x) + '</td><td class="n">' + fnum(p.y) + '</td><td class="n">' + fnum(p.s) + "</td></tr>"; }).join("") + "</tbody></table>";
    return '<div class="exh-t">' + escH(x.t) + "</div>" + g + '<div class="tblwrap">' + leg + "</div>" + foot(x);
  }
  function renderWaterfall(x) {
    var W = 300, rowH = 30, lw = 118, H = x.p.length * rowH + 8, run = 0, segs = [], lo = 0, hi = 0;
    x.p.forEach(function (p) {
      var a, b;
      if (p[2] === "t") { a = 0; b = p[1]; run = p[1]; }
      else { a = run; b = run + p[1]; run = b; }
      segs.push({ l: p[0], v: p[1], a: a, b: b, t: p[2] === "t" });
      lo = Math.min(lo, a, b); hi = Math.max(hi, a, b);
    });
    var pw = W - lw - 50, sc = pw / ((hi - lo) || 1);
    function Xp(v) { return lw + (v - lo) * sc; }
    var g = '<svg viewBox="0 0 ' + W + " " + H + '" class="exh-svg" role="img">';
    if (lo < 0) g += '<line x1="' + Xp(0) + '" y1="0" x2="' + Xp(0) + '" y2="' + H + '" stroke="var(--line)"/>';
    segs.forEach(function (s, i) {
      var y = 4 + i * rowH, x1 = Xp(Math.min(s.a, s.b)), w = Math.max(1.5, Math.abs(s.b - s.a) * sc);
      var col = s.t ? "var(--acc)" : s.v >= 0 ? "var(--green)" : "var(--red)";
      wrapTxt(s.l, 20).slice(0, 2).forEach(function (l, j, arr) { g += txt(lw - 6, y + rowH / 2 + 4 + (j - (arr.length - 1) / 2) * 11, l, { a: "end", fs: 11, b: s.t }); });
      g += '<rect x="' + x1 + '" y="' + (y + 5) + '" width="' + w + '" height="' + (rowH - 10) + '" rx="2" fill="' + col + '"/>';
      if (i < segs.length - 1) { var nx = Xp(s.b); g += '<line x1="' + nx + '" y1="' + (y + rowH - 5) + '" x2="' + nx + '" y2="' + (y + rowH + 5) + '" stroke="var(--mute)" stroke-dasharray="2 2"/>'; }
      var lab = (s.t ? "" : s.v >= 0 ? "+" : "") + fnum(s.v);
      g += txt(x1 + w + 4, y + rowH / 2 + 4, lab, { a: "start", b: 1, fill: s.t ? "var(--ink)" : col });
    });
    return head(x) + g + "</svg>" + foot(x);
  }
  function renderExhibit(x) {
    var body = x.k === "t" ? renderTable(x) : x.k === "b" ? renderBars(x) : x.k === "l" ? renderLine(x) : x.k === "w" ? renderWaterfall(x) : x.k === "u" ? renderBubbles(x) : "";
    return '<div class="exh">' + body + "</div>";
  }

  // ---------- liste ----------
  var C = null, keyOn = false;
  function famOf(f) { return D.fam[f] || ""; }
  function list() { return D.cases.filter(function (c) { return !X.prefs.fam || c.f === X.prefs.fam; }); }
  function open() { if (!X) load(); if (C && !C.end) renderCase(); else renderList(); }
  function renderList() {
    keyOn = false; C = null;
    var done = Object.keys(X.done).length, good = D.cases.filter(function (c) { return statusOf(c.id) === "green"; }).length;
    var h = '<h2 style="margin:4px 0 2px">Mini-cases sur exhibits</h2><p class="small">Un contexte, ce que demande l\'intervieweur, un exhibit. À toi de trouver quoi calculer, puis de le calculer de tête.</p>';
    h += '<div class="kpi"><div><b>' + D.cases.length + "</b><span>cas</span></div><div><b>" + done + "</b><span>faits</span></div><div><b>" + good + "</b><span>sans faute</span></div></div>";
    h += '<div class="card"><div class="tlbl">Thème</div><select id="exFam" style="width:100%"><option value="0">Tous les thèmes</option>';
    Object.keys(D.fam).forEach(function (k) {
      var n = D.cases.filter(function (c) { return c.f === +k; }).length, d = D.cases.filter(function (c) { return c.f === +k && X.done[c.id]; }).length;
      h += '<option value="' + k + '"' + (X.prefs.fam === +k ? " selected" : "") + ">" + escH(D.fam[k]) + " (" + d + "/" + n + ")</option>";
    });
    h += '</select><div class="row" style="margin-top:10px"><button class="pri" id="exRand">Un cas pas encore fait</button><button id="exAny">Au hasard</button></div></div>';
    var L = list();
    h += '<div class="plist">' + L.map(function (c) {
      var st = statusOf(c.id), d = X.done[c.id];
      return '<button data-id="' + c.id + '"><span class="dot ' + st + '"></span><span class="nm">' + escH(c.t) + '<br><span class="meta">' + escH(c.sec) + (X.prefs.fam ? "" : " · " + escH(famOf(c.f))) + (d ? " · " + d.ok + "/" + d.n : "") + "</span></span></button>";
    }).join("") + "</div>";
    $("exBody").innerHTML = h;
    $("exFam").onchange = function () { X.prefs.fam = +this.value; save(); renderList(); };
    each("#exBody .plist button", function (b) { b.onclick = function () { start(b.dataset.id); }; });
    function pick(onlyNew) {
      var pool = list().filter(function (c) { return !onlyNew || !X.done[c.id]; });
      if (!pool.length) pool = list();
      start(pool[Math.floor(Math.random() * pool.length)].id);
    }
    $("exRand").onclick = function () { pick(true); };
    $("exAny").onclick = function () { pick(false); };
  }

  // ---------- un cas ----------
  function byId(id) { for (var i = 0; i < D.cases.length; i++) if (D.cases[i].id === id) return D.cases[i]; return null; }
  function shuffledIdx(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  function start(id) {
    var c = byId(id); if (!c) return;
    C = { c: c, i: 0, res: [], phase: "", val: "", end: false, ord: c.st.map(function (s) { return s.o ? shuffledIdx(s.o.length) : null; }), exOpen: true };
    window.scrollTo(0, 0);
    renderCase();
  }
  function tolOf(s) { return s.tol === "r1" ? Math.abs(s.a) * 0.01 : s.tol === "r2" ? Math.abs(s.a) * 0.02 : (s.tol || 0); }
  function caseHead(c) {
    var h = '<div class="topbar"><span>' + escH(famOf(c.f)) + '</span><button class="link" id="exList">Liste</button></div>';
    h += '<h2 style="margin:4px 0 6px">' + escH(c.t) + ' <span class="small">· ' + escH(c.sec) + "</span></h2>";
    h += '<div class="ctx">' + escH(c.c) + "</div>";
    h += '<div class="exh-ask"><span class="lbl">L\'intervieweur</span>' + escH(c.ask) + "</div>";
    h += '<details class="exh-box" id="exBox"' + (C.exOpen ? " open" : "") + "><summary>Exhibit" + (c.x.length > 1 ? "s" : "") + "</summary>" + c.x.map(renderExhibit).join("") + "</details>";
    return h;
  }
  function doneSteps(c) {
    var h = "";
    for (var i = 0; i < C.i; i++) {
      var s = c.st[i], r = C.res[i];
      h += '<div class="exh-done"><span class="' + (r.ok ? "check" : "small") + '">' + (r.ok ? "✓" : "✗") + "</span> " + escH(s.q) + (typeof s.a === "number" ? " <b>" + fnum(s.a) + " " + escH(s.u || "") + "</b>" : "") + "</div>";
    }
    return h;
  }
  function renderCase() {
    var c = C.c;
    if (C.i >= c.st.length) return finish();
    var s = c.st[C.i];
    if (!C.phase) C.phase = s.o ? "mcq" : "num";
    var h = caseHead(c) + doneSteps(c);
    h += '<div class="card"><div class="topbar"><span>Question ' + (C.i + 1) + " / " + c.st.length + "</span></div>";
    h += '<div class="q">' + escH(s.q) + "</div>";
    if (C.phase === "mcq") {
      h += '<p class="small">' + (C.i === 0 ? "D'abord : que faut-il calculer ?" : "Choisis la bonne réponse.") + "</p>";
      h += C.ord[C.i].map(function (j) { return '<button class="opt" data-j="' + j + '">' + escH(s.o[j]) + "</button>"; }).join("");
      h += '<div id="exRes"></div>';
    } else if (C.phase === "num") {
      if (C.mcqNote) h += C.mcqNote;
      h += (s.h ? '<button class="link" id="exHint">Indice : que calculer ?</button><div id="exHintBox"></div>' : "");
      h += '<div class="disp"><span class="val empty" id="exVal">ta réponse</span><span class="u">' + escH(s.u || "") + "</span></div>";
      h += '<div class="pad">' + ["7", "8", "9", "⌫", "4", "5", "6", "±", "1", "2", "3", "OK", "0", ","].map(function (k) {
        return '<button class="' + (k === "OK" ? "ok" : k === "⌫" || k === "±" || k === "," ? "op" : "") + '" data-k="' + k + '"' + (k === "0" ? ' style="grid-column:1 / span 2"' : "") + ">" + k + "</button>";
      }).join("") + "</div>";
      h += '<div class="row" style="justify-content:flex-end;margin-top:8px"><button class="ghost" id="exSkip">Je ne sais pas</button></div><div id="exRes"></div>';
    } else h += '<div id="exRes"></div>';
    h += "</div>";
    $("exBody").innerHTML = h;
    bindHead();
    if (C.phase === "mcq") {
      each("#exBody .opt", function (b) { b.onclick = function () { answerMcq(+b.dataset.j); }; });
      keyOn = false;
    } else if (C.phase === "num") {
      C.val = "";
      each("#exBody .pad button", function (b) { b.onclick = function () { press(b.dataset.k); }; });
      $("exSkip").onclick = function () { judgeNum(null); };
      if ($("exHint")) $("exHint").onclick = function () { $("exHintBox").innerHTML = '<div class="tip">' + escH(s.h) + "</div>"; this.remove(); C.hint = true; };
      keyOn = true;
    }
  }
  function bindHead() {
    $("exList").onclick = function () { C = null; renderList(); window.scrollTo(0, 0); };
    var box = $("exBox"); if (box) box.ontoggle = function () { C.exOpen = box.open; };
  }
  function method(s) {
    var h = "";
    if (s.m && s.m.length) h += '<div class="blk"><div class="lbl">De tête</div><ol class="steps">' + s.m.map(function (l) { return "<li>" + escH(l) + "</li>"; }).join("") + "</ol></div>";
    if (s.p) h += '<div class="tip"><b>Piège :</b> ' + escH(s.p) + "</div>";
    return h;
  }
  function answerMcq(j) {
    var s = C.c.st[C.i], good = j === s.ok;
    each("#exBody .opt", function (b) { var k = +b.dataset.j; b.disabled = true; if (k === s.ok) b.classList.add("good"); else if (k === j) b.classList.add("bad"); });
    if (typeof s.a === "number") {
      C.mcqOk = good;
      C.mcqNote = '<div class="res ' + (good ? "ok" : "ko") + '" style="font-weight:400;font-size:14.5px">' + (good ? "Bonne approche : " : "Il fallait : ") + escH(s.o[s.ok]) + "</div>";
      $("exRes").innerHTML = '<button class="pri big" id="exGo">Calculer</button>';
      $("exGo").onclick = function () { C.pendingGo = false; C.phase = "num"; renderCase(); };
      keyOn = true; C.pendingGo = true;
    } else {
      C.res[C.i] = { ok: good };
      $("exRes").innerHTML = '<div class="res ' + (good ? "ok" : "ko") + '">' + (good ? "Juste" : "Non") + '<div class="sub">' + escH(s.o[s.ok]) + "</div></div>" + method(s) + '<button class="pri big" id="exNext">Suite</button>';
      $("exNext").onclick = next;
      keyOn = true; C.locked = true;
    }
  }
  function paint() { var v = $("exVal"); if (!v) return; v.textContent = C.val ? C.val.replace(/^-/, "−") : "ta réponse"; v.classList.toggle("empty", !C.val); }
  function press(k) {
    if (C.pendingGo) { if (k === "OK") { C.pendingGo = false; C.phase = "num"; renderCase(); } return; }
    if (C.locked) { if (k === "OK") next(); return; }
    if (C.phase !== "num") return;
    if (k === "OK") { if (C.val && C.val !== "-" && C.val !== ",") judgeNum(parseFloat(C.val.replace(",", "."))); return; }
    if (k === "⌫") C.val = C.val.slice(0, -1);
    else if (k === "±") C.val = C.val.charAt(0) === "-" ? C.val.slice(1) : "-" + C.val;
    else if (k === ",") { if (C.val.indexOf(",") < 0) C.val = (C.val === "" || C.val === "-" ? C.val + "0" : C.val) + ","; }
    else if (C.val.replace(/[-,]/g, "").length < 9) C.val = (C.val === "0" ? "" : C.val === "-0" ? "-" : C.val) + k;
    paint();
  }
  function judgeNum(g) {
    var s = C.c.st[C.i], good = g !== null && !isNaN(g) && Math.abs(g - s.a) <= tolOf(s) + 1e-9;
    C.res[C.i] = { ok: good, g: g };
    C.locked = true;
    each("#exBody .pad button", function (b) { b.disabled = b.dataset.k !== "OK"; });
    if ($("exSkip")) $("exSkip").remove();
    var ans = fnum(s.a) + " " + (s.u || "");
    var h = '<div class="res ' + (good ? "ok" : "ko") + '">' + (good ? "Juste · " + escH(ans) : (g === null ? "" : "Non, pas " + escH(fnum(g)) + ". ") + "Réponse : " + escH(ans));
    if (!good && s.h && !C.hint) h += '<div class="sub">Que calculer : ' + escH(s.h) + "</div>";
    h += "</div>" + method(s) + '<button class="pri big" id="exNext">' + (C.i + 1 < C.c.st.length ? "Question suivante" : "Conclusion") + "</button>";
    $("exRes").innerHTML = h;
    $("exNext").onclick = next;
    setTimeout(function () { var r = $("exRes"); if (r && r.scrollIntoView) r.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 30);
  }
  function next() { C.i++; C.phase = ""; C.locked = false; C.pendingGo = false; C.mcqNote = ""; C.mcqOk = null; C.hint = false; renderCase(); }
  function finish() {
    keyOn = false; C.end = true;
    var c = C.c, ok = C.res.filter(function (r) { return r && r.ok; }).length, n = c.st.length, prev = X.done[c.id];
    X.done[c.id] = { at: Date.now(), ok: ok, n: n, tries: ((prev && prev.tries) || 0) + 1 };
    save();
    var h = caseHead(c) + doneSteps(c);
    h += '<div class="card"><div class="res ' + (ok === n ? "ok" : "ko") + '">' + ok + " / " + n + " justes</div>";
    h += '<div class="blk"><div class="lbl">Ce qu\'il fallait conclure (so what)</div><p>' + escH(c.so) + "</p></div></div>";
    var L = list(), idx = L.indexOf(c), nx = L[(idx + 1) % L.length];
    h += '<div class="row"><button class="pri" id="exNextCase">Cas suivant</button><button id="exAgain">Refaire ce cas</button><button id="exBack">Liste</button></div>';
    $("exBody").innerHTML = h;
    bindHead();
    $("exNextCase").onclick = function () { start(nx.id); };
    $("exAgain").onclick = function () { start(c.id); };
    $("exBack").onclick = function () { C = null; renderList(); window.scrollTo(0, 0); };
  }

  document.addEventListener("keydown", function (e) {
    var sec = $("v-exh");
    if (!keyOn || !C || !sec || sec.classList.contains("hide")) return;
    var k = e.key;
    if (/^[0-9]$/.test(k)) press(k);
    else if (k === "Backspace") press("⌫");
    else if (k === "Enter") press("OK");
    else if (k === "," || k === ".") press(",");
    else if (k === "-") press("±");
    else return;
    e.preventDefault();
  });

  return { open: open, leave: function () { keyOn = false; }, exportData: exportData, importData: importData, renderExhibit: renderExhibit, _load: load, _start: start };
})();
if (typeof module !== "undefined") module.exports = EXHIBITS;
