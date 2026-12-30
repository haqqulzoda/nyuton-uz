/* Elektr va magnetizm bo'limi — asosiy ma'lumotlar va yordamchilar */
window.ELM = window.ELM || {};
(function (E) {
  E.LECTURES = {}; E.LABINFO = {}; E.SIMS = {}; E.AMALIY = { uz: {}, en: {}, ru: {} };
  const L3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
  E.L3 = L3;
  /* matndagi X_y belgilarini o‘qiladigan ko‘rinishga keltirish (subtitr, ovoz, amaliy va lab matnlari uchun) */
  const SUBM = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ" };
  const subTxt = (str) => typeof str !== "string" ? str : str.replace(/([A-Za-zА-Яа-яα-ωΑ-ΩΦΨ₀ℰ)⟩])_(?:\{([^}]+)\}|([A-Za-zА-Яа-яα-ω0-9‘’]+))/g, (m0, a1, b1, c1) => { const w = b1 || c1; return a1 + ([...w].every((ch) => SUBM[ch]) ? [...w].map((ch) => SUBM[ch]).join("") : "(" + w + ")"); });
  E.subTxt = subTxt;
  const deepSub = (o, skip) => Array.isArray(o) ? o.map((x) => deepSub(x, skip)) : (o && typeof o === "object") ? Object.keys(o).reduce((r, k) => { r[k] = skip.indexOf(k) >= 0 ? o[k] : deepSub(o[k], skip); return r; }, {}) : subTxt(o);
  E.deepSub = deepSub;
  /* to‘liq slayd: t — sarlavha, p — punktlar, n — ma’ruza matni, d — ta’rif/qonun bloklari, e — formulalar zanjiri, a — chizma */
  E.s = (o) => {
    const s = { title: L3(o.t), points: L3(o.p), narration: L3(o.n.map(subTxt)) };
    if (o.d) s.defs = o.d.map((x) => ({ k: x[0], t: L3(x.slice(1)) }));
    if (o.e) s.eqs = o.e.map((x) => ({ tex: x[0], note: x[1] ? L3(x.slice(1)) : null }));
    if (o.a) s.anim = o.a;
    return s;
  };
  E.lec = (k, t, slides) => { E.LECTURES[k] = { title: L3(t), slides }; };
  const pick = (o, l) => {
    if (Array.isArray(o)) return o.map((x) => pick(x, l));
    if (o && typeof o === "object") { if ("uz" in o && "en" in o) return o[l] != null ? o[l] : o.en; const r = {}; for (const k in o) r[k] = pick(o[k], l); return r; }
    return o;
  };
  E.am = (key, o) => { o = deepSub(o, ["f"]); ["uz", "en", "ru"].forEach((l) => { E.AMALIY[l][key] = pick(o, l); }); };
  const A3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
  E.lab = (k, o) => {
    const r = {};
    for (const f in o) {
      if (f === "formulas") r.formulas = o.formulas.map((x) => ({ tex: x.tex, note: A3(deepSub(x.note, [])) }));
      else r[f] = A3(deepSub(o[f], []));
    }
    E.LABINFO[k] = r;
  };

  E.S = {
    secTitle: { uz: "Elektr va magnetizm", en: "Electricity and magnetism", ru: "Электричество и магнетизм" },
    secP: {
      uz: "Elektrostatika, o‘tkazgich va dielektriklar, o‘zgarmas tok, turli muhitlarda tok, magnit maydon va magnetiklar, elektromagnit induksiya, tebranishlar, o‘zgaruvchan tok va elektromagnit to‘lqinlar.",
      en: "Electrostatics, conductors and dielectrics, direct current, current in various media, magnetic field and magnetic materials, electromagnetic induction, oscillations, alternating current and electromagnetic waves.",
      ru: "Электростатика, проводники и диэлектрики, постоянный ток, ток в различных средах, магнитное поле и магнетики, электромагнитная индукция, колебания, переменный ток и электромагнитные волны."
    },
    eyebrow: { uz: "Umumiy fizika · ELMB206 · 3-semestr", en: "General physics · ELMB206 · semester 3", ru: "Общая физика · ELMB206 · 3-й семестр" },
    heroH: { uz: "Elektr va magnetizm fani", en: "Electricity and magnetism", ru: "Электричество и магнетизм" },
    heroP: {
      uz: "O‘zbekiston Milliy universiteti fizika bakalavriati modul dasturi asosida: 30 ta ma’ruza, 15 ta amaliy mashg‘ulot va «Fizika praktikumi 3» ning 11 ta virtual laboratoriya ishi. Hammasi o‘zbek, rus va ingliz tillarida.",
      en: "Built on the National University of Uzbekistan physics bachelor module handbook: 30 lectures, 15 practical sessions and 11 virtual experiments of Physics Laboratory Course 3. Everything in Uzbek, Russian and English.",
      ru: "По модульной программе бакалавриата физики Национального университета Узбекистана: 30 лекций, 15 практических занятий и 11 виртуальных работ «Физического практикума 3». Всё на узбекском, русском и английском языках."
    },
    heroCap: {
      uz: "Ikki nuqtaviy zaryad maydonining kuch chiziqlari va sinov zaryadiga ta’sir etuvchi kuch",
      en: "Field lines of two point charges and the force on a test charge",
      ru: "Силовые линии поля двух точечных зарядов и сила, действующая на пробный заряд"
    },
    mapP: {
      uz: "6 modul, 30 ta ma’ruza. Har bir modulda unga tegishli laboratoriya ishlari ko‘rsatilgan.",
      en: "6 modules, 30 lectures. Each module lists the lab work that goes with it.",
      ru: "6 модулей, 30 лекций. В каждом модуле указаны относящиеся к нему лабораторные работы."
    },
    amP: {
      uz: "Milliy universitet dasturidagi 30 soatlik masala yechish mashg‘ulotlari: 15 ta mavzu. Har birida qisqacha nazariya, asosiy formulalar, yechilgan namunaviy masalalar va mustaqil yechish uchun javobli masalalar bor.",
      en: "The 30 hours of problem-solving classes in the National University syllabus: 15 topics. Each has brief theory, key formulas, worked examples and problems with answers for independent work.",
      ru: "30 часов занятий по решению задач по программе Национального университета: 15 тем. В каждой — краткая теория, основные формулы, разобранные примеры и задачи с ответами для самостоятельного решения."
    },
    footer: {
      uz: "Asos: O‘zbekiston Milliy universiteti, fizika bakalavriati modul qo‘llanmasi (ELMB206 «Elektr va magnetizm», FPKB124.3 «Fizika praktikumi 3»). Adabiyot: Kalashnikov S.G. «Elektr»; Matveyev A.N. «Elektr va magnetizm»; Sivuxin D.V. «Umumiy fizika kursi, III»; Chertov A.G., Vorobyov A.A. masalalar to‘plami.",
      en: "Based on: National University of Uzbekistan, physics bachelor module handbook (ELMB206 “Electricity and magnetism”, FPKB124.3 “Physics Laboratory Course 3”). Textbooks: Kalashnikov, “Electricity”; Matveev, “Electricity and Magnetism”; Sivukhin, “General Physics, vol. III”; Chertov and Vorobyov's problem book.",
      ru: "Основа: Национальный университет Узбекистана, модульный справочник бакалавриата физики (ELMB206 «Электричество и магнетизм», FPKB124.3 «Физический практикум 3»). Литература: Калашников С.Г. «Электричество»; Матвеев А.Н. «Электричество и магнетизм»; Сивухин Д.В. «Общий курс физики, т. III»; задачник Чертова А.Г., Воробьёва А.А."
    },
  };

  E.MODULES = [
    { id: "E1", title: L3(["Vakuumdagi elektrostatika", "Electrostatics in vacuum", "Электростатика в вакууме"]), lec: [1, 2, 3, 4, 5, 6], lab: [2] },
    { id: "E2", title: L3(["O‘tkazgichlar va dielektriklar", "Conductors and dielectrics", "Проводники и диэлектрики"]), lec: [7, 8, 9, 10, 11], lab: [4, 7] },
    { id: "E3", title: L3(["O‘zgarmas elektr toki", "Direct electric current", "Постоянный электрический ток"]), lec: [12, 13, 14, 15, 16, 17], lab: [1, 5, 10, 11] },
    { id: "E4", title: L3(["Magnetostatika va magnetiklar", "Magnetostatics and magnetic materials", "Магнитостатика и магнетики"]), lec: [18, 19, 20, 21, 22], lab: [3, 6, 9] },
    { id: "E5", title: L3(["Elektromagnit induksiya", "Electromagnetic induction", "Электромагнитная индукция"]), lec: [23, 24, 25], lab: [] },
    { id: "E6", title: L3(["Tebranishlar, o‘zgaruvchan tok va to‘lqinlar", "Oscillations, alternating current and waves", "Колебания, переменный ток и волны"]), lec: [26, 27, 28, 29, 30], lab: [8] },
  ];

  /* glossariy: [uz, en, uz-ta’rif, en-ta’rif, ru, ru-ta’rif] — boshqa fayllarda to‘ldiriladi */
  E.GLOSS = [];
  E.gl = (rows) => rows.forEach((r) => E.GLOSS.push(r));

  /* ---------- chizish yordamchilari ---------- */
  const W = 560, H = 420, PI = Math.PI, TAU = 2 * PI;
  const tx = (g, s, x, y, o) => APP.draw.text(g, s, x, y, o);
  const line = (g, pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 1.5; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); };
  const arr = (g, x1, y1, x2, y2, c, w) => APP.draw.arrow(g, x1, y1, x2, y2, c, w || 2);
  const cyc = (t, p) => (t % p) / p;
  const panel = (g, C) => { g.fillStyle = C.dark ? "rgba(12,20,40,.72)" : "rgba(255,255,255,.86)"; APP.draw.rrect(g, 14, 14, W - 28, H - 28, 16); g.fill(); };
  const axes = (g, C, ox, oy, gw, gh, xl, yl) => { arr(g, ox, oy, ox + gw + 12, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 12, C.ink, 1.4); if (xl) tx(g, xl, ox + gw + 6, oy + 20, { size: 15, weight: 700 }); if (yl) tx(g, yl, ox - 8, oy - gh - 22, { size: 15, weight: 700, align: "right" }); };
  const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const POS = "#d8453b", NEG = "#2f6fd6";
  /* nuqtaviy zaryad */
  const chg = (g, x, y, q, r, lab) => {
    r = r || 14; const c = q > 0 ? POS : NEG;
    const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.2, x, y, r);
    gr.addColorStop(0, "#fff"); gr.addColorStop(0.35, c); gr.addColorStop(1, c);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.strokeStyle = "#fff"; g.lineWidth = Math.max(1.6, r / 7); g.beginPath();
    g.moveTo(x - r * 0.45, y); g.lineTo(x + r * 0.45, y); if (q > 0) { g.moveTo(x, y - r * 0.45); g.lineTo(x, y + r * 0.45); } g.stroke();
    if (lab) tx(g, lab, x, y - r - 8, { size: 14, weight: 700, align: "center" });
  };
  /* nuqtaviy zaryadlar maydoni (shartli birliklarda) */
  const field = (qs, x, y) => { let ex = 0, ey = 0; qs.forEach((c) => { const dx = x - c[0], dy = y - c[1], r2 = dx * dx + dy * dy + 1e-6, r3 = r2 * Math.sqrt(r2); ex += c[2] * dx / r3; ey += c[2] * dy / r3; }); return [ex, ey]; };
  const pot = (qs, x, y) => qs.reduce((s, c) => s + c[2] / (Math.hypot(x - c[0], y - c[1]) + 1e-6), 0);
  /* kuch chiziqlari: musbat zaryadlardan chiqadi */
  const flines = (g, qs, col, o) => {
    o = o || {}; const n = o.n || 12, box = o.box || [20, 20, W - 20, H - 20], step = 3;
    qs.forEach((c) => {
      if (c[2] <= 0 && !o.fromNeg) return;
      for (let k = 0; k < n; k++) {
        const a = (k + 0.5) / n * TAU + (o.rot || 0); let x = c[0] + 16 * Math.cos(a), y = c[1] + 16 * Math.sin(a);
        const pts = [[x, y]], sg = c[2] > 0 ? 1 : -1;
        for (let i = 0; i < 700; i++) {
          const f = field(qs, x, y), m = Math.hypot(f[0], f[1]) + 1e-12;
          x += sg * step * f[0] / m; y += sg * step * f[1] / m; pts.push([x, y]);
          if (x < box[0] || y < box[1] || x > box[2] || y > box[3]) break;
          if (qs.some((d) => d !== c && Math.hypot(x - d[0], y - d[1]) < 12)) break;
        }
        line(g, pts, col, o.w || 1.4);
        if (o.arrows !== false && pts.length > 30) { const i = Math.floor(pts.length * 0.45), p = pts[i], q = pts[i + 2]; if (sg > 0) arr(g, p[0], p[1], q[0], q[1], col, 1.4); else arr(g, q[0], q[1], p[0], p[1], col, 1.4); }
      }
    });
  };
  /* ekvipotensial chiziqlar (marching squares, qo‘pol to‘r) */
  const equip = (g, qs, levels, col, box) => {
    box = box || [24, 24, W - 24, H - 24]; const s = 8;
    g.save(); g.strokeStyle = col; g.lineWidth = 1.2; g.setLineDash([4, 4]);
    for (const L0 of levels) {
      g.beginPath();
      for (let x = box[0]; x < box[2]; x += s) for (let y = box[1]; y < box[3]; y += s) {
        const v = [pot(qs, x, y), pot(qs, x + s, y), pot(qs, x + s, y + s), pot(qs, x, y + s)].map((u) => u - L0);
        const P = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], cut = [];
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if ((v[i] > 0) !== (v[j] > 0)) { const t = v[i] / (v[i] - v[j]); cut.push([P[i][0] + t * (P[j][0] - P[i][0]), P[i][1] + t * (P[j][1] - P[i][1])]); } }
        if (cut.length >= 2) { g.moveTo(cut[0][0], cut[0][1]); g.lineTo(cut[1][0], cut[1][1]); }
      }
      g.stroke();
    }
    g.restore();
  };
  /* sxema elementlari */
  const wire = (g, pts, C, w) => line(g, pts, C.ink, w || 2.2);
  const resistor = (g, x1, y1, x2, y2, C, lab) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = 18, b = 9, m = [(x1 + x2) / 2, (y1 + y2) / 2];
    wire(g, [[x1, y1], [m[0] - ux * a, m[1] - uy * a]], C); wire(g, [[m[0] + ux * a, m[1] + uy * a], [x2, y2]], C);
    g.save(); g.translate(m[0], m[1]); g.rotate(Math.atan2(uy, ux)); g.fillStyle = C.surface; g.fillRect(-a, -b, 2 * a, 2 * b); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(-a, -b, 2 * a, 2 * b); g.restore();
    if (lab) tx(g, lab, m[0] - uy * 22, m[1] + ux * 22 + 5, { size: 14, weight: 700, align: "center" });
  };
  const capacitor = (g, x1, y1, x2, y2, C, lab) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, gap = 6, pl = 16, m = [(x1 + x2) / 2, (y1 + y2) / 2];
    wire(g, [[x1, y1], [m[0] - ux * gap, m[1] - uy * gap]], C); wire(g, [[m[0] + ux * gap, m[1] + uy * gap], [x2, y2]], C);
    [-gap, gap].forEach((s) => wire(g, [[m[0] + ux * s - uy * pl, m[1] + uy * s + ux * pl], [m[0] + ux * s + uy * pl, m[1] + uy * s - ux * pl]], C, 3));
    if (lab) tx(g, lab, m[0] - uy * 28, m[1] + ux * 28 + 5, { size: 14, weight: 700, align: "center" });
  };
  const battery = (g, x1, y1, x2, y2, C, lab) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, gap = 5, m = [(x1 + x2) / 2, (y1 + y2) / 2];
    wire(g, [[x1, y1], [m[0] - ux * gap, m[1] - uy * gap]], C); wire(g, [[m[0] + ux * gap, m[1] + uy * gap], [x2, y2]], C);
    wire(g, [[m[0] - ux * gap - uy * 18, m[1] - uy * gap + ux * 18], [m[0] - ux * gap + uy * 18, m[1] - uy * gap - ux * 18]], C, 2.2);
    wire(g, [[m[0] + ux * gap - uy * 9, m[1] + uy * gap + ux * 9], [m[0] + ux * gap + uy * 9, m[1] + uy * gap - ux * 9]], C, 4);
    if (lab) tx(g, lab, m[0] - uy * 30, m[1] + ux * 30 + 5, { size: 14, weight: 700, align: "center" });
  };
  const coil = (g, x1, y1, x2, y2, C, lab) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, a = 30, m = [(x1 + x2) / 2, (y1 + y2) / 2];
    wire(g, [[x1, y1], [m[0] - ux * a, m[1] - uy * a]], C); wire(g, [[m[0] + ux * a, m[1] + uy * a], [x2, y2]], C);
    g.save(); g.translate(m[0], m[1]); g.rotate(Math.atan2(uy, ux)); g.strokeStyle = C.ink; g.lineWidth = 2.2; g.beginPath();
    for (let k = 0; k < 4; k++) g.arc(-a + 7.5 + 15 * k, 0, 7.5, PI, 0, false); g.stroke(); g.restore();
    if (lab) tx(g, lab, m[0] - uy * 24, m[1] + ux * 24 + 5, { size: 14, weight: 700, align: "center" });
  };
  const dot = (g, x, y, c, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r || 3.5, 0, TAU); g.fill(); };
  /* sim bo‘ylab harakatlanuvchi elektronlar (tok) */
  const flow = (g, pts, t, c, sp, gap) => {
    const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
    gap = gap || 26; const off = ((t * (sp || 40)) % gap + gap) % gap;
    for (let s = off; s < tot; s += gap) { let r = s, i = 0; while (i < seg.length && r > seg[i]) { r -= seg[i]; i++; } if (i >= seg.length) break; const f = r / seg[i]; dot(g, pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1]), c, 3); }
  };
  /* tokli sim kesimi: ⊙ (bizga qarab), ⊗ (bizdan) */
  const wireDot = (g, x, y, out, C, r) => { r = r || 12; g.fillStyle = C.surface; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
    if (out) dot(g, x, y, C.ink, 3.5); else { line(g, [[x - r * 0.6, y - r * 0.6], [x + r * 0.6, y + r * 0.6]], C.ink, 2); line(g, [[x - r * 0.6, y + r * 0.6], [x + r * 0.6, y - r * 0.6]], C.ink, 2); } };
  const L = (o) => APP.T(o);
  E.draw = { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, rnd, chg, field, pot, flines, equip, wire, resistor, capacitor, battery, coil, dot, flow, wireDot, POS, NEG, L };

  /* bosh sahifa: ikki zaryad maydoni va sinov zaryadi */
  const A = window.ANIMS = window.ANIMS || {};
  A.elHero = (g, t, C) => {
    panel(g, C);
    const qs = [[190, 210, 1], [370, 210, -1]];
    flines(g, qs, C.accent, { n: 14 });
    equip(g, qs, [-0.03, -0.012, 0.012, 0.03], C.muted);
    chg(g, 190, 210, 1, 18, "+q"); chg(g, 370, 210, -1, 18, "−q");
    const a = t * 0.6, px = 280 + 150 * Math.cos(a), py = 210 + 110 * Math.sin(a);
    const f = field(qs, px, py), m = Math.hypot(f[0], f[1]), k = Math.min(70, 1.4e3 * m) / m;
    arr(g, px, py, px + f[0] * k, py + f[1] * k, C.signal, 2.6); dot(g, px, py, C.signal, 6);
    tx(g, "F = q₀E", px + 12, py - 10, { size: 14, weight: 700, color: C.signal });
  };
})(window.ELM);
