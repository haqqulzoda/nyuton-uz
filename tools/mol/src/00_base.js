/* Molekulyar fizika bo'limi — asosiy ma'lumotlar va yordamchilar */
window.MOL = window.MOL || {};
(function (M) {
  M.LECTURES = {}; M.LABINFO = {}; M.SIMS = {}; M.AMALIY = { uz: {}, en: {}, ru: {} };
  const L3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
  M.L3 = L3;
  /* ixcham slayd: t — [uz,en,ru], p — [[uz…],[en…],[ru…]], n — [uz,en,ru] */
  M.sl = (t, p, n, f, a) => { const o = { title: L3(t), points: L3(p), narration: L3(n) }; if (f) o.formula = f; if (a) o.anim = a; return o; };
  M.lec = (k, t, slides) => { M.LECTURES[k] = { title: L3(t), slides }; };
  /* chuqurlashtirish: to‘liq ma’ruza matni (n), ta’rif/qonun/qoida (d), formulalar zanjiri (e), rasm (a), yangi slaydlar (add) */
  M.deep = (k, arr) => {
    const L = M.LECTURES[k]; if (!L) throw new Error("deep: " + k);
    const T3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
    const out = [];
    L.slides.forEach((s, i) => {
      const d = arr[i];
      if (d) {
        if (d.n) s.narration = T3(d.n);
        if (d.p) s.points = T3(d.p);
        if (d.d) s.defs = d.d.map((x) => ({ k: x[0], t: T3(x.slice(1)) }));
        if (d.e) { s.eqs = d.e.map((x) => ({ tex: x[0], note: x[1] ? T3(x.slice(1)) : null })); delete s.formula; }
        if (d.a) s.anim = d.a;
      }
      out.push(s);
      if (d && d.add) d.add.forEach((x) => out.push(x));
    });
    L.slides = out;
  };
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
