// Vérification indépendante des mini-cases sur exhibits : node tests/exnode.js
const fs = require("fs"), path = require("path");
global.EXDATA = { cases: [], fam: {} };
for (const f of ["exdata1", "exdata2", "exdata3", "exdata4", "exdata5"]) {
  const src = fs.readFileSync(path.join(__dirname, "..", "src", f + ".js"), "utf8");
  new Function("EXDATA", "module", src)(global.EXDATA, undefined);
}
const X = global.EXDATA;
let fail = 0, checks = 0, warn = [];
function bad(m) { fail++; console.log("FAIL " + m); }
function ok(c, m) { checks++; if (!c) bad(m); }
ok(X.cases.length === 125, "125 cas attendus, " + X.cases.length);
const ids = new Set();
function nums(s) { return (String(s).replace(/(\d)[  ](?=\d{3}\b)/g, "$1").match(/\d+(?:[.,]\d+)?/g) || []).map(x => parseFloat(x.replace(",", "."))); }
for (const c of X.cases) {
  ok(!ids.has(c.id), "id en double " + c.id); ids.add(c.id);
  ok(X.fam[c.f], c.id + " famille inconnue");
  ok(c.c && c.ask && c.t && c.sec, c.id + " champs texte");
  ok(Array.isArray(c.x) && c.x.length, c.id + " exhibit manquant");
  ok(Array.isArray(c.st) && c.st.length >= 2, c.id + " au moins 2 étapes");
  ok(typeof c.so === "string" && c.so.length > 20, c.id + " so-what manquant");
  for (const x of c.x) {
    if (x.k === "t") { ok(x.h && x.r.every(r => r.length === x.h.length), c.id + " tableau: colonnes"); }
    else if (x.k === "b" || x.k === "l") { ok(x.s.every(s => s.v.length === x.x.length), c.id + " graphe: séries"); if (x.pct) x.x.forEach((_, i) => ok(Math.abs(x.s.reduce((a, s) => a + s.v[i], 0) - 100) < 1e-9, c.id + " barres 100 % ne font pas 100")); }
    else if (x.k === "w") {
      let run = null;
      for (const [lab, v, t] of x.p) { if (t === "t") { if (run !== null && !x.open) ok(Math.abs(run - v) < 1e-6, c.id + " waterfall ne boucle pas à " + lab + " (" + run + " vs " + v + ")"); run = v; } else run += v; }
    } else if (x.k === "u") { ok(x.pts.length >= 2 && x.ax.length === 3, c.id + " bulles"); } else bad(c.id + " type d'exhibit " + x.k);
  }
  // corpus de nombres visibles
  const pool = new Set();
  const add = s => nums(s).forEach(n => pool.add(n));
  add(c.c); add(c.ask);
  (function walk(o) { if (typeof o === "number") pool.add(o); else if (typeof o === "string") add(o); else if (o && typeof o === "object") Object.values(o).forEach(walk); })(c.x);
  c.st.forEach((s, i) => {
    const tag = c.id + " étape " + (i + 1);
    ok(s.q, tag + " question");
    if (s.o) { ok(s.o.length >= 2 && Number.isInteger(s.ok) && s.ok >= 0 && s.ok < s.o.length, tag + " QCM invalide"); ok(new Set(s.o).size === s.o.length, tag + " options en double"); }
    ok(s.o || typeof s.a === "number", tag + " ni QCM ni réponse");
    ok(Array.isArray(s.m) && s.m.length, tag + " méthode");
    if (typeof s.a === "number") {
      ok(typeof s.e === "string", tag + " expression e");
      let v; try { v = Function("return (" + s.e + ")")(); } catch (er) { bad(tag + " e invalide " + er.message); return; }
      const tol = s.tol === "r1" ? Math.abs(v) * 0.01 : s.tol === "r2" ? Math.abs(v) * 0.02 : s.tol;
      ok(typeof tol === "number" && tol >= 0, tag + " tol");
      ok(Math.abs(v - s.a) <= tol + 1e-9, tag + " a=" + s.a + " mais e=" + v.toFixed(4) + " (tol " + tol + ")");
      ok(s.u !== undefined, tag + " unité");
      // les nombres de e doivent venir de l'énoncé, d'une réponse précédente ou de constantes simples
      const allowed = new Set([...pool, 0, 1, 2, 3, 4, 5, 6, 10, 12, 52, 60, 100, 365, 1000, 1e6, 1e9]);
      for (const n of (s.e.match(/\d+(?:\.\d+)?(?:e\d+)?/g) || []).map(Number)) {
        const hit = [...allowed].some(p => Math.abs(p - n) < 1e-9 || Math.abs(p * 1000 - n) < 1e-6 || Math.abs(p / 1000 - n) < 1e-9 || Math.abs(p / 100 - n) < 1e-9 || Math.abs(p * 100 - n) < 1e-6 || Math.abs(1 - p / 100 - n) < 1e-9 || Math.abs(1 + p / 100 - n) < 1e-9);
        if (!hit) warn.push(tag + " : " + n + " (dans " + s.e + ") n'apparaît pas dans l'énoncé");
      }
      add(s.a); nums(s.m.join(" ")).forEach(n => pool.add(n));
    }
  });
}
console.log("Familles:", Object.keys(X.fam).length, "| cas:", X.cases.length, "| étapes:", X.cases.reduce((a, c) => a + c.st.length, 0));
console.log("Contrôles:", checks, "| échecs:", fail, "| alertes nombres:", warn.length);
warn.forEach(w => console.log("WARN " + w));
process.exit(fail ? 1 : 0);
