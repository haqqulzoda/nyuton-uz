// Collect every English string the site shows, grouped, for Russian translation.
const fs = require("fs");
const s = fs.readFileSync("/home/claude/nyuton-uz/index.html", "utf8");
const mods = []; const re = /\/\* ==== ([^=]*) ==== \*\//g; let m;
while ((m = re.exec(s))) mods.push({ name: m[1].trim(), start: m.index });
mods.forEach((x, i) => { x.end = i + 1 < mods.length ? mods[i + 1].start : s.length; x.code = s.slice(x.start, x.end).split("</script>")[0]; });
global.window = { addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) };
const groups = {}; const add = (g, t) => { if (typeof t !== "string" || !t.trim() || !/[A-Za-z]/.test(t)) return; (groups[g] = groups[g] || new Set()).add(t); };
const walk = (g, o) => {
  if (Array.isArray(o)) return o.forEach((x) => walk(g, x));
  if (o && typeof o === "object") {
    if ("en" in o && "uz" in o) { const e = o.en; if (typeof e === "string") add(g, e); else if (Array.isArray(e)) e.forEach((x) => typeof x === "string" ? add(g, x) : walk(g, x)); }
    for (const k in o) if (k !== "en" && k !== "uz") walk(g, o[k]);
  }
};
// data modules evaluated
for (const x of mods) {
  if (/^(labinfo_|lectures_|amaliy_en|L\d\d\.js)/.test(x.name) && !x.name.startsWith("amaliy_uz")) {
    try { eval(x.code); } catch (e) { }
  }
}
// lectures: only the final definition (L01..L30 modules override lectures_0x)
const L = window.LECTURES || {};
for (const k of Object.keys(L).sort()) walk("lec_" + k, L[k]);
walk("labinfo", window.LABINFO || {});
const A = window.AMALIY_EN || {};
const walkStr = (g, o) => { if (typeof o === "string") add(g, o); else if (Array.isArray(o)) o.forEach((x) => walkStr(g, x)); else if (o && typeof o === "object") for (const k in o) if (!["chertov", "lectures", "extra"].includes(k)) walkStr(g, o[k]); };
for (const k of Object.keys(A)) walkStr("amaliy", A[k]);
// inline {uz:..., en:"literal"} in code modules (app, core, anims, sims)
const lit = /\ben:\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g;
for (const x of mods) {
  let g = null;
  if (x.name === "app.js") g = "ui"; else if (x.name === "core.js" || x.name === "anims.js") g = "ui";
  else if (/^L\d\d\.js$/.test(x.name) && x.code.includes("window.SIMS")) g = "sims";
  if (!g) continue;
  let mm; while ((mm = lit.exec(x.code))) { try { add(g, eval(mm[1])); } catch (e) { } }
}
// glossary rows [uz, en, uzDef, enDef]
const app = mods.find((x) => x.name === "app.js").code;
const gl = app.slice(app.indexOf("const GLOSS = ["), app.indexOf("];", app.indexOf("const GLOSS = [")) + 2);
const GLOSS = eval("(" + gl.replace("const GLOSS = ", "").replace(/;\s*$/, "") + ")");
GLOSS.forEach((r) => { add("gloss", r[1]); add("gloss", r[3]); });
const out = {}; let tot = 0;
for (const g of Object.keys(groups).sort()) { out[g] = [...groups[g]]; const n = out[g].reduce((a, b) => a + b.length, 0); tot += n; console.log(g.padEnd(12), String(out[g].length).padStart(5), "strings", String(n).padStart(7), "chars"); }
console.log("TOTAL", tot);
fs.writeFileSync("en_strings.json", JSON.stringify(out, null, 1));
