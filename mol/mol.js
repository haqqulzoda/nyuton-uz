/* nyuton.uz — Molekulyar fizika bo‘limi (avtomatik yig'ilgan) */
/* ==== 00_base.js ==== */
/* Molekulyar fizika bo'limi — asosiy ma'lumotlar va yordamchilar */
window.MOL = window.MOL || {};
(function (M) {
  M.LECTURES = {}; M.LABINFO = {}; M.SIMS = {}; M.AMALIY = { uz: {}, en: {}, ru: {} };
  const L3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
  M.L3 = L3;
  /* ixcham slayd: t — [uz,en,ru], p — [[uz…],[en…],[ru…]], n — [uz,en,ru] */
  M.sl = (t, p, n, f, a) => { const o = { title: L3(t), points: L3(p), narration: L3(n) }; if (f) o.formula = f; if (a) o.anim = a; return o; };
  M.lec = (k, t, slides) => { M.LECTURES[k] = { title: L3(t), slides }; };
  const pick = (o, l) => {
    if (Array.isArray(o)) return o.map((x) => pick(x, l));
    if (o && typeof o === "object") { if ("uz" in o && "en" in o) return o[l] != null ? o[l] : o.en; const r = {}; for (const k in o) r[k] = pick(o[k], l); return r; }
    return o;
  };
  M.am = (key, o) => { ["uz", "en", "ru"].forEach((l) => { M.AMALIY[l][key] = pick(o, l); }); };

  M.S = {
    secTitle: { uz: "Molekulyar fizika", en: "Molecular physics", ru: "Молекулярная физика" },
    secP: {
      uz: "Molekulyar-kinetik nazariya, statistik taqsimotlar, termodinamika qonunlari, ko‘chish hodisalari, real gazlar, fazaviy o‘tishlar, suyuqlik va qattiq jismlar.",
      en: "Molecular-kinetic theory, statistical distributions, the laws of thermodynamics, transport phenomena, real gases, phase transitions, liquids and solids.",
      ru: "Молекулярно-кинетическая теория, статистические распределения, законы термодинамики, явления переноса, реальные газы, фазовые переходы, жидкости и твёрдые тела."
    },
    eyebrow: { uz: "Umumiy fizika · MOLB1061 · 2-semestr", en: "General physics · MOLB1061 · semester 2", ru: "Общая физика · MOLB1061 · 2-й семестр" },
    heroH: { uz: "Molekulyar fizika fani", en: "Molecular physics", ru: "Молекулярная физика" },
    heroP: {
      uz: "O‘zbekiston Milliy universiteti fizika bakalavriati modul dasturi asosida: 30 ta ovozli ma’ruza, 15 ta amaliy mashg‘ulot va «Fizika praktikumi 2» ning 15 ta virtual laboratoriya ishi. Hammasi o‘zbek, rus va ingliz tillarida.",
      en: "Built on the National University of Uzbekistan physics bachelor module handbook: 30 narrated lectures, 15 practical sessions and 15 virtual experiments of Physics Laboratory Course 2. Everything in Uzbek, Russian and English.",
      ru: "По модульной программе бакалавриата физики Национального университета Узбекистана: 30 озвученных лекций, 15 практических занятий и 15 виртуальных работ «Физического практикума 2». Всё на узбекском, русском и английском языках."
    },
    heroCap: {
      uz: "Idishdagi gaz molekulalari va ularning tezliklar taqsimoti — Maksvell egri chizig‘i",
      en: "Gas molecules in a box and the distribution of their speeds: the Maxwell curve",
      ru: "Молекулы газа в сосуде и распределение их скоростей — кривая Максвелла"
    },
    mapP: {
      uz: "7 modul, 30 ta ma’ruza. Har bir modulda unga tegishli laboratoriya ishlari ko‘rsatilgan.",
      en: "7 modules, 30 lectures. Each module lists the lab work that goes with it.",
      ru: "7 модулей, 30 лекций. В каждом модуле указаны относящиеся к нему лабораторные работы."
    },
    amP: {
      uz: "Milliy universitet dasturidagi 30 soatlik masala yechish mashg‘ulotlari: 15 ta mavzu. Har birida qisqacha nazariya, asosiy formulalar, yechilgan namunaviy masalalar va mustaqil yechish uchun javobli masalalar bor.",
      en: "The 30 hours of problem-solving classes in the National University syllabus: 15 topics. Each has brief theory, key formulas, worked examples and problems with answers for independent work.",
      ru: "30 часов занятий по решению задач по программе Национального университета: 15 тем. В каждой — краткая теория, основные формулы, разобранные примеры и задачи с ответами для самостоятельного решения."
    },
    footer: {
      uz: "Asos: O‘zbekiston Milliy universiteti, fizika bakalavriati modul qo‘llanmasi (MOLB1061 «Molekulyar fizika», FPKB124.2 «Fizika praktikumi 2»). Adabiyot: Kikoin A.K., Kikoin I.K. «Molekulyar fizika»; Sivuxin D.V. «Termodinamika va molekulyar fizika»; Chertov A.G. masalalar to‘plami.",
      en: "Based on: National University of Uzbekistan, physics bachelor module handbook (MOLB1061 “Molecular physics”, FPKB124.2 “Physics Laboratory Course 2”). Textbooks: Kikoin & Kikoin, “Molecular Physics”; Sivukhin, “Thermodynamics and Molecular Physics”; Chertov's problem book.",
      ru: "Основа: Национальный университет Узбекистана, модульный справочник бакалавриата физики (MOLB1061 «Молекулярная физика», FPKB124.2 «Физический практикум 2»). Литература: Кикоин А.К., Кикоин И.К. «Молекулярная физика»; Сивухин Д.В. «Термодинамика и молекулярная физика»; задачник Чертова А.Г."
    },
  };

  M.MODULES = [
    { id: "T1", title: L3(["Molekulyar-kinetik nazariya asoslari", "Foundations of molecular-kinetic theory", "Основы молекулярно-кинетической теории"]), lec: [1, 2, 3, 4, 5], lab: [15] },
    { id: "T2", title: L3(["Statistik taqsimotlar", "Statistical distributions", "Статистические распределения"]), lec: [6, 7, 8, 9], lab: [] },
    { id: "T3", title: L3(["Termodinamikaning birinchi qonuni", "The first law of thermodynamics", "Первое начало термодинамики"]), lec: [10, 11, 12, 13], lab: [1, 2, 11] },
    { id: "T4", title: L3(["Ko‘chish hodisalari", "Transport phenomena", "Явления переноса"]), lec: [14, 15, 16, 17], lab: [3, 5, 6] },
    { id: "T5", title: L3(["Termodinamikaning ikkinchi qonuni", "The second law of thermodynamics", "Второе начало термодинамики"]), lec: [18, 19, 20, 21], lab: [] },
    { id: "T6", title: L3(["Real gazlar va fazaviy o‘tishlar", "Real gases and phase transitions", "Реальные газы и фазовые переходы"]), lec: [22, 23, 24, 25, 26], lab: [4, 10, 12] },
    { id: "T7", title: L3(["Suyuqliklar va qattiq jismlar", "Liquids and solids", "Жидкости и твёрдые тела"]), lec: [27, 28, 29, 30], lab: [7, 8, 9, 13, 14] },
  ];

  /* glossariy: [uz, en, uz-ta’rif, en-ta’rif, ru, ru-ta’rif] */
  M.GLOSS = [
    ["Modda miqdori", "Amount of substance", "Moddadagi zarralar sonining Avogadro soniga nisbati, ν = N/N_A, mol.", "Number of particles divided by Avogadro's number, ν = N/N_A, mol.", "Количество вещества", "Отношение числа частиц к числу Авогадро, ν = N/N_A, моль."],
    ["Avogadro soni", "Avogadro constant", "1 mol moddadagi zarralar soni, N_A = 6,022·10²³ mol⁻¹.", "Number of particles in one mole, N_A = 6.022·10²³ mol⁻¹.", "Число Авогадро", "Число частиц в одном моле, N_A = 6,022·10²³ моль⁻¹."],
    ["Ideal gaz", "Ideal gas", "Molekulalari o‘zaro faqat to‘qnashganda ta’sirlashadigan va hajmi hisobga olinmaydigan gaz modeli.", "A gas model whose molecules interact only in collisions and have negligible volume.", "Идеальный газ", "Модель газа, молекулы которого взаимодействуют только при столкновениях и не имеют собственного объёма."],
    ["Holat tenglamasi", "Equation of state", "Bosim, hajm va harorat orasidagi bog‘lanish; ideal gaz uchun pV = νRT.", "Relation between pressure, volume and temperature; for an ideal gas pV = νRT.", "Уравнение состояния", "Связь давления, объёма и температуры; для идеального газа pV = νRT."],
    ["Bolsman doimiysi", "Boltzmann constant", "k = R/N_A = 1,38·10⁻²³ J/K.", "k = R/N_A = 1.38·10⁻²³ J/K.", "Постоянная Больцмана", "k = R/N_A = 1,38·10⁻²³ Дж/К."],
    ["Absolyut harorat", "Absolute temperature", "Molekulalar o‘rtacha kinetik energiyasining o‘lchovi, T = t + 273,15 K.", "A measure of the mean kinetic energy of molecules, T = t + 273.15 K.", "Абсолютная температура", "Мера средней кинетической энергии молекул, T = t + 273,15 К."],
    ["Maksvell taqsimoti", "Maxwell distribution", "Ideal gaz molekulalarining tezliklar bo‘yicha taqsimot qonuni.", "The law of distribution of ideal-gas molecules over speeds.", "Распределение Максвелла", "Закон распределения молекул идеального газа по скоростям."],
    ["Eng ehtimolli tezlik", "Most probable speed", "Maksvell egri chizig‘i maksimumiga mos tezlik, v_eh = √(2kT/m).", "The speed at the maximum of the Maxwell curve, v_p = √(2kT/m).", "Наиболее вероятная скорость", "Скорость, соответствующая максимуму кривой Максвелла, v_в = √(2kT/m)."],
    ["Barometrik formula", "Barometric formula", "Bosimning balandlik bo‘yicha kamayishi, p = p₀e^(−Mgh/RT).", "Decrease of pressure with height, p = p₀e^(−Mgh/RT).", "Барометрическая формула", "Убывание давления с высотой, p = p₀e^(−Mgh/RT)."],
    ["Erkinlik darajasi", "Degree of freedom", "Molekula holatini aniqlovchi mustaqil koordinatalar soni, i.", "The number of independent coordinates fixing a molecule's position, i.", "Степень свободы", "Число независимых координат, определяющих положение молекулы, i."],
    ["Ichki energiya", "Internal energy", "Sistema zarralari harakati va o‘zaro ta’siri energiyasi; ideal gaz uchun U = (i/2)νRT.", "Energy of motion and interaction of the particles; for an ideal gas U = (i/2)νRT.", "Внутренняя энергия", "Энергия движения и взаимодействия частиц; для идеального газа U = (i/2)νRT."],
    ["Issiqlik sig‘imi", "Heat capacity", "Haroratni 1 K ga oshirish uchun kerakli issiqlik, C = δQ/dT.", "Heat needed to raise the temperature by 1 K, C = δQ/dT.", "Теплоёмкость", "Теплота, необходимая для нагревания на 1 К, C = δQ/dT."],
    ["Adiabatik jarayon", "Adiabatic process", "Issiqlik almashinuvisiz jarayon, pV^γ = const.", "A process without heat exchange, pV^γ = const.", "Адиабатный процесс", "Процесс без теплообмена, pV^γ = const."],
    ["Erkin yugurish yo‘li", "Mean free path", "Molekulaning ikki to‘qnashish orasidagi o‘rtacha yo‘li, λ = 1/(√2πd²n).", "Mean distance between two collisions, λ = 1/(√2πd²n).", "Средняя длина свободного пробега", "Средний путь молекулы между двумя столкновениями, λ = 1/(√2πd²n)."],
    ["Diffuziya", "Diffusion", "Konsentratsiya gradiyenti tufayli modda ko‘chishi, Fik qonuni j = −D·dn/dx.", "Transfer of matter due to a concentration gradient, Fick's law j = −D·dn/dx.", "Диффузия", "Перенос вещества из-за градиента концентрации, закон Фика j = −D·dn/dx."],
    ["Issiqlik o‘tkazuvchanlik", "Thermal conduction", "Harorat gradiyenti tufayli energiya ko‘chishi, Furye qonuni q = −κ·dT/dx.", "Energy transfer due to a temperature gradient, Fourier's law q = −κ·dT/dx.", "Теплопроводность", "Перенос энергии из-за градиента температуры, закон Фурье q = −κ·dT/dx."],
    ["Karno sikli", "Carnot cycle", "Ikki izoterma va ikki adiabatadan iborat qaytar sikl; η = 1 − T₂/T₁.", "A reversible cycle of two isotherms and two adiabats; η = 1 − T₂/T₁.", "Цикл Карно", "Обратимый цикл из двух изотерм и двух адиабат; η = 1 − T₂/T₁."],
    ["Entropiya", "Entropy", "Holat funksiyasi, dS = δQ/T; Bolsman bo‘yicha S = k ln W.", "A state function, dS = δQ/T; after Boltzmann S = k ln W.", "Энтропия", "Функция состояния, dS = δQ/T; по Больцману S = k ln W."],
    ["Van-der-Vaals tenglamasi", "Van der Waals equation", "Real gaz holat tenglamasi, (p + a/V²)(V − b) = RT (1 mol uchun).", "Equation of state of a real gas, (p + a/V²)(V − b) = RT (per mole).", "Уравнение Ван-дер-Ваальса", "Уравнение состояния реального газа, (p + a/V²)(V − b) = RT (на моль)."],
    ["Kritik nuqta", "Critical point", "Suyuqlik va bug‘ farqi yo‘qoladigan holat: T_k = 8a/(27Rb).", "The state where liquid and vapour become indistinguishable: T_c = 8a/(27Rb).", "Критическая точка", "Состояние, где исчезает различие жидкости и пара: T_к = 8a/(27Rb)."],
    ["Joul–Tomson effekti", "Joule–Thomson effect", "Real gaz drossellanganda haroratining o‘zgarishi.", "Change in temperature of a real gas on throttling.", "Эффект Джоуля–Томсона", "Изменение температуры реального газа при дросселировании."],
    ["Uchlanma nuqta", "Triple point", "Moddaning uch fazasi muvozanatda bo‘ladigan nuqta; suv uchun 273,16 K, 611 Pa.", "The point where three phases coexist; for water 273.16 K, 611 Pa.", "Тройная точка", "Точка равновесия трёх фаз; для воды 273,16 К, 611 Па."],
    ["Solishtirma bug‘lanish issiqligi", "Specific latent heat of vaporisation", "1 kg suyuqlikni bir xil haroratda bug‘ga aylantirish uchun issiqlik, r, J/kg.", "Heat to turn 1 kg of liquid into vapour at constant temperature, r, J/kg.", "Удельная теплота парообразования", "Теплота превращения 1 кг жидкости в пар при постоянной температуре, r, Дж/кг."],
    ["Sirt taranglik", "Surface tension", "Sirt chegarasining birlik uzunligiga ta’sir qiluvchi kuch, σ = F/l.", "Force per unit length of the surface boundary, σ = F/l.", "Поверхностное натяжение", "Сила на единицу длины границы поверхности, σ = F/l."],
    ["Ho‘llash burchagi", "Contact angle", "Suyuqlik sirti va qattiq jism orasidagi burchak θ.", "The angle θ between a liquid surface and a solid.", "Краевой угол", "Угол θ между поверхностью жидкости и твёрдым телом."],
    ["Kristall panjara", "Crystal lattice", "Atomlarning fazodagi davriy joylashuvi; Brave panjaralari 14 ta.", "A periodic arrangement of atoms in space; there are 14 Bravais lattices.", "Кристаллическая решётка", "Периодическое расположение атомов в пространстве; решёток Браве 14."],
    ["Dyulong–Pti qonuni", "Dulong–Petit law", "Qattiq jismning molyar issiqlik sig‘imi ≈ 3R ≈ 25 J/(mol·K).", "Molar heat capacity of a solid ≈ 3R ≈ 25 J/(mol·K).", "Закон Дюлонга–Пти", "Молярная теплоёмкость твёрдого тела ≈ 3R ≈ 25 Дж/(моль·К)."],
    ["Chiziqli kengayish koeffitsiyenti", "Coefficient of linear expansion", "Harorat 1 K ga ortganda nisbiy uzayish, α = Δl/(l₀ΔT).", "Relative elongation per 1 K rise in temperature, α = Δl/(l₀ΔT).", "Коэффициент линейного расширения", "Относительное удлинение при нагревании на 1 К, α = Δl/(l₀ΔT)."],
  ];

  /* ---------- chizish yordamchilari ---------- */
  const W = 560, H = 420, PI = Math.PI, TAU = 2 * PI;
  const tx = (g, s, x, y, o) => APP.draw.text(g, s, x, y, o);
  const line = (g, pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 1.5; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); };
  const arr = (g, x1, y1, x2, y2, c, w) => APP.draw.arrow(g, x1, y1, x2, y2, c, w || 2);
  const cyc = (t, p) => (t % p) / p;
  const panel = (g, C) => { g.fillStyle = C.dark ? "rgba(12,20,40,.72)" : "rgba(255,255,255,.86)"; APP.draw.rrect(g, 14, 14, W - 28, H - 28, 16); g.fill(); };
  const axes = (g, C, ox, oy, gw, gh, xl, yl) => { arr(g, ox, oy, ox + gw + 12, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 12, C.ink, 1.4); if (xl) tx(g, xl, ox + gw + 6, oy + 20, { size: 15, weight: 700 }); if (yl) tx(g, yl, ox - 26, oy - gh - 6, { size: 15, weight: 700 }); };
  /* deterministik «tasodifiy» sonlar */
  const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* qutichadagi gaz zarralari: elastik qaytishlar bilan analitik harakat */
  const gasPos = (k, t, x0, y0, w, h, sp) => {
    const vx = (rnd(k) - 0.5) * 2 * sp, vy = (rnd(k + 50) - 0.5) * 2 * sp;
    const fold = (s, L) => { const m = ((s % (2 * L)) + 2 * L) % (2 * L); return m < L ? m : 2 * L - m; };
    return [x0 + fold(rnd(k + 100) * w + vx * t, w), y0 + fold(rnd(k + 200) * h + vy * t, h), vx, vy];
  };
  const L = (o) => APP.T(o);
  M.draw = { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, rnd, gasPos, L };
})(window.MOL);

/* ==== 01_anims.js ==== */
/* Molekulyar fizika — slayd animatsiyalari */
(function (M) {
  const A = window.ANIMS = window.ANIMS || {};
  const { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, rnd, gasPos, L } = M.draw;
  const maxw = (u) => 4 / Math.sqrt(PI) * u * u * Math.exp(-u * u); // u = v/v_eh

  /* bosh sahifa: qutidagi gaz va tezliklar gistogrammasi */
  A.molHero = (g, t, C) => {
    panel(g, C);
    const x0 = 40, y0 = 50, w = 250, h = 300, N = 70;
    g.strokeStyle = C.ink; g.lineWidth = 2.4; g.strokeRect(x0 - 6, y0 - 6, w + 12, h + 12);
    const bins = new Array(12).fill(0);
    for (let k = 0; k < N; k++) {
      const [x, y, vx, vy] = gasPos(k, t, x0, y0, w, h, 120);
      const sp = Math.hypot(vx, vy) * (0.6 + 0.8 * rnd(k + 9));
      bins[Math.min(11, Math.floor(sp / 18))]++;
      APP.draw.ball(g, x, y, 5, sp > 110 ? C.bad : sp > 60 ? C.signal : C.accent);
    }
    const ox = 330, oy = 350, gw = 190, gh = 210;
    axes(g, C, ox, oy, gw, gh, "v", "f(v)");
    const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60 * 3; pts.push([ox + u / 3 * gw, oy - maxw(u) / 0.84 * gh * 0.95]); }
    line(g, pts, C.accent, 2.6);
    tx(g, "f(v) ∝ v²·e^(−mv²/2kT)", 312, 46, { size: 14, weight: 700, fam: "mono" });
    tx(g, "pV = νRT", 330, 74, { size: 16, weight: 700, fam: "mono", color: C.signal });
  };

  /* gaz bosimi: porshenli silindrda zarbalar */
  A.mol_pressure = (g, t, C) => {
    panel(g, C);
    const x0 = 50, y0 = 70, w = 300, h = 280, N = 50;
    g.strokeStyle = C.ink; g.lineWidth = 3; line(g, [[x0, y0 - 10], [x0, y0 + h], [x0 + w + 40, y0 + h], [x0 + w + 40, y0 - 10]], C.ink, 3);
    const px = x0 + w + 6; g.fillStyle = C.metal; g.fillRect(px, y0 - 10, 26, h + 10); g.fillRect(px + 26, y0 + h / 2 - 8, 120, 16);
    let hits = 0;
    for (let k = 0; k < N; k++) { const [x, y, vx] = gasPos(k, t, x0 + 6, y0 + 6, w - 12, h - 12, 140); if (x > x0 + w - 12 && vx > 0) hits++; APP.draw.ball(g, x, y, 5, C.accent); }
    for (let k = 0; k < 5; k++) arr(g, px - 2, y0 + 30 + k * 55, px + 26, y0 + 30 + k * 55, C.signal, 1.6);
    tx(g, "p = F/S", 410, 290, { size: 18, weight: 700, fam: "mono" });
    tx(g, "p = ⅓·n·m₀·⟨v²⟩", 400, 322, { size: 15, weight: 700, fam: "mono", color: C.signal });
    tx(g, "p = n k T", 410, 352, { size: 16, weight: 700, fam: "mono", color: C.accent });
  };

  /* Broun harakati */
  A.mol_brown = (g, t, C) => {
    panel(g, C);
    const pts = []; let x = 280, y = 210;
    const n = Math.floor(cyc(t, 20) * 400) + 2;
    for (let k = 0; k < n; k++) { pts.push([x, y]); x += (rnd(k) - 0.5) * 34; y += (rnd(k + 900) - 0.5) * 34; x = Math.max(40, Math.min(520, x)); y = Math.max(40, Math.min(380, y)); }
    line(g, pts, C.muted, 1.2);
    for (let k = 0; k < 120; k++) { const [px, py] = gasPos(k, t, 24, 24, 512, 372, 160); g.fillStyle = "rgba(90,140,220,.35)"; g.beginPath(); g.arc(px, py, 2.2, 0, TAU); g.fill(); }
    const p = pts[pts.length - 1]; APP.draw.ball(g, p[0], p[1], 11, C.signal);
    tx(g, "⟨x²⟩ = 2Dt", 40, 390, { size: 16, weight: 700, fam: "mono" });
  };

  /* p–V diagramma: izojarayonlar */
  A.mol_iso = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 360, gw = 420, gh = 290;
    axes(g, C, ox, oy, gw, gh, "V", "p");
    const X = (V) => ox + V / 5 * gw, Y = (p) => oy - p / 5 * gh;
    [2, 4, 7].forEach((c, i) => { const pts = []; for (let V = 0.45; V <= 5; V += 0.05) pts.push([X(V), Y(Math.min(5, c / V))]); line(g, pts, C.grid, 1.4, [4, 4]); tx(g, "T" + (i + 1), X(4.8) - 6, Y(c / 4.8) - 6, { size: 12, color: C.muted }); });
    const ph = Math.floor(t / 4) % 4, q = cyc(t, 4);
    const lab = [{ uz: "izoterma: T = const, pV = const", en: "isotherm: T = const, pV = const", ru: "изотерма: T = const, pV = const" }, { uz: "izobara: p = const, V/T = const", en: "isobar: p = const, V/T = const", ru: "изобара: p = const, V/T = const" }, { uz: "izoxora: V = const, p/T = const", en: "isochore: V = const, p/T = const", ru: "изохора: V = const, p/T = const" }, { uz: "adiabata: pV^γ = const", en: "adiabat: pV^γ = const", ru: "адиабата: pV^γ = const" }][ph];
    let pts = [], P;
    if (ph === 0) { for (let V = 1; V <= 1 + 3 * q; V += 0.03) pts.push([X(V), Y(4 / V)]); }
    else if (ph === 1) { pts = [[X(1), Y(2.5)], [X(1 + 3 * q), Y(2.5)]]; }
    else if (ph === 2) { pts = [[X(2.5), Y(0.8)], [X(2.5), Y(0.8 + 3.4 * q)]]; }
    else { for (let V = 1; V <= 1 + 3 * q; V += 0.03) pts.push([X(V), Y(4 / Math.pow(V, 1.4))]); }
    line(g, pts, C.signal, 3); P = pts[pts.length - 1]; if (P) APP.draw.ball(g, P[0], P[1], 6, C.signal);
    tx(g, L(lab), 110, 60, { size: 15, weight: 700 });
  };

  /* Maksvell taqsimoti: ikki harorat va xarakterli tezliklar */
  A.mol_maxwell = (g, t, C) => {
    panel(g, C);
    const ox = 60, oy = 350, gw = 450, gh = 270, vmax = 1600;
    axes(g, C, ox, oy, gw, gh, "v, m/s", "f(v)");
    const T2 = 300 + 400 * (0.5 - 0.5 * Math.cos(TAU * cyc(t, 8)));
    const vp = (T) => Math.sqrt(2 * 8.314 * T / 0.028);
    const ref = maxw(1) / vp(300), F = (v, v0) => maxw(v / v0) / v0 / ref * gh * 0.9;
    const curve = (T, col) => { const v0 = vp(T), pts = []; for (let i = 0; i <= 160; i++) { const v = i / 160 * vmax; pts.push([ox + v / vmax * gw, oy - F(v, v0)]); } line(g, pts, col, 2.6); return v0; };
    const v1 = curve(300, C.accent), v2 = curve(T2, C.bad);
    [[v1, C.accent], [v2, C.bad]].forEach(([v0, col]) => { [1, 1.128, 1.2247].forEach((k) => { const v = k * v0, x = ox + v / vmax * gw; line(g, [[x, oy], [x, oy - F(v, v0)]], col, 1, [3, 3]); }); });
    for (let v = 0; v <= vmax; v += 400) tx(g, String(v), ox + v / vmax * gw, oy + 18, { size: 11, align: "center", fam: "mono", color: C.muted });
    tx(g, "N₂: T₁ = 300 K", 320, 70, { size: 14, weight: 700, color: C.accent });
    tx(g, "T₂ = " + Math.round(T2) + " K", 320, 94, { size: 14, weight: 700, color: C.bad });
    tx(g, "v_eh : ⟨v⟩ : v_kv = 1 : 1,13 : 1,22", 260, 124, { size: 13, fam: "mono", color: C.muted });
  };

  /* Shtern tajribasi */
  A.mol_stern = (g, t, C) => {
    panel(g, C);
    const cx = 240, cy = 210, R = 150, r0 = 30, w = 1.2;
    const a = t * w;
    g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r0, 0, TAU); g.stroke();
    g.fillStyle = C.bad; g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill();
    // tirqish aylanadi
    const sx = cx + r0 * Math.cos(a), sy = cy + r0 * Math.sin(a); g.fillStyle = C.surface; g.beginPath(); g.arc(sx, sy, 5, 0, TAU); g.fill();
    for (let k = 0; k < 6; k++) { const q = cyc(t + k * 0.13, 0.8); const aa = a - k * 0.25; const r = r0 + q * (R - r0); APP.draw.ball(g, cx + r * Math.cos(aa), cy + r * Math.sin(aa), 3.5, C.signal, false); }
    // cho‘kma: yoy bo‘ylab taqsimot
    for (let k = 0; k < 80; k++) { const d = 0.2 + 0.6 * maxw(0.4 + k / 40) ; const aa = a - 0.3 - k * 0.012; g.fillStyle = `rgba(200,150,30,${Math.min(1, d)})`; g.beginPath(); g.arc(cx + (R - 4) * Math.cos(aa), cy + (R - 4) * Math.sin(aa), 3, 0, TAU); g.fill(); }
    tx(g, "Δs = ω R (R − r) / v", 360, 90, { size: 15, weight: 700, fam: "mono" });
    tx(g, "Ag, T ≈ 1500 K", 400, 120, { size: 13, color: C.muted });
  };

  /* Bolsman taqsimoti: og‘irlik maydonida zarralar */
  A.mol_baro = (g, t, C) => {
    panel(g, C);
    const x0 = 50, y0 = 40, w = 240, h = 330;
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
    for (let k = 0; k < 160; k++) {
      const hh = -Math.log(1 - rnd(k) * 0.98) / 2.2; // eksponensial
      const y = y0 + h - 6 - Math.min(0.98, hh) * (h - 12) + 4 * Math.sin(t * 3 + k);
      const x = x0 + 6 + ((rnd(k + 7) * (w - 12) + t * 40 * (rnd(k + 3) - 0.5)) % (w - 12) + (w - 12)) % (w - 12);
      g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill();
    }
    const ox = 340, oy = 370, gw = 180, gh = 330;
    arr(g, ox, oy, ox + gw, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh, C.ink, 1.4);
    tx(g, "n", ox + gw - 8, oy + 18, { weight: 700 }); tx(g, "h", ox - 18, oy - gh + 10, { weight: 700 });
    const pts = []; for (let i = 0; i <= 60; i++) { const hh = i / 60; pts.push([ox + Math.exp(-2.2 * hh) * (gw - 20), oy - hh * (gh - 20)]); } line(g, pts, C.signal, 2.6);
    tx(g, "n = n₀e^(−m₀gh/kT)", 50, 396, { size: 14, weight: 700, fam: "mono" });
  };

  /* erkinlik darajalari: ikki atomli molekula */
  A.mol_dof = (g, t, C) => {
    panel(g, C);
    const ph = Math.floor(t / 4) % 3;
    const cx = 200 + (ph === 0 ? 80 * Math.sin(t * 1.4) : 0), cy = 210 + (ph === 0 ? 40 * Math.cos(t * 1.1) : 0);
    const a = ph === 1 ? t * 2 : 0.3, d = 60 + (ph === 2 ? 14 * Math.sin(t * 10) : 0);
    const x1 = cx - d / 2 * Math.cos(a), y1 = cy - d / 2 * Math.sin(a), x2 = cx + d / 2 * Math.cos(a), y2 = cy + d / 2 * Math.sin(a);
    if (ph === 2) APP.draw.spring(g, x1, y1, x2, y2, 6, 6, C.ink, 1.6); else line(g, [[x1, y1], [x2, y2]], C.ink, 3);
    APP.draw.ball(g, x1, y1, 20, C.accent); APP.draw.ball(g, x2, y2, 20, C.bad);
    const lab = [{ uz: "ilgarilanma: 3 ta", en: "translational: 3", ru: "поступательные: 3" }, { uz: "aylanma: 2 ta", en: "rotational: 2", ru: "вращательные: 2" }, { uz: "tebranma: 1 ta (2 marta hisoblanadi, yuqori T da)", en: "vibrational: 1 (counted twice, at high T)", ru: "колебательная: 1 (считается дважды, при высоких T)" }][ph];
    tx(g, L(lab), 40, 60, { size: 16, weight: 700 });
    tx(g, "⟨ε⟩ = (i/2) kT", 360, 330, { size: 17, weight: 700, fam: "mono" });
    tx(g, "i = 3 · 5 · 6", 360, 360, { size: 15, fam: "mono", color: C.muted });
  };

  /* vodorod issiqlik sig‘imining haroratga bog‘liqligi */
  A.mol_cv = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 350, gw = 440, gh = 260;
    axes(g, C, ox, oy, gw, gh, "lg T", "C_V/R");
    const X = (lt) => ox + (lt - 1) / 3 * gw, Y = (c) => oy - c / 4 * gh;
    const s = (x, x0, w) => 1 / (1 + Math.exp(-(x - x0) / w));
    const cv = (lt) => 1.5 + s(lt, Math.log10(85), 0.12) + s(lt, Math.log10(6000), 0.12);
    const pts = []; for (let i = 0; i <= 200; i++) { const lt = 1 + 3 * i / 200; pts.push([X(lt), Y(cv(lt))]); } line(g, pts, C.accent, 2.8);
    [1.5, 2.5, 3.5].forEach((c) => { line(g, [[ox, Y(c)], [ox + gw, Y(c)]], C.grid, 1, [4, 4]); tx(g, String(c).replace(".", ","), ox - 30, Y(c) + 4, { size: 12, fam: "mono" }); });
    ["10", "10²", "10³", "10⁴"].forEach((s, k) => tx(g, s, X(k + 1) - 8, oy + 18, { size: 12, fam: "mono", color: C.muted }));
    const lt = 1 + 3 * cyc(t, 8); APP.draw.ball(g, X(lt), Y(cv(lt)), 6, C.signal);
    tx(g, "H₂", 90, 60, { size: 18, weight: 700 });
    tx(g, "T = " + Math.round(Math.pow(10, lt)) + " K", 150, 60, { size: 15, fam: "mono", color: C.signal, weight: 700 });
  };

  /* erkin yugurish yo‘li */
  A.mol_free = (g, t, C) => {
    panel(g, C);
    const obs = []; for (let k = 0; k < 40; k++) obs.push([40 + rnd(k) * 480, 40 + rnd(k + 300) * 340]);
    obs.forEach(([x, y]) => { g.fillStyle = C.dark ? "#3a4560" : "#d4dbe8"; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); });
    // zigzag trayektoriya
    const pts = [[280, 210]]; let x = 280, y = 210;
    for (let k = 0; k < 14; k++) { const a = rnd(k + 77) * TAU, l = 30 + 60 * rnd(k + 33); x = Math.max(30, Math.min(530, x + l * Math.cos(a))); y = Math.max(30, Math.min(390, y + l * Math.sin(a))); pts.push([x, y]); }
    const q = cyc(t, 10) * (pts.length - 1), i = Math.floor(q), f = q - i;
    const shown = pts.slice(0, i + 1); const P = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; shown.push(P);
    line(g, shown, C.signal, 2); shown.slice(1, -1).forEach(([a, b]) => { g.strokeStyle = C.bad; g.lineWidth = 1.5; g.beginPath(); g.arc(a, b, 6, 0, TAU); g.stroke(); });
    APP.draw.ball(g, P[0], P[1], 8, C.signal);
    tx(g, "λ = 1 / (√2 π d² n)", 300, 400, { size: 16, weight: 700, fam: "mono", bg: C.surface });
  };

  /* diffuziya: ikki gazning aralashishi */
  A.mol_diff = (g, t, C) => {
    panel(g, C);
    const x0 = 40, y0 = 80, w = 480, h = 200, q = cyc(t, 12);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
    if (q < 0.08) line(g, [[x0 + w / 2, y0], [x0 + w / 2, y0 + h]], C.ink, 3);
    for (let k = 0; k < 120; k++) {
      const left = k < 60, spread = Math.sqrt(q) * 1.0;
      const base = left ? rnd(k) * 0.5 : 0.5 + rnd(k) * 0.5;
      let xr = base + (rnd(k + 400) - 0.5) * 2 * spread; xr = Math.abs(xr); xr = xr > 1 ? 2 - xr : xr; xr = Math.max(0.01, Math.min(0.99, xr));
      const y = y0 + 6 + rnd(k + 800) * (h - 12) + 3 * Math.sin(t * 5 + k);
      g.fillStyle = left ? C.accent : C.bad; g.beginPath(); g.arc(x0 + xr * w, y, 3.5, 0, TAU); g.fill();
    }
    const oy = 380, gh = 70; line(g, [[x0, oy], [x0 + w, oy]], C.ink, 1.2);
    const pts = []; for (let i = 0; i <= 80; i++) { const xx = i / 80; const z = (xx - 0.5) / Math.max(0.02, 0.35 * Math.sqrt(q)); const n = 0.5 * (1 - Math.tanh(1.2 * z)); pts.push([x0 + xx * w, oy - n * gh]); } line(g, pts, C.accent, 2.4);
    tx(g, "j = −D·dn/dx", 360, 60, { size: 16, weight: 700, fam: "mono" });
  };

  /* uch ko‘chish hodisasi: gradiyent va oqim */
  A.mol_transport = (g, t, C) => {
    panel(g, C);
    const rows = [["Fick", "j = −D · dn/dx", C.accent, { uz: "massa (diffuziya)", en: "mass (diffusion)", ru: "масса (диффузия)" }], ["Fourier", "q = −κ · dT/dx", C.bad, { uz: "energiya (issiqlik o‘tkazuvchanlik)", en: "energy (thermal conduction)", ru: "энергия (теплопроводность)" }], ["Newton", "F/S = −η · du/dz", C.signal, { uz: "impuls (qovushqoqlik)", en: "momentum (viscosity)", ru: "импульс (вязкость)" }]];
    rows.forEach(([nm, f, col, lab], i) => {
      const y = 70 + i * 115;
      const grd = g.createLinearGradient(40, 0, 300, 0); grd.addColorStop(0, col); grd.addColorStop(1, "rgba(255,255,255,0.05)");
      g.fillStyle = grd; g.globalAlpha = 0.35; g.fillRect(40, y, 260, 60); g.globalAlpha = 1;
      for (let k = 0; k < 4; k++) { const xx = 50 + ((t * 60 + k * 65) % 240); arr(g, xx, y + 30, xx + 20, y + 30, col, 2); }
      tx(g, nm, 320, y + 18, { size: 15, weight: 700, color: col }); tx(g, f, 320, y + 42, { size: 15, weight: 700, fam: "mono" }); tx(g, L(lab), 320, y + 64, { size: 12.5, color: C.muted });
    });
    tx(g, "D = ⅓⟨v⟩λ,  κ = ⅓ρ⟨v⟩λc_V,  η = ⅓ρ⟨v⟩λ", 40, 400, { size: 13.5, weight: 700, fam: "mono" });
  };

  /* Karno sikli */
  A.mol_carnot = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 360, gw = 430, gh = 290, gam = 1.4;
    axes(g, C, ox, oy, gw, gh, "V", "p");
    const X = (V) => ox + V / 7 * gw, Y = (p) => oy - p / 5 * gh;
    const V1 = 1, V2 = 2.2, T1 = 4.5, T2 = 3;
    const V3 = V2 * Math.pow(T1 / T2, 1 / (gam - 1)), V4 = V1 * Math.pow(T1 / T2, 1 / (gam - 1));
    const seg = [];
    const iso = (a, b, T) => { const r = []; for (let i = 0; i <= 40; i++) { const V = a + (b - a) * i / 40; r.push([X(V), Y(T / V)]); } return r; };
    const adi = (a, b, Ta) => { const K = Ta * Math.pow(a, gam - 1); const r = []; for (let i = 0; i <= 40; i++) { const V = a + (b - a) * i / 40; r.push([X(V), Y(K / Math.pow(V, gam))]); } return r; };
    const s1 = iso(V1, V2, T1), s2 = adi(V2, V3, T1), s3 = iso(V3, V4, T2), s4 = adi(V4, V1, T2);
    g.fillStyle = "rgba(35,72,208,.10)"; g.beginPath(); [...s1, ...s2, ...s3, ...s4].forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
    line(g, s1, C.bad, 2.6); line(g, s2, C.ink, 2); line(g, s3, C.accent, 2.6); line(g, s4, C.ink, 2);
    const all = [...s1, ...s2, ...s3, ...s4], P = all[Math.floor(cyc(t, 8) * all.length)];
    APP.draw.ball(g, P[0], P[1], 7, C.signal);
    tx(g, "T₁, Q₁", X(1.4), Y(T1 / 1.4) - 10, { size: 13, weight: 700, color: C.bad });
    tx(g, "T₂, Q₂", X(4.2), Y(T2 / 4.2) + 22, { size: 13, weight: 700, color: C.accent });
    tx(g, "η = 1 − T₂/T₁ ≈ 33 %", 290, 70, { size: 16, weight: 700, fam: "mono" });
  };

  /* erkin kengayish va entropiya */
  A.mol_entropy = (g, t, C) => {
    panel(g, C);
    const x0 = 40, y0 = 80, w = 480, h = 200, q = Math.min(1, cyc(t, 9) * 1.6);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
    if (q < 0.05) line(g, [[x0 + w / 2, y0], [x0 + w / 2, y0 + h]], C.ink, 3); else line(g, [[x0 + w / 2, y0], [x0 + w / 2, y0 + 20]], C.ink, 3);
    let right = 0;
    for (let k = 0; k < 40; k++) { const wl = w / 2 + q * w / 2; const [x, y] = gasPos(k, t, x0 + 6, y0 + 6, wl - 12, h - 12, 110); if (x > x0 + w / 2) right++; APP.draw.ball(g, x, y, 5, C.accent); }
    tx(g, "S = k ln W", 60, 330, { size: 18, weight: 700, fam: "mono" });
    tx(g, "ΔS = νR ln(V₂/V₁) > 0", 60, 362, { size: 16, weight: 700, fam: "mono", color: C.signal });
    tx(g, L({ uz: "o‘ngda: ", en: "right half: ", ru: "справа: " }) + right + " / 40", 360, 330, { size: 15, fam: "mono" });
  };

  /* molekulalararo potensial */
  A.mol_lj = (g, t, C) => {
    panel(g, C);
    const ox = 60, oy = 200, gw = 450, gh = 150;
    arr(g, ox, oy, ox + gw + 10, oy, C.ink, 1.4); arr(g, ox, 380, ox, 40, C.ink, 1.4);
    tx(g, "r", ox + gw + 4, oy + 20, { weight: 700 }); tx(g, "E_p(r)", ox + 8, 50, { weight: 700 });
    const r0 = 1, U = (r) => 4 * (Math.pow(r0 / r, 12) - Math.pow(r0 / r, 6));
    const X = (r) => ox + (r - 0.8) / 2.2 * gw, Y = (u) => oy - u * gh;
    const pts = []; for (let i = 0; i <= 200; i++) { const r = 0.9 + 2.1 * i / 200; pts.push([X(r), Y(Math.max(-1.2, Math.min(1.2, U(r))))]); } line(g, pts, C.accent, 2.6);
    const rm = Math.pow(2, 1 / 6); line(g, [[X(rm), oy], [X(rm), Y(-1)]], C.muted, 1, [3, 3]); tx(g, "r₀", X(rm) - 6, oy + 18, { size: 13, weight: 700 });
    // tebranuvchi juftlik
    const E = -0.6, rA = 1.07, rB = 1.45, r = (rA + rB) / 2 + (rB - rA) / 2 * Math.sin(t * 3);
    line(g, [[X(rA), Y(E)], [X(rB), Y(E)]], C.signal, 1.6, [4, 3]); APP.draw.ball(g, X(r), Y(U(r)), 6, C.signal);
    APP.draw.ball(g, 360, 330, 14, C.accent); APP.draw.ball(g, 360 + (r - 0.8) * 70, 330, 14, C.bad);
    tx(g, L({ uz: "itarilish", en: "repulsion", ru: "отталкивание" }), X(1.0) + 14, 100, { size: 12.5, color: C.bad, weight: 700 });
    tx(g, L({ uz: "tortishish", en: "attraction", ru: "притяжение" }), X(2.1), oy - 14, { size: 12.5, color: C.accent, weight: 700 });
  };

  /* Van-der-Vaals izotermalari */
  A.mol_vdw = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 370, gw = 430, gh = 310;
    axes(g, C, ox, oy, gw, gh, "V", "p");
    const P = (v, tt) => 8 * tt / (3 * v - 1) - 3 / (v * v); // keltirilgan
    const X = (v) => ox + (v - 0.35) / 3.2 * gw, Y = (p) => oy - p / 2.2 * gh;
    [0.85, 0.9, 0.95, 1.0, 1.1].forEach((tt) => {
      const pts = []; for (let i = 0; i <= 200; i++) { const v = 0.45 + 3.1 * i / 200; const p = P(v, tt); if (p > -0.2 && p < 2.2) pts.push([X(v), Y(Math.max(0, p))]); }
      line(g, pts, tt === 1 ? C.bad : C.accent, tt === 1 ? 2.6 : 1.6);
    });
    APP.draw.ball(g, X(1), Y(1), 6, C.bad); tx(g, "K", X(1) + 8, Y(1) - 8, { size: 15, weight: 700, color: C.bad });
    // ikki fazali soha (taxminiy)
    const tt = 0.9, ps = 0.647; line(g, [[X(0.6), Y(ps)], [X(2.35), Y(ps)]], C.signal, 2.4, [6, 4]);
    tx(g, "(p + a/V²)(V − b) = RT", 230, 60, { size: 15, weight: 700, fam: "mono" });
    const q = cyc(t, 6); const v = 0.6 + q * 1.75; APP.draw.ball(g, X(v), Y(ps), 6, C.signal);
    tx(g, L({ uz: "suyuqlik + bug‘", en: "liquid + vapour", ru: "жидкость + пар" }), X(1.0), Y(ps) + 22, { size: 12.5, color: C.signal, weight: 700 });
  };

  /* fazaviy diagramma */
  A.mol_phase = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 370, gw = 430, gh = 310;
    axes(g, C, ox, oy, gw, gh, "T", "p");
    const Tt = [ox + 150, oy - 90], Kp = [ox + 390, oy - 270];
    const sub = [], vap = [], mel = [];
    for (let i = 0; i <= 30; i++) { const s = i / 30; sub.push([ox + 20 + s * (Tt[0] - ox - 20), oy - 5 - s * s * 85]); vap.push([Tt[0] + s * (Kp[0] - Tt[0]), Tt[1] - Math.pow(s, 1.6) * (Tt[1] - Kp[1])]); mel.push([Tt[0] - 8 * s, Tt[1] - s * 230]); }
    line(g, sub, C.ink, 2.4); line(g, vap, C.accent, 2.4); line(g, mel, C.ink, 2.4);
    APP.draw.ball(g, Tt[0], Tt[1], 6, C.signal); APP.draw.ball(g, Kp[0], Kp[1], 6, C.bad);
    tx(g, L({ uz: "uchlanma nuqta", en: "triple point", ru: "тройная точка" }), Tt[0] + 10, Tt[1] + 20, { size: 12.5, weight: 700, color: C.signal });
    tx(g, L({ uz: "kritik nuqta", en: "critical point", ru: "критическая точка" }), Kp[0] - 70, Kp[1] - 12, { size: 12.5, weight: 700, color: C.bad });
    tx(g, L({ uz: "qattiq", en: "solid", ru: "твёрдое" }), ox + 40, oy - 200, { size: 15, weight: 700 });
    tx(g, L({ uz: "suyuq", en: "liquid", ru: "жидкость" }), ox + 210, oy - 220, { size: 15, weight: 700 });
    tx(g, L({ uz: "bug‘ (gaz)", en: "vapour (gas)", ru: "пар (газ)" }), ox + 260, oy - 40, { size: 15, weight: 700 });
    const q = cyc(t, 8); const px = ox + 60 + q * 340, py = oy - 150; APP.draw.ball(g, px, py, 6, C.signal);
    tx(g, "dp/dT = r / (T(v₂ − v₁))", 290, 60, { size: 14, weight: 700, fam: "mono" });
  };

  /* kapillyarlik */
  A.mol_capil = (g, t, C) => {
    panel(g, C);
    const lvl = 330; g.fillStyle = "rgba(90,150,230,.35)"; g.fillRect(40, lvl, 480, 50); line(g, [[40, lvl], [520, lvl]], C.accent, 2);
    const rs = [26, 16, 9, 5];
    rs.forEach((r, i) => {
      const x = 90 + i * 85, hh = Math.min(230, 2400 / r) * (0.85 + 0.15 * Math.sin(t * 1.5 + i));
      const yt = lvl - hh; g.fillStyle = "rgba(90,150,230,.55)"; g.beginPath(); g.moveTo(x - r, yt); g.quadraticCurveTo(x, yt + 1.3 * r, x + r, yt); g.lineTo(x + r, lvl + 40); g.lineTo(x - r, lvl + 40); g.closePath(); g.fill();
      g.strokeStyle = C.ink; g.lineWidth = 2; line(g, [[x - r - 2, lvl + 40], [x - r - 2, 80]], C.ink, 2); line(g, [[x + r + 2, lvl + 40], [x + r + 2, 80]], C.ink, 2);
      g.strokeStyle = C.accent; g.beginPath(); g.moveTo(x - r, yt); g.quadraticCurveTo(x, yt + 1.3 * r, x + r, yt); g.stroke();
    });
    // simob
    const x = 450, r = 14, ym = lvl + 12; g.fillStyle = "#9aa3ad"; g.beginPath(); g.moveTo(x - r, ym); g.quadraticCurveTo(x, ym - 1.3 * r, x + r, ym); g.lineTo(x + r, lvl + 40); g.lineTo(x - r, lvl + 40); g.closePath(); g.fill(); line(g, [[x - r - 2, lvl + 40], [x - r - 2, 120]], C.ink, 2); line(g, [[x + r + 2, lvl + 40], [x + r + 2, 120]], C.ink, 2);
    tx(g, "Hg", x - 8, 110, { size: 13, weight: 700 });
    tx(g, "h = 2σ cosθ / (ρ g r)", 160, 50, { size: 15, weight: 700, fam: "mono" });
  };

  /* kristall panjara: tebranuvchi atomlar */
  A.mol_lattice = (g, t, C) => {
    panel(g, C);
    const T = 0.5 + 0.5 * Math.sin(t * 0.5), a = 46;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) {
      const x0 = 70 + i * a + (j % 2) * 0, y0 = 70 + j * a;
      const dx = 8 * T * Math.sin(t * 7 + i * 1.7 + j * 2.3), dy = 8 * T * Math.cos(t * 6.3 + i * 2.1 + j * 1.1);
      if (i < 8) line(g, [[x0, y0], [x0 + a, y0]], C.grid, 1); if (j < 6) line(g, [[x0, y0], [x0, y0 + a]], C.grid, 1);
      APP.draw.ball(g, x0 + dx, y0 + dy, 9, C.accent);
    }
    tx(g, L({ uz: "harorat ortsa tebranish amplitudasi ortadi", en: "higher temperature → larger vibration amplitude", ru: "с ростом температуры амплитуда колебаний растёт" }), 40, 395, { size: 14, weight: 700 });
    tx(g, "T: " + Math.round(100 + 900 * T) + " K", 450, 40, { size: 13, fam: "mono", color: C.muted });
  };

  /* chiziqli issiqlik kengayishi */
  A.mol_expand = (g, t, C) => {
    panel(g, C);
    const q = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 6));
    const x0 = 60, L0 = 360, dl = 40 * q;
    const col = `rgb(${150 + 100 * q},${110 - 60 * q},${90 - 50 * q})`;
    g.fillStyle = col; g.fillRect(x0, 150, L0 + dl, 40); g.strokeStyle = C.ink; g.strokeRect(x0, 150, L0 + dl, 40);
    g.fillStyle = C.muted; g.fillRect(x0 - 14, 120, 14, 100);
    line(g, [[x0, 240], [x0 + L0, 240]], C.muted, 1.4); tx(g, "l₀", x0 + L0 / 2, 262, { size: 15, align: "center", weight: 700 });
    if (dl > 3) { line(g, [[x0 + L0, 240], [x0 + L0 + dl, 240]], C.bad, 3); tx(g, "Δl", x0 + L0 + dl / 2, 262, { size: 14, align: "center", weight: 700, color: C.bad }); }
    for (let k = 0; k < 5; k++) { const y = 340 - ((t * 30 + k * 12) % 40); g.strokeStyle = `rgba(230,90,30,${0.3 + 0.6 * q})`; g.beginPath(); g.moveTo(140 + k * 60, 330); g.quadraticCurveTo(150 + k * 60, y - 10, 140 + k * 60, y - 30); g.stroke(); }
    tx(g, "Δl = α l₀ ΔT", 330, 70, { size: 17, weight: 700, fam: "mono" });
    tx(g, "ΔV = β V₀ ΔT,  β ≈ 3α", 330, 100, { size: 15, weight: 700, fam: "mono", color: C.signal });
  };
})(window.MOL);

/* ==== L01_05.js ==== */
/* Molekulyar fizika — 1–5-ma'ruzalar: MKN asoslari */
(function (M) {
  const s = M.sl;

  M.lec("L01", ["Kirish. Molekulyar fizika predmeti va usullari", "Introduction. The subject and methods of molecular physics", "Введение. Предмет и методы молекулярной физики"], [
    s(["Molekulyar fizika nimani o‘rganadi", "What molecular physics studies", "Что изучает молекулярная физика"],
      [["Juda ko‘p zarradan iborat sistemalarning xossalari", "Gaz, suyuqlik va qattiq jismlarning issiqlik hodisalari", "Makroskopik kattaliklar (p, V, T) va mikroskopik harakat orasidagi bog‘lanish"],
       ["Properties of systems made of a huge number of particles", "Thermal phenomena in gases, liquids and solids", "Links between macroscopic quantities (p, V, T) and microscopic motion"],
       ["Свойства систем из огромного числа частиц", "Тепловые явления в газах, жидкостях и твёрдых телах", "Связь макроскопических величин (p, V, T) с микроскопическим движением"]],
      ["Molekulyar fizika moddaning xossalarini uni tashkil etuvchi molekulalarning harakati va o‘zaro ta’siri orqali tushuntiradi. Bir litr havoda taxminan o‘n besh tartibli ko‘p molekula bor, shuning uchun ularning har birini kuzatish emas, o‘rtacha qiymatlar bilan ishlash kerak.",
       "Molecular physics explains the properties of matter through the motion and interaction of the molecules it is made of. A litre of air holds around ten to the power of twenty-two molecules, so instead of following each one we work with average values.",
       "Молекулярная физика объясняет свойства вещества через движение и взаимодействие составляющих его молекул. В литре воздуха около десяти в двадцать второй степени молекул, поэтому вместо слежения за каждой мы работаем со средними величинами."], null, "molHero"),
    s(["Ikki yondashuv: statistik va termodinamik", "Two approaches: statistical and thermodynamic", "Два подхода: статистический и термодинамический"],
      [["Statistik (molekulyar-kinetik) usul: zarralar modeli + ehtimollik nazariyasi", "Termodinamik usul: tajribadan olingan umumiy qonunlar, modelsiz", "Ikki usul bir-birini to‘ldiradi"],
       ["Statistical (molecular-kinetic) method: a particle model plus probability theory", "Thermodynamic method: general laws from experiment, no model", "The two methods complement each other"],
       ["Статистический (молекулярно-кинетический) метод: модель частиц + теория вероятностей", "Термодинамический метод: общие законы из опыта, без модели", "Методы дополняют друг друга"]],
      ["Statistik usulda moddaning modeli quriladi va molekulalar harakatini o‘rtachalash orqali makroskopik xossalar topiladi. Termodinamika esa ichki tuzilishga murojaat qilmay, energiya saqlanishi va jarayonlar yo‘nalishi haqidagi tajriba qonunlariga tayanadi.",
       "In the statistical method we build a model of matter and obtain macroscopic properties by averaging molecular motion. Thermodynamics instead makes no reference to inner structure and relies on experimental laws about energy conservation and the direction of processes.",
       "В статистическом методе строят модель вещества и находят макроскопические свойства усреднением движения молекул. Термодинамика же не обращается к внутреннему строению и опирается на опытные законы сохранения энергии и направленности процессов."]),
    s(["MKN ning uch asosiy qoidasi", "Three basic statements of molecular-kinetic theory", "Три основных положения МКТ"],
      [["Modda molekula va atomlardan tashkil topgan", "Molekulalar uzluksiz va tartibsiz harakatda", "Molekulalar o‘zaro tortishadi va itarishadi"],
       ["Matter consists of molecules and atoms", "Molecules are in continuous random motion", "Molecules attract and repel one another"],
       ["Вещество состоит из молекул и атомов", "Молекулы находятся в непрерывном хаотическом движении", "Молекулы притягиваются и отталкиваются"]],
      ["Molekulyar-kinetik nazariya uchta qoidaga asoslanadi. Bu qoidalar diffuziya, Broun harakati, gazlarning bosimi va qattiq jismlarning mustahkamligi kabi ko‘plab tajriba faktlari bilan tasdiqlangan.",
       "Molecular-kinetic theory rests on three statements. They are confirmed by many experimental facts: diffusion, Brownian motion, gas pressure and the strength of solids.",
       "Молекулярно-кинетическая теория основана на трёх положениях. Они подтверждены многими опытными фактами: диффузией, броуновским движением, давлением газов и прочностью твёрдых тел."]),
    s(["Tarixiy rivojlanish", "Historical development", "Историческое развитие"],
      [["Demokrit: atomlar g‘oyasi; Lomonosov: issiqlik — zarralar harakati", "Dalton, Avogadro: kimyoviy atomistika; Klauzius, Maksvell, Bolsman: kinetik nazariya", "Perren (1908): Broun harakati orqali atomlar mavjudligini isbotladi"],
       ["Democritus: the idea of atoms; Lomonosov: heat is motion of particles", "Dalton, Avogadro: chemical atomism; Clausius, Maxwell, Boltzmann: kinetic theory", "Perrin (1908) proved atoms exist through Brownian motion"],
       ["Демокрит: идея атомов; Ломоносов: теплота — движение частиц", "Дальтон, Авогадро: химическая атомистика; Клаузиус, Максвелл, Больцман: кинетическая теория", "Перрен (1908) доказал существование атомов через броуновское движение"]],
      ["Atomlar g‘oyasi qadimiy, ammo uni fizik nazariyaga XIX asrda Klauzius, Maksvell va Bolsman aylantirdi. XX asr boshida Eynshteynning Broun harakati nazariyasi va Perrenning tajribalari atomlar real ekanini uzil-kesil isbotladi.",
       "The idea of atoms is ancient, but Clausius, Maxwell and Boltzmann turned it into a physical theory in the nineteenth century. Early in the twentieth century Einstein's theory of Brownian motion and Perrin's experiments proved conclusively that atoms are real.",
       "Идея атомов древняя, но в физическую теорию её превратили в XIX веке Клаузиус, Максвелл и Больцман. В начале XX века теория броуновского движения Эйнштейна и опыты Перрена окончательно доказали реальность атомов."]),
    s(["Termodinamik sistema va parametrlar", "Thermodynamic system and parameters", "Термодинамическая система и параметры"],
      [["Sistema — tekshirilayotgan jismlar majmui, qolgani — tashqi muhit", "Holat parametrlari: bosim p, hajm V, harorat T, modda miqdori ν", "Muvozanat holat: parametrlar vaqt bo‘yicha o‘zgarmaydi"],
       ["A system is the set of bodies under study; everything else is the surroundings", "State parameters: pressure p, volume V, temperature T, amount of substance ν", "Equilibrium state: parameters do not change with time"],
       ["Система — совокупность изучаемых тел, остальное — внешняя среда", "Параметры состояния: давление p, объём V, температура T, количество вещества ν", "Равновесное состояние: параметры не меняются со временем"]],
      ["Termodinamik sistema holati bir necha makroskopik parametr bilan beriladi. Agar tashqi sharoit o‘zgarmasa, har qanday sistema oxir-oqibat muvozanat holatiga keladi va unda barcha parametrlar o‘zgarmay qoladi.",
       "The state of a thermodynamic system is given by a few macroscopic parameters. If the external conditions do not change, any system eventually reaches equilibrium, where all parameters stay constant.",
       "Состояние термодинамической системы задаётся несколькими макроскопическими параметрами. Если внешние условия не меняются, любая система со временем приходит в равновесие, где все параметры постоянны."]),
    s(["Jarayonlar va holat funksiyalari", "Processes and state functions", "Процессы и функции состояния"],
      [["Jarayon — sistema holatining o‘zgarishi", "Kvazistatik jarayon — muvozanat holatlar ketma-ketligi, grafikda chiziq", "Holat funksiyalari (U, S) faqat holatga, ish va issiqlik esa yo‘lga bog‘liq"],
       ["A process is a change in the state of a system", "A quasi-static process is a sequence of equilibrium states, drawn as a line", "State functions (U, S) depend only on the state; work and heat depend on the path"],
       ["Процесс — изменение состояния системы", "Квазистатический процесс — последовательность равновесных состояний, на графике линия", "Функции состояния (U, S) зависят только от состояния, а работа и теплота — от пути"]],
      ["Agar jarayon juda sekin borsa, sistema har lahzada muvozanatga yaqin bo‘ladi va uni p–V diagrammada chiziq bilan tasvirlash mumkin. Bu kursda ko‘riladigan barcha grafiklar shunday kvazistatik jarayonlarga tegishli.",
       "If a process runs very slowly, the system is close to equilibrium at every moment and can be drawn as a line on a p–V diagram. All the graphs in this course refer to such quasi-static processes.",
       "Если процесс идёт очень медленно, система в каждый момент близка к равновесию и её можно изобразить линией на p–V-диаграмме. Все графики этого курса относятся к таким квазистатическим процессам."], null, "mol_iso"),
    s(["Kursning tuzilishi", "Structure of the course", "Структура курса"],
      [["MKN asoslari, statistik taqsimotlar", "Termodinamikaning birinchi va ikkinchi qonunlari, ko‘chish hodisalari", "Real gazlar, fazaviy o‘tishlar, suyuqlik va qattiq jismlar"],
       ["Foundations of molecular-kinetic theory, statistical distributions", "The first and second laws of thermodynamics, transport phenomena", "Real gases, phase transitions, liquids and solids"],
       ["Основы МКТ, статистические распределения", "Первое и второе начала термодинамики, явления переноса", "Реальные газы, фазовые переходы, жидкости и твёрдые тела"]],
      ["Kurs yetti moduldan iborat: avval ideal gaz modeli va taqsimotlar, so‘ng termodinamika qonunlari va ko‘chish hodisalari, oxirida real moddalar. Har modulga amaliy mashg‘ulotlar va laboratoriya ishlari biriktirilgan.",
       "The course has seven modules: first the ideal-gas model and distributions, then the laws of thermodynamics and transport phenomena, and finally real substances. Each module has its practical sessions and laboratory work.",
       "Курс состоит из семи модулей: сначала модель идеального газа и распределения, затем законы термодинамики и явления переноса, в конце — реальные вещества. К каждому модулю привязаны практические занятия и лабораторные работы."]),
  ]);

  M.lec("L02", ["Moddaning tuzilishi. Molekulalarning o‘lchami va massasi", "The structure of matter. Size and mass of molecules", "Строение вещества. Размеры и масса молекул"], [
    s(["Atom va molekula", "Atoms and molecules", "Атомы и молекулы"],
      [["Molekula — moddaning kimyoviy xossalarini saqlovchi eng kichik zarra", "Atom o‘lchami ~10⁻¹⁰ m (1 Å)", "Suv molekulasi diametri ≈ 3·10⁻¹⁰ m"],
       ["A molecule is the smallest particle that keeps a substance's chemical properties", "Atomic size ~10⁻¹⁰ m (1 Å)", "A water molecule is ≈ 3·10⁻¹⁰ m across"],
       ["Молекула — наименьшая частица, сохраняющая химические свойства вещества", "Размер атома ~10⁻¹⁰ м (1 Å)", "Диаметр молекулы воды ≈ 3·10⁻¹⁰ м"]],
      ["Molekulalar juda kichik: ularning o‘lchami angstrem tartibida, ya’ni metrning o‘n milliarddan bir qismi. Bunday o‘lchamlarni yog‘ tomchisining suv sirtida yoyilishi yoki rentgen difraksiyasi orqali baholash mumkin.",
       "Molecules are tiny: their size is of the order of an angstrom, a ten-billionth of a metre. Such sizes can be estimated from an oil drop spreading on water or from X-ray diffraction.",
       "Молекулы очень малы: их размер порядка ангстрема, то есть десятимиллиардной доли метра. Такие размеры можно оценить по растеканию капли масла на воде или по дифракции рентгеновских лучей."]),
    s(["Nisbiy molekulyar massa va mol", "Relative molecular mass and the mole", "Относительная молекулярная масса и моль"],
      [["Atom massa birligi: 1 u = m(¹²C)/12 = 1,66·10⁻²⁷ kg", "Mol — 12 g uglerod-12 dagi atomlar soniga teng zarralar miqdori", "Molyar massa M = M_r·10⁻³ kg/mol"],
       ["Atomic mass unit: 1 u = m(¹²C)/12 = 1.66·10⁻²⁷ kg", "A mole contains as many particles as there are atoms in 12 g of carbon-12", "Molar mass M = M_r·10⁻³ kg/mol"],
       ["Атомная единица массы: 1 а.е.м. = m(¹²C)/12 = 1,66·10⁻²⁷ кг", "Моль — количество частиц, равное числу атомов в 12 г углерода-12", "Молярная масса M = M_r·10⁻³ кг/моль"]],
      ["Molekulalar massasini kilogrammda ifodalash noqulay, shuning uchun atom massa birligi kiritilgan. Modda miqdorining birligi mol bo‘lib, molyar massa grammda olingan nisbiy molekulyar massaga son jihatdan teng.",
       "Expressing molecular masses in kilograms is awkward, so the atomic mass unit was introduced. The unit of amount of substance is the mole, and the molar mass in grams is numerically equal to the relative molecular mass.",
       "Выражать массы молекул в килограммах неудобно, поэтому введена атомная единица массы. Единица количества вещества — моль, а молярная масса в граммах численно равна относительной молекулярной массе."], "\\nu=\\dfrac{m}{M}=\\dfrac{N}{N_A},\\qquad m_0=\\dfrac{M}{N_A}"),
    s(["Avogadro soni", "Avogadro's number", "Число Авогадро"],
      [["N_A = 6,022·10²³ mol⁻¹", "Bitta molekula massasi m₀ = M/N_A: H₂O uchun 3·10⁻²⁶ kg", "Konsentratsiya n = N/V; normal sharoitda n_L = 2,69·10²⁵ m⁻³ (Loshmidt soni)"],
       ["N_A = 6.022·10²³ mol⁻¹", "Mass of one molecule m₀ = M/N_A: 3·10⁻²⁶ kg for H₂O", "Concentration n = N/V; at standard conditions n_L = 2.69·10²⁵ m⁻³ (Loschmidt number)"],
       ["N_A = 6,022·10²³ моль⁻¹", "Масса одной молекулы m₀ = M/N_A: для H₂O 3·10⁻²⁶ кг", "Концентрация n = N/V; при нормальных условиях n_L = 2,69·10²⁵ м⁻³ (число Лошмидта)"]],
      ["Avogadro soni bir moldagi zarralar sonini bildiradi va makro dunyo bilan mikro dunyoni bog‘laydi. Masalan, bir stakan suvda o‘n molga yaqin, ya’ni olti marta o‘n yigirma to‘rtinchi darajali molekula bor.",
       "Avogadro's number is the number of particles in a mole and links the macroscopic world with the microscopic one. A glass of water, for example, holds about ten moles, roughly six times ten to the twenty-fourth molecules.",
       "Число Авогадро — число частиц в одном моле; оно связывает макро- и микромир. Например, в стакане воды около десяти молей, то есть примерно шесть на десять в двадцать четвёртой степени молекул."]),
    s(["Molekulalar o‘lchamini baholash", "Estimating molecular size", "Оценка размеров молекул"],
      [["Suyuqlikda molekulalar zich joylashgan: d ≈ (M/(ρN_A))^(1/3)", "Suv uchun d ≈ 3·10⁻¹⁰ m", "Yog‘ pardasi usuli: d ≈ V/S"],
       ["In a liquid molecules are packed tightly: d ≈ (M/(ρN_A))^(1/3)", "For water d ≈ 3·10⁻¹⁰ m", "Oil-film method: d ≈ V/S"],
       ["В жидкости молекулы упакованы плотно: d ≈ (M/(ρN_A))^(1/3)", "Для воды d ≈ 3·10⁻¹⁰ м", "Метод масляной плёнки: d ≈ V/S"]],
      ["Suyuqlikda molekulalar bir-biriga tegib turadi deb hisoblasak, bitta molekulaga to‘g‘ri keladigan hajmdan kub ildiz olib, uning o‘lchamini baholaymiz. Suv uchun bu taxminan uch angstrem beradi, bu boshqa usullar natijasiga yaxshi mos keladi.",
       "If we assume molecules in a liquid touch each other, the cube root of the volume per molecule estimates its size. For water this gives about three angstroms, in good agreement with other methods.",
       "Считая, что в жидкости молекулы касаются друг друга, оцениваем их размер как кубический корень из объёма, приходящегося на одну молекулу. Для воды это около трёх ангстрем, что хорошо согласуется с другими методами."], "d\\approx\\sqrt[3]{\\dfrac{M}{\\rho N_A}}"),
    s(["Broun harakati", "Brownian motion", "Броуновское движение"],
      [["Suyuqlikdagi mayda zarrachalarning tartibsiz harakati (Broun, 1827)", "Sababi — molekulalar zarbalarining muvozanatlashmasligi", "Eynshteyn: ⟨x²⟩ = 2Dt, D = kT/(6πηr)"],
       ["The random motion of small particles in a liquid (Brown, 1827)", "It is caused by unbalanced impacts of molecules", "Einstein: ⟨x²⟩ = 2Dt, D = kT/(6πηr)"],
       ["Хаотическое движение мелких частиц в жидкости (Броун, 1827)", "Причина — неуравновешенность ударов молекул", "Эйнштейн: ⟨x²⟩ = 2Dt, D = kT/(6πηr)"]],
      ["Mikroskopda suyuqlikdagi mayda zarrachalar to‘xtovsiz tartibsiz harakatlanadi. Eynshteyn ko‘rsatdiki, siljish kvadratining o‘rtachasi vaqtga proporsional, va Perren shu formuladan Avogadro sonini o‘lchadi.",
       "Under a microscope tiny particles in a liquid move ceaselessly and at random. Einstein showed that the mean square displacement grows in proportion to time, and Perrin used this formula to measure Avogadro's number.",
       "Под микроскопом мелкие частицы в жидкости непрерывно и хаотически движутся. Эйнштейн показал, что средний квадрат смещения пропорционален времени, и Перрен по этой формуле измерил число Авогадро."], "\\langle x^{2}\\rangle=2Dt,\\qquad D=\\dfrac{kT}{6\\pi\\eta r}", "mol_brown"),
    s(["Diffuziya va molekulalararo kuchlar", "Diffusion and intermolecular forces", "Диффузия и межмолекулярные силы"],
      [["Diffuziya — moddalarning o‘z-o‘zidan aralashishi, harorat ortsa tezlashadi", "Qattiq jismlarning mustahkamligi — tortishish kuchlari", "Suyuqlik va qattiq jismlarning siqilmasligi — itarilish kuchlari"],
       ["Diffusion is the spontaneous mixing of substances, faster at higher temperature", "The strength of solids shows attractive forces", "The incompressibility of liquids and solids shows repulsive forces"],
       ["Диффузия — самопроизвольное перемешивание веществ, ускоряется с ростом температуры", "Прочность твёрдых тел — силы притяжения", "Несжимаемость жидкостей и твёрдых тел — силы отталкивания"]],
      ["Diffuziya molekulalar harakatining eng oddiy dalilidir: hid xonaga tarqaladi, siyoh suvda yoyiladi. Qattiq jismni cho‘zish qiyinligi molekulalar tortishishini, siqish qiyinligi esa ularning yaqin masofada itarishini ko‘rsatadi.",
       "Diffusion is the simplest evidence of molecular motion: a smell spreads through a room, ink spreads in water. The difficulty of stretching a solid shows that molecules attract, and the difficulty of compressing it shows that they repel at short range.",
       "Диффузия — простейшее доказательство движения молекул: запах распространяется по комнате, чернила растекаются в воде. Трудность растяжения твёрдого тела говорит о притяжении молекул, а трудность сжатия — об их отталкивании на малых расстояниях."], null, "mol_diff"),
    s(["Moddaning agregat holatlari", "States of matter", "Агрегатные состояния вещества"],
      [["Gaz: molekulalar orasi d dan ancha katta, o‘zaro ta’sir kuchsiz", "Suyuqlik: yaqin tartib, molekulalar «sakrab» ko‘chadi", "Qattiq jism: uzoq tartib (kristall), atomlar muvozanat atrofida tebranadi"],
       ["Gas: distances much larger than d, weak interaction", "Liquid: short-range order, molecules move by hops", "Solid: long-range order (crystal), atoms vibrate about equilibrium"],
       ["Газ: расстояния много больше d, слабое взаимодействие", "Жидкость: ближний порядок, молекулы перемещаются скачками", "Твёрдое тело: дальний порядок (кристалл), атомы колеблются около положений равновесия"]],
      ["Agregat holat molekulalar kinetik energiyasi va o‘zaro ta’sir potensial energiyasi nisbati bilan belgilanadi. Gazda kinetik energiya ustun, qattiq jismda esa potensial energiya, suyuqlik esa oraliq holatdir.",
       "The state of matter is set by the ratio of the molecules' kinetic energy to their interaction energy. In a gas kinetic energy dominates, in a solid potential energy does, and a liquid lies in between.",
       "Агрегатное состояние определяется соотношением кинетической энергии молекул и потенциальной энергии их взаимодействия. В газе преобладает кинетическая энергия, в твёрдом теле — потенциальная, жидкость занимает промежуточное положение."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["ν = m/M = N/N_A, m₀ = M/N_A", "Molekula o‘lchami ~10⁻¹⁰ m", "Broun harakati va diffuziya — MKN ning tajriba dalillari"],
       ["ν = m/M = N/N_A, m₀ = M/N_A", "Molecular size ~10⁻¹⁰ m", "Brownian motion and diffusion are experimental evidence for the theory"],
       ["ν = m/M = N/N_A, m₀ = M/N_A", "Размер молекулы ~10⁻¹⁰ м", "Броуновское движение и диффузия — опытные доказательства МКТ"]],
      ["Bu ma’ruzada modda miqdori, molyar massa va Avogadro sonini kiritdik hamda molekulalar o‘lchamini baholadik. Keyingi ma’ruzada harorat tushunchasi va uni o‘lchash usullarini ko‘rib chiqamiz.",
       "In this lecture we introduced amount of substance, molar mass and Avogadro's number and estimated molecular size. Next we look at the concept of temperature and how it is measured.",
       "В этой лекции мы ввели количество вещества, молярную массу и число Авогадро и оценили размеры молекул. Далее рассмотрим понятие температуры и способы её измерения."]),
  ]);

  M.lec("L03", ["Harorat. Termometriya va harorat shkalalari", "Temperature. Thermometry and temperature scales", "Температура. Термометрия и температурные шкалы"], [
    s(["Issiqlik muvozanati va harorat", "Thermal equilibrium and temperature", "Тепловое равновесие и температура"],
      [["Tegib turgan jismlar oxir-oqibat issiqlik muvozanatiga keladi", "Harorat — muvozanatdagi jismlar uchun bir xil bo‘lgan kattalik", "Termodinamikaning nolinchi qonuni: A~C va B~C bo‘lsa, A~B"],
       ["Bodies in contact eventually reach thermal equilibrium", "Temperature is the quantity that is equal for bodies in equilibrium", "Zeroth law: if A~C and B~C, then A~B"],
       ["Соприкасающиеся тела со временем приходят в тепловое равновесие", "Температура — величина, одинаковая для тел в равновесии", "Нулевое начало: если A~C и B~C, то A~B"]],
      ["Ikki jism tegib tursa, issiqlik issiqrog‘idan sovuqrog‘iga o‘tadi va oxir-oqibat muvozanat qaror topadi. Harorat aynan shu muvozanatda tenglashadigan kattalik bo‘lib, nolinchi qonun termometr yordamida haroratni solishtirish imkonini beradi.",
       "When two bodies touch, heat flows from the hotter to the colder until equilibrium is reached. Temperature is exactly the quantity that becomes equal in that equilibrium, and the zeroth law allows temperatures to be compared with a thermometer.",
       "При контакте двух тел теплота переходит от более нагретого к менее нагретому, пока не установится равновесие. Температура — именно та величина, которая выравнивается при этом, а нулевое начало позволяет сравнивать температуры с помощью термометра."]),
    s(["Termometrik kattaliklar", "Thermometric properties", "Термометрические величины"],
      [["Haroratga bog‘liq xossa tanlanadi: hajm, bosim, qarshilik, termo-EYuK, nurlanish", "Simobli va spirtli termometr — suyuqlik hajmi", "Qarshilik termometri, termopara, pirometr"],
       ["A temperature-dependent property is chosen: volume, pressure, resistance, thermo-emf, radiation", "Mercury and alcohol thermometers use liquid volume", "Resistance thermometer, thermocouple, pyrometer"],
       ["Выбирают свойство, зависящее от температуры: объём, давление, сопротивление, термо-ЭДС, излучение", "Ртутный и спиртовой термометры — объём жидкости", "Термометр сопротивления, термопара, пирометр"]],
      ["Haroratni bevosita o‘lchab bo‘lmaydi, shuning uchun unga bog‘liq biror xossa tanlanadi va darajalanadi. Turli termometrlar faqat darajalash nuqtalarida bir xil ko‘rsatadi, ular orasida esa biroz farq qilishi mumkin.",
       "Temperature cannot be measured directly, so a property depending on it is chosen and calibrated. Different thermometers agree exactly only at the calibration points and may differ slightly between them.",
       "Температуру нельзя измерить непосредственно, поэтому выбирают зависящее от неё свойство и градуируют его. Разные термометры совпадают точно лишь в точках градуировки, а между ними могут немного расходиться."]),
    s(["Selsiy shkalasi va gaz termometri", "The Celsius scale and the gas thermometer", "Шкала Цельсия и газовый термометр"],
      [["Selsiy: muzning erishi 0 °C, suvning qaynashi 100 °C (1 atm)", "Doimiy hajmli gaz termometri: p = p₀(1 + αt), α ≈ 1/273,15 K⁻¹", "Siyrak gazlar uchun α barcha gazlarda bir xil"],
       ["Celsius: ice melts at 0 °C, water boils at 100 °C (1 atm)", "Constant-volume gas thermometer: p = p₀(1 + αt), α ≈ 1/273.15 K⁻¹", "For dilute gases α is the same for all gases"],
       ["Цельсий: таяние льда 0 °C, кипение воды 100 °C (1 атм)", "Газовый термометр постоянного объёма: p = p₀(1 + αt), α ≈ 1/273,15 К⁻¹", "Для разреженных газов α одинаков у всех газов"]],
      ["Gaz termometri eng aniq termometrlardan biri: doimiy hajmdagi siyrak gaz bosimi haroratga chiziqli bog‘liq. Muhimi, bosim koeffitsiyenti barcha siyrak gazlar uchun bir xil bo‘lib chiqadi, bu esa moddaga bog‘liq bo‘lmagan shkala qurish imkonini beradi.",
       "The gas thermometer is one of the most accurate: the pressure of a dilute gas at constant volume depends linearly on temperature. Importantly, the pressure coefficient turns out to be the same for all dilute gases, which allows a scale independent of the substance.",
       "Газовый термометр — один из самых точных: давление разреженного газа при постоянном объёме линейно зависит от температуры. Важно, что коэффициент давления одинаков для всех разреженных газов, что позволяет построить шкалу, не зависящую от вещества."], "p=p_0\\,(1+\\alpha t),\\qquad \\alpha=\\dfrac{1}{273{,}15}\\ \\text{K}^{-1}"),
    s(["Absolyut (Kelvin) shkalasi", "The absolute (Kelvin) scale", "Абсолютная шкала (Кельвина)"],
      [["p → 0 ekstrapolyatsiya: t = −273,15 °C — absolyut nol", "T = t + 273,15; 1 K = 1 °C (interval)", "Suvning uchlanma nuqtasi: 273,16 K; 2019 yildan kelvin k orqali aniqlanadi"],
       ["Extrapolating to p → 0 gives t = −273.15 °C: absolute zero", "T = t + 273.15; 1 K = 1 °C (as an interval)", "Triple point of water: 273.16 K; since 2019 the kelvin is defined through k"],
       ["Экстраполяция p → 0: t = −273,15 °C — абсолютный нуль", "T = t + 273,15; 1 К = 1 °C (интервал)", "Тройная точка воды: 273,16 К; с 2019 года кельвин определяется через k"]],
      ["Gaz bosimining haroratga bog‘liqlik chizig‘ini davom ettirsak, u minus ikki yuz yetmish uch butun o‘n besh gradusda nolga yetadi. Bu nuqta absolyut nol deb olinib, Kelvin shkalasi quriladi; uning bir darajasi Selsiy darajasiga teng.",
       "Extending the line of gas pressure against temperature, it reaches zero at minus two hundred seventy-three point one five degrees. This point is taken as absolute zero to build the Kelvin scale, whose degree equals a Celsius degree.",
       "Продолжив прямую зависимости давления газа от температуры, получим ноль при минус двухстах семидесяти трёх целых пятнадцати сотых градуса. Эта точка принимается за абсолютный нуль шкалы Кельвина, градус которой равен градусу Цельсия."], "T=t+273{,}15"),
    s(["Harorat va molekulalar energiyasi", "Temperature and molecular energy", "Температура и энергия молекул"],
      [["Ideal gazda ⟨ε_ilg⟩ = (3/2)kT", "k = 1,38·10⁻²³ J/K — Bolsman doimiysi", "Harorat — tartibsiz harakat o‘rtacha energiyasining o‘lchovi"],
       ["In an ideal gas ⟨ε_tr⟩ = (3/2)kT", "k = 1.38·10⁻²³ J/K is Boltzmann's constant", "Temperature measures the mean energy of random motion"],
       ["В идеальном газе ⟨ε_пост⟩ = (3/2)kT", "k = 1,38·10⁻²³ Дж/К — постоянная Больцмана", "Температура — мера средней энергии хаотического движения"]],
      ["Molekulyar-kinetik nazariya haroratga aniq fizik ma’no beradi: u molekulalar ilgarilanma harakatining o‘rtacha kinetik energiyasiga proporsional. Xona haroratida bu energiya taxminan olti marta o‘n minus yigirma birinchi darajali joulga teng.",
       "Molecular-kinetic theory gives temperature a clear physical meaning: it is proportional to the mean kinetic energy of translational motion of molecules. At room temperature this energy is about six times ten to the minus twenty-first joules.",
       "Молекулярно-кинетическая теория придаёт температуре ясный физический смысл: она пропорциональна средней кинетической энергии поступательного движения молекул. При комнатной температуре эта энергия около шести на десять в минус двадцать первой степени джоуля."], "\\langle\\varepsilon\\rangle=\\tfrac32\\,kT"),
    s(["Boshqa shkalalar va amaliy termometriya", "Other scales and practical thermometry", "Другие шкалы и практическая термометрия"],
      [["Farengeyt: t_F = 1,8·t + 32 (tana harorati ≈ 98,6 °F)", "Xalqaro amaliy shkala MTSh-90: reper nuqtalar", "Tibbiy termometrlar: elektron, infraqizil (quloq, peshona)"],
       ["Fahrenheit: t_F = 1.8·t + 32 (body temperature ≈ 98.6 °F)", "International practical scale ITS-90: fixed points", "Medical thermometers: electronic, infrared (ear, forehead)"],
       ["Фаренгейт: t_F = 1,8·t + 32 (температура тела ≈ 98,6 °F)", "Международная практическая шкала МТШ-90: реперные точки", "Медицинские термометры: электронные, инфракрасные (ушные, лобные)"]],
      ["Amaliyotda xalqaro harorat shkalasi qo‘llaniladi: unda ko‘plab aniq qayta tiklanadigan nuqtalar, masalan metallarning erish nuqtalari belgilangan. Infraqizil termometrlar jism nurlanishini o‘lchab, haroratni masofadan aniqlaydi.",
       "In practice the international temperature scale is used, with many precisely reproducible fixed points such as the melting points of metals. Infrared thermometers measure the radiation of a body and find its temperature from a distance.",
       "На практике используют международную температурную шкалу с множеством точно воспроизводимых реперных точек, например точек плавления металлов. Инфракрасные термометры измеряют излучение тела и определяют температуру на расстоянии."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["Nolinchi qonun — haroratni aniqlash asosi", "T = t + 273,15; absolyut nol −273,15 °C", "⟨ε⟩ = (3/2)kT — haroratning molekulyar ma’nosi"],
       ["The zeroth law underlies the definition of temperature", "T = t + 273.15; absolute zero is −273.15 °C", "⟨ε⟩ = (3/2)kT gives the molecular meaning of temperature"],
       ["Нулевое начало — основа определения температуры", "T = t + 273,15; абсолютный нуль −273,15 °C", "⟨ε⟩ = (3/2)kT — молекулярный смысл температуры"]],
      ["Harorat issiqlik muvozanatini tavsiflaydi va molekulalar o‘rtacha energiyasining o‘lchovidir. Keyingi ma’ruzada ideal gaz qonunlari va holat tenglamasini o‘rganamiz.",
       "Temperature describes thermal equilibrium and measures the mean energy of molecules. Next we study the ideal-gas laws and the equation of state.",
       "Температура характеризует тепловое равновесие и является мерой средней энергии молекул. Далее изучим законы идеального газа и уравнение состояния."]),
  ]);

  M.lec("L04", ["Ideal gaz qonunlari. Klapeyron–Mendeleyev tenglamasi", "Ideal-gas laws. The Clapeyron–Mendeleev equation", "Законы идеального газа. Уравнение Клапейрона–Менделеева"], [
    s(["Ideal gaz modeli", "The ideal-gas model", "Модель идеального газа"],
      [["Molekulalar — moddiy nuqtalar, xususiy hajmi hisobga olinmaydi", "Molekulalar faqat elastik to‘qnashganda ta’sirlashadi", "Siyrak real gazlar (havo, normal sharoitda) unga yaxshi mos keladi"],
       ["Molecules are point masses with negligible own volume", "Molecules interact only in elastic collisions", "Dilute real gases (air at normal conditions) fit it well"],
       ["Молекулы — материальные точки, собственный объём не учитывается", "Молекулы взаимодействуют только при упругих столкновениях", "Разреженные реальные газы (воздух при нормальных условиях) хорошо ему соответствуют"]],
      ["Ideal gaz — eng oddiy model: molekulalar nuqtalar bo‘lib, faqat to‘qnashganda bir-biriga ta’sir qiladi. Normal sharoitda molekulalar orasidagi masofa ularning o‘lchamidan o‘n martacha katta, shuning uchun havo bu modelga yaxshi bo‘ysunadi.",
       "The ideal gas is the simplest model: molecules are points that act on each other only in collisions. At normal conditions the distance between molecules is about ten times their size, so air obeys the model well.",
       "Идеальный газ — простейшая модель: молекулы — точки, взаимодействующие только при столкновениях. При нормальных условиях расстояние между молекулами примерно в десять раз больше их размера, поэтому воздух хорошо подчиняется модели."]),
    s(["Boyl–Mariott qonuni", "Boyle–Mariotte law", "Закон Бойля–Мариотта"],
      [["T = const, m = const: pV = const", "Izoterma — giperbola", "Gazni sekin siqish yoki kengaytirish (issiqlik almashinuvi bilan)"],
       ["T = const, m = const: pV = const", "An isotherm is a hyperbola", "Slow compression or expansion of a gas with heat exchange"],
       ["T = const, m = const: pV = const", "Изотерма — гипербола", "Медленное сжатие или расширение газа с теплообменом"]],
      ["O‘zgarmas haroratda berilgan massali gaz bosimi hajmiga teskari proporsional. Shpritsning porshenini sekin bossak, havo hajmi ikki marta kamayganda bosim ikki marta ortadi.",
       "At constant temperature the pressure of a given mass of gas is inversely proportional to its volume. Pressing a syringe slowly, halving the air volume doubles the pressure.",
       "При постоянной температуре давление данной массы газа обратно пропорционально объёму. Если медленно нажать на поршень шприца, уменьшение объёма воздуха вдвое удвоит давление."], "p_1V_1=p_2V_2", "mol_iso"),
    s(["Gey-Lyussak va Sharl qonunlari", "The laws of Gay-Lussac and Charles", "Законы Гей-Люссака и Шарля"],
      [["Izobara (p = const): V/T = const", "Izoxora (V = const): p/T = const", "Absolyut haroratda chiziqli bog‘lanish, T → 0 da V, p → 0"],
       ["Isobar (p = const): V/T = const", "Isochore (V = const): p/T = const", "Linear in absolute temperature; V, p → 0 as T → 0"],
       ["Изобара (p = const): V/T = const", "Изохора (V = const): p/T = const", "Линейная зависимость от абсолютной температуры; при T → 0 V, p → 0"]],
      ["O‘zgarmas bosimda gaz hajmi absolyut haroratga proporsional ortadi — bu Gey-Lyussak qonuni. O‘zgarmas hajmda esa bosim haroratga proporsional: avtomobil shinasidagi bosim issiq kunda ortishi shu bilan tushuntiriladi.",
       "At constant pressure the volume of a gas grows in proportion to absolute temperature: Gay-Lussac's law. At constant volume pressure is proportional to temperature, which is why tyre pressure rises on a hot day.",
       "При постоянном давлении объём газа растёт пропорционально абсолютной температуре — закон Гей-Люссака. При постоянном объёме давление пропорционально температуре: поэтому давление в шине растёт в жаркий день."], "\\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2},\\qquad \\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}"),
    s(["Avogadro qonuni", "Avogadro's law", "Закон Авогадро"],
      [["Bir xil p va T da teng hajmli gazlarda molekulalar soni bir xil", "Normal sharoitda (0 °C, 101,3 kPa) 1 mol gaz hajmi V_m = 22,4 L", "Gaz turidan qat’i nazar"],
       ["Equal volumes of gases at the same p and T contain equal numbers of molecules", "At standard conditions (0 °C, 101.3 kPa) one mole occupies V_m = 22.4 L", "Whatever the kind of gas"],
       ["В равных объёмах газов при одинаковых p и T содержится одинаковое число молекул", "При нормальных условиях (0 °C, 101,3 кПа) моль газа занимает V_m = 22,4 л", "Независимо от рода газа"]],
      ["Avogadro qonuni gazlar uchun universal holat tenglamasiga yo‘l ochadi: bir mol istalgan ideal gaz normal sharoitda yigirma ikki butun o‘ndan to‘rt litr hajm egallaydi.",
       "Avogadro's law opens the way to a universal equation of state for gases: one mole of any ideal gas at standard conditions occupies twenty-two point four litres.",
       "Закон Авогадро открывает путь к универсальному уравнению состояния газов: моль любого идеального газа при нормальных условиях занимает двадцать две целых четыре десятых литра."]),
    s(["Klapeyron–Mendeleyev tenglamasi", "The Clapeyron–Mendeleev equation", "Уравнение Клапейрона–Менделеева"],
      [["pV = νRT = (m/M)RT", "R = 8,31 J/(mol·K) — universal gaz doimiysi", "Molekulyar ko‘rinish: p = nkT"],
       ["pV = νRT = (m/M)RT", "R = 8.31 J/(mol·K), the universal gas constant", "Molecular form: p = nkT"],
       ["pV = νRT = (m/M)RT", "R = 8,31 Дж/(моль·К) — универсальная газовая постоянная", "Молекулярная форма: p = nkT"]],
      ["Uchala izojarayon qonunini va Avogadro qonunini birlashtirib, ideal gazning holat tenglamasini olamiz. Bu tenglama gaz massasini, zichligini yoki molyar massasini topishda eng ko‘p ishlatiladigan formuladir.",
       "Combining the three isoprocess laws with Avogadro's law gives the equation of state of an ideal gas. It is the formula most often used to find a gas's mass, density or molar mass.",
       "Объединив законы трёх изопроцессов и закон Авогадро, получаем уравнение состояния идеального газа. Это наиболее часто используемая формула для нахождения массы, плотности или молярной массы газа."], "pV=\\nu RT=\\dfrac{m}{M}RT,\\qquad p=nkT,\\qquad \\rho=\\dfrac{pM}{RT}"),
    s(["Gazlar aralashmasi: Dalton qonuni", "Gas mixtures: Dalton's law", "Смесь газов: закон Дальтона"],
      [["Aralashma bosimi parsial bosimlar yig‘indisi: p = Σpᵢ", "Parsial bosim pᵢ = νᵢRT/V", "Aralashmaning o‘rtacha molyar massasi M = m/Σνᵢ (havo ≈ 29 g/mol)"],
       ["The mixture's pressure is the sum of partial pressures: p = Σpᵢ", "Partial pressure pᵢ = νᵢRT/V", "Mean molar mass of a mixture M = m/Σνᵢ (air ≈ 29 g/mol)"],
       ["Давление смеси равно сумме парциальных давлений: p = Σpᵢ", "Парциальное давление pᵢ = νᵢRT/V", "Средняя молярная масса смеси M = m/Σνᵢ (воздух ≈ 29 г/моль)"]],
      ["Ideal gazlar aralashmasida har bir komponent go‘yo yolg‘iz o‘zi idishni egallagandek bosim beradi. Masalan, havodagi kislorodning parsial bosimi taxminan yigirma bir kilopaskal bo‘lib, nafas olishda aynan shu kattalik muhim.",
       "In a mixture of ideal gases each component exerts the pressure it would have if it filled the vessel alone. For example, the partial pressure of oxygen in air is about twenty-one kilopascals, the quantity that matters for breathing.",
       "В смеси идеальных газов каждый компонент создаёт такое давление, как если бы он один занимал сосуд. Например, парциальное давление кислорода в воздухе около двадцати одного килопаскаля — именно оно важно для дыхания."], "p=\\sum_i p_i,\\qquad p_i=\\dfrac{\\nu_i RT}{V}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Izojarayonlar: pV, V/T, p/T = const", "pV = νRT, p = nkT", "Dalton: p = Σpᵢ"],
       ["Isoprocesses: pV, V/T, p/T = const", "pV = νRT, p = nkT", "Dalton: p = Σpᵢ"],
       ["Изопроцессы: pV, V/T, p/T = const", "pV = νRT, p = nkT", "Дальтон: p = Σpᵢ"]],
      ["Ideal gaz qonunlari tajribadan olingan va Klapeyron–Mendeleyev tenglamasida birlashadi. Keyingi ma’ruzada bu tenglamani molekulyar-kinetik nazariyadan keltirib chiqaramiz.",
       "The ideal-gas laws come from experiment and combine in the Clapeyron–Mendeleev equation. Next we derive this equation from molecular-kinetic theory.",
       "Законы идеального газа получены из опыта и объединяются в уравнении Клапейрона–Менделеева. Далее мы выведем это уравнение из молекулярно-кинетической теории."]),
  ]);

  M.lec("L05", ["MKN ning asosiy tenglamasi. Gaz bosimi va harorat", "The basic equation of kinetic theory. Gas pressure and temperature", "Основное уравнение МКТ. Давление газа и температура"], [
    s(["Bosimning kelib chiqishi", "Where pressure comes from", "Происхождение давления"],
      [["Molekulalar devorga urilib, impulsini o‘zgartiradi", "Ko‘p zarbalarning o‘rtacha kuchi — bosim", "Bitta zarba: Δp_x = 2m₀v_x"],
       ["Molecules hit the wall and change their momentum", "The average force of many impacts is pressure", "One impact: Δp_x = 2m₀v_x"],
       ["Молекулы ударяются о стенку и меняют импульс", "Средняя сила множества ударов — давление", "Один удар: Δp_x = 2m₀v_x"]],
      ["Gaz bosimi molekulalarning idish devoriga uzluksiz urilishidan kelib chiqadi. Har bir elastik zarbada molekula devorga ikki marta m nol v x impuls beradi, millionlab zarbalar esa o‘zgarmas o‘rtacha kuch hosil qiladi.",
       "Gas pressure comes from molecules hitting the wall continuously. In each elastic impact a molecule gives the wall a momentum of two m-zero v-x, and millions of impacts produce a steady average force.",
       "Давление газа возникает из-за непрерывных ударов молекул о стенку сосуда. При каждом упругом ударе молекула передаёт стенке импульс два эм-ноль вэ-икс, а миллионы ударов создают постоянную среднюю силу."], null, "mol_pressure"),
    s(["Asosiy tenglamani keltirib chiqarish", "Deriving the basic equation", "Вывод основного уравнения"],
      [["Δt vaqtda S yuzaga urilgan molekulalar: ½·n·v_x·S·Δt", "Berilgan impuls: n·m₀·v_x²·S·Δt", "Izotropiya: ⟨v_x²⟩ = ⟨v²⟩/3"],
       ["Molecules hitting area S in time Δt: ½·n·v_x·S·Δt", "Momentum delivered: n·m₀·v_x²·S·Δt", "Isotropy: ⟨v_x²⟩ = ⟨v²⟩/3"],
       ["Молекулы, ударившие площадку S за Δt: ½·n·v_x·S·Δt", "Переданный импульс: n·m₀·v_x²·S·Δt", "Изотропия: ⟨v_x²⟩ = ⟨v²⟩/3"]],
      ["Devorga yetib boradigan molekulalar soni konsentratsiyaga va tezlikning x tashkil etuvchisiga proporsional; har biri ikki m nol v x impuls beradi. Barcha yo‘nalishlar teng huquqli bo‘lgani uchun v x kvadratining o‘rtachasi to‘liq tezlik kvadrati o‘rtachasining uchdan biriga teng.",
       "The number of molecules reaching the wall is proportional to the concentration and to the x-component of velocity, and each delivers two m-zero v-x of momentum. Since all directions are equivalent, the mean of v-x squared is one third of the mean square speed.",
       "Число молекул, достигающих стенки, пропорционально концентрации и проекции скорости на ось x; каждая передаёт импульс два эм-ноль вэ-икс. Поскольку все направления равноправны, среднее значение квадрата v-икс равно трети среднего квадрата скорости."], "p=n\\,m_0\\langle v_x^{2}\\rangle=\\tfrac13\\,n\\,m_0\\langle v^{2}\\rangle"),
    s(["Asosiy tenglama", "The basic equation", "Основное уравнение"],
      [["p = ⅓·n·m₀·⟨v²⟩ = ⅔·n·⟨ε⟩", "⟨ε⟩ = m₀⟨v²⟩/2 — o‘rtacha kinetik energiya", "Bosim birlik hajmdagi kinetik energiyaning ⅔ qismi"],
       ["p = ⅓·n·m₀·⟨v²⟩ = ⅔·n·⟨ε⟩", "⟨ε⟩ = m₀⟨v²⟩/2 is the mean kinetic energy", "Pressure is ⅔ of the kinetic energy per unit volume"],
       ["p = ⅓·n·m₀·⟨v²⟩ = ⅔·n·⟨ε⟩", "⟨ε⟩ = m₀⟨v²⟩/2 — средняя кинетическая энергия", "Давление — ⅔ кинетической энергии единицы объёма"]],
      ["Molekulyar-kinetik nazariyaning asosiy tenglamasi makroskopik bosimni mikroskopik kattalik — molekulalar o‘rtacha kinetik energiyasi bilan bog‘laydi. Bosim birlik hajmdagi ilgarilanma harakat energiyasining uchdan ikki qismiga teng.",
       "The basic equation of kinetic theory links macroscopic pressure to a microscopic quantity, the mean kinetic energy of molecules. Pressure equals two thirds of the translational energy per unit volume.",
       "Основное уравнение молекулярно-кинетической теории связывает макроскопическое давление с микроскопической величиной — средней кинетической энергией молекул. Давление равно двум третям энергии поступательного движения в единице объёма."], "p=\\tfrac23\\,n\\langle\\varepsilon\\rangle"),
    s(["Haroratning molekulyar-kinetik talqini", "The kinetic interpretation of temperature", "Молекулярно-кинетический смысл температуры"],
      [["p = nkT bilan solishtirsak: ⟨ε⟩ = (3/2)kT", "Harorat molekulalar o‘rtacha energiyasi bilan aniqlanadi", "Bir xil T da barcha gazlar molekulalari energiyasi bir xil"],
       ["Comparing with p = nkT: ⟨ε⟩ = (3/2)kT", "Temperature is set by the mean energy of molecules", "At the same T molecules of all gases have the same mean energy"],
       ["Сравнивая с p = nkT: ⟨ε⟩ = (3/2)kT", "Температура определяется средней энергией молекул", "При одной T энергии молекул всех газов одинаковы"]],
      ["Asosiy tenglamani holat tenglamasi bilan taqqoslasak, o‘rtacha kinetik energiya absolyut haroratga proporsional ekani chiqadi. Demak, bir xil haroratda yengil vodorod va og‘ir kislorod molekulalari bir xil o‘rtacha energiyaga ega, lekin vodorod tezroq harakatlanadi.",
       "Comparing the basic equation with the equation of state shows that mean kinetic energy is proportional to absolute temperature. So at the same temperature light hydrogen and heavy oxygen molecules have the same mean energy, but hydrogen moves faster.",
       "Сравнение основного уравнения с уравнением состояния показывает, что средняя кинетическая энергия пропорциональна абсолютной температуре. Значит, при одинаковой температуре лёгкие молекулы водорода и тяжёлые молекулы кислорода имеют одну и ту же среднюю энергию, но водород движется быстрее."], "\\langle\\varepsilon\\rangle=\\tfrac32 kT,\\qquad k=\\dfrac{R}{N_A}"),
    s(["O‘rtacha kvadratik tezlik", "Root-mean-square speed", "Средняя квадратичная скорость"],
      [["v_kv = √⟨v²⟩ = √(3kT/m₀) = √(3RT/M)", "Havo, 300 K: ≈ 510 m/s; H₂: ≈ 1930 m/s", "Tovush tezligi bilan bir tartibda"],
       ["v_rms = √⟨v²⟩ = √(3kT/m₀) = √(3RT/M)", "Air at 300 K: ≈ 510 m/s; H₂: ≈ 1930 m/s", "Of the same order as the speed of sound"],
       ["v_кв = √⟨v²⟩ = √(3kT/m₀) = √(3RT/M)", "Воздух, 300 К: ≈ 510 м/с; H₂: ≈ 1930 м/с", "Того же порядка, что и скорость звука"]],
      ["O‘rtacha energiya formulasidan molekulalarning o‘rtacha kvadratik tezligini topamiz. Xona haroratida havo molekulalari sekundiga besh yuz metrdan ortiq tezlik bilan uchadi; bu tovush tezligi bilan bir tartibda, chunki tovush aynan molekulalar harakati orqali uzatiladi.",
       "From the mean energy formula we find the root-mean-square speed. At room temperature air molecules fly at over five hundred metres per second, the same order as the speed of sound, since sound is carried by molecular motion.",
       "Из формулы средней энергии находим среднюю квадратичную скорость. При комнатной температуре молекулы воздуха летят со скоростью более пятисот метров в секунду — того же порядка, что и скорость звука, ведь звук переносится движением молекул."], "v_{kv}=\\sqrt{\\dfrac{3kT}{m_0}}=\\sqrt{\\dfrac{3RT}{M}}"),
    s(["Misol: kislorod", "Example: oxygen", "Пример: кислород"],
      [["O₂, T = 300 K, M = 0,032 kg/mol", "v_kv = √(3·8,31·300/0,032) ≈ 483 m/s", "⟨ε⟩ = 1,5·1,38·10⁻²³·300 ≈ 6,2·10⁻²¹ J"],
       ["O₂, T = 300 K, M = 0.032 kg/mol", "v_rms = √(3·8.31·300/0.032) ≈ 483 m/s", "⟨ε⟩ = 1.5·1.38·10⁻²³·300 ≈ 6.2·10⁻²¹ J"],
       ["O₂, T = 300 К, M = 0,032 кг/моль", "v_кв = √(3·8,31·300/0,032) ≈ 483 м/с", "⟨ε⟩ = 1,5·1,38·10⁻²³·300 ≈ 6,2·10⁻²¹ Дж"]],
      ["Masalan, uch yuz kelvinda kislorod molekulalarining o‘rtacha kvadratik tezligi taxminan to‘rt yuz sakson metr sekundga, o‘rtacha kinetik energiyasi esa olti butun o‘ndan ikki marta o‘n minus yigirma birinchi darajali joulga teng.",
       "For example, at three hundred kelvin the rms speed of oxygen molecules is about four hundred and eighty metres per second, and their mean kinetic energy is about six point two times ten to the minus twenty-first joules.",
       "Например, при трёхстах кельвинах средняя квадратичная скорость молекул кислорода около четырёхсот восьмидесяти метров в секунду, а средняя кинетическая энергия — около шести целых двух десятых на десять в минус двадцать первой степени джоуля."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩", "⟨ε⟩ = (3/2)kT, p = nkT", "v_kv = √(3RT/M)"],
       ["p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩", "⟨ε⟩ = (3/2)kT, p = nkT", "v_rms = √(3RT/M)"],
       ["p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩", "⟨ε⟩ = (3/2)kT, p = nkT", "v_кв = √(3RT/M)"]],
      ["Asosiy tenglama gaz bosimini molekulalar harakati bilan bog‘ladi va haroratga molekulyar ma’no berdi. Ammo molekulalar tezligi turlicha; ularning qanday taqsimlanganini keyingi modulda — Maksvell taqsimotida ko‘ramiz.",
       "The basic equation linked gas pressure to molecular motion and gave temperature a molecular meaning. But molecules move at different speeds; how these speeds are distributed we will see in the next module, with the Maxwell distribution.",
       "Основное уравнение связало давление газа с движением молекул и придало температуре молекулярный смысл. Но скорости молекул различны; как они распределены, увидим в следующем модуле — в распределении Максвелла."]),
  ]);
})(window.MOL);

/* ==== L06_09.js ==== */
/* Molekulyar fizika — 6–9-ma'ruzalar: statistik taqsimotlar */
(function (M) {
  const s = M.sl;

  M.lec("L06", ["Ehtimollik nazariyasi elementlari. Taqsimot funksiyasi", "Elements of probability theory. Distribution functions", "Элементы теории вероятностей. Функция распределения"], [
    s(["Nima uchun statistika kerak", "Why statistics is needed", "Зачем нужна статистика"],
      [["10²³ ta zarra tenglamalarini yechish imkonsiz", "Ko‘p zarrali sistemada o‘rtacha qiymatlar barqaror", "Statistik qonuniyat — ko‘p tasodifiy hodisalarning natijasi"],
       ["Solving equations for 10²³ particles is impossible", "In a many-particle system averages are stable", "A statistical law is the outcome of many random events"],
       ["Решить уравнения для 10²³ частиц невозможно", "В системе многих частиц средние значения устойчивы", "Статистическая закономерность — результат множества случайных событий"]],
      ["Har bir molekula harakati tasodifiy, ammo juda ko‘p molekulalarning o‘rtacha xossalari aniq qonunlarga bo‘ysunadi. Shu sababli molekulyar fizikada ehtimollik nazariyasi asosiy matematik vosita hisoblanadi.",
       "Each molecule moves at random, but the average properties of very many molecules obey precise laws. That is why probability theory is the main mathematical tool of molecular physics.",
       "Движение каждой молекулы случайно, но средние свойства огромного числа молекул подчиняются точным законам. Поэтому теория вероятностей — основной математический аппарат молекулярной физики."]),
    s(["Ehtimollik", "Probability", "Вероятность"],
      [["P(A) = lim N_A/N — nisbiy chastota limiti", "Birgalikda bo‘lmagan hodisalar: P(A yoki B) = P(A) + P(B)", "Bog‘liq bo‘lmagan hodisalar: P(A va B) = P(A)·P(B)"],
       ["P(A) = lim N_A/N, the limit of relative frequency", "Mutually exclusive events: P(A or B) = P(A) + P(B)", "Independent events: P(A and B) = P(A)·P(B)"],
       ["P(A) = lim N_A/N — предел относительной частоты", "Несовместные события: P(A или B) = P(A) + P(B)", "Независимые события: P(A и B) = P(A)·P(B)"]],
      ["Hodisaning ehtimolligi — juda ko‘p sinovlarda u ro‘y bergan holatlar ulushining limiti. Ehtimolliklarni qo‘shish va ko‘paytirish qoidalari keyingi barcha taqsimotlarni keltirib chiqarishda ishlatiladi.",
       "The probability of an event is the limit of the fraction of trials in which it occurs over very many trials. The addition and multiplication rules for probabilities are used in deriving all the distributions that follow.",
       "Вероятность события — предел доли испытаний, в которых оно произошло, при очень большом числе испытаний. Правила сложения и умножения вероятностей используются при выводе всех дальнейших распределений."], "P(A)=\\lim_{N\\to\\infty}\\dfrac{N_A}{N}"),
    s(["Diskret va uzluksiz tasodifiy kattaliklar", "Discrete and continuous random variables", "Дискретные и непрерывные случайные величины"],
      [["Diskret: Σ Pᵢ = 1 (normalash)", "Uzluksiz: dP = f(x)dx, f — ehtimollik zichligi", "∫ f(x)dx = 1"],
       ["Discrete: Σ Pᵢ = 1 (normalisation)", "Continuous: dP = f(x)dx, f is the probability density", "∫ f(x)dx = 1"],
       ["Дискретные: Σ Pᵢ = 1 (нормировка)", "Непрерывные: dP = f(x)dx, f — плотность вероятности", "∫ f(x)dx = 1"]],
      ["Molekula tezligi uzluksiz kattalik, shuning uchun uning aniq bir qiymatga ega bo‘lish ehtimolligi nolga teng. Buning o‘rniga tezlik kichik oraliqda yotish ehtimolligi olinadi; u oraliq kengligiga va taqsimot funksiyasiga proporsional.",
       "A molecule's speed is a continuous quantity, so the probability of it having one exact value is zero. Instead we take the probability that it lies in a small interval, proportional to the interval width and to the distribution function.",
       "Скорость молекулы — непрерывная величина, поэтому вероятность точного значения равна нулю. Вместо этого берут вероятность попадания в малый интервал; она пропорциональна ширине интервала и функции распределения."], "dP=f(x)\\,dx,\\qquad \\int f(x)\\,dx=1"),
    s(["O‘rtacha qiymatlar", "Mean values", "Средние значения"],
      [["⟨x⟩ = ∫ x f(x) dx", "⟨φ(x)⟩ = ∫ φ(x) f(x) dx", "Dispersiya: σ² = ⟨x²⟩ − ⟨x⟩²"],
       ["⟨x⟩ = ∫ x f(x) dx", "⟨φ(x)⟩ = ∫ φ(x) f(x) dx", "Variance: σ² = ⟨x²⟩ − ⟨x⟩²"],
       ["⟨x⟩ = ∫ x f(x) dx", "⟨φ(x)⟩ = ∫ φ(x) f(x) dx", "Дисперсия: σ² = ⟨x²⟩ − ⟨x⟩²"]],
      ["Taqsimot funksiyasi ma’lum bo‘lsa, istalgan kattalikning o‘rtacha qiymatini integral orqali hisoblash mumkin. Masalan, o‘rtacha tezlik, o‘rtacha kvadratik tezlik va o‘rtacha energiya shu tarzda topiladi.",
       "Once the distribution function is known, the mean of any quantity can be computed as an integral. The mean speed, the rms speed and the mean energy are found this way.",
       "Зная функцию распределения, можно вычислить среднее значение любой величины через интеграл. Так находят среднюю скорость, среднюю квадратичную скорость и среднюю энергию."], "\\langle x\\rangle=\\int x\\,f(x)\\,dx,\\qquad \\sigma^{2}=\\langle x^{2}\\rangle-\\langle x\\rangle^{2}"),
    s(["Fluktuatsiyalar", "Fluctuations", "Флуктуации"],
      [["N ta zarrada nisbiy fluktuatsiya ~ 1/√N", "N = 10²⁰ da 10⁻¹⁰ — sezilmaydi", "Kichik hajmlarda sezilarli: Broun harakati, osmonning ko‘k rangi"],
       ["For N particles the relative fluctuation is ~ 1/√N", "For N = 10²⁰ it is 10⁻¹⁰, unnoticeable", "Noticeable in small volumes: Brownian motion, the blue sky"],
       ["Для N частиц относительная флуктуация ~ 1/√N", "При N = 10²⁰ это 10⁻¹⁰ — незаметно", "Заметны в малых объёмах: броуновское движение, голубой цвет неба"]],
      ["Makroskopik kattaliklar o‘rtacha qiymat atrofida tebranadi; bu tebranishlar fluktuatsiya deyiladi. Zarralar soni qancha ko‘p bo‘lsa, nisbiy fluktuatsiya shuncha kichik, shu sababli kundalik hayotda biz ularni sezmaymiz.",
       "Macroscopic quantities fluctuate around their mean values; these deviations are called fluctuations. The more particles there are, the smaller the relative fluctuation, which is why we do not notice them in everyday life.",
       "Макроскопические величины колеблются около средних значений; эти отклонения называются флуктуациями. Чем больше частиц, тем меньше относительная флуктуация, поэтому в обыденной жизни мы их не замечаем."], "\\dfrac{\\Delta N}{N}\\sim\\dfrac{1}{\\sqrt N}", "mol_brown"),
    s(["Gauss (normal) taqsimoti", "The Gaussian (normal) distribution", "Распределение Гаусса (нормальное)"],
      [["f(x) = (1/(σ√2π))·e^(−(x−⟨x⟩)²/(2σ²))", "Ko‘p mustaqil sabablar yig‘indisi — normal taqsimotga intiladi", "Molekula tezligining har bir proyeksiyasi normal taqsimlangan"],
       ["f(x) = (1/(σ√2π))·e^(−(x−⟨x⟩)²/(2σ²))", "The sum of many independent causes tends to a normal distribution", "Each velocity component of a molecule is normally distributed"],
       ["f(x) = (1/(σ√2π))·e^(−(x−⟨x⟩)²/(2σ²))", "Сумма многих независимых причин стремится к нормальному распределению", "Каждая проекция скорости молекулы распределена нормально"]],
      ["Gauss taqsimoti tabiatda juda keng tarqalgan: o‘lchash xatoliklari ham, molekula tezligining bitta proyeksiyasi ham shu qonunga bo‘ysunadi. Keyingi ma’ruzada undan Maksvell tezliklar taqsimotini olamiz.",
       "The Gaussian distribution is very common in nature: measurement errors obey it, and so does a single velocity component of a molecule. In the next lecture we derive the Maxwell speed distribution from it.",
       "Распределение Гаусса очень распространено в природе: ему подчиняются погрешности измерений и отдельная проекция скорости молекулы. В следующей лекции мы получим из него распределение Максвелла по скоростям."], "f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\,e^{-\\frac{(x-\\langle x\\rangle)^{2}}{2\\sigma^{2}}}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Ehtimollik, normalash, o‘rtacha qiymat", "Fluktuatsiya ~ 1/√N", "Normal taqsimot — tezlik proyeksiyalari uchun"],
       ["Probability, normalisation, mean values", "Fluctuations ~ 1/√N", "The normal distribution applies to velocity components"],
       ["Вероятность, нормировка, средние значения", "Флуктуации ~ 1/√N", "Нормальное распределение — для проекций скорости"]],
      ["Ehtimollik nazariyasining asosiy tushunchalarini ko‘rib chiqdik: taqsimot funksiyasi, normalash va o‘rtacha qiymatlar. Endi ularni gaz molekulalari tezliklariga qo‘llaymiz.",
       "We have covered the basic ideas of probability theory: the distribution function, normalisation and mean values. Now we apply them to the speeds of gas molecules.",
       "Мы рассмотрели основные понятия теории вероятностей: функцию распределения, нормировку и средние значения. Теперь применим их к скоростям молекул газа."]),
  ]);

  M.lec("L07", ["Maksvell tezliklar taqsimoti", "The Maxwell speed distribution", "Распределение Максвелла по скоростям"], [
    s(["Masalaning qo‘yilishi", "Statement of the problem", "Постановка задачи"],
      [["Muvozanatdagi gazda molekulalar tezligi turlicha", "Tezligi v … v + dv oraliqda bo‘lgan molekulalar ulushi qancha?", "dN/N = f(v)dv"],
       ["In a gas at equilibrium molecules have different speeds", "What fraction of molecules has speeds between v and v + dv?", "dN/N = f(v)dv"],
       ["В равновесном газе скорости молекул различны", "Какая доля молекул имеет скорости от v до v + dv?", "dN/N = f(v)dv"]],
      ["To‘qnashishlar tufayli molekulalar tezligi doim o‘zgaradi, ammo muvozanatda tezliklar bo‘yicha taqsimot barqaror qoladi. Maksvell 1859 yilda bu taqsimot shaklini nazariy jihatdan topdi.",
       "Collisions constantly change molecular speeds, yet at equilibrium the distribution over speeds stays steady. In 1859 Maxwell found the shape of this distribution theoretically.",
       "Из-за столкновений скорости молекул постоянно меняются, но в равновесии распределение по скоростям остаётся неизменным. Максвелл в 1859 году теоретически нашёл вид этого распределения."]),
    s(["Proyeksiyalar bo‘yicha taqsimot", "Distribution of velocity components", "Распределение по проекциям"],
      [["φ(v_x) = √(m₀/2πkT)·e^(−m₀v_x²/2kT)", "Proyeksiyalar mustaqil: F(v⃗) = φ(v_x)φ(v_y)φ(v_z)", "Tezliklar fazosida izotrop taqsimot"],
       ["φ(v_x) = √(m₀/2πkT)·e^(−m₀v_x²/2kT)", "Components are independent: F(v⃗) = φ(v_x)φ(v_y)φ(v_z)", "The distribution is isotropic in velocity space"],
       ["φ(v_x) = √(m₀/2πkT)·e^(−m₀v_x²/2kT)", "Проекции независимы: F(v⃗) = φ(v_x)φ(v_y)φ(v_z)", "Распределение изотропно в пространстве скоростей"]],
      ["Maksvell ikki faraz qildi: tezlik proyeksiyalari bir-biriga bog‘liq emas va taqsimot yo‘nalishga bog‘liq emas. Bu ikki shartni faqat Gauss funksiyasi qanoatlantiradi, shuning uchun har bir proyeksiya normal taqsimlangan.",
       "Maxwell made two assumptions: the velocity components are independent and the distribution does not depend on direction. Only the Gaussian function satisfies both, so each component is normally distributed.",
       "Максвелл сделал два предположения: проекции скорости независимы и распределение не зависит от направления. Обоим условиям удовлетворяет только функция Гаусса, поэтому каждая проекция распределена нормально."], "\\varphi(v_x)=\\sqrt{\\dfrac{m_0}{2\\pi kT}}\\;e^{-\\frac{m_0v_x^{2}}{2kT}}"),
    s(["Tezlik moduli bo‘yicha taqsimot", "Distribution of speed", "Распределение по модулю скорости"],
      [["Sferik qatlam hajmi 4πv²dv", "f(v) = 4π(m₀/2πkT)^(3/2)·v²·e^(−m₀v²/2kT)", "Kichik v da ~v², katta v da eksponensial kamayadi"],
       ["The spherical shell has volume 4πv²dv", "f(v) = 4π(m₀/2πkT)^(3/2)·v²·e^(−m₀v²/2kT)", "~v² at small v, exponential fall-off at large v"],
       ["Объём сферического слоя 4πv²dv", "f(v) = 4π(m₀/2πkT)^(3/2)·v²·e^(−m₀v²/2kT)", "При малых v ~v², при больших — экспоненциальный спад"]],
      ["Tezlik modulini bilish uchun tezliklar fazosida radiusi v va qalinligi dv bo‘lgan sferik qatlamni olamiz. Uning hajmi v kvadratga proporsional, shuning uchun taqsimot noldan boshlanadi, maksimumdan o‘tadi va katta tezliklarda tez so‘nadi.",
       "To find the speed distribution we take a spherical shell of radius v and thickness dv in velocity space. Its volume grows as v squared, so the distribution starts at zero, passes a maximum and dies away quickly at high speeds.",
       "Для распределения по модулю скорости берём сферический слой радиуса v и толщины dv в пространстве скоростей. Его объём пропорционален v в квадрате, поэтому распределение начинается с нуля, проходит максимум и быстро спадает при больших скоростях."], "f(v)=4\\pi\\left(\\dfrac{m_0}{2\\pi kT}\\right)^{3/2}v^{2}\\,e^{-\\frac{m_0v^{2}}{2kT}}", "mol_maxwell"),
    s(["Haroratning ta’siri", "Effect of temperature", "Влияние температуры"],
      [["T ortsa maksimum o‘ngga siljiydi va pasayadi", "Egri chiziq ostidagi yuza doim 1 ga teng", "Og‘irroq molekulalar uchun egri chiziq chapga suriladi"],
       ["As T rises the maximum shifts right and drops", "The area under the curve is always 1", "For heavier molecules the curve shifts left"],
       ["С ростом T максимум смещается вправо и понижается", "Площадь под кривой всегда равна 1", "Для более тяжёлых молекул кривая смещается влево"]],
      ["Harorat ortganda tez molekulalar ulushi ko‘payadi: egri chiziq kengayib, o‘ngga suriladi va maksimumi pasayadi, chunki umumiy yuza o‘zgarmaydi. Xuddi shu sababli bir xil haroratda yengil gaz egri chizig‘i og‘ir gaznikidan o‘ngroqda yotadi.",
       "As temperature rises the share of fast molecules grows: the curve broadens, shifts right and its peak drops, since the total area stays the same. For the same reason, at a given temperature the curve of a light gas lies to the right of that of a heavy gas.",
       "С ростом температуры доля быстрых молекул увеличивается: кривая расширяется, смещается вправо, а её максимум понижается, так как площадь неизменна. По той же причине при одной температуре кривая лёгкого газа лежит правее кривой тяжёлого."], null, "mol_maxwell"),
    s(["Energiya bo‘yicha taqsimot", "Distribution over energy", "Распределение по энергиям"],
      [["f(ε) = (2/√π)(kT)^(−3/2)·√ε·e^(−ε/kT)", "⟨ε⟩ = (3/2)kT", "Taqsimot shakli massaga bog‘liq emas"],
       ["f(ε) = (2/√π)(kT)^(−3/2)·√ε·e^(−ε/kT)", "⟨ε⟩ = (3/2)kT", "The shape does not depend on molecular mass"],
       ["f(ε) = (2/√π)(kT)^(−3/2)·√ε·e^(−ε/kT)", "⟨ε⟩ = (3/2)kT", "Форма не зависит от массы молекул"]],
      ["Tezlikdan kinetik energiyaga o‘tsak, taqsimot faqat haroratga bog‘liq bo‘lib qoladi. Undan o‘rtacha energiya uch ikkidan kT ekanini yana bir bor tasdiqlaymiz; kimyoviy reaksiyalar va bug‘lanish tezligi aynan katta energiyali molekulalar ulushiga bog‘liq.",
       "Changing from speed to kinetic energy, the distribution depends on temperature alone. It confirms again that the mean energy is three halves kT; the rates of chemical reactions and evaporation depend on the share of high-energy molecules.",
       "При переходе от скорости к кинетической энергии распределение зависит только от температуры. Из него снова следует, что средняя энергия равна трём вторым kT; скорости химических реакций и испарения зависят именно от доли молекул с большой энергией."], "f(\\varepsilon)=\\dfrac{2}{\\sqrt\\pi}\\,(kT)^{-3/2}\\sqrt{\\varepsilon}\\,e^{-\\varepsilon/kT}"),
    s(["Tez molekulalar va bug‘lanish", "Fast molecules and evaporation", "Быстрые молекулы и испарение"],
      [["Energiyasi ε > E₀ bo‘lgan molekulalar ulushi ~ e^(−E₀/kT)", "Arrenius qonuni: reaksiya tezligi ~ e^(−E_a/kT)", "Bug‘lanishda eng tez molekulalar chiqib ketadi — suyuqlik soviydi"],
       ["The share of molecules with ε > E₀ is ~ e^(−E₀/kT)", "Arrhenius law: reaction rate ~ e^(−E_a/kT)", "In evaporation the fastest molecules escape, so the liquid cools"],
       ["Доля молекул с ε > E₀ ~ e^(−E₀/kT)", "Закон Аррениуса: скорость реакции ~ e^(−E_a/kT)", "При испарении уходят самые быстрые молекулы — жидкость охлаждается"]],
      ["Maksvell egri chizig‘ining «dumi» juda muhim: harorat ozgina ortsa ham katta energiyali molekulalar soni keskin ko‘payadi. Shuning uchun kimyoviy reaksiyalar haroratga kuchli bog‘liq, bug‘lanish esa suyuqlikni sovitadi.",
       "The tail of the Maxwell curve matters a great deal: even a small rise in temperature sharply increases the number of high-energy molecules. That is why chemical reactions depend strongly on temperature and why evaporation cools a liquid.",
       "«Хвост» кривой Максвелла очень важен: даже небольшое повышение температуры резко увеличивает число молекул с большой энергией. Поэтому химические реакции сильно зависят от температуры, а испарение охлаждает жидкость."], "\\dfrac{N(\\varepsilon>E_0)}{N}\\sim e^{-E_0/kT}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["f(v) ∝ v²·e^(−m₀v²/2kT)", "T ortsa egri chiziq o‘ngga suriladi va yassilanadi", "Katta energiyali molekulalar ulushi ~ e^(−E/kT)"],
       ["f(v) ∝ v²·e^(−m₀v²/2kT)", "As T rises the curve shifts right and flattens", "The share of high-energy molecules ~ e^(−E/kT)"],
       ["f(v) ∝ v²·e^(−m₀v²/2kT)", "С ростом T кривая смещается вправо и становится более пологой", "Доля молекул с большой энергией ~ e^(−E/kT)"]],
      ["Maksvell taqsimoti gaz molekulalarining tezliklar bo‘yicha qanday taqsimlanganini to‘liq tavsiflaydi. Keyingi ma’ruzada undan xarakterli tezliklarni hisoblaymiz va taqsimotning tajribada tekshirilishini ko‘ramiz.",
       "The Maxwell distribution fully describes how gas molecules are spread over speeds. Next we compute the characteristic speeds from it and see how the distribution was tested experimentally.",
       "Распределение Максвелла полностью описывает, как молекулы газа распределены по скоростям. Далее вычислим из него характерные скорости и рассмотрим опытную проверку распределения."]),
  ]);

  M.lec("L08", ["Xarakterli tezliklar. Maksvell taqsimotining tajribada tekshirilishi", "Characteristic speeds. Experimental tests of the Maxwell distribution", "Характерные скорости. Опытная проверка распределения Максвелла"], [
    s(["Eng ehtimolli tezlik", "Most probable speed", "Наиболее вероятная скорость"],
      [["df/dv = 0 shartidan", "v_eh = √(2kT/m₀) = √(2RT/M)", "Azot, 300 K: ≈ 422 m/s"],
       ["From the condition df/dv = 0", "v_p = √(2kT/m₀) = √(2RT/M)", "Nitrogen at 300 K: ≈ 422 m/s"],
       ["Из условия df/dv = 0", "v_в = √(2kT/m₀) = √(2RT/M)", "Азот, 300 К: ≈ 422 м/с"]],
      ["Taqsimot funksiyasi maksimumiga mos tezlik eng ehtimolli tezlik deyiladi. Uni hosilani nolga tenglab topamiz: u ikki kT ning molekula massasiga nisbatidan olingan ildizga teng.",
       "The speed at the maximum of the distribution function is called the most probable speed. Setting the derivative to zero gives the square root of two kT divided by the molecular mass.",
       "Скорость, соответствующая максимуму функции распределения, называется наиболее вероятной. Приравняв производную нулю, получаем корень из двух kT, делённых на массу молекулы."], "v_{eh}=\\sqrt{\\dfrac{2kT}{m_0}}=\\sqrt{\\dfrac{2RT}{M}}"),
    s(["O‘rtacha arifmetik va o‘rtacha kvadratik tezlik", "Mean and rms speed", "Средняя арифметическая и средняя квадратичная скорость"],
      [["⟨v⟩ = √(8kT/(πm₀)) = √(8RT/(πM))", "v_kv = √(3kT/m₀)", "v_eh : ⟨v⟩ : v_kv = 1 : 1,13 : 1,22"],
       ["⟨v⟩ = √(8kT/(πm₀)) = √(8RT/(πM))", "v_rms = √(3kT/m₀)", "v_p : ⟨v⟩ : v_rms = 1 : 1.13 : 1.22"],
       ["⟨v⟩ = √(8kT/(πm₀)) = √(8RT/(πM))", "v_кв = √(3kT/m₀)", "v_в : ⟨v⟩ : v_кв = 1 : 1,13 : 1,22"]],
      ["Maksvell taqsimotidan integral orqali o‘rtacha arifmetik va o‘rtacha kvadratik tezliklarni topamiz. Uchala xarakterli tezlik bir-biriga yaqin va doimiy nisbatda; masalaga qarab ulardan biri ishlatiladi: bosim uchun kvadratik, to‘qnashishlar soni uchun arifmetik o‘rtacha.",
       "Integrating over the Maxwell distribution gives the mean and rms speeds. All three characteristic speeds are close to one another and in a fixed ratio; the problem decides which to use: the rms speed for pressure, the mean speed for collision rates.",
       "Интегрированием по распределению Максвелла находим среднюю арифметическую и среднюю квадратичную скорости. Все три характерные скорости близки и находятся в постоянном отношении; какую использовать, зависит от задачи: квадратичную для давления, среднюю — для числа столкновений."], "\\langle v\\rangle=\\sqrt{\\dfrac{8RT}{\\pi M}},\\qquad v_{kv}=\\sqrt{\\dfrac{3RT}{M}}", "mol_maxwell"),
    s(["Shtern tajribasi (1920)", "Stern's experiment (1920)", "Опыт Штерна (1920)"],
      [["Qizigan kumush simdan atomlar tirqish orqali chiqadi", "Tashqi silindr ω burchak tezlik bilan aylanadi — iz siljiydi", "Siljishdan tezlik: v = ωR(R − r)/Δs; izning yoyilishi — taqsimot"],
       ["Silver atoms leave a hot wire through a slit", "The outer cylinder rotates at ω, so the deposit shifts", "Speed from the shift: v = ωR(R − r)/Δs; the smeared trace shows the distribution"],
       ["Атомы серебра вылетают с нагретой нити через щель", "Внешний цилиндр вращается с ω — след смещается", "Скорость по смещению: v = ωR(R − r)/Δs; размытие следа — распределение"]],
      ["Shtern tajribasida silindrlar aylanayotganda atomlar tashqi devorga yetib borguncha devor buriladi, shuning uchun kumush izi siljiydi. Siljish kattaligidan atomlar tezligi, izning yoyilishidan esa tezliklar taqsimoti topildi va natija Maksvell nazariyasiga mos keldi.",
       "In Stern's experiment the cylinders rotate, so the wall turns while the atoms fly to it and the silver deposit shifts. The shift gave the speed of the atoms and the spread of the trace gave their distribution, in agreement with Maxwell's theory.",
       "В опыте Штерна цилиндры вращаются, и пока атомы летят до внешней стенки, она поворачивается, поэтому след серебра смещается. По смещению нашли скорость атомов, а по размытию следа — распределение скоростей, согласующееся с теорией Максвелла."], "v=\\dfrac{\\omega R(R-r)}{\\Delta s}", "mol_stern"),
    s(["Lammert tajribasi", "Lammert's experiment", "Опыт Ламмерта"],
      [["Bir o‘qda aylanuvchi ikki tishli disk — tezlik selektori", "Faqat t = l/v = φ/ω shartini qanoatlantirgan molekulalar o‘tadi", "ω ni o‘zgartirib, f(v) bevosita o‘lchanadi"],
       ["Two slotted discs rotating on one axis act as a velocity selector", "Only molecules satisfying t = l/v = φ/ω pass", "Varying ω measures f(v) directly"],
       ["Два зубчатых диска на одной оси — селектор скоростей", "Проходят только молекулы с t = l/v = φ/ω", "Меняя ω, непосредственно измеряют f(v)"]],
      ["Lammert qurilmasida molekulyar dasta bir o‘qda aylanayotgan ikki tirqishli disk orqali o‘tadi. Ikkinchi diskning tirqishi faqat ma’lum tezlikli molekulalar uchun to‘g‘ri kelib qoladi, shuning uchun aylanish tezligini o‘zgartirib, taqsimotni nuqtama-nuqta o‘lchash mumkin.",
       "In Lammert's device a molecular beam passes through two slotted discs on one rotating axis. The slot in the second disc lines up only for molecules of a certain speed, so changing the rotation speed measures the distribution point by point.",
       "В установке Ламмерта молекулярный пучок проходит через два диска со щелями на одной вращающейся оси. Щель второго диска оказывается на пути только у молекул определённой скорости, поэтому, меняя скорость вращения, распределение измеряют по точкам."], "\\dfrac{l}{v}=\\dfrac{\\varphi}{\\omega}"),
    s(["Atmosferadan gazlarning chiqib ketishi", "Escape of gases from atmospheres", "Утечка газов из атмосфер"],
      [["Yerning ikkinchi kosmik tezligi 11,2 km/s", "H₂ va He ning Maksvell «dumi» bu tezlikka yetadi — sekin yo‘qoladi", "Oyda atmosfera yo‘q: kichik tortishish"],
       ["Earth's escape velocity is 11.2 km/s", "The Maxwell tail of H₂ and He reaches it, so they slowly escape", "The Moon has no atmosphere because of its weak gravity"],
       ["Вторая космическая скорость Земли 11,2 км/с", "«Хвост» Максвелла для H₂ и He достигает её — они медленно улетучиваются", "У Луны нет атмосферы из-за слабого притяжения"]],
      ["Yuqori atmosferada harorat ming kelvindan oshadi va yengil vodorod hamda geliy molekulalarining bir qismi qochish tezligiga yetadi. Shuning uchun Yer atmosferasida vodorod deyarli yo‘q, Oy esa atmosferasini butunlay yo‘qotgan.",
       "In the upper atmosphere the temperature exceeds a thousand kelvin and some light hydrogen and helium molecules reach escape velocity. That is why Earth's atmosphere has almost no hydrogen and the Moon has lost its atmosphere entirely.",
       "В верхней атмосфере температура превышает тысячу кельвинов, и часть лёгких молекул водорода и гелия достигает скорости убегания. Поэтому в атмосфере Земли почти нет водорода, а Луна полностью потеряла атмосферу."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["v_eh = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_kv = √(3RT/M)", "Shtern va Lammert tajribalari taqsimotni tasdiqladi", "Taqsimot «dumi» atmosfera tarkibini belgilaydi"],
       ["v_p = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_rms = √(3RT/M)", "The experiments of Stern and Lammert confirmed the distribution", "The tail of the distribution shapes atmospheric composition"],
       ["v_в = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_кв = √(3RT/M)", "Опыты Штерна и Ламмерта подтвердили распределение", "«Хвост» распределения определяет состав атмосфер"]],
      ["Uchta xarakterli tezlikni topdik va ularni tajribada o‘lchash usullari bilan tanishdik. Keyingi ma’ruzada tashqi maydonda turgan gazni — Bolsman taqsimoti va barometrik formulani o‘rganamiz.",
       "We found the three characteristic speeds and learned how they are measured. Next we study a gas in an external field: the Boltzmann distribution and the barometric formula.",
       "Мы нашли три характерные скорости и познакомились со способами их измерения. Далее изучим газ во внешнем поле — распределение Больцмана и барометрическую формулу."]),
  ]);

  M.lec("L09", ["Tashqi maydondagi gaz. Barometrik formula va Bolsman taqsimoti", "Gas in an external field. The barometric formula and Boltzmann distribution", "Газ во внешнем поле. Барометрическая формула и распределение Больцмана"], [
    s(["Og‘irlik maydonida gaz", "Gas in a gravitational field", "Газ в поле тяжести"],
      [["Balandlik bilan bosim kamayadi", "dh qatlam muvozanati: dp = −ρg·dh", "ρ = pM/(RT) — ideal gaz"],
       ["Pressure falls with height", "Balance of a layer dh: dp = −ρg·dh", "ρ = pM/(RT) for an ideal gas"],
       ["С высотой давление уменьшается", "Равновесие слоя dh: dp = −ρg·dh", "ρ = pM/(RT) — идеальный газ"]],
      ["Gaz molekulalariga og‘irlik kuchi ta’sir qiladi, issiqlik harakati esa ularni sochib yuboradi. Natijada muvozanatda yupqa qatlamdagi bosim farqi shu qatlam og‘irligini muvozanatlaydi va bosim balandlik bilan kamayadi.",
       "Gravity pulls on gas molecules while thermal motion scatters them. At equilibrium the pressure difference across a thin layer balances the layer's weight, so pressure falls with height.",
       "На молекулы газа действует сила тяжести, а тепловое движение их рассеивает. В равновесии разность давлений на тонком слое уравновешивает его вес, и давление убывает с высотой."], "dp=-\\rho g\\,dh=-\\dfrac{pM}{RT}\\,g\\,dh"),
    s(["Barometrik formula", "The barometric formula", "Барометрическая формула"],
      [["Izotermik atmosfera: p = p₀·e^(−Mgh/RT)", "Balandlik shkalasi H = RT/(Mg) ≈ 8 km (havo, 273 K)", "Har ≈ 5,5 km da bosim ikki marta kamayadi"],
       ["Isothermal atmosphere: p = p₀·e^(−Mgh/RT)", "Scale height H = RT/(Mg) ≈ 8 km (air, 273 K)", "Pressure halves about every 5.5 km"],
       ["Изотермическая атмосфера: p = p₀·e^(−Mgh/RT)", "Шкала высот H = RT/(Mg) ≈ 8 км (воздух, 273 К)", "Давление уменьшается вдвое примерно каждые 5,5 км"]],
      ["Tenglamani harorat o‘zgarmas deb integrallasak, bosim balandlik bo‘yicha eksponensial kamayishini olamiz. Havo uchun xarakterli balandlik sakkiz kilometrga yaqin: Everest cho‘qqisida bosim dengiz sathidagidan uch martacha kam.",
       "Integrating at constant temperature, pressure falls exponentially with height. For air the characteristic height is about eight kilometres: at the top of Everest the pressure is about a third of that at sea level.",
       "Интегрируя при постоянной температуре, получаем экспоненциальное убывание давления с высотой. Для воздуха характерная высота около восьми километров: на вершине Эвереста давление примерно втрое меньше, чем на уровне моря."], "p=p_0\\,e^{-\\frac{Mgh}{RT}}", "mol_baro"),
    s(["Bolsman taqsimoti", "The Boltzmann distribution", "Распределение Больцмана"],
      [["n = n₀·e^(−m₀gh/kT) = n₀·e^(−E_p/kT)", "Istalgan potensial maydon uchun umumiy", "Yengil gazlar balandroqqa tarqaladi"],
       ["n = n₀·e^(−m₀gh/kT) = n₀·e^(−E_p/kT)", "General for any potential field", "Light gases spread higher"],
       ["n = n₀·e^(−m₀gh/kT) = n₀·e^(−E_p/kT)", "Справедливо для любого потенциального поля", "Лёгкие газы распространяются выше"]],
      ["Barometrik formulani konsentratsiya va molekula potensial energiyasi orqali yozsak, Bolsman taqsimoti hosil bo‘ladi. U istalgan potensial maydon uchun o‘rinli: potensial energiya qancha katta bo‘lsa, u yerda zarralar shuncha kam.",
       "Writing the barometric formula in terms of concentration and the molecule's potential energy gives the Boltzmann distribution. It holds for any potential field: the higher the potential energy, the fewer particles there are.",
       "Записав барометрическую формулу через концентрацию и потенциальную энергию молекулы, получаем распределение Больцмана. Оно справедливо для любого потенциального поля: чем больше потенциальная энергия, тем меньше там частиц."], "n=n_0\\,e^{-E_p/kT}"),
    s(["Perren tajribasi", "Perrin's experiment", "Опыт Перрена"],
      [["Emulsiyadagi gummigut zarrachalari balandlik bo‘yicha sanaladi", "n₁/n₂ = e^(−m′g(h₁−h₂)/kT), m′ — Arximed kuchini hisobga olgan massa", "Natija: N_A ≈ 6,8·10²³ mol⁻¹ (1908)"],
       ["Gamboge particles in an emulsion are counted at different heights", "n₁/n₂ = e^(−m′g(h₁−h₂)/kT), m′ is the mass corrected for buoyancy", "Result: N_A ≈ 6.8·10²³ mol⁻¹ (1908)"],
       ["Частицы гуммигута в эмульсии подсчитывают на разных высотах", "n₁/n₂ = e^(−m′g(h₁−h₂)/kT), m′ — масса с учётом силы Архимеда", "Результат: N_A ≈ 6,8·10²³ моль⁻¹ (1908)"]],
      ["Perren mikroskop ostida suyuqlikdagi bir xil o‘lchamli zarrachalarni turli balandliklarda sanadi va ular Bolsman taqsimotiga bo‘ysunishini ko‘rdi. Bu tajribadan Bolsman doimiysi va Avogadro soni o‘lchandi; Perren buning uchun Nobel mukofotini oldi.",
       "Perrin counted identical particles in a liquid at different heights under a microscope and found that they follow the Boltzmann distribution. From this experiment Boltzmann's constant and Avogadro's number were measured, earning Perrin the Nobel Prize.",
       "Перрен под микроскопом подсчитывал одинаковые частицы в жидкости на разных высотах и обнаружил, что они подчиняются распределению Больцмана. Из этого опыта были измерены постоянная Больцмана и число Авогадро; Перрен получил за это Нобелевскую премию."], "\\dfrac{n_1}{n_2}=e^{-\\frac{m'g(h_1-h_2)}{kT}}"),
    s(["Maksvell–Bolsman taqsimoti", "The Maxwell–Boltzmann distribution", "Распределение Максвелла–Больцмана"],
      [["dN ~ e^(−(E_k + E_p)/kT)·dv⃗·dr⃗", "Energiya bo‘yicha: ehtimollik ~ e^(−E/kT) (Bolsman ko‘paytuvchisi)", "Sentrifuga: aylanuvchi sistemada E_p = −m₀ω²r²/2"],
       ["dN ~ e^(−(E_k + E_p)/kT)·dv⃗·dr⃗", "Over energy: probability ~ e^(−E/kT) (Boltzmann factor)", "Centrifuge: in a rotating frame E_p = −m₀ω²r²/2"],
       ["dN ~ e^(−(E_k + E_p)/kT)·dv⃗·dr⃗", "По энергии: вероятность ~ e^(−E/kT) (больцмановский множитель)", "Центрифуга: во вращающейся системе E_p = −m₀ω²r²/2"]],
      ["Maksvell va Bolsman taqsimotlari birlashib, molekulalarning ham tezliklar, ham koordinatalar bo‘yicha taqsimotini beradi. Bolsman ko‘paytuvchisi statistik fizikaning eng muhim natijalaridan biri; masalan, sentrifugada og‘irroq zarralar chetga to‘planishini xuddi shu bilan tushuntiramiz.",
       "The Maxwell and Boltzmann distributions combine to give the distribution of molecules over both velocities and positions. The Boltzmann factor is one of the key results of statistical physics; it explains, for example, why heavier particles collect at the edge of a centrifuge.",
       "Распределения Максвелла и Больцмана объединяются и дают распределение молекул и по скоростям, и по координатам. Больцмановский множитель — один из важнейших результатов статистической физики; им, например, объясняется скопление более тяжёлых частиц у края центрифуги."], "dN\\propto e^{-\\frac{E_k+E_p}{kT}}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["p = p₀e^(−Mgh/RT)", "n = n₀e^(−E_p/kT)", "Perren tajribasi — N_A ni o‘lchash"],
       ["p = p₀e^(−Mgh/RT)", "n = n₀e^(−E_p/kT)", "Perrin's experiment measured N_A"],
       ["p = p₀e^(−Mgh/RT)", "n = n₀e^(−E_p/kT)", "Опыт Перрена — измерение N_A"]],
      ["Statistik taqsimotlar moduli yakunlandi: Maksvell taqsimoti tezliklarni, Bolsman taqsimoti esa maydondagi zarralar joylashuvini tavsiflaydi. Keyingi modulda termodinamikaning birinchi qonuniga o‘tamiz.",
       "This completes the module on statistical distributions: the Maxwell distribution describes speeds and the Boltzmann distribution describes where particles sit in a field. Next we move on to the first law of thermodynamics.",
       "Модуль статистических распределений завершён: распределение Максвелла описывает скорости, а распределение Больцмана — расположение частиц в поле. Далее переходим к первому началу термодинамики."]),
  ]);
})(window.MOL);

/* ==== L10_13.js ==== */
/* Molekulyar fizika — 10–13-ma'ruzalar: termodinamikaning birinchi qonuni */
(function (M) {
  const s = M.sl;

  M.lec("L10", ["Erkinlik darajalari bo‘yicha energiyaning teng taqsimlanishi. Ideal gaz ichki energiyasi", "Equipartition of energy. Internal energy of an ideal gas", "Равнораспределение энергии по степеням свободы. Внутренняя энергия идеального газа"], [
    s(["Erkinlik darajalari", "Degrees of freedom", "Степени свободы"],
      [["Bir atomli molekula: i = 3 (ilgarilanma)", "Ikki atomli bikr molekula: i = 5 (3 + 2 aylanma)", "Ko‘p atomli bikr: i = 6 (3 + 3)"],
       ["Monatomic molecule: i = 3 (translational)", "Rigid diatomic molecule: i = 5 (3 + 2 rotational)", "Rigid polyatomic: i = 6 (3 + 3)"],
       ["Одноатомная молекула: i = 3 (поступательные)", "Двухатомная жёсткая: i = 5 (3 + 2 вращательные)", "Многоатомная жёсткая: i = 6 (3 + 3)"]],
      ["Molekulaning fazodagi holatini aniqlash uchun kerak bo‘lgan mustaqil koordinatalar soni erkinlik darajalari deyiladi. Ikki atomli molekula o‘z o‘qi atrofida aylanishi hisobga olinmaydi, chunki bu aylanishning inersiya momenti juda kichik.",
       "The number of independent coordinates needed to fix a molecule's position is called its number of degrees of freedom. Rotation of a diatomic molecule about its own axis does not count, since its moment of inertia is tiny.",
       "Число независимых координат, необходимых для задания положения молекулы, называется числом степеней свободы. Вращение двухатомной молекулы вокруг собственной оси не учитывается, так как его момент инерции очень мал."], null, "mol_dof"),
    s(["Teng taqsimlanish qonuni", "The equipartition theorem", "Закон равнораспределения"],
      [["Har bir erkinlik darajasiga o‘rtacha ½kT energiya to‘g‘ri keladi", "Tebranma daraja ikki marta hisoblanadi: kinetik + potensial", "⟨ε⟩ = (i/2)kT"],
       ["Each degree of freedom carries on average ½kT", "A vibrational degree counts twice: kinetic + potential", "⟨ε⟩ = (i/2)kT"],
       ["На каждую степень свободы приходится в среднем ½kT", "Колебательная степень считается дважды: кинетическая + потенциальная", "⟨ε⟩ = (i/2)kT"]],
      ["Bolsman isbotladiki, muvozanatda energiya barcha erkinlik darajalari orasida teng taqsimlanadi va har biriga yarim kT to‘g‘ri keladi. Tebranma harakatda kinetik va potensial energiya teng bo‘lgani uchun u ikki marta hisoblanadi.",
       "Boltzmann proved that at equilibrium energy is shared equally among all degrees of freedom, half kT for each. A vibrational mode has equal kinetic and potential energy, so it counts twice.",
       "Больцман доказал, что в равновесии энергия делится поровну между всеми степенями свободы, по половине kT на каждую. В колебательном движении кинетическая и потенциальная энергии равны, поэтому оно считается дважды."], "\\langle\\varepsilon\\rangle=\\dfrac{i}{2}\\,kT"),
    s(["Ideal gaz ichki energiyasi", "Internal energy of an ideal gas", "Внутренняя энергия идеального газа"],
      [["U = N·(i/2)kT = (i/2)νRT", "Faqat haroratga bog‘liq (Joul tajribasi)", "1 mol bir atomli gaz, 300 K: U ≈ 3,7 kJ"],
       ["U = N·(i/2)kT = (i/2)νRT", "Depends only on temperature (Joule's experiment)", "One mole of monatomic gas at 300 K: U ≈ 3.7 kJ"],
       ["U = N·(i/2)kT = (i/2)νRT", "Зависит только от температуры (опыт Джоуля)", "1 моль одноатомного газа, 300 К: U ≈ 3,7 кДж"]],
      ["Ideal gazda molekulalar o‘zaro ta’sirlashmaydi, shuning uchun ichki energiya faqat ularning kinetik energiyalari yig‘indisidan iborat. U hajmga emas, faqat haroratga bog‘liq; Joulning gazni bo‘shliqqa kengaytirish tajribasi buni tasdiqlaydi.",
       "In an ideal gas molecules do not interact, so the internal energy is just the sum of their kinetic energies. It depends only on temperature, not on volume, as Joule's experiment of letting a gas expand into a vacuum confirms.",
       "В идеальном газе молекулы не взаимодействуют, поэтому внутренняя энергия — просто сумма их кинетических энергий. Она зависит только от температуры, но не от объёма, что подтверждает опыт Джоуля с расширением газа в пустоту."], "U=\\dfrac{i}{2}\\,\\nu RT"),
    s(["Ichki energiyani o‘zgartirish usullari", "Ways to change internal energy", "Способы изменения внутренней энергии"],
      [["Ish bajarish: gazni siqish, ishqalanish", "Issiqlik uzatish: o‘tkazuvchanlik, konveksiya, nurlanish", "Issiqlik — energiya uzatishning mikroskopik shakli"],
       ["Doing work: compressing a gas, friction", "Heat transfer: conduction, convection, radiation", "Heat is the microscopic form of energy transfer"],
       ["Совершение работы: сжатие газа, трение", "Теплопередача: теплопроводность, конвекция, излучение", "Теплота — микроскопическая форма передачи энергии"]],
      ["Ichki energiyani ikki yo‘l bilan o‘zgartirish mumkin: makroskopik ish bajarib yoki issiqlik uzatib. Issiqlik uzatishda tartibli harakat yo‘q, energiya molekulalarning tartibsiz to‘qnashishlari orqali o‘tadi.",
       "Internal energy can be changed in two ways: by doing macroscopic work or by transferring heat. In heat transfer there is no ordered motion; energy passes through random molecular collisions.",
       "Внутреннюю энергию можно изменить двумя способами: совершая макроскопическую работу или передавая теплоту. При теплопередаче нет упорядоченного движения: энергия передаётся через хаотические столкновения молекул."]),
    s(["Teng taqsimlanishning cheklanishlari", "Limits of equipartition", "Ограничения закона равнораспределения"],
      [["Past haroratda aylanma va tebranma darajalar «muzlaydi»", "Sababi — energiyaning kvantlanishi (kvant mexanikasi)", "H₂: 80 K dan pastda i = 3, xona haroratida 5, ~3000 K dan yuqorida 7"],
       ["At low temperature rotational and vibrational degrees 'freeze out'", "The reason is energy quantisation (quantum mechanics)", "H₂: i = 3 below 80 K, 5 at room temperature, 7 above ~3000 K"],
       ["При низких температурах вращательные и колебательные степени «вымораживаются»", "Причина — квантование энергии (квантовая механика)", "H₂: ниже 80 К i = 3, при комнатной температуре 5, выше ~3000 К — 7"]],
      ["Tajribada ikki atomli gazlarning issiqlik sig‘imi haroratga bog‘liq bo‘lib chiqdi va klassik nazariya buni tushuntira olmadi. Sababi shundaki, aylanma va tebranma energiya kvantlangan: kT kvant pog‘onasidan kichik bo‘lsa, bu daraja uyg‘onmaydi.",
       "Experiments showed that the heat capacity of diatomic gases depends on temperature, which classical theory could not explain. The reason is that rotational and vibrational energy is quantised: if kT is smaller than the quantum step, that degree is not excited.",
       "Опыт показал, что теплоёмкость двухатомных газов зависит от температуры, чего классическая теория объяснить не могла. Причина в квантовании вращательной и колебательной энергии: если kT меньше кванта, эта степень не возбуждается."], null, "mol_cv"),
    s(["Xulosa", "Summary", "Итоги"],
      [["⟨ε⟩ = (i/2)kT; i = 3, 5, 6", "U = (i/2)νRT — faqat T ga bog‘liq", "Kvant effektlari past haroratda darajalarni muzlatadi"],
       ["⟨ε⟩ = (i/2)kT; i = 3, 5, 6", "U = (i/2)νRT depends only on T", "Quantum effects freeze degrees out at low temperature"],
       ["⟨ε⟩ = (i/2)kT; i = 3, 5, 6", "U = (i/2)νRT зависит только от T", "Квантовые эффекты вымораживают степени при низких температурах"]],
      ["Ideal gaz ichki energiyasi erkinlik darajalari soni va harorat bilan aniqlanadi. Keyingi ma’ruzada ish, issiqlik va termodinamikaning birinchi qonunini ko‘rib chiqamiz.",
       "The internal energy of an ideal gas is set by the number of degrees of freedom and the temperature. Next we look at work, heat and the first law of thermodynamics.",
       "Внутренняя энергия идеального газа определяется числом степеней свободы и температурой. Далее рассмотрим работу, теплоту и первое начало термодинамики."]),
  ]);

  M.lec("L11", ["Ish va issiqlik. Termodinamikaning birinchi qonuni", "Work and heat. The first law of thermodynamics", "Работа и теплота. Первое начало термодинамики"], [
    s(["Hajm o‘zgarishida bajarilgan ish", "Work done in a volume change", "Работа при изменении объёма"],
      [["δA = p·dV", "A = ∫ p dV — p–V diagrammadagi egri chiziq ostidagi yuza", "Kengayishda A > 0, siqilishda A < 0"],
       ["δA = p·dV", "A = ∫ p dV is the area under the curve on a p–V diagram", "A > 0 in expansion, A < 0 in compression"],
       ["δA = p·dV", "A = ∫ p dV — площадь под кривой на p–V-диаграмме", "При расширении A > 0, при сжатии A < 0"]],
      ["Gaz porshenni dx masofaga itarganda bajarilgan ish bosim bilan hajm o‘zgarishi ko‘paytmasiga teng. To‘liq ish p–V diagrammada jarayon chizig‘i ostidagi yuzaga teng, shuning uchun u yo‘lga bog‘liq.",
       "When a gas pushes a piston through dx, the work done equals pressure times the change in volume. The total work is the area under the process line on a p–V diagram, so it depends on the path.",
       "Когда газ сдвигает поршень на dx, совершённая работа равна давлению, умноженному на изменение объёма. Полная работа равна площади под линией процесса на p–V-диаграмме, поэтому зависит от пути."], "A=\\int_{V_1}^{V_2}p\\,dV", "mol_iso"),
    s(["Issiqlik miqdori", "Quantity of heat", "Количество теплоты"],
      [["Q = c·m·ΔT = C·ν·ΔT", "Issiqlik ham yo‘lga bog‘liq — holat funksiyasi emas", "Kaloriya: 1 kal = 4,19 J (Joulning issiqlik ekvivalenti)"],
       ["Q = c·m·ΔT = C·ν·ΔT", "Heat also depends on the path; it is not a state function", "The calorie: 1 cal = 4.19 J (Joule's mechanical equivalent of heat)"],
       ["Q = c·m·ΔT = C·ν·ΔT", "Теплота тоже зависит от пути — не функция состояния", "Калория: 1 кал = 4,19 Дж (механический эквивалент теплоты Джоуля)"]],
      ["Issiqlik miqdori jismga issiqlik uzatish orqali berilgan energiya. Joul aylanuvchi parraklar bilan suvni isitib, mexanik ish va issiqlik bir xil energiya ekanini va bir kaloriya to‘rt butun o‘ndan o‘n to‘qqiz joulga tengligini ko‘rsatdi.",
       "A quantity of heat is the energy given to a body by heat transfer. By heating water with rotating paddles, Joule showed that mechanical work and heat are the same energy and that one calorie equals four point one nine joules.",
       "Количество теплоты — энергия, переданная телу путём теплопередачи. Нагревая воду вращающимися лопатками, Джоуль показал, что механическая работа и теплота — одна и та же энергия, и одна калория равна четырём целым девятнадцати сотым джоуля."], "Q=c\\,m\\,\\Delta T"),
    s(["Birinchi qonun", "The first law", "Первое начало"],
      [["Q = ΔU + A", "Differensial ko‘rinish: δQ = dU + p dV", "Birinchi tur abadiy dvigatel mumkin emas"],
       ["Q = ΔU + A", "Differential form: δQ = dU + p dV", "A perpetual motion machine of the first kind is impossible"],
       ["Q = ΔU + A", "Дифференциальная форма: δQ = dU + p dV", "Вечный двигатель первого рода невозможен"]],
      ["Sistemaga berilgan issiqlik uning ichki energiyasini oshirishga va tashqi jismlar ustida ish bajarishga sarflanadi. Bu energiya saqlanish qonunining issiqlik jarayonlari uchun ko‘rinishi bo‘lib, hech narsadan energiya hosil qiluvchi dvigatel yasash mumkin emasligini anglatadi.",
       "Heat given to a system goes into raising its internal energy and doing work on external bodies. This is the law of energy conservation for thermal processes, and it means no engine can create energy from nothing.",
       "Подведённая к системе теплота идёт на увеличение её внутренней энергии и на работу над внешними телами. Это закон сохранения энергии для тепловых процессов; он означает, что нельзя построить двигатель, создающий энергию из ничего."], "Q=\\Delta U+A,\\qquad \\delta Q=dU+p\\,dV"),
    s(["Ishoralar qoidasi va holat funksiyalari", "Sign convention and state functions", "Правило знаков и функции состояния"],
      [["Q > 0 — sistema issiqlik oladi; A > 0 — sistema ish bajaradi", "dU — to‘liq differensial; δQ va δA — yo‘lga bog‘liq", "Aylanma jarayonda ΔU = 0, demak Q = A"],
       ["Q > 0: the system receives heat; A > 0: the system does work", "dU is an exact differential; δQ and δA depend on the path", "In a cycle ΔU = 0, so Q = A"],
       ["Q > 0 — система получает теплоту; A > 0 — система совершает работу", "dU — полный дифференциал; δQ и δA зависят от пути", "В круговом процессе ΔU = 0, значит Q = A"]],
      ["Ichki energiya holat funksiyasi: u qaysi yo‘l bilan erishilganidan qat’i nazar, faqat holat bilan aniqlanadi. Issiqlik va ish esa jarayonga bog‘liq; aylanma jarayonda sistema boshlang‘ich holatga qaytgani uchun olingan issiqlik bajarilgan ishga teng.",
       "Internal energy is a state function: it is fixed by the state, however that state was reached. Heat and work depend on the process; in a cycle the system returns to its initial state, so the heat received equals the work done.",
       "Внутренняя энергия — функция состояния: она определяется только состоянием, независимо от пути. Теплота и работа зависят от процесса; в круговом процессе система возвращается в исходное состояние, поэтому полученная теплота равна совершённой работе."], "\\oint dU=0\\ \\Rightarrow\\ Q=A"),
    s(["Misol: gazni izobarik isitish", "Example: heating a gas at constant pressure", "Пример: изобарное нагревание газа"],
      [["2 mol azot, p = const, ΔT = 50 K", "A = νRΔT = 2·8,31·50 ≈ 831 J", "ΔU = (5/2)νRΔT ≈ 2078 J; Q = ΔU + A ≈ 2909 J"],
       ["2 mol of nitrogen, p = const, ΔT = 50 K", "A = νRΔT = 2·8.31·50 ≈ 831 J", "ΔU = (5/2)νRΔT ≈ 2078 J; Q = ΔU + A ≈ 2909 J"],
       ["2 моль азота, p = const, ΔT = 50 К", "A = νRΔT = 2·8,31·50 ≈ 831 Дж", "ΔU = (5/2)νRΔT ≈ 2078 Дж; Q = ΔU + A ≈ 2909 Дж"]],
      ["Ikki mol azotni o‘zgarmas bosimda ellik kelvinga isitamiz. Ish taxminan sakkiz yuz o‘ttiz bir joul, ichki energiya ikki ming yetmish sakkiz joulga ortadi, shunda kerakli issiqlik qariyb ikki ming to‘qqiz yuz joulni tashkil qiladi.",
       "We heat two moles of nitrogen by fifty kelvin at constant pressure. The work is about eight hundred thirty-one joules and the internal energy rises by two thousand seventy-eight joules, so the heat required is nearly two thousand nine hundred joules.",
       "Нагреем два моля азота на пятьдесят кельвинов при постоянном давлении. Работа около восьмисот тридцати одного джоуля, внутренняя энергия увеличится на две тысячи семьдесят восемь джоулей, значит потребуется почти две тысячи девятьсот джоулей теплоты."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["A = ∫p dV — yuza", "Q = ΔU + A", "U — holat funksiyasi, Q va A — jarayon funksiyalari"],
       ["A = ∫p dV is an area", "Q = ΔU + A", "U is a state function; Q and A are process quantities"],
       ["A = ∫p dV — площадь", "Q = ΔU + A", "U — функция состояния, Q и A — функции процесса"]],
      ["Birinchi qonun issiqlik jarayonlarida energiya balansini beradi. Keyingi ma’ruzada undan foydalanib ideal gazning issiqlik sig‘imlarini hisoblaymiz.",
       "The first law gives the energy balance of thermal processes. Next we use it to calculate the heat capacities of an ideal gas.",
       "Первое начало даёт энергетический баланс тепловых процессов. Далее с его помощью рассчитаем теплоёмкости идеального газа."]),
  ]);

  M.lec("L12", ["Ideal gaz issiqlik sig‘imi. Mayer tenglamasi", "Heat capacity of an ideal gas. Mayer's relation", "Теплоёмкость идеального газа. Уравнение Майера"], [
    s(["Issiqlik sig‘imi turlari", "Kinds of heat capacity", "Виды теплоёмкости"],
      [["Jism issiqlik sig‘imi C = δQ/dT, J/K", "Solishtirma c = C/m, J/(kg·K); molyar C_μ = C/ν, J/(mol·K)", "Gaz uchun jarayonga bog‘liq: C_V, C_p"],
       ["Heat capacity of a body C = δQ/dT, J/K", "Specific c = C/m, J/(kg·K); molar C_μ = C/ν, J/(mol·K)", "For a gas it depends on the process: C_V, C_p"],
       ["Теплоёмкость тела C = δQ/dT, Дж/К", "Удельная c = C/m, Дж/(кг·К); молярная C_μ = C/ν, Дж/(моль·К)", "Для газа зависит от процесса: C_V, C_p"]],
      ["Issiqlik sig‘imi jism haroratini bir kelvinga oshirish uchun kerak bo‘lgan issiqlik miqdori. Gazlarda u jarayonga bog‘liq, chunki bir xil isitishda gaz ish bajarishi ham, bajarmasligi ham mumkin.",
       "Heat capacity is the heat needed to raise a body's temperature by one kelvin. For gases it depends on the process, since the same heating may or may not involve the gas doing work.",
       "Теплоёмкость — количество теплоты, необходимое для нагревания тела на один кельвин. У газов она зависит от процесса, так как при одинаковом нагревании газ может совершать или не совершать работу."], "C=\\dfrac{\\delta Q}{dT},\\qquad c=\\dfrac{C}{m},\\qquad C_\\mu=\\dfrac{C}{\\nu}"),
    s(["O‘zgarmas hajmdagi issiqlik sig‘imi", "Heat capacity at constant volume", "Теплоёмкость при постоянном объёме"],
      [["V = const ⇒ A = 0, δQ = dU", "C_V = (i/2)R", "Bir atomli 12,5; ikki atomli 20,8; ko‘p atomli 24,9 J/(mol·K)"],
       ["V = const ⇒ A = 0, δQ = dU", "C_V = (i/2)R", "Monatomic 12.5; diatomic 20.8; polyatomic 24.9 J/(mol·K)"],
       ["V = const ⇒ A = 0, δQ = dU", "C_V = (i/2)R", "Одноатомный 12,5; двухатомный 20,8; многоатомный 24,9 Дж/(моль·К)"]],
      ["Hajm o‘zgarmasa gaz ish bajarmaydi va barcha issiqlik ichki energiyaga ketadi. Shuning uchun molyar issiqlik sig‘imi faqat erkinlik darajalari soniga bog‘liq bo‘lib, i ikkidan R ga teng.",
       "If the volume does not change, the gas does no work and all the heat goes into internal energy. So the molar heat capacity depends only on the number of degrees of freedom and equals i over two times R.",
       "Если объём не меняется, газ не совершает работы и вся теплота идёт на внутреннюю энергию. Поэтому молярная теплоёмкость зависит только от числа степеней свободы и равна i пополам на R."], "C_V=\\dfrac{i}{2}\\,R"),
    s(["O‘zgarmas bosimdagi issiqlik sig‘imi. Mayer tenglamasi", "Heat capacity at constant pressure. Mayer's relation", "Теплоёмкость при постоянном давлении. Уравнение Майера"],
      [["p = const: δQ = dU + p dV = C_V dT + R dT", "C_p = C_V + R (Mayer)", "R — 1 mol gazni 1 K ga isitganda izobarik kengayish ishi"],
       ["p = const: δQ = dU + p dV = C_V dT + R dT", "C_p = C_V + R (Mayer)", "R is the work of isobaric expansion when 1 mol is heated by 1 K"],
       ["p = const: δQ = dU + p dV = C_V dT + R dT", "C_p = C_V + R (Майер)", "R — работа изобарного расширения 1 моля при нагревании на 1 К"]],
      ["O‘zgarmas bosimda isitilganda gaz kengayib ish bajaradi, shuning uchun bir xil haroratga ko‘tarish uchun ko‘proq issiqlik kerak. Mayer tenglamasiga ko‘ra ikki issiqlik sig‘imi farqi universal gaz doimiysiga teng; bu universal gaz doimiysining fizik ma’nosini ham ochadi.",
       "Heated at constant pressure the gas expands and does work, so more heat is needed for the same temperature rise. By Mayer's relation the two heat capacities differ by the universal gas constant, which also reveals the physical meaning of that constant.",
       "При нагревании при постоянном давлении газ расширяется и совершает работу, поэтому для того же повышения температуры нужно больше теплоты. По уравнению Майера разность теплоёмкостей равна универсальной газовой постоянной, что раскрывает её физический смысл."], "C_p=C_V+R=\\dfrac{i+2}{2}\\,R"),
    s(["Adiabata ko‘rsatkichi γ", "The adiabatic index γ", "Показатель адиабаты γ"],
      [["γ = C_p/C_V = (i + 2)/i", "Bir atomli 1,67; ikki atomli 1,40; ko‘p atomli 1,33", "Tovush tezligi: v = √(γRT/M)"],
       ["γ = C_p/C_V = (i + 2)/i", "Monatomic 1.67; diatomic 1.40; polyatomic 1.33", "Speed of sound: v = √(γRT/M)"],
       ["γ = C_p/C_V = (i + 2)/i", "Одноатомный 1,67; двухатомный 1,40; многоатомный 1,33", "Скорость звука: v = √(γRT/M)"]],
      ["Issiqlik sig‘imlari nisbati gaz molekulalarining tuzilishini ko‘rsatadi va adiabatik jarayonlarda muhim rol o‘ynaydi. Uni Kleman–Dezorm va Ryuxardt usullarida o‘lchaymiz; bu ikkala usul laboratoriya ishlarimizga kiritilgan.",
       "The ratio of heat capacities reflects the structure of the gas molecules and plays a key role in adiabatic processes. We measure it by the Clément–Desormes and Rüchardt methods, both of which are among our lab exercises.",
       "Отношение теплоёмкостей отражает строение молекул газа и играет ключевую роль в адиабатных процессах. Его измеряют методами Клемана–Дезорма и Рюхардта; оба метода входят в наши лабораторные работы."], "\\gamma=\\dfrac{C_p}{C_V}=\\dfrac{i+2}{i}"),
    s(["Klassik nazariya va tajriba", "Classical theory versus experiment", "Классическая теория и эксперимент"],
      [["Bir atomli gazlar uchun to‘liq mos", "H₂ ning C_V si haroratga bog‘liq — kvant effekti", "Qattiq jismlarda Dyulong–Pti qonuni past T da buziladi"],
       ["Perfect agreement for monatomic gases", "The C_V of H₂ depends on temperature, a quantum effect", "For solids the Dulong–Petit law fails at low T"],
       ["Полное согласие для одноатомных газов", "C_V водорода зависит от температуры — квантовый эффект", "В твёрдых телах закон Дюлонга–Пти нарушается при низких T"]],
      ["Klassik nazariya bir atomli gazlar uchun ajoyib natija beradi, ammo vodorod kabi gazlarda issiqlik sig‘imi pog‘onali o‘zgaradi. Bu klassik fizikaning cheklanganini ko‘rsatgan dastlabki faktlardan biri bo‘lib, kvant nazariyasi rivojiga turtki berdi.",
       "Classical theory works superbly for monatomic gases, but for gases such as hydrogen the heat capacity changes in steps. This was one of the first facts showing the limits of classical physics and it spurred the development of quantum theory.",
       "Классическая теория прекрасно работает для одноатомных газов, но у газов вроде водорода теплоёмкость меняется ступенчато. Это один из первых фактов, показавших ограниченность классической физики и давших толчок развитию квантовой теории."], null, "mol_cv"),
    s(["Xulosa", "Summary", "Итоги"],
      [["C_V = (i/2)R, C_p = C_V + R", "γ = (i + 2)/i", "Issiqlik sig‘imining haroratga bog‘liqligi — kvant effekti"],
       ["C_V = (i/2)R, C_p = C_V + R", "γ = (i + 2)/i", "The temperature dependence of heat capacity is a quantum effect"],
       ["C_V = (i/2)R, C_p = C_V + R", "γ = (i + 2)/i", "Зависимость теплоёмкости от температуры — квантовый эффект"]],
      ["Ideal gazning issiqlik sig‘imlarini birinchi qonun va teng taqsimlanish qonuni yordamida topdik. Keyingi ma’ruzada izojarayonlar va adiabatik jarayonni batafsil tahlil qilamiz.",
       "We found the heat capacities of an ideal gas using the first law and equipartition. Next we analyse the isoprocesses and the adiabatic process in detail.",
       "Мы нашли теплоёмкости идеального газа с помощью первого начала и закона равнораспределения. Далее подробно разберём изопроцессы и адиабатный процесс."]),
  ]);

  M.lec("L13", ["Izojarayonlar va adiabatik jarayon. Politropik jarayon", "Isoprocesses and the adiabatic process. Polytropic processes", "Изопроцессы и адиабатный процесс. Политропный процесс"], [
    s(["Izoxorik jarayon", "Isochoric process", "Изохорный процесс"],
      [["V = const: A = 0", "Q = ΔU = νC_VΔT", "Barcha issiqlik ichki energiyaga ketadi"],
       ["V = const: A = 0", "Q = ΔU = νC_VΔT", "All the heat goes into internal energy"],
       ["V = const: A = 0", "Q = ΔU = νC_VΔT", "Вся теплота идёт на внутреннюю энергию"]],
      ["Hajm o‘zgarmaydigan jarayonda gaz ish bajarmaydi. Masalan, yopiq ballondagi gaz isitilganda olingan barcha issiqlik ichki energiyani oshiradi va bosim haroratga proporsional ortadi.",
       "In a process at constant volume the gas does no work. When a gas in a closed cylinder is heated, all the heat raises its internal energy and the pressure rises in proportion to temperature.",
       "В процессе при постоянном объёме газ не совершает работы. При нагревании газа в закрытом баллоне вся теплота увеличивает внутреннюю энергию, а давление растёт пропорционально температуре."], "Q=\\nu C_V\\Delta T,\\qquad A=0", "mol_iso"),
    s(["Izobarik jarayon", "Isobaric process", "Изобарный процесс"],
      [["p = const: A = pΔV = νRΔT", "Q = νC_pΔT", "Ikki atomli gazda issiqlikning 2/7 qismi ishga ketadi"],
       ["p = const: A = pΔV = νRΔT", "Q = νC_pΔT", "For a diatomic gas 2/7 of the heat becomes work"],
       ["p = const: A = pΔV = νRΔT", "Q = νC_pΔT", "У двухатомного газа 2/7 теплоты идёт на работу"]],
      ["O‘zgarmas bosimda isitilgan gaz kengayadi va ish bajaradi. Ish va issiqlik nisbati R ning C p ga nisbatiga teng: ikki atomli gaz uchun bu yettidan ikki.",
       "A gas heated at constant pressure expands and does work. The ratio of work to heat is R divided by C p, which is two sevenths for a diatomic gas.",
       "Газ, нагреваемый при постоянном давлении, расширяется и совершает работу. Отношение работы к теплоте равно R, делённому на C p: для двухатомного газа это две седьмых."], "A=p\\,\\Delta V=\\nu R\\,\\Delta T,\\qquad Q=\\nu C_p\\Delta T"),
    s(["Izotermik jarayon", "Isothermal process", "Изотермический процесс"],
      [["T = const: ΔU = 0, Q = A", "A = νRT·ln(V₂/V₁)", "Issiqlik sig‘imi cheksiz katta"],
       ["T = const: ΔU = 0, Q = A", "A = νRT·ln(V₂/V₁)", "The heat capacity is infinite"],
       ["T = const: ΔU = 0, Q = A", "A = νRT·ln(V₂/V₁)", "Теплоёмкость бесконечно велика"]],
      ["Izotermik kengayishda ichki energiya o‘zgarmaydi, shuning uchun olingan barcha issiqlik ishga aylanadi. Ishni p ni V ga bo‘lib integrallab topamiz va natija hajmlar nisbatining logarifmiga proporsional chiqadi.",
       "In isothermal expansion internal energy does not change, so all the heat received becomes work. Integrating p over V gives work proportional to the logarithm of the volume ratio.",
       "При изотермическом расширении внутренняя энергия не меняется, поэтому вся полученная теплота превращается в работу. Интегрируя p по V, получаем работу, пропорциональную логарифму отношения объёмов."], "A=\\nu RT\\ln\\dfrac{V_2}{V_1}"),
    s(["Adiabatik jarayon", "Adiabatic process", "Адиабатный процесс"],
      [["δQ = 0: A = −ΔU", "Puasson tenglamasi: pV^γ = const, TV^(γ−1) = const", "Adiabata izotermadan tikroq"],
       ["δQ = 0: A = −ΔU", "Poisson's equation: pV^γ = const, TV^(γ−1) = const", "An adiabat is steeper than an isotherm"],
       ["δQ = 0: A = −ΔU", "Уравнение Пуассона: pV^γ = const, TV^(γ−1) = const", "Адиабата круче изотермы"]],
      ["Issiqlik almashinuvisiz jarayonda gaz ichki energiyasi hisobiga ish bajaradi: kengayganda soviydi, siqilganda qiziydi. Tez jarayonlar, masalan tovush to‘lqinidagi siqilishlar yoki dizel dvigatelidagi siqish, adiabatik hisoblanadi.",
       "In a process without heat exchange the gas does work at the expense of its internal energy: it cools on expansion and heats on compression. Fast processes, such as compressions in a sound wave or in a diesel engine, are adiabatic.",
       "В процессе без теплообмена газ совершает работу за счёт внутренней энергии: при расширении охлаждается, при сжатии нагревается. Быстрые процессы, например сжатия в звуковой волне или в дизельном двигателе, адиабатны."], "pV^{\\gamma}=\\text{const},\\qquad A=\\dfrac{p_1V_1-p_2V_2}{\\gamma-1}"),
    s(["Misol: dizel dvigateli", "Example: the diesel engine", "Пример: дизельный двигатель"],
      [["Havo 20 marta adiabatik siqiladi, T₁ = 300 K", "T₂ = T₁·20^(γ−1) = 300·20^0,4 ≈ 994 K", "Yonilg‘i uchqunsiz o‘z-o‘zidan alangalanadi"],
       ["Air is compressed adiabatically 20 times, T₁ = 300 K", "T₂ = T₁·20^(γ−1) = 300·20^0.4 ≈ 994 K", "The fuel ignites by itself, without a spark"],
       ["Воздух адиабатно сжимается в 20 раз, T₁ = 300 К", "T₂ = T₁·20^(γ−1) = 300·20^0,4 ≈ 994 К", "Топливо воспламеняется само, без искры"]],
      ["Dizel dvigatelida havo yigirma marta tez siqiladi va harorati qariyb ming kelvinga ko‘tariladi. Shu haroratda purkalgan yonilg‘i uchqunsiz o‘z-o‘zidan yonadi.",
       "In a diesel engine air is quickly compressed twenty times and its temperature rises to nearly a thousand kelvin. At this temperature the injected fuel ignites on its own, without a spark.",
       "В дизельном двигателе воздух быстро сжимается в двадцать раз, и его температура поднимается почти до тысячи кельвинов. При такой температуре впрыснутое топливо воспламеняется само, без искры."], "T_2=T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1}"),
    s(["Politropik jarayon", "Polytropic process", "Политропный процесс"],
      [["C = const bo‘lgan jarayon: pVⁿ = const", "n = (C − C_p)/(C − C_V)", "n = 0 izobara, n = 1 izoterma, n = γ adiabata, n = ∞ izoxora"],
       ["A process with C = const: pVⁿ = const", "n = (C − C_p)/(C − C_V)", "n = 0 isobar, n = 1 isotherm, n = γ adiabat, n = ∞ isochore"],
       ["Процесс с C = const: pVⁿ = const", "n = (C − C_p)/(C − C_V)", "n = 0 изобара, n = 1 изотерма, n = γ адиабата, n = ∞ изохора"]],
      ["Issiqlik sig‘imi o‘zgarmas bo‘lgan har qanday jarayon politropik deyiladi. Barcha izojarayonlar va adiabatik jarayon uning xususiy hollari bo‘lib, faqat politropa ko‘rsatkichi n bilan farqlanadi.",
       "Any process with constant heat capacity is called polytropic. All the isoprocesses and the adiabatic process are special cases of it, differing only in the polytropic index n.",
       "Любой процесс с постоянной теплоёмкостью называется политропным. Все изопроцессы и адиабатный процесс — его частные случаи, отличающиеся лишь показателем политропы n."], "pV^{n}=\\text{const},\\qquad n=\\dfrac{C-C_p}{C-C_V}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Izoxora: A = 0; izobara: A = νRΔT; izoterma: A = νRT ln(V₂/V₁)", "Adiabata: pV^γ = const, A = −ΔU", "Politropa pVⁿ = const — umumlashma"],
       ["Isochore: A = 0; isobar: A = νRΔT; isotherm: A = νRT ln(V₂/V₁)", "Adiabat: pV^γ = const, A = −ΔU", "Polytrope pVⁿ = const generalises them all"],
       ["Изохора: A = 0; изобара: A = νRΔT; изотерма: A = νRT ln(V₂/V₁)", "Адиабата: pV^γ = const, A = −ΔU", "Политропа pVⁿ = const — обобщение"]],
      ["Birinchi qonun moduli yakunlandi: har bir jarayon uchun ish, issiqlik va ichki energiya o‘zgarishini hisoblashni o‘rgandik. Keyingi modul — ko‘chish hodisalari: molekulalar to‘qnashuvi va erkin yugurish yo‘li.",
       "This completes the module on the first law: we learned to calculate work, heat and the change of internal energy for each process. The next module covers transport phenomena: molecular collisions and the mean free path.",
       "Модуль первого начала завершён: мы научились рассчитывать работу, теплоту и изменение внутренней энергии для каждого процесса. Следующий модуль — явления переноса: столкновения молекул и длина свободного пробега."]),
  ]);
})(window.MOL);

/* ==== L14_17.js ==== */
/* Molekulyar fizika — 14–17-ma'ruzalar: ko'chish hodisalari */
(function (M) {
  const s = M.sl;

  M.lec("L14", ["Molekulalar to‘qnashuvi. O‘rtacha erkin yugurish yo‘li", "Molecular collisions. The mean free path", "Столкновения молекул. Средняя длина свободного пробега"], [
    s(["Effektiv diametr va kesim", "Effective diameter and cross-section", "Эффективный диаметр и сечение"],
      [["Molekulalar markazlari d dan yaqinlashmaydi — effektiv diametr", "Effektiv kesim σ = πd²", "d haroratga sust bog‘liq: T ortsa biroz kamayadi"],
       ["Molecular centres do not come closer than d, the effective diameter", "Effective cross-section σ = πd²", "d depends weakly on temperature, falling slightly as T rises"],
       ["Центры молекул не сближаются ближе d — эффективный диаметр", "Эффективное сечение σ = πd²", "d слабо зависит от температуры: немного уменьшается с ростом T"]],
      ["Ikki molekula markazlari orasidagi eng kichik masofa effektiv diametr deyiladi. Bitta molekula harakatlanganda, markazi uning yo‘lidan d masofada bo‘lgan har qanday molekula bilan to‘qnashadi, shuning uchun to‘qnashuv kesimi pi d kvadratga teng.",
       "The smallest distance between the centres of two molecules is called the effective diameter. A moving molecule collides with any molecule whose centre lies within d of its path, so the collision cross-section is pi d squared.",
       "Наименьшее расстояние между центрами двух молекул называется эффективным диаметром. Движущаяся молекула сталкивается с любой молекулой, центр которой находится на расстоянии d от её пути, поэтому сечение столкновения равно пи d в квадрате."], "\\sigma=\\pi d^{2}"),
    s(["To‘qnashishlar soni", "Collision frequency", "Число столкновений"],
      [["Bir sekundda: z = √2·π·d²·n·⟨v⟩", "√2 — molekulalarning nisbiy tezligi hisobga olingan", "Havo, normal sharoit: z ≈ 7·10⁹ s⁻¹"],
       ["Per second: z = √2·π·d²·n·⟨v⟩", "√2 accounts for the relative velocity of molecules", "Air at standard conditions: z ≈ 7·10⁹ s⁻¹"],
       ["За секунду: z = √2·π·d²·n·⟨v⟩", "√2 учитывает относительную скорость молекул", "Воздух при нормальных условиях: z ≈ 7·10⁹ с⁻¹"]],
      ["Bir sekundda molekula o‘z yo‘lidagi «siniq silindr» ichidagi barcha molekulalar bilan to‘qnashadi. Boshqa molekulalar ham harakatlanayotgani uchun o‘rtacha nisbiy tezlik ikki ildizi marta katta; natijada havo molekulasi sekundiga milliardlab marta to‘qnashadi.",
       "In one second a molecule collides with every molecule inside the broken cylinder along its path. Because the others are moving too, the mean relative speed is root two times larger; as a result an air molecule collides billions of times a second.",
       "За секунду молекула сталкивается со всеми молекулами внутри «ломаного цилиндра» вдоль своего пути. Так как остальные молекулы тоже движутся, средняя относительная скорость в корень из двух раз больше; в итоге молекула воздуха сталкивается миллиарды раз в секунду."], "z=\\sqrt2\\,\\pi d^{2}n\\langle v\\rangle", "mol_free"),
    s(["O‘rtacha erkin yugurish yo‘li", "Mean free path", "Средняя длина свободного пробега"],
      [["λ = ⟨v⟩/z = 1/(√2·π·d²·n)", "p = nkT ⇒ λ = kT/(√2·π·d²·p)", "Havo, normal sharoit: λ ≈ 7·10⁻⁸ m — molekula o‘lchamidan 200 marta katta"],
       ["λ = ⟨v⟩/z = 1/(√2·π·d²·n)", "p = nkT ⇒ λ = kT/(√2·π·d²·p)", "Air at standard conditions: λ ≈ 7·10⁻⁸ m, 200 times the molecular size"],
       ["λ = ⟨v⟩/z = 1/(√2·π·d²·n)", "p = nkT ⇒ λ = kT/(√2·π·d²·p)", "Воздух при нормальных условиях: λ ≈ 7·10⁻⁸ м — в 200 раз больше размера молекулы"]],
      ["Molekula ikki to‘qnashish orasida o‘rtacha bosib o‘tadigan yo‘l erkin yugurish yo‘li deyiladi. U konsentratsiyaga, ya’ni bosimga teskari proporsional: bosim pasaysa, molekulalar to‘qnashmasdan uzoqroq uchadi.",
       "The average distance a molecule travels between two collisions is called the mean free path. It is inversely proportional to concentration, and therefore to pressure: as pressure drops, molecules fly further without colliding.",
       "Средний путь, проходимый молекулой между двумя столкновениями, называется длиной свободного пробега. Он обратно пропорционален концентрации, а значит и давлению: при понижении давления молекулы пролетают дальше без столкновений."], "\\lambda=\\dfrac{1}{\\sqrt2\\,\\pi d^{2}n}=\\dfrac{kT}{\\sqrt2\\,\\pi d^{2}p}", "mol_free"),
    s(["Erkin yugurish yo‘llari bo‘yicha taqsimot", "Distribution of free paths", "Распределение по длинам свободного пробега"],
      [["x masofani to‘qnashmasdan o‘tish ehtimolligi: e^(−x/λ)", "Yutilish qonuni bilan bir xil shakl", "Molekulyar dasta tajribalari (Born) tasdiqlagan"],
       ["Probability of travelling x without collision: e^(−x/λ)", "The same form as the absorption law", "Confirmed by molecular-beam experiments (Born)"],
       ["Вероятность пройти путь x без столкновения: e^(−x/λ)", "Та же форма, что и у закона поглощения", "Подтверждено опытами с молекулярными пучками (Борн)"]],
      ["Erkin yugurish yo‘llari turlicha bo‘lib, x masofani to‘qnashmasdan bosib o‘tish ehtimolligi eksponensial kamayadi. Born tajribasida molekulyar dasta gaz orqali o‘tib, intensivligi aynan shu qonun bo‘yicha susaygani o‘lchangan.",
       "Free paths vary, and the probability of travelling a distance x without a collision decays exponentially. In Born's experiment a molecular beam passing through a gas weakened exactly by this law.",
       "Длины свободного пробега различны, и вероятность пройти расстояние x без столкновения убывает экспоненциально. В опыте Борна молекулярный пучок, проходя через газ, ослаблялся именно по этому закону."], "N(x)=N_0\\,e^{-x/\\lambda}"),
    s(["Misol: havo", "Example: air", "Пример: воздух"],
      [["d = 3,7·10⁻¹⁰ m, n = 2,7·10²⁵ m⁻³", "λ = 1/(1,41·3,14·1,37·10⁻¹⁹·2,7·10²⁵) ≈ 6·10⁻⁸ m", "⟨v⟩ ≈ 450 m/s ⇒ z ≈ 7,5·10⁹ s⁻¹"],
       ["d = 3.7·10⁻¹⁰ m, n = 2.7·10²⁵ m⁻³", "λ = 1/(1.41·3.14·1.37·10⁻¹⁹·2.7·10²⁵) ≈ 6·10⁻⁸ m", "⟨v⟩ ≈ 450 m/s ⇒ z ≈ 7.5·10⁹ s⁻¹"],
       ["d = 3,7·10⁻¹⁰ м, n = 2,7·10²⁵ м⁻³", "λ = 1/(1,41·3,14·1,37·10⁻¹⁹·2,7·10²⁵) ≈ 6·10⁻⁸ м", "⟨v⟩ ≈ 450 м/с ⇒ z ≈ 7,5·10⁹ с⁻¹"]],
      ["Normal sharoitdagi havo uchun erkin yugurish yo‘li taxminan oltmish nanometr, to‘qnashishlar soni esa sekundiga yetti yarim milliardga yaqin. Shu sababli hid xonaga sekin tarqaladi: molekula juda tez uchsa ham, yo‘nalishini doim o‘zgartiradi.",
       "For air at standard conditions the mean free path is about sixty nanometres and the collision rate about seven and a half billion per second. That is why a smell spreads slowly through a room: although molecules fly fast, they keep changing direction.",
       "Для воздуха при нормальных условиях длина свободного пробега около шестидесяти нанометров, а число столкновений — около семи с половиной миллиардов в секунду. Поэтому запах распространяется по комнате медленно: молекулы летят быстро, но постоянно меняют направление."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["σ = πd², z = √2σn⟨v⟩", "λ = 1/(√2σn) ∝ T/p", "Havo: λ ~ 10⁻⁷ m, z ~ 10¹⁰ s⁻¹"],
       ["σ = πd², z = √2σn⟨v⟩", "λ = 1/(√2σn) ∝ T/p", "Air: λ ~ 10⁻⁷ m, z ~ 10¹⁰ s⁻¹"],
       ["σ = πd², z = √2σn⟨v⟩", "λ = 1/(√2σn) ∝ T/p", "Воздух: λ ~ 10⁻⁷ м, z ~ 10¹⁰ с⁻¹"]],
      ["Erkin yugurish yo‘li ko‘chish hodisalarining asosiy kattaligi. Keyingi ma’ruzada undan foydalanib diffuziya koeffitsiyentini topamiz.",
       "The mean free path is the key quantity of transport phenomena. Next we use it to find the diffusion coefficient.",
       "Длина свободного пробега — основная величина явлений переноса. Далее с её помощью найдём коэффициент диффузии."]),
  ]);

  M.lec("L15", ["Ko‘chish hodisalari. Diffuziya", "Transport phenomena. Diffusion", "Явления переноса. Диффузия"], [
    s(["Nomuvozanat holat va ko‘chish", "Non-equilibrium and transport", "Неравновесие и перенос"],
      [["Gradiyent bo‘lsa — oqim paydo bo‘ladi", "Diffuziya: massa; issiqlik o‘tkazuvchanlik: energiya; qovushqoqlik: impuls", "Oqim gradiyentga proporsional va unga qarama-qarshi"],
       ["A gradient produces a flux", "Diffusion: mass; thermal conduction: energy; viscosity: momentum", "The flux is proportional and opposite to the gradient"],
       ["Если есть градиент — возникает поток", "Диффузия: масса; теплопроводность: энергия; вязкость: импульс", "Поток пропорционален градиенту и направлен против него"]],
      ["Agar gazda konsentratsiya, harorat yoki oqim tezligi bir tekis bo‘lmasa, molekulalarning tartibsiz harakati ularni tenglashtiradi. Bunda mos ravishda massa, energiya yoki impuls ko‘chadi; uchala hodisa bir xil mexanizm bilan tushuntiriladi.",
       "If concentration, temperature or flow velocity in a gas is not uniform, the random motion of molecules evens it out. Mass, energy or momentum is transported accordingly, and all three phenomena share one mechanism.",
       "Если концентрация, температура или скорость течения в газе неоднородны, хаотическое движение молекул их выравнивает. При этом переносятся соответственно масса, энергия или импульс; все три явления объясняются одним механизмом."], null, "mol_transport"),
    s(["Fik qonuni", "Fick's law", "Закон Фика"],
      [["j = −D·dn/dx — zarralar oqimi zichligi", "Massa uchun: M = −D·(dρ/dx)·S·t", "D, m²/s — diffuziya koeffitsiyenti"],
       ["j = −D·dn/dx, the particle flux density", "For mass: M = −D·(dρ/dx)·S·t", "D, m²/s, is the diffusion coefficient"],
       ["j = −D·dn/dx — плотность потока частиц", "Для массы: M = −D·(dρ/dx)·S·t", "D, м²/с — коэффициент диффузии"]],
      ["Fikning birinchi qonuniga ko‘ra diffuziya oqimi konsentratsiya gradiyentiga proporsional va konsentratsiya kamayadigan tomonga yo‘nalgan. Proporsionallik koeffitsiyenti diffuziya koeffitsiyenti deyiladi.",
       "By Fick's first law the diffusion flux is proportional to the concentration gradient and directed towards lower concentration. The coefficient is called the diffusion coefficient.",
       "По первому закону Фика поток диффузии пропорционален градиенту концентрации и направлен в сторону её уменьшения. Коэффициент пропорциональности называется коэффициентом диффузии."], "j=-D\\,\\dfrac{dn}{dx}", "mol_diff"),
    s(["Diffuziya koeffitsiyenti — kinetik nazariya", "The diffusion coefficient from kinetic theory", "Коэффициент диффузии в кинетической теории"],
      [["D = ⅓⟨v⟩λ", "D ∝ T^(3/2)/p", "Havo, normal sharoit: D ≈ 2·10⁻⁵ m²/s; suyuqlikda ~10⁻⁹ m²/s"],
       ["D = ⅓⟨v⟩λ", "D ∝ T^(3/2)/p", "Air at standard conditions: D ≈ 2·10⁻⁵ m²/s; in liquids ~10⁻⁹ m²/s"],
       ["D = ⅓⟨v⟩λ", "D ∝ T^(3/2)/p", "Воздух при нормальных условиях: D ≈ 2·10⁻⁵ м²/с; в жидкостях ~10⁻⁹ м²/с"]],
      ["Molekulalar tekislikdan λ masofadagi qatlamlardan kelib, o‘sha joydagi konsentratsiyani olib o‘tadi. Hisob diffuziya koeffitsiyenti o‘rtacha tezlik bilan erkin yugurish yo‘li ko‘paytmasining uchdan biriga teng ekanini beradi.",
       "Molecules arrive at a plane from layers about λ away and carry the concentration of those layers. The calculation gives the diffusion coefficient as one third of the mean speed times the mean free path.",
       "Молекулы приходят к плоскости из слоёв на расстоянии около λ и переносят концентрацию этих слоёв. Расчёт даёт коэффициент диффузии, равный трети произведения средней скорости на длину свободного пробега."], "D=\\tfrac13\\langle v\\rangle\\lambda"),
    s(["Nostatsionar diffuziya", "Non-stationary diffusion", "Нестационарная диффузия"],
      [["Fikning ikkinchi qonuni: ∂n/∂t = D·∂²n/∂x²", "Diffuziya fronti: x ~ √(Dt)", "Havoda 1 m ga yetish uchun soatlar, suyuqlikda yillar"],
       ["Fick's second law: ∂n/∂t = D·∂²n/∂x²", "The diffusion front: x ~ √(Dt)", "Reaching 1 m takes hours in air and years in a liquid"],
       ["Второй закон Фика: ∂n/∂t = D·∂²n/∂x²", "Фронт диффузии: x ~ √(Dt)", "Чтобы пройти 1 м, в воздухе нужны часы, в жидкости — годы"]],
      ["Agar konsentratsiya vaqt bo‘yicha o‘zgarsa, diffuziya tenglamasi hosil bo‘ladi. Undan diffuziya yo‘li vaqtning kvadrat ildiziga proporsional ekani chiqadi: masofa ikki marta ortsa, vaqt to‘rt marta ortadi.",
       "If concentration changes with time we get the diffusion equation. It shows that the diffusion distance grows as the square root of time: doubling the distance takes four times as long.",
       "Если концентрация меняется во времени, получаем уравнение диффузии. Из него следует, что путь диффузии растёт как корень из времени: чтобы пройти вдвое большее расстояние, нужно вчетверо больше времени."], "\\dfrac{\\partial n}{\\partial t}=D\\,\\dfrac{\\partial^{2}n}{\\partial x^{2}},\\qquad x\\sim\\sqrt{Dt}"),
    s(["Diffuziyaning qo‘llanilishi", "Applications of diffusion", "Применения диффузии"],
      [["Izotoplarni ajratish (²³⁵U): D ∝ 1/√M", "Hujayra membranalari orqali modda almashinuvi, o‘pkada gaz almashinuvi", "Yarimo‘tkazgichlarni legirlash, metallarni sementatsiya"],
       ["Isotope separation (²³⁵U): D ∝ 1/√M", "Exchange across cell membranes, gas exchange in the lungs", "Doping semiconductors, case-hardening metals"],
       ["Разделение изотопов (²³⁵U): D ∝ 1/√M", "Обмен веществ через клеточные мембраны, газообмен в лёгких", "Легирование полупроводников, цементация металлов"]],
      ["Diffuziya texnika va tirik tabiatda keng uchraydi. Uran izotoplari diffuziya tezligidagi juda kichik farq hisobiga ajratiladi, o‘pkada esa kislorod alveola devori orqali diffuziya bilan qonga o‘tadi.",
       "Diffusion is common in technology and living nature. Uranium isotopes are separated thanks to a tiny difference in diffusion rates, and in the lungs oxygen passes into the blood by diffusion through the alveolar wall.",
       "Диффузия широко встречается в технике и живой природе. Изотопы урана разделяют благодаря крошечной разнице скоростей диффузии, а в лёгких кислород переходит в кровь диффузией через стенку альвеол."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["j = −D·dn/dx", "D = ⅓⟨v⟩λ ∝ T^(3/2)/p", "x ~ √(Dt)"],
       ["j = −D·dn/dx", "D = ⅓⟨v⟩λ ∝ T^(3/2)/p", "x ~ √(Dt)"],
       ["j = −D·dn/dx", "D = ⅓⟨v⟩λ ∝ T^(3/2)/p", "x ~ √(Dt)"]],
      ["Diffuziya massa ko‘chishi bo‘lib, Fik qonuni bilan tavsiflanadi. Keyingi ma’ruzada energiya va impuls ko‘chishini — issiqlik o‘tkazuvchanlik va qovushqoqlikni ko‘ramiz.",
       "Diffusion is the transport of mass, described by Fick's law. Next we look at the transport of energy and momentum: thermal conduction and viscosity.",
       "Диффузия — перенос массы, описываемый законом Фика. Далее рассмотрим перенос энергии и импульса — теплопроводность и вязкость."]),
  ]);

  M.lec("L16", ["Issiqlik o‘tkazuvchanlik va qovushqoqlik", "Thermal conduction and viscosity", "Теплопроводность и вязкость"], [
    s(["Furye qonuni", "Fourier's law", "Закон Фурье"],
      [["q = −κ·dT/dx — issiqlik oqimi zichligi, W/m²", "κ — issiqlik o‘tkazuvchanlik koeffitsiyenti, W/(m·K)", "Havo 0,026; suv 0,6; mis 400 W/(m·K)"],
       ["q = −κ·dT/dx, the heat flux density, W/m²", "κ is the thermal conductivity, W/(m·K)", "Air 0.026; water 0.6; copper 400 W/(m·K)"],
       ["q = −κ·dT/dx — плотность теплового потока, Вт/м²", "κ — коэффициент теплопроводности, Вт/(м·К)", "Воздух 0,026; вода 0,6; медь 400 Вт/(м·К)"]],
      ["Harorat gradiyenti bo‘lsa, issiqlik issiq joydan sovuq joyga oqadi va oqim zichligi gradiyentga proporsional. Gazlarning issiqlik o‘tkazuvchanligi juda kichik, shuning uchun havo qatlamlari — qo‘sh oyna, mo‘yna — yaxshi issiqlik izolyatori.",
       "When there is a temperature gradient, heat flows from hot to cold with a flux proportional to the gradient. Gases conduct heat very poorly, which is why layers of air, such as double glazing or fur, are good insulators.",
       "При наличии градиента температуры теплота течёт от горячего к холодному, и плотность потока пропорциональна градиенту. Теплопроводность газов очень мала, поэтому слои воздуха — двойные рамы, мех — хорошие теплоизоляторы."], "q=-\\kappa\\,\\dfrac{dT}{dx}", "mol_transport"),
    s(["Gazning issiqlik o‘tkazuvchanligi", "Thermal conductivity of a gas", "Теплопроводность газа"],
      [["κ = ⅓ρ⟨v⟩λc_V", "ρλ bosimga bog‘liq emas ⇒ κ bosimga bog‘liq emas", "κ ∝ √T; yengil gazlar (H₂, He) yaxshiroq o‘tkazadi"],
       ["κ = ⅓ρ⟨v⟩λc_V", "ρλ does not depend on pressure ⇒ neither does κ", "κ ∝ √T; light gases (H₂, He) conduct better"],
       ["κ = ⅓ρ⟨v⟩λc_V", "ρλ не зависит от давления ⇒ κ не зависит от давления", "κ ∝ √T; лёгкие газы (H₂, He) проводят лучше"]],
      ["Molekulalar issiqroq qatlamdan kelib, ko‘proq energiya olib o‘tadi. Kinetik nazariya issiqlik o‘tkazuvchanlik koeffitsiyentini beradi va kutilmagan natija: u bosimga bog‘liq emas, chunki bosim kamaysa molekulalar soni kamayadi, ammo erkin yugurish yo‘li xuddi shuncha ortadi.",
       "Molecules coming from a hotter layer carry more energy. Kinetic theory gives the thermal conductivity, with a surprising result: it does not depend on pressure, because when pressure falls there are fewer molecules but the free path grows by exactly as much.",
       "Молекулы, приходящие из более нагретого слоя, переносят больше энергии. Кинетическая теория даёт коэффициент теплопроводности с неожиданным результатом: он не зависит от давления, так как при его понижении молекул становится меньше, но длина пробега растёт ровно во столько же раз."], "\\kappa=\\tfrac13\\rho\\langle v\\rangle\\lambda\\,c_V"),
    s(["Nyutonning ichki ishqalanish qonuni", "Newton's law of internal friction", "Закон Ньютона для внутреннего трения"],
      [["F = −η·(du/dz)·S", "η — dinamik qovushqoqlik, Pa·s", "Impulsning tez qatlamdan sekin qatlamga ko‘chishi"],
       ["F = −η·(du/dz)·S", "η is the dynamic viscosity, Pa·s", "Momentum moves from the fast layer to the slow one"],
       ["F = −η·(du/dz)·S", "η — динамическая вязкость, Па·с", "Перенос импульса из быстрого слоя в медленный"]],
      ["Gaz oqimida qatlamlar turli tezlikda harakatlansa, molekulalar qatlamlar orasida o‘tib, tartibli harakat impulsini ko‘chiradi. Natijada tez qatlam sekinlashadi, sekini tezlashadi; bu ichki ishqalanish yoki qovushqoqlikdir.",
       "When layers of a gas flow at different speeds, molecules crossing between layers carry the momentum of ordered motion. The fast layer slows down and the slow one speeds up: this is internal friction, or viscosity.",
       "Если слои газа текут с разными скоростями, молекулы, переходя между слоями, переносят импульс упорядоченного движения. В результате быстрый слой тормозится, а медленный ускоряется — это внутреннее трение, или вязкость."], "F=-\\eta\\,\\dfrac{du}{dz}\\,S"),
    s(["Gaz qovushqoqligi", "Viscosity of a gas", "Вязкость газа"],
      [["η = ⅓ρ⟨v⟩λ", "Bosimga bog‘liq emas (Maksvell, tajribada tasdiqlangan)", "Gazda T ortsa η ortadi; suyuqlikda esa kamayadi"],
       ["η = ⅓ρ⟨v⟩λ", "Independent of pressure (Maxwell, confirmed by experiment)", "In a gas η grows with T; in a liquid it falls"],
       ["η = ⅓ρ⟨v⟩λ", "Не зависит от давления (Максвелл, подтверждено опытом)", "В газе η растёт с T, в жидкости — уменьшается"]],
      ["Maksvell gaz qovushqoqligi bosimga bog‘liq emasligini nazariy bashorat qildi va o‘zi tajribada tasdiqladi; bu kinetik nazariyaning katta g‘alabasi edi. Gazlarda qovushqoqlik harorat bilan ortadi, suyuqliklarda esa aksincha kamayadi, chunki mexanizm boshqacha.",
       "Maxwell predicted that the viscosity of a gas does not depend on pressure and confirmed it himself by experiment, a great triumph of kinetic theory. In gases viscosity grows with temperature, whereas in liquids it falls, because the mechanism is different.",
       "Максвелл предсказал, что вязкость газа не зависит от давления, и сам подтвердил это опытом — большой триумф кинетической теории. В газах вязкость растёт с температурой, а в жидкостях, наоборот, падает, так как механизм иной."], "\\eta=\\tfrac13\\rho\\langle v\\rangle\\lambda"),
    s(["Ko‘chish koeffitsiyentlari orasidagi bog‘lanish", "Relations between transport coefficients", "Связь коэффициентов переноса"],
      [["η = ρD, κ = ηc_V", "Bitta o‘lchashdan qolganlarini topish mumkin", "Laboratoriya ishi: havo qovushqoqligidan λ va d ni aniqlash"],
       ["η = ρD, κ = ηc_V", "One measurement gives the others", "Lab exercise: finding λ and d from the viscosity of air"],
       ["η = ρD, κ = ηc_V", "Из одного измерения можно найти остальные", "Лабораторная работа: определение λ и d по вязкости воздуха"]],
      ["Uchala koeffitsiyent bir xil o‘rtacha tezlik va erkin yugurish yo‘li orqali ifodalanadi, shuning uchun ular oddiy munosabatlar bilan bog‘langan. Laboratoriya ishida havo qovushqoqligini o‘lchab, molekulalarning erkin yugurish yo‘li va effektiv diametrini topamiz.",
       "All three coefficients are expressed through the same mean speed and free path, so they are linked by simple relations. In the lab we measure the viscosity of air and from it find the mean free path and effective diameter of the molecules.",
       "Все три коэффициента выражаются через одну и ту же среднюю скорость и длину свободного пробега, поэтому связаны простыми соотношениями. В лабораторной работе, измерив вязкость воздуха, мы найдём длину свободного пробега и эффективный диаметр молекул."], "\\eta=\\rho D,\\qquad \\kappa=\\eta\\,c_V,\\qquad \\lambda=\\dfrac{3\\eta}{\\rho\\langle v\\rangle}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["q = −κ·dT/dx, κ = ⅓ρ⟨v⟩λc_V", "F = −η·(du/dz)·S, η = ⅓ρ⟨v⟩λ", "κ va η bosimga bog‘liq emas (λ ≪ idish o‘lchami bo‘lganda)"],
       ["q = −κ·dT/dx, κ = ⅓ρ⟨v⟩λc_V", "F = −η·(du/dz)·S, η = ⅓ρ⟨v⟩λ", "κ and η do not depend on pressure (while λ ≪ vessel size)"],
       ["q = −κ·dT/dx, κ = ⅓ρ⟨v⟩λc_V", "F = −η·(du/dz)·S, η = ⅓ρ⟨v⟩λ", "κ и η не зависят от давления (пока λ ≪ размеров сосуда)"]],
      ["Issiqlik o‘tkazuvchanlik va qovushqoqlik diffuziya bilan bir mexanizmga ega. Ammo erkin yugurish yo‘li idish o‘lchamiga yetganda bu qonunlar o‘zgaradi; keyingi ma’ruzada juda siyrak gazlarni ko‘rib chiqamiz.",
       "Thermal conduction and viscosity share the mechanism of diffusion. But when the free path becomes comparable to the vessel size these laws change; next we consider very rarefied gases.",
       "Теплопроводность и вязкость имеют тот же механизм, что и диффузия. Но когда длина пробега сравнивается с размерами сосуда, законы меняются; далее рассмотрим сильно разреженные газы."]),
  ]);

  M.lec("L17", ["Siyraklashgan gazlar. Vakuum", "Rarefied gases. Vacuum", "Разреженные газы. Вакуум"], [
    s(["Vakuum darajalari", "Degrees of vacuum", "Степени вакуума"],
      [["Knudsen soni Kn = λ/L", "Past vakuum: λ ≪ L; o‘rta: λ ~ L; yuqori: λ ≫ L", "1 Pa da havo uchun λ ≈ 7 mm"],
       ["Knudsen number Kn = λ/L", "Low vacuum: λ ≪ L; medium: λ ~ L; high: λ ≫ L", "For air at 1 Pa λ ≈ 7 mm"],
       ["Число Кнудсена Kn = λ/L", "Низкий вакуум: λ ≪ L; средний: λ ~ L; высокий: λ ≫ L", "Для воздуха при 1 Па λ ≈ 7 мм"]],
      ["Vakuum deganda bosimning qiymati emas, balki erkin yugurish yo‘lining idish o‘lchami bilan nisbati muhim. Bu nisbat Knudsen soni deyiladi; u birdan katta bo‘lsa, molekulalar bir-biri bilan emas, asosan devorlar bilan to‘qnashadi.",
       "What defines a vacuum is not the pressure itself but the ratio of the mean free path to the size of the vessel. This ratio is the Knudsen number; when it exceeds one, molecules collide mainly with the walls rather than with each other.",
       "Для вакуума важна не сама величина давления, а отношение длины свободного пробега к размеру сосуда. Это отношение называется числом Кнудсена; если оно больше единицы, молекулы сталкиваются в основном со стенками, а не друг с другом."], "Kn=\\dfrac{\\lambda}{L}"),
    s(["Yuqori vakuumda issiqlik o‘tkazuvchanlik", "Heat conduction in high vacuum", "Теплопроводность в высоком вакууме"],
      [["λ ≫ L: molekulalar devordan devorga to‘g‘ri uchadi", "Issiqlik oqimi bosimga proporsional: q ∝ p", "Dyuar idishi (termos): devorlar orasida yuqori vakuum"],
       ["λ ≫ L: molecules fly straight from wall to wall", "The heat flux is proportional to pressure: q ∝ p", "The Dewar flask (thermos): high vacuum between the walls"],
       ["λ ≫ L: молекулы летят прямо от стенки к стенке", "Тепловой поток пропорционален давлению: q ∝ p", "Сосуд Дьюара (термос): высокий вакуум между стенками"]],
      ["Yuqori vakuumda har bir molekula energiyani bir devordan ikkinchisiga to‘g‘ridan-to‘g‘ri tashiydi, shuning uchun issiqlik oqimi molekulalar soniga, ya’ni bosimga proporsional bo‘lib qoladi. Termos devorlari orasidagi havoni so‘rib olish aynan shu sababli issiqlikni yaxshi saqlaydi.",
       "In high vacuum each molecule carries energy straight from one wall to the other, so the heat flux becomes proportional to the number of molecules, that is, to the pressure. That is why pumping the air out between the walls of a thermos keeps heat in so well.",
       "В высоком вакууме каждая молекула переносит энергию прямо от одной стенки к другой, поэтому тепловой поток становится пропорционален числу молекул, то есть давлению. Именно поэтому откачка воздуха между стенками термоса так хорошо сохраняет тепло."]),
    s(["Effuziya va Knudsen effekti", "Effusion and the Knudsen effect", "Эффузия и эффект Кнудсена"],
      [["Kichik teshikdan oqib chiqish: Φ = ¼n⟨v⟩S", "Turli haroratdagi idishlar: p₁/p₂ = √(T₁/T₂) (issiqlik effuziyasi)", "Grem qonuni: tezlik ∝ 1/√M"],
       ["Outflow through a small hole: Φ = ¼n⟨v⟩S", "Vessels at different temperatures: p₁/p₂ = √(T₁/T₂) (thermal effusion)", "Graham's law: rate ∝ 1/√M"],
       ["Истечение через малое отверстие: Φ = ¼n⟨v⟩S", "Сосуды при разных температурах: p₁/p₂ = √(T₁/T₂) (тепловая эффузия)", "Закон Грэма: скорость ∝ 1/√M"]],
      ["Yuqori vakuumda gaz kichik teshikdan molekulama-molekula oqib chiqadi va oqim o‘rtacha tezlikka proporsional. Shu sababli turli haroratdagi ikki idishni bog‘lasak, muvozanatda bosimlar emas, bosimning harorat ildiziga nisbati tenglashadi.",
       "In high vacuum gas leaks through a small hole molecule by molecule, with a flow proportional to the mean speed. So if two vessels at different temperatures are connected, at equilibrium it is not the pressures that equalise but the pressure divided by the square root of temperature.",
       "В высоком вакууме газ вытекает через малое отверстие молекула за молекулой, и поток пропорционален средней скорости. Поэтому, если соединить два сосуда при разных температурах, в равновесии выравниваются не давления, а отношения давления к корню из температуры."], "\\Phi=\\tfrac14\\,n\\langle v\\rangle S,\\qquad \\dfrac{p_1}{p_2}=\\sqrt{\\dfrac{T_1}{T_2}}"),
    s(["Vakuum olish va o‘lchash", "Producing and measuring vacuum", "Получение и измерение вакуума"],
      [["Nasoslar: rotatsion (~1 Pa), turbomolekulyar, diffuzion (10⁻⁶ Pa gacha)", "Manometrlar: issiqlik (Pirani), ionizatsion", "Qo‘llanilishi: elektron mikroskop, kineskop, yarimo‘tkazgich texnologiyasi, liofilizatsiya"],
       ["Pumps: rotary (~1 Pa), turbomolecular, diffusion (down to 10⁻⁶ Pa)", "Gauges: thermal (Pirani), ionisation", "Uses: electron microscopes, vacuum tubes, semiconductor technology, freeze-drying"],
       ["Насосы: ротационные (~1 Па), турбомолекулярные, диффузионные (до 10⁻⁶ Па)", "Манометры: тепловые (Пирани), ионизационные", "Применение: электронный микроскоп, кинескоп, полупроводниковая технология, лиофилизация"]],
      ["Vakuum bir necha bosqichda olinadi: dastlab mexanik nasos, so‘ng turbomolekulyar yoki diffuzion nasos ishlatiladi. Past bosimni o‘lchash uchun gazning issiqlik o‘tkazuvchanligi yoki ionlanishiga asoslangan manometrlar qo‘llaniladi.",
       "Vacuum is produced in stages: first a mechanical pump, then a turbomolecular or diffusion pump. Low pressures are measured with gauges based on the gas's thermal conductivity or ionisation.",
       "Вакуум получают в несколько ступеней: сначала механическим насосом, затем турбомолекулярным или диффузионным. Низкие давления измеряют манометрами, основанными на теплопроводности или ионизации газа."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["Kn = λ/L — vakuum mezoni", "Yuqori vakuumda q ∝ p, effuziya Φ = ¼n⟨v⟩S", "Vakuum texnikasi — zamonaviy texnologiya asosi"],
       ["Kn = λ/L is the criterion of vacuum", "In high vacuum q ∝ p; effusion Φ = ¼n⟨v⟩S", "Vacuum technology underlies modern technology"],
       ["Kn = λ/L — критерий вакуума", "В высоком вакууме q ∝ p, эффузия Φ = ¼n⟨v⟩S", "Вакуумная техника — основа современных технологий"]],
      ["Ko‘chish hodisalari moduli yakunlandi. Keyingi modulda termodinamikaning ikkinchi qonuni: qaytar va qaytmas jarayonlar, Karno sikli va entropiyani o‘rganamiz.",
       "This completes the module on transport phenomena. In the next module we study the second law of thermodynamics: reversible and irreversible processes, the Carnot cycle and entropy.",
       "Модуль явлений переноса завершён. В следующем модуле изучим второе начало термодинамики: обратимые и необратимые процессы, цикл Карно и энтропию."]),
  ]);
})(window.MOL);

/* ==== L18_21.js ==== */
/* Molekulyar fizika — 18–21-ma'ruzalar: ikkinchi qonun va entropiya */
(function (M) {
  const s = M.sl;

  M.lec("L18", ["Qaytar va qaytmas jarayonlar. Issiqlik mashinalari", "Reversible and irreversible processes. Heat engines", "Обратимые и необратимые процессы. Тепловые машины"], [
    s(["Qaytar jarayon", "Reversible process", "Обратимый процесс"],
      [["Teskari yo‘nalishda o‘tib, sistema va muhitni boshlang‘ich holatga qaytarish mumkin", "Faqat kvazistatik va ishqalanishsiz jarayonlar qaytar", "Bu ideallashtirish: real jarayonlar qaytmas"],
       ["It can be run backwards, returning both system and surroundings to the initial state", "Only quasi-static, frictionless processes are reversible", "This is an idealisation: real processes are irreversible"],
       ["Его можно провести в обратном направлении, вернув систему и среду в исходное состояние", "Обратимы только квазистатические процессы без трения", "Это идеализация: реальные процессы необратимы"]],
      ["Qaytar jarayonni teskari yo‘nalishda o‘tkazib, sistemani ham, atrofdagi jismlarni ham avvalgi holatiga qaytarish mumkin. Ishqalanish, chekli harorat farqida issiqlik uzatish, diffuziya kabi jarayonlar esa qaytmas.",
       "A reversible process can be run backwards, returning both the system and its surroundings to their earlier state. Friction, heat transfer across a finite temperature difference and diffusion are irreversible.",
       "Обратимый процесс можно провести в обратном направлении, вернув в прежнее состояние и систему, и окружающие тела. Трение, теплопередача при конечной разности температур, диффузия — процессы необратимые."]),
    s(["Qaytmaslik misollari", "Examples of irreversibility", "Примеры необратимости"],
      [["Issiqlik o‘z-o‘zidan faqat issiqdan sovuqqa o‘tadi", "Gaz bo‘shliqqa o‘z-o‘zidan kengayadi, lekin o‘zi yig‘ilmaydi", "Mexanik energiya ishqalanishda issiqlikka aylanadi, teskarisi o‘z-o‘zidan bo‘lmaydi"],
       ["Heat flows by itself only from hot to cold", "A gas expands into a vacuum by itself but never gathers back", "Mechanical energy turns into heat by friction; the reverse never happens by itself"],
       ["Теплота сама переходит только от горячего к холодному", "Газ сам расширяется в пустоту, но сам не собирается обратно", "Механическая энергия при трении переходит в теплоту, обратное само не происходит"]],
      ["Tabiatdagi o‘z-o‘zidan sodir bo‘ladigan jarayonlar ma’lum yo‘nalishga ega. Birinchi qonun teskari jarayonlarni taqiqlamaydi, chunki ularda ham energiya saqlanadi; ularni taqiqlovchi qonun — ikkinchi qonundir.",
       "Spontaneous processes in nature have a definite direction. The first law does not forbid the reverse processes, since energy would be conserved in them too; the law that forbids them is the second law.",
       "Самопроизвольные процессы в природе имеют определённое направление. Первое начало не запрещает обратные процессы, так как в них энергия тоже сохраняется; запрещает их второе начало."], null, "mol_entropy"),
    s(["Aylanma jarayonlar", "Cyclic processes", "Круговые процессы"],
      [["Sikl: sistema boshlang‘ich holatga qaytadi, ΔU = 0", "Ish = sikl yuzasi; soat strelkasi bo‘yicha — A > 0", "Q₁ — isitgichdan olingan, Q₂ — sovitgichga berilgan issiqlik"],
       ["A cycle returns the system to its initial state, ΔU = 0", "Work = area of the cycle; clockwise gives A > 0", "Q₁ is heat taken from the heater, Q₂ heat given to the cooler"],
       ["Цикл: система возвращается в исходное состояние, ΔU = 0", "Работа = площадь цикла; по часовой стрелке A > 0", "Q₁ — теплота от нагревателя, Q₂ — теплота, отданная холодильнику"]],
      ["Issiqlik mashinasi uzluksiz ishlashi uchun ishchi jism takrorlanuvchi sikl bajaradi. Sikl davomida bajarilgan ish p–V diagrammadagi yopiq egri chiziq bilan chegaralangan yuzaga teng va olingan hamda berilgan issiqliklar farqiga teng.",
       "For a heat engine to work continuously, its working body goes through a repeating cycle. The work done per cycle equals the area enclosed on the p–V diagram and equals the difference between heat taken in and heat given out.",
       "Чтобы тепловая машина работала непрерывно, рабочее тело совершает повторяющийся цикл. Работа за цикл равна площади, ограниченной замкнутой кривой на p–V-диаграмме, и разности полученной и отданной теплоты."], "A=Q_1-Q_2"),
    s(["Issiqlik dvigateli va FIK", "Heat engine and efficiency", "Тепловой двигатель и КПД"],
      [["Isitgich → ishchi jism → sovitgich", "η = A/Q₁ = 1 − Q₂/Q₁ < 1", "Benzin dvigateli ≈ 25–30 %, dizel ≈ 40 %, IES ≈ 40–60 %"],
       ["Heater → working body → cooler", "η = A/Q₁ = 1 − Q₂/Q₁ < 1", "Petrol engine ≈ 25–30 %, diesel ≈ 40 %, power plant ≈ 40–60 %"],
       ["Нагреватель → рабочее тело → холодильник", "η = A/Q₁ = 1 − Q₂/Q₁ < 1", "Бензиновый двигатель ≈ 25–30 %, дизель ≈ 40 %, ТЭС ≈ 40–60 %"]],
      ["Har qanday issiqlik dvigateli isitgichdan issiqlik oladi, uning bir qismini ishga aylantiradi va qolganini sovitgichga beradi. Foydali ish koeffitsiyenti doim birdan kichik: sovitgichsiz ishlaydigan dvigatel bo‘lmaydi.",
       "Every heat engine takes heat from a heater, turns part of it into work and passes the rest to a cooler. Its efficiency is always less than one: there is no engine without a cooler.",
       "Любой тепловой двигатель получает теплоту от нагревателя, часть её превращает в работу, а остальное отдаёт холодильнику. КПД всегда меньше единицы: двигателя без холодильника не бывает."], "\\eta=\\dfrac{A}{Q_1}=1-\\dfrac{Q_2}{Q_1}"),
    s(["Sovitgich mashina va issiqlik nasosi", "Refrigerator and heat pump", "Холодильная машина и тепловой насос"],
      [["Teskari sikl: tashqi ish hisobiga issiqlik sovuqdan issiqqa uzatiladi", "Sovitish koeffitsiyenti ε = Q₂/A", "Issiqlik nasosi: φ = Q₁/A > 1 — isitishning tejamkor usuli"],
       ["Reverse cycle: work moves heat from cold to hot", "Coefficient of performance ε = Q₂/A", "Heat pump: φ = Q₁/A > 1, an efficient way to heat"],
       ["Обратный цикл: за счёт внешней работы теплота переносится от холодного к горячему", "Холодильный коэффициент ε = Q₂/A", "Тепловой насос: φ = Q₁/A > 1 — экономичный способ отопления"]],
      ["Siklni teskari yo‘nalishda o‘tkazsak, tashqi ish sarflab issiqlikni sovuq jismdan issiq jismga o‘tkazish mumkin; muzlatgich shunday ishlaydi. Issiqlik nasosi esa sarflangan elektr energiyasidan bir necha barobar ko‘p issiqlikni uyga beradi.",
       "Running the cycle backwards, external work can move heat from a cold body to a hot one; a refrigerator works this way. A heat pump delivers several times more heat to a house than the electrical energy it uses.",
       "Проведя цикл в обратном направлении, можно за счёт внешней работы переносить теплоту от холодного тела к горячему; так работает холодильник. Тепловой насос отдаёт в дом в несколько раз больше теплоты, чем потребляет электроэнергии."], "\\varepsilon=\\dfrac{Q_2}{A},\\qquad \\varphi=\\dfrac{Q_1}{A}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Real jarayonlar qaytmas", "A = Q₁ − Q₂, η = 1 − Q₂/Q₁", "Teskari sikl — sovitgich va issiqlik nasosi"],
       ["Real processes are irreversible", "A = Q₁ − Q₂, η = 1 − Q₂/Q₁", "The reverse cycle gives refrigerators and heat pumps"],
       ["Реальные процессы необратимы", "A = Q₁ − Q₂, η = 1 − Q₂/Q₁", "Обратный цикл — холодильник и тепловой насос"]],
      ["Issiqlik mashinalari foydali ish koeffitsiyentining chegarasi bormi? Bu savolga Karno javob berdi; keyingi ma’ruzada Karno sikli va ikkinchi qonunni ko‘rib chiqamiz.",
       "Is there a limit to the efficiency of heat engines? Carnot answered this; next we look at the Carnot cycle and the second law.",
       "Есть ли предел КПД тепловых машин? На этот вопрос ответил Карно; далее рассмотрим цикл Карно и второе начало."]),
  ]);

  M.lec("L19", ["Karno sikli. Termodinamikaning ikkinchi qonuni", "The Carnot cycle. The second law of thermodynamics", "Цикл Карно. Второе начало термодинамики"], [
    s(["Karno sikli", "The Carnot cycle", "Цикл Карно"],
      [["1→2 izotermik kengayish (T₁), 2→3 adiabatik kengayish", "3→4 izotermik siqilish (T₂), 4→1 adiabatik siqilish", "Ishchi jism — ideal gaz, jarayonlar qaytar"],
       ["1→2 isothermal expansion (T₁), 2→3 adiabatic expansion", "3→4 isothermal compression (T₂), 4→1 adiabatic compression", "The working body is an ideal gas; the processes are reversible"],
       ["1→2 изотермическое расширение (T₁), 2→3 адиабатное расширение", "3→4 изотермическое сжатие (T₂), 4→1 адиабатное сжатие", "Рабочее тело — идеальный газ, процессы обратимы"]],
      ["Karno ikkita izoterma va ikkita adiabatadan iborat ideal siklni ko‘rib chiqdi. Issiqlik faqat isitgich va sovitgich haroratlarida almashinadi, shuning uchun chekli harorat farqida qaytmas issiqlik uzatish yo‘q.",
       "Carnot considered an ideal cycle of two isotherms and two adiabats. Heat is exchanged only at the temperatures of the heater and cooler, so there is no irreversible heat transfer across a finite temperature difference.",
       "Карно рассмотрел идеальный цикл из двух изотерм и двух адиабат. Теплообмен происходит только при температурах нагревателя и холодильника, поэтому нет необратимой теплопередачи при конечной разности температур."], null, "mol_carnot"),
    s(["Karno sikli FIK", "Efficiency of the Carnot cycle", "КПД цикла Карно"],
      [["Q₁ = νRT₁ ln(V₂/V₁), Q₂ = νRT₂ ln(V₃/V₄)", "Adiabatalar: V₂/V₁ = V₃/V₄", "η = 1 − T₂/T₁"],
       ["Q₁ = νRT₁ ln(V₂/V₁), Q₂ = νRT₂ ln(V₃/V₄)", "Adiabats give V₂/V₁ = V₃/V₄", "η = 1 − T₂/T₁"],
       ["Q₁ = νRT₁ ln(V₂/V₁), Q₂ = νRT₂ ln(V₃/V₄)", "Из адиабат: V₂/V₁ = V₃/V₄", "η = 1 − T₂/T₁"]],
      ["Izotermalardagi issiqliklarni hisoblab va adiabatalar tenglamasidan hajmlar nisbatlari tengligini topib, Karno sikli FIK faqat isitgich va sovitgich haroratlariga bog‘liq ekanini olamiz. Masalan, olti yuz va uch yuz kelvin orasida u ellik foizga teng.",
       "Computing the heat on the isotherms and using the adiabat equations to show the volume ratios are equal, we find that the Carnot efficiency depends only on the temperatures of heater and cooler. Between six hundred and three hundred kelvin, for example, it is fifty per cent.",
       "Вычислив теплоты на изотермах и из уравнений адиабат получив равенство отношений объёмов, находим, что КПД цикла Карно зависит только от температур нагревателя и холодильника. Например, между шестьюстами и тремястами кельвинами он равен пятидесяти процентам."], "\\eta_K=\\dfrac{T_1-T_2}{T_1}=1-\\dfrac{T_2}{T_1}", "mol_carnot"),
    s(["Karno teoremalari", "Carnot's theorems", "Теоремы Карно"],
      [["Qaytar mashinalar FIK ishchi jismga bog‘liq emas", "Hech bir mashina FIK Karno FIK dan oshmaydi: η ≤ 1 − T₂/T₁", "FIK ni oshirish: T₁ ni ko‘tarish, T₂ ni pasaytirish"],
       ["The efficiency of reversible engines does not depend on the working body", "No engine beats the Carnot efficiency: η ≤ 1 − T₂/T₁", "To raise efficiency: increase T₁, lower T₂"],
       ["КПД обратимых машин не зависит от рабочего тела", "КПД любой машины не превышает КПД Карно: η ≤ 1 − T₂/T₁", "Повышение КПД: увеличить T₁, понизить T₂"]],
      ["Karno teoremalari barcha issiqlik dvigatellari uchun yuqori chegara qo‘yadi: ularning FIK berilgan haroratlar orasidagi Karno FIK idan oshmaydi. Shuning uchun zamonaviy elektr stansiyalarida bug‘ harorati iloji boricha yuqori qilinadi.",
       "Carnot's theorems set an upper limit for all heat engines: their efficiency cannot exceed the Carnot efficiency between the given temperatures. That is why modern power stations run their steam as hot as possible.",
       "Теоремы Карно устанавливают верхний предел для всех тепловых двигателей: их КПД не превышает КПД Карно между данными температурами. Поэтому на современных электростанциях температуру пара делают как можно выше."], "\\eta\\le 1-\\dfrac{T_2}{T_1}"),
    s(["Ikkinchi qonun ta’riflari", "Statements of the second law", "Формулировки второго начала"],
      [["Klauzius: issiqlik o‘z-o‘zidan sovuq jismdan issiqqa o‘tmaydi", "Kelvin–Plank: yagona natijasi issiqlikni to‘liq ishga aylantirish bo‘lgan jarayon mumkin emas", "Ikkinchi tur abadiy dvigatel mumkin emas"],
       ["Clausius: heat cannot pass by itself from a colder body to a hotter one", "Kelvin–Planck: no process can have as its sole result the full conversion of heat into work", "A perpetual motion machine of the second kind is impossible"],
       ["Клаузиус: теплота не может сама переходить от холодного тела к горячему", "Кельвин–Планк: невозможен процесс, единственный результат которого — полное превращение теплоты в работу", "Вечный двигатель второго рода невозможен"]],
      ["Ikkinchi qonunning bir necha teng kuchli ta’rifi bor. Agar issiqlikni bitta manbadan olib to‘liq ishga aylantiradigan mashina bo‘lganida, okean suvini sovitib cheksiz energiya olish mumkin bo‘lar edi; ikkinchi qonun buni taqiqlaydi.",
       "The second law has several equivalent statements. If a machine could take heat from a single source and turn it fully into work, we could get endless energy by cooling the ocean; the second law forbids this.",
       "Второе начало имеет несколько равносильных формулировок. Если бы существовала машина, берущая теплоту от одного источника и полностью превращающая её в работу, можно было бы получать бесконечную энергию, охлаждая океан; второе начало это запрещает."]),
    s(["Termodinamik harorat shkalasi", "The thermodynamic temperature scale", "Термодинамическая шкала температур"],
      [["Qaytar sikl uchun Q₂/Q₁ = T₂/T₁ — moddaga bog‘liq emas", "Kelvin shkalasi shu nisbat orqali aniqlanadi", "Ideal gaz shkalasi bilan bir xil"],
       ["For a reversible cycle Q₂/Q₁ = T₂/T₁, independent of the substance", "The Kelvin scale is defined by this ratio", "It coincides with the ideal-gas scale"],
       ["Для обратимого цикла Q₂/Q₁ = T₂/T₁ — не зависит от вещества", "Шкала Кельвина определяется через это отношение", "Совпадает со шкалой идеального газа"]],
      ["Karno teoremasidan qaytar siklda issiqliklar nisbati faqat haroratlarga bog‘liq ekani kelib chiqadi. Kelvin shu nisbatdan foydalanib hech qanday moddaga bog‘liq bo‘lmagan absolyut harorat shkalasini taklif qildi.",
       "Carnot's theorem implies that in a reversible cycle the ratio of heats depends only on temperatures. Kelvin used this ratio to propose an absolute temperature scale independent of any substance.",
       "Из теоремы Карно следует, что в обратимом цикле отношение теплот зависит только от температур. Кельвин использовал это отношение, чтобы предложить абсолютную шкалу температур, не зависящую ни от какого вещества."], "\\dfrac{Q_2}{Q_1}=\\dfrac{T_2}{T_1}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Karno sikli: 2 izoterma + 2 adiabata", "η ≤ 1 − T₂/T₁", "Ikkinchi qonun: Klauzius va Kelvin–Plank ta’riflari"],
       ["Carnot cycle: 2 isotherms + 2 adiabats", "η ≤ 1 − T₂/T₁", "Second law: the Clausius and Kelvin–Planck statements"],
       ["Цикл Карно: 2 изотермы + 2 адиабаты", "η ≤ 1 − T₂/T₁", "Второе начало: формулировки Клаузиуса и Кельвина–Планка"]],
      ["Karno sikli issiqlik dvigatellarining eng yuqori FIK ini beradi va ikkinchi qonunga miqdoriy shakl beradi. Keyingi ma’ruzada ikkinchi qonunning eng umumiy ifodasi — entropiyani kiritamiz.",
       "The Carnot cycle gives the highest efficiency of heat engines and puts the second law into quantitative form. Next we introduce its most general expression: entropy.",
       "Цикл Карно даёт наибольший КПД тепловых двигателей и придаёт второму началу количественную форму. Далее введём его наиболее общее выражение — энтропию."]),
  ]);

  M.lec("L20", ["Entropiya. Klauzius tengsizligi", "Entropy. The Clausius inequality", "Энтропия. Неравенство Клаузиуса"], [
    s(["Keltirilgan issiqlik", "Reduced heat", "Приведённая теплота"],
      [["Karno sikli uchun Q₁/T₁ − Q₂/T₂ = 0", "Istalgan qaytar sikl: ∮δQ/T = 0", "δQ/T — biror holat funksiyasining differensiali"],
       ["For the Carnot cycle Q₁/T₁ − Q₂/T₂ = 0", "For any reversible cycle: ∮δQ/T = 0", "δQ/T is the differential of some state function"],
       ["Для цикла Карно Q₁/T₁ − Q₂/T₂ = 0", "Для любого обратимого цикла: ∮δQ/T = 0", "δQ/T — дифференциал некоторой функции состояния"]],
      ["Karno siklida keltirilgan issiqliklar yig‘indisi nolga teng. Istalgan qaytar siklni ko‘plab kichik Karno sikllariga bo‘lish mumkin, shuning uchun issiqlikning haroratga nisbatidan olingan yopiq integral har doim nol bo‘ladi.",
       "In the Carnot cycle the sum of reduced heats is zero. Any reversible cycle can be split into many small Carnot cycles, so the closed integral of heat divided by temperature is always zero.",
       "В цикле Карно сумма приведённых теплот равна нулю. Любой обратимый цикл можно разбить на множество малых циклов Карно, поэтому замкнутый интеграл от теплоты, делённой на температуру, всегда равен нулю."], "\\oint\\dfrac{\\delta Q_{rev}}{T}=0"),
    s(["Entropiya ta’rifi", "Definition of entropy", "Определение энтропии"],
      [["dS = δQ_qayt/T", "S₂ − S₁ = ∫₁² δQ/T (qaytar yo‘l bo‘yicha)", "Birligi J/K; S — holat funksiyasi"],
       ["dS = δQ_rev/T", "S₂ − S₁ = ∫₁² δQ/T (along a reversible path)", "Unit J/K; S is a state function"],
       ["dS = δQ_обр/T", "S₂ − S₁ = ∫₁² δQ/T (по обратимому пути)", "Единица Дж/К; S — функция состояния"]],
      ["Klauzius bu holat funksiyasini entropiya deb atadi. Entropiya o‘zgarishini hisoblash uchun boshlang‘ich va oxirgi holatlarni bog‘lovchi istalgan qaytar yo‘lni olish mumkin, hatto haqiqiy jarayon qaytmas bo‘lsa ham.",
       "Clausius called this state function entropy. To compute a change in entropy we may take any reversible path joining the initial and final states, even if the real process is irreversible.",
       "Клаузиус назвал эту функцию состояния энтропией. Для вычисления изменения энтропии можно взять любой обратимый путь, соединяющий начальное и конечное состояния, даже если реальный процесс необратим."], "dS=\\dfrac{\\delta Q_{rev}}{T},\\qquad \\Delta S=\\int_1^2\\dfrac{\\delta Q_{rev}}{T}"),
    s(["Ideal gaz entropiyasi", "Entropy of an ideal gas", "Энтропия идеального газа"],
      [["ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)", "Izotermik kengayish: ΔS = νR ln(V₂/V₁)", "Adiabatik qaytar jarayon — izoentropik: ΔS = 0"],
       ["ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)", "Isothermal expansion: ΔS = νR ln(V₂/V₁)", "A reversible adiabatic process is isentropic: ΔS = 0"],
       ["ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)", "Изотермическое расширение: ΔS = νR ln(V₂/V₁)", "Обратимый адиабатный процесс изоэнтропийный: ΔS = 0"]],
      ["Birinchi qonunni haroratga bo‘lib integrallasak, ideal gaz entropiyasining o‘zgarishi harorat va hajm logarifmlari orqali ifodalanadi. Qaytar adiabatik jarayonda issiqlik almashinuvi yo‘q, shuning uchun entropiya o‘zgarmaydi.",
       "Dividing the first law by temperature and integrating, the change in entropy of an ideal gas is expressed through the logarithms of temperature and volume. A reversible adiabatic process has no heat exchange, so entropy stays constant.",
       "Разделив первое начало на температуру и проинтегрировав, получаем изменение энтропии идеального газа через логарифмы температуры и объёма. В обратимом адиабатном процессе теплообмена нет, поэтому энтропия не меняется."], "\\Delta S=\\nu C_V\\ln\\dfrac{T_2}{T_1}+\\nu R\\ln\\dfrac{V_2}{V_1}"),
    s(["Klauzius tengsizligi va entropiyaning ortish qonuni", "The Clausius inequality and the law of increasing entropy", "Неравенство Клаузиуса и закон возрастания энтропии"],
      [["Qaytmas sikl: ∮δQ/T < 0", "dS ≥ δQ/T", "Izolyatsiyalangan sistemada ΔS ≥ 0 — entropiya kamaymaydi"],
       ["Irreversible cycle: ∮δQ/T < 0", "dS ≥ δQ/T", "In an isolated system ΔS ≥ 0: entropy never decreases"],
       ["Необратимый цикл: ∮δQ/T < 0", "dS ≥ δQ/T", "В изолированной системе ΔS ≥ 0 — энтропия не убывает"]],
      ["Qaytmas jarayonlar uchun Klauzius tengsizligi o‘rinli. Undan ikkinchi qonunning eng umumiy ta’rifi kelib chiqadi: izolyatsiyalangan sistemada entropiya kamaymaydi, muvozanatda esa maksimal bo‘ladi.",
       "For irreversible processes the Clausius inequality holds. It gives the most general statement of the second law: in an isolated system entropy never decreases, and at equilibrium it is at its maximum.",
       "Для необратимых процессов справедливо неравенство Клаузиуса. Из него следует наиболее общая формулировка второго начала: в изолированной системе энтропия не убывает, а в равновесии максимальна."], "\\oint\\dfrac{\\delta Q}{T}\\le 0,\\qquad \\Delta S\\ge 0"),
    s(["Misollar", "Examples", "Примеры"],
      [["Muz erishi (0 °C, 1 kg): ΔS = λm/T = 3,34·10⁵/273 ≈ 1,22 kJ/K", "Gazning bo‘shliqqa kengayishi (V → 2V, 1 mol): ΔS = R ln2 ≈ 5,76 J/K", "Issiq va sovuq suvni aralashtirish: ΔS > 0"],
       ["Melting ice (0 °C, 1 kg): ΔS = λm/T = 3.34·10⁵/273 ≈ 1.22 kJ/K", "Free expansion (V → 2V, 1 mol): ΔS = R ln2 ≈ 5.76 J/K", "Mixing hot and cold water: ΔS > 0"],
       ["Таяние льда (0 °C, 1 кг): ΔS = λm/T = 3,34·10⁵/273 ≈ 1,22 кДж/К", "Расширение газа в пустоту (V → 2V, 1 моль): ΔS = R ln2 ≈ 5,76 Дж/К", "Смешение горячей и холодной воды: ΔS > 0"]],
      ["Gazning bo‘shliqqa erkin kengayishida issiqlik ham, ish ham yo‘q, ammo entropiya ortadi; uni hisoblash uchun xuddi shu holatlarni bog‘lovchi qaytar izotermik jarayonni olamiz. Issiq va sovuq suvni aralashtirganda ham umumiy entropiya doim ortadi.",
       "In free expansion of a gas into a vacuum there is neither heat nor work, yet entropy increases; to compute it we use a reversible isothermal process joining the same states. Mixing hot and cold water also always increases total entropy.",
       "При свободном расширении газа в пустоту нет ни теплоты, ни работы, но энтропия растёт; для её вычисления берём обратимый изотермический процесс между теми же состояниями. При смешении горячей и холодной воды общая энтропия тоже всегда растёт."], null, "mol_entropy"),
    s(["Xulosa", "Summary", "Итоги"],
      [["dS = δQ_qayt/T — holat funksiyasi", "ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)", "Izolyatsiyalangan sistemada ΔS ≥ 0"],
       ["dS = δQ_rev/T is a state function", "ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)", "In an isolated system ΔS ≥ 0"],
       ["dS = δQ_обр/T — функция состояния", "ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)", "В изолированной системе ΔS ≥ 0"]],
      ["Entropiya ikkinchi qonunni miqdoriy ifodalaydi. Ammo uning molekulyar ma’nosi nima? Keyingi ma’ruzada Bolsmanning entropiya va ehtimollikni bog‘lovchi formulasini o‘rganamiz.",
       "Entropy expresses the second law quantitatively. But what does it mean at the molecular level? Next we study Boltzmann's formula linking entropy and probability.",
       "Энтропия количественно выражает второе начало. Но каков её молекулярный смысл? Далее изучим формулу Больцмана, связывающую энтропию и вероятность."]),
  ]);

  M.lec("L21", ["Entropiya va ehtimollik. Termodinamikaning uchinchi qonuni", "Entropy and probability. The third law of thermodynamics", "Энтропия и вероятность. Третье начало термодинамики"], [
    s(["Makroholat va mikroholat", "Macrostates and microstates", "Макро- и микросостояния"],
      [["Makroholat: p, V, T bilan beriladi", "Mikroholat: har bir molekulaning holati", "Termodinamik ehtimollik W — makroholatni amalga oshiruvchi mikroholatlar soni"],
       ["A macrostate is given by p, V, T", "A microstate specifies every molecule", "Thermodynamic probability W is the number of microstates realising a macrostate"],
       ["Макросостояние задаётся p, V, T", "Микросостояние — состояние каждой молекулы", "Термодинамическая вероятность W — число микросостояний, реализующих макросостояние"]],
      ["Bitta makroskopik holatga juda ko‘p mikroskopik holatlar mos keladi. Masalan, N ta molekulaning idishning ikki yarmi bo‘yicha teng taqsimlanishi eng ko‘p usulda amalga oshadi, hammasining bir yarmida to‘planishi esa faqat bitta usulda.",
       "A single macroscopic state corresponds to a huge number of microscopic states. For example, N molecules spread evenly over the two halves of a vessel can be arranged in the most ways, while all of them gathering in one half can happen in only one way.",
       "Одному макросостоянию соответствует огромное число микросостояний. Например, равномерное распределение N молекул по двум половинам сосуда осуществляется наибольшим числом способов, а сбор всех в одной половине — только одним."], "W=\\dfrac{N!}{N_1!\\,N_2!}", "mol_entropy"),
    s(["Bolsman formulasi", "Boltzmann's formula", "Формула Больцмана"],
      [["S = k·ln W", "Entropiya — tartibsizlik o‘lchovi", "Ikkinchi qonun statistik: entropiya kamayishi juda kam ehtimolli"],
       ["S = k·ln W", "Entropy measures disorder", "The second law is statistical: a decrease of entropy is extremely improbable"],
       ["S = k·ln W", "Энтропия — мера беспорядка", "Второе начало статистично: убывание энтропии крайне маловероятно"]],
      ["Bolsman entropiyani termodinamik ehtimollik logarifmi bilan bog‘ladi. Sistema o‘z-o‘zidan ehtimolligi kattaroq, ya’ni tartibsizroq holatlarga o‘tadi; teskari jarayon taqiqlanmagan, ammo makroskopik sistemada uning ehtimolligi aqlga sig‘maydigan darajada kichik.",
       "Boltzmann linked entropy to the logarithm of thermodynamic probability. A system moves by itself towards more probable, that is more disordered, states; the reverse is not forbidden, but for a macroscopic system its probability is unimaginably small.",
       "Больцман связал энтропию с логарифмом термодинамической вероятности. Система сама переходит в более вероятные, то есть более беспорядочные состояния; обратное не запрещено, но для макроскопической системы его вероятность невообразимо мала."], "S=k\\ln W"),
    s(["Misol: gazning bo‘shliqqa kengayishi", "Example: free expansion", "Пример: расширение в пустоту"],
      [["Har bir molekula uchun joylar soni 2 marta ortadi: W₂/W₁ = 2^N", "ΔS = k ln 2^N = Nk ln2 = νR ln2", "Termodinamik hisob bilan bir xil natija"],
       ["The number of places for each molecule doubles: W₂/W₁ = 2^N", "ΔS = k ln 2^N = Nk ln2 = νR ln2", "The same as the thermodynamic result"],
       ["Число мест для каждой молекулы удваивается: W₂/W₁ = 2^N", "ΔS = k ln 2^N = Nk ln2 = νR ln2", "Тот же результат, что и в термодинамике"]],
      ["Gaz ikki marta katta hajmga kengayganda har bir molekula uchun mumkin bo‘lgan joylar soni ikki marta ortadi. Bolsman formulasi bo‘yicha entropiya o‘zgarishi termodinamik formula bergan natijaning aynan o‘zini beradi, bu ikki yondashuvning mosligini ko‘rsatadi.",
       "When a gas expands into twice the volume, the number of possible places for each molecule doubles. Boltzmann's formula then gives exactly the same entropy change as the thermodynamic formula, showing that the two approaches agree.",
       "При расширении газа вдвое число возможных мест для каждой молекулы удваивается. Формула Больцмана даёт точно такое же изменение энтропии, как и термодинамическая, что показывает согласие двух подходов."], "\\Delta S=k\\ln\\dfrac{W_2}{W_1}=\\nu R\\ln 2"),
    s(["Entropiya va axborot", "Entropy and information", "Энтропия и информация"],
      [["Shennon axborot entropiyasi: H = −Σpᵢ log pᵢ", "1 bit axborotni o‘chirish kamida kT ln2 issiqlik chiqaradi (Landauer)", "Maksvell «demoni» ikkinchi qonunni buzmaydi"],
       ["Shannon's information entropy: H = −Σpᵢ log pᵢ", "Erasing 1 bit releases at least kT ln2 of heat (Landauer)", "Maxwell's 'demon' does not break the second law"],
       ["Информационная энтропия Шеннона: H = −Σpᵢ log pᵢ", "Стирание 1 бита выделяет не менее kT ln2 теплоты (Ландауэр)", "«Демон» Максвелла не нарушает второе начало"]],
      ["Entropiya tushunchasi axborot nazariyasiga ham kirdi: noaniqlik qancha katta bo‘lsa, entropiya shuncha katta. Molekulalarni saralaydigan Maksvell «demoni» ham ikkinchi qonunni buzolmaydi, chunki u olgan axborotni xotirasidan o‘chirishda entropiya hosil bo‘ladi.",
       "The concept of entropy also entered information theory: the greater the uncertainty, the greater the entropy. Maxwell's 'demon' sorting molecules cannot break the second law either, because erasing the information in its memory produces entropy.",
       "Понятие энтропии вошло и в теорию информации: чем больше неопределённость, тем больше энтропия. «Демон» Максвелла, сортирующий молекулы, тоже не может нарушить второе начало, так как стирание полученной им информации порождает энтропию."]),
    s(["Termodinamikaning uchinchi qonuni", "The third law of thermodynamics", "Третье начало термодинамики"],
      [["Nernst teoremasi: T → 0 da S → 0 (ideal kristall)", "T → 0 da issiqlik sig‘imlari nolga intiladi", "Absolyut nolga chekli sondagi qadamda erishib bo‘lmaydi"],
       ["Nernst's theorem: S → 0 as T → 0 (perfect crystal)", "Heat capacities tend to zero as T → 0", "Absolute zero cannot be reached in a finite number of steps"],
       ["Теорема Нернста: при T → 0 S → 0 (идеальный кристалл)", "При T → 0 теплоёмкости стремятся к нулю", "Абсолютный нуль недостижим за конечное число шагов"]],
      ["Uchinchi qonunga ko‘ra absolyut nolda ideal kristall entropiyasi nolga teng, chunki uning faqat bitta mikroholati bor. Undan absolyut nolga hech qachon to‘liq erishib bo‘lmasligi kelib chiqadi; hozir laboratoriyalarda milliarddan bir kelvingacha sovitish mumkin.",
       "By the third law the entropy of a perfect crystal at absolute zero is zero, since it has only one microstate. It follows that absolute zero can never be fully reached; laboratories today cool matter to a billionth of a kelvin.",
       "По третьему началу энтропия идеального кристалла при абсолютном нуле равна нулю, так как у него единственное микросостояние. Отсюда следует недостижимость абсолютного нуля; сегодня в лабораториях охлаждают вещество до миллиардных долей кельвина."], "\\lim_{T\\to0}S=0"),
    s(["Xulosa", "Summary", "Итоги"],
      [["S = k ln W", "Ikkinchi qonun — statistik qonun", "Uchinchi qonun: T → 0 da S → 0"],
       ["S = k ln W", "The second law is a statistical law", "Third law: S → 0 as T → 0"],
       ["S = k ln W", "Второе начало — статистический закон", "Третье начало: при T → 0 S → 0"]],
      ["Ikkinchi qonun moduli yakunlandi: entropiya ham termodinamik, ham statistik ma’noga ega. Keyingi modulda real gazlar, molekulalararo kuchlar va fazaviy o‘tishlarni o‘rganamiz.",
       "This completes the module on the second law: entropy has both a thermodynamic and a statistical meaning. In the next module we study real gases, intermolecular forces and phase transitions.",
       "Модуль второго начала завершён: энтропия имеет и термодинамический, и статистический смысл. В следующем модуле изучим реальные газы, межмолекулярные силы и фазовые переходы."]),
  ]);
})(window.MOL);

/* ==== L22_26.js ==== */
/* Molekulyar fizika — 22–26-ma'ruzalar: real gazlar va fazaviy o'tishlar */
(function (M) {
  const s = M.sl;

  M.lec("L22", ["Molekulalararo o‘zaro ta’sir kuchlari", "Intermolecular forces", "Силы межмолекулярного взаимодействия"], [
    s(["Kuchlarning tabiati", "Nature of the forces", "Природа сил"],
      [["Elektr tabiatli: zaryadlar va dipollar o‘zaro ta’siri", "Katta masofada — tortishish (Van-der-Vaals kuchlari)", "Kichik masofada — itarilish (elektron qobiqlar qoplanishi)"],
       ["Electrical in nature: interaction of charges and dipoles", "At large distances: attraction (van der Waals forces)", "At small distances: repulsion (overlap of electron shells)"],
       ["Электрическая природа: взаимодействие зарядов и диполей", "На больших расстояниях — притяжение (силы Ван-дер-Ваальса)", "На малых расстояниях — отталкивание (перекрытие электронных оболочек)"]],
      ["Neytral molekulalar orasidagi kuchlar elektr tabiatga ega: uzoq masofada dipollarning o‘zaro qutblanishi tufayli tortishish, juda yaqin masofada esa elektron qobiqlarning qoplanishi tufayli kuchli itarilish paydo bo‘ladi.",
       "Forces between neutral molecules are electrical: at long range mutual polarisation of dipoles causes attraction, while at very short range the overlap of electron shells causes strong repulsion.",
       "Силы между нейтральными молекулами имеют электрическую природу: на больших расстояниях взаимная поляризация диполей даёт притяжение, а на очень малых перекрытие электронных оболочек вызывает сильное отталкивание."]),
    s(["Potensial energiya egri chizig‘i", "The potential-energy curve", "Кривая потенциальной энергии"],
      [["Lennard-Jons: E_p = 4ε[(σ/r)¹² − (σ/r)⁶]", "r₀ da kuch nolga teng — muvozanat masofa", "Potensial chuqurlik ε — bog‘lanish energiyasi"],
       ["Lennard-Jones: E_p = 4ε[(σ/r)¹² − (σ/r)⁶]", "At r₀ the force is zero: the equilibrium distance", "The well depth ε is the binding energy"],
       ["Леннард-Джонс: E_p = 4ε[(σ/r)¹² − (σ/r)⁶]", "При r₀ сила равна нулю — равновесное расстояние", "Глубина ямы ε — энергия связи"]],
      ["Ikki molekulaning o‘zaro ta’sir potensial energiyasini Lennard-Jons formulasi yaxshi tavsiflaydi. Egri chiziq minimumi muvozanat masofaga mos keladi; agar molekulalar issiqlik energiyasi chuqurlikdan kichik bo‘lsa, ular bog‘langan holda tebranadi.",
       "The Lennard-Jones formula describes the interaction energy of two molecules well. The minimum of the curve marks the equilibrium distance; if the molecules' thermal energy is less than the well depth, they stay bound and oscillate.",
       "Формула Леннард-Джонса хорошо описывает потенциальную энергию взаимодействия двух молекул. Минимум кривой соответствует равновесному расстоянию; если тепловая энергия молекул меньше глубины ямы, они остаются связанными и колеблются."], "E_p(r)=4\\varepsilon\\left[\\left(\\dfrac{\\sigma}{r}\\right)^{12}-\\left(\\dfrac{\\sigma}{r}\\right)^{6}\\right],\\qquad F=-\\dfrac{dE_p}{dr}", "mol_lj"),
    s(["Agregat holat mezoni", "Criterion for the state of matter", "Критерий агрегатного состояния"],
      [["kT ≫ ε — gaz", "kT ~ ε — suyuqlik", "kT ≪ ε — qattiq jism"],
       ["kT ≫ ε: gas", "kT ~ ε: liquid", "kT ≪ ε: solid"],
       ["kT ≫ ε — газ", "kT ~ ε — жидкость", "kT ≪ ε — твёрдое тело"]],
      ["Moddaning qaysi holatda bo‘lishi issiqlik energiyasi bilan bog‘lanish energiyasi nisbatiga bog‘liq. Harorat pasayib, kT potensial chuqurlikdan kichik bo‘lib qolganda molekulalar bir-birini ushlab qola boshlaydi va gaz suyuqlikka aylanadi.",
       "The state a substance takes depends on the ratio of thermal energy to binding energy. As temperature falls and kT drops below the well depth, molecules start holding on to one another and the gas condenses into a liquid.",
       "Агрегатное состояние вещества зависит от отношения тепловой энергии к энергии связи. Когда при понижении температуры kT становится меньше глубины ямы, молекулы начинают удерживать друг друга и газ конденсируется в жидкость."], null, "mol_lj"),
    s(["Real gazlarning ideal gazdan chetlanishi", "Deviations of real gases from ideal", "Отклонения реальных газов от идеальности"],
      [["Siqiluvchanlik koeffitsiyenti Z = pV/(νRT)", "Yuqori bosimda Z > 1 — molekulalar hajmi ta’siri", "O‘rtacha bosim va past T da Z < 1 — tortishish ta’siri"],
       ["Compressibility factor Z = pV/(νRT)", "At high pressure Z > 1: the effect of molecular volume", "At moderate pressure and low T, Z < 1: the effect of attraction"],
       ["Коэффициент сжимаемости Z = pV/(νRT)", "При высоком давлении Z > 1 — влияние объёма молекул", "При умеренном давлении и низкой T Z < 1 — влияние притяжения"]],
      ["Yuqori bosim va past haroratda real gazlar Klapeyron–Mendeleyev tenglamasidan sezilarli chetlanadi. Bu chetlanishlar molekulalarning xususiy hajmi va o‘zaro tortishishi bilan tushuntiriladi.",
       "At high pressure and low temperature real gases deviate noticeably from the Clapeyron–Mendeleev equation. These deviations are explained by the molecules' own volume and their mutual attraction.",
       "При высоком давлении и низкой температуре реальные газы заметно отклоняются от уравнения Клапейрона–Менделеева. Эти отклонения объясняются собственным объёмом молекул и их взаимным притяжением."], "Z=\\dfrac{pV}{\\nu RT}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Molekulalararo kuchlar elektr tabiatli", "E_p(r) — Lennard-Jons potensiali", "kT/ε nisbati agregat holatni belgilaydi"],
       ["Intermolecular forces are electrical", "E_p(r) is the Lennard-Jones potential", "The ratio kT/ε sets the state of matter"],
       ["Межмолекулярные силы имеют электрическую природу", "E_p(r) — потенциал Леннард-Джонса", "Отношение kT/ε определяет агрегатное состояние"]],
      ["Molekulalararo kuchlarni bilgan holda real gaz modelini qurishimiz mumkin. Keyingi ma’ruzada Van-der-Vaals tenglamasini keltirib chiqaramiz.",
       "Knowing the intermolecular forces we can build a model of a real gas. Next we derive the van der Waals equation.",
       "Зная межмолекулярные силы, можно построить модель реального газа. Далее выведем уравнение Ван-дер-Ваальса."]),
  ]);

  M.lec("L23", ["Real gazlar. Van-der-Vaals tenglamasi", "Real gases. The van der Waals equation", "Реальные газы. Уравнение Ван-дер-Ваальса"], [
    s(["Xususiy hajm tuzatmasi", "Correction for molecular volume", "Поправка на собственный объём"],
      [["Molekulalar harakatlanishi mumkin bo‘lgan hajm V − b", "b ≈ 4·N_A·(πd³/6) — 1 mol molekulalar hajmining 4 barobari", "CO₂ uchun b ≈ 4,3·10⁻⁵ m³/mol"],
       ["The volume available for motion is V − b", "b ≈ 4·N_A·(πd³/6), four times the volume of a mole of molecules", "For CO₂ b ≈ 4.3·10⁻⁵ m³/mol"],
       ["Объём, доступный для движения, V − b", "b ≈ 4·N_A·(πd³/6) — учетверённый объём молекул моля", "Для CO₂ b ≈ 4,3·10⁻⁵ м³/моль"]],
      ["Molekulalar chekli o‘lchamga ega bo‘lgani uchun ular harakatlanishi mumkin bo‘lgan hajm idish hajmidan kichik. Van-der-Vaals buni b tuzatmasi bilan hisobga oldi; u bir mol molekulalarning xususiy hajmidan to‘rt marta katta.",
       "Since molecules have finite size, the volume they can move in is smaller than the vessel. Van der Waals accounted for this with the correction b, four times the own volume of a mole of molecules.",
       "Поскольку молекулы имеют конечный размер, доступный им объём меньше объёма сосуда. Ван-дер-Ваальс учёл это поправкой b, равной учетверённому собственному объёму моля молекул."]),
    s(["Ichki bosim tuzatmasi", "Correction for internal pressure", "Поправка на внутреннее давление"],
      [["Devor yonidagi molekulalarni ichkaridagilar orqaga tortadi", "Tuzatma p_i = a/V_m² (n² ga proporsional)", "CO₂ uchun a ≈ 0,36 Pa·m⁶/mol²"],
       ["Molecules near the wall are pulled back by those inside", "The correction p_i = a/V_m² (proportional to n²)", "For CO₂ a ≈ 0.36 Pa·m⁶/mol²"],
       ["Молекулы у стенки притягиваются внутренними молекулами", "Поправка p_i = a/V_m² (пропорциональна n²)", "Для CO₂ a ≈ 0,36 Па·м⁶/моль²"]],
      ["Devorga uchib kelayotgan molekulani ichkaridagi molekulalar orqaga tortadi, shuning uchun devorga bosim kamayadi. Bu tuzatma ham urilayotgan, ham tortayotgan molekulalar soniga, ya’ni konsentratsiya kvadratiga proporsional.",
       "A molecule approaching the wall is pulled back by the molecules inside, so the pressure on the wall drops. This correction is proportional both to the number of molecules striking and to the number pulling, that is, to the square of concentration.",
       "Молекулу, подлетающую к стенке, тянут назад внутренние молекулы, поэтому давление на стенку уменьшается. Поправка пропорциональна и числу ударяющих, и числу притягивающих молекул, то есть квадрату концентрации."], "p_i=\\dfrac{a}{V_m^{2}}"),
    s(["Van-der-Vaals tenglamasi", "The van der Waals equation", "Уравнение Ван-дер-Ваальса"],
      [["1 mol uchun: (p + a/V_m²)(V_m − b) = RT", "ν mol uchun: (p + ν²a/V²)(V − νb) = νRT", "Siyrak gazda ideal gaz tenglamasiga o‘tadi"],
       ["Per mole: (p + a/V_m²)(V_m − b) = RT", "For ν moles: (p + ν²a/V²)(V − νb) = νRT", "In a dilute gas it reduces to the ideal-gas equation"],
       ["Для моля: (p + a/V_m²)(V_m − b) = RT", "Для ν молей: (p + ν²a/V²)(V − νb) = νRT", "Для разреженного газа переходит в уравнение идеального газа"]],
      ["Ikki tuzatmani kiritib, Van-der-Vaals real gaz holat tenglamasini oldi. U oddiy bo‘lsa ham, gaz va suyuqlik holatlarini, ular orasidagi o‘tishni va kritik nuqtani sifat jihatdan to‘g‘ri tavsiflaydi.",
       "Introducing the two corrections, van der Waals obtained an equation of state for a real gas. Simple as it is, it qualitatively describes the gas and liquid states, the transition between them and the critical point.",
       "Введя две поправки, Ван-дер-Ваальс получил уравнение состояния реального газа. Несмотря на простоту, оно качественно правильно описывает газ и жидкость, переход между ними и критическую точку."], "\\left(p+\\dfrac{\\nu^{2}a}{V^{2}}\\right)(V-\\nu b)=\\nu RT"),
    s(["Misol: ballondagi CO₂", "Example: CO₂ in a cylinder", "Пример: CO₂ в баллоне"],
      [["1 mol CO₂, V = 0,5 L, T = 300 K", "Ideal gaz: p = RT/V ≈ 4,99 MPa", "Van-der-Vaals: p = RT/(V − b) − a/V² ≈ 5,45 − 1,46 ≈ 4,0 MPa"],
       ["1 mol CO₂, V = 0.5 L, T = 300 K", "Ideal gas: p = RT/V ≈ 4.99 MPa", "Van der Waals: p = RT/(V − b) − a/V² ≈ 5.45 − 1.46 ≈ 4.0 MPa"],
       ["1 моль CO₂, V = 0,5 л, T = 300 К", "Идеальный газ: p = RT/V ≈ 4,99 МПа", "Ван-дер-Ваальс: p = RT/(V − b) − a/V² ≈ 5,45 − 1,46 ≈ 4,0 МПа"]],
      ["Yarim litrli idishdagi bir mol karbonat angidrid uchun ideal gaz tenglamasi taxminan besh megapaskal beradi, Van-der-Vaals tenglamasi esa taxminan to‘rt megapaskal. Farq yigirma foizga yetadi, shuning uchun yuqori bosimli hisoblarda real gaz tenglamasi zarur.",
       "For one mole of carbon dioxide in half a litre the ideal-gas equation gives about five megapascals, while the van der Waals equation gives about four. The difference reaches twenty per cent, so real-gas equations are essential in high-pressure calculations.",
       "Для одного моля углекислого газа в полулитровом сосуде уравнение идеального газа даёт около пяти мегапаскалей, а уравнение Ван-дер-Ваальса — около четырёх. Разница достигает двадцати процентов, поэтому при высоких давлениях нужны уравнения реального газа."]),
    s(["Van-der-Vaals gazining ichki energiyasi", "Internal energy of a van der Waals gas", "Внутренняя энергия газа Ван-дер-Ваальса"],
      [["U = νC_VT − ν²a/V", "Ichki energiya hajmga ham bog‘liq", "Bo‘shliqqa kengayishda real gaz soviydi"],
       ["U = νC_VT − ν²a/V", "Internal energy depends on volume too", "A real gas cools when it expands into a vacuum"],
       ["U = νC_VT − ν²a/V", "Внутренняя энергия зависит и от объёма", "При расширении в пустоту реальный газ охлаждается"]],
      ["Real gaz ichki energiyasiga molekulalarning o‘zaro tortishish potensial energiyasi ham kiradi va u hajmga bog‘liq. Gaz bo‘shliqqa kengayganda molekulalar uzoqlashadi, potensial energiya ortadi, kinetik energiya esa kamayadi, ya’ni gaz soviydi.",
       "The internal energy of a real gas includes the potential energy of mutual attraction, which depends on volume. When the gas expands into a vacuum the molecules move apart, potential energy rises and kinetic energy falls, so the gas cools.",
       "Во внутреннюю энергию реального газа входит потенциальная энергия взаимного притяжения, зависящая от объёма. При расширении в пустоту молекулы удаляются, потенциальная энергия растёт, а кинетическая убывает — газ охлаждается."], "U=\\nu C_VT-\\dfrac{\\nu^{2}a}{V}"),
    s(["Xulosa", "Summary", "Итоги"],
      [["(p + a/V_m²)(V_m − b) = RT", "b — xususiy hajm, a — tortishish", "U = νC_VT − ν²a/V"],
       ["(p + a/V_m²)(V_m − b) = RT", "b is own volume, a is attraction", "U = νC_VT − ν²a/V"],
       ["(p + a/V_m²)(V_m − b) = RT", "b — собственный объём, a — притяжение", "U = νC_VT − ν²a/V"]],
      ["Van-der-Vaals tenglamasi real gazning asosiy xossalarini tushuntiradi. Keyingi ma’ruzada uning izotermalarini tahlil qilib, kritik holatni o‘rganamiz.",
       "The van der Waals equation explains the main properties of a real gas. Next we analyse its isotherms and study the critical state.",
       "Уравнение Ван-дер-Ваальса объясняет основные свойства реального газа. Далее проанализируем его изотермы и изучим критическое состояние."]),
  ]);

  M.lec("L24", ["Van-der-Vaals izotermalari. Kritik holat", "Van der Waals isotherms. The critical state", "Изотермы Ван-дер-Ваальса. Критическое состояние"], [
    s(["Izotermalar shakli", "Shape of the isotherms", "Форма изотерм"],
      [["Tenglama V ga nisbatan kubik: bitta yoki uchta haqiqiy ildiz", "Past T da izotermada to‘lqin (minimum va maksimum)", "Yuqori T da izoterma giperbolaga yaqin"],
       ["The equation is cubic in V: one or three real roots", "At low T the isotherm has a wiggle (minimum and maximum)", "At high T the isotherm approaches a hyperbola"],
       ["Уравнение кубическое по V: один или три действительных корня", "При низких T на изотерме волна (минимум и максимум)", "При высоких T изотерма близка к гиперболе"]],
      ["Van-der-Vaals tenglamasi hajmga nisbatan uchinchi darajali, shuning uchun past haroratda bir bosimga uchta hajm mos kelishi mumkin. Haroratni oshirganda bu uch ildiz yaqinlashib, kritik haroratda bitta nuqtaga birlashadi.",
       "The van der Waals equation is cubic in volume, so at low temperature one pressure can correspond to three volumes. As temperature rises the three roots move together and merge into one point at the critical temperature.",
       "Уравнение Ван-дер-Ваальса кубическое относительно объёма, поэтому при низкой температуре одному давлению могут соответствовать три объёма. С ростом температуры три корня сближаются и при критической температуре сливаются в одну точку."], null, "mol_vdw"),
    s(["Tajribadagi izotermalar va Maksvell qoidasi", "Experimental isotherms and Maxwell's rule", "Экспериментальные изотермы и правило Максвелла"],
      [["To‘lqinli qism o‘rniga gorizontal kesma — suyuqlik + to‘yingan bug‘", "Maksvell qoidasi: kesmadan yuqori va pastdagi yuzalar teng", "Metastabil holatlar: o‘ta qizigan suyuqlik, o‘ta to‘yingan bug‘"],
       ["Instead of the wiggle there is a horizontal segment: liquid + saturated vapour", "Maxwell's rule: the areas above and below the segment are equal", "Metastable states: superheated liquid, supersaturated vapour"],
       ["Вместо волны — горизонтальный участок: жидкость + насыщенный пар", "Правило Максвелла: площади над и под участком равны", "Метастабильные состояния: перегретая жидкость, пересыщенный пар"]],
      ["Tajribada izotermaning to‘lqinli qismi kuzatilmaydi: uning o‘rnida gorizontal kesma bor, bu yerda suyuqlik va to‘yingan bug‘ birga mavjud. Toza moddada esa to‘lqinning ayrim qismlari o‘ta qizigan suyuqlik yoki o‘ta to‘yingan bug‘ sifatida amalga oshishi mumkin; pufakli kamera va Vilson kamerasi shunga asoslangan.",
       "In experiment the wiggle is not observed: instead there is a horizontal segment where liquid and saturated vapour coexist. In a very pure substance parts of the wiggle can still appear as superheated liquid or supersaturated vapour, the basis of the bubble chamber and the Wilson cloud chamber.",
       "На опыте волнообразный участок изотермы не наблюдается: вместо него горизонтальный участок, где сосуществуют жидкость и насыщенный пар. В очень чистом веществе части волны могут реализоваться как перегретая жидкость или пересыщенный пар; на этом основаны пузырьковая камера и камера Вильсона."], null, "mol_vdw"),
    s(["Kritik nuqta", "The critical point", "Критическая точка"],
      [["(∂p/∂V)_T = 0 va (∂²p/∂V²)_T = 0", "V_k = 3b, p_k = a/(27b²), T_k = 8a/(27Rb)", "Suv: T_k = 647 K, p_k = 22 MPa; CO₂: 304 K, 7,4 MPa"],
       ["(∂p/∂V)_T = 0 and (∂²p/∂V²)_T = 0", "V_c = 3b, p_c = a/(27b²), T_c = 8a/(27Rb)", "Water: T_c = 647 K, p_c = 22 MPa; CO₂: 304 K, 7.4 MPa"],
       ["(∂p/∂V)_T = 0 и (∂²p/∂V²)_T = 0", "V_к = 3b, p_к = a/(27b²), T_к = 8a/(27Rb)", "Вода: T_к = 647 К, p_к = 22 МПа; CO₂: 304 К, 7,4 МПа"]],
      ["Kritik izotermada egilish nuqtasi bo‘lib, u yerda birinchi va ikkinchi hosilalar nolga teng. Bu shartlardan kritik parametrlar a va b orqali ifodalanadi; kritik haroratdan yuqorida gazni hech qanday bosim bilan suyuqlikka aylantirib bo‘lmaydi.",
       "The critical isotherm has an inflection point where the first and second derivatives vanish. These conditions express the critical parameters through a and b; above the critical temperature no pressure can turn the gas into a liquid.",
       "Критическая изотерма имеет точку перегиба, где первая и вторая производные равны нулю. Из этих условий критические параметры выражаются через a и b; выше критической температуры газ нельзя превратить в жидкость никаким давлением."], "V_k=3b,\\qquad p_k=\\dfrac{a}{27b^{2}},\\qquad T_k=\\dfrac{8a}{27Rb}"),
    s(["Kritik holatning xossalari", "Properties of the critical state", "Свойства критического состояния"],
      [["Suyuqlik va bug‘ zichliklari tenglashadi, menisk yo‘qoladi", "Sirt taranglik va bug‘lanish issiqligi nolga teng", "Kritik opalessensiya — katta zichlik fluktuatsiyalari"],
       ["The densities of liquid and vapour become equal and the meniscus vanishes", "Surface tension and latent heat become zero", "Critical opalescence: large density fluctuations"],
       ["Плотности жидкости и пара сравниваются, мениск исчезает", "Поверхностное натяжение и теплота парообразования равны нулю", "Критическая опалесценция — большие флуктуации плотности"]],
      ["Kritik nuqtaga yaqinlashganda suyuqlik va bug‘ farqi yo‘qoladi: menisk xiralashib, butunlay yo‘qoladi. Zichlik fluktuatsiyalari juda katta bo‘lgani uchun modda yorug‘likni kuchli sochib, sutsimon tus oladi; buni efir kritik holati laboratoriya ishida kuzatamiz.",
       "Near the critical point the difference between liquid and vapour disappears: the meniscus blurs and vanishes. Density fluctuations become so large that the substance scatters light strongly and turns milky; we observe this in the lab on the critical state of ether.",
       "Вблизи критической точки различие жидкости и пара исчезает: мениск размывается и пропадает. Флуктуации плотности становятся так велики, что вещество сильно рассеивает свет и становится молочным; это наблюдается в лабораторной работе по критическому состоянию эфира."]),
    s(["Keltirilgan tenglama. Mos holatlar qonuni", "The reduced equation. Law of corresponding states", "Приведённое уравнение. Закон соответственных состояний"],
      [["π = p/p_k, φ = V/V_k, τ = T/T_k", "(π + 3/φ²)(3φ − 1) = 8τ — moddaga bog‘liq emas", "Bir xil keltirilgan parametrlarda moddalar o‘xshash"],
       ["π = p/p_c, φ = V/V_c, τ = T/T_c", "(π + 3/φ²)(3φ − 1) = 8τ, independent of the substance", "Substances behave alike at the same reduced parameters"],
       ["π = p/p_к, φ = V/V_к, τ = T/T_к", "(π + 3/φ²)(3φ − 1) = 8τ — не зависит от вещества", "При одинаковых приведённых параметрах вещества ведут себя сходно"]],
      ["Parametrlarni kritik qiymatlarga bo‘lsak, Van-der-Vaals tenglamasidan a va b yo‘qoladi va barcha moddalar uchun yagona keltirilgan tenglama qoladi. Bu mos holatlar qonuni bo‘lib, turli gazlarning xossalarini bir-biridan bashorat qilish imkonini beradi.",
       "Dividing the parameters by their critical values removes a and b from the van der Waals equation, leaving one reduced equation for all substances. This is the law of corresponding states, which allows the properties of one gas to be predicted from another.",
       "Если поделить параметры на критические значения, из уравнения Ван-дер-Ваальса исчезают a и b и остаётся единое приведённое уравнение для всех веществ. Это закон соответственных состояний, позволяющий предсказывать свойства одного газа по другому."], "\\left(\\pi+\\dfrac{3}{\\varphi^{2}}\\right)(3\\varphi-1)=8\\tau"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Izotermada gorizontal kesma — ikki fazali soha", "T_k = 8a/(27Rb); T > T_k da suyultirib bo‘lmaydi", "Keltirilgan tenglama — mos holatlar qonuni"],
       ["The horizontal segment is the two-phase region", "T_c = 8a/(27Rb); above T_c the gas cannot be liquefied", "The reduced equation gives the law of corresponding states"],
       ["Горизонтальный участок — двухфазная область", "T_к = 8a/(27Rb); выше T_к газ не сжижается", "Приведённое уравнение — закон соответственных состояний"]],
      ["Kritik holat gaz va suyuqlik orasidagi chegaraning yo‘qolishidir. Keyingi ma’ruzada gazlarni amalda qanday suyultirish mumkinligini — Joul–Tomson effektini ko‘ramiz.",
       "The critical state is where the boundary between gas and liquid disappears. Next we see how gases are liquefied in practice, through the Joule–Thomson effect.",
       "Критическое состояние — исчезновение границы между газом и жидкостью. Далее рассмотрим, как на практике сжижают газы, — эффект Джоуля–Томсона."]),
  ]);

  M.lec("L25", ["Joul–Tomson effekti. Gazlarni suyultirish", "The Joule–Thomson effect. Liquefaction of gases", "Эффект Джоуля–Томсона. Сжижение газов"], [
    s(["Drossellash tajribasi", "The throttling experiment", "Опыт с дросселированием"],
      [["Gaz g‘ovak to‘siq orqali p₁ dan p₂ < p₁ ga o‘tadi", "Jarayon adiabatik: Q = 0", "Entalpiya saqlanadi: H = U + pV = const"],
       ["Gas passes through a porous plug from p₁ to p₂ < p₁", "The process is adiabatic: Q = 0", "Enthalpy is conserved: H = U + pV = const"],
       ["Газ проходит через пористую перегородку от p₁ к p₂ < p₁", "Процесс адиабатный: Q = 0", "Сохраняется энтальпия: H = U + pV = const"]],
      ["Joul va Tomson gazni issiqlik izolyatsiyalangan nayda g‘ovak to‘siq orqali sekin o‘tkazib, uning haroratini o‘lchadilar. Bu jarayonda tashqi ish va ichki energiya o‘zgarishi muvozanatlashib, entalpiya saqlanadi.",
       "Joule and Thomson pushed a gas slowly through a porous plug in a thermally insulated tube and measured its temperature. In this process external work and the change of internal energy balance, so enthalpy is conserved.",
       "Джоуль и Томсон медленно пропускали газ через пористую перегородку в теплоизолированной трубке и измеряли его температуру. В этом процессе внешняя работа и изменение внутренней энергии уравновешиваются, и сохраняется энтальпия."], "U_1+p_1V_1=U_2+p_2V_2"),
    s(["Effektning ishorasi", "Sign of the effect", "Знак эффекта"],
      [["Ideal gazda ΔT = 0", "Tortishish ustun bo‘lsa — soviydi (musbat effekt)", "Inversiya harorati T_inv = 2a/(Rb); undan yuqorida gaz qiziydi"],
       ["For an ideal gas ΔT = 0", "If attraction dominates, the gas cools (positive effect)", "Inversion temperature T_inv = 2a/(Rb); above it the gas warms"],
       ["Для идеального газа ΔT = 0", "Если преобладает притяжение — газ охлаждается (положительный эффект)", "Температура инверсии T_инв = 2a/(Rb); выше неё газ нагревается"]],
      ["Ideal gaz drossellanganda harorati o‘zgarmaydi; real gazda esa molekulalar tortishishini yengish uchun energiya sarflanadi va gaz soviydi. Ammo inversiya haroratidan yuqorida molekulalar xususiy hajmi ta’siri ustun keladi va gaz qiziydi; vodorod va geliy xona haroratida aynan shunday.",
       "An ideal gas does not change temperature on throttling; in a real gas energy is spent overcoming molecular attraction and the gas cools. Above the inversion temperature, however, the molecular volume dominates and the gas warms; hydrogen and helium behave this way at room temperature.",
       "Идеальный газ при дросселировании не меняет температуры; в реальном газе энергия тратится на преодоление притяжения молекул, и газ охлаждается. Но выше температуры инверсии преобладает влияние собственного объёма, и газ нагревается; так ведут себя водород и гелий при комнатной температуре."], "T_{inv}=\\dfrac{2a}{Rb}=\\dfrac{27}{4}\\,T_k"),
    s(["Gazlarni suyultirish", "Liquefaction of gases", "Сжижение газов"],
      [["Linde usuli: drossellash + qarshi oqimli issiqlik almashinuvi", "Klod usuli: detandrda adiabatik kengayish (ish bajarib)", "Avval gazni inversiya haroratidan pastga sovitish kerak"],
       ["Linde method: throttling plus counter-current heat exchange", "Claude method: adiabatic expansion doing work in an expander", "The gas must first be cooled below its inversion temperature"],
       ["Метод Линде: дросселирование + противоточный теплообмен", "Метод Клода: адиабатное расширение с совершением работы в детандере", "Сначала газ нужно охладить ниже температуры инверсии"]],
      ["Linde mashinasida siqilgan gaz drossellanadi va sovigan gaz keyingi porsiyani oldindan sovitadi; jarayon takrorlanib, harorat suyultirish darajasigacha tushadi. Klod usulida gaz porshenni itarib ish bajaradi va kuchliroq soviydi.",
       "In Linde's machine compressed gas is throttled and the cooled gas pre-cools the next portion; repeating the process brings the temperature down to liquefaction. In Claude's method the gas does work pushing a piston and cools more strongly.",
       "В машине Линде сжатый газ дросселируется, а охлаждённый газ предварительно охлаждает следующую порцию; повторяя процесс, доводят температуру до сжижения. В методе Клода газ совершает работу, двигая поршень, и охлаждается сильнее."]),
    s(["Past haroratlar fizikasi", "Low-temperature physics", "Физика низких температур"],
      [["Suyuq azot 77 K, suyuq geliy 4,2 K", "O‘ta o‘tkazuvchanlik (Kamerling-Onnes, 1911), o‘ta oquvchanlik (Kapitsa, 1938)", "Tibbiyotda: kriojarrohlik, MRT magnitlarini sovitish"],
       ["Liquid nitrogen 77 K, liquid helium 4.2 K", "Superconductivity (Kamerlingh Onnes, 1911), superfluidity (Kapitsa, 1938)", "In medicine: cryosurgery, cooling MRI magnets"],
       ["Жидкий азот 77 К, жидкий гелий 4,2 К", "Сверхпроводимость (Камерлинг-Оннес, 1911), сверхтекучесть (Капица, 1938)", "В медицине: криохирургия, охлаждение магнитов МРТ"]],
      ["Gazlarni suyultirish past haroratlar fizikasiga yo‘l ochdi: geliyni suyultirgan Kamerling-Onnes o‘ta o‘tkazuvchanlikni kashf qildi. Bugun suyuq geliy MRT apparatlarining o‘ta o‘tkazuvchan magnitlarini sovitadi.",
       "Liquefying gases opened up low-temperature physics: Kamerlingh Onnes, who liquefied helium, discovered superconductivity. Today liquid helium cools the superconducting magnets of MRI scanners.",
       "Сжижение газов открыло физику низких температур: Камерлинг-Оннес, сжижив гелий, открыл сверхпроводимость. Сегодня жидкий гелий охлаждает сверхпроводящие магниты томографов МРТ."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["Drossellashda H = const", "T < T_inv da gaz soviydi", "Linde va Klod usullari"],
       ["Throttling keeps H = const", "Below T_inv the gas cools", "The Linde and Claude methods"],
       ["При дросселировании H = const", "При T < T_инв газ охлаждается", "Методы Линде и Клода"]],
      ["Joul–Tomson effekti real gazlarning molekulalararo tortishishini bevosita namoyon qiladi va sanoatda gazlarni suyultirish asosidir. Keyingi ma’ruzada fazaviy o‘tishlarni umumiy holda ko‘rib chiqamiz.",
       "The Joule–Thomson effect directly reveals intermolecular attraction in real gases and underlies industrial gas liquefaction. Next we consider phase transitions in general.",
       "Эффект Джоуля–Томсона прямо проявляет межмолекулярное притяжение в реальных газах и лежит в основе промышленного сжижения газов. Далее рассмотрим фазовые переходы в общем виде."]),
  ]);

  M.lec("L26", ["Fazaviy o‘tishlar. Klapeyron–Klauzius tenglamasi. Fazaviy diagramma", "Phase transitions. The Clausius–Clapeyron equation. Phase diagrams", "Фазовые переходы. Уравнение Клапейрона–Клаузиуса. Фазовая диаграмма"], [
    s(["Faza va fazaviy o‘tish", "Phases and phase transitions", "Фазы и фазовые переходы"],
      [["Faza — xossalari bir xil bo‘lgan sistema qismi", "Birinchi tur o‘tishlar: erish, bug‘lanish, sublimatsiya — yashirin issiqlik bilan", "Ikkinchi tur: ferromagnit–paramagnit, o‘ta o‘tkazuvchanlik — yashirin issiqliksiz"],
       ["A phase is a part of a system with uniform properties", "First-order transitions: melting, boiling, sublimation, with latent heat", "Second-order: ferromagnet–paramagnet, superconductivity, without latent heat"],
       ["Фаза — часть системы с одинаковыми свойствами", "Переходы первого рода: плавление, кипение, сублимация — со скрытой теплотой", "Второго рода: ферромагнетик–парамагнетик, сверхпроводимость — без скрытой теплоты"]],
      ["Bir moddaning turli agregat holatlari fazalar deyiladi. Birinchi tur fazaviy o‘tishlarda harorat o‘zgarmagan holda yashirin issiqlik yutiladi yoki ajraladi va zichlik sakrab o‘zgaradi.",
       "The different states of one substance are called phases. In first-order transitions latent heat is absorbed or released at constant temperature and the density changes abruptly.",
       "Различные состояния одного вещества называются фазами. При фазовых переходах первого рода при постоянной температуре поглощается или выделяется скрытая теплота, а плотность меняется скачком."]),
    s(["Bug‘lanish va to‘yingan bug‘", "Evaporation and saturated vapour", "Испарение и насыщенный пар"],
      [["Bug‘lanish — eng tez molekulalar suyuqlikdan chiqadi, suyuqlik soviydi", "To‘yingan bug‘ — suyuqlik bilan dinamik muvozanatda", "To‘yingan bug‘ bosimi faqat T ga bog‘liq, hajmga bog‘liq emas"],
       ["In evaporation the fastest molecules leave and the liquid cools", "Saturated vapour is in dynamic equilibrium with its liquid", "Saturated vapour pressure depends only on T, not on volume"],
       ["Испарение — вылетают самые быстрые молекулы, жидкость охлаждается", "Насыщенный пар находится в динамическом равновесии с жидкостью", "Давление насыщенного пара зависит только от T, а не от объёма"]],
      ["Yopiq idishda bug‘lanayotgan va kondensatsiyalanayotgan molekulalar soni tenglashganda bug‘ to‘yingan bo‘ladi. Uning bosimi faqat haroratga bog‘liq; suyuqlik to‘yingan bug‘ bosimi tashqi bosimga tenglashgan haroratda qaynaydi.",
       "In a closed vessel the vapour is saturated when the numbers of molecules evaporating and condensing become equal. Its pressure depends only on temperature; a liquid boils at the temperature where its saturated vapour pressure equals the external pressure.",
       "В закрытом сосуде пар становится насыщенным, когда числа испаряющихся и конденсирующихся молекул сравниваются. Его давление зависит только от температуры; жидкость кипит при температуре, при которой давление насыщенного пара равно внешнему давлению."]),
    s(["Klapeyron–Klauzius tenglamasi", "The Clausius–Clapeyron equation", "Уравнение Клапейрона–Клаузиуса"],
      [["dp/dT = r/(T(v₂ − v₁)), r — solishtirma o‘tish issiqligi", "Bug‘ uchun: ln p = −rM/(RT) + const", "Tog‘da bosim past — suv 100 °C dan past haroratda qaynaydi"],
       ["dp/dT = r/(T(v₂ − v₁)), r is the specific latent heat", "For vapour: ln p = −rM/(RT) + const", "In the mountains the pressure is low, so water boils below 100 °C"],
       ["dp/dT = r/(T(v₂ − v₁)), r — удельная теплота перехода", "Для пара: ln p = −rM/(RT) + const", "В горах давление ниже — вода кипит ниже 100 °C"]],
      ["Karno siklini fazaviy o‘tishga qo‘llab, muvozanat egri chizig‘ining og‘ishini topamiz. Bu tenglama bosim o‘zgarishi qaynash haroratini qanday siljitishini ko‘rsatadi: masalan, ikki ming metr balandlikda suv taxminan to‘qson uch gradusda qaynaydi, bosimli qozonda esa yuz yigirma gradusda.",
       "Applying a Carnot cycle to a phase transition gives the slope of the equilibrium curve. The equation shows how a change of pressure shifts the boiling point: at two thousand metres water boils at about ninety-three degrees, while in a pressure cooker it boils at one hundred and twenty.",
       "Применив цикл Карно к фазовому переходу, находим наклон кривой равновесия. Уравнение показывает, как изменение давления смещает температуру кипения: на высоте двух тысяч метров вода кипит примерно при девяноста трёх градусах, а в скороварке — при ста двадцати."], "\\dfrac{dp}{dT}=\\dfrac{r}{T\\,(v_2-v_1)}"),
    s(["Erish va kristallanish", "Melting and crystallisation", "Плавление и кристаллизация"],
      [["Erish issiqligi λ: muz 334 kJ/kg", "Ko‘pchilik moddalarda bosim ortsa erish harorati ortadi", "Muz — istisno: v_suyuq < v_qattiq, bosim erish haroratini pasaytiradi"],
       ["Latent heat of fusion λ: ice 334 kJ/kg", "For most substances the melting point rises with pressure", "Ice is an exception: v_liquid < v_solid, so pressure lowers the melting point"],
       ["Теплота плавления λ: лёд 334 кДж/кг", "У большинства веществ температура плавления растёт с давлением", "Лёд — исключение: v_жидк < v_тв, давление понижает температуру плавления"]],
      ["Erishda kristall panjara buziladi va buning uchun yashirin issiqlik kerak. Suv anomal modda: muz suvdan yengil, shuning uchun bosim ortganda muzning erish harorati biroz pasayadi va muz suvda suzib yuradi.",
       "Melting destroys the crystal lattice, which takes latent heat. Water is anomalous: ice is lighter than water, so increasing pressure slightly lowers the melting point of ice, and ice floats.",
       "При плавлении разрушается кристаллическая решётка, на что нужна скрытая теплота. Вода — аномальное вещество: лёд легче воды, поэтому с ростом давления температура плавления льда немного понижается, а лёд плавает."]),
    s(["Fazaviy diagramma va uchlanma nuqta", "Phase diagram and triple point", "Фазовая диаграмма и тройная точка"],
      [["p–T diagrammada uchta muvozanat egri chizig‘i: bug‘lanish, erish, sublimatsiya", "Uchlanma nuqta: suv uchun 273,16 K, 611 Pa", "Bug‘lanish egri chizig‘i kritik nuqtada tugaydi"],
       ["On a p–T diagram three equilibrium curves: vaporisation, melting, sublimation", "Triple point: for water 273.16 K, 611 Pa", "The vaporisation curve ends at the critical point"],
       ["На p–T-диаграмме три кривые равновесия: испарения, плавления, сублимации", "Тройная точка: для воды 273,16 К, 611 Па", "Кривая испарения заканчивается в критической точке"]],
      ["Fazaviy diagramma moddaning qaysi bosim va haroratda qaysi holatda bo‘lishini ko‘rsatadi. Uchta egri chiziq uchlanma nuqtada kesishadi; bug‘lanish egri chizig‘i esa kritik nuqtada tugaydi, undan keyin suyuqlik va gaz farqi yo‘qoladi.",
       "A phase diagram shows which state a substance is in at a given pressure and temperature. The three curves meet at the triple point, and the vaporisation curve ends at the critical point, beyond which liquid and gas are no longer distinct.",
       "Фазовая диаграмма показывает, в каком состоянии находится вещество при данных давлении и температуре. Три кривые пересекаются в тройной точке, а кривая испарения заканчивается в критической точке, за которой жидкость и газ неразличимы."], null, "mol_phase"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Birinchi tur o‘tishlar yashirin issiqlik bilan", "dp/dT = r/(T(v₂ − v₁))", "Uchlanma va kritik nuqtalar"],
       ["First-order transitions involve latent heat", "dp/dT = r/(T(v₂ − v₁))", "Triple and critical points"],
       ["Переходы первого рода идут со скрытой теплотой", "dp/dT = r/(T(v₂ − v₁))", "Тройная и критическая точки"]],
      ["Real gazlar va fazaviy o‘tishlar moduli yakunlandi. Oxirgi modulda suyuqliklar va qattiq jismlarning xossalarini o‘rganamiz.",
       "This completes the module on real gases and phase transitions. In the last module we study the properties of liquids and solids.",
       "Модуль реальных газов и фазовых переходов завершён. В последнем модуле изучим свойства жидкостей и твёрдых тел."]),
  ]);
})(window.MOL);

/* ==== L27_30.js ==== */
/* Molekulyar fizika — 27–30-ma'ruzalar: suyuqliklar va qattiq jismlar */
(function (M) {
  const s = M.sl;

  M.lec("L27", ["Suyuqliklarning tuzilishi va hajmiy xossalari. Sirt taranglik", "Structure and bulk properties of liquids. Surface tension", "Строение и объёмные свойства жидкостей. Поверхностное натяжение"], [
    s(["Suyuqlikning tuzilishi", "Structure of a liquid", "Строение жидкости"],
      [["Yaqin tartib: qo‘shni molekulalar tartibli, uzoqda tartib yo‘q", "Molekula muvozanat atrofida τ vaqt tebranadi, so‘ng «sakraydi» (Frenkel)", "τ ~ 10⁻¹¹ s — oquvchanlik sababi"],
       ["Short-range order: neighbours are ordered, distant molecules are not", "A molecule vibrates about equilibrium for a time τ, then hops (Frenkel)", "τ ~ 10⁻¹¹ s is the reason for fluidity"],
       ["Ближний порядок: соседи упорядочены, дальнего порядка нет", "Молекула колеблется около равновесия время τ, затем «перескакивает» (Френкель)", "τ ~ 10⁻¹¹ с — причина текучести"]],
      ["Suyuqlik gaz va qattiq jism orasidagi holat: molekulalar zich joylashgan, ammo uzoq tartib yo‘q. Frenkel nazariyasiga ko‘ra molekula biroz vaqt bir joyda tebranib, so‘ng qo‘shni joyga sakraydi; shuning uchun suyuqlik oquvchan.",
       "A liquid lies between gas and solid: its molecules are packed closely but without long-range order. In Frenkel's theory a molecule vibrates in one place for a while and then hops to a neighbouring site, which is why a liquid flows.",
       "Жидкость — промежуточное состояние между газом и твёрдым телом: молекулы упакованы плотно, но дальнего порядка нет. По теории Френкеля молекула некоторое время колеблется на месте, а затем перескакивает на соседнее место, поэтому жидкость текуча."]),
    s(["Hajmiy xossalar", "Bulk properties", "Объёмные свойства"],
      [["Siqiluvchanlik juda kichik: suv uchun β ≈ 4,6·10⁻¹⁰ Pa⁻¹", "Issiqlikdan kengayish: ΔV = βV₀ΔT", "Suv anomaliyasi: 4 °C da zichlik maksimal"],
       ["Compressibility is tiny: for water β ≈ 4.6·10⁻¹⁰ Pa⁻¹", "Thermal expansion: ΔV = βV₀ΔT", "Anomaly of water: maximum density at 4 °C"],
       ["Сжимаемость очень мала: для воды β ≈ 4,6·10⁻¹⁰ Па⁻¹", "Тепловое расширение: ΔV = βV₀ΔT", "Аномалия воды: максимум плотности при 4 °C"]],
      ["Suyuqliklar deyarli siqilmaydi: suvni bir foizga siqish uchun ikki yuz atmosferadan ortiq bosim kerak. Suv to‘rt gradusda eng zich bo‘ladi, shuning uchun qishda ko‘l tubida suv to‘rt gradusli bo‘lib, baliqlar tirik qoladi.",
       "Liquids are almost incompressible: compressing water by one per cent takes more than two hundred atmospheres. Water is densest at four degrees, so in winter the bottom of a lake stays at four degrees and the fish survive.",
       "Жидкости почти несжимаемы: чтобы сжать воду на один процент, нужно давление более двухсот атмосфер. Вода наиболее плотна при четырёх градусах, поэтому зимой у дна озера вода имеет четыре градуса и рыба выживает."], "\\Delta V=\\beta V_0\\,\\Delta T"),
    s(["Sirt energiyasi", "Surface energy", "Поверхностная энергия"],
      [["Sirt molekulalariga ichkariga yo‘nalgan natijaviy kuch ta’sir qiladi", "Sirtni oshirish uchun ish: δA = σ·dS", "Suyuqlik sirti minimal bo‘lishga intiladi — tomchi sharsimon"],
       ["Surface molecules feel a net inward force", "Work to enlarge the surface: δA = σ·dS", "A liquid tends to minimise its surface, so a drop is spherical"],
       ["На молекулы поверхности действует результирующая сила внутрь", "Работа по увеличению поверхности: δA = σ·dS", "Жидкость стремится уменьшить поверхность — капля сферическая"]],
      ["Ichkaridagi molekula har tomondan bir xil tortiladi, sirtdagi molekula esa faqat ichkariga. Shuning uchun sirtdagi molekulalar qo‘shimcha energiyaga ega va suyuqlik sirtini kichraytirishga intiladi: vaznsizlikda tomchi aniq shar shaklini oladi.",
       "A molecule inside is pulled equally from all sides, while one at the surface is pulled only inwards. Surface molecules therefore carry extra energy, and the liquid tends to shrink its surface: in weightlessness a drop becomes a perfect sphere.",
       "Молекула внутри притягивается со всех сторон одинаково, а на поверхности — только внутрь. Поэтому поверхностные молекулы обладают избыточной энергией, и жидкость стремится сократить поверхность: в невесомости капля принимает форму идеального шара."], "\\sigma=\\dfrac{\\delta A}{dS}=\\dfrac{F}{l}"),
    s(["Sirt taranglik koeffitsiyenti", "Surface tension coefficient", "Коэффициент поверхностного натяжения"],
      [["σ = F/l, N/m", "Suv 73, spirt 22, simob 470 mN/m (20 °C)", "Harorat ortsa σ kamayadi, kritik nuqtada nolga teng; sirt-faol moddalar σ ni kamaytiradi"],
       ["σ = F/l, N/m", "Water 73, ethanol 22, mercury 470 mN/m (20 °C)", "σ falls as T rises and vanishes at the critical point; surfactants lower σ"],
       ["σ = F/l, Н/м", "Вода 73, спирт 22, ртуть 470 мН/м (20 °C)", "С ростом T σ убывает и обращается в ноль в критической точке; ПАВ уменьшают σ"]],
      ["Sirt taranglik koeffitsiyentini sirt chegarasining birlik uzunligiga ta’sir qiluvchi kuch sifatida ham ta’riflash mumkin. Sovun kabi sirt-faol moddalar uni keskin kamaytiradi; laboratoriya ishlarida σ ni halqa, kapillyar va Rebinder usullarida o‘lchaymiz.",
       "The surface tension coefficient can also be defined as the force per unit length of the surface boundary. Surfactants such as soap reduce it sharply; in the lab we measure σ by the ring, capillary and Rebinder methods.",
       "Коэффициент поверхностного натяжения можно определить и как силу на единицу длины границы поверхности. Поверхностно-активные вещества, например мыло, резко его уменьшают; в лабораторных работах σ измеряют методами кольца, капилляра и Ребиндера."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["Suyuqlikda yaqin tartib, Frenkel modeli", "Siqiluvchanlik kichik, suv anomaliyasi", "σ = F/l = δA/dS"],
       ["Short-range order in liquids, Frenkel's model", "Low compressibility, the anomaly of water", "σ = F/l = δA/dS"],
       ["Ближний порядок в жидкости, модель Френкеля", "Малая сжимаемость, аномалия воды", "σ = F/l = δA/dS"]],
      ["Suyuqlik sirti cho‘zilgan parda kabi o‘zini tutadi. Keyingi ma’ruzada egri sirtlar ostidagi bosim, ho‘llash va kapillyar hodisalarni o‘rganamiz.",
       "A liquid surface behaves like a stretched membrane. Next we study the pressure under curved surfaces, wetting and capillary phenomena.",
       "Поверхность жидкости ведёт себя как натянутая плёнка. Далее изучим давление под искривлёнными поверхностями, смачивание и капиллярные явления."]),
  ]);

  M.lec("L28", ["Ho‘llash. Laplas bosimi. Kapillyar hodisalar", "Wetting. Laplace pressure. Capillary phenomena", "Смачивание. Давление Лапласа. Капиллярные явления"], [
    s(["Ho‘llash va ho‘llamaslik", "Wetting and non-wetting", "Смачивание и несмачивание"],
      [["Ho‘llash burchagi θ: cos θ = (σ₁₃ − σ₂₃)/σ₁₂", "θ < 90° — ho‘llaydi (suv–shisha), θ > 90° — ho‘llamaydi (simob–shisha)", "To‘liq ho‘llash θ = 0, to‘liq ho‘llamaslik θ = 180°"],
       ["Contact angle θ: cos θ = (σ₁₃ − σ₂₃)/σ₁₂", "θ < 90°: wetting (water on glass); θ > 90°: non-wetting (mercury on glass)", "Complete wetting θ = 0, complete non-wetting θ = 180°"],
       ["Краевой угол θ: cos θ = (σ₁₃ − σ₂₃)/σ₁₂", "θ < 90° — смачивает (вода–стекло), θ > 90° — не смачивает (ртуть–стекло)", "Полное смачивание θ = 0, полное несмачивание θ = 180°"]],
      ["Suyuqlik, qattiq jism va gaz tutashgan chiziqda uchta sirt taranglik kuchi muvozanatlashadi va ho‘llash burchagi hosil bo‘ladi. Agar suyuqlik molekulalarining qattiq jismga tortilishi o‘zaro tortilishidan kuchli bo‘lsa, suyuqlik sirtni ho‘llaydi.",
       "Along the line where liquid, solid and gas meet, three surface tensions balance and form the contact angle. If liquid molecules are attracted to the solid more strongly than to each other, the liquid wets the surface.",
       "На линии контакта жидкости, твёрдого тела и газа уравновешиваются три силы поверхностного натяжения и образуется краевой угол. Если молекулы жидкости притягиваются к твёрдому телу сильнее, чем друг к другу, жидкость смачивает поверхность."], "\\cos\\theta=\\dfrac{\\sigma_{13}-\\sigma_{23}}{\\sigma_{12}}"),
    s(["Laplas bosimi", "Laplace pressure", "Давление Лапласа"],
      [["Egri sirt ostida qo‘shimcha bosim: Δp = σ(1/R₁ + 1/R₂)", "Sfera: Δp = 2σ/R; sovun pufagi (ikki sirt): Δp = 4σ/R", "Botiq sirt ostida bosim kamayadi"],
       ["Extra pressure under a curved surface: Δp = σ(1/R₁ + 1/R₂)", "Sphere: Δp = 2σ/R; soap bubble (two surfaces): Δp = 4σ/R", "Under a concave surface the pressure is lower"],
       ["Добавочное давление под искривлённой поверхностью: Δp = σ(1/R₁ + 1/R₂)", "Сфера: Δp = 2σ/R; мыльный пузырь (две поверхности): Δp = 4σ/R", "Под вогнутой поверхностью давление меньше"]],
      ["Egri sirt cho‘zilgan parda kabi qo‘shimcha bosim hosil qiladi; u egrilik radiusiga teskari proporsional. Shu sababli kichik sovun pufagi ichidagi bosim kattasinikidan yuqori va ularni ulasak, kichigi kattasiga «quyiladi».",
       "A curved surface, like a stretched membrane, creates extra pressure inversely proportional to its radius of curvature. That is why the pressure inside a small soap bubble is higher than in a large one, and if they are connected the small one empties into the large one.",
       "Искривлённая поверхность, как натянутая плёнка, создаёт добавочное давление, обратно пропорциональное радиусу кривизны. Поэтому давление в маленьком мыльном пузыре больше, чем в большом, и если их соединить, маленький «перетечёт» в большой."], "\\Delta p=\\sigma\\left(\\dfrac{1}{R_1}+\\dfrac{1}{R_2}\\right)=\\dfrac{2\\sigma}{R}"),
    s(["Kapillyar ko‘tarilish: Jyuren formulasi", "Capillary rise: Jurin's law", "Капиллярный подъём: формула Жюрена"],
      [["h = 2σ cos θ/(ρgr)", "Ho‘llovchi suyuqlik ko‘tariladi, ho‘llamaydigani tushadi", "Suv, r = 0,1 mm: h ≈ 15 cm"],
       ["h = 2σ cos θ/(ρgr)", "A wetting liquid rises, a non-wetting one is depressed", "Water, r = 0.1 mm: h ≈ 15 cm"],
       ["h = 2σ cos θ/(ρgr)", "Смачивающая жидкость поднимается, несмачивающая опускается", "Вода, r = 0,1 мм: h ≈ 15 см"]],
      ["Ingichka nayda ho‘llovchi suyuqlik botiq menisk hosil qiladi va Laplas bosimi uni yuqoriga ko‘taradi, toki gidrostatik bosim uni muvozanatlamaguncha. Ko‘tarilish balandligi nay radiusiga teskari proporsional.",
       "In a thin tube a wetting liquid forms a concave meniscus and the Laplace pressure lifts it until the hydrostatic pressure balances it. The height of rise is inversely proportional to the tube radius.",
       "В тонкой трубке смачивающая жидкость образует вогнутый мениск, и давление Лапласа поднимает её, пока его не уравновесит гидростатическое давление. Высота подъёма обратно пропорциональна радиусу трубки."], "h=\\dfrac{2\\sigma\\cos\\theta}{\\rho g r}", "mol_capil"),
    s(["Kapillyar hodisalar tabiatda va texnikada", "Capillarity in nature and technology", "Капиллярность в природе и технике"],
      [["O‘simliklarda suvning ko‘tarilishi, tuproq namligi", "Qog‘oz, mato, pilik — suvni shimish", "Alveolalar va surfaktant, gaz emboliyasi"],
       ["Water rising in plants, soil moisture", "Paper, cloth, wicks soaking up water", "Alveoli and surfactant, gas embolism"],
       ["Подъём воды в растениях, влажность почвы", "Бумага, ткань, фитиль — впитывание воды", "Альвеолы и сурфактант, газовая эмболия"]],
      ["Kapillyar hodisalar hamma joyda uchraydi: daraxt tomirlari, tuproq, sochiq va qog‘oz suvni kapillyarlar orqali shimadi. Tibbiyotda o‘pka alveolalaridagi surfaktant sirt taranglikni kamaytirib, ularning yopishib qolishining oldini oladi.",
       "Capillary phenomena are everywhere: tree vessels, soil, towels and paper draw up water through capillaries. In medicine, surfactant in the lung alveoli lowers surface tension and keeps them from collapsing.",
       "Капиллярные явления встречаются повсюду: сосуды деревьев, почва, полотенце и бумага впитывают воду по капиллярам. В медицине сурфактант в альвеолах лёгких снижает поверхностное натяжение и не даёт им спадаться."]),
    s(["Xulosa", "Summary", "Итоги"],
      [["cos θ — ho‘llash o‘lchovi", "Δp = 2σ/R", "h = 2σ cos θ/(ρgr)"],
       ["cos θ measures wetting", "Δp = 2σ/R", "h = 2σ cos θ/(ρgr)"],
       ["cos θ — мера смачивания", "Δp = 2σ/R", "h = 2σ cos θ/(ρgr)"]],
      ["Sirt taranglik va ho‘llash kapillyar hodisalarni to‘liq tushuntiradi. Keyingi ma’ruzada qattiq jismlarga — kristall panjaralarga o‘tamiz.",
       "Surface tension and wetting fully explain capillary phenomena. Next we turn to solids and their crystal lattices.",
       "Поверхностное натяжение и смачивание полностью объясняют капиллярные явления. Далее перейдём к твёрдым телам — кристаллическим решёткам."]),
  ]);

  M.lec("L29", ["Kristall panjaralar va ularning turlari", "Crystal lattices and their types", "Кристаллические решётки и их типы"], [
    s(["Kristall va amorf jismlar", "Crystalline and amorphous solids", "Кристаллические и аморфные тела"],
      [["Kristall: uzoq tartib, aniq erish harorati, anizotropiya", "Amorf (shisha, smola): yaqin tartib, erish harorati yo‘q — yumshaydi", "Polikristall — ko‘plab mayda kristallchalar"],
       ["Crystal: long-range order, a sharp melting point, anisotropy", "Amorphous (glass, resin): short-range order, no melting point, softens gradually", "A polycrystal consists of many small crystallites"],
       ["Кристалл: дальний порядок, определённая температура плавления, анизотропия", "Аморфные (стекло, смола): ближний порядок, нет точки плавления — размягчаются", "Поликристалл — множество мелких кристалликов"]],
      ["Kristallarda atomlar fazoda davriy takrorlanuvchi tartibda joylashadi, shuning uchun ularning xossalari yo‘nalishga bog‘liq bo‘lishi mumkin. Amorf jismlar esa qotib qolgan suyuqlikka o‘xshaydi va qizdirilganda asta yumshaydi.",
       "In crystals atoms are arranged in a periodically repeating pattern, so their properties can depend on direction. Amorphous solids resemble frozen liquids and soften gradually when heated.",
       "В кристаллах атомы расположены в периодически повторяющемся порядке, поэтому их свойства могут зависеть от направления. Аморфные тела похожи на застывшую жидкость и при нагревании постепенно размягчаются."], null, "mol_lattice"),
    s(["Kristall panjara va elementar yacheyka", "Lattice and unit cell", "Решётка и элементарная ячейка"],
      [["Panjara — tugunlarning davriy to‘plami, a, b, c va α, β, γ parametrlar", "7 singoniya, 14 Brave panjarasi", "Kubik: oddiy (1 atom), hajmiy markazlashgan (2), yoqlari markazlashgan (4)"],
       ["A lattice is a periodic set of nodes with parameters a, b, c and α, β, γ", "7 crystal systems, 14 Bravais lattices", "Cubic: simple (1 atom), body-centred (2), face-centred (4)"],
       ["Решётка — периодический набор узлов с параметрами a, b, c и α, β, γ", "7 сингоний, 14 решёток Браве", "Кубические: простая (1 атом), объёмноцентрированная (2), гранецентрированная (4)"]],
      ["Kristallni elementar yacheykaning uch yo‘nalishda takrorlanishi sifatida tasavvur qilamiz. Simmetriyasiga ko‘ra yetti singoniya va o‘n to‘rtta Brave panjarasi farqlanadi; masalan, temir hajmiy markazlashgan, mis va alyuminiy yoqlari markazlashgan kubik panjaraga ega.",
       "We picture a crystal as a unit cell repeated in three directions. By symmetry there are seven crystal systems and fourteen Bravais lattices; iron, for example, is body-centred cubic, while copper and aluminium are face-centred cubic.",
       "Кристалл представляют как повторение элементарной ячейки в трёх направлениях. По симметрии различают семь сингоний и четырнадцать решёток Браве; например, железо имеет объёмноцентрированную, а медь и алюминий — гранецентрированную кубическую решётку."], "\\rho=\\dfrac{z\\,M}{N_A\\,a^{3}}"),
    s(["Bog‘lanish turlari", "Types of bonding", "Типы связи"],
      [["Ionli (NaCl), kovalent (olmos, Si)", "Metall bog‘lanish (Cu, Fe) — erkin elektronlar", "Molekulyar (muz, qattiq CO₂) — Van-der-Vaals va vodorod bog‘lanish"],
       ["Ionic (NaCl), covalent (diamond, Si)", "Metallic bonding (Cu, Fe) with free electrons", "Molecular (ice, solid CO₂): van der Waals and hydrogen bonds"],
       ["Ионные (NaCl), ковалентные (алмаз, Si)", "Металлическая связь (Cu, Fe) — свободные электроны", "Молекулярные (лёд, твёрдый CO₂) — ван-дер-ваальсовы и водородные связи"]],
      ["Panjara tugunlaridagi zarralar turli kuchlar bilan bog‘langan va bu kristall xossalarini belgilaydi. Kovalent bog‘langan olmos eng qattiq modda, metallar esa erkin elektronlar tufayli elektr tokini yaxshi o‘tkazadi va bolg‘alanadi.",
       "The particles at the lattice nodes are held by different kinds of forces, which determine the crystal's properties. Covalently bonded diamond is the hardest substance, while metals conduct electricity well and are malleable thanks to free electrons.",
       "Частицы в узлах решётки связаны силами разной природы, что определяет свойства кристалла. Алмаз с ковалентной связью — самое твёрдое вещество, а металлы благодаря свободным электронам хорошо проводят ток и куются."]),
    s(["Kristall nuqsonlari", "Crystal defects", "Дефекты кристаллов"],
      [["Nuqtaviy: vakansiya, tugunlararo atom, aralashma", "Chiziqli: dislokatsiyalar — plastiklik sababi", "Real mustahkamlik ideal kristallnikidan 100–1000 marta kam"],
       ["Point defects: vacancies, interstitials, impurities", "Line defects: dislocations, the cause of plasticity", "Real strength is 100–1000 times below that of a perfect crystal"],
       ["Точечные: вакансии, межузельные атомы, примеси", "Линейные: дислокации — причина пластичности", "Реальная прочность в 100–1000 раз меньше, чем у идеального кристалла"]],
      ["Real kristallar hech qachon mukammal emas: ularda bo‘sh tugunlar, begona atomlar va dislokatsiyalar bor. Aynan dislokatsiyalarning siljishi metallarning plastikligini tushuntiradi; yarimo‘tkazgichlarda esa aralashmalar xossalarni boshqarish uchun ataylab kiritiladi.",
       "Real crystals are never perfect: they contain empty sites, foreign atoms and dislocations. The movement of dislocations explains why metals are plastic, while in semiconductors impurities are added deliberately to control their properties.",
       "Реальные кристаллы никогда не бывают идеальными: в них есть пустые узлы, чужие атомы и дислокации. Именно движение дислокаций объясняет пластичность металлов, а в полупроводники примеси вводят специально, чтобы управлять их свойствами."]),
    s(["Rentgen strukturaviy tahlil", "X-ray structure analysis", "Рентгеноструктурный анализ"],
      [["Vulf–Bregg sharti: 2d sin θ = kλ", "Panjara doimiysi va atomlar joylashuvini aniqlash", "DNK, oqsillar, dori moddalari tuzilishi shu usulda topilgan"],
       ["Bragg's condition: 2d sin θ = kλ", "Finding lattice constants and atomic positions", "The structures of DNA, proteins and drugs were found this way"],
       ["Условие Вульфа–Брэгга: 2d sin θ = kλ", "Определение постоянной решётки и положения атомов", "Так установлено строение ДНК, белков, лекарств"]],
      ["Kristall rentgen nurlari uchun uch o‘lchamli difraksion panjara vazifasini bajaradi. Vulf–Bregg shartidan foydalanib, atom tekisliklari orasidagi masofani va kristall tuzilishini aniqlash mumkin.",
       "A crystal acts as a three-dimensional diffraction grating for X-rays. Using Bragg's condition, the spacing between atomic planes and the crystal structure can be determined.",
       "Кристалл служит для рентгеновских лучей трёхмерной дифракционной решёткой. По условию Вульфа–Брэгга определяют расстояние между атомными плоскостями и структуру кристалла."], "2d\\sin\\theta=k\\lambda"),
    s(["Xulosa", "Summary", "Итоги"],
      [["Kristall — uzoq tartib, amorf — yaqin tartib", "14 Brave panjarasi; bog‘lanish turlari", "Nuqsonlar va rentgen tahlili"],
       ["Crystal: long-range order; amorphous: short-range order", "14 Bravais lattices; types of bonding", "Defects and X-ray analysis"],
       ["Кристалл — дальний порядок, аморфное тело — ближний", "14 решёток Браве; типы связи", "Дефекты и рентгеноструктурный анализ"]],
      ["Kristall tuzilishi qattiq jismlar xossalarining kalitidir. Oxirgi ma’ruzada qattiq jismlarning issiqlik xossalarini — issiqlik sig‘imi, kengayish va erishni ko‘rib chiqamiz.",
       "Crystal structure is the key to the properties of solids. In the final lecture we look at their thermal properties: heat capacity, expansion and melting.",
       "Кристаллическая структура — ключ к свойствам твёрдых тел. В последней лекции рассмотрим их тепловые свойства: теплоёмкость, расширение и плавление."]),
  ]);

  M.lec("L30", ["Qattiq jismlarning issiqlik xossalari", "Thermal properties of solids", "Тепловые свойства твёрдых тел"], [
    s(["Dyulong–Pti qonuni", "The Dulong–Petit law", "Закон Дюлонга–Пти"],
      [["Har bir atom — 3 o‘lchovli ossillyator: i = 6", "C_μ = 3R ≈ 25 J/(mol·K)", "Xona haroratida ko‘pchilik metallar uchun bajariladi"],
       ["Each atom is a 3D oscillator: i = 6", "C_μ = 3R ≈ 25 J/(mol·K)", "It holds for most metals at room temperature"],
       ["Каждый атом — трёхмерный осциллятор: i = 6", "C_μ = 3R ≈ 25 Дж/(моль·К)", "Выполняется для большинства металлов при комнатной температуре"]],
      ["Kristallda har bir atom uch yo‘nalishda tebranadi, har bir tebranma daraja esa kT energiyaga ega. Shundan qattiq jismning molyar issiqlik sig‘imi uch R ga teng chiqadi; bu Dyulong va Pti tajribada topgan qonun.",
       "In a crystal each atom vibrates in three directions, and each vibrational degree carries kT. This gives a molar heat capacity of three R for a solid, the law Dulong and Petit found experimentally.",
       "В кристалле каждый атом колеблется в трёх направлениях, а на каждую колебательную степень приходится kT. Отсюда молярная теплоёмкость твёрдого тела равна трём R — закон, найденный опытным путём Дюлонгом и Пти."], "C_\\mu=3R\\approx 25\\ \\tfrac{\\text{J}}{\\text{mol·K}}", "mol_lattice"),
    s(["Past haroratda issiqlik sig‘imi", "Heat capacity at low temperature", "Теплоёмкость при низких температурах"],
      [["T → 0 da C → 0 (klassik nazariya tushuntira olmaydi)", "Eynshteyn modeli: kvantlangan ossillyatorlar", "Debay qonuni: C ∝ T³ (T ≪ Θ_D)"],
       ["C → 0 as T → 0 (classical theory cannot explain this)", "Einstein's model: quantised oscillators", "Debye law: C ∝ T³ (T ≪ Θ_D)"],
       ["При T → 0 C → 0 (классическая теория не объясняет)", "Модель Эйнштейна: квантованные осцилляторы", "Закон Дебая: C ∝ T³ (T ≪ Θ_D)"]],
      ["Past haroratda qattiq jismlar issiqlik sig‘imi kamayib, nolga intiladi. Eynshteyn va Debay buni tebranish energiyasining kvantlanishi bilan tushuntirdilar: past haroratda Debay qonuniga ko‘ra issiqlik sig‘imi harorat kubiga proporsional.",
       "At low temperatures the heat capacity of solids falls towards zero. Einstein and Debye explained this by the quantisation of vibrational energy: at low temperature, by Debye's law, the heat capacity is proportional to the cube of temperature.",
       "При низких температурах теплоёмкость твёрдых тел уменьшается, стремясь к нулю. Эйнштейн и Дебай объяснили это квантованием энергии колебаний: по закону Дебая при низких температурах теплоёмкость пропорциональна кубу температуры."], "C\\propto T^{3}\\quad (T\\ll\\Theta_D)"),
    s(["Issiqlikdan kengayish", "Thermal expansion", "Тепловое расширение"],
      [["Chiziqli: Δl = αl₀ΔT; hajmiy: ΔV = βV₀ΔT, β ≈ 3α", "Sababi — potensial chuqurlikning nosimmetrikligi (angarmonizm)", "Po‘lat α ≈ 1,2·10⁻⁵ K⁻¹, invar ≈ 10⁻⁶ K⁻¹"],
       ["Linear: Δl = αl₀ΔT; volume: ΔV = βV₀ΔT, β ≈ 3α", "The cause is the asymmetry of the potential well (anharmonicity)", "Steel α ≈ 1.2·10⁻⁵ K⁻¹, invar ≈ 10⁻⁶ K⁻¹"],
       ["Линейное: Δl = αl₀ΔT; объёмное: ΔV = βV₀ΔT, β ≈ 3α", "Причина — несимметричность потенциальной ямы (ангармонизм)", "Сталь α ≈ 1,2·10⁻⁵ К⁻¹, инвар ≈ 10⁻⁶ К⁻¹"]],
      ["Harorat ortganda atomlar tebranish amplitudasi ortadi. Potensial egri chiziq nosimmetrik bo‘lgani uchun o‘rtacha masofa ham ortadi va jism kengayadi. Relslar orasidagi tirqishlar va ko‘priklardagi kompensatorlar shu sababli qoldiriladi.",
       "As temperature rises the vibration amplitude of the atoms grows. Because the potential curve is asymmetric, the mean spacing grows too and the body expands. That is why gaps are left between rails and expansion joints are built into bridges.",
       "С ростом температуры растёт амплитуда колебаний атомов. Так как потенциальная кривая несимметрична, увеличивается и среднее расстояние между атомами, и тело расширяется. Поэтому между рельсами оставляют зазоры, а в мостах ставят компенсаторы."], "\\Delta l=\\alpha l_0\\,\\Delta T,\\qquad \\beta\\approx3\\alpha", "mol_expand"),
    s(["Issiqlik o‘tkazuvchanlik", "Thermal conductivity", "Теплопроводность"],
      [["Dielektriklarda issiqlikni panjara tebranishlari (fononlar) tashiydi", "Metallarda — asosan erkin elektronlar", "Videman–Frans qonuni: κ/γ = LT"],
       ["In insulators heat is carried by lattice vibrations (phonons)", "In metals mainly by free electrons", "Wiedemann–Franz law: κ/γ = LT"],
       ["В диэлектриках теплоту переносят колебания решётки (фононы)", "В металлах — в основном свободные электроны", "Закон Видемана–Франца: κ/γ = LT"]],
      ["Qattiq jismlarda issiqlikni kristall panjara tebranishlari va metallarda erkin elektronlar tashiydi. Shuning uchun elektr tokini yaxshi o‘tkazuvchi metallar issiqlikni ham yaxshi o‘tkazadi; bu bog‘lanish Videman–Frans qonuni bilan ifodalanadi.",
       "In solids heat is carried by lattice vibrations and, in metals, by free electrons. That is why metals that conduct electricity well also conduct heat well, a link expressed by the Wiedemann–Franz law.",
       "В твёрдых телах теплоту переносят колебания кристаллической решётки, а в металлах — свободные электроны. Поэтому металлы, хорошо проводящие ток, хорошо проводят и тепло; эта связь выражается законом Видемана–Франца."]),
    s(["Erish va sublimatsiya", "Melting and sublimation", "Плавление и сублимация"],
      [["Erish haroratida panjara buziladi: Q = λm", "Lindeman mezoni: tebranish amplitudasi ≈ 0,1·a da eriydi", "Sublimatsiya: qattiq → gaz (yod, «quruq muz»)"],
       ["At the melting point the lattice breaks down: Q = λm", "Lindemann criterion: melting when the amplitude reaches ≈ 0.1·a", "Sublimation: solid → gas (iodine, dry ice)"],
       ["При температуре плавления решётка разрушается: Q = λm", "Критерий Линдемана: плавление при амплитуде ≈ 0,1·a", "Сублимация: твёрдое → газ (йод, «сухой лёд»)"]],
      ["Tebranish amplitudasi atomlar orasidagi masofaning taxminan o‘ndan biriga yetganda kristall panjara barqarorligini yo‘qotib eriydi. Erish davomida harorat o‘zgarmaydi, berilgan issiqlik bog‘lanishlarni uzishga sarflanadi; bu laboratoriya ishida muzning erish issiqligini o‘lchaymiz.",
       "When the vibration amplitude reaches about a tenth of the interatomic spacing, the lattice loses stability and melts. During melting the temperature stays constant and the heat supplied breaks the bonds; in the lab we measure the latent heat of fusion of ice.",
       "Когда амплитуда колебаний достигает примерно десятой доли межатомного расстояния, решётка теряет устойчивость и плавится. Во время плавления температура не меняется, а подводимая теплота идёт на разрыв связей; в лабораторной работе измерим удельную теплоту плавления льда."], "Q=\\lambda m"),
    s(["Kurs yakuni", "End of the course", "Итоги курса"],
      [["MKN: p = nkT, ⟨ε⟩ = (i/2)kT, Maksvell va Bolsman taqsimotlari", "Termodinamika: Q = ΔU + A, η ≤ 1 − T₂/T₁, S = k ln W", "Real moddalar: Van-der-Vaals, fazaviy o‘tishlar, suyuqlik va kristallar"],
       ["Kinetic theory: p = nkT, ⟨ε⟩ = (i/2)kT, the Maxwell and Boltzmann distributions", "Thermodynamics: Q = ΔU + A, η ≤ 1 − T₂/T₁, S = k ln W", "Real matter: van der Waals, phase transitions, liquids and crystals"],
       ["МКТ: p = nkT, ⟨ε⟩ = (i/2)kT, распределения Максвелла и Больцмана", "Термодинамика: Q = ΔU + A, η ≤ 1 − T₂/T₁, S = k ln W", "Реальные вещества: Ван-дер-Ваальс, фазовые переходы, жидкости и кристаллы"]],
      ["Molekulyar fizika kursi yakunlandi. Biz moddaning makroskopik xossalarini molekulalar harakati orqali tushuntirdik va termodinamika qonunlarini o‘rgandik; bu bilimlar keyingi kurslar — elektr, optika va statistik fizika uchun asos bo‘ladi.",
       "This completes the course of molecular physics. We explained the macroscopic properties of matter through molecular motion and studied the laws of thermodynamics; this knowledge is the foundation for the following courses: electricity, optics and statistical physics.",
       "Курс молекулярной физики завершён. Мы объяснили макроскопические свойства вещества движением молекул и изучили законы термодинамики; эти знания — основа следующих курсов: электричества, оптики и статистической физики."]),
  ]);
})(window.MOL);

/* ==== P01_08.js ==== */
/* Molekulyar fizika — amaliy mashg'ulotlar 1–8 */
(function (M) {
  const L3 = M.L3;
  const h2 = L3(["2 soat", "2 hours", "2 часа"]);
  const lec = (...n) => n.map((k) => L3([k + "-ma’ruza", "Lecture " + k, "Лекция " + k]));
  const src = L3(["NUU MOLB1061 dasturi. Masalalar Chertov A.G., Vorobyov A.A. va Sedrik M.S. to‘plamlari uslubida.", "NUU syllabus MOLB1061. Problems in the style of the Chertov–Vorobyov and Sedrik problem books.", "Программа НУУз MOLB1061. Задачи в стиле задачников Чертова А.Г., Воробьёва А.А. и Седрика М.С."]);
  M.amH = h2; M.amLec = lec; M.amSrc = src;
  const t = (a) => L3(a);

  M.am("A01", {
    title: t(["Modda miqdori. Molekulalar massasi va o‘lchami", "Amount of substance. Mass and size of molecules", "Количество вещества. Масса и размеры молекул"]),
    kind: h2, lectures: lec(1, 2), source: src,
    aim: t(["Modda miqdori, molyar massa, Avogadro soni va konsentratsiya bilan hisoblashni o‘rganish; molekulalar o‘lchamini baholash.", "Learn to calculate with amount of substance, molar mass, Avogadro's number and concentration; estimate molecular size.", "Научиться вычислениям с количеством вещества, молярной массой, числом Авогадро и концентрацией; оценивать размеры молекул."]),
    theory: [
      t(["Modda miqdori ν = m/M = N/N_A. Molyar massa M = M_r·10⁻³ kg/mol, bitta molekula massasi m₀ = M/N_A. Konsentratsiya n = N/V; ideal gaz uchun n = p/(kT).", "Amount of substance ν = m/M = N/N_A. Molar mass M = M_r·10⁻³ kg/mol, mass of one molecule m₀ = M/N_A. Concentration n = N/V; for an ideal gas n = p/(kT).", "Количество вещества ν = m/M = N/N_A. Молярная масса M = M_r·10⁻³ кг/моль, масса одной молекулы m₀ = M/N_A. Концентрация n = N/V; для идеального газа n = p/(kT)."]),
      t(["Suyuqlik va qattiq jismda molekulalar zich joylashgan deb hisoblasak, bitta molekulaga V₀ = M/(ρN_A) hajm to‘g‘ri keladi va uning o‘lchami d ≈ V₀^(1/3). Gazda molekulalar orasidagi o‘rtacha masofa ⟨l⟩ ≈ n^(−1/3).", "Treating molecules in a liquid or solid as closely packed, each occupies V₀ = M/(ρN_A) and its size is d ≈ V₀^(1/3). In a gas the mean distance between molecules is ⟨l⟩ ≈ n^(−1/3).", "Считая молекулы в жидкости и твёрдом теле плотно упакованными, на одну молекулу приходится V₀ = M/(ρN_A), её размер d ≈ V₀^(1/3). В газе среднее расстояние между молекулами ⟨l⟩ ≈ n^(−1/3)."]),
    ],
    formulas: [
      { f: "\\nu=\\dfrac{m}{M}=\\dfrac{N}{N_A},\\qquad m_0=\\dfrac{M}{N_A}", note: t(["modda miqdori va molekula massasi", "amount of substance and molecular mass", "количество вещества и масса молекулы"]) },
      { f: "n=\\dfrac{N}{V}=\\dfrac{\\rho N_A}{M}=\\dfrac{p}{kT}", note: t(["konsentratsiya", "concentration", "концентрация"]) },
      { f: "d\\approx\\sqrt[3]{\\dfrac{M}{\\rho N_A}},\\qquad \\langle l\\rangle\\approx n^{-1/3}", note: t(["molekula o‘lchami va molekulalararo masofa", "molecular size and intermolecular distance", "размер молекулы и межмолекулярное расстояние"]) },
    ],
    examples: [
      { q: t(["1 g suvda nechta molekula bor?", "How many molecules are there in 1 g of water?", "Сколько молекул в 1 г воды?"]),
        sol: [t(["ν = m/M = 1/18 = 0,0556 mol.", "ν = m/M = 1/18 = 0.0556 mol.", "ν = m/M = 1/18 = 0,0556 моль."]), t(["N = νN_A = 0,0556 · 6,022·10²³ = 3,35·10²².", "N = νN_A = 0.0556 · 6.022·10²³ = 3.35·10²².", "N = νN_A = 0,0556 · 6,022·10²³ = 3,35·10²²."])],
        ans: t(["3,35·10²²", "3.35·10²²", "3,35·10²²"]) },
      { q: t(["CO₂ molekulasining massasini toping.", "Find the mass of a CO₂ molecule.", "Найдите массу молекулы CO₂."]),
        sol: [t(["M = 0,044 kg/mol; m₀ = 0,044/6,022·10²³ = 7,31·10⁻²⁶ kg.", "M = 0.044 kg/mol; m₀ = 0.044/6.022·10²³ = 7.31·10⁻²⁶ kg.", "M = 0,044 кг/моль; m₀ = 0,044/6,022·10²³ = 7,31·10⁻²⁶ кг."])],
        ans: t(["7,3·10⁻²⁶ kg", "7.3·10⁻²⁶ kg", "7,3·10⁻²⁶ кг"]) },
      { q: t(["Normal sharoitda (101,3 kPa, 273 K) havo molekulalari konsentratsiyasi va ular orasidagi o‘rtacha masofa qancha?", "What are the concentration of air molecules and the mean distance between them at standard conditions (101.3 kPa, 273 K)?", "Какова концентрация молекул воздуха и среднее расстояние между ними при нормальных условиях (101,3 кПа, 273 К)?"]),
        sol: [t(["n = p/(kT) = 101 325/(1,38·10⁻²³ · 273) = 2,69·10²⁵ m⁻³.", "n = p/(kT) = 101 325/(1.38·10⁻²³ · 273) = 2.69·10²⁵ m⁻³.", "n = p/(kT) = 101 325/(1,38·10⁻²³ · 273) = 2,69·10²⁵ м⁻³."]), t(["⟨l⟩ = n^(−1/3) = 3,3·10⁻⁹ m — molekula diametridan ≈ 10 marta katta.", "⟨l⟩ = n^(−1/3) = 3.3·10⁻⁹ m, about 10 times the molecular diameter.", "⟨l⟩ = n^(−1/3) = 3,3·10⁻⁹ м — примерно в 10 раз больше диаметра молекулы."])],
        ans: t(["2,7·10²⁵ m⁻³; 3,3 nm", "2.7·10²⁵ m⁻³; 3.3 nm", "2,7·10²⁵ м⁻³; 3,3 нм"]) },
    ],
    tips: [t(["Molyar massani doim kg/mol da oling: suv uchun 0,018, 18 emas.", "Always take molar mass in kg/mol: 0.018 for water, not 18.", "Молярную массу всегда берите в кг/моль: для воды 0,018, а не 18."]), t(["Konsentratsiyani m⁻³ da hisoblang; cm⁻³ ga o‘tish uchun 10⁶ ga bo‘ling.", "Work out concentration in m⁻³; divide by 10⁶ to get cm⁻³.", "Концентрацию считайте в м⁻³; для перехода к см⁻³ делите на 10⁶."])],
    tasks: [
      { q: t(["1 kg misda (M = 63,5 g/mol) necha mol modda bor?", "How many moles are there in 1 kg of copper (M = 63.5 g/mol)?", "Сколько молей в 1 кг меди (M = 63,5 г/моль)?"]), ans: t(["≈ 15,7 mol", "≈ 15.7 mol", "≈ 15,7 моль"]) },
      { q: t(["1 cm³ temirda (ρ = 7800 kg/m³, M = 56 g/mol) nechta atom bor?", "How many atoms are there in 1 cm³ of iron (ρ = 7800 kg/m³, M = 56 g/mol)?", "Сколько атомов в 1 см³ железа (ρ = 7800 кг/м³, M = 56 г/моль)?"]), ans: t(["≈ 8,4·10²²", "≈ 8.4·10²²", "≈ 8,4·10²²"]) },
      { q: t(["Suv molekulasi o‘lchamini baholang.", "Estimate the size of a water molecule.", "Оцените размер молекулы воды."]), ans: t(["≈ 3,1·10⁻¹⁰ m", "≈ 3.1·10⁻¹⁰ m", "≈ 3,1·10⁻¹⁰ м"]) },
      { q: t(["Normal sharoitda 1 L havoning massasi (M = 29 g/mol)?", "What is the mass of 1 L of air at standard conditions (M = 29 g/mol)?", "Какова масса 1 л воздуха при нормальных условиях (M = 29 г/моль)?"]), ans: t(["≈ 1,29 g", "≈ 1.29 g", "≈ 1,29 г"]) },
    ],
  });

  M.am("A02", {
    title: t(["Ideal gaz holat tenglamasi", "The ideal-gas equation of state", "Уравнение состояния идеального газа"]),
    kind: h2, lectures: lec(4), source: src,
    aim: t(["Klapeyron–Mendeleyev tenglamasi yordamida gaz massasi, zichligi, molyar massasi va parametrlarini topishni o‘rganish.", "Learn to find a gas's mass, density, molar mass and state parameters with the Clapeyron–Mendeleev equation.", "Научиться находить массу, плотность, молярную массу и параметры газа по уравнению Клапейрона–Менделеева."]),
    theory: [
      t(["Ideal gaz uchun pV = (m/M)RT, R = 8,31 J/(mol·K). Undan zichlik ρ = pM/(RT) va molekulyar ko‘rinish p = nkT kelib chiqadi.", "For an ideal gas pV = (m/M)RT with R = 8.31 J/(mol·K). It gives density ρ = pM/(RT) and the molecular form p = nkT.", "Для идеального газа pV = (m/M)RT, R = 8,31 Дж/(моль·К). Отсюда плотность ρ = pM/(RT) и молекулярная форма p = nkT."]),
      t(["Massa o‘zgarmas bo‘lsa, birlashgan gaz qonuni p₁V₁/T₁ = p₂V₂/T₂ qulay. Haroratni doim kelvinda, bosimni paskalda, hajmni m³ da oling.", "If the mass is fixed, the combined gas law p₁V₁/T₁ = p₂V₂/T₂ is convenient. Always use kelvins, pascals and cubic metres.", "Если масса постоянна, удобен объединённый газовый закон p₁V₁/T₁ = p₂V₂/T₂. Температуру всегда берите в кельвинах, давление в паскалях, объём в м³."]),
    ],
    formulas: [
      { f: "pV=\\dfrac{m}{M}RT", note: t(["Klapeyron–Mendeleyev tenglamasi", "Clapeyron–Mendeleev equation", "уравнение Клапейрона–Менделеева"]) },
      { f: "\\rho=\\dfrac{pM}{RT},\\qquad p=nkT", note: t(["zichlik va molekulyar ko‘rinish", "density and molecular form", "плотность и молекулярная форма"]) },
      { f: "\\dfrac{p_1V_1}{T_1}=\\dfrac{p_2V_2}{T_2}", note: t(["birlashgan gaz qonuni (m = const)", "combined gas law (m = const)", "объединённый газовый закон (m = const)"]) },
    ],
    examples: [
      { q: t(["Hajmi 40 L kislorod ballonida bosim 15 MPa, harorat 20 °C. Kislorod massasi?", "An oxygen cylinder of 40 L is at 15 MPa and 20 °C. What is the mass of oxygen?", "В кислородном баллоне объёмом 40 л давление 15 МПа, температура 20 °C. Какова масса кислорода?"]),
        sol: [t(["m = pVM/(RT) = 15·10⁶ · 0,04 · 0,032/(8,31 · 293).", "m = pVM/(RT) = 15·10⁶ · 0.04 · 0.032/(8.31 · 293).", "m = pVM/(RT) = 15·10⁶ · 0,04 · 0,032/(8,31 · 293)."]), t(["m = 19 200/2435 = 7,9 kg.", "m = 19 200/2435 = 7.9 kg.", "m = 19 200/2435 = 7,9 кг."])],
        ans: t(["≈ 7,9 kg", "≈ 7.9 kg", "≈ 7,9 кг"]) },
      { q: t(["300 K va 200 kPa da vodorod zichligi?", "What is the density of hydrogen at 300 K and 200 kPa?", "Какова плотность водорода при 300 К и 200 кПа?"]),
        sol: [t(["ρ = pM/(RT) = 2·10⁵ · 0,002/(8,31 · 300) = 0,16 kg/m³.", "ρ = pM/(RT) = 2·10⁵ · 0.002/(8.31 · 300) = 0.16 kg/m³.", "ρ = pM/(RT) = 2·10⁵ · 0,002/(8,31 · 300) = 0,16 кг/м³."])],
        ans: t(["0,16 kg/m³", "0.16 kg/m³", "0,16 кг/м³"]) },
      { q: t(["Shinadagi havoning absolyut bosimi 7 °C da 300 kPa. Yo‘lda shina 42 °C gacha qizidi (V = const). Bosim?", "The absolute air pressure in a tyre is 300 kPa at 7 °C. On the road it warms to 42 °C (V = const). What is the pressure?", "Абсолютное давление воздуха в шине 300 кПа при 7 °C. В дороге шина нагрелась до 42 °C (V = const). Каково давление?"]),
        sol: [t(["p₂ = p₁T₂/T₁ = 300 · 315/280 = 337,5 kPa.", "p₂ = p₁T₂/T₁ = 300 · 315/280 = 337.5 kPa.", "p₂ = p₁T₂/T₁ = 300 · 315/280 = 337,5 кПа."])],
        ans: t(["≈ 338 kPa", "≈ 338 kPa", "≈ 338 кПа"]) },
    ],
    tips: [t(["°C ni K ga o‘tkazishni unutmang: T = t + 273.", "Do not forget to convert °C to K: T = t + 273.", "Не забывайте переводить °C в К: T = t + 273."]), t(["Manometr ko‘pincha ortiqcha bosimni ko‘rsatadi; formulaga absolyut bosim kerak.", "Gauges often show excess pressure; the formula needs absolute pressure.", "Манометр часто показывает избыточное давление; в формулу нужно абсолютное."])],
    tasks: [
      { q: t(["6 g gaz 27 °C va 100 kPa da 5 L hajm egallaydi. Molyar massa?", "6 g of gas occupies 5 L at 27 °C and 100 kPa. What is its molar mass?", "6 г газа занимают 5 л при 27 °C и 100 кПа. Какова молярная масса?"]), ans: t(["≈ 30 g/mol", "≈ 30 g/mol", "≈ 30 г/моль"]) },
      { q: t(["20 °C va 101,3 kPa da 1 mol gaz hajmi?", "Volume of 1 mol of gas at 20 °C and 101.3 kPa?", "Объём 1 моля газа при 20 °C и 101,3 кПа?"]), ans: t(["≈ 24,0 L", "≈ 24.0 L", "≈ 24,0 л"]) },
      { q: t(["2 g geliy 300 K va 100 kPa da qancha hajm egallaydi?", "What volume does 2 g of helium occupy at 300 K and 100 kPa?", "Какой объём занимают 2 г гелия при 300 К и 100 кПа?"]), ans: t(["≈ 12,5 L", "≈ 12.5 L", "≈ 12,5 л"]) },
      { q: t(["10⁻³ Pa vakuumda (300 K) 1 cm³ dagi molekulalar soni?", "Number of molecules per cm³ in a vacuum of 10⁻³ Pa (300 K)?", "Число молекул в 1 см³ при вакууме 10⁻³ Па (300 К)?"]), ans: t(["≈ 2,4·10¹¹", "≈ 2.4·10¹¹", "≈ 2,4·10¹¹"]) },
    ],
  });

  M.am("A03", {
    title: t(["Izojarayonlar. Gazlar aralashmasi", "Isoprocesses. Gas mixtures", "Изопроцессы. Смеси газов"]),
    kind: h2, lectures: lec(4), source: src,
    aim: t(["Izotermik, izobarik va izoxorik jarayonlar qonunlarini hamda Dalton qonunini masalalarda qo‘llash.", "Apply the laws of isothermal, isobaric and isochoric processes and Dalton's law to problems.", "Применять законы изотермического, изобарного и изохорного процессов и закон Дальтона в задачах."]),
    theory: [
      t(["m = const da: T = const ⇒ pV = const; p = const ⇒ V/T = const; V = const ⇒ p/T = const. Grafiklarni p–V, V–T, p–T o‘qlarida chizishni o‘rganing.", "At m = const: T = const ⇒ pV = const; p = const ⇒ V/T = const; V = const ⇒ p/T = const. Practise drawing graphs on p–V, V–T and p–T axes.", "При m = const: T = const ⇒ pV = const; p = const ⇒ V/T = const; V = const ⇒ p/T = const. Научитесь строить графики в осях p–V, V–T, p–T."]),
      t(["Aralashmada har bir gaz mustaqil bosim beradi: p = Σpᵢ, pᵢ = νᵢRT/V. O‘rtacha molyar massa M = Σmᵢ/Σνᵢ.", "In a mixture each gas exerts pressure independently: p = Σpᵢ, pᵢ = νᵢRT/V. The mean molar mass is M = Σmᵢ/Σνᵢ.", "В смеси каждый газ создаёт давление независимо: p = Σpᵢ, pᵢ = νᵢRT/V. Средняя молярная масса M = Σmᵢ/Σνᵢ."]),
    ],
    formulas: [
      { f: "p_1V_1=p_2V_2,\\qquad \\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2},\\qquad \\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}", note: t(["izojarayon qonunlari", "isoprocess laws", "законы изопроцессов"]) },
      { f: "p=\\sum_i p_i=\\dfrac{RT}{V}\\sum_i\\nu_i", note: t(["Dalton qonuni", "Dalton's law", "закон Дальтона"]) },
      { f: "M=\\dfrac{\\sum m_i}{\\sum \\nu_i}", note: t(["aralashmaning o‘rtacha molyar massasi", "mean molar mass of a mixture", "средняя молярная масса смеси"]) },
    ],
    examples: [
      { q: t(["100 kPa dagi 6 L gaz izotermik ravishda 2 L gacha siqildi. Oxirgi bosim?", "6 L of gas at 100 kPa is compressed isothermally to 2 L. Final pressure?", "6 л газа при 100 кПа изотермически сжали до 2 л. Конечное давление?"]),
        sol: [t(["p₂ = p₁V₁/V₂ = 100 · 6/2 = 300 kPa.", "p₂ = p₁V₁/V₂ = 100 · 6/2 = 300 kPa.", "p₂ = p₁V₁/V₂ = 100 · 6/2 = 300 кПа."])],
        ans: t(["300 kPa", "300 kPa", "300 кПа"]) },
      { q: t(["10 L idishda 300 K da 4 g geliy va 32 g kislorod bor. Aralashma bosimi va o‘rtacha molyar massasi?", "A 10 L vessel at 300 K holds 4 g of helium and 32 g of oxygen. Find the mixture's pressure and mean molar mass.", "В сосуде 10 л при 300 К находятся 4 г гелия и 32 г кислорода. Найдите давление смеси и среднюю молярную массу."]),
        sol: [t(["ν(He) = 1 mol, ν(O₂) = 1 mol.", "ν(He) = 1 mol, ν(O₂) = 1 mol.", "ν(He) = 1 моль, ν(O₂) = 1 моль."]), t(["p = 2 · 8,31 · 300/0,01 = 4,99·10⁵ Pa; har bir parsial bosim 249 kPa.", "p = 2 · 8.31 · 300/0.01 = 4.99·10⁵ Pa; each partial pressure is 249 kPa.", "p = 2 · 8,31 · 300/0,01 = 4,99·10⁵ Па; каждое парциальное давление 249 кПа."]), t(["M = 36/2 = 18 g/mol.", "M = 36/2 = 18 g/mol.", "M = 36/2 = 18 г/моль."])],
        ans: t(["≈ 499 kPa; 18 g/mol", "≈ 499 kPa; 18 g/mol", "≈ 499 кПа; 18 г/моль"]) },
      { q: t(["300 K dagi 2 m³ gaz izobarik ravishda 450 K gacha isitildi. Yangi hajm?", "2 m³ of gas at 300 K is heated isobarically to 450 K. New volume?", "2 м³ газа при 300 К изобарно нагрели до 450 К. Новый объём?"]),
        sol: [t(["V₂ = V₁T₂/T₁ = 2 · 450/300 = 3 m³.", "V₂ = V₁T₂/T₁ = 2 · 450/300 = 3 m³.", "V₂ = V₁T₂/T₁ = 2 · 450/300 = 3 м³."])],
        ans: t(["3 m³", "3 m³", "3 м³"]) },
    ],
    tips: [t(["Masalada qaysi parametr o‘zgarmasligini birinchi aniqlang.", "First decide which parameter stays constant.", "Сначала определите, какой параметр постоянен."]), t(["Suv chuqurligida bosim p = p₀ + ρgh.", "Pressure at a depth in water is p = p₀ + ρgh.", "Давление на глубине p = p₀ + ρgh."])],
    tasks: [
      { q: t(["20 m chuqurlikdan ko‘tarilgan havo pufagi hajmi sirtda necha marta ortadi (T = const)?", "By what factor does an air bubble rising from 20 m depth grow at the surface (T = const)?", "Во сколько раз увеличится объём пузырька воздуха, поднявшегося с глубины 20 м (T = const)?"]), ans: t(["≈ 2,9 marta", "≈ 2.9 times", "≈ в 2,9 раза"]) },
      { q: t(["27 °C dagi gaz V = const da bosimi 2 marta ortguncha isitildi. Oxirgi harorat?", "A gas at 27 °C is heated at V = const until its pressure doubles. Final temperature?", "Газ при 27 °C нагрели при V = const до удвоения давления. Конечная температура?"]), ans: t(["600 K (327 °C)", "600 K (327 °C)", "600 К (327 °C)"]) },
      { q: t(["Havo hajm bo‘yicha 78 % N₂, 21 % O₂, 1 % Ar. O‘rtacha molyar massa?", "Air is 78 % N₂, 21 % O₂, 1 % Ar by volume. Mean molar mass?", "Воздух по объёму: 78 % N₂, 21 % O₂, 1 % Ar. Средняя молярная масса?"]), ans: t(["≈ 29 g/mol", "≈ 29 g/mol", "≈ 29 г/моль"]) },
      { q: t(["101,3 kPa bosimli havoda kislorodning parsial bosimi?", "Partial pressure of oxygen in air at 101.3 kPa?", "Парциальное давление кислорода в воздухе при 101,3 кПа?"]), ans: t(["≈ 21,3 kPa", "≈ 21.3 kPa", "≈ 21,3 кПа"]) },
    ],
  });

  M.am("A04", {
    title: t(["MKN ning asosiy tenglamasi. Molekulalar tezligi va energiyasi", "The basic equation of kinetic theory. Molecular speeds and energies", "Основное уравнение МКТ. Скорости и энергии молекул"]),
    kind: h2, lectures: lec(5), source: src,
    aim: t(["Gaz bosimini molekulalar harakati orqali hisoblash, o‘rtacha kvadratik tezlik va o‘rtacha kinetik energiyani topish.", "Calculate gas pressure from molecular motion and find the rms speed and mean kinetic energy.", "Рассчитывать давление газа через движение молекул, находить среднюю квадратичную скорость и среднюю кинетическую энергию."]),
    theory: [
      t(["Asosiy tenglama: p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩ = ⅓ρ⟨v²⟩. p = nkT bilan solishtirsak ⟨ε⟩ = (3/2)kT.", "Basic equation: p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩ = ⅓ρ⟨v²⟩. Comparing with p = nkT gives ⟨ε⟩ = (3/2)kT.", "Основное уравнение: p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩ = ⅓ρ⟨v²⟩. Сравнение с p = nkT даёт ⟨ε⟩ = (3/2)kT."]),
      t(["O‘rtacha kvadratik tezlik v_kv = √(3RT/M). U haroratning ildiziga proporsional va molyar massaning ildiziga teskari proporsional.", "The rms speed is v_rms = √(3RT/M), proportional to the square root of temperature and inversely to the square root of molar mass.", "Средняя квадратичная скорость v_кв = √(3RT/M) пропорциональна корню из температуры и обратно пропорциональна корню из молярной массы."]),
    ],
    formulas: [
      { f: "p=\\tfrac13 n m_0\\langle v^{2}\\rangle=\\tfrac23 n\\langle\\varepsilon\\rangle=\\tfrac13\\rho\\langle v^{2}\\rangle", note: t(["MKN asosiy tenglamasi", "basic equation of kinetic theory", "основное уравнение МКТ"]) },
      { f: "\\langle\\varepsilon\\rangle=\\tfrac32 kT", note: t(["ilgarilanma harakat o‘rtacha energiyasi", "mean translational energy", "средняя энергия поступательного движения"]) },
      { f: "v_{kv}=\\sqrt{\\dfrac{3kT}{m_0}}=\\sqrt{\\dfrac{3RT}{M}}=\\sqrt{\\dfrac{3p}{\\rho}}", note: t(["o‘rtacha kvadratik tezlik", "rms speed", "средняя квадратичная скорость"]) },
    ],
    examples: [
      { q: t(["27 °C da azot molekulalarining o‘rtacha kvadratik tezligi?", "rms speed of nitrogen molecules at 27 °C?", "Средняя квадратичная скорость молекул азота при 27 °C?"]),
        sol: [t(["v = √(3 · 8,31 · 300/0,028) = √(2,67·10⁵) = 517 m/s.", "v = √(3 · 8.31 · 300/0.028) = √(2.67·10⁵) = 517 m/s.", "v = √(3 · 8,31 · 300/0,028) = √(2,67·10⁵) = 517 м/с."])],
        ans: t(["≈ 517 m/s", "≈ 517 m/s", "≈ 517 м/с"]) },
      { q: t(["37 °C da molekula ilgarilanma harakatining o‘rtacha kinetik energiyasi?", "Mean translational kinetic energy of a molecule at 37 °C?", "Средняя кинетическая энергия поступательного движения молекулы при 37 °C?"]),
        sol: [t(["⟨ε⟩ = 1,5 · 1,38·10⁻²³ · 310 = 6,42·10⁻²¹ J.", "⟨ε⟩ = 1.5 · 1.38·10⁻²³ · 310 = 6.42·10⁻²¹ J.", "⟨ε⟩ = 1,5 · 1,38·10⁻²³ · 310 = 6,42·10⁻²¹ Дж."])],
        ans: t(["6,4·10⁻²¹ J", "6.4·10⁻²¹ J", "6,4·10⁻²¹ Дж"]) },
      { q: t(["Azot konsentratsiyasi 3·10²⁵ m⁻³, v_kv = 500 m/s. Bosim?", "Nitrogen has concentration 3·10²⁵ m⁻³ and v_rms = 500 m/s. Pressure?", "Концентрация азота 3·10²⁵ м⁻³, v_кв = 500 м/с. Давление?"]),
        sol: [t(["m₀ = 0,028/6,022·10²³ = 4,65·10⁻²⁶ kg.", "m₀ = 0.028/6.022·10²³ = 4.65·10⁻²⁶ kg.", "m₀ = 0,028/6,022·10²³ = 4,65·10⁻²⁶ кг."]), t(["p = ⅓ · 3·10²⁵ · 4,65·10⁻²⁶ · 2,5·10⁵ = 1,16·10⁵ Pa.", "p = ⅓ · 3·10²⁵ · 4.65·10⁻²⁶ · 2.5·10⁵ = 1.16·10⁵ Pa.", "p = ⅓ · 3·10²⁵ · 4,65·10⁻²⁶ · 2,5·10⁵ = 1,16·10⁵ Па."])],
        ans: t(["≈ 116 kPa", "≈ 116 kPa", "≈ 116 кПа"]) },
    ],
    tips: [t(["⟨ε⟩ faqat haroratga bog‘liq — gaz turiga bog‘liq emas.", "⟨ε⟩ depends only on temperature, not on the kind of gas.", "⟨ε⟩ зависит только от температуры, а не от рода газа."]), t(["v_kv ni tovush tezligi bilan solishtirib, natijani tekshiring (yuzlab m/s).", "Check v_rms against the speed of sound (hundreds of m/s).", "Проверяйте v_кв сравнением со скоростью звука (сотни м/с)."])],
    tasks: [
      { q: t(["Qanday haroratda kislorod molekulalarining v_kv = 600 m/s bo‘ladi?", "At what temperature is v_rms of oxygen molecules 600 m/s?", "При какой температуре v_кв молекул кислорода равна 600 м/с?"]), ans: t(["≈ 462 K", "≈ 462 K", "≈ 462 К"]) },
      { q: t(["Bir xil T da vodorod va kislorod v_kv nisbati?", "Ratio of v_rms of hydrogen to oxygen at the same T?", "Отношение v_кв водорода и кислорода при одной T?"]), ans: t(["4", "4", "4"]) },
      { q: t(["300 K da 1 mol gaz molekulalarining ilgarilanma harakat energiyasi?", "Translational energy of 1 mol of gas molecules at 300 K?", "Энергия поступательного движения молекул 1 моля газа при 300 К?"]), ans: t(["≈ 3,74 kJ", "≈ 3.74 kJ", "≈ 3,74 кДж"]) },
      { q: t(["p = 100 kPa da v_kv = 480 m/s bo‘lgan gaz zichligi?", "Density of a gas with v_rms = 480 m/s at p = 100 kPa?", "Плотность газа с v_кв = 480 м/с при p = 100 кПа?"]), ans: t(["≈ 1,30 kg/m³", "≈ 1.30 kg/m³", "≈ 1,30 кг/м³"]) },
    ],
  });

  M.am("A05", {
    title: t(["Maksvell taqsimoti. Xarakterli tezliklar", "The Maxwell distribution. Characteristic speeds", "Распределение Максвелла. Характерные скорости"]),
    kind: h2, lectures: lec(7, 8), source: src,
    aim: t(["Maksvell taqsimotidan foydalanib xarakterli tezliklarni va berilgan oraliqdagi molekulalar ulushini hisoblash.", "Use the Maxwell distribution to compute characteristic speeds and the fraction of molecules in a given range.", "С помощью распределения Максвелла вычислять характерные скорости и долю молекул в заданном интервале."]),
    theory: [
      t(["f(v) = 4π(m₀/2πkT)^(3/2)v²e^(−m₀v²/2kT). Nisbiy tezlik u = v/v_eh kiritilsa: f(u) = (4/√π)u²e^(−u²) — barcha gazlar uchun universal.", "f(v) = 4π(m₀/2πkT)^(3/2)v²e^(−m₀v²/2kT). In terms of the relative speed u = v/v_p: f(u) = (4/√π)u²e^(−u²), universal for all gases.", "f(v) = 4π(m₀/2πkT)^(3/2)v²e^(−m₀v²/2kT). Через относительную скорость u = v/v_в: f(u) = (4/√π)u²e^(−u²) — универсально для всех газов."]),
      t(["Kichik oraliq Δu uchun ulush ΔN/N ≈ f(u)Δu. Xarakterli tezliklar: v_eh = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_kv = √(3RT/M).", "For a small interval Δu the fraction is ΔN/N ≈ f(u)Δu. Characteristic speeds: v_p = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_rms = √(3RT/M).", "Для малого интервала Δu доля ΔN/N ≈ f(u)Δu. Характерные скорости: v_в = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_кв = √(3RT/M)."]),
    ],
    formulas: [
      { f: "\\dfrac{\\Delta N}{N}=\\dfrac{4}{\\sqrt\\pi}\\,u^{2}e^{-u^{2}}\\,\\Delta u,\\qquad u=\\dfrac{v}{v_{eh}}", note: t(["nisbiy tezliklarda Maksvell taqsimoti", "Maxwell distribution in relative speeds", "распределение Максвелла в относительных скоростях"]) },
      { f: "v_{eh}=\\sqrt{\\dfrac{2RT}{M}},\\quad \\langle v\\rangle=\\sqrt{\\dfrac{8RT}{\\pi M}},\\quad v_{kv}=\\sqrt{\\dfrac{3RT}{M}}", note: t(["xarakterli tezliklar", "characteristic speeds", "характерные скорости"]) },
    ],
    examples: [
      { q: t(["300 K da azot uchun uchala xarakterli tezlikni toping.", "Find all three characteristic speeds for nitrogen at 300 K.", "Найдите три характерные скорости для азота при 300 К."]),
        sol: [t(["v_eh = √(2 · 8,31 · 300/0,028) = 422 m/s.", "v_p = √(2 · 8.31 · 300/0.028) = 422 m/s.", "v_в = √(2 · 8,31 · 300/0,028) = 422 м/с."]), t(["⟨v⟩ = 1,128 · 422 = 476 m/s; v_kv = 1,225 · 422 = 517 m/s.", "⟨v⟩ = 1.128 · 422 = 476 m/s; v_rms = 1.225 · 422 = 517 m/s.", "⟨v⟩ = 1,128 · 422 = 476 м/с; v_кв = 1,225 · 422 = 517 м/с."])],
        ans: t(["422; 476; 517 m/s", "422; 476; 517 m/s", "422; 476; 517 м/с"]) },
      { q: t(["Tezligi v_eh dan 1,01·v_eh gacha bo‘lgan molekulalar ulushi?", "What fraction of molecules has speeds between v_p and 1.01·v_p?", "Какая доля молекул имеет скорости от v_в до 1,01·v_в?"]),
        sol: [t(["u = 1, Δu = 0,01: ΔN/N = (4/√π) · e⁻¹ · 0,01 = 2,257 · 0,368 · 0,01 = 0,0083.", "u = 1, Δu = 0.01: ΔN/N = (4/√π) · e⁻¹ · 0.01 = 2.257 · 0.368 · 0.01 = 0.0083.", "u = 1, Δu = 0,01: ΔN/N = (4/√π) · e⁻¹ · 0,01 = 2,257 · 0,368 · 0,01 = 0,0083."])],
        ans: t(["≈ 0,83 %", "≈ 0.83 %", "≈ 0,83 %"]) },
      { q: t(["Qanday haroratda azotning ⟨v⟩ = 500 m/s?", "At what temperature is ⟨v⟩ of nitrogen 500 m/s?", "При какой температуре ⟨v⟩ азота равна 500 м/с?"]),
        sol: [t(["T = πM⟨v⟩²/(8R) = 3,14 · 0,028 · 2,5·10⁵/(8 · 8,31) = 331 K.", "T = πM⟨v⟩²/(8R) = 3.14 · 0.028 · 2.5·10⁵/(8 · 8.31) = 331 K.", "T = πM⟨v⟩²/(8R) = 3,14 · 0,028 · 2,5·10⁵/(8 · 8,31) = 331 К."])],
        ans: t(["≈ 331 K", "≈ 331 K", "≈ 331 К"]) },
    ],
    tips: [t(["Nisbat v_eh : ⟨v⟩ : v_kv = 1 : 1,128 : 1,225 ni eslab qoling — hisoblarni tezlashtiradi.", "Remember the ratio v_p : ⟨v⟩ : v_rms = 1 : 1.128 : 1.225; it speeds up calculations.", "Запомните отношение v_в : ⟨v⟩ : v_кв = 1 : 1,128 : 1,225 — оно ускоряет расчёты."]), t(["Ulush formulasi faqat kichik oraliq uchun; katta oraliqda integral kerak.", "The fraction formula holds only for a small interval; a large one needs an integral.", "Формула доли верна лишь для малого интервала; для большого нужен интеграл."])],
    tasks: [
      { q: t(["0 °C da kislorodning eng ehtimolli tezligi?", "Most probable speed of oxygen at 0 °C?", "Наиболее вероятная скорость кислорода при 0 °C?"]), ans: t(["≈ 377 m/s", "≈ 377 m/s", "≈ 377 м/с"]) },
      { q: t(["v_eh 2 marta ortishi uchun harorat necha marta ortishi kerak?", "By what factor must temperature rise for v_p to double?", "Во сколько раз нужно повысить температуру, чтобы v_в удвоилась?"]), ans: t(["4 marta", "4 times", "в 4 раза"]) },
      { q: t(["300 K da geliyning o‘rtacha arifmetik tezligi?", "Mean speed of helium at 300 K?", "Средняя арифметическая скорость гелия при 300 К?"]), ans: t(["≈ 1260 m/s", "≈ 1260 m/s", "≈ 1260 м/с"]) },
      { q: t(["Tezligi 0,99·v_eh dan 1,01·v_eh gacha bo‘lgan molekulalar ulushi?", "Fraction of molecules with speeds from 0.99·v_p to 1.01·v_p?", "Доля молекул со скоростями от 0,99·v_в до 1,01·v_в?"]), ans: t(["≈ 1,7 %", "≈ 1.7 %", "≈ 1,7 %"]) },
    ],
  });

  M.am("A06", {
    title: t(["Barometrik formula va Bolsman taqsimoti", "The barometric formula and the Boltzmann distribution", "Барометрическая формула и распределение Больцмана"]),
    kind: h2, lectures: lec(9), source: src,
    aim: t(["Atmosfera bosimining balandlikka bog‘liqligini va potensial maydondagi zarralar taqsimotini hisoblash.", "Calculate how atmospheric pressure depends on height and how particles are distributed in a potential field.", "Рассчитывать зависимость атмосферного давления от высоты и распределение частиц в потенциальном поле."]),
    theory: [
      t(["Izotermik atmosferada p = p₀e^(−Mgh/RT), n = n₀e^(−m₀gh/kT). Balandlik shkalasi H = RT/(Mg): havo uchun ≈ 8 km.", "In an isothermal atmosphere p = p₀e^(−Mgh/RT), n = n₀e^(−m₀gh/kT). The scale height H = RT/(Mg) is ≈ 8 km for air.", "В изотермической атмосфере p = p₀e^(−Mgh/RT), n = n₀e^(−m₀gh/kT). Шкала высот H = RT/(Mg) для воздуха ≈ 8 км."]),
      t(["Umumiy Bolsman taqsimoti: n = n₀e^(−E_p/kT). Suyuqlikdagi zarralar uchun Arximed kuchi hisobga olinadi: m′ = V(ρ − ρ_s).", "The general Boltzmann distribution is n = n₀e^(−E_p/kT). For particles in a liquid buoyancy is included: m′ = V(ρ − ρ_l).", "Общее распределение Больцмана: n = n₀e^(−E_p/kT). Для частиц в жидкости учитывают силу Архимеда: m′ = V(ρ − ρж)."]),
    ],
    formulas: [
      { f: "p=p_0\\,e^{-\\frac{Mgh}{RT}},\\qquad h=\\dfrac{RT}{Mg}\\ln\\dfrac{p_0}{p}", note: t(["barometrik formula va balandlikni o‘lchash", "barometric formula and measuring height", "барометрическая формула и измерение высоты"]) },
      { f: "n=n_0\\,e^{-E_p/kT}", note: t(["Bolsman taqsimoti", "Boltzmann distribution", "распределение Больцмана"]) },
    ],
    examples: [
      { q: t(["5 km balandlikdagi bosimni toping (T = 273 K, p₀ = 101,3 kPa).", "Find the pressure at 5 km (T = 273 K, p₀ = 101.3 kPa).", "Найдите давление на высоте 5 км (T = 273 К, p₀ = 101,3 кПа)."]),
        sol: [t(["Mgh/(RT) = 0,029 · 9,81 · 5000/(8,31 · 273) = 0,627.", "Mgh/(RT) = 0.029 · 9.81 · 5000/(8.31 · 273) = 0.627.", "Mgh/(RT) = 0,029 · 9,81 · 5000/(8,31 · 273) = 0,627."]), t(["p = 101,3 · e^(−0,627) = 54 kPa.", "p = 101.3 · e^(−0.627) = 54 kPa.", "p = 101,3 · e^(−0,627) = 54 кПа."])],
        ans: t(["≈ 54 kPa", "≈ 54 kPa", "≈ 54 кПа"]) },
      { q: t(["Qanday balandlikda bosim ikki marta kamayadi (273 K)?", "At what height does pressure halve (273 K)?", "На какой высоте давление уменьшается вдвое (273 К)?"]),
        sol: [t(["h = RT ln2/(Mg) = 8,31 · 273 · 0,693/(0,029 · 9,81) = 5,5 km.", "h = RT ln2/(Mg) = 8.31 · 273 · 0.693/(0.029 · 9.81) = 5.5 km.", "h = RT ln2/(Mg) = 8,31 · 273 · 0,693/(0,029 · 9,81) = 5,5 км."])],
        ans: t(["≈ 5,5 km", "≈ 5.5 km", "≈ 5,5 км"]) },
      { q: t(["Perren tajribasida zarrachaning samarali massasi m′ = 6,7·10⁻¹⁸ kg, T = 290 K. Balandlik farqi 60 µm bo‘lgan qatlamlardagi konsentratsiyalar nisbati?", "In Perrin's experiment the effective particle mass is m′ = 6.7·10⁻¹⁸ kg at T = 290 K. Ratio of concentrations in layers 60 µm apart?", "В опыте Перрена эффективная масса частицы m′ = 6,7·10⁻¹⁸ кг, T = 290 К. Отношение концентраций в слоях, разнесённых на 60 мкм?"]),
        sol: [t(["m′gΔh = 6,7·10⁻¹⁸ · 9,81 · 6·10⁻⁵ = 3,94·10⁻²¹ J; kT = 4,0·10⁻²¹ J.", "m′gΔh = 6.7·10⁻¹⁸ · 9.81 · 6·10⁻⁵ = 3.94·10⁻²¹ J; kT = 4.0·10⁻²¹ J.", "m′gΔh = 6,7·10⁻¹⁸ · 9,81 · 6·10⁻⁵ = 3,94·10⁻²¹ Дж; kT = 4,0·10⁻²¹ Дж."]), t(["n₁/n₂ = e^0,985 ≈ 2,7.", "n₁/n₂ = e^0.985 ≈ 2.7.", "n₁/n₂ = e^0,985 ≈ 2,7."])],
        ans: t(["≈ 2,7", "≈ 2.7", "≈ 2,7"]) },
    ],
    tips: [t(["Eksponenta ko‘rsatkichi o‘lchamsiz bo‘lishini tekshiring.", "Check that the exponent is dimensionless.", "Проверяйте безразмерность показателя экспоненты."]), t(["Barometrik formula izotermik atmosfera uchun; real atmosferada harorat balandlik bilan kamayadi.", "The barometric formula assumes an isothermal atmosphere; in reality temperature falls with height.", "Барометрическая формула — для изотермической атмосферы; в реальной температура падает с высотой."])],
    tasks: [
      { q: t(["Everest cho‘qqisida (8850 m, T ≈ 250 K) bosim?", "Pressure at the top of Everest (8850 m, T ≈ 250 K)?", "Давление на вершине Эвереста (8850 м, T ≈ 250 К)?"]), ans: t(["≈ 30 kPa", "≈ 30 kPa", "≈ 30 кПа"]) },
      { q: t(["Tog‘ etagida barometr 100 kPa, cho‘qqida 90 kPa (T = 280 K). Tog‘ balandligi?", "A barometer reads 100 kPa at the foot and 90 kPa at the top (T = 280 K). Height of the mountain?", "У подножия барометр показывает 100 кПа, на вершине 90 кПа (T = 280 К). Высота горы?"]), ans: t(["≈ 860 m", "≈ 860 m", "≈ 860 м"]) },
      { q: t(["300 K da vodorod konsentratsiyasi qanday balandlikda 2 marta kamayadi?", "At what height does hydrogen concentration halve at 300 K?", "На какой высоте концентрация водорода уменьшится вдвое при 300 К?"]), ans: t(["≈ 88 km", "≈ 88 km", "≈ 88 км"]) },
      { q: t(["1 km balandlikda (T = 290 K) havo konsentratsiyasi dengiz sathidagining qancha qismi?", "What fraction of the sea-level air concentration remains at 1 km (T = 290 K)?", "Какую долю от концентрации у уровня моря составляет концентрация воздуха на высоте 1 км (T = 290 К)?"]), ans: t(["≈ 0,89", "≈ 0.89", "≈ 0,89"]) },
    ],
  });

  M.am("A07", {
    title: t(["O‘rtacha erkin yugurish yo‘li va to‘qnashishlar soni", "Mean free path and collision frequency", "Длина свободного пробега и число столкновений"]),
    kind: h2, lectures: lec(14), source: src,
    aim: t(["Effektiv diametr, erkin yugurish yo‘li va to‘qnashishlar sonini hisoblash; vakuum darajasini baholash.", "Calculate effective diameter, mean free path and collision rate; judge the degree of vacuum.", "Вычислять эффективный диаметр, длину свободного пробега и число столкновений; оценивать степень вакуума."]),
    theory: [
      t(["λ = 1/(√2πd²n) = kT/(√2πd²p), z = ⟨v⟩/λ. Erkin yugurish yo‘li bosimga teskari proporsional va n = const da haroratga bog‘liq emas.", "λ = 1/(√2πd²n) = kT/(√2πd²p), z = ⟨v⟩/λ. The free path is inversely proportional to pressure and at n = const does not depend on temperature.", "λ = 1/(√2πd²n) = kT/(√2πd²p), z = ⟨v⟩/λ. Длина пробега обратно пропорциональна давлению и при n = const не зависит от температуры."]),
      t(["Agar λ idish o‘lchamidan katta bo‘lsa, yuqori vakuum: molekulalar asosan devorlar bilan to‘qnashadi.", "If λ exceeds the vessel size, the vacuum is high: molecules collide mainly with the walls.", "Если λ больше размеров сосуда, вакуум высокий: молекулы сталкиваются в основном со стенками."]),
    ],
    formulas: [
      { f: "\\lambda=\\dfrac{kT}{\\sqrt2\\,\\pi d^{2}p}", note: t(["erkin yugurish yo‘li", "mean free path", "длина свободного пробега"]) },
      { f: "z=\\sqrt2\\,\\pi d^{2}n\\langle v\\rangle=\\dfrac{\\langle v\\rangle}{\\lambda}", note: t(["bir sekunddagi to‘qnashishlar", "collisions per second", "число столкновений в секунду"]) },
    ],
    examples: [
      { q: t(["Normal sharoitda azot uchun λ va z (d = 3,8·10⁻¹⁰ m)?", "λ and z for nitrogen at standard conditions (d = 3.8·10⁻¹⁰ m)?", "λ и z для азота при нормальных условиях (d = 3,8·10⁻¹⁰ м)?"]),
        sol: [t(["λ = 1,38·10⁻²³ · 273/(1,414 · 3,14 · 1,44·10⁻¹⁹ · 101 325) = 5,8·10⁻⁸ m.", "λ = 1.38·10⁻²³ · 273/(1.414 · 3.14 · 1.44·10⁻¹⁹ · 101 325) = 5.8·10⁻⁸ m.", "λ = 1,38·10⁻²³ · 273/(1,414 · 3,14 · 1,44·10⁻¹⁹ · 101 325) = 5,8·10⁻⁸ м."]), t(["⟨v⟩ = √(8RT/πM) = 454 m/s; z = 454/5,8·10⁻⁸ = 7,8·10⁹ s⁻¹.", "⟨v⟩ = √(8RT/πM) = 454 m/s; z = 454/5.8·10⁻⁸ = 7.8·10⁹ s⁻¹.", "⟨v⟩ = √(8RT/πM) = 454 м/с; z = 454/5,8·10⁻⁸ = 7,8·10⁹ с⁻¹."])],
        ans: t(["5,8·10⁻⁸ m; 7,8·10⁹ s⁻¹", "5.8·10⁻⁸ m; 7.8·10⁹ s⁻¹", "5,8·10⁻⁸ м; 7,8·10⁹ с⁻¹"]) },
      { q: t(["Elektron lampada bosim 10⁻³ Pa, T = 300 K. Azot uchun λ?", "In a vacuum tube the pressure is 10⁻³ Pa at 300 K. λ for nitrogen?", "В электронной лампе давление 10⁻³ Па, T = 300 К. λ для азота?"]),
        sol: [t(["λ = 4,14·10⁻²¹/(6,4·10⁻¹⁹ · 10⁻³) ≈ 6,5 m — lampa o‘lchamidan ancha katta: yuqori vakuum.", "λ = 4.14·10⁻²¹/(6.4·10⁻¹⁹ · 10⁻³) ≈ 6.5 m, far larger than the tube: high vacuum.", "λ = 4,14·10⁻²¹/(6,4·10⁻¹⁹ · 10⁻³) ≈ 6,5 м — гораздо больше лампы: высокий вакуум."])],
        ans: t(["≈ 6,5 m", "≈ 6.5 m", "≈ 6,5 м"]) },
    ],
    tips: [t(["d² ni to‘g‘ri hisoblang: (3,8·10⁻¹⁰)² = 1,44·10⁻¹⁹ m².", "Compute d² carefully: (3.8·10⁻¹⁰)² = 1.44·10⁻¹⁹ m².", "Аккуратно вычисляйте d²: (3,8·10⁻¹⁰)² = 1,44·10⁻¹⁹ м²."]), t(["z uchun o‘rtacha arifmetik tezlik ⟨v⟩ olinadi.", "For z use the mean speed ⟨v⟩.", "Для z берётся средняя арифметическая скорость ⟨v⟩."])],
    tasks: [
      { q: t(["Geliy (d = 2,2·10⁻¹⁰ m) uchun 300 K va 100 kPa da λ?", "λ for helium (d = 2.2·10⁻¹⁰ m) at 300 K and 100 kPa?", "λ для гелия (d = 2,2·10⁻¹⁰ м) при 300 К и 100 кПа?"]), ans: t(["≈ 1,9·10⁻⁷ m", "≈ 1.9·10⁻⁷ m", "≈ 1,9·10⁻⁷ м"]) },
      { q: t(["T = const da bosim 10 marta kamaysa λ qanday o‘zgaradi?", "How does λ change if pressure drops tenfold at T = const?", "Как изменится λ при уменьшении давления в 10 раз при T = const?"]), ans: t(["10 marta ortadi", "grows tenfold", "увеличится в 10 раз"]) },
      { q: t(["Yopiq idishda (V = const) harorat 2 marta ortsa λ?", "In a closed vessel (V = const) temperature doubles. What happens to λ?", "В закрытом сосуде (V = const) температура удвоилась. Что с λ?"]), ans: t(["o‘zgarmaydi", "unchanged", "не изменится"]) },
      { q: t(["300 K da havo uchun (d = 3,7·10⁻¹⁰ m) λ = 1 cm bo‘ladigan bosim?", "At what pressure is λ = 1 cm for air (d = 3.7·10⁻¹⁰ m) at 300 K?", "При каком давлении λ = 1 см для воздуха (d = 3,7·10⁻¹⁰ м) при 300 К?"]), ans: t(["≈ 0,7 Pa", "≈ 0.7 Pa", "≈ 0,7 Па"]) },
    ],
  });

  M.am("A08", {
    title: t(["Ko‘chish hodisalari: diffuziya, issiqlik o‘tkazuvchanlik, qovushqoqlik", "Transport phenomena: diffusion, thermal conduction, viscosity", "Явления переноса: диффузия, теплопроводность, вязкость"]),
    kind: h2, lectures: lec(15, 16), source: src,
    aim: t(["Fik, Furye va Nyuton qonunlarini qo‘llash; ko‘chish koeffitsiyentlarini kinetik nazariya bo‘yicha baholash.", "Apply the laws of Fick, Fourier and Newton; estimate transport coefficients from kinetic theory.", "Применять законы Фика, Фурье и Ньютона; оценивать коэффициенты переноса по кинетической теории."]),
    theory: [
      t(["Oqimlar gradiyentga proporsional: j = −D·dn/dx, q = −κ·dT/dx, F/S = −η·du/dz. Kinetik nazariya: D = ⅓⟨v⟩λ, η = ⅓ρ⟨v⟩λ, κ = ηc_V.", "Fluxes are proportional to gradients: j = −D·dn/dx, q = −κ·dT/dx, F/S = −η·du/dz. Kinetic theory: D = ⅓⟨v⟩λ, η = ⅓ρ⟨v⟩λ, κ = ηc_V.", "Потоки пропорциональны градиентам: j = −D·dn/dx, q = −κ·dT/dx, F/S = −η·du/dz. Кинетическая теория: D = ⅓⟨v⟩λ, η = ⅓ρ⟨v⟩λ, κ = ηc_V."]),
      t(["Oddiy kinetik nazariya koeffitsiyentlarni tartib bo‘yicha to‘g‘ri beradi (1,5–2 marta farq bilan). Diffuziya vaqti t ~ x²/(2D).", "Simple kinetic theory gives the coefficients to the right order (within a factor of 1.5–2). Diffusion time is t ~ x²/(2D).", "Простая кинетическая теория даёт коэффициенты по порядку величины верно (с точностью до 1,5–2 раз). Время диффузии t ~ x²/(2D)."]),
    ],
    formulas: [
      { f: "M=-D\\,\\dfrac{d\\rho}{dx}\\,S\\,t,\\qquad Q=-\\kappa\\,\\dfrac{dT}{dx}\\,S\\,t", note: t(["ko‘chgan massa va issiqlik", "mass and heat transferred", "перенесённые масса и теплота"]) },
      { f: "D=\\tfrac13\\langle v\\rangle\\lambda,\\quad \\eta=\\rho D,\\quad \\kappa=\\eta c_V", note: t(["koeffitsiyentlar va ular orasidagi bog‘lanish", "coefficients and their relations", "коэффициенты и связь между ними"]) },
    ],
    examples: [
      { q: t(["Normal sharoitda azot uchun D va η ni baholang (λ = 5,8·10⁻⁸ m, ⟨v⟩ = 454 m/s, ρ = 1,25 kg/m³).", "Estimate D and η for nitrogen at standard conditions (λ = 5.8·10⁻⁸ m, ⟨v⟩ = 454 m/s, ρ = 1.25 kg/m³).", "Оцените D и η для азота при нормальных условиях (λ = 5,8·10⁻⁸ м, ⟨v⟩ = 454 м/с, ρ = 1,25 кг/м³)."]),
        sol: [t(["D = ⅓ · 454 · 5,8·10⁻⁸ = 8,8·10⁻⁶ m²/s.", "D = ⅓ · 454 · 5.8·10⁻⁸ = 8.8·10⁻⁶ m²/s.", "D = ⅓ · 454 · 5,8·10⁻⁸ = 8,8·10⁻⁶ м²/с."]), t(["η = ρD = 1,25 · 8,8·10⁻⁶ = 1,1·10⁻⁵ Pa·s (tajriba: 1,7·10⁻⁵).", "η = ρD = 1.25 · 8.8·10⁻⁶ = 1.1·10⁻⁵ Pa·s (experiment: 1.7·10⁻⁵).", "η = ρD = 1,25 · 8,8·10⁻⁶ = 1,1·10⁻⁵ Па·с (опыт: 1,7·10⁻⁵)."])],
        ans: t(["D ≈ 9·10⁻⁶ m²/s; η ≈ 1,1·10⁻⁵ Pa·s", "D ≈ 9·10⁻⁶ m²/s; η ≈ 1.1·10⁻⁵ Pa·s", "D ≈ 9·10⁻⁶ м²/с; η ≈ 1,1·10⁻⁵ Па·с"]) },
      { q: t(["Qo‘sh oyna: havo qatlami 1 cm, S = 1 m², ΔT = 20 K, κ = 0,026 W/(m·K). Issiqlik oqimi?", "Double glazing: air gap 1 cm, S = 1 m², ΔT = 20 K, κ = 0.026 W/(m·K). Heat flow?", "Двойное окно: воздушный слой 1 см, S = 1 м², ΔT = 20 К, κ = 0,026 Вт/(м·К). Тепловой поток?"]),
        sol: [t(["P = κSΔT/d = 0,026 · 1 · 20/0,01 = 52 W.", "P = κSΔT/d = 0.026 · 1 · 20/0.01 = 52 W.", "P = κSΔT/d = 0,026 · 1 · 20/0,01 = 52 Вт."]), t(["Taqqoslash: 4 mm shisha (κ = 0,8) orqali nazariy 4000 W — havo qatlami juda samarali.", "Compare: through 4 mm of glass (κ = 0.8) theoretically 4000 W, so the air gap is very effective.", "Сравнение: через 4 мм стекла (κ = 0,8) теоретически 4000 Вт — воздушный слой очень эффективен."])],
        ans: t(["52 W", "52 W", "52 Вт"]) },
    ],
    tips: [t(["Gradiyent ishorasi oqim yo‘nalishini ko‘rsatadi; kattalik uchun modul oling.", "The sign of the gradient gives the direction; use the magnitude for size.", "Знак градиента показывает направление; для величины берите модуль."]), t(["Gazlarda η va κ bosimga bog‘liq emas (λ ≪ L bo‘lsa).", "In gases η and κ do not depend on pressure (if λ ≪ L).", "В газах η и κ не зависят от давления (если λ ≪ L)."])],
    tasks: [
      { q: t(["D = 10⁻⁵ m²/s, dρ/dx = 0,5 kg/m⁴, S = 100 cm², t = 100 s. Ko‘chgan massa?", "D = 10⁻⁵ m²/s, dρ/dx = 0.5 kg/m⁴, S = 100 cm², t = 100 s. Mass transferred?", "D = 10⁻⁵ м²/с, dρ/dx = 0,5 кг/м⁴, S = 100 см², t = 100 с. Перенесённая масса?"]), ans: t(["5 mg", "5 mg", "5 мг"]) },
      { q: t(["Havo uchun η = 1,8·10⁻⁵ Pa·s, ρ = 1,2 kg/m³. D = ?", "For air η = 1.8·10⁻⁵ Pa·s, ρ = 1.2 kg/m³. Find D.", "Для воздуха η = 1,8·10⁻⁵ Па·с, ρ = 1,2 кг/м³. Найдите D."]), ans: t(["1,5·10⁻⁵ m²/s", "1.5·10⁻⁵ m²/s", "1,5·10⁻⁵ м²/с"]) },
      { q: t(["Mis sterjen: κ = 400 W/(m·K), S = 1 cm², l = 0,5 m, ΔT = 100 K. 1 daqiqada o‘tgan issiqlik?", "Copper rod: κ = 400 W/(m·K), S = 1 cm², l = 0.5 m, ΔT = 100 K. Heat in 1 min?", "Медный стержень: κ = 400 Вт/(м·К), S = 1 см², l = 0,5 м, ΔT = 100 К. Теплота за 1 мин?"]), ans: t(["480 J", "480 J", "480 Дж"]) },
      { q: t(["Suvda (D = 10⁻⁹ m²/s) modda 1 cm ga taxminan qancha vaqtda diffuziyalanadi?", "Roughly how long does a substance take to diffuse 1 cm in water (D = 10⁻⁹ m²/s)?", "За какое время примерно вещество продиффундирует на 1 см в воде (D = 10⁻⁹ м²/с)?"]), ans: t(["≈ 14 soat", "≈ 14 hours", "≈ 14 часов"]) },
    ],
  });
})(window.MOL);

/* ==== P09_15.js ==== */
/* Molekulyar fizika — amaliy mashg'ulotlar 9–15 */
(function (M) {
  const t = M.L3, h2 = M.amH, lec = M.amLec, src = M.amSrc;

  M.am("A09", {
    title: t(["Ichki energiya va issiqlik sig‘imi", "Internal energy and heat capacity", "Внутренняя энергия и теплоёмкость"]),
    kind: h2, lectures: lec(10, 12), source: src,
    aim: t(["Erkinlik darajalari bo‘yicha ichki energiya, molyar va solishtirma issiqlik sig‘imlari hamda γ ni hisoblash.", "Calculate internal energy from degrees of freedom, molar and specific heat capacities, and γ.", "Вычислять внутреннюю энергию по степеням свободы, молярные и удельные теплоёмкости и γ."]),
    theory: [
      t(["U = (i/2)νRT; C_V = (i/2)R, C_p = C_V + R, γ = (i + 2)/i. Solishtirma: c = C/M.", "U = (i/2)νRT; C_V = (i/2)R, C_p = C_V + R, γ = (i + 2)/i. Specific: c = C/M.", "U = (i/2)νRT; C_V = (i/2)R, C_p = C_V + R, γ = (i + 2)/i. Удельная: c = C/M."]),
      t(["Aralashma uchun C_V = Σνᵢ C_Vᵢ/Σνᵢ. Xonadagi havo ichki energiyasi U = (i/2)pV — p va V o‘zgarmasa, haroratga bog‘liq emas.", "For a mixture C_V = Σνᵢ C_Vᵢ/Σνᵢ. The internal energy of air in a room is U = (i/2)pV, so at fixed p and V it does not depend on temperature.", "Для смеси C_V = Σνᵢ C_Vᵢ/Σνᵢ. Внутренняя энергия воздуха в комнате U = (i/2)pV — при неизменных p и V не зависит от температуры."]),
    ],
    formulas: [
      { f: "U=\\dfrac{i}{2}\\nu RT=\\dfrac{i}{2}pV", note: t(["ideal gaz ichki energiyasi", "internal energy of an ideal gas", "внутренняя энергия идеального газа"]) },
      { f: "c_V=\\dfrac{i}{2}\\dfrac{R}{M},\\qquad c_p=\\dfrac{i+2}{2}\\dfrac{R}{M},\\qquad \\gamma=\\dfrac{i+2}{i}", note: t(["solishtirma issiqlik sig‘imlari", "specific heat capacities", "удельные теплоёмкости"]) },
      { f: "v_s=\\sqrt{\\dfrac{\\gamma RT}{M}}", note: t(["gazda tovush tezligi", "speed of sound in a gas", "скорость звука в газе"]) },
    ],
    examples: [
      { q: t(["Kislorodning c_V va c_p ni toping.", "Find c_V and c_p for oxygen.", "Найдите c_V и c_p кислорода."]),
        sol: [t(["i = 5: c_V = 2,5 · 8,31/0,032 = 649 J/(kg·K).", "i = 5: c_V = 2.5 · 8.31/0.032 = 649 J/(kg·K).", "i = 5: c_V = 2,5 · 8,31/0,032 = 649 Дж/(кг·К)."]), t(["c_p = 3,5 · 8,31/0,032 = 909 J/(kg·K).", "c_p = 3.5 · 8.31/0.032 = 909 J/(kg·K).", "c_p = 3,5 · 8,31/0,032 = 909 Дж/(кг·К)."])],
        ans: t(["649 va 909 J/(kg·K)", "649 and 909 J/(kg·K)", "649 и 909 Дж/(кг·К)"]) },
      { q: t(["60 m³ xonadagi havoning (p = 100 kPa) ichki energiyasi?", "Internal energy of the air in a 60 m³ room (p = 100 kPa)?", "Внутренняя энергия воздуха в комнате 60 м³ (p = 100 кПа)?"]),
        sol: [t(["U = (5/2)pV = 2,5 · 10⁵ · 60 = 1,5·10⁷ J.", "U = (5/2)pV = 2.5 · 10⁵ · 60 = 1.5·10⁷ J.", "U = (5/2)pV = 2,5 · 10⁵ · 60 = 1,5·10⁷ Дж."]), t(["Isitganda havo tashqariga chiqadi, U o‘zgarmaydi!", "When heated, air escapes outside, so U stays the same!", "При нагревании воздух уходит наружу, и U не меняется!"])],
        ans: t(["15 MJ", "15 MJ", "15 МДж"]) },
      { q: t(["1 mol geliy va 1 mol azot aralashmasi uchun γ?", "γ for a mixture of 1 mol of helium and 1 mol of nitrogen?", "γ для смеси 1 моля гелия и 1 моля азота?"]),
        sol: [t(["C_V = (1,5R + 2,5R)/2 = 2R; C_p = 3R.", "C_V = (1.5R + 2.5R)/2 = 2R; C_p = 3R.", "C_V = (1,5R + 2,5R)/2 = 2R; C_p = 3R."]), t(["γ = 3R/2R = 1,5.", "γ = 3R/2R = 1.5.", "γ = 3R/2R = 1,5."])],
        ans: t(["1,5", "1.5", "1,5"]) },
    ],
    tips: [t(["Ikki atomli gazlar (havo, N₂, O₂, H₂) uchun xona haroratida i = 5.", "For diatomic gases (air, N₂, O₂, H₂) at room temperature i = 5.", "Для двухатомных газов (воздух, N₂, O₂, H₂) при комнатной температуре i = 5."]), t(["Molyar va solishtirma issiqlik sig‘imini adashtirmang.", "Do not confuse molar and specific heat capacities.", "Не путайте молярную и удельную теплоёмкости."])],
    tasks: [
      { q: t(["CO₂ (i = 6) uchun γ?", "γ for CO₂ (i = 6)?", "γ для CO₂ (i = 6)?"]), ans: t(["≈ 1,33", "≈ 1.33", "≈ 1,33"]) },
      { q: t(["1 kg havoni V = const da 10 K ga isitish uchun issiqlik?", "Heat to warm 1 kg of air by 10 K at V = const?", "Теплота для нагревания 1 кг воздуха на 10 К при V = const?"]), ans: t(["≈ 7,2 kJ", "≈ 7.2 kJ", "≈ 7,2 кДж"]) },
      { q: t(["Gaz uchun c_V = 3116 J/(kg·K), i = 3. Qaysi gaz?", "A gas has c_V = 3116 J/(kg·K) and i = 3. Which gas?", "У газа c_V = 3116 Дж/(кг·К), i = 3. Какой это газ?"]), ans: t(["geliy (M = 4 g/mol)", "helium (M = 4 g/mol)", "гелий (M = 4 г/моль)"]) },
      { q: t(["300 K da havoda tovush tezligi?", "Speed of sound in air at 300 K?", "Скорость звука в воздухе при 300 К?"]), ans: t(["≈ 347 m/s", "≈ 347 m/s", "≈ 347 м/с"]) },
    ],
  });

  M.am("A10", {
    title: t(["Termodinamikaning birinchi qonuni. Izojarayonlarda ish va issiqlik", "The first law. Work and heat in isoprocesses", "Первое начало. Работа и теплота в изопроцессах"]),
    kind: h2, lectures: lec(11, 13), source: src,
    aim: t(["Izoxorik, izobarik va izotermik jarayonlarda Q, A va ΔU ni hisoblash.", "Calculate Q, A and ΔU in isochoric, isobaric and isothermal processes.", "Вычислять Q, A и ΔU в изохорном, изобарном и изотермическом процессах."]),
    theory: [
      t(["Q = ΔU + A, ΔU = νC_VΔT. Izoxora: A = 0; izobara: A = pΔV = νRΔT, Q = νC_pΔT; izoterma: ΔU = 0, Q = A = νRT ln(V₂/V₁).", "Q = ΔU + A, ΔU = νC_VΔT. Isochore: A = 0; isobar: A = pΔV = νRΔT, Q = νC_pΔT; isotherm: ΔU = 0, Q = A = νRT ln(V₂/V₁).", "Q = ΔU + A, ΔU = νC_VΔT. Изохора: A = 0; изобара: A = pΔV = νRΔT, Q = νC_pΔT; изотерма: ΔU = 0, Q = A = νRT ln(V₂/V₁)."]),
      t(["Izobarik jarayonda ikki atomli gaz uchun issiqlikning 2/7 qismi ishga, 5/7 qismi ichki energiyaga ketadi.", "In an isobaric process for a diatomic gas 2/7 of the heat becomes work and 5/7 internal energy.", "В изобарном процессе у двухатомного газа 2/7 теплоты идёт на работу, 5/7 — на внутреннюю энергию."]),
    ],
    formulas: [
      { f: "Q=\\Delta U+A,\\qquad \\Delta U=\\nu C_V\\Delta T", note: t(["birinchi qonun", "first law", "первое начало"]) },
      { f: "A_p=\\nu R\\Delta T,\\qquad A_T=\\nu RT\\ln\\dfrac{V_2}{V_1}", note: t(["izobarik va izotermik ish", "isobaric and isothermal work", "изобарная и изотермическая работа"]) },
    ],
    examples: [
      { q: t(["10 g kislorod izobarik ravishda 20 °C dan 120 °C gacha isitildi. Q, A, ΔU?", "10 g of oxygen is heated isobarically from 20 °C to 120 °C. Find Q, A, ΔU.", "10 г кислорода изобарно нагрели от 20 °C до 120 °C. Найдите Q, A, ΔU."]),
        sol: [t(["ν = 10/32 = 0,3125 mol; A = νRΔT = 0,3125 · 8,31 · 100 = 260 J.", "ν = 10/32 = 0.3125 mol; A = νRΔT = 0.3125 · 8.31 · 100 = 260 J.", "ν = 10/32 = 0,3125 моль; A = νRΔT = 0,3125 · 8,31 · 100 = 260 Дж."]), t(["ΔU = 2,5 · 260 = 650 J; Q = 910 J.", "ΔU = 2.5 · 260 = 650 J; Q = 910 J.", "ΔU = 2,5 · 260 = 650 Дж; Q = 910 Дж."])],
        ans: t(["Q ≈ 910 J, A ≈ 260 J, ΔU ≈ 650 J", "Q ≈ 910 J, A ≈ 260 J, ΔU ≈ 650 J", "Q ≈ 910 Дж, A ≈ 260 Дж, ΔU ≈ 650 Дж"]) },
      { q: t(["1 mol gaz 300 K da izotermik ravishda 10 L dan 5 L gacha siqildi. A va Q?", "1 mol of gas is compressed isothermally at 300 K from 10 L to 5 L. Find A and Q.", "1 моль газа изотермически сжали при 300 К от 10 л до 5 л. Найдите A и Q."]),
        sol: [t(["A = RT ln(V₂/V₁) = 8,31 · 300 · ln 0,5 = −1729 J.", "A = RT ln(V₂/V₁) = 8.31 · 300 · ln 0.5 = −1729 J.", "A = RT ln(V₂/V₁) = 8,31 · 300 · ln 0,5 = −1729 Дж."]), t(["Q = A = −1729 J — gaz issiqlik beradi.", "Q = A = −1729 J: the gas gives off heat.", "Q = A = −1729 Дж — газ отдаёт теплоту."])],
        ans: t(["A = Q ≈ −1,73 kJ", "A = Q ≈ −1.73 kJ", "A = Q ≈ −1,73 кДж"]) },
      { q: t(["5 L ballondagi azot bosimi 100 kPa dan 300 kPa gacha oshirildi (V = const). Q?", "The pressure of nitrogen in a 5 L cylinder rises from 100 to 300 kPa (V = const). Find Q.", "Давление азота в баллоне 5 л повысили от 100 до 300 кПа (V = const). Найдите Q."]),
        sol: [t(["Q = ΔU = (5/2)VΔp = 2,5 · 5·10⁻³ · 2·10⁵ = 2500 J.", "Q = ΔU = (5/2)VΔp = 2.5 · 5·10⁻³ · 2·10⁵ = 2500 J.", "Q = ΔU = (5/2)VΔp = 2,5 · 5·10⁻³ · 2·10⁵ = 2500 Дж."])],
        ans: t(["2,5 kJ", "2.5 kJ", "2,5 кДж"]) },
    ],
    tips: [t(["Ishoralarga e’tibor bering: gaz issiqlik bersa Q < 0, ustida ish bajarilsa A < 0.", "Watch the signs: Q < 0 if the gas gives off heat, A < 0 if work is done on it.", "Следите за знаками: Q < 0, если газ отдаёт теплоту, A < 0, если над ним совершают работу."]), t(["ΔU faqat ΔT ga bog‘liq — istalgan jarayonda νC_VΔT.", "ΔU depends only on ΔT: νC_VΔT in any process.", "ΔU зависит только от ΔT — в любом процессе νC_VΔT."])],
    tasks: [
      { q: t(["1 mol gaz izobarik ravishda 1 K ga isitilganda bajarilgan ish?", "Work done when 1 mol of gas is heated isobarically by 1 K?", "Работа при изобарном нагревании 1 моля газа на 1 К?"]), ans: t(["8,31 J", "8.31 J", "8,31 Дж"]) },
      { q: t(["4 g geliy izobarik ravishda 100 K ga isitildi. Q?", "4 g of helium is heated isobarically by 100 K. Find Q.", "4 г гелия изобарно нагрели на 100 К. Найдите Q."]), ans: t(["≈ 2,08 kJ", "≈ 2.08 kJ", "≈ 2,08 кДж"]) },
      { q: t(["Havoga izobarik ravishda 7 kJ issiqlik berildi. A va ΔU?", "7 kJ of heat is given to air isobarically. Find A and ΔU.", "Воздуху изобарно сообщили 7 кДж теплоты. Найдите A и ΔU."]), ans: t(["A = 2 kJ, ΔU = 5 kJ", "A = 2 kJ, ΔU = 5 kJ", "A = 2 кДж, ΔU = 5 кДж"]) },
      { q: t(["2 mol gaz 400 K da izotermik ravishda hajmini 2 marta oshirdi. A?", "2 mol of gas doubles its volume isothermally at 400 K. Find A.", "2 моля газа изотермически увеличили объём вдвое при 400 К. Найдите A."]), ans: t(["≈ 4,6 kJ", "≈ 4.6 kJ", "≈ 4,6 кДж"]) },
    ],
  });

  M.am("A11", {
    title: t(["Adiabatik va politropik jarayonlar", "Adiabatic and polytropic processes", "Адиабатный и политропный процессы"]),
    kind: h2, lectures: lec(13), source: src,
    aim: t(["Puasson tenglamalari yordamida adiabatik jarayon parametrlarini va ishini, politropik jarayon issiqlik sig‘imini hisoblash.", "Use Poisson's equations to find parameters and work in adiabatic processes and the heat capacity of polytropic ones.", "По уравнениям Пуассона находить параметры и работу адиабатного процесса и теплоёмкость политропного."]),
    theory: [
      t(["Adiabata: pV^γ = const, TV^(γ−1) = const, T^γ p^(1−γ) = const. Ish A = −ΔU = νC_V(T₁ − T₂) = (p₁V₁ − p₂V₂)/(γ − 1).", "Adiabat: pV^γ = const, TV^(γ−1) = const, T^γ p^(1−γ) = const. Work A = −ΔU = νC_V(T₁ − T₂) = (p₁V₁ − p₂V₂)/(γ − 1).", "Адиабата: pV^γ = const, TV^(γ−1) = const, T^γ p^(1−γ) = const. Работа A = −ΔU = νC_V(T₁ − T₂) = (p₁V₁ − p₂V₂)/(γ − 1)."]),
      t(["Politropa pVⁿ = const, issiqlik sig‘imi C = C_V(n − γ)/(n − 1). 1 < n < γ bo‘lsa C < 0: gaz issiqlik olsa ham soviydi.", "Polytrope pVⁿ = const with heat capacity C = C_V(n − γ)/(n − 1). For 1 < n < γ, C < 0: the gas cools even though it receives heat.", "Политропа pVⁿ = const, теплоёмкость C = C_V(n − γ)/(n − 1). При 1 < n < γ C < 0: газ охлаждается, хотя получает теплоту."]),
    ],
    formulas: [
      { f: "pV^{\\gamma}=\\text{const},\\quad TV^{\\gamma-1}=\\text{const},\\quad T_2=T_1\\left(\\dfrac{p_2}{p_1}\\right)^{\\frac{\\gamma-1}{\\gamma}}", note: t(["Puasson tenglamalari", "Poisson's equations", "уравнения Пуассона"]) },
      { f: "A=\\nu C_V(T_1-T_2)=\\dfrac{p_1V_1-p_2V_2}{\\gamma-1}", note: t(["adiabatik ish", "adiabatic work", "работа при адиабатном процессе"]) },
      { f: "C=C_V\\,\\dfrac{n-\\gamma}{n-1}", note: t(["politropik issiqlik sig‘imi", "polytropic heat capacity", "политропная теплоёмкость"]) },
    ],
    examples: [
      { q: t(["100 kPa va 300 K dagi havo adiabatik ravishda 10 marta siqildi. p₂ va T₂?", "Air at 100 kPa and 300 K is compressed adiabatically tenfold. Find p₂ and T₂.", "Воздух при 100 кПа и 300 К адиабатно сжали в 10 раз. Найдите p₂ и T₂."]),
        sol: [t(["p₂ = 100 · 10^1,4 = 2512 kPa.", "p₂ = 100 · 10^1.4 = 2512 kPa.", "p₂ = 100 · 10^1,4 = 2512 кПа."]), t(["T₂ = 300 · 10^0,4 = 754 K.", "T₂ = 300 · 10^0.4 = 754 K.", "T₂ = 300 · 10^0,4 = 754 К."])],
        ans: t(["≈ 2,5 MPa; ≈ 754 K", "≈ 2.5 MPa; ≈ 754 K", "≈ 2,5 МПа; ≈ 754 К"]) },
      { q: t(["1 mol geliy adiabatik kengayib 600 K dan 300 K gacha soviydi. Ish?", "1 mol of helium expands adiabatically and cools from 600 K to 300 K. Work?", "1 моль гелия адиабатно расширяется, охлаждаясь от 600 К до 300 К. Работа?"]),
        sol: [t(["A = νC_VΔT = 1,5 · 8,31 · 300 = 3740 J.", "A = νC_VΔT = 1.5 · 8.31 · 300 = 3740 J.", "A = νC_VΔT = 1,5 · 8,31 · 300 = 3740 Дж."])],
        ans: t(["≈ 3,74 kJ", "≈ 3.74 kJ", "≈ 3,74 кДж"]) },
      { q: t(["Ikki atomli gaz pV^1,2 = const bo‘yicha siqilmoqda. Molyar issiqlik sig‘imi?", "A diatomic gas is compressed following pV^1.2 = const. Molar heat capacity?", "Двухатомный газ сжимают по закону pV^1,2 = const. Молярная теплоёмкость?"]),
        sol: [t(["C = 20,8 · (1,2 − 1,4)/(1,2 − 1) = −20,8 J/(mol·K).", "C = 20.8 · (1.2 − 1.4)/(1.2 − 1) = −20.8 J/(mol·K).", "C = 20,8 · (1,2 − 1,4)/(1,2 − 1) = −20,8 Дж/(моль·К)."]), t(["Siqilishda gaz qiziydi va issiqlik beradi.", "On compression the gas heats up and gives off heat.", "При сжатии газ нагревается и отдаёт теплоту."])],
        ans: t(["−20,8 J/(mol·K)", "−20.8 J/(mol·K)", "−20,8 Дж/(моль·К)"]) },
    ],
    tips: [t(["Adiabata izotermadan tik: bir xil siqishda bosim ko‘proq ortadi.", "An adiabat is steeper than an isotherm: the same compression raises pressure more.", "Адиабата круче изотермы: при одинаковом сжатии давление растёт сильнее."]), t(["Kalkulyatorda darajani ehtiyotkorlik bilan hisoblang: 10^0,4 = 2,512.", "Evaluate powers carefully on the calculator: 10^0.4 = 2.512.", "Аккуратно вычисляйте степени: 10^0,4 = 2,512."])],
    tasks: [
      { q: t(["300 K dagi havo adiabatik ravishda hajmini 2 marta oshirdi. T₂?", "Air at 300 K doubles its volume adiabatically. Find T₂.", "Воздух при 300 К адиабатно увеличил объём вдвое. Найдите T₂."]), ans: t(["≈ 227 K", "≈ 227 K", "≈ 227 К"]) },
      { q: t(["Velosiped nasosida havo tez 100 kPa dan 400 kPa gacha siqildi (T₁ = 300 K). T₂?", "In a bicycle pump air is quickly compressed from 100 to 400 kPa (T₁ = 300 K). Find T₂.", "В велосипедном насосе воздух быстро сжали от 100 до 400 кПа (T₁ = 300 К). Найдите T₂."]), ans: t(["≈ 446 K", "≈ 446 K", "≈ 446 К"]) },
      { q: t(["Shu siqishda 1 mol havo ustida bajarilgan ish?", "Work done on 1 mol of air in that compression?", "Работа над 1 молем воздуха при этом сжатии?"]), ans: t(["≈ 3 kJ", "≈ 3 kJ", "≈ 3 кДж"]) },
      { q: t(["Izobarik jarayon uchun politropa ko‘rsatkichi n?", "Polytropic index n of an isobaric process?", "Показатель политропы n для изобарного процесса?"]), ans: t(["0", "0", "0"]) },
    ],
  });

  M.am("A12", {
    title: t(["Aylanma jarayonlar. Karno sikli. Issiqlik mashinalari", "Cycles. The Carnot cycle. Heat engines", "Круговые процессы. Цикл Карно. Тепловые машины"]),
    kind: h2, lectures: lec(18, 19), source: src,
    aim: t(["Sikl ishini, issiqlik dvigatellari FIK ini, sovitgich va issiqlik nasosi koeffitsiyentlarini hisoblash.", "Calculate the work of a cycle, the efficiency of heat engines, and the coefficients of refrigerators and heat pumps.", "Вычислять работу цикла, КПД тепловых двигателей, коэффициенты холодильников и тепловых насосов."]),
    theory: [
      t(["Sikl ishi = p–V diagrammadagi yuza = Q₁ − Q₂. FIK η = A/Q₁. Karno: η_K = 1 − T₂/T₁ — eng katta mumkin bo‘lgan FIK.", "The work of a cycle = area on the p–V diagram = Q₁ − Q₂. Efficiency η = A/Q₁. Carnot: η_C = 1 − T₂/T₁, the greatest possible.", "Работа цикла = площадь на p–V-диаграмме = Q₁ − Q₂. КПД η = A/Q₁. Карно: η_К = 1 − T₂/T₁ — наибольший возможный."]),
      t(["Ideal sovitgich: ε = T₂/(T₁ − T₂); ideal issiqlik nasosi: φ = T₁/(T₁ − T₂).", "Ideal refrigerator: ε = T₂/(T₁ − T₂); ideal heat pump: φ = T₁/(T₁ − T₂).", "Идеальный холодильник: ε = T₂/(T₁ − T₂); идеальный тепловой насос: φ = T₁/(T₁ − T₂)."]),
    ],
    formulas: [
      { f: "\\eta=\\dfrac{A}{Q_1}=1-\\dfrac{Q_2}{Q_1}\\le 1-\\dfrac{T_2}{T_1}", note: t(["FIK va Karno chegarasi", "efficiency and the Carnot limit", "КПД и предел Карно"]) },
      { f: "\\varepsilon=\\dfrac{T_2}{T_1-T_2},\\qquad \\varphi=\\dfrac{T_1}{T_1-T_2}", note: t(["ideal sovitgich va issiqlik nasosi", "ideal refrigerator and heat pump", "идеальные холодильник и тепловой насос"]) },
    ],
    examples: [
      { q: t(["Karno mashinasi 227 °C va 27 °C orasida ishlaydi, Q₁ = 10 kJ. η, A, Q₂?", "A Carnot engine works between 227 °C and 27 °C with Q₁ = 10 kJ. Find η, A, Q₂.", "Машина Карно работает между 227 °C и 27 °C, Q₁ = 10 кДж. Найдите η, A, Q₂."]),
        sol: [t(["η = 1 − 300/500 = 0,4.", "η = 1 − 300/500 = 0.4.", "η = 1 − 300/500 = 0,4."]), t(["A = 4 kJ, Q₂ = 6 kJ.", "A = 4 kJ, Q₂ = 6 kJ.", "A = 4 кДж, Q₂ = 6 кДж."])],
        ans: t(["40 %; 4 kJ; 6 kJ", "40 %; 4 kJ; 6 kJ", "40 %; 4 кДж; 6 кДж"]) },
      { q: t(["Real dvigatel FIK 30 %, T₁ = 800 K, T₂ = 300 K. U Karno FIK ining qancha qismi?", "A real engine has 30 % efficiency with T₁ = 800 K and T₂ = 300 K. What fraction of the Carnot efficiency is this?", "КПД реального двигателя 30 %, T₁ = 800 К, T₂ = 300 К. Какую долю КПД Карно он составляет?"]),
        sol: [t(["η_K = 1 − 300/800 = 0,625; 0,30/0,625 = 0,48.", "η_C = 1 − 300/800 = 0.625; 0.30/0.625 = 0.48.", "η_К = 1 − 300/800 = 0,625; 0,30/0,625 = 0,48."])],
        ans: t(["≈ 48 %", "≈ 48 %", "≈ 48 %"]) },
      { q: t(["Muzlatgich: kamera −18 °C, xona 25 °C. Ideal sovitish koeffitsiyenti?", "A freezer at −18 °C in a room at 25 °C. Ideal coefficient of performance?", "Морозильник: камера −18 °C, комната 25 °C. Идеальный холодильный коэффициент?"]),
        sol: [t(["ε = 255/(298 − 255) = 255/43 = 5,9.", "ε = 255/(298 − 255) = 255/43 = 5.9.", "ε = 255/(298 − 255) = 255/43 = 5,9."])],
        ans: t(["≈ 5,9", "≈ 5.9", "≈ 5,9"]) },
    ],
    tips: [t(["Haroratlarni faqat kelvinda qo‘ying.", "Use temperatures only in kelvins.", "Подставляйте температуры только в кельвинах."]), t(["Sikl soat strelkasi bo‘ylab bo‘lsa — dvigatel, teskari bo‘lsa — sovitgich.", "A clockwise cycle is an engine; anticlockwise is a refrigerator.", "Цикл по часовой стрелке — двигатель, против — холодильник."])],
    tasks: [
      { q: t(["Karno FIK 30 %, T₂ = 280 K. T₁?", "Carnot efficiency 30 %, T₂ = 280 K. Find T₁.", "КПД Карно 30 %, T₂ = 280 К. Найдите T₁."]), ans: t(["400 K", "400 K", "400 К"]) },
      { q: t(["Quvvati 50 kW, FIK 25 % dvigatel bir soatda qancha issiqlik oladi?", "How much heat does a 50 kW engine with 25 % efficiency take in per hour?", "Сколько теплоты получает за час двигатель мощностью 50 кВт с КПД 25 %?"]), ans: t(["720 MJ", "720 MJ", "720 МДж"]) },
      { q: t(["To‘g‘ri to‘rtburchak sikl: p 100–300 kPa, V 1–3 L. Sikl ishi?", "A rectangular cycle: p from 100 to 300 kPa, V from 1 to 3 L. Work per cycle?", "Прямоугольный цикл: p 100–300 кПа, V 1–3 л. Работа за цикл?"]), ans: t(["400 J", "400 J", "400 Дж"]) },
      { q: t(["Issiqlik nasosi φ = 4 bilan 2 kW elektr sarflaydi. Uyga beriladigan issiqlik quvvati?", "A heat pump with φ = 4 uses 2 kW of electricity. What heating power does it deliver?", "Тепловой насос с φ = 4 потребляет 2 кВт. Какую тепловую мощность он отдаёт в дом?"]), ans: t(["8 kW", "8 kW", "8 кВт"]) },
    ],
  });

  M.am("A13", {
    title: t(["Entropiya va uning o‘zgarishi", "Entropy and its change", "Энтропия и её изменение"]),
    kind: h2, lectures: lec(20, 21), source: src,
    aim: t(["Fazaviy o‘tish, isitish, aralashtirish va gaz kengayishida entropiya o‘zgarishini hisoblash; statistik ma’nosini tushunish.", "Calculate entropy changes in phase transitions, heating, mixing and gas expansion; understand its statistical meaning.", "Вычислять изменение энтропии при фазовых переходах, нагревании, смешении и расширении газа; понимать её статистический смысл."]),
    theory: [
      t(["ΔS = ∫δQ/T. Fazaviy o‘tishda ΔS = rm/T; isitishda ΔS = mc ln(T₂/T₁); ideal gaz uchun ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁).", "ΔS = ∫δQ/T. For a phase transition ΔS = rm/T; for heating ΔS = mc ln(T₂/T₁); for an ideal gas ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁).", "ΔS = ∫δQ/T. При фазовом переходе ΔS = rm/T; при нагревании ΔS = mc ln(T₂/T₁); для идеального газа ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)."]),
      t(["Qaytmas jarayonda izolyatsiyalangan sistema entropiyasi ortadi. Bolsman: S = k ln W.", "In an irreversible process the entropy of an isolated system grows. Boltzmann: S = k ln W.", "В необратимом процессе энтропия изолированной системы растёт. Больцман: S = k ln W."]),
    ],
    formulas: [
      { f: "\\Delta S=\\dfrac{rm}{T},\\qquad \\Delta S=mc\\ln\\dfrac{T_2}{T_1}", note: t(["fazaviy o‘tish va isitish", "phase transition and heating", "фазовый переход и нагревание"]) },
      { f: "\\Delta S=\\nu C_V\\ln\\dfrac{T_2}{T_1}+\\nu R\\ln\\dfrac{V_2}{V_1},\\qquad S=k\\ln W", note: t(["ideal gaz; Bolsman formulasi", "ideal gas; Boltzmann's formula", "идеальный газ; формула Больцмана"]) },
    ],
    examples: [
      { q: t(["0 °C dagi 1 kg muz eriganda entropiya o‘zgarishi (λ = 334 kJ/kg)?", "Entropy change when 1 kg of ice melts at 0 °C (λ = 334 kJ/kg)?", "Изменение энтропии при таянии 1 кг льда при 0 °C (λ = 334 кДж/кг)?"]),
        sol: [t(["ΔS = 334 000/273 = 1223 J/K.", "ΔS = 334 000/273 = 1223 J/K.", "ΔS = 334 000/273 = 1223 Дж/К."])],
        ans: t(["≈ 1,22 kJ/K", "≈ 1.22 kJ/K", "≈ 1,22 кДж/К"]) },
      { q: t(["80 °C li 1 kg va 20 °C li 1 kg suv aralashtirildi. Umumiy ΔS?", "1 kg of water at 80 °C is mixed with 1 kg at 20 °C. Total ΔS?", "Смешали 1 кг воды при 80 °C и 1 кг при 20 °C. Общее ΔS?"]),
        sol: [t(["Oxirgi harorat 50 °C = 323 K.", "Final temperature 50 °C = 323 K.", "Конечная температура 50 °C = 323 К."]), t(["ΔS = 4190 · [ln(323/353) + ln(323/293)] = 4190 · (−0,0888 + 0,0974) = +36 J/K.", "ΔS = 4190 · [ln(323/353) + ln(323/293)] = 4190 · (−0.0888 + 0.0974) = +36 J/K.", "ΔS = 4190 · [ln(323/353) + ln(323/293)] = 4190 · (−0,0888 + 0,0974) = +36 Дж/К."])],
        ans: t(["≈ +36 J/K", "≈ +36 J/K", "≈ +36 Дж/К"]) },
      { q: t(["1 mol gaz bo‘shliqqa kengayib hajmini 3 marta oshirdi. ΔS?", "1 mol of gas expands freely to three times its volume. ΔS?", "1 моль газа расширился в пустоту, увеличив объём втрое. ΔS?"]),
        sol: [t(["ΔS = R ln 3 = 8,31 · 1,099 = 9,13 J/K.", "ΔS = R ln 3 = 8.31 · 1.099 = 9.13 J/K.", "ΔS = R ln 3 = 8,31 · 1,099 = 9,13 Дж/К."])],
        ans: t(["≈ 9,1 J/K", "≈ 9.1 J/K", "≈ 9,1 Дж/К"]) },
    ],
    tips: [t(["Qaytmas jarayon uchun ham ΔS ni qaytar yo‘l bo‘yicha hisoblang.", "Even for an irreversible process compute ΔS along a reversible path.", "Даже для необратимого процесса считайте ΔS по обратимому пути."]), t(["Issiqlik beruvchi jism entropiyasi kamayadi, ammo umumiy entropiya ortadi.", "The entropy of the body giving off heat falls, but total entropy rises.", "Энтропия тела, отдающего теплоту, уменьшается, но общая энтропия растёт."])],
    tasks: [
      { q: t(["100 °C da 100 g suv bug‘ga aylanganda ΔS (r = 2,26 MJ/kg)?", "ΔS when 100 g of water boils at 100 °C (r = 2.26 MJ/kg)?", "ΔS при выкипании 100 г воды при 100 °C (r = 2,26 МДж/кг)?"]), ans: t(["≈ 606 J/K", "≈ 606 J/K", "≈ 606 Дж/К"]) },
      { q: t(["2 mol gaz izotermik ravishda hajmini 2 marta oshirdi. ΔS?", "2 mol of gas doubles its volume isothermally. ΔS?", "2 моля газа изотермически удвоили объём. ΔS?"]), ans: t(["≈ 11,5 J/K", "≈ 11.5 J/K", "≈ 11,5 Дж/К"]) },
      { q: t(["1000 J issiqlik 500 K manbadan 300 K manbaga o‘tdi. Umumiy ΔS?", "1000 J of heat flows from a 500 K reservoir to a 300 K one. Total ΔS?", "1000 Дж теплоты перешли от резервуара 500 К к резервуару 300 К. Общее ΔS?"]), ans: t(["≈ +1,33 J/K", "≈ +1.33 J/K", "≈ +1,33 Дж/К"]) },
      { q: t(["4 ta molekula idishning ikki yarmida. Hammasi bir yarmida bo‘lish ehtimolligi?", "4 molecules in the two halves of a vessel. Probability that all are in one half?", "4 молекулы в двух половинах сосуда. Вероятность, что все в одной половине?"]), ans: t(["2/16 = 0,125", "2/16 = 0.125", "2/16 = 0,125"]) },
    ],
  });

  M.am("A14", {
    title: t(["Real gazlar. Van-der-Vaals tenglamasi. Fazaviy o‘tishlar", "Real gases. The van der Waals equation. Phase transitions", "Реальные газы. Уравнение Ван-дер-Ваальса. Фазовые переходы"]),
    kind: h2, lectures: lec(23, 24, 26), source: src,
    aim: t(["Van-der-Vaals tenglamasi, kritik parametrlar va Klapeyron–Klauzius tenglamasi bilan hisoblash.", "Calculate with the van der Waals equation, critical parameters and the Clausius–Clapeyron equation.", "Проводить расчёты по уравнению Ван-дер-Ваальса, критическим параметрам и уравнению Клапейрона–Клаузиуса."]),
    theory: [
      t(["(p + a/V_m²)(V_m − b) = RT. Kritik parametrlar: V_k = 3b, p_k = a/(27b²), T_k = 8a/(27Rb); teskari: b = RT_k/(8p_k), a = 27R²T_k²/(64p_k).", "(p + a/V_m²)(V_m − b) = RT. Critical parameters: V_c = 3b, p_c = a/(27b²), T_c = 8a/(27Rb); inversely b = RT_c/(8p_c), a = 27R²T_c²/(64p_c).", "(p + a/V_m²)(V_m − b) = RT. Критические параметры: V_к = 3b, p_к = a/(27b²), T_к = 8a/(27Rb); обратно b = RT_к/(8p_к), a = 27R²T_к²/(64p_к)."]),
      t(["Bug‘ uchun Klapeyron–Klauzius tenglamasining integral ko‘rinishi: ln(p₂/p₁) = −(rM/R)(1/T₂ − 1/T₁).", "Integrated Clausius–Clapeyron equation for vapour: ln(p₂/p₁) = −(rM/R)(1/T₂ − 1/T₁).", "Интегральная форма уравнения Клапейрона–Клаузиуса для пара: ln(p₂/p₁) = −(rM/R)(1/T₂ − 1/T₁)."]),
    ],
    formulas: [
      { f: "p=\\dfrac{RT}{V_m-b}-\\dfrac{a}{V_m^{2}}", note: t(["Van-der-Vaals tenglamasi (1 mol)", "van der Waals equation (1 mol)", "уравнение Ван-дер-Ваальса (1 моль)"]) },
      { f: "T_k=\\dfrac{8a}{27Rb},\\quad p_k=\\dfrac{a}{27b^{2}},\\quad T_{inv}=\\dfrac{2a}{Rb}", note: t(["kritik va inversiya haroratlari", "critical and inversion temperatures", "критическая температура и температура инверсии"]) },
      { f: "\\ln\\dfrac{p_2}{p_1}=-\\dfrac{rM}{R}\\left(\\dfrac{1}{T_2}-\\dfrac{1}{T_1}\\right)", note: t(["Klapeyron–Klauzius (bug‘)", "Clausius–Clapeyron (vapour)", "Клапейрон–Клаузиус (пар)"]) },
    ],
    examples: [
      { q: t(["CO₂ uchun a = 0,364 Pa·m⁶/mol², b = 4,27·10⁻⁵ m³/mol. Kritik parametrlar?", "For CO₂ a = 0.364 Pa·m⁶/mol², b = 4.27·10⁻⁵ m³/mol. Critical parameters?", "Для CO₂ a = 0,364 Па·м⁶/моль², b = 4,27·10⁻⁵ м³/моль. Критические параметры?"]),
        sol: [t(["T_k = 8 · 0,364/(27 · 8,31 · 4,27·10⁻⁵) = 304 K.", "T_c = 8 · 0.364/(27 · 8.31 · 4.27·10⁻⁵) = 304 K.", "T_к = 8 · 0,364/(27 · 8,31 · 4,27·10⁻⁵) = 304 К."]), t(["p_k = 0,364/(27 · 1,82·10⁻⁹) = 7,4 MPa; V_k = 3b = 1,28·10⁻⁴ m³/mol.", "p_c = 0.364/(27 · 1.82·10⁻⁹) = 7.4 MPa; V_c = 3b = 1.28·10⁻⁴ m³/mol.", "p_к = 0,364/(27 · 1,82·10⁻⁹) = 7,4 МПа; V_к = 3b = 1,28·10⁻⁴ м³/моль."])],
        ans: t(["304 K; 7,4 MPa; 128 cm³/mol", "304 K; 7.4 MPa; 128 cm³/mol", "304 К; 7,4 МПа; 128 см³/моль"]) },
      { q: t(["Azot uchun T_k = 126,2 K, p_k = 3,39 MPa. a va b ni toping.", "For nitrogen T_c = 126.2 K, p_c = 3.39 MPa. Find a and b.", "Для азота T_к = 126,2 К, p_к = 3,39 МПа. Найдите a и b."]),
        sol: [t(["b = 8,31 · 126,2/(8 · 3,39·10⁶) = 3,87·10⁻⁵ m³/mol.", "b = 8.31 · 126.2/(8 · 3.39·10⁶) = 3.87·10⁻⁵ m³/mol.", "b = 8,31 · 126,2/(8 · 3,39·10⁶) = 3,87·10⁻⁵ м³/моль."]), t(["a = 27 · 8,31² · 126,2²/(64 · 3,39·10⁶) = 0,137 Pa·m⁶/mol².", "a = 27 · 8.31² · 126.2²/(64 · 3.39·10⁶) = 0.137 Pa·m⁶/mol².", "a = 27 · 8,31² · 126,2²/(64 · 3,39·10⁶) = 0,137 Па·м⁶/моль²."])],
        ans: t(["a ≈ 0,137; b ≈ 3,9·10⁻⁵", "a ≈ 0.137; b ≈ 3.9·10⁻⁵", "a ≈ 0,137; b ≈ 3,9·10⁻⁵"]) },
      { q: t(["70 kPa bosimda suv qanday haroratda qaynaydi (r = 2,26 MJ/kg)?", "At what temperature does water boil at 70 kPa (r = 2.26 MJ/kg)?", "При какой температуре кипит вода при давлении 70 кПа (r = 2,26 МДж/кг)?"]),
        sol: [t(["rM = 2,26·10⁶ · 0,018 = 40 680 J/mol; ln(70/101,3) = −0,370.", "rM = 2.26·10⁶ · 0.018 = 40 680 J/mol; ln(70/101.3) = −0.370.", "rM = 2,26·10⁶ · 0,018 = 40 680 Дж/моль; ln(70/101,3) = −0,370."]), t(["1/T₂ = 1/373 + 0,370 · 8,31/40 680 = 0,002755 ⇒ T₂ = 363 K ≈ 90 °C.", "1/T₂ = 1/373 + 0.370 · 8.31/40 680 = 0.002755 ⇒ T₂ = 363 K ≈ 90 °C.", "1/T₂ = 1/373 + 0,370 · 8,31/40 680 = 0,002755 ⇒ T₂ = 363 К ≈ 90 °C."])],
        ans: t(["≈ 90 °C", "≈ 90 °C", "≈ 90 °C"]) },
    ],
    tips: [t(["a va b ning birliklarini tekshiring: a — Pa·m⁶/mol², b — m³/mol.", "Check the units: a in Pa·m⁶/mol², b in m³/mol.", "Проверяйте единицы: a — Па·м⁶/моль², b — м³/моль."]), t(["Siyrak gazda Van-der-Vaals tuzatmalari kichik — natija ideal gazga yaqin chiqishi kerak.", "In a dilute gas the van der Waals corrections are small, so the result should be close to the ideal gas.", "В разреженном газе поправки Ван-дер-Ваальса малы — результат должен быть близок к идеальному газу."])],
    tasks: [
      { q: t(["Azot uchun (a = 0,137, b = 3,87·10⁻⁵) inversiya harorati?", "Inversion temperature of nitrogen (a = 0.137, b = 3.87·10⁻⁵)?", "Температура инверсии азота (a = 0,137, b = 3,87·10⁻⁵)?"]), ans: t(["≈ 850 K", "≈ 850 K", "≈ 850 К"]) },
      { q: t(["1 L idishdagi 1 mol azot bosimi 300 K da (Van-der-Vaals bo‘yicha)?", "Pressure of 1 mol of nitrogen in 1 L at 300 K (van der Waals)?", "Давление 1 моля азота в 1 л при 300 К (по Ван-дер-Ваальсу)?"]), ans: t(["≈ 2,46 MPa (ideal: 2,49)", "≈ 2.46 MPa (ideal: 2.49)", "≈ 2,46 МПа (идеальный: 2,49)"]) },
      { q: t(["Bosimli qozonda suv 120 °C da qaynaydi. Ichki bosim?", "In a pressure cooker water boils at 120 °C. What is the pressure inside?", "В скороварке вода кипит при 120 °C. Каково давление внутри?"]), ans: t(["≈ 197 kPa", "≈ 197 kPa", "≈ 197 кПа"]) },
      { q: t(["1 kg CO₂ ning kritik hajmi?", "Critical volume of 1 kg of CO₂?", "Критический объём 1 кг CO₂?"]), ans: t(["≈ 2,9 L", "≈ 2.9 L", "≈ 2,9 л"]) },
    ],
  });

  M.am("A15", {
    title: t(["Suyuqlik va qattiq jismlarning xossalari", "Properties of liquids and solids", "Свойства жидкостей и твёрдых тел"]),
    kind: h2, lectures: lec(27, 28, 30), source: src,
    aim: t(["Sirt taranglik, Laplas bosimi, kapillyarlik, issiqlikdan kengayish va qattiq jismlar issiqlik sig‘imiga oid masalalarni yechish.", "Solve problems on surface tension, Laplace pressure, capillarity, thermal expansion and the heat capacity of solids.", "Решать задачи на поверхностное натяжение, давление Лапласа, капиллярность, тепловое расширение и теплоёмкость твёрдых тел."]),
    theory: [
      t(["σ = F/l = A/ΔS; Δp = 2σ/R (sovun pufagi 4σ/R); h = 2σ cos θ/(ρgr).", "σ = F/l = A/ΔS; Δp = 2σ/R (soap bubble 4σ/R); h = 2σ cos θ/(ρgr).", "σ = F/l = A/ΔS; Δp = 2σ/R (мыльный пузырь 4σ/R); h = 2σ cos θ/(ρgr)."]),
      t(["Issiqlikdan kengayish Δl = αl₀ΔT, ΔV = βV₀ΔT. Dyulong–Pti: C_μ = 3R, solishtirma c = 3R/M.", "Thermal expansion Δl = αl₀ΔT, ΔV = βV₀ΔT. Dulong–Petit: C_μ = 3R, specific c = 3R/M.", "Тепловое расширение Δl = αl₀ΔT, ΔV = βV₀ΔT. Дюлонг–Пти: C_μ = 3R, удельная c = 3R/M."]),
    ],
    formulas: [
      { f: "h=\\dfrac{2\\sigma\\cos\\theta}{\\rho g r},\\qquad \\Delta p=\\dfrac{2\\sigma}{R}", note: t(["Jyuren formulasi, Laplas bosimi", "Jurin's law, Laplace pressure", "формула Жюрена, давление Лапласа"]) },
      { f: "\\Delta l=\\alpha l_0\\Delta T,\\qquad \\Delta V=\\beta V_0\\Delta T", note: t(["issiqlikdan kengayish", "thermal expansion", "тепловое расширение"]) },
      { f: "c=\\dfrac{3R}{M}", note: t(["Dyulong–Pti qonuni", "Dulong–Petit law", "закон Дюлонга–Пти"]) },
    ],
    examples: [
      { q: t(["Radiusi 0,5 mm kapillyarda suv qancha ko‘tariladi (σ = 0,073 N/m, θ = 0)?", "How high does water rise in a capillary of radius 0.5 mm (σ = 0.073 N/m, θ = 0)?", "На какую высоту поднимется вода в капилляре радиусом 0,5 мм (σ = 0,073 Н/м, θ = 0)?"]),
        sol: [t(["h = 2 · 0,073/(1000 · 9,81 · 5·10⁻⁴) = 0,030 m.", "h = 2 · 0.073/(1000 · 9.81 · 5·10⁻⁴) = 0.030 m.", "h = 2 · 0,073/(1000 · 9,81 · 5·10⁻⁴) = 0,030 м."])],
        ans: t(["≈ 3,0 cm", "≈ 3.0 cm", "≈ 3,0 см"]) },
      { q: t(["Radiusi 2 cm sovun pufagidagi qo‘shimcha bosim (σ = 0,04 N/m)?", "Excess pressure in a soap bubble of radius 2 cm (σ = 0.04 N/m)?", "Добавочное давление в мыльном пузыре радиусом 2 см (σ = 0,04 Н/м)?"]),
        sol: [t(["Ikki sirt: Δp = 4σ/R = 4 · 0,04/0,02 = 8 Pa.", "Two surfaces: Δp = 4σ/R = 4 · 0.04/0.02 = 8 Pa.", "Две поверхности: Δp = 4σ/R = 4 · 0,04/0,02 = 8 Па."])],
        ans: t(["8 Pa", "8 Pa", "8 Па"]) },
      { q: t(["25 m po‘lat rels 40 K ga isiganda qancha uzayadi (α = 1,2·10⁻⁵ K⁻¹)?", "How much does a 25 m steel rail lengthen when heated by 40 K (α = 1.2·10⁻⁵ K⁻¹)?", "На сколько удлинится стальной рельс 25 м при нагревании на 40 К (α = 1,2·10⁻⁵ К⁻¹)?"]),
        sol: [t(["Δl = 1,2·10⁻⁵ · 25 · 40 = 0,012 m.", "Δl = 1.2·10⁻⁵ · 25 · 40 = 0.012 m.", "Δl = 1,2·10⁻⁵ · 25 · 40 = 0,012 м."])],
        ans: t(["12 mm", "12 mm", "12 мм"]) },
      { q: t(["Dyulong–Pti bo‘yicha misning solishtirma issiqlik sig‘imi (M = 63,5 g/mol)?", "Specific heat of copper by Dulong–Petit (M = 63.5 g/mol)?", "Удельная теплоёмкость меди по Дюлонгу–Пти (M = 63,5 г/моль)?"]),
        sol: [t(["c = 3 · 8,31/0,0635 = 393 J/(kg·K) (tajriba: 385).", "c = 3 · 8.31/0.0635 = 393 J/(kg·K) (experiment: 385).", "c = 3 · 8,31/0,0635 = 393 Дж/(кг·К) (опыт: 385)."])],
        ans: t(["≈ 393 J/(kg·K)", "≈ 393 J/(kg·K)", "≈ 393 Дж/(кг·К)"]) },
    ],
    tips: [t(["Sovun pufagida ikki sirt bor — 4σ/R; tomchida bitta — 2σ/R.", "A soap bubble has two surfaces (4σ/R); a drop has one (2σ/R).", "У мыльного пузыря две поверхности — 4σ/R; у капли одна — 2σ/R."]), t(["Ho‘llamaydigan suyuqlikda cos θ < 0 — suyuqlik pastga tushadi.", "For a non-wetting liquid cos θ < 0 and the liquid is depressed.", "Для несмачивающей жидкости cos θ < 0 — жидкость опускается."])],
    tasks: [
      { q: t(["Radiusi 1 mm shisha naydagi simob sathining pasayishi (σ = 0,47 N/m, θ = 140°, ρ = 13 600 kg/m³)?", "Depression of mercury in a glass tube of radius 1 mm (σ = 0.47 N/m, θ = 140°, ρ = 13 600 kg/m³)?", "Опускание ртути в стеклянной трубке радиусом 1 мм (σ = 0,47 Н/м, θ = 140°, ρ = 13 600 кг/м³)?"]), ans: t(["≈ 5,4 mm", "≈ 5.4 mm", "≈ 5,4 мм"]) },
      { q: t(["1 L suv 50 K ga isitilganda hajmi qancha ortadi (β = 2,1·10⁻⁴ K⁻¹)?", "How much does 1 L of water expand when heated by 50 K (β = 2.1·10⁻⁴ K⁻¹)?", "На сколько увеличится объём 1 л воды при нагревании на 50 К (β = 2,1·10⁻⁴ К⁻¹)?"]), ans: t(["≈ 10,5 mL", "≈ 10.5 mL", "≈ 10,5 мл"]) },
      { q: t(["Dyulong–Pti bo‘yicha alyuminiy uchun c (M = 27 g/mol)?", "c for aluminium by Dulong–Petit (M = 27 g/mol)?", "c алюминия по Дюлонгу–Пти (M = 27 г/моль)?"]), ans: t(["≈ 920 J/(kg·K)", "≈ 920 J/(kg·K)", "≈ 920 Дж/(кг·К)"]) },
      { q: t(["Yuzasi 10 cm² sovun pardasini (ikki tomonli) hosil qilish ishi (σ = 0,04 N/m)?", "Work to form a two-sided soap film of area 10 cm² (σ = 0.04 N/m)?", "Работа по образованию двусторонней мыльной плёнки площадью 10 см² (σ = 0,04 Н/м)?"]), ans: t(["8·10⁻⁵ J", "8·10⁻⁵ J", "8·10⁻⁵ Дж"]) },
    ],
  });
})(window.MOL);

