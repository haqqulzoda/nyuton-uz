/* nyuton.uz — Biofizika bo'limi (avtomatik yig'ilgan) */
/* ==== 00_base.js ==== */
/* Biofizika bo'limi — asosiy ma'lumotlar: matnlar, modullar, glossariy, chizish yordamchilari */
window.BIO = window.BIO || {};
(function (B) {
  B.LECTURES = B.LECTURES || {}; B.LABINFO = B.LABINFO || {}; B.SIMS = B.SIMS || {};
  B.AMALIY = B.AMALIY || { uz: {}, en: {}, ru: {} };
  window.ANIMS = window.ANIMS || {};

  B.S = {
    secTitle: { uz: "Biofizika", en: "Biophysics", ru: "Биофизика" },
    secP: {
      uz: "Tibbiy va biologik fizika: to‘qimalar mexanikasi, akustika, gemodinamika, tirik sistemalar termodinamikasi, optika, ionlashtiruvchi nurlanish va zamonaviy vizualizatsiya usullari.",
      en: "Medical and biological physics: tissue mechanics, acoustics, haemodynamics, thermodynamics of living systems, optics, ionising radiation and modern imaging methods.",
      ru: "Медицинская и биологическая физика: механика тканей, акустика, гемодинамика, термодинамика живых систем, оптика, ионизирующее излучение и современные методы визуализации."
    },
    eyebrow: { uz: "Tibbiy va biologik fizika · TBF1205", en: "Medical and biological physics · TBF1205", ru: "Медицинская и биологическая физика · TBF1205" },
    heroH: { uz: "Biofizika fani", en: "Biophysics", ru: "Биофизика" },
    heroP: {
      uz: "Toshkent tibbiyot akademiyasining «Tibbiy va biologik fizika» fan dasturi asosida: 7 ta ovozli ma’ruza, 11 ta amaliy mashg‘ulot va 4 ta virtual laboratoriya ishi. Hammasi o‘zbek, rus va ingliz tillarida.",
      en: "Built on the Tashkent Medical Academy syllabus “Medical and Biological Physics”: 7 narrated lectures, 11 practical sessions and 4 virtual laboratory exercises. Everything in Uzbek, Russian and English.",
      ru: "По программе Ташкентской медицинской академии «Медицинская и биологическая физика»: 7 озвученных лекций, 11 практических занятий и 4 виртуальные лабораторные работы. Всё на узбекском, русском и английском языках."
    },
    heroCap: {
      uz: "3-ma’ruzadan: tomirdagi qon oqimi — tezlik profili parabolik (Puazeyl oqimi)",
      en: "From lecture 3: blood flow in a vessel has a parabolic velocity profile (Poiseuille flow)",
      ru: "Из лекции 3: течение крови в сосуде — параболический профиль скорости (течение Пуазейля)"
    },
    mapP: {
      uz: "5 modul. Har bir modulda ma’ruzalar va ularga tegishli laboratoriya ishlari.",
      en: "5 modules. Each module lists its lectures and the lab work that goes with them.",
      ru: "5 модулей. В каждом модуле — лекции и относящиеся к ним лабораторные работы."
    },
    amP: {
      uz: "Toshkent tibbiyot akademiyasi «Tibbiy va biologik fizika» fan dasturidagi 11 ta amaliy mashg‘ulot. Har birida qisqacha nazariya, asosiy formulalar, yechilgan namunaviy masalalar va mustaqil yechish uchun masalalar bor.",
      en: "The 11 practical sessions of the Tashkent Medical Academy syllabus “Medical and Biological Physics”. Each has brief theory, key formulas, worked examples and problems for independent work.",
      ru: "11 практических занятий программы Ташкентской медицинской академии «Медицинская и биологическая физика». В каждом — краткая теория, основные формулы, разобранные примеры и задачи для самостоятельного решения."
    },
    footer: {
      uz: "Asos: Toshkent tibbiyot akademiyasi, «Tibbiy va biologik fizika» (TBF1205) xalqaro sillabusi. Adabiyot: P. Davidovits «Physics in Biology and Medicine», Kukurova va boshq. «Basics of Medical Physics and Biophysics».",
      en: "Based on: Tashkent Medical Academy, international syllabus “Medical and Biological Physics” (TBF1205). Textbooks: P. Davidovits, “Physics in Biology and Medicine”; Kukurova et al., “Basics of Medical Physics and Biophysics”.",
      ru: "Основа: Ташкентская медицинская академия, международный силлабус «Медицинская и биологическая физика» (TBF1205). Литература: P. Davidovits «Physics in Biology and Medicine», Kukurova и др. «Basics of Medical Physics and Biophysics»."
    },
  };

  B.MODULES = [
    { id: "B1", title: { uz: "To‘qimalar mexanikasi va akustika", en: "Tissue mechanics and acoustics", ru: "Механика тканей и акустика" }, lec: [1, 2], lab: [1] },
    { id: "B2", title: { uz: "Gemodinamika", en: "Haemodynamics", ru: "Гемодинамика" }, lec: [3], lab: [2, 3] },
    { id: "B3", title: { uz: "Tirik sistemalar termodinamikasi", en: "Thermodynamics of living systems", ru: "Термодинамика живых систем" }, lec: [4], lab: [4] },
    { id: "B4", title: { uz: "Optika", en: "Optics", ru: "Оптика" }, lec: [5], lab: [] },
    { id: "B5", title: { uz: "Ionlashtiruvchi nurlanish va tibbiy vizualizatsiya", en: "Ionising radiation and medical imaging", ru: "Ионизирующее излучение и медицинская визуализация" }, lec: [6, 7], lab: [] },
  ];

  /* glossariy: [uz, en, uz-ta’rif, en-ta’rif, ru, ru-ta’rif] */
  B.GLOSS = [
    ["Mexanik kuchlanish", "Stress", "Kesim yuzasiga ta’sir qiluvchi kuch, σ = F/S, Pa.", "Force per unit cross-sectional area, σ = F/S, Pa.", "Механическое напряжение", "Сила, действующая на единицу площади сечения, σ = F/S, Па."],
    ["Nisbiy deformatsiya", "Strain", "Uzunlik o‘zgarishining boshlang‘ich uzunlikka nisbati, ε = Δl/l₀.", "Change in length divided by the original length, ε = Δl/l₀.", "Относительная деформация", "Отношение изменения длины к начальной длине, ε = Δl/l₀."],
    ["Yung moduli", "Young's modulus", "Elastik sohada kuchlanishning deformatsiyaga nisbati, E = σ/ε.", "Ratio of stress to strain in the elastic region, E = σ/ε.", "Модуль Юнга", "Отношение напряжения к деформации в упругой области, E = σ/ε."],
    ["Viskoelastiklik", "Viscoelasticity", "Elastik va qovushoq xossalarning birga namoyon bo‘lishi; to‘qimalarga xos.", "Combined elastic and viscous behaviour, typical of biological tissues.", "Вязкоупругость", "Сочетание упругих и вязких свойств; характерно для биологических тканей."],
    ["Tovush intensivligi", "Sound intensity", "To‘lqin birlik yuzadan birlik vaqtda olib o‘tadigan energiya, W/m².", "Energy carried by a wave through unit area per unit time, W/m².", "Интенсивность звука", "Энергия, переносимая волной через единичную площадку за единицу времени, Вт/м²."],
    ["Eshitish chegarasi", "Threshold of hearing", "Inson eshitadigan eng kichik intensivlik; 1 kHz da I₀ = 10⁻¹² W/m².", "The faintest audible intensity; at 1 kHz I₀ = 10⁻¹² W/m².", "Порог слышимости", "Наименьшая слышимая интенсивность; при 1 кГц I₀ = 10⁻¹² Вт/м²."],
    ["Detsibel", "Decibel", "Intensivlik darajasi birligi, L = 10 lg(I/I₀) dB.", "Unit of intensity level, L = 10 lg(I/I₀) dB.", "Децибел", "Единица уровня интенсивности, L = 10 lg(I/I₀) дБ."],
    ["Akustik impedans", "Acoustic impedance", "Muhit zichligi va tovush tezligi ko‘paytmasi, Z = ρv.", "Product of medium density and speed of sound, Z = ρv.", "Акустический импеданс", "Произведение плотности среды на скорость звука, Z = ρv."],
    ["Ultratovush", "Ultrasound", "Chastotasi 20 kHz dan yuqori mexanik to‘lqinlar.", "Mechanical waves with frequency above 20 kHz.", "Ультразвук", "Механические волны с частотой выше 20 кГц."],
    ["Qovushqoqlik", "Viscosity", "Suyuqlik qatlamlari orasidagi ichki ishqalanish, η, Pa·s.", "Internal friction between fluid layers, η, Pa·s.", "Вязкость", "Внутреннее трение между слоями жидкости, η, Па·с."],
    ["Nyuton suyuqligi", "Newtonian fluid", "Qovushqoqligi tezlik gradiyentiga bog‘liq bo‘lmagan suyuqlik.", "A fluid whose viscosity does not depend on the velocity gradient.", "Ньютоновская жидкость", "Жидкость, вязкость которой не зависит от градиента скорости."],
    ["Puazeyl qonuni", "Poiseuille's law", "Quvurdagi laminar oqim hajmiy tezligi, Q = πR⁴Δp/(8ηl).", "Volume flow rate of laminar flow in a tube, Q = πR⁴Δp/(8ηl).", "Закон Пуазейля", "Объёмная скорость ламинарного течения в трубе, Q = πR⁴Δp/(8ηl)."],
    ["Reynolds soni", "Reynolds number", "Oqim rejimini belgilovchi o‘lchamsiz son, Re = ρvd/η.", "Dimensionless number that decides the flow regime, Re = ρvd/η.", "Число Рейнольдса", "Безразмерное число, определяющее режим течения, Re = ρvd/η."],
    ["Puls to‘lqini", "Pulse wave", "Arteriya devori bo‘ylab tarqaladigan bosim to‘lqini.", "A pressure wave travelling along the arterial wall.", "Пульсовая волна", "Волна давления, распространяющаяся по стенке артерии."],
    ["Sirt tarangligi", "Surface tension", "Sirt chizig‘ining birlik uzunligiga ta’sir qiluvchi kuch, σ = F/l, N/m.", "Force per unit length of the surface boundary, σ = F/l, N/m.", "Поверхностное натяжение", "Сила на единицу длины границы поверхности, σ = F/l, Н/м."],
    ["Ochiq sistema", "Open system", "Muhit bilan modda va energiya almashadigan sistema; tirik organizm.", "A system exchanging both matter and energy with its surroundings; a living organism.", "Открытая система", "Система, обменивающаяся с окружающей средой веществом и энергией; живой организм."],
    ["Entropiya", "Entropy", "Sistema tartibsizligining o‘lchovi, dS = δQ/T, J/K.", "A measure of the disorder of a system, dS = δQ/T, J/K.", "Энтропия", "Мера беспорядка системы, dS = δQ/T, Дж/К."],
    ["Statsionar holat", "Steady state", "Parametrlari vaqt o‘tishi bilan o‘zgarmaydigan, lekin oqimlar mavjud bo‘lgan holat.", "A state with unchanging parameters but continuing flows of matter and energy.", "Стационарное состояние", "Состояние с неизменными параметрами при наличии потоков вещества и энергии."],
    ["Asosiy almashinuv", "Basal metabolic rate", "Tinch holatdagi organizmning energiya sarfi tezligi, W.", "The energy expenditure rate of a body at complete rest, W.", "Основной обмен", "Скорость расхода энергии организмом в состоянии покоя, Вт."],
    ["Biopotensial", "Biopotential", "Tirik to‘qimalarda hosil bo‘ladigan elektr potensiallar farqi.", "An electric potential difference generated by living tissue.", "Биопотенциал", "Разность электрических потенциалов, возникающая в живых тканях."],
    ["Optik kuch", "Optical power", "Linza fokus masofasiga teskari kattalik, D = 1/f, dptr.", "The reciprocal of the focal length of a lens, D = 1/f, dioptre.", "Оптическая сила", "Величина, обратная фокусному расстоянию линзы, D = 1/f, дптр."],
    ["Akkomodatsiya", "Accommodation", "Ko‘z gavhari egriligini o‘zgartirib, turli masofalarga moslashishi.", "The eye adjusting its lens curvature to focus at different distances.", "Аккомодация", "Приспособление глаза к разным расстояниям изменением кривизны хрусталика."],
    ["Optik zichlik", "Optical density", "Yutilish o‘lchovi, D = lg(I₀/I) = εcl.", "A measure of absorption, D = lg(I₀/I) = εcl.", "Оптическая плотность", "Мера поглощения, D = lg(I₀/I) = εcl."],
    ["Difraksion panjara", "Diffraction grating", "Ko‘p parallel tirqishlar sistemasi; d sinφ = kλ.", "A system of many parallel slits; d sinφ = kλ.", "Дифракционная решётка", "Система многих параллельных щелей; d sinφ = kλ."],
    ["Yarim yemirilish davri", "Half-life", "Radioaktiv yadrolarning yarmi yemiriladigan vaqt, T½ = ln2/λ.", "Time for half the radioactive nuclei to decay, T½ = ln2/λ.", "Период полураспада", "Время, за которое распадается половина радиоактивных ядер, T½ = ln2/λ."],
    ["Aktivlik", "Activity", "Vaqt birligidagi yemirilishlar soni, A = λN, Bq.", "Number of decays per unit time, A = λN, Bq.", "Активность", "Число распадов в единицу времени, A = λN, Бк."],
    ["Yutilgan doza", "Absorbed dose", "Birlik massaga yutilgan nurlanish energiyasi, D = E/m, Gy.", "Radiation energy absorbed per unit mass, D = E/m, Gy.", "Поглощённая доза", "Энергия излучения, поглощённая единицей массы, D = E/m, Гр."],
    ["Ekvivalent doza", "Equivalent dose", "Nurlanish turini hisobga olgan doza, H = w_R·D, Sv.", "Dose weighted by radiation type, H = w_R·D, Sv.", "Эквивалентная доза", "Доза с учётом вида излучения, H = w_R·D, Зв."],
    ["Xaunsfild birligi", "Hounsfield unit", "KT da zaiflashish shkalasi: suv 0, havo −1000 HU.", "CT attenuation scale: water 0, air −1000 HU.", "Единица Хаунсфилда", "Шкала ослабления в КТ: вода 0, воздух −1000 HU."],
    ["Larmor chastotasi", "Larmor frequency", "Magnit maydonda yadro spinining pretsessiya chastotasi, ω = γB.", "Precession frequency of nuclear spin in a magnetic field, ω = γB.", "Ларморова частота", "Частота прецессии ядерного спина в магнитном поле, ω = γB."],
  ];

  /* ---------- chizish yordamchilari (animatsiyalar uchun) ---------- */
  const W = 560, H = 420, PI = Math.PI, TAU = 2 * PI;
  const tx = (g, s, x, y, o) => APP.draw.text(g, s, x, y, o);
  const line = (g, pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 1.5; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); };
  const arr = (g, x1, y1, x2, y2, c, w) => APP.draw.arrow(g, x1, y1, x2, y2, c, w || 2);
  const cyc = (t, p) => (t % p) / p;
  const panel = (g, C) => { g.fillStyle = C.dark ? "rgba(12,20,40,.72)" : "rgba(255,255,255,.86)"; APP.draw.rrect(g, 14, 14, W - 28, H - 28, 16); g.fill(); };
  const L = (o) => APP.T(o);
  B.draw = { W, H, PI, TAU, tx, line, arr, cyc, panel, L };

  /* bosh sahifa: tomir ichidagi qon oqimi, parabolik profil */
  window.ANIMS.bioHero = (g, t, C) => {
    panel(g, C);
    const y0 = 120, y1 = 300, x0 = 40, x1 = 520, R = (y1 - y0) / 2, yc = (y0 + y1) / 2;
    g.fillStyle = C.dark ? "#3b1220" : "#fde6e6"; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    g.fillStyle = C.dark ? "#7a2433" : "#e7a3a3"; g.fillRect(x0, y0 - 14, x1 - x0, 14); g.fillRect(x0, y1, x1 - x0, 14);
    // eritrotsitlar: tezlik v(r) = vmax(1 - r²/R²)
    for (let k = 0; k < 46; k++) {
      const rr = ((k * 37) % 23) / 23 * 2 - 1, y = yc + rr * (R - 12), v = 1 - rr * rr;
      const x = x0 + ((k * 61.7 + t * 120 * v) % (x1 - x0));
      g.save(); g.translate(x, y); g.fillStyle = "#c62828"; g.beginPath(); g.ellipse(0, 0, 9, 5.2, 0, 0, TAU); g.fill();
      g.fillStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.ellipse(-1, -1, 4, 2, 0, 0, TAU); g.fill(); g.restore();
    }
    // tezlik profili
    const px = 400; const pts = [];
    for (let k = 0; k <= 40; k++) { const rr = -1 + 2 * k / 40; pts.push([px + 90 * (1 - rr * rr), yc + rr * R]); }
    line(g, [[px, y0], [px, y1]], C.ink, 1.4);
    line(g, pts, C.accent, 2.4);
    for (let k = 1; k < 8; k++) { const rr = -1 + 2 * k / 8; arr(g, px, yc + rr * R, px + 90 * (1 - rr * rr), yc + rr * R, C.accent, 1.6); }
    tx(g, "v(r) = vₘₐₓ (1 − r²/R²)", 40, 70, { size: 17, weight: 600, fam: "mono" });
    tx(g, "Q = πR⁴Δp / 8ηl", 40, 370, { size: 17, weight: 600, fam: "mono", color: C.signal });
    tx(g, "p₁", x0 + 6, yc + 5, { size: 15, weight: 700, color: C.ink, bg: C.surface }); tx(g, "p₂ < p₁", x1 - 70, yc + 5, { size: 15, weight: 700, color: C.ink, bg: C.surface });
  };
})(window.BIO);

/* ==== L01.js ==== */
/* Biofizika — 1-ma'ruza: Qattiq jismlar va biologik to'qimalarning mexanik xossalari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* sterjenning cho‘zilishi: F, S, l0, Δl */
  A.bio_stretch = (g, t, C) => {
    panel(g, C);
    const k = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 3.2)), dl = 46 * k;
    const x0 = 70, y = 200, l0 = 300, hh = 56;
    g.fillStyle = C.ink; g.fillRect(x0 - 26, y - 80, 26, 160); APP.draw.hatch && APP.draw.hatch(g, x0 - 26, y - 80, 26, 160, C.muted);
    const thin = 6 * k;
    const grd = g.createLinearGradient(0, y - hh / 2, 0, y + hh / 2); grd.addColorStop(0, "#f1c6a8"); grd.addColorStop(1, "#d98f6c");
    g.fillStyle = grd; g.beginPath(); g.moveTo(x0, y - hh / 2 + thin / 2); g.lineTo(x0 + l0 + dl, y - hh / 2 + thin); g.lineTo(x0 + l0 + dl, y + hh / 2 - thin); g.lineTo(x0, y + hh / 2 - thin / 2); g.closePath(); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    for (let i = 1; i < 9; i++) line(g, [[x0 + i * (l0 + dl) / 9, y - hh / 2 + 6], [x0 + i * (l0 + dl) / 9, y + hh / 2 - 6]], "rgba(120,50,30,.35)", 1);
    arr(g, x0 + l0 + dl, y, x0 + l0 + dl + 70 + 40 * k, y, C.signal, 3);
    tx(g, "F", x0 + l0 + dl + 80 + 40 * k, y + 6, { size: 20, weight: 700, color: C.signal });
    line(g, [[x0, y + 70], [x0 + l0, y + 70]], C.muted, 1.4); tx(g, "l₀", x0 + l0 / 2, y + 92, { size: 16, align: "center", color: C.muted, weight: 600 });
    line(g, [[x0 + l0, y + 58], [x0 + l0, y + 82]], C.muted, 1.2);
    if (dl > 4) { line(g, [[x0 + l0, y + 70], [x0 + l0 + dl, y + 70]], C.accent, 3); tx(g, "Δl", x0 + l0 + dl / 2, y + 92, { size: 16, align: "center", color: C.accent, weight: 700 }); }
    g.save(); g.strokeStyle = C.accent; g.setLineDash([4, 4]); g.beginPath(); g.ellipse(x0 + 150, y, 10, hh / 2 - 3, 0, 0, TAU); g.stroke(); g.restore();
    tx(g, "S", x0 + 140, y - hh / 2 - 10, { size: 16, weight: 700, color: C.accent });
    tx(g, "σ = F / S", 70, 60, { size: 18, weight: 700, fam: "mono" });
    tx(g, "ε = Δl / l₀", 260, 60, { size: 18, weight: 700, fam: "mono", color: C.accent });
    tx(g, "σ = E·ε", 70, 360, { size: 18, weight: 700, fam: "mono", color: C.signal });
  };

  /* kuchlanish–deformatsiya diagrammasi (qattiq jism) */
  A.bio_curve = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 360, sx = 440, sy = 290;
    const f = (e) => e < 0.2 ? e / 0.2 * 0.55 : e < 0.26 ? 0.55 + (e - 0.2) * 0.8 : e < 0.36 ? 0.6 + 0.01 * Math.sin((e - 0.26) * 60) : e < 0.85 ? 0.6 + 0.4 * Math.sin((e - 0.36) / 0.49 * PI / 2) : 1 - (e - 0.85) * 1.2;
    arr(g, ox, oy, ox + sx + 20, oy, C.ink, 1.6); arr(g, ox, oy, ox, oy - sy - 20, C.ink, 1.6);
    tx(g, "ε", ox + sx + 14, oy + 22, { size: 17, weight: 700 }); tx(g, "σ", ox - 26, oy - sy - 10, { size: 17, weight: 700 });
    const pts = []; for (let k = 0; k <= 200; k++) { const e = k / 200 * 0.95; pts.push([ox + e * sx, oy - f(e) * sy]); }
    line(g, pts, C.muted, 1.4, [5, 4]);
    const e1 = 0.95 * cyc(t, 6); const p2 = pts.filter((p) => p[0] <= ox + e1 * sx); line(g, p2, C.accent, 3);
    APP.draw.ball(g, ox + e1 * sx, oy - f(e1) * sy, 7, C.signal);
    const mk = (e, lab, dy) => { const X = ox + e * sx, Y = oy - f(e) * sy; g.fillStyle = C.ink; g.beginPath(); g.arc(X, Y, 3.5, 0, TAU); g.fill(); tx(g, lab, X + 6, Y + (dy || -10), { size: 14, weight: 700, fam: "mono" }); };
    mk(0.2, "A  σₚᵣ"); mk(0.26, "B  σₑₗ", -14); mk(0.33, "C  σₒ‘", 20); mk(0.85, "D  σₘₐₓ"); mk(0.95, "E", 4);
    line(g, [[ox + 0.2 * sx, oy], [ox + 0.2 * sx, oy - 0.55 * sy]], C.grid, 1, [3, 3]);
    tx(g, "σ = Eε", ox + 20, oy - 70, { size: 15, color: C.signal, weight: 700, fam: "mono" });
  };

  /* yumshoq to‘qima (J-egri chiziq) va suyak */
  A.bio_jcurve = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 350, sx = 420, sy = 270;
    arr(g, ox, oy, ox + sx + 20, oy, C.ink, 1.6); arr(g, ox, oy, ox, oy - sy - 20, C.ink, 1.6);
    tx(g, "ε", ox + sx + 14, oy + 22, { size: 17, weight: 700 }); tx(g, "σ", ox - 26, oy - sy - 10, { size: 17, weight: 700 });
    const bone = [], soft = [];
    for (let k = 0; k <= 100; k++) { const e = k / 100; bone.push([ox + e * 0.16 * sx, oy - e * 0.95 * sy]); soft.push([ox + e * sx, oy - (0.04 * e + 0.96 * Math.pow(e, 3.2)) * sy * 0.9]); }
    line(g, bone, C.ink, 3); line(g, soft, C.signal, 3);
    tx(g, "suyak / bone / кость", ox + 0.17 * sx + 8, oy - 0.9 * sy, { size: 13, weight: 600 });
    tx(g, "pay, teri / tendon, skin / сухожилие, кожа", ox + 0.25 * sx, oy - 0.95 * sy * 0.9 + 18, { size: 13, weight: 600, color: C.signal });
    // kollagen tolalari: to‘g‘rilanish
    const k = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 4));
    const bx = 250, by = 175;
    for (let i = 0; i < 4; i++) {
      const pts = []; for (let j = 0; j <= 60; j++) { const x = bx - 40 * k + j * (2 + 1.4 * k); pts.push([x, by + i * 11 + (1 - k) * 5 * Math.sin(j * 0.5 + i)]); }
      line(g, pts, "#b5651d", 2);
    }
    arr(g, bx + 125 + 44 * k, by + 16, bx + 160 + 44 * k, by + 16, C.signal, 2); arr(g, bx - 8 - 40 * k, by + 16, bx - 43 - 40 * k, by + 16, C.signal, 2);
    tx(g, "kollagen / collagen / коллаген", bx + 10, by + 62, { size: 12.5, color: C.muted });
  };

  /* viskoelastiklik: Maksvell va Kelvin–Foygt modellari, polzuchest */
  A.bio_visco = (g, t, C) => {
    panel(g, C);
    const s = cyc(t, 7) * 7;
    const spring = (x1, y1, x2) => APP.draw.spring(g, x1, y1, x2, y1, 6, 9, C.ink, 1.8);
    const dash = (x1, y, x2, ext) => { g.strokeStyle = C.ink; g.lineWidth = 1.8; line(g, [[x1, y], [x1 + 20, y]], C.ink, 1.8); g.strokeRect(x1 + 20, y - 14, 46, 28); line(g, [[x1 + 30 + ext, y - 10], [x1 + 30 + ext, y + 10]], C.accent, 3); line(g, [[x1 + 30 + ext, y], [x2, y]], C.ink, 1.8); };
    // Maksvell: ketma-ket
    tx(g, "Maxwell", 40, 60, { size: 15, weight: 700 });
    const on = s > 1 && s < 4.5, eM = on ? 18 + 12 * (s - 1) : s >= 4.5 ? 12 * 3.5 : 0, eS = on ? 18 : 0;
    g.fillStyle = C.muted; g.fillRect(30, 80, 8, 40);
    spring(38, 100, 140 + eS); dash(140 + eS, 100, 250 + eS + eM, Math.min(eM, 30));
    if (on) { arr(g, 250 + eS + eM, 100, 290 + eS + eM, 100, C.signal, 2.4); tx(g, "σ", 296 + eS + eM, 106, { weight: 700, color: C.signal }); }
    // Kelvin–Foygt: parallel
    tx(g, "Kelvin–Voigt", 40, 170, { size: 15, weight: 700 });
    const eK = s > 1 ? (s < 4.5 ? 60 * (1 - Math.exp(-(s - 1) / 0.9)) : 60 * (1 - Math.exp(-3.5 / 0.9)) * Math.exp(-(s - 4.5) / 0.9)) : 0;
    g.fillStyle = C.muted; g.fillRect(30, 185, 8, 70);
    line(g, [[38, 220], [50, 220]], C.ink, 1.8); line(g, [[50, 198], [50, 242]], C.ink, 1.8);
    spring(50, 198, 170 + eK); dash(50, 242, 170 + eK, Math.min(eK * 0.5, 30));
    line(g, [[170 + eK, 198], [170 + eK, 242]], C.ink, 1.8); line(g, [[170 + eK, 220], [190 + eK, 220]], C.ink, 1.8);
    if (s > 1 && s < 4.5) { arr(g, 190 + eK, 220, 230 + eK, 220, C.signal, 2.4); tx(g, "σ", 236 + eK, 226, { weight: 700, color: C.signal }); }
    // ε(t) grafigi
    const ox = 330, oy = 380, gw = 200, gh = 120;
    arr(g, ox, oy, ox + gw + 10, oy, C.ink, 1.2); arr(g, ox, oy, ox, oy - gh - 10, C.ink, 1.2);
    tx(g, "t", ox + gw + 6, oy + 16, { weight: 700 }); tx(g, "ε", ox - 16, oy - gh, { weight: 700 });
    const pm = [], pk = [];
    for (let k = 0; k <= 100; k++) { const tt = k / 100 * 7, X = ox + k / 100 * gw;
      const m = tt < 1 ? 0 : tt < 4.5 ? 0.25 + 0.15 * (tt - 1) : 0.15 * 3.5; pm.push([X, oy - m * gh / 0.8]);
      const kk = tt < 1 ? 0 : tt < 4.5 ? 0.75 * (1 - Math.exp(-(tt - 1) / 0.9)) : 0.75 * (1 - Math.exp(-3.5 / 0.9)) * Math.exp(-(tt - 4.5) / 0.9); pk.push([X, oy - kk * gh / 0.8]); }
    line(g, pm, C.accent, 2.2); line(g, pk, C.signal, 2.2);
    line(g, [[ox + s / 7 * gw, oy], [ox + s / 7 * gw, oy - gh]], C.muted, 1, [3, 3]);
    tx(g, "Maxwell", ox + gw - 60, oy - gh * 0.62, { size: 12, color: C.accent, weight: 700 }); tx(g, "K–V", ox + 70, oy - gh * 0.98, { size: 12, color: C.signal, weight: 700 });
  };

  /* naysimon suyakning egilishi: siqilish va cho‘zilish tomonlari */
  A.bio_bone = (g, t, C) => {
    panel(g, C);
    const k = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 3.4)), b = 26 * k;
    const x0 = 80, x1 = 480, yc = 170;
    const yAt = (x) => yc + b * Math.sin(PI * (x - x0) / (x1 - x0));
    const top = [], bot = [], inT = [], inB = [];
    for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60, y = yAt(x); top.push([x, y - 34]); bot.push([x, y + 34]); inT.push([x, y - 18]); inB.push([x, y + 18]); }
    g.fillStyle = "#efe6d2"; g.beginPath(); top.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); bot.slice().reverse().forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    g.fillStyle = "#d7b48b"; g.beginPath(); inT.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); inB.slice().reverse().forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    line(g, top, C.ink, 1.6); line(g, bot, C.ink, 1.6);
    // tayanchlar va kuch
    g.fillStyle = C.muted; [[x0 + 10, yc + 34], [x1 - 10, yc + 34]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 22); g.lineTo(x + 14, y + 22); g.closePath(); g.fill(); });
    arr(g, (x0 + x1) / 2, yc - 110, (x0 + x1) / 2, yc - 40 + b, C.signal, 3); tx(g, "F", (x0 + x1) / 2 + 10, yc - 90, { size: 18, weight: 700, color: C.signal });
    // kuchlanish strelkalari
    for (let i = 1; i < 6; i++) { const x = x0 + (x1 - x0) * i / 6, y = yAt(x); const s = 10 + 16 * k;
      arr(g, x - s, y - 44, x - 2, y - 44, C.accent, 1.6); arr(g, x + s, y - 44, x + 2, y - 44, C.accent, 1.6);
      arr(g, x - 2, y + 46, x - s, y + 46, C.bad, 1.6); arr(g, x + 2, y + 46, x + s, y + 46, C.bad, 1.6); }
    tx(g, "siqilish / compression / сжатие", 150, yc - 64, { size: 12.5, color: C.accent, weight: 700 });
    tx(g, "cho‘zilish / tension / растяжение", 150, yc + 78 + b, { size: 12.5, color: C.bad, weight: 700 });
    // kesim: quvur va yaxlit sterjen
    const cy = 330;
    g.fillStyle = "#efe6d2"; g.beginPath(); g.arc(170, cy, 40, 0, TAU); g.fill(); g.fillStyle = "#d7b48b"; g.beginPath(); g.arc(170, cy, 24, 0, TAU); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 1.4; g.beginPath(); g.arc(170, cy, 40, 0, TAU); g.stroke();
    g.fillStyle = "#efe6d2"; g.beginPath(); g.arc(380, cy, 32, 0, TAU); g.fill(); g.beginPath(); g.arc(380, cy, 32, 0, TAU); g.stroke();
    tx(g, "I = π(R⁴ − r⁴)/4", 230, cy + 6, { size: 14, fam: "mono", weight: 700 });
  };

  const sl = [
    {
      title: { uz: "Biomexanika nimani o‘rganadi", en: "What biomechanics studies", ru: "Что изучает биомеханика" },
      points: {
        uz: ["Suyak, pay, tog‘ay, mushak, teri va tomir devori — har biri o‘ziga xos mexanik xossaga ega", "Shikastlanish, sinish, protez va implant tanlash — mexanik kattaliklar bilan tushuntiriladi", "Ma’ruza rejasi: deformatsiya, Guk qonuni, σ–ε diagramma, suyak, yumshoq to‘qima, viskoelastiklik"],
        en: ["Bone, tendon, cartilage, muscle, skin and vessel walls each have their own mechanical properties", "Injuries, fractures and the choice of prostheses and implants are explained with mechanical quantities", "Plan: deformation, Hooke's law, the σ–ε diagram, bone, soft tissue, viscoelasticity"],
        ru: ["Кость, сухожилие, хрящ, мышца, кожа и стенка сосуда обладают своими механическими свойствами", "Травмы, переломы, выбор протезов и имплантов объясняются механическими величинами", "План: деформация, закон Гука, диаграмма σ–ε, кость, мягкие ткани, вязкоупругость"]
      },
      narration: {
        uz: "Bugungi ma’ruzada qattiq jismlar va biologik to‘qimalarning mexanik xossalarini o‘rganamiz. Organizmdagi har bir to‘qima — suyak, pay, tog‘ay, mushak, teri va tomir devori — tashqi kuchga turlicha javob beradi. Shifokor uchun bu bilim sinishlar, cho‘zilishlar va implantlarni to‘g‘ri tushunishga yordam beradi.",
        en: "In today's lecture we study the mechanical properties of solids and biological tissues. Every tissue in the body, whether bone, tendon, cartilage, muscle, skin or vessel wall, responds to external force in its own way. For a physician this knowledge helps to understand fractures, sprains and implants correctly.",
        ru: "Сегодня мы изучаем механические свойства твёрдых тел и биологических тканей. Каждая ткань организма — кость, сухожилие, хрящ, мышца, кожа и стенка сосуда — по-своему отвечает на внешнюю силу. Врачу эти знания помогают правильно понимать переломы, растяжения и импланты."
      }
    },
    {
      title: { uz: "Deformatsiya turlari", en: "Types of deformation", ru: "Виды деформации" },
      points: {
        uz: ["Cho‘zilish va siqilish — umurtqa, son suyagi, paylar", "Siljish (sdvig) — bo‘g‘im tog‘ayi, teri", "Egilish va buralish — naysimon suyaklar, sport jarohatlari", "Elastik deformatsiya kuch olingach yo‘qoladi, plastik deformatsiya qoladi"],
        en: ["Tension and compression: spine, femur, tendons", "Shear: joint cartilage, skin", "Bending and torsion: long bones, sports injuries", "Elastic deformation disappears when the force is removed; plastic deformation remains"],
        ru: ["Растяжение и сжатие: позвоночник, бедренная кость, сухожилия", "Сдвиг: суставной хрящ, кожа", "Изгиб и кручение: трубчатые кости, спортивные травмы", "Упругая деформация исчезает после снятия нагрузки, пластическая остаётся"]
      },
      narration: {
        uz: "Jism shakli yoki o‘lchamining tashqi kuch ta’sirida o‘zgarishi deformatsiya deyiladi. Asosiy turlari cho‘zilish, siqilish, siljish, egilish va buralishdir; murakkab deformatsiyalar shularning yig‘indisidir. Agar kuch olingach jism avvalgi holatiga qaytsa, deformatsiya elastik, qaytmasa plastik deyiladi.",
        en: "A change in the shape or size of a body under external force is called deformation. The basic types are tension, compression, shear, bending and torsion; complex deformations are combinations of these. If the body returns to its original state when the force is removed, the deformation is elastic; if it does not, it is plastic.",
        ru: "Изменение формы или размеров тела под действием внешней силы называется деформацией. Основные виды — растяжение, сжатие, сдвиг, изгиб и кручение; сложные деформации складываются из них. Если после снятия силы тело возвращается в исходное состояние, деформация упругая, если нет — пластическая."
      }
    },
    {
      title: { uz: "Mexanik kuchlanish va nisbiy deformatsiya", en: "Stress and strain", ru: "Механическое напряжение и относительная деформация" },
      points: {
        uz: ["Kuchlanish σ = F/S — kesim yuzasiga to‘g‘ri keladigan kuch, Pa", "Nisbiy deformatsiya ε = Δl/l₀ — o‘lchamsiz", "Bir xil kuch ingichka payda katta kuchlanish hosil qiladi"],
        en: ["Stress σ = F/S is force per cross-sectional area, Pa", "Strain ε = Δl/l₀ is dimensionless", "The same force creates a larger stress in a thinner tendon"],
        ru: ["Напряжение σ = F/S — сила на единицу площади сечения, Па", "Относительная деформация ε = Δl/l₀ безразмерна", "Одна и та же сила создаёт большее напряжение в тонком сухожилии"]
      },
      formula: "\\sigma=\\dfrac{F}{S},\\qquad \\varepsilon=\\dfrac{\\Delta l}{l_0}",
      anim: "bio_stretch",
      narration: {
        uz: "Deformatsiyani miqdoriy tavsiflash uchun ikki kattalik kiritiladi. Mexanik kuchlanish sigma kuchning kesim yuzasiga nisbatiga teng va paskalda o‘lchanadi. Nisbiy deformatsiya epsilon esa uzayishning boshlang‘ich uzunlikka nisbati bo‘lib, o‘lchamsiz kattalikdir.",
        en: "Two quantities describe deformation numerically. Stress sigma equals force divided by cross-sectional area and is measured in pascals. Strain epsilon is the elongation divided by the original length, a dimensionless quantity.",
        ru: "Для количественного описания деформации вводят две величины. Механическое напряжение сигма равно отношению силы к площади сечения и измеряется в паскалях. Относительная деформация эпсилон — это удлинение, делённое на начальную длину; она безразмерна."
      }
    },
    {
      title: { uz: "Guk qonuni va Yung moduli", en: "Hooke's law and Young's modulus", ru: "Закон Гука и модуль Юнга" },
      points: {
        uz: ["Kichik deformatsiyalarda σ = Eε", "Kortikal suyak E ≈ 18 GPa, pay ≈ 1 GPa, tog‘ay ≈ 1–10 MPa", "Arteriya devori ≈ 0,5–1 MPa, bo‘shashgan mushak ≈ 10–100 kPa", "Taqqoslash: po‘lat ≈ 200 GPa"],
        en: ["For small strains σ = Eε", "Cortical bone E ≈ 18 GPa, tendon ≈ 1 GPa, cartilage ≈ 1–10 MPa", "Artery wall ≈ 0.5–1 MPa, relaxed muscle ≈ 10–100 kPa", "For comparison: steel ≈ 200 GPa"],
        ru: ["При малых деформациях σ = Eε", "Кортикальная кость E ≈ 18 ГПа, сухожилие ≈ 1 ГПа, хрящ ≈ 1–10 МПа", "Стенка артерии ≈ 0,5–1 МПа, расслабленная мышца ≈ 10–100 кПа", "Для сравнения: сталь ≈ 200 ГПа"]
      },
      formula: "\\sigma=E\\,\\varepsilon,\\qquad F=\\dfrac{ES}{l_0}\\,\\Delta l",
      narration: {
        uz: "Elastik sohada kuchlanish nisbiy deformatsiyaga to‘g‘ri proporsional: bu Guk qonuni. Proporsionallik koeffitsiyenti E Yung moduli deyiladi va materialning bikrligini ko‘rsatadi. To‘qimalarning Yung moduli bir necha tartibga farq qiladi: suyak taxminan o‘n sakkiz gigapaskal, pay bir gigapaskal, mushak esa bor-yo‘g‘i o‘nlab kilopaskal.",
        en: "In the elastic region stress is directly proportional to strain: this is Hooke's law. The coefficient E is called Young's modulus and shows how stiff a material is. Tissue moduli differ by several orders of magnitude: bone is about eighteen gigapascals, tendon about one gigapascal, and muscle only tens of kilopascals.",
        ru: "В упругой области напряжение прямо пропорционально деформации: это закон Гука. Коэффициент E называется модулем Юнга и характеризует жёсткость материала. Модули тканей различаются на несколько порядков: у кости около восемнадцати гигапаскалей, у сухожилия около одного гигапаскаля, а у мышцы лишь десятки килопаскалей."
      }
    },
    {
      title: { uz: "Kuchlanish–deformatsiya diagrammasi", en: "The stress–strain diagram", ru: "Диаграмма напряжение–деформация" },
      points: {
        uz: ["OA — proporsionallik sohasi (Guk qonuni bajariladi)", "B — elastiklik chegarasi; C — oquvchanlik chegarasi", "D — mustahkamlik chegarasi σₘₐₓ; E — uzilish", "Mo‘rt jism (suyak) plastik sohasiz sinadi"],
        en: ["OA: proportional region (Hooke's law holds)", "B: elastic limit; C: yield point", "D: ultimate strength σₘₐₓ; E: fracture", "A brittle body (bone) breaks with almost no plastic region"],
        ru: ["OA — область пропорциональности (выполняется закон Гука)", "B — предел упругости; C — предел текучести", "D — предел прочности σₘₐₓ; E — разрыв", "Хрупкое тело (кость) разрушается почти без пластической области"]
      },
      anim: "bio_curve",
      narration: {
        uz: "Namunani asta-sekin cho‘zib, kuchlanishning deformatsiyaga bog‘lanishini chizamiz. Boshida chiziq to‘g‘ri — bu Guk qonuni sohasi; elastiklik chegarasidan keyin qoldiq deformatsiya paydo bo‘ladi. Mustahkamlik chegarasi materialning chidashi mumkin bo‘lgan eng katta kuchlanishdir; suyak kabi mo‘rt materiallar unga yetgach deyarli plastik deformatsiyasiz sinadi.",
        en: "We stretch a sample slowly and plot stress against strain. At first the graph is a straight line, the region of Hooke's law; beyond the elastic limit a permanent deformation appears. The ultimate strength is the largest stress the material can bear; brittle materials such as bone break at that point with almost no plastic deformation.",
        ru: "Медленно растягивая образец, строим зависимость напряжения от деформации. Вначале график прямой — это область закона Гука; за пределом упругости появляется остаточная деформация. Предел прочности — наибольшее напряжение, которое выдерживает материал; хрупкие материалы, например кость, разрушаются почти без пластической деформации."
      }
    },
    {
      title: { uz: "Siljish, hajmiy siqilish va Puasson koeffitsiyenti", en: "Shear, bulk compression and Poisson's ratio", ru: "Сдвиг, всестороннее сжатие и коэффициент Пуассона" },
      points: {
        uz: ["Siljish: τ = Gγ, G — siljish moduli", "Hajmiy siqilish: Δp = −K·ΔV/V", "Puasson koeffitsiyenti μ = ε⊥/ε∥: suyak ≈ 0,3, yumshoq to‘qima ≈ 0,5", "μ ≈ 0,5 — to‘qima deyarli siqilmaydi (suvga boy)"],
        en: ["Shear: τ = Gγ, where G is the shear modulus", "Bulk compression: Δp = −K·ΔV/V", "Poisson's ratio μ = ε⊥/ε∥: bone ≈ 0.3, soft tissue ≈ 0.5", "μ ≈ 0.5 means the tissue is almost incompressible (water-rich)"],
        ru: ["Сдвиг: τ = Gγ, G — модуль сдвига", "Всестороннее сжатие: Δp = −K·ΔV/V", "Коэффициент Пуассона μ = ε⊥/ε∥: кость ≈ 0,3, мягкая ткань ≈ 0,5", "μ ≈ 0,5 — ткань практически несжимаема (богата водой)"]
      },
      formula: "\\tau=G\\gamma,\\qquad G=\\dfrac{E}{2(1+\\mu)}",
      narration: {
        uz: "Siljishda kuch sirtga parallel ta’sir qiladi va qatlamlar bir-biriga nisbatan suriladi; bunda urinma kuchlanish siljish burchagiga proporsional. Cho‘zilgan jism ko‘ndalang yo‘nalishda ingichkalashadi; ko‘ndalang va bo‘ylama deformatsiyalar nisbati Puasson koeffitsiyenti deyiladi. Suvga boy yumshoq to‘qimalarda u yarimga yaqin, ya’ni hajm deyarli o‘zgarmaydi.",
        en: "In shear the force acts parallel to the surface and layers slide over one another; the shear stress is proportional to the shear angle. A stretched body becomes thinner sideways; the ratio of lateral to longitudinal strain is Poisson's ratio. In water-rich soft tissue it is close to one half, which means the volume hardly changes.",
        ru: "При сдвиге сила действует параллельно поверхности, и слои смещаются друг относительно друга; касательное напряжение пропорционально углу сдвига. Растянутое тело утончается в поперечном направлении; отношение поперечной и продольной деформаций — коэффициент Пуассона. В богатых водой мягких тканях он близок к половине, то есть объём почти не меняется."
      }
    },
    {
      title: { uz: "Elastik deformatsiya energiyasi", en: "Energy of elastic deformation", ru: "Энергия упругой деформации" },
      points: {
        uz: ["Birlik hajmdagi energiya w = σε/2 = Eε²/2", "Ahil payi yugurishda energiyani to‘plab, keyin qaytaradi (≈ 90 %)", "Bo‘g‘im tog‘ayi va umurtqalararo disklar zarbani yumshatadi"],
        en: ["Energy per unit volume w = σε/2 = Eε²/2", "The Achilles tendon stores energy during running and returns about 90 % of it", "Joint cartilage and intervertebral discs absorb impacts"],
        ru: ["Энергия в единице объёма w = σε/2 = Eε²/2", "Ахиллово сухожилие запасает энергию при беге и возвращает около 90 %", "Суставной хрящ и межпозвонковые диски смягчают удары"]
      },
      formula: "w=\\dfrac{\\sigma\\varepsilon}{2}=\\dfrac{E\\varepsilon^{2}}{2},\\qquad W=\\dfrac{k(\\Delta l)^{2}}{2}",
      narration: {
        uz: "Elastik deformatsiyalangan jismda potensial energiya to‘planadi; uning hajm birligiga to‘g‘ri keladigan qiymati kuchlanish bilan deformatsiya ko‘paytmasining yarmiga teng. Organizm bundan foydalanadi: yugurishda Ahil payi har qadamda energiyani yig‘ib, keyingi itarilishda qaytaradi. Tog‘ay va disklar esa zarba energiyasini yutib, suyaklarni himoya qiladi.",
        en: "An elastically deformed body stores potential energy; per unit volume it equals half the product of stress and strain. The body uses this: when running, the Achilles tendon stores energy at each step and returns it in the next push-off. Cartilage and discs absorb impact energy and protect the bones.",
        ru: "В упруго деформированном теле запасается потенциальная энергия; в единице объёма она равна половине произведения напряжения на деформацию. Организм этим пользуется: при беге ахиллово сухожилие на каждом шаге запасает энергию и возвращает её при отталкивании. Хрящи и диски поглощают энергию удара и защищают кости."
      }
    },
    {
      title: { uz: "Suyak to‘qimasi — tabiiy kompozit", en: "Bone: a natural composite", ru: "Костная ткань — природный композит" },
      points: {
        uz: ["Mineral (gidroksiapatit, ~70 %) bikrlik beradi, kollagen — egiluvchanlik", "Siqilishda mustahkamlik ≈ 170 MPa, cho‘zilishda ≈ 120 MPa", "Egilishda bir tomon siqiladi, ikkinchisi cho‘ziladi — sinish cho‘zilgan tomondan boshlanadi", "Naysimon shakl: kam massada katta egilish bikrligi"],
        en: ["Mineral (hydroxyapatite, ~70 %) gives stiffness, collagen gives toughness", "Strength ≈ 170 MPa in compression and ≈ 120 MPa in tension", "In bending one side is compressed and the other stretched; fracture starts on the stretched side", "Tubular shape: high bending stiffness at low mass"],
        ru: ["Минерал (гидроксиапатит, ~70 %) даёт жёсткость, коллаген — вязкость", "Прочность ≈ 170 МПа при сжатии и ≈ 120 МПа при растяжении", "При изгибе одна сторона сжимается, другая растягивается — перелом начинается с растянутой стороны", "Трубчатая форма: большая жёсткость на изгиб при малой массе"]
      },
      anim: "bio_bone",
      narration: {
        uz: "Suyak mineral kristallar va kollagen tolalaridan tuzilgan kompozit materialdir: mineral unga bikrlik, kollagen esa sinishga chidamlilik beradi. Suyak siqilishga cho‘zilishdan yaxshiroq chidaydi, shuning uchun egilishda sinish odatda cho‘zilgan tomondan boshlanadi. Naysimon suyakda material o‘qdan uzoqda joylashgani uchun u kam massa bilan katta egilish bikrligiga ega.",
        en: "Bone is a composite of mineral crystals and collagen fibres: the mineral gives it stiffness and the collagen gives resistance to fracture. Bone withstands compression better than tension, so in bending a fracture usually starts on the stretched side. In a tubular bone the material lies far from the axis, giving high bending stiffness with little mass.",
        ru: "Кость — композит из минеральных кристаллов и коллагеновых волокон: минерал придаёт ей жёсткость, а коллаген — сопротивление разрушению. Кость лучше выдерживает сжатие, чем растяжение, поэтому при изгибе перелом обычно начинается с растянутой стороны. В трубчатой кости материал удалён от оси, что даёт большую жёсткость на изгиб при малой массе."
      }
    },
    {
      title: { uz: "Yumshoq to‘qimalar: J-simon egri chiziq", en: "Soft tissues: the J-shaped curve", ru: "Мягкие ткани: J-образная кривая" },
      points: {
        uz: ["Kollagen tolalari dastlab burmalangan — kichik kuchda oson cho‘ziladi", "Tolalar to‘g‘rilangach bikrlik keskin ortadi", "Elastin katta (100 % gacha) elastik cho‘zilishni ta’minlaydi", "Teri, pay, tomir devori Guk qonuniga bo‘ysunmaydi"],
        en: ["Collagen fibres are crimped at first, so the tissue stretches easily under small force", "Once the fibres straighten, stiffness rises sharply", "Elastin provides large elastic stretch (up to 100 %)", "Skin, tendon and vessel walls do not obey Hooke's law"],
        ru: ["Коллагеновые волокна вначале извиты — ткань легко растягивается малой силой", "После распрямления волокон жёсткость резко растёт", "Эластин обеспечивает большое упругое растяжение (до 100 %)", "Кожа, сухожилие и стенка сосуда не подчиняются закону Гука"]
      },
      anim: "bio_jcurve",
      narration: {
        uz: "Yumshoq to‘qimalarning kuchlanish–deformatsiya egri chizig‘i J harfiga o‘xshaydi. Avval burmalangan kollagen tolalari to‘g‘rilanadi va to‘qima oson cho‘ziladi; tolalar tortilgach bikrlik keskin ortadi. Bu himoya mexanizmi: kichik yuklamada to‘qima yumshoq, katta yuklamada esa uzilishga qarshilik ko‘rsatadi.",
        en: "The stress–strain curve of soft tissue looks like the letter J. First the crimped collagen fibres straighten and the tissue stretches easily; once the fibres are taut the stiffness rises sharply. This is a protective mechanism: under small loads the tissue is soft, under large loads it resists rupture.",
        ru: "Кривая напряжение–деформация мягких тканей похожа на букву J. Сначала распрямляются извитые коллагеновые волокна, и ткань легко растягивается; когда волокна натянуты, жёсткость резко возрастает. Это защитный механизм: при малой нагрузке ткань мягкая, при большой — сопротивляется разрыву."
      }
    },
    {
      title: { uz: "Viskoelastiklik: polzuchest va relaksatsiya", en: "Viscoelasticity: creep and relaxation", ru: "Вязкоупругость: ползучесть и релаксация" },
      points: {
        uz: ["Prujina — elastik xossa (E), porshen — qovushoq xossa (η)", "Maksvell modeli: ketma-ket ulanish → kuchlanish relaksatsiyasi", "Kelvin–Foygt modeli: parallel ulanish → kechikuvchi deformatsiya (polzuchest)", "Relaksatsiya vaqti τ = η/E"],
        en: ["Spring: elastic property (E); dashpot: viscous property (η)", "Maxwell model: elements in series → stress relaxation", "Kelvin–Voigt model: elements in parallel → delayed strain (creep)", "Relaxation time τ = η/E"],
        ru: ["Пружина — упругое свойство (E), поршень — вязкое (η)", "Модель Максвелла: последовательное соединение → релаксация напряжения", "Модель Кельвина–Фойгта: параллельное соединение → запаздывающая деформация (ползучесть)", "Время релаксации τ = η/E"]
      },
      formula: "\\sigma(t)=\\sigma_0\\,e^{-t/\\tau},\\qquad \\varepsilon(t)=\\dfrac{\\sigma}{E}\\left(1-e^{-t/\\tau}\\right),\\qquad \\tau=\\dfrac{\\eta}{E}",
      anim: "bio_visco",
      narration: {
        uz: "Biologik to‘qimalar bir vaqtda ham elastik, ham qovushoq xossaga ega; bu viskoelastiklik deyiladi. Uni prujina va qovushoq suyuqlikli porshen modellari bilan tasvirlaymiz. Ketma-ket ulangan Maksvell modeli doimiy deformatsiyada kuchlanishning kamayishini, parallel Kelvin–Foygt modeli esa doimiy yukda deformatsiyaning asta-sekin ortishini tushuntiradi.",
        en: "Biological tissues are elastic and viscous at the same time; this is called viscoelasticity. We model it with springs and dashpots filled with viscous fluid. The series Maxwell model explains how stress falls at constant strain, and the parallel Kelvin–Voigt model explains how strain grows slowly under a constant load.",
        ru: "Биологические ткани одновременно упруги и вязки; это называется вязкоупругостью. Её описывают моделями из пружин и поршней с вязкой жидкостью. Последовательная модель Максвелла объясняет спад напряжения при постоянной деформации, а параллельная модель Кельвина–Фойгта — медленный рост деформации при постоянной нагрузке."
      }
    },
    {
      title: { uz: "Tomir devori va Laplas qonuni", en: "The vessel wall and Laplace's law", ru: "Стенка сосуда и закон Лапласа" },
      points: {
        uz: ["Silindrik tomir devoridagi taranglik T = pR", "Devor kuchlanishi σ = pR/h (h — devor qalinligi)", "Anevrizma: R ortadi → T ortadi → tomir yana kengayadi", "Kapillyarlar ingichka devorga qaramay yorilmaydi — R juda kichik"],
        en: ["Tension in the wall of a cylindrical vessel T = pR", "Wall stress σ = pR/h (h is wall thickness)", "Aneurysm: R grows → T grows → the vessel widens further", "Capillaries do not burst despite thin walls because R is very small"],
        ru: ["Натяжение стенки цилиндрического сосуда T = pR", "Напряжение в стенке σ = pR/h (h — толщина стенки)", "Аневризма: R растёт → T растёт → сосуд расширяется дальше", "Капилляры не разрываются при тонкой стенке, потому что R очень мал"]
      },
      formula: "T=p\\,R,\\qquad \\sigma=\\dfrac{pR}{h}",
      narration: {
        uz: "Tomir ichidagi bosim devorni cho‘zadi; silindrik tomir uchun devor tarangligi bosim bilan radius ko‘paytmasiga teng, bu Laplas qonuni. Shu sababli aortada devor qalin va mustahkam, kapillyarda esa radius juda kichik bo‘lgani uchun yupqa devor ham yetarli. Anevrizmada radius ortishi taranglikni oshiradi va bu xavfli musbat teskari aloqa hosil qiladi.",
        en: "Pressure inside a vessel stretches its wall; for a cylindrical vessel the wall tension equals pressure times radius, which is Laplace's law. That is why the aorta has a thick, strong wall, while in a capillary the radius is so small that a thin wall is enough. In an aneurysm the growing radius raises the tension, creating a dangerous positive feedback.",
        ru: "Давление внутри сосуда растягивает его стенку; для цилиндрического сосуда натяжение стенки равно произведению давления на радиус — это закон Лапласа. Поэтому у аорты толстая прочная стенка, а у капилляра радиус так мал, что достаточно тонкой стенки. При аневризме рост радиуса увеличивает натяжение, и возникает опасная положительная обратная связь."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["σ = F/S, ε = Δl/l₀, elastik sohada σ = Eε", "Suyak — bikr va mo‘rt kompozit; yumshoq to‘qima — J-simon egri chiziq", "To‘qimalar viskoelastik: polzuchest va relaksatsiya, τ = η/E", "Laplas qonuni: T = pR — tomir va anevrizma mexanikasi"],
        en: ["σ = F/S, ε = Δl/l₀, and σ = Eε in the elastic region", "Bone is a stiff, brittle composite; soft tissue follows a J-shaped curve", "Tissues are viscoelastic: creep and relaxation, τ = η/E", "Laplace's law T = pR explains vessel and aneurysm mechanics"],
        ru: ["σ = F/S, ε = Δl/l₀, в упругой области σ = Eε", "Кость — жёсткий хрупкий композит; мягкая ткань — J-образная кривая", "Ткани вязкоупруги: ползучесть и релаксация, τ = η/E", "Закон Лапласа T = pR — механика сосудов и аневризм"]
      },
      narration: {
        uz: "Xulosa qilamiz. Kuchlanish va nisbiy deformatsiya Yung moduli orqali bog‘lanadi; suyak bikr va mo‘rt, yumshoq to‘qimalar esa J-simon egri chiziqqa ega va viskoelastik. Laboratoriya ishida Yung modulini o‘zimiz o‘lchaymiz, keyingi ma’ruzada esa akustika va tovushning tibbiyotdagi qo‘llanilishiga o‘tamiz.",
        en: "To sum up. Stress and strain are linked by Young's modulus; bone is stiff and brittle, while soft tissues follow a J-shaped curve and are viscoelastic. In the lab we will measure Young's modulus ourselves, and in the next lecture we move on to acoustics and the medical uses of sound.",
        ru: "Подведём итоги. Напряжение и деформация связаны модулем Юнга; кость жёсткая и хрупкая, а мягкие ткани имеют J-образную кривую и вязкоупруги. В лабораторной работе мы сами измерим модуль Юнга, а на следующей лекции перейдём к акустике и применению звука в медицине."
      }
    },
  ];
  B.LECTURES.L01 = {
    title: { uz: "Qattiq jismlar va biologik to‘qimalarning mexanik xossalari", en: "Mechanical properties of solids and biological tissues", ru: "Механические свойства твёрдых тел и биологических тканей" },
    slides: sl,
  };
})(window.BIO);

/* ==== L02.js ==== */
/* Biofizika — 2-ma'ruza: Akustika asoslari va tovushning tibbiyotda qo'llanilishi */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* bo‘ylama to‘lqin: zichlanish va siyraklanish */
  A.bio_soundwave = (g, t, C) => {
    panel(g, C);
    const k = TAU / 160, w = TAU * 0.6;
    for (let i = 0; i < 34; i++) for (let j = 0; j < 9; j++) {
      const x0 = 40 + i * 14.5, y = 70 + j * 18;
      const x = x0 + 9 * Math.sin(k * x0 - w * t);
      g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill();
    }
    const pts = []; for (let x = 40; x <= 520; x += 4) pts.push([x, 320 - 50 * Math.cos(k * x - w * t)]);
    line(g, [[40, 320], [520, 320]], C.grid, 1); line(g, pts, C.signal, 2.4);
    tx(g, "Δp", 22, 270, { size: 15, weight: 700, color: C.signal }); tx(g, "x", 526, 336, { weight: 700 });
    const x1 = 40 + ((w * t / k) % 160);
    line(g, [[x1 + 40, 250], [x1 + 200, 250]], C.ink, 1.4); tx(g, "λ", x1 + 114, 244, { size: 16, weight: 700 });
    tx(g, "v = λν", 380, 380, { size: 17, weight: 700, fam: "mono" });
  };

  /* eshitish sohasi: eshitish va og‘riq chegaralari */
  A.bio_audiogram = (g, t, C) => {
    panel(g, C);
    const ox = 80, oy = 360, gw = 440, gh = 300;
    const X = (f) => ox + (Math.log10(f) - Math.log10(16)) / (Math.log10(20000) - Math.log10(16)) * gw, Y = (L) => oy - (L + 10) / 150 * gh;
    for (const f of [20, 100, 1000, 10000]) { line(g, [[X(f), oy], [X(f), oy - gh]], C.grid, 1); tx(g, f >= 1000 ? f / 1000 + "k" : String(f), X(f), oy + 18, { size: 12, align: "center", fam: "mono", color: C.muted }); }
    for (let L = 0; L <= 140; L += 20) { line(g, [[ox, Y(L)], [ox + gw, Y(L)]], C.grid, 1); tx(g, String(L), ox - 8, Y(L) + 4, { size: 12, align: "right", fam: "mono", color: C.muted }); }
    const thr = (f) => { const x = Math.log10(f); return 3.64 * Math.pow(f / 1000, -0.8) - 6.5 * Math.exp(-0.6 * Math.pow(f / 1000 - 3.3, 2)) + 1e-3 * Math.pow(f / 1000, 4); };
    const p1 = [], p2 = [];
    for (let i = 0; i <= 120; i++) { const f = 16 * Math.pow(20000 / 16, i / 120); p1.push([X(f), Y(Math.min(140, thr(f)))]); p2.push([X(f), Y(120 + 8 * Math.pow(Math.abs(Math.log10(f / 1000)), 1.6))]); }
    g.fillStyle = C.accentSoft || "rgba(35,72,208,.12)"; g.beginPath(); p1.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); p2.slice().reverse().forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    line(g, p1, C.accent, 2.6); line(g, p2, C.bad, 2.6);
    const f = 16 * Math.pow(20000 / 16, 0.5 + 0.45 * Math.sin(t * 0.7));
    APP.draw.ball(g, X(f), Y(thr(f)), 6, C.signal);
    tx(g, "ν, Hz", ox + gw - 30, oy + 36, { size: 13, weight: 700 }); tx(g, "L, dB", ox - 60, oy - gh - 8, { size: 13, weight: 700 });
    tx(g, "I₀ = 10⁻¹² W/m² (1 kHz)", X(400), Y(-4) + 2, { size: 12, color: C.accent, weight: 700 });
  };

  /* ikki muhit chegarasida qaytish */
  A.bio_reflect = (g, t, C) => {
    panel(g, C);
    const mid = 280;
    g.fillStyle = C.dark ? "#1b2b48" : "#e8f1ff"; g.fillRect(14, 40, mid - 14, 330);
    g.fillStyle = C.dark ? "#4a2a2a" : "#fbe3d6"; g.fillRect(mid, 40, W - 14 - mid, 330);
    line(g, [[mid, 40], [mid, 370]], C.ink, 2);
    tx(g, "Z₁ = ρ₁v₁", 60, 70, { size: 16, weight: 700, fam: "mono" }); tx(g, "Z₂ = ρ₂v₂", 330, 70, { size: 16, weight: 700, fam: "mono" });
    const ph = cyc(t, 2.6), xp = 30 + ph * 2 * (mid - 30);
    const inc = [], ref = [], tr = [];
    for (let x = 30; x <= mid; x += 3) inc.push([x, 160 + 26 * Math.sin((x - xp) * 0.12) * Math.exp(-Math.pow((x - xp) / 50, 2))]);
    line(g, inc, C.accent, 2.4);
    if (xp > mid) {
      const d = xp - mid;
      for (let x = 30; x <= mid; x += 3) ref.push([x, 250 + 0.5 * 26 * Math.sin((x - (mid - d)) * 0.12) * Math.exp(-Math.pow((x - (mid - d)) / 50, 2))]);
      for (let x = mid; x <= 540; x += 3) tr.push([x, 160 + 0.8 * 26 * Math.sin((x - (mid + d * 0.6)) * 0.2) * Math.exp(-Math.pow((x - (mid + d * 0.6)) / 32, 2))]);
      line(g, ref, C.signal, 2.4); line(g, tr, C.good, 2.4);
    }
    tx(g, "I₀ →", 40, 120, { size: 14, weight: 700, color: C.accent }); tx(g, "← Iᵣ", 200, 300, { size: 14, weight: 700, color: C.signal }); tx(g, "Iₜ →", 420, 120, { size: 14, weight: 700, color: C.good });
    tx(g, "R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", 140, 350, { size: 16, weight: 700, fam: "mono" });
  };

  /* Doppler: harakatlanuvchi eritrotsitlardan qaytgan ultratovush */
  A.bio_doppler = (g, t, C) => {
    panel(g, C);
    g.save(); g.translate(300, 260); g.rotate(-0.0);
    g.fillStyle = C.dark ? "#4a1c26" : "#fde6e6"; g.fillRect(-270, -40, 520, 80);
    g.fillStyle = "#e7a3a3"; g.fillRect(-270, -50, 520, 10); g.fillRect(-270, 40, 520, 10);
    for (let k = 0; k < 14; k++) { const x = -270 + ((k * 43 + t * 90) % 520), y = ((k * 29) % 60) - 30; g.fillStyle = "#c62828"; g.beginPath(); g.ellipse(x, y, 9, 5, 0, 0, TAU); g.fill(); }
    arr(g, -120, 0, -40, 0, C.ink, 2.4); tx(g, "v", -84, -10, { size: 15, weight: 700 });
    g.restore();
    // datchik
    g.save(); g.translate(150, 110); g.rotate(0.6); g.fillStyle = C.ink; g.fillRect(-30, -16, 60, 32); g.restore();
    for (let i = 0; i < 4; i++) { const r = ((t * 120 + i * 40) % 160) + 10; g.strokeStyle = C.accent; g.lineWidth = 2; g.beginPath(); g.arc(150, 110, r, 0.35, 0.95); g.stroke(); }
    line(g, [[150, 110], [330, 260]], C.muted, 1.2, [4, 4]); line(g, [[200, 260], [330, 260]], C.muted, 1.2, [4, 4]);
    g.strokeStyle = C.ink; g.beginPath(); g.arc(330, 260, 40, PI, PI + 0.69); g.stroke(); tx(g, "θ", 280, 248, { size: 15, weight: 700 });
    tx(g, "Δν = 2ν₀ v cosθ / c", 260, 80, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  const sl = [
    {
      title: { uz: "Tovush — mexanik to‘lqin", en: "Sound is a mechanical wave", ru: "Звук — механическая волна" },
      points: {
        uz: ["Gaz va suyuqlikda tovush — bo‘ylama to‘lqin: zichlanish va siyraklanish", "Infratovush < 16 Hz, eshitiladigan tovush 16 Hz – 20 kHz, ultratovush > 20 kHz", "Tovush vakuumda tarqalmaydi — unga muhit kerak"],
        en: ["In gases and liquids sound is a longitudinal wave of compressions and rarefactions", "Infrasound < 16 Hz, audible sound 16 Hz – 20 kHz, ultrasound > 20 kHz", "Sound cannot travel in a vacuum; it needs a medium"],
        ru: ["В газах и жидкостях звук — продольная волна сгущений и разрежений", "Инфразвук < 16 Гц, слышимый звук 16 Гц – 20 кГц, ультразвук > 20 кГц", "В вакууме звук не распространяется — ему нужна среда"]
      },
      anim: "bio_soundwave",
      narration: {
        uz: "Akustika elastik muhitdagi mexanik tebranishlar va to‘lqinlarni o‘rganadi. Havoda va suyuqlikda tovush bo‘ylama to‘lqin bo‘lib, zarrachalar to‘lqin yo‘nalishi bo‘ylab tebranadi va zichlanish hamda siyraklanish sohalari hosil bo‘ladi. Chastotasiga ko‘ra infratovush, eshitiladigan tovush va ultratovush farqlanadi.",
        en: "Acoustics studies mechanical vibrations and waves in elastic media. In air and in liquids sound is a longitudinal wave: particles oscillate along the direction of travel, forming regions of compression and rarefaction. By frequency we distinguish infrasound, audible sound and ultrasound.",
        ru: "Акустика изучает механические колебания и волны в упругих средах. В воздухе и жидкостях звук — продольная волна: частицы колеблются вдоль направления распространения, образуя области сгущения и разрежения. По частоте различают инфразвук, слышимый звук и ультразвук."
      }
    },
    {
      title: { uz: "Tovush tezligi va to‘lqin uzunligi", en: "Speed of sound and wavelength", ru: "Скорость звука и длина волны" },
      points: {
        uz: ["v = λν; suyuqlikda v = √(K/ρ)", "Havo ≈ 340 m/s, suv ≈ 1480 m/s", "Yumshoq to‘qima ≈ 1540 m/s, suyak ≈ 3500–4000 m/s", "5 MHz ultratovush uchun to‘qimada λ ≈ 0,3 mm"],
        en: ["v = λν; in a liquid v = √(K/ρ)", "Air ≈ 340 m/s, water ≈ 1480 m/s", "Soft tissue ≈ 1540 m/s, bone ≈ 3500–4000 m/s", "For 5 MHz ultrasound in tissue λ ≈ 0.3 mm"],
        ru: ["v = λν; в жидкости v = √(K/ρ)", "Воздух ≈ 340 м/с, вода ≈ 1480 м/с", "Мягкая ткань ≈ 1540 м/с, кость ≈ 3500–4000 м/с", "Для ультразвука 5 МГц в ткани λ ≈ 0,3 мм"]
      },
      formula: "v=\\lambda\\nu,\\qquad v=\\sqrt{\\dfrac{K}{\\rho}}",
      narration: {
        uz: "Tovush tezligi muhitning elastikligi va zichligiga bog‘liq: suyuqlikda u hajmiy siqilish modulining zichlikka nisbatidan olingan ildizga teng. Yumshoq to‘qimalarda tezlik o‘rtacha bir ming besh yuz qirq metr sekundga teng; ultratovush apparatlari aynan shu qiymat bilan chuqurlikni hisoblaydi. Tezlikni chastotaga bo‘lib, to‘lqin uzunligini topamiz.",
        en: "The speed of sound depends on the elasticity and density of the medium: in a liquid it equals the square root of the bulk modulus divided by density. In soft tissue the average speed is one thousand five hundred and forty metres per second, and ultrasound scanners use exactly this value to compute depth. Dividing speed by frequency gives the wavelength.",
        ru: "Скорость звука зависит от упругости и плотности среды: в жидкости она равна корню из отношения модуля всестороннего сжатия к плотности. В мягких тканях средняя скорость составляет тысячу пятьсот сорок метров в секунду, и именно по ней ультразвуковые аппараты вычисляют глубину. Разделив скорость на частоту, получаем длину волны."
      }
    },
    {
      title: { uz: "Tovush intensivligi", en: "Sound intensity", ru: "Интенсивность звука" },
      points: {
        uz: ["I = P/S — birlik yuzadan o‘tadigan quvvat, W/m²", "I = Δp²ₘ/(2ρv) — bosim amplitudasi bilan bog‘lanish", "Nuqtaviy manba: I = P/(4πr²) — masofa ikki marta ortsa, I to‘rt marta kamayadi"],
        en: ["I = P/S is the power through unit area, W/m²", "I = Δp²ₘ/(2ρv) links intensity to pressure amplitude", "Point source: I = P/(4πr²); doubling the distance cuts I by a factor of four"],
        ru: ["I = P/S — мощность через единичную площадку, Вт/м²", "I = Δp²ₘ/(2ρv) — связь с амплитудой давления", "Точечный источник: I = P/(4πr²); при удвоении расстояния I уменьшается в четыре раза"]
      },
      formula: "I=\\dfrac{P}{S}=\\dfrac{\\Delta p_m^{2}}{2\\rho v},\\qquad I=\\dfrac{P}{4\\pi r^{2}}",
      narration: {
        uz: "Tovushning obyektiv energetik tavsifi intensivlikdir: u to‘lqin birlik yuzadan birlik vaqtda olib o‘tadigan energiyaga teng. Intensivlik bosim amplitudasining kvadratiga proporsional. Nuqtaviy manbadan uzoqlashganda energiya sfera sirti bo‘ylab taqsimlanadi, shuning uchun intensivlik masofa kvadratiga teskari proporsional kamayadi.",
        en: "The objective energy measure of sound is its intensity: the energy a wave carries through unit area in unit time. Intensity is proportional to the square of the pressure amplitude. Moving away from a point source, the energy spreads over a sphere, so intensity falls as the inverse square of distance.",
        ru: "Объективная энергетическая характеристика звука — интенсивность: энергия, переносимая волной через единичную площадку за единицу времени. Интенсивность пропорциональна квадрату амплитуды давления. При удалении от точечного источника энергия распределяется по сфере, поэтому интенсивность убывает обратно пропорционально квадрату расстояния."
      }
    },
    {
      title: { uz: "Intensivlik darajasi — detsibellar", en: "Intensity level in decibels", ru: "Уровень интенсивности — децибелы" },
      points: {
        uz: ["L = 10 lg(I/I₀) dB, I₀ = 10⁻¹² W/m²", "Shivirlash ≈ 20–30 dB, suhbat ≈ 60 dB, ko‘cha ≈ 80 dB", "Og‘riq chegarasi ≈ 120–130 dB (I ≈ 1–10 W/m²)", "I ikki marta ortsa, L 3 dB ga ortadi; 10 marta — 10 dB ga"],
        en: ["L = 10 lg(I/I₀) dB, I₀ = 10⁻¹² W/m²", "Whisper ≈ 20–30 dB, conversation ≈ 60 dB, street ≈ 80 dB", "Threshold of pain ≈ 120–130 dB (I ≈ 1–10 W/m²)", "Doubling I adds 3 dB; a tenfold increase adds 10 dB"],
        ru: ["L = 10 lg(I/I₀) дБ, I₀ = 10⁻¹² Вт/м²", "Шёпот ≈ 20–30 дБ, разговор ≈ 60 дБ, улица ≈ 80 дБ", "Порог боли ≈ 120–130 дБ (I ≈ 1–10 Вт/м²)", "Удвоение I добавляет 3 дБ, увеличение в 10 раз — 10 дБ"]
      },
      formula: "L=10\\lg\\dfrac{I}{I_0}\\ \\text{dB}=20\\lg\\dfrac{p}{p_0},\\qquad I_0=10^{-12}\\ \\tfrac{\\text{W}}{\\text{m}^2}",
      narration: {
        uz: "Quloq juda keng intensivliklar oralig‘ini — o‘n ikki tartibni — idrok etadi, shuning uchun logarifmik shkala qulay. Intensivlik darajasi detsibellarda intensivlikning eshitish chegarasiga nisbatidan olingan o‘nli logarifmning o‘n barobariga teng. Masalan, oddiy suhbat taxminan oltmish detsibel, og‘riq chegarasi esa bir yuz yigirma detsibeldan yuqori.",
        en: "The ear perceives an enormous range of intensities, twelve orders of magnitude, so a logarithmic scale is convenient. The intensity level in decibels is ten times the common logarithm of the intensity divided by the threshold of hearing. Ordinary conversation is about sixty decibels, and the threshold of pain is above one hundred and twenty.",
        ru: "Ухо воспринимает огромный диапазон интенсивностей — двенадцать порядков, поэтому удобна логарифмическая шкала. Уровень интенсивности в децибелах равен десяти десятичным логарифмам отношения интенсивности к порогу слышимости. Обычный разговор — около шестидесяти децибел, порог боли — выше ста двадцати."
      }
    },
    {
      title: { uz: "Tovushning fiziologik tavsiflari", en: "Physiological characteristics of sound", ru: "Физиологические характеристики звука" },
      points: {
        uz: ["Balandlik (ton) ← chastota; tembr ← spektr tarkibi", "Qattiqlik ← intensivlik: Veber–Fexner qonuni E = k·lg(I/I₀)", "Qattiqlik darajasi — fon: 1 kHz da fon = dB", "Murakkab tovush — asosiy ton va obertonlar"],
        en: ["Pitch ← frequency; timbre ← spectral content", "Loudness ← intensity: Weber–Fechner law E = k·lg(I/I₀)", "Loudness level is measured in phons: at 1 kHz phons = dB", "A complex tone = fundamental plus overtones"],
        ru: ["Высота ← частота; тембр ← спектральный состав", "Громкость ← интенсивность: закон Вебера–Фехнера E = k·lg(I/I₀)", "Уровень громкости — фон: при 1 кГц фон = дБ", "Сложный тон — основной тон и обертоны"]
      },
      formula: "E=k\\,\\lg\\dfrac{I}{I_0}",
      narration: {
        uz: "Har bir obyektiv tavsifga sezgining subyektiv tavsifi mos keladi: chastotaga — tovush balandligi, spektrga — tembr, intensivlikka — qattiqlik. Veber–Fexner qonuniga ko‘ra sezgi kuchi qo‘zg‘atuvchi intensivligining logarifmiga proporsional. Qattiqlik darajasi fonlarda o‘lchanadi va bir kilogers chastotada detsibellar bilan ustma-ust tushadi.",
        en: "Each objective characteristic has a subjective counterpart in perception: frequency gives pitch, the spectrum gives timbre, and intensity gives loudness. By the Weber–Fechner law the strength of a sensation is proportional to the logarithm of the stimulus intensity. Loudness level is measured in phons, which coincide with decibels at one kilohertz.",
        ru: "Каждой объективной характеристике соответствует субъективная характеристика ощущения: частоте — высота тона, спектру — тембр, интенсивности — громкость. По закону Вебера–Фехнера сила ощущения пропорциональна логарифму интенсивности раздражителя. Уровень громкости измеряют в фонах; на частоте один килогерц они совпадают с децибелами."
      }
    },
    {
      title: { uz: "Eshitish sohasi va audiometriya", en: "The hearing area and audiometry", ru: "Область слышимости и аудиометрия" },
      points: {
        uz: ["Eshitish chegarasi chastotaga bog‘liq: eng sezgir soha 2–4 kHz", "Yuqori chegara — og‘riq chegarasi", "Audiogramma: bemorning chegarasi me’yordan necha dB yuqori", "Yosh bilan yuqori chastotalarni eshitish pasayadi (presbiakuziya)"],
        en: ["The threshold of hearing depends on frequency; the most sensitive range is 2–4 kHz", "The upper boundary is the threshold of pain", "An audiogram shows how many dB the patient's threshold lies above normal", "With age, hearing of high frequencies declines (presbycusis)"],
        ru: ["Порог слышимости зависит от частоты; наиболее чувствительная область 2–4 кГц", "Верхняя граница — порог болевого ощущения", "Аудиограмма показывает, на сколько дБ порог пациента выше нормы", "С возрастом снижается слух на высоких частотах (пресбиакузис)"]
      },
      anim: "bio_audiogram",
      narration: {
        uz: "Eshitish chegarasi turli chastotalarda turlicha: quloq ikki–to‘rt kilogers atrofida eng sezgir, past va juda yuqori chastotalarda esa ancha kuchliroq tovush kerak. Eshitish chegarasi va og‘riq chegarasi orasidagi soha eshitish sohasi deyiladi. Audiometriyada turli chastotalarda bemorning chegarasi o‘lchanadi va audiogramma chiziladi.",
        en: "The threshold of hearing differs at different frequencies: the ear is most sensitive around two to four kilohertz, while at low and very high frequencies much stronger sound is needed. The region between the threshold of hearing and the threshold of pain is called the hearing area. In audiometry the patient's threshold is measured at several frequencies and drawn as an audiogram.",
        ru: "Порог слышимости на разных частотах различен: ухо наиболее чувствительно около двух–четырёх килогерц, а на низких и очень высоких частотах нужен гораздо более сильный звук. Область между порогом слышимости и порогом боли называется областью слышимости. При аудиометрии измеряют порог пациента на разных частотах и строят аудиограмму."
      }
    },
    {
      title: { uz: "Quloq — akustik qurilma", en: "The ear as an acoustic device", ru: "Ухо как акустическое устройство" },
      points: {
        uz: ["Tashqi eshituv yo‘li (~2,5 cm) — rezonator, ≈ 3 kHz ni kuchaytiradi", "O‘rta quloq: nog‘ora parda / oval darcha yuzalari nisbati ≈ 17, suyakchalar richagi ≈ 1,3", "Bosim ≈ 22 marta ortadi — havo va suyuqlik impedanslari moslashtiriladi", "Chig‘anoq: asosiy membrana turli joylarda turli chastotaga rezonans beradi"],
        en: ["The ear canal (~2.5 cm) is a resonator that boosts ≈ 3 kHz", "Middle ear: eardrum / oval window area ratio ≈ 17, ossicle lever ≈ 1.3", "Pressure rises ≈ 22 times, matching the impedances of air and fluid", "Cochlea: different places on the basilar membrane resonate at different frequencies"],
        ru: ["Наружный слуховой проход (~2,5 см) — резонатор, усиливает ≈ 3 кГц", "Среднее ухо: отношение площадей барабанной перепонки и овального окна ≈ 17, рычаг косточек ≈ 1,3", "Давление растёт ≈ в 22 раза — согласуются импедансы воздуха и жидкости", "Улитка: разные участки основной мембраны резонируют на разных частотах"]
      },
      formula: "\\dfrac{p_2}{p_1}=\\dfrac{S_1}{S_2}\\cdot\\dfrac{l_1}{l_2}\\approx 17\\cdot 1{,}3\\approx 22",
      narration: {
        uz: "Tashqi eshituv yo‘li bir uchi berk quvur kabi ishlaydi va uch kilogers atrofidagi tovushlarni kuchaytiradi. O‘rta quloq impedanslarni moslashtiradi: nog‘ora pardaning katta yuzasidagi kuch oval darchaning kichik yuzasiga to‘planadi, suyakchalar esa richag vazifasini bajaradi va bosim yigirma ikki martacha ortadi. Ichki quloqda asosiy membrananing har bir joyi o‘z chastotasiga javob beradi.",
        en: "The ear canal acts like a tube closed at one end and amplifies sounds around three kilohertz. The middle ear matches impedances: the force on the large eardrum is concentrated onto the small oval window, and the ossicles act as a lever, so pressure rises about twenty-two times. In the inner ear each place on the basilar membrane responds to its own frequency.",
        ru: "Наружный слуховой проход работает как трубка, закрытая с одного конца, и усиливает звуки около трёх килогерц. Среднее ухо согласует импедансы: сила с большой барабанной перепонки сосредотачивается на малом овальном окне, а косточки работают как рычаг, и давление возрастает примерно в двадцать два раза. Во внутреннем ухе каждый участок основной мембраны отвечает на свою частоту."
      }
    },
    {
      title: { uz: "Akustik impedans va tovushning qaytishi", en: "Acoustic impedance and reflection", ru: "Акустический импеданс и отражение звука" },
      points: {
        uz: ["Z = ρv: havo ≈ 430, suv ≈ 1,48·10⁶, yumshoq to‘qima ≈ 1,63·10⁶, suyak ≈ 7·10⁶ kg/(m²·s)", "Qaytish koeffitsiyenti R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", "Havo–teri: R ≈ 0,999 — shuning uchun datchik ostiga gel surtiladi", "Yumshoq to‘qima–suyak: R ≈ 0,4 — suyak ortida «soya»"],
        en: ["Z = ρv: air ≈ 430, water ≈ 1.48·10⁶, soft tissue ≈ 1.63·10⁶, bone ≈ 7·10⁶ kg/(m²·s)", "Reflection coefficient R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", "Air–skin: R ≈ 0.999, which is why gel is applied under the probe", "Soft tissue–bone: R ≈ 0.4, leaving an acoustic shadow behind bone"],
        ru: ["Z = ρv: воздух ≈ 430, вода ≈ 1,48·10⁶, мягкая ткань ≈ 1,63·10⁶, кость ≈ 7·10⁶ кг/(м²·с)", "Коэффициент отражения R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", "Воздух–кожа: R ≈ 0,999 — поэтому под датчик наносят гель", "Мягкая ткань–кость: R ≈ 0,4 — за костью акустическая тень"]
      },
      anim: "bio_reflect",
      narration: {
        uz: "Muhitning tovushga qarshiligi akustik impedans bilan tavsiflanadi va u zichlik bilan tovush tezligining ko‘paytmasiga teng. Ikki muhit chegarasida to‘lqinning qaytgan ulushi impedanslar farqiga bog‘liq. Havo va teri impedanslari ming martadan ko‘proq farq qilgani uchun deyarli butun ultratovush qaytadi; shuning uchun datchik bilan teri orasiga gel surtiladi.",
        en: "A medium's resistance to sound is described by its acoustic impedance, the product of density and speed of sound. At a boundary between two media the reflected fraction depends on the difference between their impedances. Air and skin differ by more than a thousand times, so almost all ultrasound is reflected; that is why gel is applied between the probe and the skin.",
        ru: "Сопротивление среды звуку описывается акустическим импедансом — произведением плотности на скорость звука. На границе двух сред доля отражённой волны зависит от разности импедансов. Импедансы воздуха и кожи различаются более чем в тысячу раз, поэтому почти весь ультразвук отражается; вот почему между датчиком и кожей наносят гель."
      }
    },
    {
      title: { uz: "Ultratovush olish va uning xossalari", en: "Producing ultrasound and its properties", ru: "Получение ультразвука и его свойства" },
      points: {
        uz: ["Teskari pyezoelektrik effekt: o‘zgaruvchan kuchlanish kristallni tebratadi", "To‘g‘ri pyezoeffekt: qaytgan to‘lqin elektr signal hosil qiladi", "Tashxisda 2–15 MHz; chastota ortsa ajrata olish yaxshilanadi, lekin kirish chuqurligi kamayadi", "Yumshoq to‘qimada susayish ≈ 0,5–1 dB/(cm·MHz)"],
        en: ["Inverse piezoelectric effect: an alternating voltage makes the crystal vibrate", "Direct piezoelectric effect: the returning echo produces an electric signal", "Diagnostics use 2–15 MHz; higher frequency gives better resolution but less depth", "Attenuation in soft tissue ≈ 0.5–1 dB/(cm·MHz)"],
        ru: ["Обратный пьезоэффект: переменное напряжение заставляет кристалл колебаться", "Прямой пьезоэффект: вернувшееся эхо создаёт электрический сигнал", "В диагностике 2–15 МГц; с ростом частоты разрешение лучше, но глубина меньше", "Затухание в мягкой ткани ≈ 0,5–1 дБ/(см·МГц)"]
      },
      formula: "I(x)=I_0\\,e^{-2\\alpha x},\\qquad \\lambda=\\dfrac{v}{\\nu}",
      narration: {
        uz: "Ultratovush pyezoelektrik kristallar yordamida olinadi: kristallga o‘zgaruvchan kuchlanish berilsa, u shu chastotada tebranadi. Xuddi shu kristall qaytgan exo-signalni qabul qilib, elektr signalga aylantiradi. Chastota oshgan sari to‘lqin uzunligi qisqarib, tasvir aniqroq bo‘ladi, ammo susayish ham ortadi; shuning uchun chuqur organlar past, yuzaki tuzilmalar esa yuqori chastotada tekshiriladi.",
        en: "Ultrasound is produced with piezoelectric crystals: when an alternating voltage is applied, the crystal vibrates at that frequency. The same crystal receives the returning echo and turns it into an electric signal. As frequency rises the wavelength shortens and the image becomes sharper, but attenuation grows too, so deep organs are examined at low frequencies and superficial structures at high ones.",
        ru: "Ультразвук получают с помощью пьезоэлектрических кристаллов: под переменным напряжением кристалл колеблется с той же частотой. Тот же кристалл принимает вернувшееся эхо и превращает его в электрический сигнал. С ростом частоты длина волны уменьшается и изображение становится чётче, но растёт и затухание, поэтому глубокие органы исследуют на низких частотах, а поверхностные структуры — на высоких."
      }
    },
    {
      title: { uz: "Exolokatsiya: ultratovush tashxisi", en: "Echolocation: ultrasound diagnostics", ru: "Эхолокация: ультразвуковая диагностика" },
      points: {
        uz: ["Impuls yuboriladi, chegaralardan qaytgan exo vaqti o‘lchanadi", "Chuqurlik d = vt/2, v = 1540 m/s", "A-rejim — amplituda grafigi; B-rejim — yorqinlik bilan kesim tasviri", "M-rejim — yurak klapanlari harakati"],
        en: ["A pulse is sent and the return time of echoes from boundaries is measured", "Depth d = vt/2 with v = 1540 m/s", "A-mode is an amplitude plot; B-mode is a brightness cross-section image", "M-mode shows the motion of heart valves"],
        ru: ["Посылается импульс и измеряется время возврата эха от границ", "Глубина d = vt/2, v = 1540 м/с", "А-режим — график амплитуды; В-режим — изображение среза по яркости", "М-режим — движение клапанов сердца"]
      },
      formula: "d=\\dfrac{v\\,t}{2}",
      narration: {
        uz: "Ultratovush tashxisi exolokatsiyaga asoslangan: datchik qisqa impuls yuboradi va to‘qimalar chegarasidan qaytgan exoni kutadi. Exo kelish vaqti chuqurlikni beradi; ikkiga bo‘lishimizning sababi — to‘lqin borib-qaytadi. B-rejimda har bir exo yorqin nuqta sifatida ko‘rsatiladi va ko‘plab nurlardan organ kesimining tasviri yig‘iladi.",
        en: "Ultrasound diagnostics is based on echolocation: the probe sends a short pulse and waits for echoes from tissue boundaries. The arrival time of an echo gives the depth; we divide by two because the wave travels there and back. In B-mode each echo is shown as a bright dot, and many beams build up a cross-sectional image of the organ.",
        ru: "Ультразвуковая диагностика основана на эхолокации: датчик посылает короткий импульс и ждёт эха от границ тканей. Время прихода эха даёт глубину; делим на два, потому что волна проходит путь туда и обратно. В В-режиме каждое эхо отображается яркой точкой, и из множества лучей складывается изображение среза органа."
      }
    },
    {
      title: { uz: "Dopler effekti va qon oqimi tezligi", en: "The Doppler effect and blood velocity", ru: "Эффект Доплера и скорость кровотока" },
      points: {
        uz: ["Harakatlanuvchi eritrotsitlardan qaytgan to‘lqin chastotasi siljiydi", "Δν = 2ν₀v·cosθ/c", "Rangli dopplerografiya: qizil — datchikka, ko‘k — datchikdan", "Stenoz joyida tezlik ortadi — diagnostik belgi"],
        en: ["Waves reflected from moving red blood cells are shifted in frequency", "Δν = 2ν₀v·cosθ/c", "Colour Doppler: red means towards the probe, blue away from it", "Velocity rises at a stenosis, which is a diagnostic sign"],
        ru: ["Частота волны, отражённой от движущихся эритроцитов, смещается", "Δν = 2ν₀v·cosθ/c", "Цветное допплеровское картирование: красный — к датчику, синий — от датчика", "В месте стеноза скорость возрастает — диагностический признак"]
      },
      formula: "\\Delta\\nu=\\dfrac{2\\nu_0\\,v\\cos\\theta}{c}",
      anim: "bio_doppler",
      narration: {
        uz: "Agar to‘lqin harakatlanayotgan jismdan qaytsa, uning chastotasi o‘zgaradi: bu Dopler effekti. Qon tomirida eritrotsitlar harakatlangani uchun qaytgan ultratovush chastotasi tezlikka va nur bilan oqim orasidagi burchak kosinusiga proporsional siljiydi. Shu siljishni o‘lchab, qon oqimi tezligi topiladi va tomir torayishlari aniqlanadi.",
        en: "When a wave is reflected from a moving object its frequency changes: this is the Doppler effect. Red blood cells move in a vessel, so the reflected ultrasound is shifted in proportion to their speed and to the cosine of the angle between the beam and the flow. Measuring this shift gives blood velocity and reveals narrowed vessels.",
        ru: "Если волна отражается от движущегося объекта, её частота меняется: это эффект Доплера. В сосуде движутся эритроциты, поэтому частота отражённого ультразвука смещается пропорционально их скорости и косинусу угла между лучом и потоком. Измеряя этот сдвиг, находят скорость кровотока и выявляют сужения сосудов."
      }
    },
    {
      title: { uz: "Ultratovush terapiyasi va infratovush", en: "Ultrasound therapy and infrasound", ru: "Ультразвуковая терапия и инфразвук" },
      points: {
        uz: ["Issiqlik ta’siri va mikromassaj: fizioterapiya, 0,8–3 MHz, ≈ 1 W/cm²", "Fonoforez — dori moddasini teri orqali kiritish", "Kavitatsiya, zarba to‘lqinlari — litotripsiya (buyrak toshlarini maydalash)", "Infratovush (4–8 Hz) ichki organlarda rezonans keltirib chiqarib, holsizlik va xavotir uyg‘otadi"],
        en: ["Heating and micro-massage: physiotherapy at 0.8–3 MHz, ≈ 1 W/cm²", "Phonophoresis delivers drugs through the skin", "Cavitation and shock waves: lithotripsy breaks up kidney stones", "Infrasound (4–8 Hz) can make internal organs resonate, causing fatigue and anxiety"],
        ru: ["Тепловое действие и микромассаж: физиотерапия 0,8–3 МГц, ≈ 1 Вт/см²", "Фонофорез — введение лекарства через кожу", "Кавитация и ударные волны — литотрипсия (дробление камней в почках)", "Инфразвук (4–8 Гц) может вызывать резонанс внутренних органов, слабость и тревогу"]
      },
      narration: {
        uz: "Ultratovush davolashda ham qo‘llaniladi: kichik intensivlikda u to‘qimalarni isitadi va mikromassaj qiladi, fonoforezda esa dori moddasining teri orqali o‘tishini tezlashtiradi. Fokuslangan zarba to‘lqinlari buyrak va o‘t pufagi toshlarini jarrohliksiz maydalaydi. Infratovush esa ichki organlarning xususiy chastotalariga yaqin bo‘lgani uchun noqulay his va charchoq uyg‘otishi mumkin.",
        en: "Ultrasound is also used for treatment: at low intensity it warms tissue and gives a micro-massage, and in phonophoresis it speeds up the passage of drugs through the skin. Focused shock waves break up kidney and gallstones without surgery. Infrasound lies close to the natural frequencies of internal organs, so it can cause discomfort and fatigue.",
        ru: "Ультразвук применяют и для лечения: при малой интенсивности он прогревает ткани и производит микромассаж, а при фонофорезе ускоряет проникновение лекарства через кожу. Фокусированные ударные волны дробят камни в почках и желчном пузыре без операции. Инфразвук близок к собственным частотам внутренних органов, поэтому может вызывать дискомфорт и утомление."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["v = λν; to‘qimada v ≈ 1540 m/s", "L = 10 lg(I/I₀) dB; Veber–Fexner qonuni", "Z = ρv; qaytish impedanslar farqiga bog‘liq", "Ultratovush: d = vt/2, Dopler Δν = 2ν₀v cosθ/c"],
        en: ["v = λν; in tissue v ≈ 1540 m/s", "L = 10 lg(I/I₀) dB; the Weber–Fechner law", "Z = ρv; reflection depends on the impedance mismatch", "Ultrasound: d = vt/2, Doppler Δν = 2ν₀v cosθ/c"],
        ru: ["v = λν; в ткани v ≈ 1540 м/с", "L = 10 lg(I/I₀) дБ; закон Вебера–Фехнера", "Z = ρv; отражение зависит от разности импедансов", "Ультразвук: d = vt/2, Доплер Δν = 2ν₀v cosθ/c"]
      },
      narration: {
        uz: "Xulosa: tovush — elastik muhitdagi mexanik to‘lqin; uning obyektiv tavsiflari chastota, intensivlik va spektr bo‘lib, ularga balandlik, qattiqlik va tembr mos keladi. Akustik impedans ultratovushning chegaralardan qaytishini belgilaydi, bu esa exolokatsiya va dopplerografiyaning asosidir. Keyingi ma’ruzada qon oqimining fizikasi — gemodinamikani o‘rganamiz.",
        en: "In summary: sound is a mechanical wave in an elastic medium; its objective characteristics are frequency, intensity and spectrum, matched by pitch, loudness and timbre. Acoustic impedance determines how ultrasound reflects at boundaries, which underlies echolocation and Doppler imaging. In the next lecture we study the physics of blood flow, haemodynamics.",
        ru: "Итак: звук — механическая волна в упругой среде; его объективные характеристики — частота, интенсивность и спектр, им соответствуют высота, громкость и тембр. Акустический импеданс определяет отражение ультразвука на границах, на этом основаны эхолокация и допплерография. На следующей лекции изучим физику кровотока — гемодинамику."
      }
    },
  ];
  B.LECTURES.L02 = {
    title: { uz: "Akustika asoslari va tovushning tibbiyotda qo‘llanilishi", en: "Basics of acoustics and medical uses of sound", ru: "Основы акустики и применение звука в медицине" },
    slides: sl,
  };
})(window.BIO);

/* ==== L03.js ==== */
/* Biofizika — 3-ma'ruza: Gemodinamika va yurak gemodinamikasining fizik asoslari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* qatlamlar orasidagi ichki ishqalanish */
  A.bio_layers = (g, t, C) => {
    panel(g, C);
    const y0 = 90, n = 8, hgt = 30;
    g.fillStyle = C.muted; g.fillRect(40, y0 + n * hgt, 480, 12);
    g.fillStyle = C.ink; g.fillRect(40, y0 - 14, 480, 12);
    for (let i = 0; i < n; i++) {
      const v = (n - i) / n, y = y0 + i * hgt;
      g.fillStyle = `rgba(35,72,208,${0.08 + 0.05 * (i % 2)})`; g.fillRect(40, y, 480, hgt);
      const off = (t * 80 * v) % 60;
      for (let x = 40 + off; x < 520; x += 60) { g.fillStyle = C.accent; g.beginPath(); g.arc(x, y + hgt / 2, 4, 0, TAU); g.fill(); }
      arr(g, 60, y + hgt / 2, 60 + 150 * v, y + hgt / 2, C.signal, 1.8);
    }
    arr(g, 470, y0 - 30, 530, y0 - 30, C.ink, 2.4); tx(g, "v₀", 500, y0 - 38, { weight: 700 });
    tx(g, "F = η S · dv/dx", 300, 390, { size: 17, weight: 700, fam: "mono" });
    arr(g, 540, y0 + n * hgt, 540, y0, C.muted, 1.4); tx(g, "x", 546, y0 + 10, { weight: 700, color: C.muted });
  };

  /* qon aylanish tizimi bo‘ylab bosim va tezlik */
  A.bio_pressure = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 330, gw = 450, gh = 250;
    const segs = [["Ao", 0, 0.12], ["A", 0.12, 0.3], ["a", 0.3, 0.48], ["c", 0.48, 0.62], ["v", 0.62, 0.8], ["V", 0.8, 1]];
    const names = { uz: ["aorta", "arteriya", "arteriola", "kapillyar", "venula", "vena"], en: ["aorta", "artery", "arteriole", "capillary", "venule", "vein"], ru: ["аорта", "артерия", "артериола", "капилляр", "венула", "вена"] }[APP.lang] || [];
    segs.forEach((s, i) => { line(g, [[ox + s[2] * gw, oy], [ox + s[2] * gw, oy - gh]], C.grid, 1); g.save(); g.translate(ox + (s[1] + s[2]) / 2 * gw, oy + 14); g.rotate(-0.5); tx(g, names[i], 0, 0, { size: 12, align: "right", color: C.muted }); g.restore(); });
    arr(g, ox, oy, ox, oy - gh - 16, C.ink, 1.4); line(g, [[ox, oy], [ox + gw, oy]], C.ink, 1.4);
    const pm = (x) => x < 0.3 ? 95 - 10 * x / 0.3 : x < 0.48 ? 85 - 50 * (x - 0.3) / 0.18 : x < 0.62 ? 35 - 20 * (x - 0.48) / 0.14 : 15 - 13 * (x - 0.62) / 0.38;
    const amp = (x) => x < 0.3 ? 20 + 6 * x / 0.3 : x < 0.48 ? 26 * (1 - (x - 0.3) / 0.18) : 0;
    const P = [], Pm = [], Vv = [];
    for (let k = 0; k <= 300; k++) { const x = k / 300; P.push([ox + x * gw, oy - (pm(x) + amp(x) * Math.sin(TAU * (x * 18 - t * 1.2))) / 130 * gh]); Pm.push([ox + x * gw, oy - pm(x) / 130 * gh]);
      const v = x < 0.12 ? 1 : x < 0.3 ? 0.75 : x < 0.48 ? 0.25 : x < 0.62 ? 0.03 : x < 0.8 ? 0.15 : 0.45; Vv.push([ox + x * gw, oy - v * 0.75 * gh]); }
    line(g, P, C.bad, 2); line(g, Pm, C.ink, 1.4, [5, 4]); line(g, Vv, C.accent, 2.4);
    tx(g, "p, mm Hg", ox + 8, oy - gh - 4, { size: 13, weight: 700, color: C.bad });
    tx(g, "v", ox + gw - 20, oy - 0.45 * 0.75 * gh - 8, { size: 15, weight: 700, color: C.accent });
    for (const v of [0, 40, 80, 120]) tx(g, String(v), ox - 6, oy - v / 130 * gh + 4, { size: 11, align: "right", fam: "mono", color: C.muted });
  };

  /* laminar va turbulent oqim */
  A.bio_reynolds = (g, t, C) => {
    panel(g, C);
    const draw = (y, turb, lab) => {
      g.fillStyle = C.dark ? "#1b2b48" : "#eaf2ff"; g.fillRect(40, y, 480, 90);
      line(g, [[40, y], [520, y]], C.ink, 2); line(g, [[40, y + 90], [520, y + 90]], C.ink, 2);
      for (let j = 1; j < 8; j++) {
        const yy = y + j * 11.25, pts = [];
        for (let x = 40; x <= 520; x += 4) { let d = 0; if (turb && x > 160) d = 9 * Math.sin(x * 0.09 + j * 1.7 - t * 6) * Math.sin(x * 0.031 + j) * Math.min(1, (x - 160) / 80); pts.push([x, yy + d]); }
        line(g, pts, j % 2 ? C.accent : C.signal, 1.6);
      }
      tx(g, lab, 44, y - 10, { size: 14, weight: 700 });
    };
    draw(70, false, "Re < 2000 — laminar");
    draw(240, true, "Re > 2000 — turbulent");
    tx(g, "Re = ρ v d / η", 330, 396, { size: 17, weight: 700, fam: "mono" });
  };

  /* elastik rezervuar (Frank modeli): aortada bosim */
  A.bio_windkessel = (g, t, C) => {
    panel(g, C);
    const ox = 60, oy = 340, gw = 470, gh = 230, T0 = 0.8, Ts = 0.3;
    arr(g, ox, oy, ox + gw + 10, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 10, C.ink, 1.4);
    tx(g, "t", ox + gw + 4, oy + 18, { weight: 700 }); tx(g, "p", ox - 18, oy - gh, { weight: 700 });
    const p = (tt) => { const ph = tt % T0, pd = 80, ps = 120; if (ph < Ts) return pd + (ps - pd) * Math.sin(PI * 0.8 * ph / Ts); const pes = pd + (ps - pd) * Math.sin(PI * 0.8); return 40 + (pes - 40) * Math.exp(-(ph - Ts) / 1.08); };
    const pts = []; const span = 3 * T0, t0 = t % T0;
    for (let k = 0; k <= 300; k++) { const tt = k / 300 * span; pts.push([ox + k / 300 * gw, oy - (p(tt) - 40) / 100 * gh]); }
    line(g, pts, C.bad, 2.4);
    line(g, [[ox, oy - 40 / 100 * gh], [ox + gw, oy - 40 / 100 * gh]], C.muted, 1, [4, 4]);
    tx(g, "pₛ ≈ 120", ox + 8, oy - (120 - 40) / 100 * gh - 8, { size: 13, fam: "mono", weight: 700 });
    tx(g, "p_d ≈ 80 mm Hg", ox + gw - 130, oy - (80 - 40) / 100 * gh + 20, { size: 13, fam: "mono", weight: 700 });
    tx(g, "p = p₀ e^(−t/RC)", 300, 60, { size: 16, weight: 700, fam: "mono", color: C.accent });
    const xm = ox + (t0 + T0) / span * gw; line(g, [[xm, oy], [xm, oy - gh]], C.accent, 1, [3, 3]);
  };

  const sl = [
    {
      title: { uz: "Qon aylanish — gidravlik sistema", en: "Circulation as a hydraulic system", ru: "Кровообращение как гидравлическая система" },
      points: {
        uz: ["Yurak — nasos, tomirlar — elastik naylar tarmog‘i", "Daqiqalik hajm ≈ 5 L/min, zarb hajmi ≈ 70 mL", "Gemodinamika — qonning tomirlardagi harakati qonuniyatlari", "Asosiy kattaliklar: bosim, tezlik, hajmiy oqim, qarshilik"],
        en: ["The heart is a pump and the vessels a network of elastic tubes", "Cardiac output ≈ 5 L/min, stroke volume ≈ 70 mL", "Haemodynamics studies the laws of blood motion in vessels", "Key quantities: pressure, velocity, volume flow rate, resistance"],
        ru: ["Сердце — насос, сосуды — сеть эластичных трубок", "Минутный объём ≈ 5 л/мин, ударный объём ≈ 70 мл", "Гемодинамика изучает законы движения крови по сосудам", "Основные величины: давление, скорость, объёмный кровоток, сопротивление"]
      },
      anim: "bioHero",
      narration: {
        uz: "Qon aylanish tizimini gidravlik sistema sifatida ko‘rish mumkin: yurak nasos vazifasini bajaradi, tomirlar esa tarmoqlangan elastik naylardir. Tinch holatda yurak daqiqasiga taxminan besh litr qon haydaydi. Gemodinamika qonning tomirlardagi harakatini bosim, tezlik, hajmiy oqim va qarshilik kabi fizik kattaliklar orqali tavsiflaydi.",
        en: "The circulatory system can be viewed as a hydraulic system: the heart works as a pump and the vessels are a branching network of elastic tubes. At rest the heart pumps about five litres of blood per minute. Haemodynamics describes blood motion in vessels through physical quantities such as pressure, velocity, volume flow and resistance.",
        ru: "Систему кровообращения можно рассматривать как гидравлическую: сердце работает как насос, а сосуды — разветвлённая сеть эластичных трубок. В покое сердце перекачивает около пяти литров крови в минуту. Гемодинамика описывает движение крови по сосудам через физические величины: давление, скорость, объёмный кровоток и сопротивление."
      }
    },
    {
      title: { uz: "Qovushqoqlik: Nyuton formulasi", en: "Viscosity: Newton's formula", ru: "Вязкость: формула Ньютона" },
      points: {
        uz: ["Ichki ishqalanish kuchi F = ηS·dv/dx", "η — dinamik qovushqoqlik, Pa·s", "Suv (37 °C) ≈ 0,7 mPa·s, plazma ≈ 1,2 mPa·s, qon ≈ 4–5 mPa·s", "Harorat ortsa suyuqlik qovushqoqligi kamayadi"],
        en: ["Internal friction force F = ηS·dv/dx", "η is the dynamic viscosity, Pa·s", "Water (37 °C) ≈ 0.7 mPa·s, plasma ≈ 1.2 mPa·s, blood ≈ 4–5 mPa·s", "A liquid's viscosity falls as temperature rises"],
        ru: ["Сила внутреннего трения F = ηS·dv/dx", "η — динамическая вязкость, Па·с", "Вода (37 °C) ≈ 0,7 мПа·с, плазма ≈ 1,2 мПа·с, кровь ≈ 4–5 мПа·с", "С ростом температуры вязкость жидкости уменьшается"]
      },
      formula: "F=\\eta\\,S\\,\\dfrac{dv}{dx}",
      anim: "bio_layers",
      narration: {
        uz: "Suyuqlik oqqanda uning qatlamlari turli tezlikda harakatlanadi va ular orasida ichki ishqalanish kuchi paydo bo‘ladi. Nyuton formulasiga ko‘ra bu kuch qatlamlar yuzasiga va tezlik gradiyentiga proporsional; proporsionallik koeffitsiyenti dinamik qovushqoqlik deyiladi. Qonning qovushqoqligi suvnikidan to‘rt-besh marta katta.",
        en: "When a liquid flows its layers move at different speeds, and an internal friction force arises between them. By Newton's formula this force is proportional to the area of the layers and to the velocity gradient; the coefficient is called dynamic viscosity. Blood is four to five times more viscous than water.",
        ru: "При течении жидкости её слои движутся с разными скоростями, и между ними возникает сила внутреннего трения. По формуле Ньютона эта сила пропорциональна площади слоёв и градиенту скорости; коэффициент называется динамической вязкостью. Вязкость крови в четыре-пять раз больше, чем у воды."
      }
    },
    {
      title: { uz: "Qon — nonyuton suyuqlik", en: "Blood is a non-Newtonian fluid", ru: "Кровь — неньютоновская жидкость" },
      points: {
        uz: ["Qon qovushqoqligi siljish tezligiga bog‘liq", "Sekin oqimda eritrotsitlar «tanga ustunlari» hosil qiladi — η ortadi", "Tez oqimda eritrotsitlar deformatsiyalanib oqim bo‘ylab tiziladi — η kamayadi", "Gematokrit ortsa η ortadi; ingichka tomirlarda η kamayadi (Farreus–Lindkvist effekti)"],
        en: ["Blood viscosity depends on shear rate", "In slow flow red cells form rouleaux and η rises", "In fast flow red cells deform and align with the flow, so η falls", "Higher haematocrit raises η; in narrow vessels η drops (Fåhræus–Lindqvist effect)"],
        ru: ["Вязкость крови зависит от скорости сдвига", "При медленном течении эритроциты образуют «монетные столбики» — η растёт", "При быстром течении эритроциты деформируются и выстраиваются по потоку — η падает", "С ростом гематокрита η растёт; в узких сосудах η уменьшается (эффект Фареуса–Линдквиста)"]
      },
      narration: {
        uz: "Plazma deyarli Nyuton suyuqligi, ammo butun qon emas: uning qovushqoqligi oqim tezligiga bog‘liq. Sekin oqimda eritrotsitlar yopishib, tanga ustunlariga o‘xshash agregatlar hosil qiladi va qovushqoqlik ortadi; tez oqimda ular cho‘zilib, oqim bo‘ylab tiziladi. Gematokrit ortishi, masalan suvsizlanishda, qovushqoqlikni oshirib yurak yuklamasini ko‘paytiradi.",
        en: "Plasma is almost Newtonian, but whole blood is not: its viscosity depends on the flow rate. In slow flow red cells stick together into rouleaux and viscosity rises; in fast flow they stretch and line up with the flow. A higher haematocrit, for example in dehydration, raises viscosity and increases the load on the heart.",
        ru: "Плазма почти ньютоновская жидкость, а цельная кровь — нет: её вязкость зависит от скорости течения. При медленном течении эритроциты слипаются в «монетные столбики», и вязкость растёт; при быстром они вытягиваются и выстраиваются вдоль потока. Рост гематокрита, например при обезвоживании, повышает вязкость и нагрузку на сердце."
      }
    },
    {
      title: { uz: "Uzluksizlik tenglamasi", en: "The continuity equation", ru: "Уравнение неразрывности" },
      points: {
        uz: ["Siqilmaydigan suyuqlik uchun Q = S·v = const", "Aortada S ≈ 4 cm², v ≈ 20–30 cm/s (o‘rtacha)", "Kapillyarlarning umumiy kesimi ≈ 3000 cm², v ≈ 0,5 mm/s", "Sekin oqim kapillyarda modda almashinuviga vaqt beradi"],
        en: ["For an incompressible fluid Q = S·v = const", "Aorta: S ≈ 4 cm², v ≈ 20–30 cm/s on average", "Total capillary cross-section ≈ 3000 cm², v ≈ 0.5 mm/s", "The slow flow gives time for exchange in the capillaries"],
        ru: ["Для несжимаемой жидкости Q = S·v = const", "Аорта: S ≈ 4 см², v ≈ 20–30 см/с (в среднем)", "Суммарное сечение капилляров ≈ 3000 см², v ≈ 0,5 мм/с", "Медленный кровоток даёт время для обмена веществ в капиллярах"]
      },
      formula: "Q=S_1v_1=S_2v_2=\\text{const}",
      anim: "bio_pressure",
      narration: {
        uz: "Qon siqilmas bo‘lgani uchun tomirlar tizimining har bir kesimidan vaqt birligida bir xil hajm o‘tadi: kesim yuzasi bilan tezlik ko‘paytmasi o‘zgarmas. Kapillyarlar juda ingichka bo‘lsa ham, ularning umumiy kesimi aorta kesimidan yuzlab marta katta, shuning uchun qon u yerda juda sekin oqadi. Bu to‘qimalar bilan modda almashinuvi uchun zarur vaqtni ta’minlaydi.",
        en: "Since blood is incompressible, the same volume passes each cross-section of the vascular system per unit time: area times velocity is constant. Although each capillary is very thin, their total cross-section is hundreds of times larger than the aorta's, so blood flows there very slowly. This provides the time needed for exchange with the tissues.",
        ru: "Кровь несжимаема, поэтому через каждое сечение сосудистой системы за единицу времени проходит один и тот же объём: произведение площади сечения на скорость постоянно. Хотя каждый капилляр очень тонок, их суммарное сечение в сотни раз больше сечения аорты, поэтому кровь течёт там очень медленно. Это даёт время, необходимое для обмена с тканями."
      }
    },
    {
      title: { uz: "Bernulli tenglamasi", en: "Bernoulli's equation", ru: "Уравнение Бернулли" },
      points: {
        uz: ["p + ρv²/2 + ρgh = const — energiya saqlanishi", "Torayish (stenoz) joyida v ortadi, statik bosim pasayadi", "Gidrostatik bosim: tik turganda oyoq venalarida bosim ≈ 90 mm Hg ga ortadi", "Bosimni yurak sathida o‘lchash kerak"],
        en: ["p + ρv²/2 + ρgh = const expresses conservation of energy", "At a narrowing (stenosis) v rises and static pressure drops", "Hydrostatic pressure: when standing, venous pressure in the feet rises by ≈ 90 mm Hg", "Blood pressure should be measured at heart level"],
        ru: ["p + ρv²/2 + ρgh = const — сохранение энергии", "В месте сужения (стеноза) v растёт, статическое давление падает", "Гидростатическое давление: стоя давление в венах стоп возрастает на ≈ 90 мм рт. ст.", "Давление нужно измерять на уровне сердца"]
      },
      formula: "p+\\dfrac{\\rho v^{2}}{2}+\\rho g h=\\text{const}",
      narration: {
        uz: "Ideal suyuqlik uchun Bernulli tenglamasi energiya saqlanish qonunini ifodalaydi: statik, dinamik va gidrostatik bosimlar yig‘indisi o‘zgarmaydi. Tomir toraygan joyda tezlik ortadi va statik bosim pasayadi. Gidrostatik had tana holatiga bog‘liq: tik turganda oyoq tomirlaridagi bosim boshdagidan ancha katta bo‘ladi, shuning uchun qon bosimi yurak sathida o‘lchanadi.",
        en: "For an ideal fluid, Bernoulli's equation expresses conservation of energy: the sum of static, dynamic and hydrostatic pressures stays constant. Where a vessel narrows, velocity rises and static pressure falls. The hydrostatic term depends on posture: when standing, the pressure in the leg vessels is much higher than in the head, so blood pressure is measured at heart level.",
        ru: "Для идеальной жидкости уравнение Бернулли выражает закон сохранения энергии: сумма статического, динамического и гидростатического давлений постоянна. В месте сужения сосуда скорость растёт, а статическое давление падает. Гидростатическое слагаемое зависит от положения тела: стоя давление в сосудах ног намного выше, чем в голове, поэтому давление измеряют на уровне сердца."
      }
    },
    {
      title: { uz: "Puazeyl qonuni", en: "Poiseuille's law", ru: "Закон Пуазейля" },
      points: {
        uz: ["Laminar oqimda tezlik profili parabolik", "Q = πR⁴Δp/(8ηl) — oqim radiusning to‘rtinchi darajasiga proporsional", "Radius 20 % kamaysa, oqim 0,8⁴ ≈ 0,41 marta — deyarli 2,5 marta kamayadi", "Arteriolalarning kengayishi/torayishi qon taqsimotini boshqaradi"],
        en: ["In laminar flow the velocity profile is parabolic", "Q = πR⁴Δp/(8ηl): flow is proportional to the fourth power of radius", "If the radius shrinks by 20 %, flow falls to 0.8⁴ ≈ 0.41, almost 2.5 times less", "Dilation and constriction of arterioles control blood distribution"],
        ru: ["При ламинарном течении профиль скорости параболический", "Q = πR⁴Δp/(8ηl) — расход пропорционален четвёртой степени радиуса", "При уменьшении радиуса на 20 % расход падает до 0,8⁴ ≈ 0,41, почти в 2,5 раза", "Расширение и сужение артериол регулирует распределение крови"]
      },
      formula: "Q=\\dfrac{\\pi R^{4}\\,\\Delta p}{8\\eta l},\\qquad v(r)=v_{\\max}\\left(1-\\dfrac{r^{2}}{R^{2}}\\right)",
      anim: "bioHero",
      narration: {
        uz: "Qovushoq suyuqlikning silindrik nay bo‘ylab laminar oqimida devor yonidagi qatlam deyarli harakatsiz, markazdagi qatlam esa eng tez harakatlanadi va tezlik profili parabolaga o‘xshaydi. Puazeyl qonuniga ko‘ra hajmiy oqim bosim farqiga va radiusning to‘rtinchi darajasiga proporsional. Shu sababli tomir radiusining ozgina o‘zgarishi ham qon oqimini keskin o‘zgartiradi.",
        en: "In laminar flow of a viscous fluid through a cylindrical tube, the layer at the wall is almost at rest and the central layer moves fastest, giving a parabolic velocity profile. By Poiseuille's law the volume flow rate is proportional to the pressure difference and to the fourth power of the radius. That is why even a small change in vessel radius changes blood flow dramatically.",
        ru: "При ламинарном течении вязкой жидкости по цилиндрической трубе слой у стенки почти неподвижен, а центральный движется быстрее всех, и профиль скорости параболический. По закону Пуазейля объёмный расход пропорционален разности давлений и четвёртой степени радиуса. Поэтому даже небольшое изменение радиуса сосуда резко меняет кровоток."
      }
    },
    {
      title: { uz: "Gidravlik qarshilik", en: "Hydraulic resistance", ru: "Гидравлическое сопротивление" },
      points: {
        uz: ["Q = Δp/X, X = 8ηl/(πR⁴) — Om qonuniga o‘xshash", "Ketma-ket: X = X₁ + X₂ + …; parallel: 1/X = 1/X₁ + 1/X₂ + …", "Eng katta qarshilik va bosim tushishi — arteriolalarda", "Umumiy periferik qarshilik ↑ → arterial bosim ↑ (gipertoniya)"],
        en: ["Q = Δp/X with X = 8ηl/(πR⁴), analogous to Ohm's law", "In series: X = X₁ + X₂ + …; in parallel: 1/X = 1/X₁ + 1/X₂ + …", "The largest resistance and pressure drop are in the arterioles", "Higher total peripheral resistance → higher arterial pressure (hypertension)"],
        ru: ["Q = Δp/X, X = 8ηl/(πR⁴) — аналог закона Ома", "Последовательно: X = X₁ + X₂ + …; параллельно: 1/X = 1/X₁ + 1/X₂ + …", "Наибольшее сопротивление и падение давления — в артериолах", "Общее периферическое сопротивление ↑ → артериальное давление ↑ (гипертония)"]
      },
      formula: "X=\\dfrac{8\\eta l}{\\pi R^{4}},\\qquad Q=\\dfrac{p_1-p_2}{X}",
      anim: "bio_pressure",
      narration: {
        uz: "Puazeyl qonunini Om qonuni ko‘rinishida yozish mumkin: oqim bosim farqining gidravlik qarshilikka nisbatiga teng. Tomirlar ketma-ket ulansa qarshiliklar qo‘shiladi, parallel ulansa teskari qiymatlar qo‘shiladi. Grafikda ko‘rinib turibdiki, bosimning eng katta tushishi arteriolalarda ro‘y beradi — ular qon oqimining asosiy boshqaruvchilaridir.",
        en: "Poiseuille's law can be written like Ohm's law: flow equals the pressure difference divided by hydraulic resistance. For vessels in series the resistances add; in parallel their reciprocals add. The graph shows that the largest pressure drop occurs in the arterioles, the main regulators of blood flow.",
        ru: "Закон Пуазейля можно записать в виде закона Ома: расход равен разности давлений, делённой на гидравлическое сопротивление. При последовательном соединении сосудов сопротивления складываются, при параллельном — складываются обратные величины. На графике видно, что наибольшее падение давления происходит в артериолах — главных регуляторах кровотока."
      }
    },
    {
      title: { uz: "Laminar va turbulent oqim", en: "Laminar and turbulent flow", ru: "Ламинарное и турбулентное течение" },
      points: {
        uz: ["Reynolds soni Re = ρvd/η", "Re < Re_kr (≈ 2000) — laminar, undan katta — turbulent", "Turbulent oqim shovqin chiqaradi: yurak shovqinlari, Korotkov tonlari", "Kamqonlikda η kamayadi, v ortadi → turbulentlik ehtimoli ortadi"],
        en: ["Reynolds number Re = ρvd/η", "Re < Re_cr (≈ 2000): laminar; above it: turbulent", "Turbulent flow makes noise: heart murmurs, Korotkoff sounds", "In anaemia η falls and v rises → turbulence becomes more likely"],
        ru: ["Число Рейнольдса Re = ρvd/η", "Re < Re_кр (≈ 2000) — ламинарное, больше — турбулентное", "Турбулентное течение создаёт шум: шумы сердца, тоны Короткова", "При анемии η уменьшается, v растёт → вероятность турбулентности растёт"]
      },
      formula: "Re=\\dfrac{\\rho\\,v\\,d}{\\eta}",
      anim: "bio_reynolds",
      narration: {
        uz: "Tezlik ortib borganda tartibli laminar oqim uyurmali turbulent oqimga aylanadi. Oqim rejimini o‘lchamsiz Reynolds soni belgilaydi: u kritik qiymatdan, taxminan ikki mingdan oshsa, oqim turbulent bo‘ladi. Turbulentlik shovqin hosil qiladi — fonendoskopda eshitiladigan yurak shovqinlari va qon bosimini o‘lchashdagi Korotkov tonlari shundan kelib chiqadi.",
        en: "As velocity grows, orderly laminar flow turns into swirling turbulent flow. The regime is set by the dimensionless Reynolds number: when it exceeds a critical value, about two thousand, the flow becomes turbulent. Turbulence produces noise, which is the origin of heart murmurs heard with a stethoscope and of the Korotkoff sounds in blood-pressure measurement.",
        ru: "С ростом скорости упорядоченное ламинарное течение переходит в вихревое турбулентное. Режим определяется безразмерным числом Рейнольдса: если оно превышает критическое значение, около двух тысяч, течение становится турбулентным. Турбулентность создаёт шум — отсюда шумы сердца, слышимые фонендоскопом, и тоны Короткова при измерении давления."
      }
    },
    {
      title: { uz: "Qon bosimini o‘lchash: Korotkov usuli", en: "Measuring blood pressure: Korotkoff's method", ru: "Измерение давления: метод Короткова" },
      points: {
        uz: ["Manjeta ichidagi bosim arteriyani to‘liq qisadi — tovush yo‘q", "Bosim sistolikdan pastga tushganda qon sizib o‘tadi — turbulent oqim, tonlar paydo bo‘ladi", "Tonlar yo‘qolishi — diastolik bosim", "Me’yor ≈ 120/80 mm Hg; 1 mm Hg = 133,3 Pa"],
        en: ["Cuff pressure fully compresses the artery: no sound", "When it drops below systolic pressure, blood squirts through in turbulent bursts and sounds appear", "The disappearance of the sounds marks diastolic pressure", "Normal ≈ 120/80 mm Hg; 1 mm Hg = 133.3 Pa"],
        ru: ["Давление в манжете полностью пережимает артерию — звука нет", "Когда оно ниже систолического, кровь прорывается турбулентными толчками — появляются тоны", "Исчезновение тонов — диастолическое давление", "Норма ≈ 120/80 мм рт. ст.; 1 мм рт. ст. = 133,3 Па"]
      },
      narration: {
        uz: "Korotkov usuli turbulent oqim hosil bo‘lishiga asoslangan. Manjetadagi bosim sistolik bosimdan yuqori bo‘lsa, arteriya yopiq va hech narsa eshitilmaydi; bosim pasayib sistolik qiymatga tenglashganda qon tor tirqishdan turbulent oqim bilan o‘tadi va tonlar eshitiladi. Bosim diastolikdan pastga tushganda arteriya to‘liq ochiladi, oqim laminar bo‘lib, tonlar yo‘qoladi.",
        en: "Korotkoff's method relies on the formation of turbulent flow. While the cuff pressure is above systolic, the artery is closed and nothing is heard; when the pressure falls to the systolic value, blood passes through the narrow gap as turbulent flow and sounds appear. Below diastolic pressure the artery stays fully open, the flow becomes laminar again and the sounds vanish.",
        ru: "Метод Короткова основан на возникновении турбулентного течения. Пока давление в манжете выше систолического, артерия закрыта и ничего не слышно; когда давление падает до систолического, кровь проходит через узкую щель турбулентным потоком и появляются тоны. Ниже диастолического давления артерия полностью открыта, течение снова ламинарное, и тоны исчезают."
      }
    },
    {
      title: { uz: "Puls to‘lqini", en: "The pulse wave", ru: "Пульсовая волна" },
      points: {
        uz: ["Sistolada aorta devori cho‘ziladi — deformatsiya to‘lqini arteriyalar bo‘ylab tarqaladi", "Moens–Kortveg formulasi: v = √(Eh/(ρd))", "v ≈ 5–10 m/s — qon oqimi tezligidan ancha katta", "Yosh va ateroskleroz bilan E ortadi → puls to‘lqini tezlashadi"],
        en: ["In systole the aortic wall stretches and a deformation wave runs along the arteries", "Moens–Korteweg formula: v = √(Eh/(ρd))", "v ≈ 5–10 m/s, much faster than the blood itself", "With age and atherosclerosis E increases → the pulse wave speeds up"],
        ru: ["В систолу стенка аорты растягивается — волна деформации бежит по артериям", "Формула Моенса–Кортевега: v = √(Eh/(ρd))", "v ≈ 5–10 м/с — гораздо больше скорости самой крови", "С возрастом и при атеросклерозе E растёт → пульсовая волна ускоряется"]
      },
      formula: "v_{p}=\\sqrt{\\dfrac{E\\,h}{\\rho\\,d}}",
      narration: {
        uz: "Yurak qonni otganda aortaning elastik devori cho‘ziladi va bu deformatsiya arteriyalar bo‘ylab to‘lqin bo‘lib tarqaladi — bu puls to‘lqini. Uning tezligi devor elastikligi va qalinligiga bog‘liq va sekundiga bir necha metrga teng, ya’ni qonning o‘z tezligidan ancha katta. Tomirlar qattiqlashganda puls to‘lqini tezligi ortadi, shuning uchun u tomirlar holatining muhim ko‘rsatkichidir.",
        en: "When the heart ejects blood, the elastic wall of the aorta stretches, and this deformation travels along the arteries as a wave: the pulse wave. Its speed depends on wall elasticity and thickness and is several metres per second, much faster than the blood itself. When vessels stiffen the pulse wave speeds up, so it is an important indicator of vascular health.",
        ru: "При выбросе крови сердцем упругая стенка аорты растягивается, и эта деформация распространяется по артериям в виде волны — пульсовой волны. Её скорость зависит от упругости и толщины стенки и составляет несколько метров в секунду, то есть гораздо больше скорости самой крови. При уплотнении сосудов скорость пульсовой волны растёт, поэтому она — важный показатель состояния сосудов."
      }
    },
    {
      title: { uz: "Elastik rezervuar modeli va yurak ishi", en: "The Windkessel model and the work of the heart", ru: "Модель упругого резервуара и работа сердца" },
      points: {
        uz: ["Sistolada aorta qonni «to‘plab» cho‘ziladi, diastolada uni tomirlarga itaradi", "Diastolada bosim p = p₀e^(−t/RC) bo‘yicha kamayadi", "Chap qorincha ishi A ≈ pV + ρv²V/2 ≈ 1 J; butun yurak ≈ 1,2 A", "Yurak quvvati tinch holatda ≈ 1–1,5 W"],
        en: ["In systole the aorta stretches and stores blood; in diastole it pushes the blood on", "During diastole pressure decays as p = p₀e^(−t/RC)", "Left-ventricle work per beat A ≈ pV + ρv²V/2 ≈ 1 J; whole heart ≈ 1.2 A", "Heart power at rest ≈ 1–1.5 W"],
        ru: ["В систолу аорта растягивается, накапливая кровь, в диастолу проталкивает её дальше", "В диастолу давление убывает по закону p = p₀e^(−t/RC)", "Работа левого желудочка за сокращение A ≈ pV + ρv²V/2 ≈ 1 Дж; всего сердца ≈ 1,2 A", "Мощность сердца в покое ≈ 1–1,5 Вт"]
      },
      formula: "A\\approx pV+\\dfrac{\\rho v^{2}V}{2},\\qquad p(t)=p_0\\,e^{-t/RC}",
      anim: "bio_windkessel",
      narration: {
        uz: "Frank taklif qilgan elastik rezervuar modelida aorta va yirik arteriyalar sistolada qonning bir qismini o‘zida to‘playdi, diastolada esa devorlar qisqarib uni periferiyaga itaradi. Shuning uchun yurak uzlukli ishlasa ham, kapillyarlarda oqim deyarli uzluksiz. Bir qisqarishda chap qorincha taxminan bir joul ish bajaradi; uning asosiy qismi qonni bosimga qarshi haydashga sarflanadi.",
        en: "In the elastic reservoir model proposed by Frank, the aorta and large arteries store part of the blood during systole, and during diastole the walls recoil and push it to the periphery. That is why flow in the capillaries is almost continuous although the heart works in beats. In one beat the left ventricle does about one joule of work, mostly spent pushing blood against pressure.",
        ru: "В модели упругого резервуара, предложенной Франком, аорта и крупные артерии в систолу накапливают часть крови, а в диастолу их стенки сокращаются и проталкивают её на периферию. Поэтому в капиллярах кровоток почти непрерывен, хотя сердце работает толчками. За одно сокращение левый желудочек совершает около одного джоуля работы, в основном на проталкивание крови против давления."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["F = ηS·dv/dx; qon — nonyuton suyuqlik", "Q = Sv = const; p + ρv²/2 + ρgh = const", "Q = πR⁴Δp/(8ηl), X = 8ηl/(πR⁴)", "Re = ρvd/η; puls to‘lqini v = √(Eh/(ρd))"],
        en: ["F = ηS·dv/dx; blood is non-Newtonian", "Q = Sv = const; p + ρv²/2 + ρgh = const", "Q = πR⁴Δp/(8ηl), X = 8ηl/(πR⁴)", "Re = ρvd/η; pulse wave v = √(Eh/(ρd))"],
        ru: ["F = ηS·dv/dx; кровь — неньютоновская жидкость", "Q = Sv = const; p + ρv²/2 + ρgh = const", "Q = πR⁴Δp/(8ηl), X = 8ηl/(πR⁴)", "Re = ρvd/η; пульсовая волна v = √(Eh/(ρd))"]
      },
      narration: {
        uz: "Xulosa qilamiz. Qon harakati qovushqoqlik, uzluksizlik tenglamasi, Bernulli va Puazeyl qonunlari bilan tavsiflanadi; eng katta qarshilik arteriolalarda. Oqim rejimi Reynolds soni bilan aniqlanadi va turbulentlik Korotkov usulining asosidir. Laboratoriya ishlarida qovushqoqlikni va qon bosimini o‘zimiz o‘lchaymiz.",
        en: "To sum up. Blood motion is described by viscosity, the continuity equation and the laws of Bernoulli and Poiseuille; the largest resistance lies in the arterioles. The flow regime is set by the Reynolds number, and turbulence is the basis of Korotkoff's method. In the labs we will measure viscosity and blood pressure ourselves.",
        ru: "Подведём итоги. Движение крови описывается вязкостью, уравнением неразрывности, законами Бернулли и Пуазейля; наибольшее сопротивление — в артериолах. Режим течения определяется числом Рейнольдса, а турбулентность лежит в основе метода Короткова. В лабораторных работах мы сами измерим вязкость и артериальное давление."
      }
    },
  ];
  B.LECTURES.L03 = {
    title: { uz: "Gemodinamika va yurak gemodinamikasining fizik asoslari", en: "Haemodynamics and the physical basis of cardiac haemodynamics", ru: "Гемодинамика и физические основы гемодинамики сердца" },
    slides: sl,
  };
})(window.BIO);

/* ==== L04.js ==== */
/* Biofizika — 4-ma'ruza: Tirik sistemalar termodinamikasi */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* ochiq sistema: modda va energiya oqimlari, entropiya */
  A.bio_open = (g, t, C) => {
    panel(g, C);
    const cx = 280, cy = 210;
    g.fillStyle = C.dark ? "#1e3555" : "#e3eeff"; g.beginPath(); g.ellipse(cx, cy, 120, 90, 0, 0, TAU); g.fill();
    g.strokeStyle = C.accent; g.lineWidth = 2.4; g.stroke();
    tx(g, "dS = dᵢS + dₑS", cx, cy - 8, { size: 17, weight: 700, fam: "mono", align: "center" });
    tx(g, "dᵢS > 0", cx, cy + 22, { size: 15, weight: 700, fam: "mono", align: "center", color: C.bad });
    const flow = (x1, y1, x2, y2, col, lab, lx, ly) => {
      arr(g, x1, y1, x2, y2, col, 3);
      const f = cyc(t, 1.6); for (let k = 0; k < 3; k++) { const q = (f + k / 3) % 1; g.fillStyle = col; g.beginPath(); g.arc(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, 4, 0, TAU); g.fill(); }
      tx(g, lab, lx, ly, { size: 13, weight: 700, color: col });
    };
    const L = (o) => APP.T(o);
    flow(30, 110, 170, 160, C.good, L({ uz: "oziq, O₂ (kichik S)", en: "food, O₂ (low S)", ru: "пища, O₂ (малая S)" }), 26, 96);
    flow(390, 160, 530, 110, C.signal, L({ uz: "issiqlik Q", en: "heat Q", ru: "теплота Q" }), 450, 96);
    flow(380, 270, 530, 330, C.bad, L({ uz: "CO₂, H₂O, chiqindilar (katta S)", en: "CO₂, H₂O, waste (high S)", ru: "CO₂, H₂O, отходы (большая S)" }), 330, 356);
    tx(g, L({ uz: "statsionar holat: dS/dt = 0 ⇒ dₑS/dt = −dᵢS/dt", en: "steady state: dS/dt = 0 ⇒ dₑS/dt = −dᵢS/dt", ru: "стационарное состояние: dS/dt = 0 ⇒ dₑS/dt = −dᵢS/dt" }), 40, 392, { size: 13.5, weight: 700, fam: "mono" });
  };

  /* organizmning issiqlik almashinuvi yo‘llari */
  A.bio_heat = (g, t, C) => {
    panel(g, C);
    const cx = 160, cy = 205;
    // inson silueti
    g.fillStyle = "#e8a87c"; g.beginPath(); g.arc(cx, 92, 24, 0, TAU); g.fill();
    APP.draw.rrect(g, cx - 34, 120, 68, 120, 18); g.fill();
    g.fillRect(cx - 30, 236, 24, 110); g.fillRect(cx + 6, 236, 24, 110);
    g.fillRect(cx - 54, 126, 18, 96); g.fillRect(cx + 36, 126, 18, 96);
    // nurlanish
    for (let k = 0; k < 6; k++) { const a = -0.9 + k * 0.36, r = 50 + ((t * 50 + k * 13) % 50); const pts = []; for (let s = 0; s <= 20; s++) { const rr = r + s * 1.2; pts.push([cx + 40 + rr * Math.cos(a), 150 + rr * Math.sin(a) + 4 * Math.sin(s * 1.6)]); } line(g, pts, C.bad, 1.8); }
    // konveksiya
    for (let k = 0; k < 5; k++) { const y = 340 - ((t * 50 + k * 60) % 300), x = cx - 90 + 8 * Math.sin(y * 0.05 + k); arr(g, x, y + 20, x, y, C.accent, 1.6); }
    // bug‘lanish
    for (let k = 0; k < 6; k++) { const y = 230 - ((t * 30 + k * 25) % 120), x = cx - 4 + 30 * Math.sin(k * 2.1); g.fillStyle = "rgba(90,160,230,.6)"; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
    // o‘tkazuvchanlik
    g.fillStyle = C.muted; g.fillRect(cx - 50, 346, 100, 8); arr(g, cx, 340, cx, 368, C.signal, 2);
    const L = (o) => APP.T(o);
    const rows = [[C.bad, L({ uz: "nurlanish ≈ 60 %", en: "radiation ≈ 60 %", ru: "излучение ≈ 60 %" }), "εσS(T⁴ − T₀⁴)"], [C.accent, L({ uz: "konveksiya ≈ 15 %", en: "convection ≈ 15 %", ru: "конвекция ≈ 15 %" }), "αS(T − T₀)"], ["#3b8fd6", L({ uz: "bug‘lanish ≈ 20 %", en: "evaporation ≈ 20 %", ru: "испарение ≈ 20 %" }), "r·m, r ≈ 2,4 MJ/kg"], [C.signal, L({ uz: "o‘tkazuvchanlik ≈ 3 %", en: "conduction ≈ 3 %", ru: "теплопроводность ≈ 3 %" }), "λS·ΔT/Δx"]];
    rows.forEach((r, i) => { g.fillStyle = r[0]; g.fillRect(340, 92 + i * 66, 12, 12); tx(g, r[1], 360, 103 + i * 66, { size: 14, weight: 700 }); tx(g, r[2], 360, 124 + i * 66, { size: 13, fam: "mono", color: C.muted }); });
  };

  /* tana nurlanishi spektri: Vin qonuni */
  A.bio_planck = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 350, gw = 450, gh = 260;
    const pl = (l, T) => { const c1 = 3.742e-16, c2 = 1.4388e-2; return c1 / Math.pow(l, 5) / (Math.exp(c2 / (l * T)) - 1); };
    arr(g, ox, oy, ox + gw + 10, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 10, C.ink, 1.4);
    tx(g, "λ, µm", ox + gw - 20, oy + 30, { weight: 700, size: 13 }); tx(g, "r(λ,T)", ox - 50, oy - gh - 12, { weight: 700, size: 13 });
    for (let l = 5; l <= 30; l += 5) { const X = ox + (l - 2) / 28 * gw; line(g, [[X, oy], [X, oy + 5]], C.ink, 1); tx(g, String(l), X, oy + 18, { size: 12, align: "center", fam: "mono", color: C.muted }); }
    const Ts = [[300, C.accent], [310, C.signal], [313 + 2 * Math.sin(t), C.bad]];
    const mx = pl(9.25e-6, 316);
    Ts.forEach(([T, col]) => { const pts = []; for (let k = 0; k <= 200; k++) { const l = (2 + 28 * k / 200) * 1e-6; pts.push([ox + k / 200 * gw, oy - pl(l, T) / mx * gh * 0.92]); } line(g, pts, col, 2.2);
      const lm = 2898 / T; const X = ox + (lm - 2) / 28 * gw; line(g, [[X, oy], [X, oy - pl(lm * 1e-6, T) / mx * gh * 0.92]], col, 1, [3, 3]); });
    tx(g, "λₘₐₓ = b/T ≈ 9,3 µm (T = 310 K)", 220, 80, { size: 15, weight: 700, fam: "mono" });
    tx(g, "P = εσS T⁴", 220, 108, { size: 15, weight: 700, fam: "mono", color: C.signal });
  };

  const sl = [
    {
      title: { uz: "Termodinamika va tirik organizm", en: "Thermodynamics and the living organism", ru: "Термодинамика и живой организм" },
      points: {
        uz: ["Termodinamika energiya aylanishlarini va jarayonlar yo‘nalishini o‘rganadi", "Sistemalar: izolyatsiyalangan, yopiq, ochiq", "Tirik organizm — ochiq sistema: modda va energiya almashadi", "Savol: hayot ikkinchi qonunga zid emasmi?"],
        en: ["Thermodynamics studies energy transformations and the direction of processes", "Systems: isolated, closed, open", "A living organism is an open system exchanging matter and energy", "Question: does life contradict the second law?"],
        ru: ["Термодинамика изучает превращения энергии и направление процессов", "Системы: изолированные, закрытые, открытые", "Живой организм — открытая система, обменивающаяся веществом и энергией", "Вопрос: не противоречит ли жизнь второму началу?"]
      },
      narration: {
        uz: "Termodinamika energiyaning bir turdan boshqasiga aylanishini va jarayonlarning qaysi yo‘nalishda o‘z-o‘zidan borishini o‘rganadi. Sistemalar muhit bilan almashinuviga ko‘ra izolyatsiyalangan, yopiq va ochiq bo‘ladi. Tirik organizm ochiq sistemadir: u muhitdan oziq va kislorod oladi, issiqlik va chiqindilarni chiqaradi.",
        en: "Thermodynamics studies how energy changes from one form to another and in which direction processes run spontaneously. Depending on their exchange with the surroundings, systems are isolated, closed or open. A living organism is an open system: it takes in food and oxygen and gives off heat and waste.",
        ru: "Термодинамика изучает превращения энергии из одного вида в другой и направление самопроизвольных процессов. По характеру обмена с окружающей средой системы бывают изолированными, закрытыми и открытыми. Живой организм — открытая система: он получает из среды пищу и кислород и отдаёт теплоту и продукты обмена."
      }
    },
    {
      title: { uz: "Termodinamikaning birinchi qonuni organizm uchun", en: "The first law applied to the organism", ru: "Первое начало термодинамики для организма" },
      points: {
        uz: ["Q = ΔU + A — energiya saqlanish qonuni", "Oziqdan olingan energiya = issiqlik + ish + to‘plangan energiya", "Gess qonuni: oksidlanish issiqligi yo‘lga bog‘liq emas", "Kaloriyalilik: uglevod va oqsil ≈ 17 kJ/g, yog‘ ≈ 39 kJ/g"],
        en: ["Q = ΔU + A: conservation of energy", "Energy from food = heat + work + stored energy", "Hess's law: the heat of oxidation does not depend on the pathway", "Energy content: carbohydrate and protein ≈ 17 kJ/g, fat ≈ 39 kJ/g"],
        ru: ["Q = ΔU + A — закон сохранения энергии", "Энергия пищи = теплота + работа + запасённая энергия", "Закон Гесса: теплота окисления не зависит от пути", "Калорийность: углеводы и белки ≈ 17 кДж/г, жиры ≈ 39 кДж/г"]
      },
      formula: "Q=\\Delta U+A",
      narration: {
        uz: "Birinchi qonun energiya saqlanish qonunidir: sistemaga berilgan issiqlik ichki energiyani oshirishga va ish bajarishga sarflanadi. Organizm uchun bu shuni anglatadiki, oziq moddalaridan olingan energiya oxir-oqibat issiqlikka, tashqi ishga va zaxira energiyaga aylanadi. Gess qonuni tufayli oziqning organizmda oksidlanish issiqligini kalorimetrda yoqib o‘lchash mumkin.",
        en: "The first law is the law of conservation of energy: heat supplied to a system goes into raising its internal energy and doing work. For the organism this means that the energy from food ends up as heat, external work and stored energy. Thanks to Hess's law the heat of oxidising food in the body can be measured by burning it in a calorimeter.",
        ru: "Первое начало — это закон сохранения энергии: подведённая к системе теплота идёт на увеличение внутренней энергии и совершение работы. Для организма это означает, что энергия пищи в итоге превращается в теплоту, внешнюю работу и запасённую энергию. Благодаря закону Гесса теплоту окисления пищи в организме можно измерить, сжигая её в калориметре."
      }
    },
    {
      title: { uz: "To‘g‘ri va bilvosita kalorimetriya", en: "Direct and indirect calorimetry", ru: "Прямая и непрямая калориметрия" },
      points: {
        uz: ["To‘g‘ri kalorimetriya: kamera ichida ajralgan issiqlik bevosita o‘lchanadi", "Bilvosita: O₂ sarfi va CO₂ ajralishi o‘lchanadi", "Nafas koeffitsiyenti RQ = V(CO₂)/V(O₂): uglevod 1,0, oqsil ≈ 0,8, yog‘ ≈ 0,7", "Kislorodning kalorik ekvivalenti ≈ 20 kJ/L"],
        en: ["Direct calorimetry measures the heat released inside a chamber", "Indirect calorimetry measures O₂ consumption and CO₂ output", "Respiratory quotient RQ = V(CO₂)/V(O₂): carbohydrate 1.0, protein ≈ 0.8, fat ≈ 0.7", "Caloric equivalent of oxygen ≈ 20 kJ/L"],
        ru: ["Прямая калориметрия: теплота измеряется непосредственно в камере", "Непрямая: измеряют потребление O₂ и выделение CO₂", "Дыхательный коэффициент ДК = V(CO₂)/V(O₂): углеводы 1,0, белки ≈ 0,8, жиры ≈ 0,7", "Калорический эквивалент кислорода ≈ 20 кДж/л"]
      },
      formula: "RQ=\\dfrac{V_{CO_2}}{V_{O_2}},\\qquad P\\approx 20\\ \\tfrac{\\text{kJ}}{\\text{L}}\\cdot\\dfrac{V_{O_2}}{t}",
      narration: {
        uz: "Energiya sarfini ikki usulda o‘lchash mumkin. To‘g‘ri kalorimetriyada odam issiqlik izolyatsiyalangan kamerada bo‘ladi va ajralgan issiqlik o‘lchanadi. Amalda bilvosita usul qulayroq: iste’mol qilingan kislorod hajmi va nafas koeffitsiyenti bo‘yicha energiya sarfi hisoblanadi, chunki bir litr kislorodga taxminan yigirma kilojoul energiya to‘g‘ri keladi.",
        en: "Energy expenditure can be measured in two ways. In direct calorimetry the person sits in a thermally insulated chamber and the released heat is measured. In practice the indirect method is more convenient: expenditure is calculated from the volume of oxygen consumed and the respiratory quotient, since each litre of oxygen corresponds to about twenty kilojoules.",
        ru: "Энергозатраты можно измерить двумя способами. При прямой калориметрии человек находится в теплоизолированной камере, и измеряется выделенная теплота. На практике удобнее непрямой метод: расход энергии вычисляют по объёму потреблённого кислорода и дыхательному коэффициенту, так как на литр кислорода приходится около двадцати килоджоулей."
      }
    },
    {
      title: { uz: "Asosiy almashinuv va energiya sarfi", en: "Basal metabolism and energy expenditure", ru: "Основной обмен и энергозатраты" },
      points: {
        uz: ["Asosiy almashinuv — tinch, och, termoneytral holatdagi sarf: ≈ 80 W (≈ 1 kcal/(kg·soat))", "Sutkalik asosiy sarf ≈ 7 MJ (≈ 1700 kcal)", "Yurish ≈ 250–300 W, og‘ir jismoniy ish ≈ 500 W va undan ko‘p", "Mushak FIK ≈ 20–25 %: qolgan energiya issiqlikka aylanadi"],
        en: ["Basal metabolism, at rest, fasting and thermoneutral: ≈ 80 W (≈ 1 kcal/(kg·h))", "Daily basal expenditure ≈ 7 MJ (≈ 1700 kcal)", "Walking ≈ 250–300 W, heavy physical work ≈ 500 W or more", "Muscle efficiency ≈ 20–25 %: the rest becomes heat"],
        ru: ["Основной обмен — в покое, натощак, при комфортной температуре: ≈ 80 Вт (≈ 1 ккал/(кг·ч))", "Суточный основной расход ≈ 7 МДж (≈ 1700 ккал)", "Ходьба ≈ 250–300 Вт, тяжёлая физическая работа ≈ 500 Вт и более", "КПД мышц ≈ 20–25 %: остальная энергия переходит в теплоту"]
      },
      formula: "\\eta=\\dfrac{A}{E}\\cdot 100\\%\\approx 20\\text{–}25\\%",
      narration: {
        uz: "Asosiy almashinuv — odam butunlay tinch, och va qulay haroratda bo‘lganda hayotiy jarayonlarni ta’minlash uchun sarflanadigan energiyadir; katta yoshli odamda u taxminan sakson vattga teng. Jismoniy faollikda sarf bir necha baravar ortadi. Mushaklarning foydali ish koeffitsiyenti yigirma–yigirma besh foiz bo‘lgani uchun energiyaning katta qismi issiqlikka aylanadi, shuning uchun ishlaganda tana qiziydi.",
        en: "Basal metabolism is the energy spent on vital processes when a person is completely at rest, fasting and at a comfortable temperature; for an adult it is about eighty watts. With physical activity expenditure rises several times. Muscle efficiency is twenty to twenty-five per cent, so most of the energy becomes heat, which is why the body warms up during work.",
        ru: "Основной обмен — энергия, расходуемая на поддержание жизни при полном покое, натощак и при комфортной температуре; у взрослого он составляет около восьмидесяти ватт. При физической активности расход возрастает в несколько раз. КПД мышц двадцать–двадцать пять процентов, поэтому большая часть энергии переходит в теплоту, и при работе тело нагревается."
      }
    },
    {
      title: { uz: "Ikkinchi qonun va entropiya", en: "The second law and entropy", ru: "Второе начало и энтропия" },
      points: {
        uz: ["Klauzius: dS = δQ/T", "Izolyatsiyalangan sistemada dS ≥ 0 — jarayonlar muvozanatga intiladi", "Bolsman: S = k ln W — entropiya tartibsizlik o‘lchovi", "Organizm yuqori tartibli tuzilma — uning entropiyasi past"],
        en: ["Clausius: dS = δQ/T", "In an isolated system dS ≥ 0: processes move towards equilibrium", "Boltzmann: S = k ln W, entropy measures disorder", "An organism is a highly ordered structure with low entropy"],
        ru: ["Клаузиус: dS = δQ/T", "В изолированной системе dS ≥ 0 — процессы идут к равновесию", "Больцман: S = k ln W — энтропия есть мера беспорядка", "Организм — высокоупорядоченная структура с низкой энтропией"]
      },
      formula: "dS=\\dfrac{\\delta Q}{T},\\qquad S=k\\ln W,\\qquad dS\\ge 0",
      narration: {
        uz: "Ikkinchi qonun jarayonlarning yo‘nalishini belgilaydi: izolyatsiyalangan sistemada entropiya kamaymaydi va sistema muvozanat holatiga intiladi. Bolsman formulasiga ko‘ra entropiya holatni amalga oshiruvchi mikroholatlar soni logarifmiga proporsional, ya’ni tartibsizlik o‘lchovidir. Tirik organizm esa juda tartibli tuzilma bo‘lib, rivojlanishda tartibi hatto ortadi — bu ziddiyat qanday hal bo‘ladi?",
        en: "The second law sets the direction of processes: in an isolated system entropy does not decrease and the system moves towards equilibrium. By Boltzmann's formula entropy is proportional to the logarithm of the number of microstates, so it measures disorder. A living organism, however, is highly ordered, and its order even grows during development: how is this contradiction resolved?",
        ru: "Второе начало определяет направление процессов: в изолированной системе энтропия не убывает, и система стремится к равновесию. По формуле Больцмана энтропия пропорциональна логарифму числа микросостояний, то есть является мерой беспорядка. Живой организм же высоко упорядочен, а при развитии порядок даже растёт — как разрешается это противоречие?"
      }
    },
    {
      title: { uz: "Ochiq sistema entropiyasi: Prigojin tenglamasi", en: "Entropy of an open system: Prigogine's equation", ru: "Энтропия открытой системы: уравнение Пригожина" },
      points: {
        uz: ["dS = dᵢS + dₑS", "dᵢS > 0 — ichki qaytmas jarayonlar (reaksiyalar, diffuziya)", "dₑS — muhit bilan almashinuv; manfiy bo‘lishi mumkin", "Organizm past entropiyali oziqni olib, yuqori entropiyali issiqlik va chiqindini chiqaradi"],
        en: ["dS = dᵢS + dₑS", "dᵢS > 0 comes from internal irreversible processes (reactions, diffusion)", "dₑS is the exchange with the surroundings and can be negative", "The organism takes in low-entropy food and releases high-entropy heat and waste"],
        ru: ["dS = dᵢS + dₑS", "dᵢS > 0 — внутренние необратимые процессы (реакции, диффузия)", "dₑS — обмен со средой; может быть отрицательным", "Организм получает пищу с малой энтропией и отдаёт теплоту и отходы с большой"]
      },
      formula: "dS=d_iS+d_eS,\\qquad d_iS>0",
      anim: "bio_open",
      narration: {
        uz: "Prigojin ochiq sistema entropiyasining o‘zgarishini ikki qismga ajratdi: ichki qaytmas jarayonlar tufayli hosil bo‘ladigan va har doim musbat bo‘lgan qism hamda muhit bilan almashinuv tufayli keladigan qism. Ikkinchi qism manfiy bo‘lishi mumkin: organizm tartibli, past entropiyali oziq moddalarni olib, tartibsiz issiqlik va chiqindilarni chiqaradi. Shunday qilib, hayot ikkinchi qonunni buzmaydi — u entropiyani muhitga «eksport» qiladi.",
        en: "Prigogine split the change in entropy of an open system into two parts: the part produced by internal irreversible processes, which is always positive, and the part due to exchange with the surroundings. The second part can be negative: the organism takes in ordered, low-entropy food and releases disordered heat and waste. So life does not break the second law; it exports entropy to its surroundings.",
        ru: "Пригожин разделил изменение энтропии открытой системы на две части: производство энтропии внутренними необратимыми процессами, всегда положительное, и поток энтропии за счёт обмена со средой. Вторая часть может быть отрицательной: организм получает упорядоченную пищу с малой энтропией и отдаёт беспорядочную теплоту и продукты обмена. Так жизнь не нарушает второе начало — она «экспортирует» энтропию в окружающую среду."
      }
    },
    {
      title: { uz: "Statsionar holat va Prigojin teoremasi", en: "Steady state and Prigogine's theorem", ru: "Стационарное состояние и теорема Пригожина" },
      points: {
        uz: ["Statsionar holat: parametrlar o‘zgarmas, lekin oqimlar bor", "dS/dt = 0 ⇒ dₑS/dt = −dᵢS/dt", "Teorema: statsionar holatda entropiya hosil bo‘lish tezligi minimal", "Muvozanat — o‘lim; statsionar holat — hayot"],
        en: ["Steady state: parameters are constant but flows continue", "dS/dt = 0 ⇒ dₑS/dt = −dᵢS/dt", "Theorem: in a steady state the rate of entropy production is minimal", "Equilibrium means death; steady state means life"],
        ru: ["Стационарное состояние: параметры постоянны, но потоки есть", "dS/dt = 0 ⇒ dₑS/dt = −dᵢS/dt", "Теорема: в стационарном состоянии скорость продукции энтропии минимальна", "Равновесие — смерть; стационарное состояние — жизнь"]
      },
      formula: "\\dfrac{dS}{dt}=0\\ \\Rightarrow\\ \\dfrac{d_eS}{dt}=-\\dfrac{d_iS}{dt},\\qquad \\dfrac{d_iS}{dt}\\to\\min",
      narration: {
        uz: "Sog‘lom katta yoshli organizm statsionar holatda bo‘ladi: harorat, bosim, konsentratsiyalar o‘zgarmaydi, lekin modda va energiya oqimlari to‘xtamaydi. Bunda ichkarida hosil bo‘lgan entropiya to‘liq muhitga chiqariladi. Prigojin teoremasiga ko‘ra muvozanatga yaqin statsionar holatda entropiya hosil bo‘lish tezligi minimal bo‘ladi; muvozanat holati esa oqimlarning to‘xtashi, ya’ni hayotning tugashidir.",
        en: "A healthy adult organism is in a steady state: temperature, pressure and concentrations stay constant, but flows of matter and energy never stop. The entropy produced inside is fully exported to the surroundings. By Prigogine's theorem, in a steady state close to equilibrium the rate of entropy production is minimal; true equilibrium would mean the flows stop, that is, the end of life.",
        ru: "Здоровый взрослый организм находится в стационарном состоянии: температура, давление и концентрации постоянны, но потоки вещества и энергии не прекращаются. Произведённая внутри энтропия полностью выводится в среду. По теореме Пригожина в стационарном состоянии вблизи равновесия скорость продукции энтропии минимальна; истинное равновесие означало бы остановку потоков, то есть конец жизни."
      }
    },
    {
      title: { uz: "Organizmning issiqlik almashinuvi", en: "Heat exchange of the body", ru: "Теплообмен организма" },
      points: {
        uz: ["Nurlanish: P = εσS(T⁴ − T₀⁴), teri ε ≈ 0,98", "Konveksiya: P = αS(T − T₀)", "Bug‘lanish: P = r·m/t; r ≈ 2,4 MJ/kg", "O‘tkazuvchanlik (Furye): q = −λ·dT/dx"],
        en: ["Radiation: P = εσS(T⁴ − T₀⁴), skin ε ≈ 0.98", "Convection: P = αS(T − T₀)", "Evaporation: P = r·m/t, r ≈ 2.4 MJ/kg", "Conduction (Fourier): q = −λ·dT/dx"],
        ru: ["Излучение: P = εσS(T⁴ − T₀⁴), кожа ε ≈ 0,98", "Конвекция: P = αS(T − T₀)", "Испарение: P = r·m/t, r ≈ 2,4 МДж/кг", "Теплопроводность (Фурье): q = −λ·dT/dx"]
      },
      formula: "P_{r}=\\varepsilon\\sigma S\\left(T^{4}-T_0^{4}\\right),\\qquad P_{c}=\\alpha S\\,(T-T_0)",
      anim: "bio_heat",
      narration: {
        uz: "Organizm issiqlikni to‘rt yo‘l bilan chiqaradi. Xona haroratida tinch turgan odam issiqlikning asosiy qismini infraqizil nurlanish orqali, so‘ng bug‘lanish va konveksiya orqali yo‘qotadi; sovuq jismga tegish orqali o‘tkazuvchanlik ulushi kichik. Atrof harorati tana haroratiga yaqinlashganda yagona samarali yo‘l bug‘lanish — ter ajralishi qoladi.",
        en: "The body loses heat in four ways. A person at rest at room temperature loses most heat by infrared radiation, followed by evaporation and convection; conduction through contact with cold objects is small. When the ambient temperature approaches body temperature, the only effective route left is evaporation of sweat.",
        ru: "Организм отдаёт теплоту четырьмя путями. Человек в покое при комнатной температуре теряет большую часть теплоты инфракрасным излучением, затем испарением и конвекцией; доля теплопроводности при контакте с холодными предметами мала. Когда температура среды приближается к температуре тела, единственным эффективным путём остаётся испарение пота."
      }
    },
    {
      title: { uz: "Tana nurlanishi va termografiya", en: "Body radiation and thermography", ru: "Излучение тела и термография" },
      points: {
        uz: ["Vin qonuni: λₘₐₓ = b/T, b = 2,9·10⁻³ m·K", "T = 310 K da λₘₐₓ ≈ 9,3 µm — infraqizil soha", "Stefan–Bolsman: P = εσST⁴, σ = 5,67·10⁻⁸ W/(m²·K⁴)", "Termografiya 0,1 K farqni sezadi: yallig‘lanish, qon aylanish buzilishlari"],
        en: ["Wien's law: λₘₐₓ = b/T, b = 2.9·10⁻³ m·K", "At T = 310 K λₘₐₓ ≈ 9.3 µm, in the infrared", "Stefan–Boltzmann: P = εσST⁴, σ = 5.67·10⁻⁸ W/(m²·K⁴)", "Thermography detects 0.1 K differences: inflammation, circulation disorders"],
        ru: ["Закон Вина: λₘₐₓ = b/T, b = 2,9·10⁻³ м·К", "При T = 310 К λₘₐₓ ≈ 9,3 мкм — инфракрасная область", "Стефан–Больцман: P = εσST⁴, σ = 5,67·10⁻⁸ Вт/(м²·К⁴)", "Термография замечает разницу 0,1 К: воспаления, нарушения кровообращения"]
      },
      formula: "\\lambda_{\\max}=\\dfrac{b}{T},\\qquad P=\\varepsilon\\sigma S\\,T^{4}",
      anim: "bio_planck",
      narration: {
        uz: "Inson terisi deyarli absolyut qora jism kabi nurlanadi. Vin qonuniga ko‘ra uch yuz o‘n kelvin haroratda nurlanish maksimumi to‘qqiz mikrometr atrofida, ya’ni infraqizil sohada yotadi. Termograf shu nurlanishni qayd qilib, teri harorati xaritasini chizadi; yallig‘lanish o‘choqlari issiqroq, qon aylanishi buzilgan sohalar esa sovuqroq ko‘rinadi.",
        en: "Human skin radiates almost like a perfect black body. By Wien's law, at three hundred and ten kelvin the radiation peaks around nine micrometres, in the infrared. A thermal camera records this radiation and maps skin temperature; inflamed areas appear warmer and regions with poor circulation appear cooler.",
        ru: "Кожа человека излучает почти как абсолютно чёрное тело. По закону Вина при трёхстах десяти кельвинах максимум излучения приходится примерно на девять микрометров, то есть на инфракрасную область. Тепловизор регистрирует это излучение и строит карту температуры кожи; очаги воспаления выглядят теплее, а участки с нарушенным кровообращением — холоднее."
      }
    },
    {
      title: { uz: "Termoregulyatsiya", en: "Thermoregulation", ru: "Терморегуляция" },
      points: {
        uz: ["Issiqlik balansi: M = R + C + K + E (+ to‘planish)", "Ichki harorat ≈ 37 °C — gipotalamus boshqaradi", "Kimyoviy termoregulyatsiya: titrash, metabolizm ortishi", "Fizik termoregulyatsiya: teri tomirlarining kengayishi/torayishi, terlash"],
        en: ["Heat balance: M = R + C + K + E (+ storage)", "Core temperature ≈ 37 °C is controlled by the hypothalamus", "Chemical thermoregulation: shivering, raised metabolism", "Physical thermoregulation: dilation or constriction of skin vessels, sweating"],
        ru: ["Тепловой баланс: M = R + C + K + E (+ накопление)", "Температура ядра ≈ 37 °C регулируется гипоталамусом", "Химическая терморегуляция: дрожь, усиление обмена", "Физическая терморегуляция: расширение и сужение сосудов кожи, потоотделение"]
      },
      formula: "M=R+C+K+E+\\dfrac{\\Delta Q}{\\Delta t}",
      narration: {
        uz: "Tana harorati doimiy bo‘lishi uchun metabolik issiqlik hosil bo‘lishi nurlanish, konveksiya, o‘tkazuvchanlik va bug‘lanish orqali chiqib ketadigan issiqlikka teng bo‘lishi kerak. Sovuqda teri tomirlari torayadi va titrash issiqlik hosil bo‘lishini oshiradi; issiqda tomirlar kengayib, terlash kuchayadi. Bu jarayonlarni gipotalamus manfiy teskari aloqa printsipi bo‘yicha boshqaradi.",
        en: "For body temperature to stay constant, metabolic heat production must equal the heat lost by radiation, convection, conduction and evaporation. In the cold, skin vessels constrict and shivering raises heat production; in the heat, vessels dilate and sweating increases. The hypothalamus controls these processes by negative feedback.",
        ru: "Чтобы температура тела оставалась постоянной, метаболическая теплопродукция должна равняться теплоотдаче излучением, конвекцией, теплопроводностью и испарением. На холоде сосуды кожи сужаются, а дрожь увеличивает теплопродукцию; в жару сосуды расширяются и усиливается потоотделение. Гипоталамус управляет этими процессами по принципу отрицательной обратной связи."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["Organizm — ochiq sistema; birinchi qonun: energiya balansi", "Kalorimetriya: RQ, O₂ ning kalorik ekvivalenti ≈ 20 kJ/L", "dS = dᵢS + dₑS; statsionar holatda entropiya hosil bo‘lishi minimal", "Issiqlik almashinuvi: nurlanish, konveksiya, bug‘lanish, o‘tkazuvchanlik"],
        en: ["The organism is an open system; the first law gives its energy balance", "Calorimetry: RQ, caloric equivalent of O₂ ≈ 20 kJ/L", "dS = dᵢS + dₑS; entropy production is minimal in a steady state", "Heat exchange: radiation, convection, evaporation, conduction"],
        ru: ["Организм — открытая система; первое начало даёт энергетический баланс", "Калориметрия: ДК, калорический эквивалент O₂ ≈ 20 кДж/л", "dS = dᵢS + dₑS; в стационарном состоянии продукция энтропии минимальна", "Теплообмен: излучение, конвекция, испарение, теплопроводность"]
      },
      narration: {
        uz: "Xulosa: tirik organizm ochiq termodinamik sistema bo‘lib, birinchi qonun uning energiya balansini, ikkinchi qonun esa Prigojin tenglamasi orqali uning tartibini tushuntiradi. Organizm issiqlikni to‘rt yo‘l bilan chiqaradi va termoregulyatsiya orqali haroratni barqaror ushlab turadi. Keyingi ma’ruzada optika va ko‘zning optik sistemasini o‘rganamiz.",
        en: "In summary: a living organism is an open thermodynamic system; the first law explains its energy balance and the second law, through Prigogine's equation, explains its order. The body loses heat in four ways and keeps its temperature stable through thermoregulation. In the next lecture we study optics and the optical system of the eye.",
        ru: "Итак: живой организм — открытая термодинамическая система; первое начало объясняет его энергетический баланс, а второе через уравнение Пригожина — его упорядоченность. Организм отдаёт теплоту четырьмя путями и поддерживает постоянную температуру благодаря терморегуляции. На следующей лекции изучим оптику и оптическую систему глаза."
      }
    },
  ];
  B.LECTURES.L04 = {
    title: { uz: "Tirik sistemalar termodinamikasi", en: "Thermodynamics of living systems", ru: "Термодинамика живых систем" },
    slides: sl,
  };
})(window.BIO);

/* ==== L05.js ==== */
/* Biofizika — 5-ma'ruza: Optika va yorug'likning xossalari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* yorug‘lik tolasi: to‘la ichki qaytish */
  A.bio_fiber = (g, t, C) => {
    panel(g, C);
    const y0 = 150, y1 = 250, x0 = 40, x1 = 520;
    g.fillStyle = C.dark ? "#22406a" : "#d6e7ff"; g.fillRect(x0, y0 - 18, x1 - x0, y1 - y0 + 36);
    g.fillStyle = C.dark ? "#2f5c94" : "#a9cbff"; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    tx(g, "n₁ (core)", x0 + 6, y0 + 20, { size: 12.5, weight: 700 }); tx(g, "n₂ < n₁ (cladding)", x0 + 6, y0 - 4, { size: 12.5, weight: 700, color: C.muted });
    const ang = 0.72, pts = [[x0, 200]]; let x = x0, y = 200, dir = -1;
    while (x < x1) { const yt = dir < 0 ? y0 : y1, dx = Math.abs(yt - y) / Math.tan(ang); x = Math.min(x1, x + dx); y = x === x1 ? y + dir * Math.tan(ang) * (x1 - pts[pts.length - 1][0]) : yt; pts.push([x, y]); dir = -dir; }
    const L = cyc(t, 2.5) * 900; let acc = 0; const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + d < L) { out.push(pts[i]); acc += d; } else { const q = (L - acc) / d; out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q]); break; } }
    line(g, pts, "rgba(230,60,40,.25)", 2); line(g, out, "#e53935", 3);
    tx(g, "sin αₖᵣ = n₂ / n₁", 60, 330, { size: 17, weight: 700, fam: "mono" });
    tx(g, "α > αₖᵣ ⇒ R = 100 %", 60, 360, { size: 15, weight: 700, fam: "mono", color: C.signal });
  };

  /* ko‘z: normal, miopiya, gipermetropiya va ularni tuzatish */
  A.bio_eye = (g, t, C) => {
    panel(g, C);
    const ph = Math.floor(t / 3) % 4;
    const cx = 330, cy = 210, R = 110;
    g.fillStyle = C.dark ? "#2a2f3c" : "#fafafa"; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#cfe3ff"; g.beginPath(); g.ellipse(cx - R + 34, cy, 14, 44, 0, 0, TAU); g.fill(); g.strokeStyle = C.accent; g.stroke();
    g.strokeStyle = C.bad; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R - 3, -0.9, 0.9); g.stroke();
    const retina = cx + R - 3;
    const focus = [retina, retina - 40, retina + 46, retina][ph];
    // ko‘zoynak
    const lensX = cx - R + 34;
    const corr = ph === 3;
    for (let k = -2; k <= 2; k++) {
      const y = cy + k * 18;
      const fx = corr ? retina : focus;
      line(g, [[40, y], [lensX, y]], "#e53935", 1.8);
      const ex = Math.min(fx, retina), ey = cy + (y - cy) * (1 - (ex - lensX) / (fx - lensX));
      line(g, [[lensX, y], [ex, ey]], "#e53935", 1.8);
      if (fx < retina) line(g, [[fx, cy], [retina, cy - (y - cy) * (retina - fx) / (fx - lensX)]], "#e53935", 1.8);
    }
    if (corr) { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(130, cy - 60); g.quadraticCurveTo(118, cy, 130, cy + 60); g.moveTo(150, cy - 60); g.quadraticCurveTo(162, cy, 150, cy + 60); g.stroke(); }
    const lab = [{ uz: "normal ko‘z: tasvir to‘r pardada", en: "normal eye: image on the retina", ru: "нормальный глаз: изображение на сетчатке" },
      { uz: "miopiya: fokus to‘r parda oldida → sochuvchi linza (D < 0)", en: "myopia: focus in front of the retina → diverging lens (D < 0)", ru: "миопия: фокус перед сетчаткой → рассеивающая линза (D < 0)" },
      { uz: "gipermetropiya: fokus to‘r parda ortida → yig‘uvchi linza (D > 0)", en: "hyperopia: focus behind the retina → converging lens (D > 0)", ru: "гиперметропия: фокус за сетчаткой → собирающая линза (D > 0)" },
      { uz: "tuzatilgan: linza nurlarni to‘r pardaga yig‘adi", en: "corrected: the lens brings rays onto the retina", ru: "исправлено: линза собирает лучи на сетчатке" }][ph];
    tx(g, APP.T(lab), 40, 370, { size: 14, weight: 700 });
    tx(g, "D = 1/f", 40, 60, { size: 17, weight: 700, fam: "mono" }); tx(g, APP.T({ uz: "ko‘z: D ≈ 58–60 dptr", en: "eye: D ≈ 58–60 D", ru: "глаз: D ≈ 58–60 дптр" }), 160, 60, { size: 15, fam: "mono", color: C.muted });
  };

  /* Buger–Lambert–Ber qonuni: kyuvetada yutilish */
  A.bio_beer = (g, t, C) => {
    panel(g, C);
    const x0 = 160, x1 = 380, y = 170;
    const c = 0.4 + 0.6 * (0.5 - 0.5 * Math.cos(TAU * cyc(t, 6)));
    g.fillStyle = `rgba(200,40,60,${0.15 + 0.5 * c})`; g.fillRect(x0, y - 60, x1 - x0, 120);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y - 60, x1 - x0, 120);
    const k = 2.2 * c;
    for (let i = 0; i < 40; i++) { const x = 40 + i * 12; const I = x < x0 ? 1 : x < x1 ? Math.exp(-k * (x - x0) / (x1 - x0)) : Math.exp(-k); g.fillStyle = `rgba(255,214,64,${I})`; g.fillRect(x, y - 14, 10, 28); }
    tx(g, "I₀", 50, y - 24, { size: 16, weight: 700 }); tx(g, "I", 470, y - 24, { size: 16, weight: 700 }); tx(g, "l", (x0 + x1) / 2, y + 82, { size: 16, weight: 700, align: "center" });
    line(g, [[x0, y + 70], [x1, y + 70]], C.ink, 1.2);
    const ox = 80, oy = 370, gw = 400, gh = 90;
    line(g, [[ox, oy], [ox + gw, oy]], C.ink, 1.2); line(g, [[ox, oy], [ox, oy - gh]], C.ink, 1.2);
    const pts = []; for (let i = 0; i <= 50; i++) pts.push([ox + i / 50 * gw, oy - Math.exp(-k * i / 50) * gh]); line(g, pts, C.signal, 2.4);
    tx(g, "I = I₀·10^(−εcl)", 330, 270, { size: 15, weight: 700, fam: "mono" });
    tx(g, "D = lg(I₀/I) = " + APP.fmt(k / Math.LN10, 2), 330, 296, { size: 15, weight: 700, fam: "mono", color: C.accent });
  };

  /* qutblanish: Malyus qonuni */
  A.bio_malus = (g, t, C) => {
    panel(g, C);
    const phi = (t * 0.6) % TAU, I = Math.cos(phi) ** 2;
    const disk = (x, a, lab) => { g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.ellipse(x, 190, 26, 80, 0, 0, TAU); g.stroke(); line(g, [[x - 20 * Math.sin(a) * 0.3, 190 - 70 * Math.cos(a)], [x + 20 * Math.sin(a) * 0.3, 190 + 70 * Math.cos(a)]], C.accent, 3); tx(g, lab, x, 300, { size: 14, weight: 700, align: "center" }); };
    for (let x = 40; x < 170; x += 10) { const a = x * 0.7; line(g, [[x, 190 - 26 * Math.cos(a)], [x, 190 + 26 * Math.cos(a)]], "#f2b705", 1.6); }
    disk(180, 0, "P");
    for (let x = 210; x < 330; x += 8) line(g, [[x, 190 - 30 * Math.sin(x * 0.2 - t * 6)], [x, 190]], "#f2b705", 2);
    disk(340, phi, "A");
    for (let x = 370; x < 520; x += 8) line(g, [[x, 190 - 30 * Math.sqrt(I) * Math.sin(x * 0.2 - t * 6)], [x, 190]], "#f2b705", 2);
    tx(g, "I = I₀ cos²φ", 60, 360, { size: 17, weight: 700, fam: "mono" });
    tx(g, "φ = " + Math.round(phi * 180 / PI) + "°,  I/I₀ = " + APP.fmt(I, 2), 300, 360, { size: 15, fam: "mono", color: C.accent, weight: 700 });
  };

  const sl = [
    {
      title: { uz: "Yorug‘lik tabiati", en: "The nature of light", ru: "Природа света" },
      points: {
        uz: ["Yorug‘lik — elektromagnit to‘lqin: ko‘rinadigan soha 380–760 nm", "To‘lqin xossalari: interferensiya, difraksiya, qutblanish", "Korpuskulyar xossalar: foton energiyasi E = hν", "Tibbiyotda: UB (davolash, sterilizatsiya), ko‘rinadigan, IQ (isitish, termografiya)"],
        en: ["Light is an electromagnetic wave; the visible range is 380–760 nm", "Wave properties: interference, diffraction, polarisation", "Particle properties: photon energy E = hν", "In medicine: UV (therapy, sterilisation), visible, IR (heating, thermography)"],
        ru: ["Свет — электромагнитная волна; видимая область 380–760 нм", "Волновые свойства: интерференция, дифракция, поляризация", "Корпускулярные свойства: энергия фотона E = hν", "В медицине: УФ (лечение, стерилизация), видимый, ИК (прогревание, термография)"]
      },
      formula: "c=\\lambda\\nu,\\qquad E=h\\nu=\\dfrac{hc}{\\lambda}",
      narration: {
        uz: "Yorug‘lik elektromagnit to‘lqin bo‘lib, ko‘z uch yuz sakson nanometrdan yetti yuz oltmish nanometrgacha bo‘lgan to‘lqin uzunliklarini sezadi. Interferensiya, difraksiya va qutblanish uning to‘lqin tabiatini, fotoeffekt esa kvant tabiatini ko‘rsatadi: yorug‘lik energiyasi fotonlar bilan tashiladi. Tibbiyotda ultrabinafsha, ko‘rinadigan va infraqizil nurlanishning har biri o‘z vazifasiga ega.",
        en: "Light is an electromagnetic wave, and the eye senses wavelengths from three hundred and eighty to seven hundred and sixty nanometres. Interference, diffraction and polarisation show its wave nature, while the photoelectric effect shows its quantum nature: light energy is carried by photons. In medicine ultraviolet, visible and infrared radiation each have their own uses.",
        ru: "Свет — электромагнитная волна; глаз воспринимает длины волн от трёхсот восьмидесяти до семисот шестидесяти нанометров. Интерференция, дифракция и поляризация показывают его волновую природу, а фотоэффект — квантовую: энергия света переносится фотонами. В медицине ультрафиолетовое, видимое и инфракрасное излучение имеют свои применения."
      }
    },
    {
      title: { uz: "Qaytish va sinish qonunlari", en: "Laws of reflection and refraction", ru: "Законы отражения и преломления" },
      points: {
        uz: ["Qaytish: tushish burchagi = qaytish burchagi", "Snell qonuni: n₁ sinα = n₂ sinβ", "Sindirish ko‘rsatkichi n = c/v: suv 1,33, shox parda 1,376, gavhar ≈ 1,41", "Refraktometriya: qon zardobidagi oqsil miqdorini aniqlash"],
        en: ["Reflection: angle of incidence = angle of reflection", "Snell's law: n₁ sinα = n₂ sinβ", "Refractive index n = c/v: water 1.33, cornea 1.376, lens ≈ 1.41", "Refractometry measures protein content in blood serum"],
        ru: ["Отражение: угол падения равен углу отражения", "Закон Снеллиуса: n₁ sinα = n₂ sinβ", "Показатель преломления n = c/v: вода 1,33, роговица 1,376, хрусталик ≈ 1,41", "Рефрактометрия: определение белка в сыворотке крови"]
      },
      formula: "n_1\\sin\\alpha=n_2\\sin\\beta,\\qquad n=\\dfrac{c}{v}",
      narration: {
        uz: "Ikki muhit chegarasiga tushgan yorug‘likning bir qismi qaytadi, bir qismi esa sinib ikkinchi muhitga o‘tadi. Sinish Snell qonuniga bo‘ysunadi: tushish burchagi sinusining birinchi muhit sindirish ko‘rsatkichiga ko‘paytmasi saqlanadi. Ko‘zning shox pardasi va gavhari aynan sinish hisobiga tasvir hosil qiladi, refraktometrlar esa eritmalar konsentratsiyasini sindirish ko‘rsatkichi bo‘yicha aniqlaydi.",
        en: "When light hits the boundary between two media, part of it is reflected and part is refracted into the second medium. Refraction obeys Snell's law: the product of refractive index and the sine of the angle is conserved. The cornea and lens of the eye form images by refraction, and refractometers determine solution concentrations from the refractive index.",
        ru: "На границе двух сред часть света отражается, а часть преломляется и проходит во вторую среду. Преломление подчиняется закону Снеллиуса: произведение показателя преломления на синус угла сохраняется. Роговица и хрусталик глаза создают изображение именно за счёт преломления, а рефрактометры определяют концентрацию растворов по показателю преломления."
      }
    },
    {
      title: { uz: "To‘la ichki qaytish va endoskopiya", en: "Total internal reflection and endoscopy", ru: "Полное внутреннее отражение и эндоскопия" },
      points: {
        uz: ["Optik zichroq muhitdan siyrakroqqa o‘tishda: sin αₖᵣ = n₂/n₁", "α > αₖᵣ bo‘lsa, yorug‘lik to‘liq qaytadi", "Yorug‘lik tolasi: yadro n₁ > qobiq n₂", "Endoskop: yorug‘lik va tasvir tolalar to‘plami orqali uzatiladi"],
        en: ["Going from an optically denser to a less dense medium: sin α_cr = n₂/n₁", "If α > α_cr, light is totally reflected", "Optical fibre: core n₁ > cladding n₂", "Endoscope: light and image travel through fibre bundles"],
        ru: ["При переходе из оптически более плотной среды в менее плотную: sin αпр = n₂/n₁", "Если α > αпр, свет полностью отражается", "Световод: сердцевина n₁ > оболочка n₂", "Эндоскоп: свет и изображение передаются по пучкам волокон"]
      },
      formula: "\\sin\\alpha_{kr}=\\dfrac{n_2}{n_1}",
      anim: "bio_fiber",
      narration: {
        uz: "Yorug‘lik optik zichroq muhitdan siyrakroq muhitga o‘tganda tushish burchagi chegaraviy qiymatdan katta bo‘lsa, u ikkinchi muhitga umuman o‘tmay to‘liq qaytadi. Yorug‘lik tolasida nur yadro va qobiq chegarasidan qayta-qayta qaytib, deyarli yo‘qotishsiz uzoq masofaga boradi. Endoskoplar shu hodisa yordamida ichki organlarni yoritadi va ularning tasvirini uzatadi.",
        en: "When light passes from an optically denser medium into a less dense one at an angle larger than the critical angle, it does not enter the second medium at all and is totally reflected. In an optical fibre the ray reflects again and again from the core–cladding boundary and travels a long way with almost no loss. Endoscopes use this to light up internal organs and transmit their images.",
        ru: "Если свет переходит из оптически более плотной среды в менее плотную под углом больше предельного, он совсем не проходит во вторую среду и полностью отражается. В световоде луч многократно отражается от границы сердцевины и оболочки и проходит большое расстояние почти без потерь. Эндоскопы с помощью этого явления освещают внутренние органы и передают их изображение."
      }
    },
    {
      title: { uz: "Yupqa linzalar", en: "Thin lenses", ru: "Тонкие линзы" },
      points: {
        uz: ["Linza formulasi: 1/d + 1/f = 1/F", "Optik kuch D = 1/F, dioptriya (dptr = m⁻¹)", "Yig‘uvchi linza D > 0, sochuvchi D < 0", "Yaqin turgan linzalar: D = D₁ + D₂"],
        en: ["Lens formula: 1/d + 1/f = 1/F", "Optical power D = 1/F in dioptres (m⁻¹)", "Converging lens D > 0, diverging lens D < 0", "Lenses in contact: D = D₁ + D₂"],
        ru: ["Формула линзы: 1/d + 1/f = 1/F", "Оптическая сила D = 1/F, диоптрия (дптр = м⁻¹)", "Собирающая линза D > 0, рассеивающая D < 0", "Сложенные линзы: D = D₁ + D₂"]
      },
      formula: "\\dfrac{1}{d}+\\dfrac{1}{f}=\\dfrac{1}{F}=D,\\qquad \\Gamma=\\dfrac{f}{d}",
      narration: {
        uz: "Yupqa linza buyumdan chiqqan nurlarni sindirib, tasvir hosil qiladi; buyum va tasvir masofalari linza formulasi bilan bog‘langan. Linzaning sindirish qobiliyati optik kuch bilan o‘lchanadi: u fokus masofasiga teskari va dioptriyalarda ifodalanadi. Ko‘zoynak retseptidagi minus yoki plyus belgisi linzaning sochuvchi yoki yig‘uvchi ekanini bildiradi.",
        en: "A thin lens refracts rays from an object and forms an image; the object and image distances are linked by the lens formula. The refracting ability of a lens is measured by its optical power, the reciprocal of the focal length, expressed in dioptres. The minus or plus sign in a spectacle prescription tells whether the lens is diverging or converging.",
        ru: "Тонкая линза преломляет лучи от предмета и создаёт изображение; расстояния до предмета и изображения связаны формулой линзы. Преломляющая способность линзы измеряется оптической силой — величиной, обратной фокусному расстоянию, в диоптриях. Знак минус или плюс в рецепте очков показывает, рассеивающая это линза или собирающая."
      }
    },
    {
      title: { uz: "Ko‘zning optik sistemasi", en: "The optical system of the eye", ru: "Оптическая система глаза" },
      points: {
        uz: ["Shox parda ≈ 43 dptr, gavhar ≈ 19–33 dptr, jami ≈ 58–60 dptr", "To‘r pardada haqiqiy, kichraytirilgan, teskari tasvir", "Akkomodatsiya — gavhar egriligining o‘zgarishi", "Eng yaxshi ko‘rish masofasi ≈ 25 cm; yaqin nuqta yosh bilan uzoqlashadi"],
        en: ["Cornea ≈ 43 D, lens ≈ 19–33 D, total ≈ 58–60 D", "The retina receives a real, reduced, inverted image", "Accommodation is the change in lens curvature", "Distance of best vision ≈ 25 cm; the near point recedes with age"],
        ru: ["Роговица ≈ 43 дптр, хрусталик ≈ 19–33 дптр, всего ≈ 58–60 дптр", "На сетчатке действительное, уменьшенное, перевёрнутое изображение", "Аккомодация — изменение кривизны хрусталика", "Расстояние наилучшего зрения ≈ 25 см; ближняя точка с возрастом удаляется"]
      },
      anim: "bio_eye",
      narration: {
        uz: "Ko‘z murakkab optik sistema bo‘lib, yorug‘likni asosan shox parda, so‘ng gavhar sindiradi; umumiy optik kuch taxminan oltmish dioptriya. To‘r pardada buyumning haqiqiy, kichraytirilgan va teskari tasviri hosil bo‘ladi. Yaqindagi buyumga qaraganda kiprik mushaklari gavharni bo‘rttiradi va optik kuch ortadi — bu akkomodatsiya.",
        en: "The eye is a compound optical system in which light is refracted mainly by the cornea and then by the lens; the total optical power is about sixty dioptres. A real, reduced and inverted image forms on the retina. When we look at a near object, the ciliary muscles make the lens more convex and its power increases: this is accommodation.",
        ru: "Глаз — сложная оптическая система, в которой свет преломляется в основном роговицей, а затем хрусталиком; общая оптическая сила около шестидесяти диоптрий. На сетчатке возникает действительное, уменьшенное и перевёрнутое изображение. При взгляде на близкий предмет ресничные мышцы делают хрусталик более выпуклым, и оптическая сила растёт — это аккомодация."
      }
    },
    {
      title: { uz: "Ko‘z refraksiyasi nuqsonlari", en: "Refractive errors of the eye", ru: "Нарушения рефракции глаза" },
      points: {
        uz: ["Miopiya (yaqindan ko‘rish): fokus to‘r parda oldida — sochuvchi linza", "Gipermetropiya (uzoqdan ko‘rish): fokus to‘r parda ortida — yig‘uvchi linza", "Presbiopiya: yosh bilan akkomodatsiya kamayadi", "Astigmatizm: shox parda egriligi turli yo‘nalishda turlicha — silindrik linza"],
        en: ["Myopia (short sight): focus in front of the retina, corrected with a diverging lens", "Hyperopia (long sight): focus behind the retina, corrected with a converging lens", "Presbyopia: accommodation weakens with age", "Astigmatism: corneal curvature differs by direction, corrected with a cylindrical lens"],
        ru: ["Миопия (близорукость): фокус перед сетчаткой — рассеивающая линза", "Гиперметропия (дальнозоркость): фокус за сетчаткой — собирающая линза", "Пресбиопия: с возрастом аккомодация ослабевает", "Астигматизм: кривизна роговицы различна в разных направлениях — цилиндрическая линза"]
      },
      formula: "D=-\\dfrac{1}{d_{\\max}}",
      anim: "bio_eye",
      narration: {
        uz: "Miopiyada ko‘z juda kuchli sindiradi yoki ko‘z olmasi uzun bo‘ladi, shuning uchun uzoqdagi buyum tasviri to‘r parda oldida yig‘iladi; uni sochuvchi linza tuzatadi. Gipermetropiyada esa tasvir to‘r parda ortida bo‘ladi va yig‘uvchi linza kerak. Yosh bilan gavhar elastikligini yo‘qotadi, yaqin nuqta uzoqlashadi — bu presbiopiya bo‘lib, o‘qish uchun ko‘zoynak talab qiladi.",
        en: "In myopia the eye refracts too strongly or the eyeball is too long, so the image of a distant object forms in front of the retina; a diverging lens corrects it. In hyperopia the image lies behind the retina and a converging lens is needed. With age the lens loses elasticity and the near point recedes: this is presbyopia, which calls for reading glasses.",
        ru: "При миопии глаз преломляет слишком сильно или глазное яблоко удлинено, поэтому изображение далёкого предмета собирается перед сетчаткой; его исправляет рассеивающая линза. При гиперметропии изображение находится за сетчаткой, и нужна собирающая линза. С возрастом хрусталик теряет эластичность и ближняя точка удаляется — это пресбиопия, требующая очков для чтения."
      }
    },
    {
      title: { uz: "Mikroskop va ajrata olish chegarasi", en: "The microscope and the resolution limit", ru: "Микроскоп и предел разрешения" },
      points: {
        uz: ["Kattalashtirish Γ = Γ_ob·Γ_ok = (Δ/f_ob)·(25 cm/f_ok)", "Ajrata olish chegarasi Z = 0,61λ/(n sin u) — Abbe", "Immersion moyi (n ≈ 1,5) Z ni kamaytiradi: ≈ 0,2 µm", "Ko‘zning burchak ajrata olishi ≈ 1′ — kolbachalar orasidagi masofa bilan belgilanadi"],
        en: ["Magnification Γ = Γ_ob·Γ_oc = (Δ/f_ob)·(25 cm/f_oc)", "Resolution limit Z = 0.61λ/(n sin u) (Abbe)", "Immersion oil (n ≈ 1.5) lowers Z to ≈ 0.2 µm", "The eye resolves ≈ 1′, set by the spacing of the cones"],
        ru: ["Увеличение Γ = Γоб·Γок = (Δ/fоб)·(25 см/fок)", "Предел разрешения Z = 0,61λ/(n sin u) — Аббе", "Иммерсионное масло (n ≈ 1,5) уменьшает Z до ≈ 0,2 мкм", "Угловое разрешение глаза ≈ 1′ — определяется расстоянием между колбочками"]
      },
      formula: "Z=\\dfrac{0{,}61\\,\\lambda}{n\\sin u},\\qquad \\Gamma=\\dfrac{\\Delta}{f_{ob}}\\cdot\\dfrac{25\\ \\text{cm}}{f_{ok}}",
      narration: {
        uz: "Mikroskop ikki bosqichda kattalashtiradi: obyektiv haqiqiy kattalashgan tasvir hosil qiladi, okulyar esa uni lupa kabi yana kattalashtiradi. Ammo kattalashtirishni cheksiz oshirish ma’nosiz: difraksiya tufayli ikki nuqtani ajratish mumkin bo‘lgan eng kichik masofa to‘lqin uzunligining yarmiga yaqin. Immersion moy obyektiv aperturasini oshirib, ajrata olishni taxminan nol butun ikki mikrometrgacha yaxshilaydi.",
        en: "A microscope magnifies in two stages: the objective forms a real magnified image, and the eyepiece enlarges it further like a magnifier. Yet increasing magnification without limit is pointless: because of diffraction the smallest distance at which two points can be resolved is about half the wavelength. Immersion oil raises the aperture of the objective and improves resolution to about zero point two micrometres.",
        ru: "Микроскоп увеличивает в два этапа: объектив создаёт действительное увеличенное изображение, а окуляр увеличивает его ещё раз, как лупа. Но бесконечно наращивать увеличение бессмысленно: из-за дифракции наименьшее расстояние, на котором различимы две точки, близко к половине длины волны. Иммерсионное масло увеличивает апертуру объектива и улучшает разрешение примерно до двух десятых микрометра."
      }
    },
    {
      title: { uz: "Yorug‘lik difraksiyasi va difraksion panjara", en: "Diffraction of light and the grating", ru: "Дифракция света и дифракционная решётка" },
      points: {
        uz: ["Difraksiya — to‘lqinning to‘siqni aylanib o‘tishi", "Panjara: d sinφ = kλ, d — panjara doimiysi", "Oq yorug‘lik spektrga ajraladi — spektral tahlil", "Rentgen difraksiyasi: oqsillar va DNK tuzilishi aniqlangan"],
        en: ["Diffraction is the bending of waves around obstacles", "Grating: d sinφ = kλ, where d is the grating period", "White light splits into a spectrum, the basis of spectral analysis", "X-ray diffraction revealed the structure of proteins and DNA"],
        ru: ["Дифракция — огибание волнами препятствий", "Решётка: d sinφ = kλ, d — период решётки", "Белый свет разлагается в спектр — спектральный анализ", "Рентгеновская дифракция позволила определить строение белков и ДНК"]
      },
      formula: "d\\sin\\varphi=k\\lambda,\\qquad k=0,\\pm1,\\pm2,\\dots",
      narration: {
        uz: "Yorug‘lik o‘lchami to‘lqin uzunligiga yaqin bo‘lgan to‘siq yoki tirqishdan o‘tganda to‘g‘ri chiziqdan og‘adi — bu difraksiya. Difraksion panjarada ko‘plab tirqishlardan kelgan to‘lqinlar qo‘shilib, faqat ma’lum burchaklarda kuchayadi; shu burchakni o‘lchab, to‘lqin uzunligini aniqlaymiz. Bu amaliy mashg‘ulotlardan birining mavzusi bo‘lib, spektral asboblar ham shu tamoyilda ishlaydi.",
        en: "When light passes an obstacle or slit comparable in size to its wavelength, it deviates from a straight line: this is diffraction. In a grating the waves from many slits add up and reinforce only at certain angles; measuring that angle gives the wavelength. This is the topic of one of the practical sessions, and spectral instruments work on the same principle.",
        ru: "Когда свет проходит препятствие или щель с размером порядка длины волны, он отклоняется от прямолинейного пути — это дифракция. В дифракционной решётке волны от многих щелей складываются и усиливаются лишь под определёнными углами; измерив угол, находим длину волны. Это тема одного из практических занятий, и спектральные приборы работают на том же принципе."
      }
    },
    {
      title: { uz: "Yorug‘likning qutblanishi", en: "Polarisation of light", ru: "Поляризация света" },
      points: {
        uz: ["Qutblangan yorug‘likda E vektori bir tekislikda tebranadi", "Malyus qonuni: I = I₀cos²φ", "Bryuster qonuni: tg α_B = n — qaytgan nur to‘liq qutblanadi", "Polyarimetriya: φ = [α]·c·l — siydikdagi glyukoza miqdori"],
        en: ["In polarised light the E vector oscillates in one plane", "Malus's law: I = I₀cos²φ", "Brewster's law: tan α_B = n, the reflected ray is fully polarised", "Polarimetry: φ = [α]·c·l measures glucose in urine"],
        ru: ["В поляризованном свете вектор E колеблется в одной плоскости", "Закон Малюса: I = I₀cos²φ", "Закон Брюстера: tg αБ = n — отражённый луч полностью поляризован", "Поляриметрия: φ = [α]·c·l — содержание глюкозы в моче"]
      },
      formula: "I=I_0\\cos^{2}\\varphi,\\qquad \\varphi=[\\alpha]\\,c\\,l",
      anim: "bio_malus",
      narration: {
        uz: "Tabiiy yorug‘likda elektr maydon vektori barcha yo‘nalishlarda tebranadi, polyarizator esa faqat bitta tekislikdagi tebranishni o‘tkazadi. Ikkinchi polyarizator — analizatordan o‘tgan yorug‘lik intensivligi Malyus qonuniga ko‘ra ular orasidagi burchak kosinusi kvadratiga proporsional. Glyukoza kabi optik faol moddalar qutblanish tekisligini konsentratsiyaga proporsional burchakka buradi; polyarimetr shu orqali qand miqdorini o‘lchaydi.",
        en: "In natural light the electric field vector oscillates in all directions, while a polariser passes only vibrations in one plane. By Malus's law the intensity passing a second polariser, the analyser, is proportional to the square of the cosine of the angle between them. Optically active substances such as glucose rotate the plane of polarisation by an angle proportional to concentration; a polarimeter uses this to measure sugar content.",
        ru: "В естественном свете вектор электрического поля колеблется во всех направлениях, а поляризатор пропускает колебания лишь в одной плоскости. По закону Малюса интенсивность света после второго поляризатора — анализатора — пропорциональна квадрату косинуса угла между ними. Оптически активные вещества, например глюкоза, поворачивают плоскость поляризации на угол, пропорциональный концентрации; поляриметр так измеряет содержание сахара."
      }
    },
    {
      title: { uz: "Yorug‘likning yutilishi: Buger–Lambert–Ber qonuni", en: "Absorption of light: the Bouguer–Lambert–Beer law", ru: "Поглощение света: закон Бугера–Ламберта–Бера" },
      points: {
        uz: ["I = I₀·10^(−εcl): intensivlik qatlam qalinligi bo‘yicha eksponensial kamayadi", "Optik zichlik D = lg(I₀/I) = εcl — konsentratsiyaga proporsional", "Fotoelektrokolorimetr: gemoglobin, bilirubin, glyukozani aniqlash", "Pulsoksimetr: 660 va 940 nm da yutilish — qonning kislorodga to‘yinishi"],
        en: ["I = I₀·10^(−εcl): intensity decays exponentially with thickness", "Optical density D = lg(I₀/I) = εcl is proportional to concentration", "Photoelectrocolorimeter: measuring haemoglobin, bilirubin, glucose", "Pulse oximeter: absorption at 660 and 940 nm gives oxygen saturation"],
        ru: ["I = I₀·10^(−εcl): интенсивность экспоненциально убывает с толщиной слоя", "Оптическая плотность D = lg(I₀/I) = εcl пропорциональна концентрации", "Фотоэлектроколориметр: определение гемоглобина, билирубина, глюкозы", "Пульсоксиметр: поглощение на 660 и 940 нм — насыщение крови кислородом"]
      },
      formula: "I=I_0\\,10^{-\\varepsilon c l},\\qquad D=\\lg\\dfrac{I_0}{I}=\\varepsilon c l,\\qquad T=\\dfrac{I}{I_0}",
      anim: "bio_beer",
      narration: {
        uz: "Yorug‘lik eritmadan o‘tganda molekulalar uning bir qismini yutadi va intensivlik qatlam qalinligi bo‘yicha eksponensial kamayadi. Optik zichlik eritma konsentratsiyasiga to‘g‘ri proporsional bo‘lgani uchun uni o‘lchab, noma’lum konsentratsiyani topish mumkin — fotoelektrokolorimetrlar shunday ishlaydi. Pulsoksimetr esa ikki to‘lqin uzunligidagi yutilish nisbatidan qondagi kislorod miqdorini aniqlaydi.",
        en: "When light passes through a solution the molecules absorb part of it, and the intensity falls exponentially with layer thickness. Optical density is directly proportional to concentration, so measuring it reveals an unknown concentration; this is how photoelectrocolorimeters work. A pulse oximeter finds the oxygen content of blood from the ratio of absorption at two wavelengths.",
        ru: "При прохождении света через раствор молекулы поглощают его часть, и интенсивность экспоненциально убывает с толщиной слоя. Оптическая плотность прямо пропорциональна концентрации, поэтому, измерив её, можно найти неизвестную концентрацию — так работают фотоэлектроколориметры. Пульсоксиметр определяет содержание кислорода в крови по отношению поглощения на двух длинах волн."
      }
    },
    {
      title: { uz: "Lazerlar tibbiyotda", en: "Lasers in medicine", ru: "Лазеры в медицине" },
      points: {
        uz: ["Majburiy nurlanish: monoxromatik, kogerent, yo‘naltirilgan, yuqori intensivlik", "Jarrohlik: «lazer skalpeli», qon to‘xtatish (koagulyatsiya)", "Oftalmologiya: to‘r pardani payvandlash, shox parda shaklini o‘zgartirish", "Past intensivli lazer terapiyasi; xavfsizlik: ko‘zni himoya qilish"],
        en: ["Stimulated emission: monochromatic, coherent, directional, high intensity", "Surgery: the 'laser scalpel', stopping bleeding by coagulation", "Ophthalmology: welding the retina, reshaping the cornea", "Low-level laser therapy; safety: eye protection"],
        ru: ["Вынужденное излучение: монохроматичность, когерентность, направленность, высокая интенсивность", "Хирургия: «лазерный скальпель», остановка кровотечения (коагуляция)", "Офтальмология: приваривание сетчатки, изменение формы роговицы", "Низкоинтенсивная лазерная терапия; безопасность: защита глаз"]
      },
      narration: {
        uz: "Lazer majburiy nurlanish asosida ishlaydi va uning nuri monoxromatik, kogerent hamda juda tor yo‘naltirilgan bo‘ladi. Shu tufayli lazer energiyasini juda kichik sohaga to‘plash mumkin: jarrohlikda u to‘qimani kesadi va bir vaqtda tomirlarni koagulyatsiya qiladi. Oftalmologiyada lazer to‘r pardani mustahkamlaydi va shox parda shaklini o‘zgartirib, ko‘rishni tuzatadi.",
        en: "A laser works by stimulated emission, and its beam is monochromatic, coherent and very narrowly directed. Therefore its energy can be focused into a tiny area: in surgery it cuts tissue and coagulates vessels at the same time. In ophthalmology the laser secures the retina and reshapes the cornea to correct vision.",
        ru: "Лазер работает на вынужденном излучении, и его луч монохроматичен, когерентен и очень узко направлен. Поэтому энергию лазера можно сосредоточить на крошечной площади: в хирургии он рассекает ткань и одновременно коагулирует сосуды. В офтальмологии лазер укрепляет сетчатку и изменяет форму роговицы, исправляя зрение."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["n₁ sinα = n₂ sinβ; sin αₖᵣ = n₂/n₁ — endoskopiya", "Ko‘z ≈ 60 dptr; miopiya va gipermetropiya linzalar bilan tuzatiladi", "Mikroskop: Z = 0,61λ/(n sin u); panjara: d sinφ = kλ", "I = I₀cos²φ; D = εcl — polyarimetriya va kolorimetriya"],
        en: ["n₁ sinα = n₂ sinβ; sin α_cr = n₂/n₁ for endoscopy", "Eye ≈ 60 D; myopia and hyperopia are corrected with lenses", "Microscope: Z = 0.61λ/(n sin u); grating: d sinφ = kλ", "I = I₀cos²φ; D = εcl for polarimetry and colorimetry"],
        ru: ["n₁ sinα = n₂ sinβ; sin αпр = n₂/n₁ — эндоскопия", "Глаз ≈ 60 дптр; миопия и гиперметропия исправляются линзами", "Микроскоп: Z = 0,61λ/(n sin u); решётка: d sinφ = kλ", "I = I₀cos²φ; D = εcl — поляриметрия и колориметрия"]
      },
      narration: {
        uz: "Xulosa: sinish va to‘la ichki qaytish ko‘z optikasi va endoskopiyaning asosi; ko‘z nuqsonlari linzalar bilan tuzatiladi. Mikroskopning imkoniyati difraksiya bilan cheklangan, qutblanish va yutilish qonunlari esa laboratoriya tahlillarida moddalar konsentratsiyasini o‘lchashga imkon beradi. Keyingi ma’ruzada radioaktivlik va ionlashtiruvchi nurlanishni o‘rganamiz.",
        en: "In summary: refraction and total internal reflection underlie the optics of the eye and endoscopy, and refractive errors are corrected with lenses. The microscope is limited by diffraction, while the laws of polarisation and absorption let clinical labs measure concentrations of substances. In the next lecture we study radioactivity and ionising radiation.",
        ru: "Итак: преломление и полное внутреннее отражение лежат в основе оптики глаза и эндоскопии, а нарушения рефракции исправляются линзами. Возможности микроскопа ограничены дифракцией, а законы поляризации и поглощения позволяют в лабораторных анализах измерять концентрации веществ. На следующей лекции изучим радиоактивность и ионизирующее излучение."
      }
    },
  ];
  B.LECTURES.L05 = {
    title: { uz: "Optika va yorug‘likning xossalari", en: "Optics and the properties of light", ru: "Оптика и свойства света" },
    slides: sl,
  };
})(window.BIO);

/* ==== L06.js ==== */
/* Biofizika — 6-ma'ruza: Radioaktivlik va ionlashtiruvchi nurlanishning tirik organizmga ta'siri */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* yemirilish qonuni: yadrolar to‘ri va N(t) egri chizig‘i */
  A.bio_decay = (g, t, C) => {
    panel(g, C);
    const T12 = 2.2, tt = (t % (T12 * 4.5)), n = 12;
    let alive = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = i * n + j, life = -T12 / Math.LN2 * Math.log(((k * 0.6180339) % 1) * 0.999 + 0.0005);
      const on = tt < life; if (on) alive++;
      g.fillStyle = on ? C.signal : (C.dark ? "#3a4258" : "#d7dce6"); g.beginPath(); g.arc(50 + j * 17, 70 + i * 17, 6, 0, TAU); g.fill();
    }
    const ox = 290, oy = 300, gw = 240, gh = 220;
    arr(g, ox, oy, ox + gw + 8, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 8, C.ink, 1.4);
    const pts = []; for (let k = 0; k <= 100; k++) { const x = k / 100 * 4.5 * T12; pts.push([ox + k / 100 * gw, oy - Math.exp(-Math.LN2 * x / T12) * gh]); } line(g, pts, C.accent, 2.4);
    for (let m = 1; m <= 3; m++) { const X = ox + m / 4.5 * gw, Y = oy - gh / Math.pow(2, m); line(g, [[X, oy], [X, Y], [ox, Y]], C.muted, 1, [3, 3]); tx(g, m + "T½", X, oy + 16, { size: 12, align: "center", fam: "mono" }); }
    tx(g, "N₀", ox - 26, oy - gh + 4, { size: 13, weight: 700 }); tx(g, "N₀/2", ox - 40, oy - gh / 2 + 4, { size: 12 });
    APP.draw.ball(g, ox + tt / (4.5 * T12) * gw, oy - alive / (n * n) * gh, 6, C.signal);
    tx(g, "N = N₀ e^(−λt),  T½ = ln2/λ", 40, 380, { size: 16, weight: 700, fam: "mono" });
  };

  /* α, β, γ nurlarining o‘tuvchanligi */
  A.bio_ranges = (g, t, C) => {
    panel(g, C);
    const L = (o) => APP.T(o);
    const bars = [[150, "#f5f0e1", L({ uz: "qog‘oz", en: "paper", ru: "бумага" })], [270, "#b7c0cc", "Al, 5 mm"], [400, "#6b7280", "Pb, 5 cm"]];
    bars.forEach(([x, col, lab]) => { g.fillStyle = col; g.fillRect(x, 60, x === 400 ? 34 : 12, 280); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(x, 60, x === 400 ? 34 : 12, 280); tx(g, lab, x + 6, 360, { size: 13, weight: 700, align: "center" }); });
    const f = cyc(t, 2.2);
    const ray = (y, stop, col, lab, wavy) => {
      const xe = 40 + f * 520, xm = Math.min(xe, stop);
      if (wavy) { const pts = []; for (let x = 40; x <= xm; x += 3) pts.push([x, y + 7 * Math.sin(x * 0.25)]); line(g, pts, col, 2.4); }
      else { line(g, [[40, y], [xm, y]], col, 3); APP.draw.ball(g, xm, y, 6, col); }
      tx(g, lab, 44, y - 12, { size: 16, weight: 700, color: col });
    };
    ray(110, 150, "#d84315", "α", false);
    ray(200, 270, "#1565c0", "β", false);
    ray(290, 470, "#6a1b9a", "γ", true);
    tx(g, L({ uz: "to‘qimada: α ≈ 40 µm, β ≈ mm–cm, γ — eksponensial susayish", en: "in tissue: α ≈ 40 µm, β ≈ mm–cm, γ decays exponentially", ru: "в ткани: α ≈ 40 мкм, β ≈ мм–см, γ ослабляется экспоненциально" }), 40, 396, { size: 13, weight: 700, color: C.muted });
  };

  /* gamma-nurlanishning qatlamda susayishi, yarim susaytiruvchi qatlam */
  A.bio_atten = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 340, gw = 440, gh = 240, mu = 1.0;
    arr(g, ox, oy, ox + gw + 8, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 8, C.ink, 1.4);
    tx(g, "x", ox + gw + 4, oy + 18, { weight: 700 }); tx(g, "I", ox - 16, oy - gh, { weight: 700 });
    const xh = Math.LN2 / mu, sx = gw / 5;
    for (let m = 1; m <= 4; m++) { g.fillStyle = m % 2 ? "rgba(107,114,128,.12)" : "rgba(107,114,128,.22)"; g.fillRect(ox + (m - 1) * xh * sx, oy - gh, xh * sx, gh); tx(g, m + "·x½", ox + (m - 0.5) * xh * sx, oy + 18, { size: 11.5, align: "center", fam: "mono" }); }
    const pts = []; for (let k = 0; k <= 100; k++) { const x = k / 100 * 5; pts.push([ox + x * sx, oy - Math.exp(-mu * x) * gh]); } line(g, pts, C.accent, 2.6);
    const x = (t * 0.8) % 5; APP.draw.ball(g, ox + x * sx, oy - Math.exp(-mu * x) * gh, 6, C.signal);
    tx(g, "I = I₀ e^(−μx),  x½ = ln2/μ", 200, 70, { size: 16, weight: 700, fam: "mono" });
    tx(g, "I/I₀ = " + APP.fmt(Math.exp(-mu * x), 3), 200, 98, { size: 15, fam: "mono", color: C.signal, weight: 700 });
  };

  const sl = [
    {
      title: { uz: "Atom yadrosi", en: "The atomic nucleus", ru: "Атомное ядро" },
      points: {
        uz: ["Yadro proton va neytronlardan iborat: A = Z + N", "Izotoplar — Z bir xil, N har xil: ¹²C, ¹⁴C", "Yadro kuchlari: qisqa masofali (~10⁻¹⁵ m), kuchli", "Massa defekti: E_bog‘ = Δm·c²"],
        en: ["The nucleus consists of protons and neutrons: A = Z + N", "Isotopes have the same Z and different N: ¹²C, ¹⁴C", "Nuclear forces are short-range (~10⁻¹⁵ m) and strong", "Mass defect: binding energy E = Δm·c²"],
        ru: ["Ядро состоит из протонов и нейтронов: A = Z + N", "Изотопы — одинаковый Z, разный N: ¹²C, ¹⁴C", "Ядерные силы короткодействующие (~10⁻¹⁵ м) и сильные", "Дефект массы: энергия связи E = Δm·c²"]
      },
      formula: "{}^{A}_{Z}X,\\qquad A=Z+N,\\qquad E_{b}=\\Delta m\\,c^{2}",
      narration: {
        uz: "Atom yadrosi musbat zaryadli protonlar va neytral neytronlardan tashkil topgan; ularning umumiy soni massa soni deyiladi. Zaryad soni bir xil, ammo neytronlar soni turlicha bo‘lgan yadrolar izotoplar deb ataladi. Nuklonlarni kuchli, lekin juda qisqa masofada ta’sir qiluvchi yadro kuchlari ushlab turadi, bog‘lanish energiyasi esa massa defekti orqali hisoblanadi.",
        en: "The atomic nucleus is made of positively charged protons and neutral neutrons; their total number is the mass number. Nuclei with the same charge number but different numbers of neutrons are called isotopes. The nucleons are held together by strong but very short-range nuclear forces, and the binding energy is found from the mass defect.",
        ru: "Атомное ядро состоит из положительно заряженных протонов и нейтральных нейтронов; их общее число называется массовым числом. Ядра с одинаковым зарядовым числом, но разным числом нейтронов называются изотопами. Нуклоны удерживаются сильными, но очень короткодействующими ядерными силами, а энергия связи находится через дефект массы."
      }
    },
    {
      title: { uz: "Radioaktiv yemirilish turlari", en: "Types of radioactive decay", ru: "Виды радиоактивного распада" },
      points: {
        uz: ["α-yemirilish: ⁴He yadrosi chiqadi, Z → Z − 2, A → A − 4", "β⁻: n → p + e⁻ + ν̃, Z → Z + 1", "β⁺: p → n + e⁺ + ν, Z → Z − 1 (PET asosi)", "γ-nurlanish: uyg‘ongan yadroning energiya chiqarishi, Z va A o‘zgarmaydi"],
        en: ["Alpha decay emits a ⁴He nucleus: Z → Z − 2, A → A − 4", "β⁻: n → p + e⁻ + ν̃, Z → Z + 1", "β⁺: p → n + e⁺ + ν, Z → Z − 1 (the basis of PET)", "Gamma emission: an excited nucleus releases energy; Z and A are unchanged"],
        ru: ["α-распад: вылетает ядро ⁴He, Z → Z − 2, A → A − 4", "β⁻: n → p + e⁻ + ν̃, Z → Z + 1", "β⁺: p → n + e⁺ + ν, Z → Z − 1 (основа ПЭТ)", "γ-излучение: возбуждённое ядро отдаёт энергию, Z и A не меняются"]
      },
      formula: "{}^{A}_{Z}X\\to{}^{A-4}_{Z-2}Y+{}^{4}_{2}\\text{He},\\qquad {}^{A}_{Z}X\\to{}^{A}_{Z+1}Y+e^{-}+\\tilde\\nu",
      narration: {
        uz: "Beqaror yadrolar o‘z-o‘zidan boshqa yadrolarga aylanadi va zarralar yoki kvantlar chiqaradi; bu radioaktivlik. Alfa-yemirilishda geliy yadrosi uchib chiqadi, beta-minus yemirilishda neytron protonga aylanib elektron chiqaradi, beta-plyus yemirilishda esa pozitron chiqadi. Gamma-nurlanish yadro uyg‘ongan holatdan asosiy holatga o‘tganda chiqadigan yuqori energiyali foton oqimidir.",
        en: "Unstable nuclei spontaneously turn into other nuclei, emitting particles or quanta: this is radioactivity. In alpha decay a helium nucleus flies out; in beta-minus decay a neutron becomes a proton and emits an electron; in beta-plus decay a positron is emitted. Gamma radiation is a stream of high-energy photons emitted when a nucleus drops from an excited state to its ground state.",
        ru: "Нестабильные ядра самопроизвольно превращаются в другие ядра, испуская частицы или кванты; это радиоактивность. При альфа-распаде вылетает ядро гелия, при бета-минус-распаде нейтрон превращается в протон с испусканием электрона, при бета-плюс-распаде испускается позитрон. Гамма-излучение — поток фотонов высокой энергии, испускаемых при переходе ядра из возбуждённого состояния в основное."
      }
    },
    {
      title: { uz: "Radioaktiv yemirilish qonuni", en: "The law of radioactive decay", ru: "Закон радиоактивного распада" },
      points: {
        uz: ["dN = −λN dt ⇒ N = N₀e^(−λt)", "λ — yemirilish doimiysi; T½ = ln2/λ ≈ 0,693/λ", "Har T½ da qolgan yadrolar soni ikki marta kamayadi", "Misollar: ⁹⁹ᵐTc — 6 soat, ¹³¹I — 8 kun, ⁶⁰Co — 5,3 yil"],
        en: ["dN = −λN dt ⇒ N = N₀e^(−λt)", "λ is the decay constant; T½ = ln2/λ ≈ 0.693/λ", "Every T½ the number of remaining nuclei halves", "Examples: ⁹⁹ᵐTc 6 hours, ¹³¹I 8 days, ⁶⁰Co 5.3 years"],
        ru: ["dN = −λN dt ⇒ N = N₀e^(−λt)", "λ — постоянная распада; T½ = ln2/λ ≈ 0,693/λ", "За каждый T½ число оставшихся ядер уменьшается вдвое", "Примеры: ⁹⁹ᵐTc — 6 часов, ¹³¹I — 8 суток, ⁶⁰Co — 5,3 года"]
      },
      formula: "N=N_0\\,e^{-\\lambda t}=N_0\\,2^{-t/T_{1/2}},\\qquad T_{1/2}=\\dfrac{\\ln 2}{\\lambda}",
      anim: "bio_decay",
      narration: {
        uz: "Har bir yadroning yemirilish lahzasi tasodifiy, ammo ko‘p yadrolar uchun qat’iy qonuniyat bor: vaqt birligida yemirilgan yadrolar soni mavjud yadrolar soniga proporsional. Natijada yadrolar soni eksponensial kamayadi. Yarim yemirilish davri — yadrolarning yarmi yemirilishi uchun ketgan vaqt; tibbiyotda qisqa davrli izotoplar afzal, chunki ular organizmda uzoq qolmaydi.",
        en: "The moment any single nucleus decays is random, but for many nuclei there is a strict law: the number decaying per unit time is proportional to the number present. As a result the number of nuclei falls exponentially. The half-life is the time for half the nuclei to decay; in medicine short-lived isotopes are preferred because they do not stay long in the body.",
        ru: "Момент распада отдельного ядра случаен, но для большого числа ядер есть строгая закономерность: число распадов в единицу времени пропорционально числу имеющихся ядер. В результате число ядер убывает экспоненциально. Период полураспада — время, за которое распадается половина ядер; в медицине предпочитают короткоживущие изотопы, так как они недолго остаются в организме."
      }
    },
    {
      title: { uz: "Aktivlik", en: "Activity", ru: "Активность" },
      points: {
        uz: ["A = |dN/dt| = λN, birligi bekkerel: 1 Bq = 1 yemirilish/s", "Kyuri: 1 Ci = 3,7·10¹⁰ Bq", "A = A₀e^(−λt) — aktivlik ham eksponensial kamayadi", "Solishtirma aktivlik: A/m, Bq/kg"],
        en: ["A = |dN/dt| = λN, unit becquerel: 1 Bq = 1 decay/s", "Curie: 1 Ci = 3.7·10¹⁰ Bq", "A = A₀e^(−λt): activity also falls exponentially", "Specific activity: A/m in Bq/kg"],
        ru: ["A = |dN/dt| = λN, единица беккерель: 1 Бк = 1 распад/с", "Кюри: 1 Ки = 3,7·10¹⁰ Бк", "A = A₀e^(−λt) — активность тоже убывает экспоненциально", "Удельная активность: A/m, Бк/кг"]
      },
      formula: "A=\\lambda N=\\dfrac{\\ln 2}{T_{1/2}}\\,N,\\qquad A=A_0\\,e^{-\\lambda t}",
      narration: {
        uz: "Radioaktiv manbaning kuchini aktivlik tavsiflaydi: u bir sekundda sodir bo‘ladigan yemirilishlar soniga teng va bekkerellarda o‘lchanadi. Aktivlik yemirilish doimiysi bilan yadrolar soni ko‘paytmasiga teng, shuning uchun u ham vaqt bo‘yicha eksponensial kamayadi. Radiofarmpreparatlar dozasi bemorga yuborishdan oldin aktivlik bo‘yicha hisoblanadi.",
        en: "The strength of a radioactive source is described by its activity: the number of decays per second, measured in becquerels. Activity equals the decay constant times the number of nuclei, so it too falls exponentially with time. The dose of a radiopharmaceutical is calculated from its activity before it is given to a patient.",
        ru: "Силу радиоактивного источника характеризует активность — число распадов в секунду, измеряемое в беккерелях. Активность равна произведению постоянной распада на число ядер, поэтому она тоже убывает экспоненциально. Дозу радиофармпрепарата рассчитывают по активности перед введением пациенту."
      }
    },
    {
      title: { uz: "Nurlanishning modda bilan o‘zaro ta’siri", en: "Interaction of radiation with matter", ru: "Взаимодействие излучения с веществом" },
      points: {
        uz: ["α-zarralar: kuchli ionlashtiradi, to‘qimada ≈ 40 µm, qog‘oz to‘xtatadi", "β-zarralar: to‘qimada mm–cm, yupqa metall to‘xtatadi", "γ va rentgen: fotoeffekt, Kompton sochilishi, juft hosil bo‘lishi (> 1,02 MeV)", "Ichki nurlanishda α eng xavfli — energiya kichik hajmda yutiladi"],
        en: ["Alpha particles ionise strongly, range in tissue ≈ 40 µm, stopped by paper", "Beta particles travel mm–cm in tissue and are stopped by thin metal", "Gamma and X-rays: photoelectric effect, Compton scattering, pair production (> 1.02 MeV)", "Inside the body alpha emitters are the most dangerous: energy is deposited in a small volume"],
        ru: ["α-частицы сильно ионизируют, пробег в ткани ≈ 40 мкм, задерживаются бумагой", "β-частицы — мм–см в ткани, задерживаются тонким металлом", "γ и рентген: фотоэффект, комптоновское рассеяние, образование пар (> 1,02 МэВ)", "При внутреннем облучении α наиболее опасны — энергия поглощается в малом объёме"]
      },
      anim: "bio_ranges",
      narration: {
        uz: "Ionlashtiruvchi nurlanish moddadan o‘tganda atomlarni ionlashtiradi va energiyasini yo‘qotadi. Og‘ir alfa-zarralar juda zich ionlashtiradi va to‘qimada bir necha o‘n mikrometrda to‘xtaydi; beta-zarralar millimetrlardan santimetrlargacha boradi. Gamma-kvantlar esa aniq to‘xtash masofasiga ega emas: ular fotoeffekt, Kompton sochilishi va juft hosil bo‘lishi orqali eksponensial susayadi.",
        en: "Ionising radiation passing through matter ionises atoms and loses energy. Heavy alpha particles ionise very densely and stop within a few tens of micrometres of tissue; beta particles travel from millimetres to centimetres. Gamma photons have no definite range: they are attenuated exponentially through the photoelectric effect, Compton scattering and pair production.",
        ru: "Ионизирующее излучение, проходя через вещество, ионизирует атомы и теряет энергию. Тяжёлые альфа-частицы ионизируют очень плотно и останавливаются в ткани на нескольких десятках микрометров; бета-частицы проходят от миллиметров до сантиметров. У гамма-квантов нет определённого пробега: они ослабляются экспоненциально за счёт фотоэффекта, комптоновского рассеяния и образования пар."
      }
    },
    {
      title: { uz: "Gamma-nurlanishning susayishi", en: "Attenuation of gamma radiation", ru: "Ослабление гамма-излучения" },
      points: {
        uz: ["I = I₀e^(−μx), μ — chiziqli susayish koeffitsiyenti", "Yarim susaytiruvchi qatlam x½ = ln2/μ", "Qo‘rg‘oshin uchun (1 MeV) x½ ≈ 0,9 cm, suv uchun ≈ 10 cm", "n ta yarim qatlam intensivlikni 2ⁿ marta kamaytiradi"],
        en: ["I = I₀e^(−μx), μ is the linear attenuation coefficient", "Half-value layer x½ = ln2/μ", "For lead (1 MeV) x½ ≈ 0.9 cm, for water ≈ 10 cm", "n half-value layers cut the intensity by 2ⁿ"],
        ru: ["I = I₀e^(−μx), μ — линейный коэффициент ослабления", "Слой половинного ослабления x½ = ln2/μ", "Для свинца (1 МэВ) x½ ≈ 0,9 см, для воды ≈ 10 см", "n слоёв половинного ослабления уменьшают интенсивность в 2ⁿ раз"]
      },
      formula: "I=I_0\\,e^{-\\mu x},\\qquad x_{1/2}=\\dfrac{\\ln 2}{\\mu}",
      anim: "bio_atten",
      narration: {
        uz: "Gamma-nurlanish qatlamdan o‘tganda uning intensivligi qatlam qalinligi bo‘yicha eksponensial kamayadi. Amalda yarim susaytiruvchi qatlam tushunchasi qulay: bu nurlanishni ikki marta kamaytiradigan qalinlik. Qo‘rg‘oshin kabi og‘ir elementlar gamma-nurlarni yaxshi yutadi, shuning uchun himoya ekranlari va fartuklari qo‘rg‘oshindan tayyorlanadi.",
        en: "As gamma radiation passes through a layer, its intensity falls exponentially with thickness. In practice the half-value layer is convenient: the thickness that halves the radiation. Heavy elements such as lead absorb gamma rays well, so protective screens and aprons are made of lead.",
        ru: "При прохождении гамма-излучения через слой вещества его интенсивность убывает экспоненциально с толщиной. На практике удобен слой половинного ослабления — толщина, уменьшающая излучение вдвое. Тяжёлые элементы, например свинец, хорошо поглощают гамма-лучи, поэтому защитные экраны и фартуки делают из свинца."
      }
    },
    {
      title: { uz: "Dozimetriya: doza turlari", en: "Dosimetry: kinds of dose", ru: "Дозиметрия: виды доз" },
      points: {
        uz: ["Yutilgan doza D = E/m, grey: 1 Gy = 1 J/kg", "Ekvivalent doza H = w_R·D, zivert (Sv): foton va elektron w_R = 1, proton 2, α 20, neytron 2,5–20", "Effektiv doza E = Σ w_T·H_T: organlar sezgirligi hisobga olinadi", "Ekspozitsion doza X = q/m, C/kg (rentgen: 1 R = 2,58·10⁻⁴ C/kg)"],
        en: ["Absorbed dose D = E/m in grays: 1 Gy = 1 J/kg", "Equivalent dose H = w_R·D in sieverts: photons and electrons w_R = 1, protons 2, alpha 20, neutrons 2.5–20", "Effective dose E = Σ w_T·H_T accounts for organ sensitivity", "Exposure X = q/m in C/kg (roentgen: 1 R = 2.58·10⁻⁴ C/kg)"],
        ru: ["Поглощённая доза D = E/m, грей: 1 Гр = 1 Дж/кг", "Эквивалентная доза H = w_R·D, зиверт: фотоны и электроны w_R = 1, протоны 2, α 20, нейтроны 2,5–20", "Эффективная доза E = Σ w_T·H_T учитывает чувствительность органов", "Экспозиционная доза X = q/m, Кл/кг (рентген: 1 Р = 2,58·10⁻⁴ Кл/кг)"]
      },
      formula: "D=\\dfrac{E}{m},\\qquad H=w_R\\,D,\\qquad E=\\sum_T w_T\\,H_T",
      narration: {
        uz: "Nurlanish ta’sirini baholash uchun bir nechta doza ishlatiladi. Yutilgan doza birlik massaga berilgan energiya bo‘lib, greyda o‘lchanadi. Bir xil yutilgan dozada alfa-zarralar fotonlardan taxminan yigirma marta ko‘proq zarar keltiradi, buni ekvivalent doza hisobga oladi; effektiv doza esa organlarning turli sezgirligini inobatga olib, butun organizm uchun xavfni zivertlarda ifodalaydi.",
        en: "Several kinds of dose are used to assess radiation effects. Absorbed dose is the energy delivered per unit mass, measured in grays. At the same absorbed dose alpha particles do about twenty times more harm than photons, and the equivalent dose accounts for this; the effective dose also allows for the different sensitivities of organs and expresses whole-body risk in sieverts.",
        ru: "Для оценки действия излучения используют несколько видов доз. Поглощённая доза — энергия, переданная единице массы, измеряется в греях. При той же поглощённой дозе альфа-частицы наносят примерно в двадцать раз больший вред, чем фотоны, что учитывает эквивалентная доза; эффективная доза учитывает ещё и разную чувствительность органов и выражает риск для всего организма в зивертах."
      }
    },
    {
      title: { uz: "Doza quvvati va tabiiy fon", en: "Dose rate and natural background", ru: "Мощность дозы и естественный фон" },
      points: {
        uz: ["Doza quvvati P = D/t; nuqtaviy manba: P ∝ A/r²", "Tabiiy fon ≈ 2,4 mSv/yil (radon, kosmik, yer nurlanishi)", "Ko‘krak rentgenografiyasi ≈ 0,02–0,1 mSv; KT ≈ 2–10 mSv", "Chegaralar: aholi 1 mSv/yil, xodimlar 20 mSv/yil (5 yil o‘rtachasi)"],
        en: ["Dose rate P = D/t; point source: P ∝ A/r²", "Natural background ≈ 2.4 mSv/year (radon, cosmic, terrestrial)", "Chest radiograph ≈ 0.02–0.1 mSv; CT ≈ 2–10 mSv", "Limits: public 1 mSv/year, workers 20 mSv/year (5-year average)"],
        ru: ["Мощность дозы P = D/t; точечный источник: P ∝ A/r²", "Естественный фон ≈ 2,4 мЗв/год (радон, космическое, земное излучение)", "Рентгенография грудной клетки ≈ 0,02–0,1 мЗв; КТ ≈ 2–10 мЗв", "Пределы: население 1 мЗв/год, персонал 20 мЗв/год (в среднем за 5 лет)"]
      },
      formula: "P=\\dfrac{D}{t},\\qquad P=K_{\\gamma}\\dfrac{A}{r^{2}}",
      narration: {
        uz: "Inson doimo tabiiy radiatsiya foni ta’sirida yashaydi: radon gazi, kosmik nurlar va tuproqdagi radionuklidlar yiliga o‘rtacha ikki yarim millizivertga yaqin doza beradi. Tibbiy tekshiruvlar ham doza qo‘shadi: oddiy rentgenogramma juda kichik, kompyuter tomografiya esa bir necha millizivert beradi. Shuning uchun tekshiruv faqat zarur bo‘lganda buyuriladi.",
        en: "People always live in a natural radiation background: radon gas, cosmic rays and radionuclides in soil give an average of about two and a half millisieverts a year. Medical examinations add dose too: a plain radiograph gives very little, while a CT scan gives several millisieverts. That is why examinations are ordered only when they are needed.",
        ru: "Человек постоянно находится под действием естественного радиационного фона: газ радон, космические лучи и радионуклиды почвы дают в среднем около двух с половиной миллизивертов в год. Медицинские обследования добавляют дозу: обычная рентгенограмма — очень малую, а компьютерная томография — несколько миллизивертов. Поэтому обследование назначают только по необходимости."
      }
    },
    {
      title: { uz: "Nurlanishning biologik ta’siri", en: "Biological effects of radiation", ru: "Биологическое действие излучения" },
      points: {
        uz: ["To‘g‘ridan-to‘g‘ri ta’sir: DNK zanjirining uzilishi", "Bilvosita ta’sir: suv radiolizi → erkin radikallar (OH·, H·)", "Deterministik effektlar: chegara dozasidan keyin (masalan, o‘tkir nur kasalligi > 1 Gy)", "Stoxastik effektlar: saraton, genetik o‘zgarishlar — chegarasiz, ehtimollik dozaga proporsional"],
        en: ["Direct action: breaks in the DNA strands", "Indirect action: radiolysis of water → free radicals (OH·, H·)", "Deterministic effects occur above a threshold dose (e.g. acute radiation syndrome > 1 Gy)", "Stochastic effects, cancer and genetic changes, have no threshold; their probability grows with dose"],
        ru: ["Прямое действие: разрывы цепей ДНК", "Косвенное действие: радиолиз воды → свободные радикалы (OH·, H·)", "Детерминированные эффекты — выше пороговой дозы (например, острая лучевая болезнь > 1 Гр)", "Стохастические эффекты (рак, генетические изменения) беспороговые; вероятность растёт с дозой"]
      },
      narration: {
        uz: "Nurlanish hujayraga ikki yo‘l bilan ta’sir qiladi: DNK molekulasini bevosita shikastlaydi yoki suvni parchalab, juda faol erkin radikallar hosil qiladi. Katta dozalarda chegaraviy, ya’ni deterministik effektlar — teri kuyishi, nur kasalligi kuzatiladi. Kichik dozalarda esa stoxastik effektlar ehtimoli, masalan saraton xavfi, dozaga proporsional ortadi deb hisoblanadi. Tez bo‘linadigan hujayralar — ilik, ichak epiteliysi eng sezgir.",
        en: "Radiation acts on a cell in two ways: it damages the DNA molecule directly, or it splits water and forms highly reactive free radicals. At high doses threshold, or deterministic, effects such as skin burns and radiation sickness appear. At low doses the probability of stochastic effects, such as cancer risk, is assumed to grow in proportion to dose. Rapidly dividing cells, in bone marrow and intestinal lining, are the most sensitive.",
        ru: "Излучение действует на клетку двумя путями: непосредственно повреждает молекулу ДНК или расщепляет воду с образованием очень активных свободных радикалов. При больших дозах возникают пороговые, детерминированные эффекты — лучевые ожоги, лучевая болезнь. При малых дозах вероятность стохастических эффектов, например риска рака, считается пропорциональной дозе. Наиболее чувствительны быстро делящиеся клетки — костного мозга и эпителия кишечника."
      }
    },
    {
      title: { uz: "Radiatsion himoya", en: "Radiation protection", ru: "Радиационная защита" },
      points: {
        uz: ["Vaqt bilan himoya: D = P·t — ish vaqtini qisqartirish", "Masofa bilan himoya: P ∝ 1/r² — masofani 2 marta oshirish dozani 4 marta kamaytiradi", "Ekran: qo‘rg‘oshin, beton; β uchun — plastmassa, alyuminiy", "ALARA: doza «oqilona erishish mumkin bo‘lgan darajada past» bo‘lsin"],
        en: ["Time: D = P·t, so shorten the exposure", "Distance: P ∝ 1/r²; doubling the distance cuts the dose by four", "Shielding: lead and concrete; for beta, plastic or aluminium", "ALARA: keep doses As Low As Reasonably Achievable"],
        ru: ["Защита временем: D = P·t — сокращение времени работы", "Защита расстоянием: P ∝ 1/r² — удвоение расстояния снижает дозу в 4 раза", "Экран: свинец, бетон; для β — пластмасса, алюминий", "ALARA: доза должна быть настолько низкой, насколько разумно достижимо"]
      },
      formula: "D=P\\,t,\\qquad \\dfrac{P_2}{P_1}=\\dfrac{r_1^{2}}{r_2^{2}}",
      narration: {
        uz: "Radiatsion himoyaning uchta asosiy usuli bor: vaqt, masofa va ekran. Doza nurlanish vaqtiga proporsional, nuqtaviy manbadan masofa kvadratiga teskari proporsional, ekran esa nurlanishni eksponensial susaytiradi. Tibbiyotda ALARA tamoyili qo‘llaniladi: tashxis sifatini saqlagan holda bemor va xodim dozasi imkon qadar kichik bo‘lishi kerak.",
        en: "There are three basic means of radiation protection: time, distance and shielding. Dose is proportional to exposure time, inversely proportional to the square of the distance from a point source, and a shield attenuates radiation exponentially. Medicine follows the ALARA principle: patient and staff doses should be as low as possible while keeping diagnostic quality.",
        ru: "Есть три основных способа радиационной защиты: временем, расстоянием и экраном. Доза пропорциональна времени облучения, обратно пропорциональна квадрату расстояния от точечного источника, а экран ослабляет излучение экспоненциально. В медицине действует принцип ALARA: дозы пациента и персонала должны быть как можно ниже при сохранении качества диагностики."
      }
    },
    {
      title: { uz: "Radionuklid tashxis va nur terapiyasi", en: "Radionuclide diagnostics and radiotherapy", ru: "Радионуклидная диагностика и лучевая терапия" },
      points: {
        uz: ["⁹⁹ᵐTc: T½ = 6 soat, 140 keV γ — gamma-kamera, SPEKT", "¹³¹I (8 kun) — qalqonsimon bez tashxisi va davosi", "¹⁸F-FDG (110 daqiqa) — PET, o‘smalarning metabolizmini ko‘rsatadi", "Nur terapiyasi: ⁶⁰Co, chiziqli tezlatgichlar, braxiterapiya"],
        en: ["⁹⁹ᵐTc: T½ = 6 h, 140 keV gamma, for the gamma camera and SPECT", "¹³¹I (8 days) for diagnosing and treating the thyroid", "¹⁸F-FDG (110 min) for PET, showing tumour metabolism", "Radiotherapy: ⁶⁰Co, linear accelerators, brachytherapy"],
        ru: ["⁹⁹ᵐTc: T½ = 6 ч, γ 140 кэВ — гамма-камера, ОФЭКТ", "¹³¹I (8 суток) — диагностика и лечение щитовидной железы", "¹⁸F-ФДГ (110 мин) — ПЭТ, показывает метаболизм опухолей", "Лучевая терапия: ⁶⁰Co, линейные ускорители, брахитерапия"]
      },
      narration: {
        uz: "Radionuklid tashxisda bemorga ma’lum organda to‘planadigan radiofarmpreparat yuboriladi va uning nurlanishi gamma-kamera bilan qayd qilinadi. Eng ko‘p ishlatiladigan izotop texnetsiy-to‘qson to‘qqiz-m: uning olti soatlik yarim yemirilish davri va o‘rtacha energiyali gamma-nurlanishi tasvir olishga juda qulay. Nur terapiyasida esa yuqori doza aynan o‘smaga yo‘naltiriladi va sog‘lom to‘qima imkon qadar ayaladi.",
        en: "In radionuclide diagnostics the patient receives a radiopharmaceutical that collects in a particular organ, and its radiation is recorded with a gamma camera. The most widely used isotope is technetium-99m: its six-hour half-life and medium-energy gamma rays are ideal for imaging. In radiotherapy a high dose is aimed precisely at the tumour while sparing healthy tissue as much as possible.",
        ru: "При радионуклидной диагностике пациенту вводят радиофармпрепарат, накапливающийся в определённом органе, и регистрируют его излучение гамма-камерой. Чаще всего используют технеций-99m: его шестичасовой период полураспада и гамма-излучение средней энергии идеальны для визуализации. В лучевой терапии высокую дозу направляют точно на опухоль, по возможности щадя здоровые ткани."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["N = N₀e^(−λt), T½ = ln2/λ, A = λN", "α, β, γ turli o‘tuvchanlikka ega; I = I₀e^(−μx)", "D (Gy), H = w_R·D (Sv), E = Σw_T·H_T", "Himoya: vaqt, masofa, ekran — ALARA"],
        en: ["N = N₀e^(−λt), T½ = ln2/λ, A = λN", "α, β and γ penetrate differently; I = I₀e^(−μx)", "D (Gy), H = w_R·D (Sv), E = Σw_T·H_T", "Protection: time, distance, shielding — ALARA"],
        ru: ["N = N₀e^(−λt), T½ = ln2/λ, A = λN", "α, β, γ имеют разную проникающую способность; I = I₀e^(−μx)", "D (Гр), H = w_R·D (Зв), E = Σw_T·H_T", "Защита: время, расстояние, экран — ALARA"]
      },
      narration: {
        uz: "Xulosa: radioaktiv yemirilish eksponensial qonunga bo‘ysunadi, aktivlik bekkerellarda o‘lchanadi. Nurlanish turlari o‘tuvchanligi va biologik samaradorligi bilan farqlanadi, shuning uchun doza turlari kiritilgan. Himoya vaqt, masofa va ekran orqali amalga oshiriladi. Keyingi ma’ruzada zamonaviy tibbiy vizualizatsiya usullari bilan tanishamiz.",
        en: "In summary: radioactive decay follows an exponential law, and activity is measured in becquerels. Types of radiation differ in penetration and biological effectiveness, which is why different doses are defined. Protection relies on time, distance and shielding. In the next lecture we look at modern medical imaging methods.",
        ru: "Итак: радиоактивный распад подчиняется экспоненциальному закону, активность измеряется в беккерелях. Виды излучения различаются проникающей способностью и биологической эффективностью, поэтому введены разные дозы. Защита обеспечивается временем, расстоянием и экраном. На следующей лекции познакомимся с современными методами медицинской визуализации."
      }
    },
  ];
  B.LECTURES.L06 = {
    title: { uz: "Radioaktivlik va ionlashtiruvchi nurlanishning tirik organizmga ta’siri", en: "Radioactivity and the effects of ionising radiation on living organisms", ru: "Радиоактивность и действие ионизирующего излучения на живой организм" },
    slides: sl,
  };
})(window.BIO);

/* ==== L07.js ==== */
/* Biofizika — 7-ma'ruza: Zamonaviy vizualizatsiya usullari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* rentgen nurlanishi spektri: tormozli va xarakteristik */
  A.bio_xspec = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 340, gw = 440, gh = 250;
    arr(g, ox, oy, ox + gw + 8, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 8, C.ink, 1.4);
    tx(g, "λ", ox + gw + 4, oy + 18, { weight: 700 }); tx(g, "I", ox - 16, oy - gh, { weight: 700 });
    const U = 80 + 40 * (0.5 - 0.5 * Math.cos(TAU * cyc(t, 6)));
    const lmin = 1.24 / U, X = (l) => ox + (l - 0.005) / 0.075 * gw;
    const pts = []; let mx = 0;
    const f = (l) => l <= lmin ? 0 : (1 / (l * l)) * (1 / lmin - 1 / l) * Math.exp(-Math.pow(0.012 / l, 3));
    for (let k = 0; k <= 300; k++) mx = Math.max(mx, f(0.005 + 0.075 * k / 300));
    const ref = f(0.022) * 0 + mx;
    for (let k = 0; k <= 300; k++) { const l = 0.005 + 0.075 * k / 300; pts.push([X(l), oy - f(l) / (ref * 1.35) * gh * (U / 120)]); }
    line(g, pts, C.accent, 2.4);
    if (U > 69.5) { const lk = 0.0209, lk2 = 0.0184; [[lk, 0.9], [lk2, 0.55]].forEach(([l, h]) => line(g, [[X(l), oy - f(l) / (ref * 1.35) * gh * (U / 120)], [X(l), oy - (f(l) / (ref * 1.35) * (U / 120) + h * 0.5) * gh]], C.signal, 3)); tx(g, "Kα, Kβ (W)", X(0.0215) + 6, oy - gh * 0.75, { size: 13, weight: 700, color: C.signal }); }
    line(g, [[X(lmin), oy], [X(lmin), oy - 30]], C.bad, 2); tx(g, "λₘᵢₙ", X(lmin) - 10, oy + 18, { size: 13, weight: 700, color: C.bad });
    tx(g, "λₘᵢₙ = hc/(eU) = 1,24/U(kV) nm", 210, 70, { size: 15, weight: 700, fam: "mono" });
    tx(g, "U = " + Math.round(U) + " kV", 210, 96, { size: 15, weight: 700, fam: "mono", color: C.accent });
  };

  /* KT: proyeksiyalar va teskari proyeksiyalash */
  A.bio_ct = (g, t, C) => {
    panel(g, C);
    const cx = 200, cy = 210, R = 120;
    g.strokeStyle = C.muted; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, R + 34, 0, TAU); g.stroke();
    // fantom
    g.fillStyle = C.dark ? "#3a4258" : "#e7ebf2"; g.beginPath(); g.ellipse(cx, cy, 90, 70, 0, 0, TAU); g.fill();
    g.fillStyle = "#f5f0e1"; g.beginPath(); g.arc(cx - 30, cy + 8, 20, 0, TAU); g.fill();
    g.fillStyle = "#c62828"; g.beginPath(); g.arc(cx + 34, cy - 12, 12, 0, TAU); g.fill();
    const a = t * 0.8;
    const sx = cx + (R + 34) * Math.cos(a), sy = cy + (R + 34) * Math.sin(a);
    const dx = cx - (R + 34) * Math.cos(a), dy = cy - (R + 34) * Math.sin(a);
    g.fillStyle = C.ink; g.save(); g.translate(sx, sy); g.rotate(a); g.fillRect(-10, -14, 20, 28); g.restore();
    g.save(); g.translate(dx, dy); g.rotate(a); g.fillStyle = C.accent; g.fillRect(-6, -80, 12, 160); g.restore();
    for (let k = -4; k <= 4; k++) { const px = -Math.sin(a), py = Math.cos(a); line(g, [[sx, sy], [dx + px * k * 18, dy + py * k * 18]], "rgba(120,140,255,.35)", 1); }
    // tiklangan tasvir
    const ix = 450, iy = 210, s = 0.55;
    g.fillStyle = "#111"; g.fillRect(ix - 80, iy - 80, 160, 160);
    const fr = Math.min(1, (t % 12) / 8);
    g.globalAlpha = fr; g.fillStyle = "#777"; g.beginPath(); g.ellipse(ix, iy, 90 * s * 1.4, 70 * s * 1.4, 0, 0, TAU); g.fill();
    g.fillStyle = "#eee"; g.beginPath(); g.arc(ix - 30 * s * 1.4, iy + 8 * s * 1.4, 20 * s * 1.4, 0, TAU); g.fill();
    g.fillStyle = "#999"; g.beginPath(); g.arc(ix + 34 * s * 1.4, iy - 12 * s * 1.4, 12 * s * 1.4, 0, TAU); g.fill(); g.globalAlpha = 1;
    tx(g, "HU = 1000·(μ − μ_w)/μ_w", 230, 386, { size: 15, weight: 700, fam: "mono" });
  };

  /* MRT: proton spinining pretsessiyasi */
  A.bio_larmor = (g, t, C) => {
    panel(g, C);
    const cx = 220, cy = 250;
    arr(g, cx, 380, cx, 70, C.muted, 2); tx(g, "B₀", cx + 8, 80, { size: 17, weight: 700, color: C.muted });
    const th = 0.5, w = 3.0, L = 150;
    g.strokeStyle = C.grid; g.lineWidth = 1.2; g.beginPath(); g.ellipse(cx, cy - L * Math.cos(th), L * Math.sin(th), 18, 0, 0, TAU); g.stroke();
    const x = cx + L * Math.sin(th) * Math.cos(w * t), y = cy - L * Math.cos(th) + 18 * Math.sin(w * t);
    arr(g, cx, cy, x, y, C.signal, 3.4); tx(g, "μ", x + 8, y - 6, { size: 17, weight: 700, color: C.signal });
    g.fillStyle = C.accent; g.beginPath(); g.arc(cx, cy, 14, 0, TAU); g.fill(); tx(g, "¹H", cx - 9, cy + 5, { size: 12, weight: 700, color: "#fff" });
    tx(g, "ω₀ = γB₀", 340, 120, { size: 18, weight: 700, fam: "mono" });
    tx(g, "γ/2π = 42,58 MHz/T", 340, 150, { size: 15, fam: "mono", color: C.muted });
    tx(g, "B₀ = 1,5 T → 63,9 MHz", 340, 180, { size: 15, fam: "mono", color: C.accent, weight: 700 });
    tx(g, "B₀ = 3 T → 127,7 MHz", 340, 206, { size: 15, fam: "mono", color: C.accent, weight: 700 });
    // T1, T2
    const ox = 340, oy = 370, gw = 180, gh = 110;
    line(g, [[ox, oy], [ox + gw, oy]], C.ink, 1.2); line(g, [[ox, oy], [ox, oy - gh]], C.ink, 1.2);
    const p1 = [], p2 = []; for (let k = 0; k <= 60; k++) { const s = k / 60 * 5; p1.push([ox + k / 60 * gw, oy - (1 - Math.exp(-s / 1.2)) * gh]); p2.push([ox + k / 60 * gw, oy - Math.exp(-s / 0.5) * gh]); }
    line(g, p1, C.accent, 2); line(g, p2, C.bad, 2);
    tx(g, "M_z (T1)", ox + gw - 56, oy - gh - 4, { size: 12, weight: 700, color: C.accent }); tx(g, "M_xy (T2)", ox + 30, oy - gh * 0.6, { size: 12, weight: 700, color: C.bad });
  };

  /* PET: annigilyatsiya va mos keluvchi qayd */
  A.bio_pet = (g, t, C) => {
    panel(g, C);
    const cx = 280, cy = 210, R = 150;
    for (let k = 0; k < 36; k++) { const a = k / 36 * TAU; g.save(); g.translate(cx + R * Math.cos(a), cy + R * Math.sin(a)); g.rotate(a); g.fillStyle = C.dark ? "#4a5672" : "#c9d2e3"; g.fillRect(-8, -11, 16, 22); g.restore(); }
    g.fillStyle = C.dark ? "#3a2a2a" : "#f4e6e6"; g.beginPath(); g.ellipse(cx, cy, 80, 64, 0, 0, TAU); g.fill();
    g.fillStyle = "#e57373"; g.beginPath(); g.arc(cx + 20, cy - 10, 16, 0, TAU); g.fill();
    const ph = cyc(t, 1.6), a = Math.floor(t / 1.6) * 2.1;
    const px = cx + 20, py = cy - 10;
    if (ph < 0.25) { APP.draw.ball(g, px + 10 * ph * 4, py, 4, "#1565c0"); tx(g, "e⁺", px + 14, py - 8, { size: 13, weight: 700, color: "#1565c0" }); }
    else {
      const r = (ph - 0.25) / 0.75 * R;
      const x1 = px + r * Math.cos(a), y1 = py + r * Math.sin(a), x2 = px - r * Math.cos(a), y2 = py - r * Math.sin(a);
      line(g, [[x2, y2], [x1, y1]], C.signal, 2.4);
      APP.draw.ball(g, x1, y1, 5, C.signal); APP.draw.ball(g, x2, y2, 5, C.signal);
      if (ph > 0.9) { g.strokeStyle = C.bad; g.lineWidth = 3; [[x1, y1], [x2, y2]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 12, 0, TAU); g.stroke(); }); }
    }
    tx(g, "e⁺ + e⁻ → 2γ (2 × 511 keV, 180°)", 40, 396, { size: 15, weight: 700, fam: "mono" });
  };

  const sl = [
    {
      title: { uz: "Tibbiy vizualizatsiya usullari", en: "Methods of medical imaging", ru: "Методы медицинской визуализации" },
      points: {
        uz: ["Rentgenografiya va kompyuter tomografiya (KT) — rentgen nurlarining susayishi", "Ultratovush tekshiruvi (UTT) — exolokatsiya", "Magnit-rezonans tomografiya (MRT) — yadro magnit rezonansi", "Radionuklid usullar (SPEKT, PET) — radiofarmpreparat nurlanishi"],
        en: ["Radiography and computed tomography (CT) use the attenuation of X-rays", "Ultrasound imaging uses echolocation", "Magnetic resonance imaging (MRI) uses nuclear magnetic resonance", "Radionuclide methods (SPECT, PET) use the radiation of radiopharmaceuticals"],
        ru: ["Рентгенография и компьютерная томография (КТ) — ослабление рентгеновских лучей", "Ультразвуковое исследование (УЗИ) — эхолокация", "Магнитно-резонансная томография (МРТ) — ядерный магнитный резонанс", "Радионуклидные методы (ОФЭКТ, ПЭТ) — излучение радиофармпрепаратов"]
      },
      narration: {
        uz: "Zamonaviy tibbiyot organlarni kesmasdan ko‘rish imkonini beruvchi bir qancha usullarga tayanadi. Ularning har biri boshqa fizik hodisaga asoslangan: rentgen nurlarining yutilishi, ultratovushning qaytishi, yadrolarning magnit rezonansi yoki radioaktiv izotoplar nurlanishi. Shuning uchun har bir usul organizmning turli xossalarini ko‘rsatadi va o‘z afzalligi hamda cheklovlariga ega.",
        en: "Modern medicine relies on several methods that let us see organs without cutting. Each is based on a different physical phenomenon: absorption of X-rays, reflection of ultrasound, magnetic resonance of nuclei or radiation from radioactive isotopes. Therefore each method shows different properties of the body and has its own advantages and limitations.",
        ru: "Современная медицина опирается на ряд методов, позволяющих увидеть органы без разреза. Каждый основан на своём физическом явлении: поглощении рентгеновских лучей, отражении ультразвука, магнитном резонансе ядер или излучении радиоактивных изотопов. Поэтому каждый метод показывает разные свойства организма и имеет свои преимущества и ограничения."
      }
    },
    {
      title: { uz: "Rentgen nurlarini olish", en: "Producing X-rays", ru: "Получение рентгеновского излучения" },
      points: {
        uz: ["Rentgen trubkasi: katoddan uchgan elektronlar anodda keskin tormozlanadi", "Tormozli nurlanish — uzluksiz spektr, λₘᵢₙ = hc/(eU)", "Xarakteristik nurlanish — anod moddasining chiziqli spektri", "FIK ≈ kZU ≈ 1 %: energiyaning qolgani anodni qizdiradi"],
        en: ["X-ray tube: electrons from the cathode are sharply braked at the anode", "Bremsstrahlung gives a continuous spectrum with λₘᵢₙ = hc/(eU)", "Characteristic radiation gives the line spectrum of the anode material", "Efficiency ≈ kZU ≈ 1 %: the rest of the energy heats the anode"],
        ru: ["Рентгеновская трубка: электроны с катода резко тормозятся на аноде", "Тормозное излучение — сплошной спектр, λₘᵢₙ = hc/(eU)", "Характеристическое излучение — линейчатый спектр вещества анода", "КПД ≈ kZU ≈ 1 %: остальная энергия нагревает анод"]
      },
      formula: "\\lambda_{\\min}=\\dfrac{hc}{eU},\\qquad \\Phi=kIU^{2}Z",
      anim: "bio_xspec",
      narration: {
        uz: "Rentgen trubkasida katoddan chiqqan elektronlar yuqori kuchlanish bilan tezlashtiriladi va volfram anodga urilib keskin tormozlanadi. Bunda uzluksiz spektrli tormozli nurlanish hosil bo‘ladi; uning qisqa to‘lqinli chegarasi faqat kuchlanishga bog‘liq. Kuchlanish yetarli bo‘lsa, anod atomlarining ichki qobiqlari uyg‘onib, chiziqli xarakteristik spektr ham paydo bo‘ladi.",
        en: "In an X-ray tube electrons emitted by the cathode are accelerated by a high voltage and sharply braked on striking the tungsten anode. This produces bremsstrahlung with a continuous spectrum whose short-wavelength limit depends only on the voltage. If the voltage is high enough, inner shells of the anode atoms are excited and a characteristic line spectrum appears as well.",
        ru: "В рентгеновской трубке электроны, испущенные катодом, ускоряются высоким напряжением и резко тормозятся при ударе о вольфрамовый анод. Возникает тормозное излучение со сплошным спектром, коротковолновая граница которого зависит только от напряжения. При достаточном напряжении возбуждаются внутренние оболочки атомов анода, и появляется также линейчатый характеристический спектр."
      }
    },
    {
      title: { uz: "Rentgen nurlarining susayishi va kontrast", en: "X-ray attenuation and contrast", ru: "Ослабление рентгеновских лучей и контраст" },
      points: {
        uz: ["I = I₀e^(−μx); fotoeffekt uchun μₘ ∝ λ³Z³", "Suyak (Ca, Z = 20) yumshoq to‘qimadan (Z_ef ≈ 7) ancha kuchli yutadi", "Kontrast moddalar: BaSO₄ (oshqozon-ichak), yod preparatlari (tomirlar)", "Yumshoq nurlar teri dozasini oshiradi — filtr qo‘yiladi"],
        en: ["I = I₀e^(−μx); for the photoelectric effect μₘ ∝ λ³Z³", "Bone (Ca, Z = 20) absorbs far more than soft tissue (Z_eff ≈ 7)", "Contrast agents: BaSO₄ for the gut, iodine compounds for vessels", "Soft rays only raise the skin dose, so a filter is used"],
        ru: ["I = I₀e^(−μx); для фотоэффекта μₘ ∝ λ³Z³", "Кость (Ca, Z = 20) поглощает гораздо сильнее мягкой ткани (Z_эф ≈ 7)", "Контрастные вещества: BaSO₄ (ЖКТ), препараты йода (сосуды)", "Мягкие лучи лишь повышают дозу на кожу — ставят фильтр"]
      },
      formula: "I=I_0\\,e^{-\\mu x},\\qquad \\mu_m=k\\,\\lambda^{3}Z^{3}",
      narration: {
        uz: "Rentgen tasviri turli to‘qimalarning nurni turlicha susaytirishiga asoslangan. Tibbiy diagnostik energiyalarda fotoeffekt muhim bo‘lib, massaviy susayish koeffitsiyenti atom raqamining kubiga proporsional; shu sababli kalsiyga boy suyak yumshoq to‘qimalardan ancha yorqin ko‘rinadi. Bir-biridan kam farq qiladigan yumshoq to‘qimalarni ajratish uchun bariy yoki yod asosidagi kontrast moddalar qo‘llaniladi.",
        en: "An X-ray image is based on different tissues attenuating the beam differently. At diagnostic energies the photoelectric effect is important, and the mass attenuation coefficient is proportional to the cube of the atomic number; so calcium-rich bone stands out clearly from soft tissue. To distinguish soft tissues that differ little, contrast agents based on barium or iodine are used.",
        ru: "Рентгеновское изображение основано на том, что разные ткани по-разному ослабляют пучок. При диагностических энергиях важен фотоэффект, и массовый коэффициент ослабления пропорционален кубу атомного номера; поэтому богатая кальцием кость хорошо видна на фоне мягких тканей. Для различения мало отличающихся мягких тканей применяют контрастные вещества на основе бария или йода."
      }
    },
    {
      title: { uz: "Kompyuter tomografiya", en: "Computed tomography", ru: "Компьютерная томография" },
      points: {
        uz: ["Trubka va detektorlar bemor atrofida aylanadi — yuzlab proyeksiyalar", "Kompyuter teskari proyeksiyalash orqali kesim tasvirini tiklaydi", "Xaunsfild shkalasi: havo −1000, yog‘ ≈ −100, suv 0, yumshoq to‘qima +20…+60, suyak +400…+1000 va undan ko‘p", "Afzallik: qatlamlar ustma-ust tushmaydi; kamchilik: doza nisbatan katta"],
        en: ["The tube and detectors rotate around the patient, taking hundreds of projections", "A computer reconstructs the slice by back projection", "Hounsfield scale: air −1000, fat ≈ −100, water 0, soft tissue +20…+60, bone +400…+1000 and above", "Advantage: no overlapping structures; drawback: relatively high dose"],
        ru: ["Трубка и детекторы вращаются вокруг пациента — сотни проекций", "Компьютер восстанавливает изображение среза обратным проецированием", "Шкала Хаунсфилда: воздух −1000, жир ≈ −100, вода 0, мягкие ткани +20…+60, кость +400…+1000 и выше", "Достоинство: структуры не накладываются; недостаток: сравнительно большая доза"]
      },
      formula: "HU=1000\\cdot\\dfrac{\\mu-\\mu_{w}}{\\mu_{w}}",
      anim: "bio_ct",
      narration: {
        uz: "Oddiy rentgenogrammada barcha to‘qimalarning soyasi bir tekislikka ustma-ust tushadi. Kompyuter tomografiyada esa nur manbai va detektorlar bemor atrofida aylanib, turli burchaklardan yuzlab proyeksiyalar oladi va kompyuter ulardan yupqa kesimning tasvirini tiklaydi. Har bir piksel Xaunsfild birliklarida ifodalanadi: suv nol, havo minus ming, zich suyak esa bir necha yuzdan ortiq.",
        en: "On a plain radiograph the shadows of all tissues overlap in one plane. In computed tomography the source and detectors rotate around the patient, record hundreds of projections from different angles, and a computer reconstructs an image of a thin slice from them. Each pixel is expressed in Hounsfield units: water is zero, air is minus one thousand, and dense bone is several hundred or more.",
        ru: "На обычной рентгенограмме тени всех тканей накладываются в одной плоскости. В компьютерной томографии источник и детекторы вращаются вокруг пациента, регистрируют сотни проекций под разными углами, и компьютер восстанавливает по ним изображение тонкого среза. Каждый пиксель выражается в единицах Хаунсфилда: вода — ноль, воздух — минус тысяча, плотная кость — несколько сотен и больше."
      }
    },
    {
      title: { uz: "Ultratovush tasviri", en: "Ultrasound imaging", ru: "Ультразвуковая визуализация" },
      points: {
        uz: ["Exo-impuls usuli: d = vt/2, B-rejimda real vaqtli kesim", "Bo‘ylama ajrata olish ≈ impuls uzunligi (bir necha λ)", "Dopler va rangli dopler — qon oqimi tezligi va yo‘nalishi", "Ionlashtiruvchi nurlanish yo‘q — homiladorlikda xavfsiz; havo va suyak orqali yomon ko‘rinadi"],
        en: ["Pulse-echo method: d = vt/2, real-time cross-sections in B-mode", "Axial resolution ≈ pulse length (a few λ)", "Doppler and colour Doppler show blood velocity and direction", "No ionising radiation, safe in pregnancy; poor imaging through air and bone"],
        ru: ["Эхоимпульсный метод: d = vt/2, срез в реальном времени в В-режиме", "Продольное разрешение ≈ длине импульса (несколько λ)", "Допплер и цветной допплер — скорость и направление кровотока", "Нет ионизирующего излучения — безопасно при беременности; плохо видно через воздух и кость"]
      },
      formula: "d=\\dfrac{vt}{2},\\qquad \\lambda=\\dfrac{v}{\\nu}",
      narration: {
        uz: "Ultratovush tekshiruvi exolokatsiya tamoyilida ishlaydi va tasvirni real vaqtda beradi, shuning uchun yurak harakati yoki homilani kuzatish mumkin. Uning eng katta afzalligi — ionlashtiruvchi nurlanish yo‘qligi va arzonligi. Cheklovi esa shundaki, havo va suyak ultratovushni deyarli to‘liq qaytaradi, shuning uchun o‘pka va bosh miyani bu usulda ko‘rish qiyin.",
        en: "Ultrasound examination works on the echolocation principle and gives images in real time, so heart motion or a foetus can be watched. Its greatest advantages are the absence of ionising radiation and its low cost. Its limitation is that air and bone reflect ultrasound almost completely, so the lungs and brain are hard to image this way.",
        ru: "Ультразвуковое исследование работает на принципе эхолокации и даёт изображение в реальном времени, поэтому можно наблюдать работу сердца или плод. Его главные достоинства — отсутствие ионизирующего излучения и дешевизна. Ограничение в том, что воздух и кость почти полностью отражают ультразвук, поэтому лёгкие и головной мозг этим методом увидеть трудно."
      }
    },
    {
      title: { uz: "MRT asoslari: yadro magnit rezonansi", en: "MRI basics: nuclear magnetic resonance", ru: "Основы МРТ: ядерный магнитный резонанс" },
      points: {
        uz: ["Vodorod yadrosi (proton) magnit momentiga ega", "B₀ maydonda (1,5–3 T) spinlar Larmor chastotasi bilan pretsessiyalanadi: ω₀ = γB₀", "Larmor chastotasidagi radioimpuls spinlarni og‘diradi — rezonans", "Impuls o‘chgach signal: T1 (bo‘ylama) va T2 (ko‘ndalang) relaksatsiya"],
        en: ["The hydrogen nucleus (proton) has a magnetic moment", "In a field B₀ (1.5–3 T) spins precess at the Larmor frequency ω₀ = γB₀", "A radio pulse at the Larmor frequency tips the spins: resonance", "After the pulse the signal decays: T1 (longitudinal) and T2 (transverse) relaxation"],
        ru: ["Ядро водорода (протон) обладает магнитным моментом", "В поле B₀ (1,5–3 Тл) спины прецессируют с ларморовой частотой ω₀ = γB₀", "Радиоимпульс на ларморовой частоте отклоняет спины — резонанс", "После импульса сигнал затухает: релаксация T1 (продольная) и T2 (поперечная)"]
      },
      formula: "\\omega_0=\\gamma B_0,\\qquad \\nu_0=42{,}58\\ \\tfrac{\\text{MHz}}{\\text{T}}\\cdot B_0",
      anim: "bio_larmor",
      narration: {
        uz: "Organizmda suv va yog‘ tarkibida vodorod juda ko‘p, uning yadrosi esa kichik magnit kabi o‘zini tutadi. Kuchli magnit maydonda proton spinlari maydon atrofida Larmor chastotasi bilan pretsessiyalanadi; bir yarim teslada bu chastota taxminan oltmish to‘rt megagers. Shu chastotali radioimpuls spinlarni og‘diradi, impuls o‘chgach ular qaytib, radiosignal chiqaradi va bu signal T1 hamda T2 vaqtlari bilan so‘nadi.",
        en: "The body contains a great deal of hydrogen in water and fat, and its nucleus behaves like a tiny magnet. In a strong magnetic field the proton spins precess around the field at the Larmor frequency; at one and a half tesla this is about sixty-four megahertz. A radio pulse at this frequency tips the spins; after the pulse they relax back and emit a radio signal that decays with times T1 and T2.",
        ru: "В организме много водорода в составе воды и жира, а его ядро ведёт себя как маленький магнит. В сильном магнитном поле спины протонов прецессируют вокруг поля с ларморовой частотой; при полутора теслах она около шестидесяти четырёх мегагерц. Радиоимпульс на этой частоте отклоняет спины; после импульса они возвращаются и излучают радиосигнал, затухающий с временами T1 и T2."
      }
    },
    {
      title: { uz: "MRT tasvir kontrasti va xavfsizlik", en: "MRI contrast and safety", ru: "Контраст в МРТ и безопасность" },
      points: {
        uz: ["T1 va T2 to‘qimalarda turlicha — yumshoq to‘qimalarning yuqori kontrasti", "T2-tasvirda suyuqlik (shish, likvor) yorqin; T1 da yog‘ yorqin", "Gradiyent maydonlar ω(x) = γ(B₀ + Gx) — joylashuvni kodlaydi", "Ionlashtirmaydi; qarshi ko‘rsatma: ferromagnit implantlar, ayrim kardiostimulyatorlar"],
        en: ["T1 and T2 differ between tissues, giving high soft-tissue contrast", "On T2 images fluid (oedema, CSF) is bright; on T1 fat is bright", "Gradient fields ω(x) = γ(B₀ + Gx) encode position", "No ionisation; contraindications: ferromagnetic implants, some pacemakers"],
        ru: ["T1 и T2 различны для тканей — высокий контраст мягких тканей", "На T2-изображении жидкость (отёк, ликвор) яркая; на T1 яркий жир", "Градиентные поля ω(x) = γ(B₀ + Gx) кодируют положение", "Не ионизирует; противопоказания: ферромагнитные импланты, некоторые кардиостимуляторы"]
      },
      formula: "\\omega(x)=\\gamma\\,(B_0+G_x x)",
      narration: {
        uz: "Turli to‘qimalarda relaksatsiya vaqtlari turlicha bo‘lgani uchun MRT yumshoq to‘qimalarni — bosh miya, orqa miya, bo‘g‘imlarni — juda yaxshi farqlaydi. Joylashuvni aniqlash uchun asosiy maydonga gradiyent maydon qo‘shiladi: shunda Larmor chastotasi koordinataga bog‘liq bo‘ladi va signal qayerdan kelgani ma’lum bo‘ladi. MRT ionlashtirmaydi, ammo kuchli maydon tufayli metall buyumlar va ayrim implantlar xavf tug‘diradi.",
        en: "Because relaxation times differ between tissues, MRI distinguishes soft tissues such as brain, spinal cord and joints extremely well. To localise the signal a gradient field is added to the main field, so the Larmor frequency depends on position and we know where the signal came from. MRI does not ionise, but because of the strong field metal objects and some implants are dangerous.",
        ru: "Поскольку времена релаксации разных тканей различны, МРТ прекрасно различает мягкие ткани — головной и спинной мозг, суставы. Для определения положения к основному полю добавляют градиентное, тогда ларморова частота зависит от координаты и известно, откуда пришёл сигнал. МРТ не ионизирует, но из-за сильного поля опасны металлические предметы и некоторые импланты."
      }
    },
    {
      title: { uz: "Radionuklid vizualizatsiya: SPEKT va PET", en: "Radionuclide imaging: SPECT and PET", ru: "Радионуклидная визуализация: ОФЭКТ и ПЭТ" },
      points: {
        uz: ["Gamma-kamera: kollimator + ssintillyator — radiofarmpreparat taqsimoti", "SPEKT: aylanuvchi gamma-kamera — kesim tasvirlari", "PET: β⁺ → e⁺ + e⁻ annigilyatsiyasi → 2 ta 511 keV foton qarama-qarshi yo‘nalishda", "Mos keluvchi qayd — manba ikki detektorni tutashtiruvchi chiziqda yotadi"],
        en: ["Gamma camera: collimator + scintillator show where a radiopharmaceutical collects", "SPECT: a rotating gamma camera produces cross-sections", "PET: β⁺ annihilation e⁺ + e⁻ gives two 511 keV photons in opposite directions", "Coincidence detection: the source lies on the line joining the two detectors"],
        ru: ["Гамма-камера: коллиматор + сцинтиллятор — распределение радиофармпрепарата", "ОФЭКТ: вращающаяся гамма-камера даёт изображения срезов", "ПЭТ: аннигиляция e⁺ + e⁻ после β⁺ → два фотона 511 кэВ в противоположных направлениях", "Регистрация совпадений — источник лежит на линии, соединяющей два детектора"]
      },
      formula: "e^{+}+e^{-}\\to 2\\gamma,\\qquad E_{\\gamma}=m_ec^{2}=511\\ \\text{keV}",
      anim: "bio_pet",
      narration: {
        uz: "Radionuklid usullar organning shaklini emas, balki funksiyasini — qon bilan ta’minlanishi va metabolizmini ko‘rsatadi. PETda pozitron chiqaruvchi izotop, masalan ftor-o‘n sakkiz bilan belgilangan glyukoza yuboriladi; pozitron elektron bilan annigilyatsiyalanib, qarama-qarshi tomonga ikki gamma-kvant chiqaradi. Ikkala detektor bir vaqtda signal olganda manba ularni tutashtiruvchi chiziqda ekani aniqlanadi.",
        en: "Radionuclide methods show not the shape of an organ but its function: blood supply and metabolism. In PET a positron-emitting isotope is injected, for example glucose labelled with fluorine-18; the positron annihilates with an electron and emits two gamma photons in opposite directions. When two detectors fire at the same time, the source is known to lie on the line joining them.",
        ru: "Радионуклидные методы показывают не форму органа, а его функцию — кровоснабжение и обмен веществ. При ПЭТ вводят изотоп, испускающий позитроны, например глюкозу, меченную фтором-18; позитрон аннигилирует с электроном, испуская два гамма-кванта в противоположных направлениях. Когда два детектора срабатывают одновременно, источник лежит на соединяющей их линии."
      }
    },
    {
      title: { uz: "Usullarni taqqoslash", en: "Comparing the methods", ru: "Сравнение методов" },
      points: {
        uz: ["Rentgen/KT: suyak, o‘pka, qon quyilishi; tez; ionlashtiruvchi", "UTT: yumshoq organlar, homila, yurak; real vaqt; xavfsiz, arzon", "MRT: miya, orqa miya, bo‘g‘imlar; eng yaxshi yumshoq to‘qima kontrasti; qimmat, uzoq", "PET/SPEKT: funksiya va metabolizm, o‘smalar; ajrata olish past, ko‘pincha KT bilan birga"],
        en: ["X-ray/CT: bone, lungs, haemorrhage; fast; ionising", "Ultrasound: soft organs, foetus, heart; real time; safe and cheap", "MRI: brain, spinal cord, joints; best soft-tissue contrast; costly and slow", "PET/SPECT: function and metabolism, tumours; low resolution, often combined with CT"],
        ru: ["Рентген/КТ: кости, лёгкие, кровоизлияния; быстро; ионизирующее", "УЗИ: мягкие органы, плод, сердце; реальное время; безопасно, дёшево", "МРТ: головной и спинной мозг, суставы; лучший контраст мягких тканей; дорого, долго", "ПЭТ/ОФЭКТ: функция и метаболизм, опухоли; низкое разрешение, часто вместе с КТ"]
      },
      narration: {
        uz: "Usullar bir-birini to‘ldiradi. Rentgen va KT suyaklar, o‘pka va o‘tkir qon quyilishlarini tez ko‘rsatadi, ultratovush xavfsiz va arzon bo‘lib, real vaqtda ishlaydi. MRT yumshoq to‘qimalarni eng yaxshi farqlaydi, PET va SPEKT esa organ faoliyatini ko‘rsatadi; zamonaviy apparatlarda PET va KT bitta qurilmada birlashtirilgan. Shifokor savolga va bemor holatiga qarab eng mos usulni tanlaydi.",
        en: "The methods complement each other. X-rays and CT quickly show bones, lungs and acute haemorrhage, while ultrasound is safe, cheap and works in real time. MRI distinguishes soft tissues best, and PET and SPECT reveal organ function; modern scanners combine PET and CT in one machine. The physician chooses the most suitable method according to the clinical question and the patient's condition.",
        ru: "Методы дополняют друг друга. Рентген и КТ быстро показывают кости, лёгкие и острые кровоизлияния, а ультразвук безопасен, дёшев и работает в реальном времени. МРТ лучше всего различает мягкие ткани, а ПЭТ и ОФЭКТ показывают работу органов; в современных аппаратах ПЭТ и КТ объединены в одном устройстве. Врач выбирает наиболее подходящий метод в зависимости от клинического вопроса и состояния пациента."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["Rentgen: λₘᵢₙ = hc/(eU), I = I₀e^(−μx), μₘ ∝ λ³Z³", "KT: Xaunsfild birliklari HU", "UTT: d = vt/2, Dopler", "MRT: ω₀ = γB₀, T1/T2; PET: 2 × 511 keV"],
        en: ["X-rays: λₘᵢₙ = hc/(eU), I = I₀e^(−μx), μₘ ∝ λ³Z³", "CT: Hounsfield units HU", "Ultrasound: d = vt/2, Doppler", "MRI: ω₀ = γB₀, T1/T2; PET: 2 × 511 keV"],
        ru: ["Рентген: λₘᵢₙ = hc/(eU), I = I₀e^(−μx), μₘ ∝ λ³Z³", "КТ: единицы Хаунсфилда HU", "УЗИ: d = vt/2, Доплер", "МРТ: ω₀ = γB₀, T1/T2; ПЭТ: 2 × 511 кэВ"]
      },
      narration: {
        uz: "Xulosa: zamonaviy vizualizatsiya usullari biz kurs davomida o‘rgangan fizik hodisalarga — to‘lqinlar, yutilish, rezonans va radioaktivlikka asoslangan. Har bir usulning fizikasini tushunish shifokorga tasvirni to‘g‘ri talqin qilish va bemor uchun eng xavfsiz tekshiruvni tanlash imkonini beradi. Shu bilan biofizika ma’ruzalari kursi yakunlanadi; amaliy mashg‘ulotlar va laboratoriya ishlarida bilimlarni mustahkamlaymiz.",
        en: "In summary: modern imaging methods rest on the physical phenomena we studied in this course: waves, absorption, resonance and radioactivity. Understanding the physics of each method helps a physician interpret images correctly and choose the safest examination for the patient. This completes the biophysics lecture course; we will consolidate the knowledge in the practical sessions and laboratory work.",
        ru: "Итак: современные методы визуализации основаны на физических явлениях, изученных в курсе, — волнах, поглощении, резонансе и радиоактивности. Понимание физики каждого метода помогает врачу правильно интерпретировать изображения и выбирать самое безопасное для пациента исследование. На этом курс лекций по биофизике завершён; знания закрепим на практических занятиях и в лабораторных работах."
      }
    },
  ];
  B.LECTURES.L07 = {
    title: { uz: "Zamonaviy vizualizatsiya usullari", en: "Modern imaging methods", ru: "Современные методы визуализации" },
    slides: sl,
  };
})(window.BIO);

/* ==== Lab01_02.js ==== */
/* Biofizika — laboratoriya ishlari 1–2: tavsif va virtual qurilmalar */
(function (B) {
  const G = 9.81;

  /* ============ 1. Yung moduli ============ */
  B.LABINFO.L01 = {
    title: { uz: "Qattiq jismlar va biologik to‘qimalarning Yung modulini aniqlash", en: "Determining Young's modulus of solids and biological tissues", ru: "Определение модуля Юнга твёрдых тел и биологических тканей" },
    aim: { uz: "Sim va biologik to‘qima namunalarini cho‘zib, σ–ε bog‘lanishini o‘rganish va Yung modulini aniqlash; metall va to‘qimaning mexanik xossalarini solishtirish.", en: "Stretch wire and tissue samples, study the σ–ε relation and determine Young's modulus; compare the mechanical behaviour of metal and tissue.", ru: "Растягивая образцы проволоки и биологической ткани, изучить зависимость σ–ε и определить модуль Юнга; сравнить механические свойства металла и ткани." },
    virtual: { uz: "Namuna yuqoridan qotirilgan, pastki uchiga toshlar osiladi. Uzayish indikator soati bilan o‘lchanadi (shovqin bilan). Har bir yuklamada «O‘lchash» ni bosing — natija jadval va σ(ε) grafigiga tushadi.", en: "The sample is clamped at the top and weights hang from its lower end. Elongation is read with a dial gauge (with noise). Press Measure at each load and the result goes into the table and the σ(ε) graph.", ru: "Образец закреплён сверху, к нижнему концу подвешиваются грузы. Удлинение измеряется индикатором часового типа (с шумом). При каждой нагрузке нажимайте «Измерить» — результат попадает в таблицу и на график σ(ε)." },
    equipment: { uz: ["Yung moduli asbobi (kronshteyn, qisqich)", "Po‘lat va mis sim, pay va tomir devori namunalari", "Toshlar to‘plami (0,5 kg dan)", "Indikator soati (0,01 mm)", "Mikrometr, chizg‘ich"], en: ["Young's modulus apparatus (bracket, clamp)", "Steel and copper wire, tendon and vessel-wall samples", "Set of weights (0.5 kg each)", "Dial gauge (0.01 mm)", "Micrometer, ruler"], ru: ["Прибор для определения модуля Юнга (кронштейн, зажим)", "Стальная и медная проволока, образцы сухожилия и стенки сосуда", "Набор грузов (по 0,5 кг)", "Индикатор часового типа (0,01 мм)", "Микрометр, линейка"] },
    theory: { uz: ["Elastik sohada mexanik kuchlanish nisbiy deformatsiyaga proporsional: σ = Eε (Guk qonuni). Kuchlanish σ = F/S = mg/S, nisbiy uzayish ε = Δl/l₀. σ(ε) grafigining og‘ishi Yung modulini beradi.", "Metall simlar uchun grafik boshidan to‘g‘ri chiziq. Biologik to‘qimalar (pay, tomir devori) uchun egri chiziq J-simon: kichik yuklamada kollagen tolalari to‘g‘rilanadi va to‘qima oson cho‘ziladi, so‘ng bikrlik keskin ortadi. Shuning uchun to‘qimada E chiziqli qismdagi og‘ish bo‘yicha (tangensial modul) aniqlanadi.", "Namuna kesimi S = πd²/4 (sim) yoki S = a·b (to‘qima tasmasi)."], en: ["In the elastic region stress is proportional to strain: σ = Eε (Hooke's law). Stress σ = F/S = mg/S and strain ε = Δl/l₀. The slope of the σ(ε) graph gives Young's modulus.", "For metal wires the graph is straight from the start. For biological tissues (tendon, vessel wall) the curve is J-shaped: under small loads the collagen fibres straighten and the tissue stretches easily, then stiffness rises sharply. Therefore E for tissue is found from the slope of the linear part (tangent modulus).", "Sample cross-section S = πd²/4 (wire) or S = a·b (tissue strip)."], ru: ["В упругой области напряжение пропорционально деформации: σ = Eε (закон Гука). Напряжение σ = F/S = mg/S, относительное удлинение ε = Δl/l₀. Наклон графика σ(ε) даёт модуль Юнга.", "Для металлической проволоки график прямолинеен с самого начала. Для биологических тканей (сухожилие, стенка сосуда) кривая J-образная: при малой нагрузке распрямляются коллагеновые волокна и ткань легко растягивается, затем жёсткость резко растёт. Поэтому для ткани E находят по наклону линейного участка (касательный модуль).", "Сечение образца S = πd²/4 (проволока) или S = a·b (полоска ткани)."] },
    formulas: [
      { tex: "\\sigma=\\dfrac{mg}{S},\\qquad \\varepsilon=\\dfrac{\\Delta l}{l_0}", note: { uz: "kuchlanish va nisbiy uzayish", en: "stress and strain", ru: "напряжение и относительное удлинение" } },
      { tex: "E=\\dfrac{\\sigma}{\\varepsilon}=\\dfrac{mg\\,l_0}{S\\,\\Delta l}", note: { uz: "Yung moduli", en: "Young's modulus", ru: "модуль Юнга" } },
      { tex: "\\varepsilon_E=\\varepsilon_m+\\varepsilon_{l_0}+2\\varepsilon_d+\\varepsilon_{\\Delta l}", note: { uz: "nisbiy xatolik (sim uchun)", en: "relative error (for a wire)", ru: "относительная погрешность (для проволоки)" } },
    ],
    procedure: { uz: ["Namunani tanlang; uning o‘lchamlari (l₀, d yoki a × b) ko‘rsatkichlarda chiqadi.", "Yuklama 0 da indikatorni nolga keltiring.", "Yukni bosqichma-bosqich oshirib, har safar strelka to‘xtagach «O‘lchash» ni bosing (kamida 6 ta nuqta).", "So‘ng yukni kamaytirib o‘lchashni takrorlang — elastiklikni tekshiring.", "σ(ε) grafigidan chiziqli qism og‘ishini toping: bu E.", "Natijani jadval qiymati bilan solishtiring, metall va to‘qima egri chiziqlarini taqqoslang."], en: ["Choose a sample; its dimensions (l₀, d or a × b) appear in the readouts.", "At zero load set the dial gauge to zero.", "Increase the load in steps, pressing Measure each time the needle settles (at least 6 points).", "Then decrease the load and repeat, checking that the deformation is elastic.", "From the σ(ε) graph find the slope of the linear part: this is E.", "Compare with the reference value and compare the metal and tissue curves."], ru: ["Выберите образец; его размеры (l₀, d или a × b) показаны в показаниях.", "При нулевой нагрузке установите индикатор на ноль.", "Увеличивайте нагрузку ступенями, нажимая «Измерить» после остановки стрелки (не менее 6 точек).", "Затем уменьшайте нагрузку и повторите измерения — проверьте упругость.", "По графику σ(ε) найдите наклон линейного участка: это E.", "Сравните результат с табличным значением, сопоставьте кривые металла и ткани."] },
    questions: { uz: ["Mexanik kuchlanish va nisbiy deformatsiya nima?", "Guk qonunini ta’riflang. U qaysi sohada bajariladi?", "Nima uchun to‘qimaning σ(ε) egri chizig‘i J-simon?", "Suyak, pay va mushakning Yung modullarini solishtiring.", "Viskoelastiklik nima? Polzuchest va relaksatsiya qanday namoyon bo‘ladi?"], en: ["What are stress and strain?", "State Hooke's law. In which region does it hold?", "Why is the σ(ε) curve of tissue J-shaped?", "Compare Young's moduli of bone, tendon and muscle.", "What is viscoelasticity? How do creep and relaxation show up?"], ru: ["Что такое механическое напряжение и относительная деформация?", "Сформулируйте закон Гука. В какой области он выполняется?", "Почему кривая σ(ε) ткани J-образная?", "Сравните модули Юнга кости, сухожилия и мышцы.", "Что такое вязкоупругость? Как проявляются ползучесть и релаксация?"] },
    safety: { uz: "Yuklarni ehtiyotkorlik bilan osing, sim uzilishi mumkinligini hisobga olib, namuna ostida turmang. Biologik namunalar bilan qo‘lqopda ishlang.", en: "Hang the weights carefully and do not stand under the sample in case the wire breaks. Wear gloves when handling biological samples.", ru: "Подвешивайте грузы осторожно и не стойте под образцом на случай обрыва проволоки. С биологическими образцами работайте в перчатках." },
  };

  B.SIMS.L01 = function (ctx) {
    const T = ctx.T;
    const MAT = {
      steel: { name: { uz: "po‘lat sim", en: "steel wire", ru: "стальная проволока" }, l0: 1.00, S: Math.PI * 0.0005 ** 2 / 4, dim: "d = 0,50 mm", E: 205e9, Eref: "200–210 GPa", mmax: 4, step: 0.5, j: 0 },
      cu: { name: { uz: "mis sim", en: "copper wire", ru: "медная проволока" }, l0: 1.00, S: Math.PI * 0.0008 ** 2 / 4, dim: "d = 0,80 mm", E: 118e9, Eref: "110–130 GPa", mmax: 3, step: 0.5, j: 0 },
      tendon: { name: { uz: "pay (sigir payi tasmasi)", en: "tendon (bovine strip)", ru: "сухожилие (полоска бычьего)" }, l0: 0.10, S: 2e-3 * 2e-3, dim: "a × b = 2 × 2 mm", E: 1.2e9, Eref: "≈ 1–1,5 GPa", mmax: 25, step: 1, j: 0.025 },
      vessel: { name: { uz: "aorta devori tasmasi", en: "aortic wall strip", ru: "полоска стенки аорты" }, l0: 0.05, S: 5e-3 * 2e-3, dim: "a × b = 5 × 2 mm", E: 2.0e6, Eref: "≈ 1–3 MPa", mmax: 1.0, step: 0.1, j: 0.25 },
    };
    const st = { mat: "steel", m: 0, shown: 0 };
    const S = ctx.canvas(800, 460);
    /* J-egri: ε = σ/E + j(1 − e^(−σ/σⱼ)); boshlang‘ich modul E/10, katta σ da E */
    const sjOf = (M) => M.j * M.E / 9;
    const strain = (M, sig) => M.j ? sig / M.E + M.j * (1 - Math.exp(-sig / sjOf(M))) : sig / M.E;
    const sMat = ctx.select({ id: "mat", label: { uz: "Namuna", en: "Sample", ru: "Образец" }, value: st.mat,
      options: Object.keys(MAT).map((k) => ({ value: k, label: MAT[k].name })),
      onChange: (v) => { st.mat = v; const M = MAT[v]; sLoad.input.max = M.mmax; sLoad.input.step = M.step; sLoad.set(0); st.m = 0; table.clear(); upd(); } });
    const sLoad = ctx.slider({ id: "m", label: { uz: "Yuk massasi m", en: "Load mass m", ru: "Масса груза m" }, min: 0, max: 4, step: 0.5, value: 0, unit: "kg", digits: 1, onInput: (v) => { st.m = v; upd(); } });
    ctx.buttons([{ label: { uz: "O‘lchash", en: "Measure", ru: "Измерить" }, primary: true, onClick: measure }]);
    const roDim = ctx.readout({ label: { uz: "O‘lchamlar", en: "Dimensions", ru: "Размеры" } });
    const roF = ctx.readout({ label: { uz: "Kuchlanish σ", en: "Stress σ", ru: "Напряжение σ" }, unit: "MPa", digits: 2 });
    const roL = ctx.readout({ label: { uz: "Indikator Δl", en: "Gauge Δl", ru: "Индикатор Δl" }, unit: "mm", digits: 3 });
    const idle = { uz: "Yukni oshiring va strelka to‘xtagach «O‘lchash» ni bosing. Kamida 6 nuqta oling, so‘ng yukni kamaytirib ham o‘lchang.", en: "Increase the load and press Measure when the needle settles. Take at least 6 points, then measure while unloading too.", ru: "Увеличивайте нагрузку и нажимайте «Измерить», когда стрелка остановится. Снимите не менее 6 точек, затем измерьте и при разгрузке." };
    ctx.note(idle);
    const table = ctx.table({ columns: [
      { key: "#", label: "№" }, { key: "m", label: "m", unit: "kg", digits: 1 }, { key: "dl", label: "Δl", unit: "mm", digits: 3 },
      { key: "sig", label: "σ", unit: "MPa", digits: 2 }, { key: "eps", label: "ε·10³", digits: 3 }], onChange: plot });
    const chart = ctx.chart({ x: { label: "ε·10³" }, y: { label: "σ", unit: "MPa" }, fit: "none" });
    function trueDl(M, m) { return strain(M, m * G / M.S) * M.l0; }
    function measure() {
      const M = MAT[st.mat]; const dl = trueDl(M, st.m) * (1 + ctx.gauss(0.012)) + ctx.gauss(0.002e-3);
      const sig = st.m * G / M.S;
      table.add({ m: st.m, dl: dl * 1e3, sig: sig / 1e6, eps: dl / M.l0 * 1e3 });
    }
    function linPart() {
      const M = MAT[st.mat]; const rows = table.rows.slice();
      if (rows.length < 2) return null;
      const pts = rows.map((r) => [r.eps / 1e3, r.sig * 1e6]);
      const use = M.j ? pts.filter((p) => p[1] > 3 * sjOf(M)) : pts;
      if (use.length < 2) return null;
      return ctx.linfit(use);
    }
    function plot() {
      const M = MAT[st.mat];
      const ser = [{ label: { uz: "o‘lchangan", en: "measured", ru: "измерено" }, points: table.rows.map((r) => [r.eps, r.sig]), kind: "dots", color: "signal" }];
      const th = []; for (let k = 0; k <= 40; k++) { const m = M.mmax * k / 40, sig = m * G / M.S; th.push([strain(M, sig) * 1e3, sig / 1e6]); }
      ser.push({ label: { uz: "nazariy egri", en: "model curve", ru: "модельная кривая" }, points: th, kind: "line", color: "muted", dash: true });
      chart.set(ser); ctx.updateResults();
    }
    ctx.results(() => {
      const f = linPart(), M = MAT[st.mat];
      if (!f) return [[{ uz: "Yung moduli", en: "Young's modulus", ru: "Модуль Юнга" }, "—"]];
      const E = f.k;
      const fmtE = (v) => v >= 1e9 ? ctx.fmt(v / 1e9, 1) + " GPa" : ctx.fmt(v / 1e6, 2) + " MPa";
      return [
        [{ uz: "Nuqtalar soni", en: "Points", ru: "Число точек" }, String(table.rows.length)],
        [M.j ? { uz: "Yung moduli (chiziqli qism)", en: "Young's modulus (linear part)", ru: "Модуль Юнга (линейный участок)" } : { uz: "Yung moduli E", en: "Young's modulus E", ru: "Модуль Юнга E" }, fmtE(E), true],
        [{ uz: "Jadval qiymati", en: "Reference value", ru: "Табличное значение" }, M.Eref],
        [{ uz: "Chiziqlilik R²", en: "Linearity R²", ru: "Линейность R²" }, ctx.fmt(f.r2, 4)],
      ];
    });
    function upd() { const M = MAT[st.mat]; roDim.set("l₀ = " + ctx.fmt(M.l0 * 100, 0) + " cm, " + M.dim); roF.set(st.m * G / M.S / 1e6); }
    upd(); plot();
    ctx.loop((dt) => {
      const M = MAT[st.mat], tgt = trueDl(M, st.m);
      st.shown += (tgt - st.shown) * Math.min(1, dt * 4);
      roL.set(st.shown * 1e3);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // stend
      g.fillStyle = C.metal; g.fillRect(140, 40, 260, 16); g.fillRect(150, 40, 14, 400); g.fillRect(110, 430, 320, 14);
      const x = 300, top = 56, L0 = 210, maxDl = trueDl(M, M.mmax), vis = maxDl > 0 ? 90 * st.shown / maxDl : 0;
      g.fillStyle = C.ink; g.fillRect(x - 16, top, 32, 14);
      const bio = st.mat === "tendon" || st.mat === "vessel";
      if (bio) { g.fillStyle = st.mat === "tendon" ? "#e9d8b4" : "#e8a3a3"; const wdt = st.mat === "tendon" ? 10 : 16; g.fillRect(x - wdt / 2 + vis * 0.01, top + 14, wdt - vis * 0.02, L0 + vis); }
      else { g.strokeStyle = st.mat === "cu" ? "#c46a2b" : "#7d8794"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, top + 14); g.lineTo(x, top + 14 + L0 + vis); g.stroke(); }
      const yb = top + 14 + L0 + vis;
      g.fillStyle = C.ink; g.fillRect(x - 6, yb, 12, 10); g.fillRect(x - 2, yb + 10, 4, 14);
      // toshlar
      const nW = Math.round(st.m / M.step); const hh = Math.min(10, 120 / Math.max(1, nW));
      g.fillStyle = "#59616e"; g.fillRect(x - 24, yb + 24, 48, 6);
      for (let i = 0; i < nW; i++) { g.fillStyle = i % 2 ? "#7b8494" : "#6a7383"; g.fillRect(x - 22, yb + 30 + i * hh, 44, hh - 1); }
      // indikator
      const ix = 520, iy = 150, R = 70;
      g.fillStyle = C.surface; g.beginPath(); g.arc(ix, iy, R, 0, Math.PI * 2); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke();
      for (let k = 0; k < 100; k++) { const a = -Math.PI / 2 + k / 100 * Math.PI * 2, r1 = k % 10 ? R - 8 : R - 14; g.strokeStyle = C.ink; g.lineWidth = k % 10 ? 1 : 2; g.beginPath(); g.moveTo(ix + r1 * Math.cos(a), iy + r1 * Math.sin(a)); g.lineTo(ix + (R - 3) * Math.cos(a), iy + (R - 3) * Math.sin(a)); g.stroke(); }
      const mm = st.shown * 1e3, a = -Math.PI / 2 + (mm % 1) * Math.PI * 2;
      D.arrow(g, ix, iy, ix + (R - 16) * Math.cos(a), iy + (R - 16) * Math.sin(a), C.bad, 2.4);
      D.text(g, "0,01 mm", ix, iy + 30, { size: 12, align: "center", color: C.muted });
      D.text(g, ctx.fmt(mm, 3) + " mm", ix, iy + R + 26, { size: 16, align: "center", weight: 700, fam: "mono" });
      line(g, [[x + 6, yb + 5], [ix - R, iy + 40]], C.muted, 1, [4, 4]);
      D.text(g, T(M.name), 190, 30, { size: 15, weight: 700 });
      D.text(g, "F = mg = " + ctx.fmt(st.m * G, 1) + " N", 470, 300, { size: 16, weight: 700, fam: "mono" });
      D.text(g, "σ = " + (st.m * G / M.S >= 1e6 ? ctx.fmt(st.m * G / M.S / 1e6, 2) + " MPa" : ctx.fmt(st.m * G / M.S / 1e3, 1) + " kPa"), 470, 328, { size: 16, fam: "mono", color: C.accent, weight: 700 });
    });
    function line(g, pts, c, w, dash) { g.save(); g.strokeStyle = c; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
  };

  /* ============ 2. Ostvald–Pinkevich viskozimetri ============ */
  B.LABINFO.L02 = {
    title: { uz: "Suyuqlik qovushqoqligini Ostvald–Pinkevich viskozimetri yordamida aniqlash", en: "Determining viscosity with the Ostwald–Pinkevich viscometer", ru: "Определение вязкости жидкости вискозиметром Оствальда–Пинкевича" },
    aim: { uz: "Kapillyar viskozimetrda suyuqliklarning oqib o‘tish vaqtini o‘lchab, suvga nisbatan qovushqoqligini aniqlash va haroratga bog‘liqligini kuzatish.", en: "Measure the flow time of liquids in a capillary viscometer, determine their viscosity relative to water and observe its temperature dependence.", ru: "Измерить время истечения жидкостей в капиллярном вискозиметре, определить их вязкость относительно воды и проследить зависимость от температуры." },
    virtual: { uz: "U-simon viskozimetr termostatda. «Suyuqlikni ko‘tarish» tugmasi meniskni yuqori belgidan baland ko‘taradi, so‘ng suyuqlik kapillyardan oqib tushadi. Sekundomer menisk A belgidan o‘tganda yonadi va B belgida to‘xtaydi (animatsiya tezlashtirilgan, vaqt haqiqiy masshtabda ko‘rsatiladi).", en: "A U-shaped viscometer sits in a thermostat. The Draw up button raises the meniscus above the upper mark, then the liquid drains through the capillary. The stopwatch starts as the meniscus passes mark A and stops at mark B (the animation is accelerated; times are shown on the real scale).", ru: "U-образный вискозиметр находится в термостате. Кнопка «Набрать жидкость» поднимает мениск выше верхней метки, затем жидкость стекает через капилляр. Секундомер включается при прохождении мениском метки A и останавливается на метке B (анимация ускорена, время показано в реальном масштабе)." },
    equipment: { uz: ["Ostvald–Pinkevich viskozimetri", "Suvli termostat", "Rezina nok", "Sekundomer", "Distillangan suv va tekshiriladigan suyuqliklar", "Areometr (zichlik uchun)"], en: ["Ostwald–Pinkevich viscometer", "Water thermostat", "Rubber bulb", "Stopwatch", "Distilled water and test liquids", "Hydrometer (for density)"], ru: ["Вискозиметр Оствальда–Пинкевича", "Водяной термостат", "Резиновая груша", "Секундомер", "Дистиллированная вода и исследуемые жидкости", "Ареометр (для плотности)"] },
    theory: { uz: ["Puazeyl qonuniga ko‘ra kapillyardan V hajmning oqib o‘tish vaqti t = 8ηlV/(πR⁴Δp). Suyuqlik o‘z og‘irligi bilan oqqani uchun Δp = ρgh, demak t = K·η/ρ, K — asbob doimiysi.", "Bir xil viskozimetrda etalon (suv) va tekshiriladigan suyuqlik uchun vaqtlar nisbatini olib, K yo‘qoladi: η = η₀·ρt/(ρ₀t₀). Bu nisbiy usul bo‘lib, kapillyar o‘lchamlarini bilish shart emas.", "Suyuqliklarning qovushqoqligi harorat ortishi bilan eksponensial kamayadi: η = A·e^(b/T). Shuning uchun o‘lchash termostatda olib boriladi. Qon plazmasi va zardobi qovushqoqligi klinik ahamiyatga ega."], en: ["By Poiseuille's law the time for volume V to drain through a capillary is t = 8ηlV/(πR⁴Δp). The liquid flows under its own weight, so Δp = ρgh and t = K·η/ρ, where K is the instrument constant.", "Taking the ratio of times for a reference liquid (water) and the test liquid in the same viscometer eliminates K: η = η₀·ρt/(ρ₀t₀). This relative method needs no knowledge of the capillary dimensions.", "The viscosity of liquids falls exponentially with temperature: η = A·e^(b/T). That is why measurements are made in a thermostat. The viscosity of blood plasma and serum is clinically important."], ru: ["По закону Пуазейля время истечения объёма V через капилляр t = 8ηlV/(πR⁴Δp). Жидкость течёт под собственным весом, поэтому Δp = ρgh и t = K·η/ρ, K — постоянная прибора.", "Взяв отношение времён для эталонной жидкости (воды) и исследуемой в одном вискозиметре, исключаем K: η = η₀·ρt/(ρ₀t₀). Это относительный метод, размеры капилляра знать не нужно.", "Вязкость жидкостей экспоненциально уменьшается с ростом температуры: η = A·e^(b/T). Поэтому измерения проводят в термостате. Вязкость плазмы и сыворотки крови имеет клиническое значение."] },
    formulas: [
      { tex: "t=\\dfrac{8\\eta l V}{\\pi R^{4}\\rho g h}=K\\,\\dfrac{\\eta}{\\rho}", note: { uz: "oqib o‘tish vaqti", en: "flow time", ru: "время истечения" } },
      { tex: "\\eta=\\eta_0\\,\\dfrac{\\rho\\,t}{\\rho_0\\,t_0}", note: { uz: "nisbiy usul", en: "relative method", ru: "относительный метод" } },
      { tex: "\\eta(T)=A\\,e^{b/T}", note: { uz: "haroratga bog‘liqlik", en: "temperature dependence", ru: "зависимость от температуры" } },
    ],
    procedure: { uz: ["Termostat haroratini o‘rnating (masalan, 20 °C).", "Suyuqlik sifatida suvni tanlang va «Suyuqlikni ko‘tarish» ni bosing; t₀ ni kamida 3 marta o‘lchang.", "Tekshiriladigan suyuqlikni tanlang va t ni 3 marta o‘lchang.", "Jadvaldagi o‘rtacha vaqtlar bo‘yicha η ni hisoblang (natijalar kartasi avtomatik hisoblaydi).", "Haroratni o‘zgartirib (20, 30, 37 °C) o‘lchashni takrorlang va η(T) ni tahlil qiling."], en: ["Set the thermostat temperature (for example 20 °C).", "Select water and press Draw up; measure t₀ at least 3 times.", "Select the test liquid and measure t 3 times.", "Calculate η from the mean times in the table (the results card does it automatically).", "Change the temperature (20, 30, 37 °C), repeat the measurements and analyse η(T)."], ru: ["Установите температуру термостата (например, 20 °C).", "Выберите воду и нажмите «Набрать жидкость»; измерьте t₀ не менее 3 раз.", "Выберите исследуемую жидкость и измерьте t 3 раза.", "Вычислите η по средним временам из таблицы (карта результатов считает автоматически).", "Измените температуру (20, 30, 37 °C), повторите измерения и проанализируйте η(T)."] },
    questions: { uz: ["Qovushqoqlik nima va u qanday birliklarda o‘lchanadi?", "Puazeyl qonunini yozing va viskozimetr ishlash printsipini tushuntiring.", "Nima uchun nisbiy usulda kapillyar o‘lchamlari kerak emas?", "Harorat qovushqoqlikka qanday ta’sir qiladi va nima uchun?", "Qon qovushqoqligining me’yoriy qiymati va uning o‘zgarishining klinik ahamiyati?"], en: ["What is viscosity and in what units is it measured?", "Write Poiseuille's law and explain how the viscometer works.", "Why are the capillary dimensions not needed in the relative method?", "How does temperature affect viscosity and why?", "What is the normal blood viscosity and what is the clinical significance of its changes?"], ru: ["Что такое вязкость и в каких единицах она измеряется?", "Запишите закон Пуазейля и объясните принцип работы вискозиметра.", "Почему в относительном методе не нужны размеры капилляра?", "Как температура влияет на вязкость и почему?", "Каково нормальное значение вязкости крови и клиническое значение её изменений?"] },
    safety: { uz: "Shisha viskozimetr mo‘rt — uni termostatga ehtiyotkorlik bilan joylang. Suyuqlikni og‘iz bilan emas, faqat rezina nok bilan torting.", en: "The glass viscometer is fragile, so place it in the thermostat carefully. Draw liquid up only with the rubber bulb, never by mouth.", ru: "Стеклянный вискозиметр хрупок — устанавливайте его в термостат осторожно. Набирайте жидкость только резиновой грушей, а не ртом." },
  };

  const LIQ_BIO = {
    water: { name: { uz: "distillangan suv", en: "distilled water", ru: "дистиллированная вода" }, eta20: 1.002e-3, rho: 998, b: 1990, col: "#9fc9f3" },
    ethanol: { name: { uz: "etil spirti", en: "ethanol", ru: "этиловый спирт" }, eta20: 1.20e-3, rho: 789, b: 1600, col: "#d9ecff" },
    gl25: { name: { uz: "glitserin, 25 %", en: "glycerol, 25 %", ru: "глицерин, 25 %" }, eta20: 2.10e-3, rho: 1060, b: 2300, col: "#e8f1d0" },
    gl50: { name: { uz: "glitserin, 50 %", en: "glycerol, 50 %", ru: "глицерин, 50 %" }, eta20: 6.0e-3, rho: 1126, b: 2900, col: "#f3ecc4" },
    plasma: { name: { uz: "qon plazmasi", en: "blood plasma", ru: "плазма крови" }, eta20: 1.85e-3, rho: 1027, b: 2000, col: "#f6e2a6" },
    serum: { name: { uz: "qon zardobi (giperproteinemiya)", en: "blood serum (hyperproteinaemia)", ru: "сыворотка крови (гиперпротеинемия)" }, eta20: 2.6e-3, rho: 1032, b: 2050, col: "#f2d28a" },
  };
  /* viskozimetr sim — suyuqliklar ro‘yxati bilan (molekulyar fizika ham foydalanadi) */
  B.makeVisc = (LIQ) => function (ctx) {
    const T = ctx.T;

    const etaT = (L, tc) => L.eta20 * Math.exp(L.b * (1 / (273.15 + tc) - 1 / 293.15));
    const K = 60 * 998 / 1.002e-3; // suv uchun 20 °C da t₀ = 60 s
    const st = { liq: "water", tc: 20, phase: "idle", y: 0, clock: 0, running: false, tShown: 0, speed: 8 };
    const S = ctx.canvas(800, 460);
    ctx.select({ id: "liq", label: { uz: "Suyuqlik", en: "Liquid", ru: "Жидкость" }, value: st.liq, options: Object.keys(LIQ).map((k) => ({ value: k, label: LIQ[k].name })), onChange: (v) => { st.liq = v; st.phase = "idle"; st.y = 0; st.tShown = 0; } });
    ctx.slider({ id: "tc", label: { uz: "Termostat harorati", en: "Thermostat temperature", ru: "Температура термостата" }, min: 15, max: 40, step: 1, value: 20, unit: "°C", digits: 0, onInput: (v) => { st.tc = v; } });
    const bDraw = ctx.button({ label: { uz: "Suyuqlikni ko‘tarish", en: "Draw up", ru: "Набрать жидкость" }, primary: true, onClick: () => { if (st.phase === "flow") return; st.phase = "fill"; st.tShown = 0; st.clock = 0; st.running = false; } });
    const roT = ctx.readout({ label: { uz: "Sekundomer", en: "Stopwatch", ru: "Секундомер" }, unit: "s", digits: 1 });
    const roR = ctx.readout({ label: { uz: "Zichlik ρ (areometr)", en: "Density ρ (hydrometer)", ru: "Плотность ρ (ареометр)" }, unit: { uz: "kg/m³", en: "kg/m³", ru: "кг/м³" }, digits: 0 });
    ctx.note({ uz: "Avval suv uchun t₀ ni 3 marta, so‘ng tekshiriladigan suyuqlik uchun t ni 3 marta o‘lchang. Harorat ikkala holda bir xil bo‘lsin.", en: "First measure t₀ for water 3 times, then t for the test liquid 3 times, at the same temperature.", ru: "Сначала измерьте t₀ для воды 3 раза, затем t для исследуемой жидкости 3 раза при одной температуре." });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "name", label: { uz: "Suyuqlik", en: "Liquid", ru: "Жидкость" } }, { key: "tc", label: "t", unit: "°C", digits: 0 }, { key: "rho", label: "ρ", unit: { uz: "kg/m³", en: "kg/m³", ru: "кг/м³" }, digits: 0 }, { key: "t", label: "τ", unit: "s", digits: 1 }] });
    ctx.onLang(() => { table.rows.forEach((r) => { r.name = T(LIQ[r.key].name); }); });
    const chart = ctx.chart({ x: { label: "t", unit: "°C" }, y: { label: "η", unit: { uz: "mPa·s", en: "mPa·s", ru: "мПа·с" } }, fit: "none", xmin: 15, xmax: 40 });
    function plot() {
      const res = calc(), pts = res.filter((r) => r.key !== "water").map((r) => [r.tc, r.eta * 1e3]);
      chart.set([{ label: { uz: "o‘lchangan η", en: "measured η", ru: "измеренная η" }, points: pts, kind: "dots", color: "signal" }]);
    }
    function calc() {
      const groups = {}; table.rows.forEach((r) => { const k = r.key + "@" + r.tc; (groups[k] = groups[k] || { key: r.key, tc: r.tc, rho: r.rho, ts: [] }).ts.push(r.t); });
      const out = [];
      Object.values(groups).forEach((gp) => { const w = groups["water@" + gp.tc]; if (!w) return; const t0 = ctx.mean(w.ts), t = ctx.mean(gp.ts); const eta0 = etaT(LIQ.water, gp.tc); out.push({ key: gp.key, tc: gp.tc, t, t0, eta: eta0 * gp.rho * t / (LIQ.water.rho * t0) }); });
      return out;
    }
    ctx.results(() => {
      const res = calc(); if (!res.length) return [[{ uz: "Natija", en: "Result", ru: "Результат" }, { uz: "avval suv va suyuqlik uchun vaqtni o‘lchang", en: "measure water and the liquid first", ru: "сначала измерьте воду и жидкость" }]];
      const rows = [];
      res.filter((r) => r.key !== "water").forEach((r) => { rows.push([T(LIQ[r.key].name) + ", " + r.tc + " °C", "η = " + ctx.fmt(r.eta * 1e3, 2) + " mPa·s  (τ/τ₀ = " + ctx.fmt(r.t / r.t0, 2) + ")", true]); });
      res.filter((r) => r.key === "water").forEach((r) => rows.push([T(LIQ.water.name) + ", " + r.tc + " °C", "τ₀ = " + ctx.fmt(r.t0, 1) + " s; η₀ = " + ctx.fmt(etaT(LIQ.water, r.tc) * 1e3, 3) + " mPa·s"]));
      return rows;
    });
    table.onChange = plot;
    let measuredT = 0;
    ctx.loop((dt) => {
      const L = LIQ[st.liq], eta = etaT(L, st.tc), tTrue = K * eta / L.rho;
      roR.set(L.rho);
      // menisk balandligi y: 0 = pastki rezervuar, 1 = A belgidan yuqori
      if (st.phase === "fill") { st.y += dt * 1.2; if (st.y >= 1.12) { st.y = 1.12; st.phase = "flow"; measuredT = tTrue * (1 + ctx.gauss(0.006)) + ctx.gauss(0.15); st.speed = Math.max(8, Math.round(measuredT / 6)); } }
      else if (st.phase === "flow") {
        const rate = 1 / measuredT; const yA = 1.0, yB = 0.55;
        const dy = dt * st.speed * rate * (yA - yB);
        const prev = st.y; st.y -= dy;
        if (prev > yA && st.y <= yA) { st.running = true; st.clock = 0; }
        if (st.running) st.clock += dt * st.speed;
        if (st.running && st.y <= yB) { st.running = false; st.tShown = measuredT; table.add({ key: st.liq, name: T(L.name), tc: st.tc, rho: L.rho, t: measuredT }); st.phase = "drain"; }
      } else if (st.phase === "drain") { st.y -= dt * 0.4; if (st.y <= 0.1) { st.y = 0.1; st.phase = "idle"; } }
      roT.set(st.running ? st.clock : st.tShown);
      draw(L);
    });
    function draw(L) {
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // termostat
      g.fillStyle = "rgba(120,170,230,.18)"; g.fillRect(170, 40, 260, 380); g.strokeStyle = C.muted; g.lineWidth = 2; g.strokeRect(170, 40, 260, 380);
      D.text(g, ctx.fmt(st.tc, 0) + " °C", 180, 62, { size: 15, weight: 700, color: C.accent });
      // viskozimetr: chap tirsak (kapillyar + sharcha), o‘ng tirsak (keng)
      const xl = 260, xr = 350, yTop = 80, yBulbT = 150, yBulbB = 210, yCapB = 340, yRes = 360;
      g.strokeStyle = C.ink; g.lineWidth = 2;
      // chap: yuqori trubka, sharcha, kapillyar
      g.beginPath(); g.moveTo(xl - 5, yTop); g.lineTo(xl - 5, yBulbT); g.moveTo(xl + 5, yTop); g.lineTo(xl + 5, yBulbT); g.stroke();
      g.beginPath(); g.ellipse(xl, (yBulbT + yBulbB) / 2, 20, (yBulbB - yBulbT) / 2, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(xl - 2, yBulbB); g.lineTo(xl - 2, yCapB); g.moveTo(xl + 2, yBulbB); g.lineTo(xl + 2, yCapB); g.stroke();
      // pastki egilish va o‘ng rezervuar
      g.beginPath(); g.moveTo(xl - 2, yCapB); g.quadraticCurveTo(xl, yRes + 30, xr - 10, yRes + 20); g.stroke();
      g.beginPath(); g.ellipse(xr, yRes, 26, 22, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(xr - 7, yRes - 22); g.lineTo(xr - 7, yTop); g.moveTo(xr + 7, yRes - 22); g.lineTo(xr + 7, yTop); g.stroke();
      // belgilar
      const yA = yBulbT - 8, yB = yBulbB + 8;
      [[yA, "A"], [yB, "B"]].forEach(([y, s]) => { line(g, [[xl - 14, y], [xl + 14, y]], C.bad, 2); D.text(g, s, xl - 30, y + 5, { size: 15, weight: 700, color: C.bad }); });
      // suyuqlik sathi: y = 1 → A, y = 0.55 → B, y < 0.55 kapillyar ichida
      const yOf = (y) => y >= 1 ? yA - (y - 1) * 400 : y >= 0.55 ? yA + (1 - y) / 0.45 * (yB - yA) : yB + (0.55 - y) / 0.45 * (yCapB - yB);
      const ym = yOf(st.y);
      g.save(); g.fillStyle = L.col; g.globalAlpha = 0.9;
      // kapillyar va sharcha ichi (ym dan pastga)
      g.beginPath(); g.rect(xl - 18, ym, 36, Math.max(0, yBulbB - ym)); g.clip();
      g.beginPath(); g.ellipse(xl, (yBulbT + yBulbB) / 2, 19, (yBulbB - yBulbT) / 2 - 1, 0, 0, Math.PI * 2); g.fill(); g.fillRect(xl - 4, yTop, 8, yBulbT - yTop); g.restore();
      const yc0 = Math.max(ym, yBulbB); if (yc0 < yCapB) { g.fillStyle = L.col; g.fillRect(xl - 1.5, yc0, 3, yCapB - yc0); }
      const resLevel = yRes + 10 - (1 - Math.min(1, st.y)) * 14;
      g.save(); g.beginPath(); g.ellipse(xr, yRes, 25, 21, 0, 0, Math.PI * 2); g.clip(); g.fillStyle = L.col; g.fillRect(xr - 26, resLevel, 52, 50); g.restore();
      if (st.y > 0.15) { line(g, [[xl - 6, ym], [xl + 6, ym]], C.ink, 2); }
      // nok
      if (st.phase === "fill") { g.fillStyle = "#c0392b"; g.beginPath(); g.ellipse(xl, yTop - 18, 14, 20, 0, 0, Math.PI * 2); g.fill(); }
      // sekundomer
      const sx = 600, sy = 160, R = 64;
      g.fillStyle = C.surface; g.beginPath(); g.arc(sx, sy, R, 0, Math.PI * 2); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke();
      g.fillStyle = C.ink; g.fillRect(sx - 8, sy - R - 14, 16, 12);
      for (let k = 0; k < 60; k++) { const a = -Math.PI / 2 + k / 60 * Math.PI * 2, r1 = k % 5 ? R - 7 : R - 13; g.lineWidth = k % 5 ? 1 : 2; g.beginPath(); g.moveTo(sx + r1 * Math.cos(a), sy + r1 * Math.sin(a)); g.lineTo(sx + (R - 3) * Math.cos(a), sy + (R - 3) * Math.sin(a)); g.stroke(); }
      const tv = st.running ? st.clock : st.tShown, a = -Math.PI / 2 + (tv % 60) / 60 * Math.PI * 2;
      D.arrow(g, sx, sy, sx + (R - 14) * Math.cos(a), sy + (R - 14) * Math.sin(a), C.bad, 2.4);
      D.text(g, ctx.fmt(tv, 1) + " s", sx, sy + R + 28, { size: 18, align: "center", weight: 700, fam: "mono" });
      D.text(g, T(L.name), 470, 330, { size: 15, weight: 700 });
      D.text(g, "η = η₀ ρτ / (ρ₀τ₀)", 470, 360, { size: 16, weight: 700, fam: "mono", color: C.accent });
      D.text(g, "×" + st.speed, 640, 60, { size: 12, color: C.muted });
    }
    function line(g, pts, c, w, dash) { g.save(); g.strokeStyle = c; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
  };
  B.SIMS.L02 = B.makeVisc(LIQ_BIO);
})(window.BIO);
/* ==== Lab03_04.js ==== */
/* Biofizika — laboratoriya ishlari 3–4: tavsif va virtual qurilmalar */
(function (B) {
  const TAU = Math.PI * 2;
  const line = (g, pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); };

  /* ============ 3. Qon bosimini o‘lchash ============ */
  B.LABINFO.L03 = {
    title: { uz: "Qon bosimini klinik o‘lchashning fizik asoslari (Korotkov usuli)", en: "Physical principles of clinical blood-pressure measurement (Korotkoff method)", ru: "Физические основы клинического измерения артериального давления (метод Короткова)" },
    aim: { uz: "Korotkov usulining fizik asosini — siqilgan arteriyadagi turbulent oqim va tonlar paydo bo‘lishini o‘rganish; sistolik va diastolik bosimni o‘lchash; manjetadan havo chiqarish tezligining aniqlikka ta’sirini baholash.", en: "Study the physics of the Korotkoff method, turbulent flow and sounds in a compressed artery; measure systolic and diastolic pressure; assess how the cuff deflation rate affects accuracy.", ru: "Изучить физическую основу метода Короткова — турбулентное течение и появление тонов в сдавленной артерии; измерить систолическое и диастолическое давление; оценить влияние скорости выпуска воздуха из манжеты на точность." },
    virtual: { uz: "Virtual bemor yelkasida manjeta, tirsak bukilmasida fonendoskop. «Havo damlash» manjetadagi bosimni oshiradi, ventil sekin havo chiqaradi. Tonlar fonogrammada (va karnayda) eshitiladi. Birinchi ton paydo bo‘lgan lahzada «Sistolik», tonlar yo‘qolgan lahzada «Diastolik» tugmasini bosing.", en: "A virtual patient has a cuff on the upper arm and a stethoscope at the elbow. Pump raises the cuff pressure and the valve slowly releases air. The sounds appear on the phonogram (and through the speaker). Press Systolic at the first sound and Diastolic when the sounds vanish.", ru: "У виртуального пациента манжета на плече, фонендоскоп в локтевом сгибе. «Накачать» повышает давление в манжете, вентиль медленно выпускает воздух. Тоны видны на фонограмме (и слышны в динамике). Нажмите «Систолическое» при первом тоне и «Диастолическое», когда тоны исчезнут." },
    equipment: { uz: ["Mexanik (aneroid) tonometr: manjeta, nok, ventil, manometr", "Fonendoskop", "Sekundomer (puls uchun)"], en: ["Mechanical (aneroid) sphygmomanometer: cuff, bulb, valve, gauge", "Stethoscope", "Stopwatch (for pulse)"], ru: ["Механический (анероидный) тонометр: манжета, груша, вентиль, манометр", "Фонендоскоп", "Секундомер (для пульса)"] },
    theory: { uz: ["Manjetadagi bosim sistolik bosimdan katta bo‘lsa, yelka arteriyasi butunlay qisiladi va qon o‘tmaydi — tovush yo‘q. Bosim sistolik qiymatdan pastga tushganda yurak har qisqarganida qon tor tirqishdan katta tezlik bilan otilib o‘tadi; Reynolds soni kritik qiymatdan oshadi, oqim turbulent bo‘lib, tovush (Korotkov tonlari) paydo bo‘ladi.", "Bosim diastolik qiymatdan pastga tushganda arteriya butun sikl davomida ochiq qoladi, oqim laminar bo‘ladi va tonlar yo‘qoladi. Shunday qilib, birinchi ton sistolik, tonlarning yo‘qolishi diastolik bosimga mos keladi.", "Manjeta bosimi yurak urishlari orasida ham kamayadi, shuning uchun havo chiqarish tezligi v (mm Hg/s) katta bo‘lsa, xatolik ≈ v·RR gacha yetadi. Tavsiya: 2–3 mm Hg/s. O‘rtacha arterial bosim MAP ≈ DBP + (SBP − DBP)/3, puls bosimi PP = SBP − DBP."], en: ["When the cuff pressure is above systolic, the brachial artery is fully compressed and no blood passes: silence. When the pressure drops below systolic, each heartbeat forces blood through a narrow gap at high speed; the Reynolds number exceeds the critical value, the flow becomes turbulent and sounds (Korotkoff sounds) appear.", "Below diastolic pressure the artery stays open throughout the cycle, the flow is laminar and the sounds vanish. So the first sound corresponds to systolic and the disappearance of sounds to diastolic pressure.", "Cuff pressure also falls between heartbeats, so with a large deflation rate v (mm Hg/s) the error can reach ≈ v·RR. Recommended: 2–3 mm Hg/s. Mean arterial pressure MAP ≈ DBP + (SBP − DBP)/3, pulse pressure PP = SBP − DBP."], ru: ["Если давление в манжете выше систолического, плечевая артерия полностью пережата и кровь не проходит — звука нет. Когда давление опускается ниже систолического, при каждом сокращении сердца кровь с большой скоростью прорывается через узкую щель; число Рейнольдса превышает критическое, течение становится турбулентным и возникают звуки (тоны Короткова).", "Ниже диастолического давления артерия открыта весь цикл, течение ламинарное, тоны исчезают. Итак, первый тон соответствует систолическому, а исчезновение тонов — диастолическому давлению.", "Давление в манжете падает и между ударами сердца, поэтому при большой скорости выпуска v (мм рт. ст./с) погрешность достигает ≈ v·RR. Рекомендуется 2–3 мм рт. ст./с. Среднее артериальное давление MAP ≈ DBP + (SBP − DBP)/3, пульсовое давление PP = SBP − DBP."] },
    formulas: [
      { tex: "Re=\\dfrac{\\rho v d}{\\eta}>Re_{kr}\\ \\Rightarrow\\ \\text{turbulent}", note: { uz: "tonlar paydo bo‘lish sharti", en: "condition for sounds", ru: "условие появления тонов" } },
      { tex: "MAP\\approx DBP+\\dfrac{SBP-DBP}{3},\\qquad PP=SBP-DBP", note: { uz: "o‘rtacha va puls bosimi", en: "mean and pulse pressure", ru: "среднее и пульсовое давление" } },
      { tex: "\\Delta p_{\\max}\\approx v_{def}\\cdot RR,\\qquad 1\\ \\text{mm Hg}=133{,}3\\ \\text{Pa}", note: { uz: "havo chiqarish tezligidan xatolik", en: "error from the deflation rate", ru: "погрешность от скорости выпуска" } },
    ],
    procedure: { uz: ["Bemorni tanlang (yoki «Yangi bemor»). Ovozni yoqing.", "Manjetaga havo damlang: bosim taxminiy sistolikdan 30 mm Hg yuqori bo‘lsin (≈ 180 mm Hg).", "Ventilni 2–3 mm Hg/s ga sozlang va fonogrammani kuzating.", "Birinchi aniq ton paydo bo‘lganda «Sistolik» ni bosing.", "Tonlar butunlay yo‘qolganda «Diastolik» ni bosing; manjetani to‘liq bo‘shating.", "O‘lchashni 1–2 daqiqadan so‘ng takrorlang; so‘ng 8 mm Hg/s tezlikda o‘lchab, xatolikni solishtiring."], en: ["Choose a patient (or New patient). Turn the sound on.", "Inflate the cuff to about 30 mm Hg above the expected systolic (≈ 180 mm Hg).", "Set the valve to 2–3 mm Hg/s and watch the phonogram.", "Press Systolic when the first clear sound appears.", "Press Diastolic when the sounds disappear completely; then deflate the cuff fully.", "Repeat after 1–2 minutes; then measure at 8 mm Hg/s and compare the error."], ru: ["Выберите пациента (или «Новый пациент»). Включите звук.", "Накачайте манжету на 30 мм рт. ст. выше ожидаемого систолического (≈ 180 мм рт. ст.).", "Установите вентиль на 2–3 мм рт. ст./с и наблюдайте фонограмму.", "Нажмите «Систолическое» при появлении первого чёткого тона.", "Нажмите «Диастолическое», когда тоны полностью исчезнут; полностью выпустите воздух.", "Повторите через 1–2 минуты; затем измерьте при 8 мм рт. ст./с и сравните погрешность."] },
    questions: { uz: ["Nima uchun manjeta bosimi sistolikdan katta bo‘lganda tovush eshitilmaydi?", "Korotkov tonlarining paydo bo‘lishini Reynolds soni orqali tushuntiring.", "Nima uchun bosim yurak sathida o‘lchanadi? Qo‘l 20 cm pastda bo‘lsa, natija qanchaga o‘zgaradi?", "Havo chiqarish tezligi aniqlikka qanday ta’sir qiladi?", "Puls bosimi va o‘rtacha arterial bosim qanday hisoblanadi?"], en: ["Why is nothing heard when the cuff pressure exceeds systolic?", "Explain the appearance of Korotkoff sounds using the Reynolds number.", "Why is pressure measured at heart level? How much does the result change if the arm is 20 cm lower?", "How does the deflation rate affect accuracy?", "How are pulse pressure and mean arterial pressure calculated?"], ru: ["Почему при давлении в манжете выше систолического звука не слышно?", "Объясните появление тонов Короткова через число Рейнольдса.", "Почему давление измеряют на уровне сердца? Насколько изменится результат, если рука на 20 см ниже?", "Как скорость выпуска воздуха влияет на точность?", "Как вычисляются пульсовое и среднее артериальное давление?"] },
    safety: { uz: "Manjetani 300 mm Hg dan ortiq damlamang va uzoq vaqt siqilgan holda qoldirmang. Qayta o‘lchashdan oldin 1–2 daqiqa kuting.", en: "Do not inflate the cuff above 300 mm Hg or leave it compressed for long. Wait 1–2 minutes before repeating.", ru: "Не накачивайте манжету выше 300 мм рт. ст. и не оставляйте её надолго сдавленной. Перед повторным измерением подождите 1–2 минуты." },
  };

  B.SIMS.L03 = function (ctx) {
    const T = ctx.T;
    const PAT = {
      norm: { name: { uz: "Bemor A (me’yor)", en: "Patient A (normal)", ru: "Пациент A (норма)" }, s: 118, d: 78, hr: 72 },
      hyp: { name: { uz: "Bemor B (gipertoniya)", en: "Patient B (hypertension)", ru: "Пациент B (гипертония)" }, s: 162, d: 102, hr: 80 },
      low: { name: { uz: "Bemor C (gipotoniya)", en: "Patient C (hypotension)", ru: "Пациент C (гипотония)" }, s: 94, d: 58, hr: 66 },
      old: { name: { uz: "Bemor D (keksa, izolyatsiyalangan sistolik)", en: "Patient D (elderly, isolated systolic)", ru: "Пациент D (пожилой, изолированная систолическая)" }, s: 152, d: 74, hr: 64 },
    };
    const st = { pat: "norm", S: 118, D: 78, HR: 72, cuff: 0, rate: 3, t: 0, sys: null, dia: null, tones: [], trace: [], lastBeat: -1, flash: 0, sound: true };
    let ac = null;
    const beep = (amp) => {
      if (!st.sound) return;
      try {
        if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(), gn = ac.createGain(); o.type = "sine"; o.frequency.value = 60 + 40 * amp;
        gn.gain.setValueAtTime(0.0001, ac.currentTime); gn.gain.exponentialRampToValueAtTime(0.25 * amp + 0.02, ac.currentTime + 0.01); gn.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.09);
        o.connect(gn); gn.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.1);
      } catch (e) { }
    };
    ctx.onDestroy(() => { try { ac && ac.close(); } catch (e) { } });
    const newPatient = (k) => { const P = PAT[k]; st.S = P.s + Math.round(ctx.gauss(3)); st.D = P.d + Math.round(ctx.gauss(2)); st.HR = P.hr + Math.round(ctx.gauss(2)); st.sys = st.dia = null; };
    newPatient("norm");
    const S = ctx.canvas(800, 460);
    ctx.select({ id: "pat", label: { uz: "Bemor", en: "Patient", ru: "Пациент" }, value: st.pat, options: Object.keys(PAT).map((k) => ({ value: k, label: PAT[k].name })), onChange: (v) => { st.pat = v; newPatient(v); st.cuff = 0; } });
    ctx.slider({ id: "rate", label: { uz: "Ventil: havo chiqarish tezligi", en: "Valve: deflation rate", ru: "Вентиль: скорость выпуска" }, min: 0, max: 10, step: 0.5, value: 3, unit: { uz: "mm Hg/s", en: "mm Hg/s", ru: "мм рт. ст./с" }, digits: 1, onInput: (v) => { st.rate = v; } });
    ctx.check({ id: "snd", label: { uz: "Ovoz (tonlar karnayda)", en: "Sound (tones on speaker)", ru: "Звук (тоны в динамике)" }, value: true, onChange: (v) => { st.sound = v; } });
    ctx.buttons([
      { label: { uz: "Havo damlash +30", en: "Pump +30", ru: "Накачать +30" }, primary: true, onClick: () => { st.cuff = Math.min(280, st.cuff + 30); if (!ac && st.sound) beep(0.001); } },
      { label: { uz: "To‘liq bo‘shatish", en: "Release fully", ru: "Сбросить" }, onClick: () => { st.cuff = 0; } },
    ]);
    ctx.buttons([
      { label: { uz: "Sistolik", en: "Systolic", ru: "Систолическое" }, onClick: () => { st.sys = Math.round(st.cuff); ctx.note({ uz: "Sistolik qayd qilindi: " + st.sys + " mm Hg. Endi tonlar yo‘qolishini kuting.", en: "Systolic recorded: " + st.sys + " mm Hg. Now wait for the sounds to disappear.", ru: "Систолическое записано: " + st.sys + " мм рт. ст. Теперь дождитесь исчезновения тонов." }); } },
      { label: { uz: "Diastolik", en: "Diastolic", ru: "Диастолическое" }, onClick: () => { st.dia = Math.round(st.cuff); if (st.sys != null) { table.add({ pat: T(PAT[st.pat].name), key: st.pat, rate: st.rate, sys: st.sys, dia: st.dia, ts: st.S, td: st.D }); st.sys = null; ctx.note(idle); } } },
    ]);
    const roP = ctx.readout({ label: { uz: "Manjeta bosimi", en: "Cuff pressure", ru: "Давление в манжете" }, unit: { uz: "mm Hg", en: "mm Hg", ru: "мм рт. ст." }, digits: 0 });
    const roHR = ctx.readout({ label: { uz: "Puls", en: "Pulse", ru: "Пульс" }, unit: { uz: "/min", en: "/min", ru: "/мин" }, digits: 0 });
    const idle = { uz: "Manjetani ≈ 180 mm Hg gacha damlang, ventilni 2–3 mm Hg/s ga qo‘ying. Birinchi tonda «Sistolik», tonlar yo‘qolganda «Diastolik» ni bosing.", en: "Inflate the cuff to ≈ 180 mm Hg and set the valve to 2–3 mm Hg/s. Press Systolic at the first sound and Diastolic when the sounds vanish.", ru: "Накачайте манжету до ≈ 180 мм рт. ст., установите вентиль на 2–3 мм рт. ст./с. Нажмите «Систолическое» при первом тоне и «Диастолическое» при исчезновении тонов." };
    ctx.note(idle);
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "pat", label: { uz: "Bemor", en: "Patient", ru: "Пациент" } }, { key: "rate", label: "v", unit: { uz: "mm Hg/s", en: "mm Hg/s", ru: "мм рт. ст./с" }, digits: 1 }, { key: "sys", label: "SBP", digits: 0 }, { key: "dia", label: "DBP", digits: 0 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.pat = T(PAT[r.key].name); }));
    ctx.results(() => {
      const r = table.rows[table.rows.length - 1];
      if (!r) return [[{ uz: "Natija", en: "Result", ru: "Результат" }, "—"]];
      const map = r.dia + (r.sys - r.dia) / 3;
      return [
        [{ uz: "O‘lchangan bosim", en: "Measured pressure", ru: "Измеренное давление" }, r.sys + "/" + r.dia + " mm Hg", true],
        [{ uz: "Puls bosimi PP", en: "Pulse pressure PP", ru: "Пульсовое давление PP" }, (r.sys - r.dia) + " mm Hg"],
        [{ uz: "O‘rtacha bosim MAP", en: "Mean pressure MAP", ru: "Среднее давление MAP" }, ctx.fmt(map, 0) + " mm Hg"],
        [{ uz: "Haqiqiy qiymat (tekshirish)", en: "True value (check)", ru: "Истинное значение (проверка)" }, r.ts + "/" + r.td + " mm Hg"],
        [{ uz: "Xatolik ΔSBP / ΔDBP", en: "Error ΔSBP / ΔDBP", ru: "Погрешность ΔSBP / ΔDBP" }, (r.sys - r.ts >= 0 ? "+" : "") + (r.sys - r.ts) + " / " + (r.dia - r.td >= 0 ? "+" : "") + (r.dia - r.td) + " mm Hg"],
      ];
    });
    const art = (tt) => {
      const RR = 60 / st.HR, ph = (tt % RR) / RR, e1 = Math.exp(-0.88 / 0.3);
      let f = ph < 0.12 ? (1 - Math.cos(Math.PI * ph / 0.12)) / 2 : (Math.exp(-(ph - 0.12) / 0.3) - e1) / (1 - e1);
      f += 0.07 * Math.exp(-Math.pow((ph - 0.42) / 0.035, 2));
      return st.D + (st.S - st.D) * Math.min(1, f);
    };
    ctx.loop((dt) => {
      st.t += dt;
      if (st.cuff > 0) st.cuff = Math.max(0, st.cuff - st.rate * dt);
      const RR = 60 / st.HR, beat = Math.floor(st.t / RR);
      if (beat !== st.lastBeat) {
        st.lastBeat = beat;
        // tonlar: manjeta bosimi DBP < p < SBP bo‘lganda
        if (st.cuff > st.D && st.cuff < st.S) {
          const x = (st.cuff - st.D) / (st.S - st.D);
          const amp = x > 0.85 ? 0.55 : x > 0.6 ? 0.8 : x > 0.25 ? 1 : 0.45;
          st.tones.push([st.t + 0.06, amp]); st.flash = 1; beep(amp);
        }
      }
      st.flash = Math.max(0, st.flash - dt * 4);
      st.trace.push([st.t, art(st.t), st.cuff]); while (st.trace.length && st.trace[0][0] < st.t - 5) st.trace.shift();
      while (st.tones.length && st.tones[0][0] < st.t - 5) st.tones.shift();
      roP.set(st.cuff); roHR.set(st.HR);
      draw();
    });
    function draw() {
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // qo‘l va manjeta
      g.fillStyle = "#e8b48f"; g.beginPath(); g.moveTo(30, 120); g.lineTo(250, 150); g.lineTo(250, 200); g.lineTo(30, 190); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(250, 150); g.lineTo(330, 260); g.lineTo(300, 285); g.lineTo(240, 200); g.closePath(); g.fill();
      const sq = Math.min(1, st.cuff / 200);
      g.fillStyle = "#2c4a7a"; D.rrect(g, 70, 110 - 6 * sq, 120, 92 + 12 * sq, 10); g.fill();
      D.text(g, APP.T({ uz: "manjeta", en: "cuff", ru: "манжета" }), 100, 104 - 6 * sq, { size: 12, color: C.muted });
      // arteriya (siqilish)
      const open = st.cuff >= st.S ? 0 : st.cuff <= st.D ? 1 : 1 - (st.cuff - st.D) / (st.S - st.D);
      g.strokeStyle = "#c62828"; g.lineWidth = 2; g.beginPath(); g.moveTo(30, 160); g.lineTo(70, 160); g.stroke();
      g.lineWidth = 0.5 + 5 * open; g.beginPath(); g.moveTo(70, 160); g.lineTo(190, 163); g.stroke();
      g.lineWidth = 2; g.beginPath(); g.moveTo(190, 163); g.lineTo(250, 172); g.stroke();
      // fonendoskop
      g.fillStyle = C.metal; g.beginPath(); g.arc(255, 205, 13, 0, TAU); g.fill();
      g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(255, 218); g.bezierCurveTo(260, 300, 160, 300, 150, 380); g.stroke();
      if (st.flash > 0) { g.strokeStyle = `rgba(230,120,20,${st.flash})`; g.lineWidth = 3; for (let k = 1; k <= 3; k++) { g.beginPath(); g.arc(255, 205, 13 + k * 9 * (1.2 - st.flash), -1.2, 1.2); g.stroke(); } }
      // manometr
      const mx = 470, my = 140, R = 92;
      g.fillStyle = C.surface; g.beginPath(); g.arc(mx, my, R, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke();
      const ang = (p) => -Math.PI * 1.25 + p / 300 * Math.PI * 1.5 * 1.0 * 1.0 + 0 * p;
      for (let p = 0; p <= 300; p += 2) { const a = ang(p), r1 = p % 20 ? (p % 10 ? R - 7 : R - 11) : R - 16; g.lineWidth = p % 20 ? 1 : 2; g.strokeStyle = C.ink; g.beginPath(); g.moveTo(mx + r1 * Math.cos(a), my + r1 * Math.sin(a)); g.lineTo(mx + (R - 3) * Math.cos(a), my + (R - 3) * Math.sin(a)); g.stroke(); if (p % 40 === 0) D.text(g, String(p), mx + (R - 30) * Math.cos(a), my + (R - 30) * Math.sin(a) + 4, { size: 11, align: "center", fam: "mono" }); }
      const a = ang(st.cuff); D.arrow(g, mx, my, mx + (R - 20) * Math.cos(a), my + (R - 20) * Math.sin(a), C.bad, 2.6);
      g.fillStyle = C.ink; g.beginPath(); g.arc(mx, my, 6, 0, TAU); g.fill();
      D.text(g, "mm Hg", mx, my + 40, { size: 12, align: "center", color: C.muted });
      D.text(g, Math.round(st.cuff) + "", mx, my + R + 26, { size: 20, align: "center", weight: 700, fam: "mono" });
      // fonogramma va bosim lentasi
      const ox = 330, oy = 440, gw = 450, gh = 150, t0 = st.t - 5;
      g.fillStyle = C.dark ? "rgba(10,20,40,.6)" : "rgba(255,255,255,.85)"; g.fillRect(ox, oy - gh - 10, gw, gh + 10);
      const Y = (p) => oy - p / 200 * (gh - 50);
      for (const p of [50, 100, 150]) { line(g, [[ox, Y(p)], [ox + gw, Y(p)]], C.grid, 1); D.text(g, String(p), ox + 4, Y(p) - 3, { size: 10, color: C.muted, fam: "mono" }); }
      line(g, st.trace.map((q) => [ox + (q[0] - t0) / 5 * gw, Y(q[1])]), "#c62828", 2);
      line(g, st.trace.map((q) => [ox + (q[0] - t0) / 5 * gw, Y(q[2])]), C.accent, 2);
      st.tones.forEach(([tt, amp]) => { const x = ox + (tt - t0) / 5 * gw; for (let k = 0; k < 14; k++) line(g, [[x + k * 1.6, oy - gh + 22], [x + k * 1.6, oy - gh + 22 - (k % 2 ? 1 : -1) * 14 * amp * Math.exp(-k / 6)]], C.signal, 1.4); });
      D.text(g, APP.T({ uz: "tonlar", en: "sounds", ru: "тоны" }), ox + gw - 50, oy - gh + 4, { size: 11, color: C.signal, weight: 700 });
      D.text(g, APP.T({ uz: "arterial bosim", en: "arterial pressure", ru: "артериальное давление" }), ox + 40, oy - gh + 4, { size: 11, color: "#c62828", weight: 700 });
      D.text(g, APP.T({ uz: "manjeta", en: "cuff", ru: "манжета" }), ox + 160, oy - gh + 4, { size: 11, color: C.accent, weight: 700 });
      if (st.sys != null) D.text(g, "SBP = " + st.sys, 600, 60, { size: 15, weight: 700, fam: "mono", color: C.signal });
    }
  };

  /* ============ 4. Assman psixrometri ============ */
  B.LABINFO.L04 = {
    title: { uz: "Havo namligini Assman psixrometri yordamida aniqlash", en: "Determining air humidity with the Assmann psychrometer", ru: "Определение влажности воздуха аспирационным психрометром Ассмана" },
    aim: { uz: "Bug‘lanish orqali sovish hodisasini o‘rganish, quruq va ho‘l termometrlar ko‘rsatkichlari bo‘yicha havoning absolyut va nisbiy namligini hamda shudring nuqtasini aniqlash; natijani gigiyenik me’yorlar bilan solishtirish.", en: "Study cooling by evaporation; find the absolute and relative humidity and the dew point from the dry and wet thermometer readings; compare with hygiene norms.", ru: "Изучить охлаждение при испарении; по показаниям сухого и влажного термометров определить абсолютную и относительную влажность воздуха и точку росы; сравнить с гигиеническими нормами." },
    virtual: { uz: "Psixrometrda ikki termometr: biri quruq, ikkinchisining rezervuari ho‘l batist bilan o‘ralgan. Ventilyator (aspirator) havoni termometrlar atrofida o‘zgarmas tezlikda so‘radi. «Ventilyatorni yurgizish» dan so‘ng ho‘l termometr asta soviydi; ko‘rsatkich barqarorlashgach «Ko‘rsatkichlarni yozish» ni bosing.", en: "The psychrometer has two thermometers: one dry, the other with its bulb wrapped in wet cambric. A fan (aspirator) draws air past them at constant speed. After Start fan the wet thermometer cools slowly; when the reading is steady press Record readings.", ru: "В психрометре два термометра: сухой и влажный, резервуар которого обёрнут смоченным батистом. Вентилятор (аспиратор) прогоняет воздух мимо них с постоянной скоростью. После «Завести вентилятор» влажный термометр медленно охлаждается; когда показание установится, нажмите «Записать показания»." },
    equipment: { uz: ["Assman aspiratsion psixrometri", "Pipetka va distillangan suv (batistni namlash uchun)", "Barometr", "Psixrometrik jadval"], en: ["Assmann aspiration psychrometer", "Pipette and distilled water (to wet the cambric)", "Barometer", "Psychrometric table"], ru: ["Аспирационный психрометр Ассмана", "Пипетка и дистиллированная вода (для смачивания батиста)", "Барометр", "Психрометрическая таблица"] },
    theory: { uz: ["Absolyut namlik — 1 m³ havodagi suv bug‘i massasi (g/m³) yoki bug‘ning parsial bosimi e. Nisbiy namlik φ = e/E(t)·100 %, bunda E(t) — shu haroratdagi to‘yingan bug‘ bosimi. Shudring nuqtasi — bug‘ to‘yinadigan harorat.", "Ho‘l termometrdan suv bug‘lanadi va bug‘lanish issiqligi uni sovitadi; havo qancha quruq bo‘lsa, bug‘lanish shuncha kuchli va harorat farqi t − tₕ shuncha katta. Psixrometrik formula: e = E(tₕ) − A·p·(t − tₕ), Assman psixrometri uchun A = 6,62·10⁻⁴ °C⁻¹.", "Gigiyenik me’yor: xonalarda φ = 40–60 %. Quruq havo shilliq qavatlarni quritadi, juda nam havo issiqlik chiqarishni (terlash) qiyinlashtiradi. Bug‘lanish organizm termoregulyatsiyasining asosiy yo‘llaridan biri."], en: ["Absolute humidity is the mass of water vapour in 1 m³ of air (g/m³), or the vapour partial pressure e. Relative humidity φ = e/E(t)·100 %, where E(t) is the saturated vapour pressure at that temperature. The dew point is the temperature at which the vapour becomes saturated.", "Water evaporates from the wet thermometer and the heat of evaporation cools it; the drier the air, the stronger the evaporation and the larger the difference t − t_w. Psychrometric formula: e = E(t_w) − A·p·(t − t_w), with A = 6.62·10⁻⁴ °C⁻¹ for the Assmann psychrometer.", "Hygiene norm: φ = 40–60 % indoors. Dry air dries the mucous membranes, while very humid air hinders heat loss by sweating. Evaporation is one of the main routes of the body's thermoregulation."], ru: ["Абсолютная влажность — масса водяного пара в 1 м³ воздуха (г/м³) или парциальное давление пара e. Относительная влажность φ = e/E(t)·100 %, где E(t) — давление насыщенного пара при данной температуре. Точка росы — температура, при которой пар становится насыщенным.", "С влажного термометра испаряется вода, и теплота испарения его охлаждает; чем суше воздух, тем сильнее испарение и тем больше разность t − tвл. Психрометрическая формула: e = E(tвл) − A·p·(t − tвл), для психрометра Ассмана A = 6,62·10⁻⁴ °C⁻¹.", "Гигиеническая норма: в помещениях φ = 40–60 %. Сухой воздух сушит слизистые, очень влажный затрудняет теплоотдачу потоотделением. Испарение — один из главных путей терморегуляции организма."] },
    formulas: [
      { tex: "e=E(t_w)-A\\,p\\,(t-t_w),\\qquad A=6{,}62\\cdot10^{-4}\\ ^{\\circ}\\text{C}^{-1}", note: { uz: "psixrometrik formula", en: "psychrometric formula", ru: "психрометрическая формула" } },
      { tex: "\\varphi=\\dfrac{e}{E(t)}\\cdot100\\%,\\qquad E(t)=6{,}112\\,e^{\\frac{17{,}62\\,t}{243{,}12+t}}\\ \\text{hPa}", note: { uz: "nisbiy namlik; Magnus formulasi", en: "relative humidity; Magnus formula", ru: "относительная влажность; формула Магнуса" } },
      { tex: "a=\\dfrac{216{,}7\\,e}{273{,}15+t}\\ \\tfrac{\\text{g}}{\\text{m}^3}", note: { uz: "absolyut namlik (e — hPa)", en: "absolute humidity (e in hPa)", ru: "абсолютная влажность (e — гПа)" } },
    ],
    procedure: { uz: ["Xonani tanlang va atmosfera bosimini barometr bo‘yicha o‘rnating.", "Ho‘l termometr batistini pipetka bilan namlang (virtual qurilmada avtomatik).", "«Ventilyatorni yurgizish» ni bosing va 3–4 daqiqa (tezlashtirilgan) kuting.", "Ho‘l termometr ko‘rsatkichi barqarorlashgach, «Ko‘rsatkichlarni yozish» ni bosing.", "Psixrometrik formula bo‘yicha e, φ, a va shudring nuqtasini hisoblang; natijalar kartasi bilan solishtiring.", "Boshqa xona uchun takrorlang va gigiyenik me’yor bilan taqqoslang."], en: ["Choose a room and set the atmospheric pressure from the barometer.", "Wet the cambric of the wet thermometer with the pipette (automatic in the virtual set-up).", "Press Start fan and wait 3–4 minutes (accelerated).", "When the wet reading is steady, press Record readings.", "Calculate e, φ, a and the dew point with the psychrometric formula and compare with the results card.", "Repeat for another room and compare with the hygiene norm."], ru: ["Выберите помещение и установите атмосферное давление по барометру.", "Смочите батист влажного термометра пипеткой (в виртуальной установке автоматически).", "Нажмите «Завести вентилятор» и подождите 3–4 минуты (ускоренно).", "Когда показание влажного термометра установится, нажмите «Записать показания».", "Вычислите e, φ, a и точку росы по психрометрической формуле и сравните с картой результатов.", "Повторите для другого помещения и сравните с гигиенической нормой."] },
    questions: { uz: ["Absolyut va nisbiy namlik, shudring nuqtasi nima?", "Nima uchun ho‘l termometr quruqdan past haroratni ko‘rsatadi?", "Nima uchun Assman psixrometrida ventilyator ishlatiladi?", "Havo namligi organizmning issiqlik almashinuviga qanday ta’sir qiladi?", "Xonalar uchun gigiyenik namlik me’yori qancha?"], en: ["What are absolute humidity, relative humidity and the dew point?", "Why does the wet thermometer read lower than the dry one?", "Why does the Assmann psychrometer use a fan?", "How does air humidity affect the body's heat exchange?", "What is the hygienic humidity norm for rooms?"], ru: ["Что такое абсолютная и относительная влажность, точка росы?", "Почему влажный термометр показывает более низкую температуру, чем сухой?", "Зачем в психрометре Ассмана вентилятор?", "Как влажность воздуха влияет на теплообмен организма?", "Какова гигиеническая норма влажности для помещений?"] },
    safety: { uz: "Shisha termometrlarni ehtiyot qiling; simob termometr sinsa, o‘qituvchiga xabar bering va simobni qo‘l bilan ushlamang.", en: "Handle the glass thermometers carefully; if a mercury thermometer breaks, tell the teacher and do not touch the mercury.", ru: "Обращайтесь со стеклянными термометрами бережно; при разбитом ртутном термометре сообщите преподавателю и не трогайте ртуть руками." },
  };

  B.SIMS.L04 = function (ctx) {
    const T = ctx.T;
    const ROOM = {
      aud: { name: { uz: "o‘quv auditoriyasi", en: "lecture room", ru: "учебная аудитория" }, t: 22.0, phi: 46 },
      ward: { name: { uz: "kasalxona palatasi", en: "hospital ward", ru: "больничная палата" }, t: 24.0, phi: 55 },
      dry: { name: { uz: "isitilgan quruq xona (qish)", en: "heated dry room (winter)", ru: "отапливаемая сухая комната (зима)" }, t: 26.5, phi: 24 },
      wet: { name: { uz: "nam yerto‘la", en: "damp basement", ru: "сырой подвал" }, t: 17.0, phi: 84 },
      pool: { name: { uz: "basseyn zali", en: "swimming-pool hall", ru: "зал бассейна" }, t: 28.0, phi: 70 },
    };
    const Esat = (t) => 6.112 * Math.exp(17.62 * t / (243.12 + t));
    const A = 6.62e-4;
    const twOf = (t, phi, p) => { let lo = t - 30, hi = t; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; const f = Esat(m) - A * p * (t - m) - phi / 100 * Esat(t); if (f > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
    const st = { room: "aud", p: 1000, fan: 0, tw: 22, time: 0, spin: 0 };
    const S = ctx.canvas(800, 460);
    ctx.select({ id: "room", label: { uz: "Xona", en: "Room", ru: "Помещение" }, value: st.room, options: Object.keys(ROOM).map((k) => ({ value: k, label: ROOM[k].name })), onChange: (v) => { st.room = v; st.tw = ROOM[v].t; st.fan = 0; st.time = 0; } });
    ctx.slider({ id: "p", label: { uz: "Atmosfera bosimi (barometr)", en: "Atmospheric pressure (barometer)", ru: "Атмосферное давление (барометр)" }, min: 940, max: 1040, step: 1, value: 1000, unit: { uz: "hPa", en: "hPa", ru: "гПа" }, digits: 0, onInput: (v) => { st.p = v; } });
    ctx.buttons([
      { label: { uz: "Ventilyatorni yurgizish", en: "Start fan", ru: "Завести вентилятор" }, primary: true, onClick: () => { st.fan = 240; st.time = 0; } },
      { label: { uz: "Ko‘rsatkichlarni yozish", en: "Record readings", ru: "Записать показания" }, onClick: record },
    ]);
    const roT = ctx.readout({ label: { uz: "Quruq termometr t", en: "Dry thermometer t", ru: "Сухой термометр t" }, unit: "°C", digits: 1 });
    const roW = ctx.readout({ label: { uz: "Ho‘l termometr tₕ", en: "Wet thermometer t_w", ru: "Влажный термометр tвл" }, unit: "°C", digits: 1 });
    const roTime = ctx.readout({ label: { uz: "Aspiratsiya vaqti", en: "Aspiration time", ru: "Время аспирации" }, unit: "s", digits: 0 });
    ctx.note({ uz: "Ventilyatorni yurgizing va ho‘l termometr ko‘rsatkichi o‘zgarmay qolguncha (≈ 3 min) kuting, so‘ng ko‘rsatkichlarni yozing.", en: "Start the fan and wait until the wet reading stops changing (≈ 3 min), then record the readings.", ru: "Заведите вентилятор и дождитесь, пока показание влажного термометра перестанет меняться (≈ 3 мин), затем запишите показания." });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "name", label: { uz: "Xona", en: "Room", ru: "Помещение" } }, { key: "t", label: "t", unit: "°C", digits: 1 }, { key: "tw", label: { uz: "tₕ", en: "t_w", ru: "tвл" }, unit: "°C", digits: 1 }, { key: "e", label: "e", unit: { uz: "hPa", en: "hPa", ru: "гПа" }, digits: 1 }, { key: "phi", label: "φ", unit: "%", digits: 0 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.name = T(ROOM[r.key].name); }));
    function record() {
      const R = ROOM[st.room], t = Math.round(R.t * 10) / 10, tw = Math.round(st.tw * 10) / 10;
      const e = Esat(tw) - A * st.p * (t - tw), phi = e / Esat(t) * 100;
      table.add({ key: st.room, name: T(R.name), t, tw, e, phi, p: st.p, settled: st.time > 150 });
    }
    ctx.results(() => {
      const r = table.rows[table.rows.length - 1];
      if (!r) return [[{ uz: "Natija", en: "Result", ru: "Результат" }, "—"]];
      const a = 216.7 * r.e / (273.15 + r.t), L = Math.log(r.e / 6.112), td = 243.12 * L / (17.62 - L);
      const ok = r.phi >= 40 && r.phi <= 60;
      const out = [
        [{ uz: "Bug‘ bosimi e", en: "Vapour pressure e", ru: "Давление пара e" }, ctx.fmt(r.e, 1) + " hPa"],
        [{ uz: "Nisbiy namlik φ", en: "Relative humidity φ", ru: "Относительная влажность φ" }, ctx.fmt(r.phi, 0) + " %", true],
        [{ uz: "Absolyut namlik a", en: "Absolute humidity a", ru: "Абсолютная влажность a" }, ctx.fmt(a, 1) + " g/m³"],
        [{ uz: "Shudring nuqtasi", en: "Dew point", ru: "Точка росы" }, ctx.fmt(td, 1) + " °C"],
        [{ uz: "Gigiyenik me’yor (40–60 %)", en: "Hygiene norm (40–60 %)", ru: "Гигиеническая норма (40–60 %)" }, ok ? { uz: "me’yorda", en: "within the norm", ru: "в норме" } : r.phi < 40 ? { uz: "havo juda quruq", en: "air too dry", ru: "воздух слишком сухой" } : { uz: "havo juda nam", en: "air too humid", ru: "воздух слишком влажный" }],
      ];
      if (!r.settled) out.push([{ uz: "Diqqat", en: "Note", ru: "Внимание" }, { uz: "ko‘rsatkich hali barqarorlashmagan edi — φ oshib chiqqan", en: "the reading had not settled yet, so φ is overestimated", ru: "показание ещё не установилось — φ завышена" }]);
      return out;
    });
    ctx.loop((dt) => {
      const R = ROOM[st.room], sp = 12; // vaqt tezlashtirilgan
      const twEq = twOf(R.t, R.phi, st.p);
      if (st.fan > 0) { const d = dt * sp; st.fan = Math.max(0, st.fan - d); st.time += d; st.tw += (twEq - st.tw) * (1 - Math.exp(-d / 40)); st.spin += dt * 30; }
      else { const d = dt * sp; st.tw += (twEq + 0.25 * (R.t - twEq) - st.tw) * (1 - Math.exp(-d / 120)); }
      roT.set(R.t); roW.set(st.tw); roTime.set(st.time);
      draw(R);
    });
    function draw(R) {
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const cx = 260;
      // korpus
      g.fillStyle = C.metal; D.rrect(g, cx - 70, 40, 140, 70, 14); g.fill();
      // ventilyator
      g.save(); g.translate(cx, 75); g.rotate(st.spin); g.fillStyle = C.ink; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.ellipse(14, 0, 14, 5, 0, 0, TAU); g.fill(); } g.restore();
      g.fillStyle = C.metal; g.fillRect(cx - 8, 110, 16, 40);
      // ikki trubka va termometrlar
      [[-50, false], [50, true]].forEach(([dx, wet]) => {
        const x = cx + dx; g.fillStyle = C.metal; g.fillRect(x - 6, 140, 12, 30); g.fillRect(x - 14, 160, 28, 250);
        g.fillStyle = C.surface; g.fillRect(x - 10, 168, 20, 230);
        const tval = wet ? st.tw : R.t, y0 = 380, y1 = 190, Y = (tt) => y0 - (tt - 0) / 40 * (y0 - y1);
        for (let tt = 0; tt <= 40; tt += 2) { line(g, [[x - 10, Y(tt)], [x - (tt % 10 ? 4 : 0), Y(tt)]], C.ink, 1); if (tt % 10 === 0) D.text(g, String(tt), x - 30, Y(tt) + 4, { size: 11, fam: "mono" }); }
        g.fillStyle = "#c62828"; g.fillRect(x + 1, Y(tval), 4, y0 - Y(tval) + 10);
        g.beginPath(); g.arc(x + 3, y0 + 16, 8, 0, TAU); g.fill();
        if (wet) { g.fillStyle = "rgba(120,180,255,.55)"; g.beginPath(); g.arc(x + 3, y0 + 16, 12, 0, TAU); g.fill(); }
        D.text(g, APP.T(wet ? { uz: "ho‘l", en: "wet", ru: "влажный" } : { uz: "quruq", en: "dry", ru: "сухой" }), x, 430, { size: 13, align: "center", weight: 700, color: wet ? C.accent : C.ink });
        D.text(g, ctx.fmt(tval, 1) + " °C", x, 152, { size: 12, align: "center", weight: 700, fam: "mono", bg: C.surface });
      });
      // havo oqimi
      if (st.fan > 0) for (let k = 0; k < 6; k++) { const y = 420 - ((st.spin * 12 + k * 50) % 260); D.arrow(g, cx - 50 + (k % 2 ? 100 : 0) - 20, y, cx - 50 + (k % 2 ? 100 : 0) - 20, y - 18, C.accent, 1.4); }
      D.text(g, T(R.name), 460, 80, { size: 16, weight: 700 });
      const tw = APP.T({ uz: "tₕ", en: "t_w", ru: "tвл" });
      D.text(g, "e = E(" + tw + ") − A·p·(t − " + tw + ")", 460, 120, { size: 15, weight: 700, fam: "mono" });
      D.text(g, "φ = e / E(t) · 100 %", 460, 146, { size: 15, weight: 700, fam: "mono", color: C.accent });
      D.text(g, "t − " + tw + " = " + ctx.fmt(R.t - st.tw, 1) + " °C", 460, 190, { size: 15, fam: "mono", color: C.signal, weight: 700 });
      D.text(g, "p = " + st.p + " hPa", 460, 216, { size: 14, fam: "mono", color: C.muted });
      if (st.fan > 0) D.text(g, APP.T({ uz: "ventilyator ishlamoqda…", en: "fan running…", ru: "вентилятор работает…" }), 460, 250, { size: 13, color: C.accent });
    }
  };
})(window.BIO);

/* ==== P01_06.js ==== */
/* Biofizika — amaliy mashg'ulotlar 1–6 (uch tilda) */
(function (B) {
  const pick = (o, l) => {
    if (Array.isArray(o)) return o.map((x) => pick(x, l));
    if (o && typeof o === "object") {
      if ("uz" in o && "en" in o) return o[l] != null ? o[l] : o.en;
      const r = {}; for (const k in o) r[k] = pick(o[k], l); return r;
    }
    return o;
  };
  B.am = (key, o) => { ["uz", "en", "ru"].forEach((l) => { B.AMALIY[l][key] = pick(o, l); }); };
  const h4 = { uz: "4 soat", en: "4 hours", ru: "4 часа" }, h6 = { uz: "6 soat", en: "6 hours", ru: "6 часов" };
  B.amHours = { h4, h6 };
  const lec = (n) => ({ uz: n + "-ma’ruza", en: "Lecture " + n, ru: "Лекция " + n });
  const self = { uz: "mustaqil o‘rganish mavzusi", en: "self-study topic", ru: "тема для самостоятельного изучения" };
  B.amLec = lec; B.amSelf = self;
  const src = (n) => ({ uz: "TTA «Tibbiy va biologik fizika» fan dasturi, " + n + "-mashg‘ulot. Davidovits (2008), Kukurova va boshq. (2013).", en: "TMA syllabus “Medical and Biological Physics”, session " + n + ". Davidovits (2008), Kukurova et al. (2013).", ru: "Программа ТМА «Медицинская и биологическая физика», занятие " + n + ". Davidovits (2008), Kukurova и др. (2013)." });
  B.amSrc = src;

  /* 1. Fizik kattaliklar, birliklar, xatoliklar nazariyasi */
  B.am("A01", {
    title: { uz: "Fizik kattaliklar, birliklar va o‘lchash xatoliklari nazariyasi", en: "Physical quantities, units and the theory of measurement errors", ru: "Физические величины, единицы и теория погрешностей измерений" },
    kind: h4, lectures: [self], source: src(1),
    aim: { uz: "SI birliklar tizimi bilan ishlashni, to‘g‘ri va bilvosita o‘lchashlar xatoligini hisoblashni hamda natijani to‘g‘ri yozishni o‘rganish.", en: "Learn to work with SI units, calculate the errors of direct and indirect measurements and write a result correctly.", ru: "Научиться работать с единицами СИ, рассчитывать погрешности прямых и косвенных измерений и правильно записывать результат." },
    theory: [
      { uz: "**SI** ning 7 asosiy birligi: metr, kilogramm, sekund, amper, kelvin, mol, kandela. Tibbiyotda tizimdan tashqari birliklar ham uchraydi: mm Hg (1 mm Hg = 133,3 Pa), kaloriya (1 kal = 4,19 J), litr.", en: "The 7 base **SI** units are the metre, kilogram, second, ampere, kelvin, mole and candela. Medicine also uses non-SI units: mm Hg (1 mm Hg = 133.3 Pa), the calorie (1 cal = 4.19 J), the litre.", ru: "7 основных единиц **СИ**: метр, килограмм, секунда, ампер, кельвин, моль, кандела. В медицине встречаются и внесистемные единицы: мм рт. ст. (1 мм рт. ст. = 133,3 Па), калория (1 кал = 4,19 Дж), литр." },
      { uz: "Har qanday o‘lchash xatolikka ega. **Sistematik** xatolik asbob yoki usul kamchiligidan kelib chiqadi, **tasodifiy** xatolik esa takroriy o‘lchashlarda tarqoqlik beradi va statistik usullar bilan baholanadi. **Qo‘pol** xatoliklar (promahlar) natijalardan chiqarib tashlanadi.", en: "Every measurement has an error. A **systematic** error comes from flaws of the instrument or method, while a **random** error causes scatter in repeated measurements and is estimated statistically. **Gross** errors (blunders) are discarded.", ru: "Любое измерение имеет погрешность. **Систематическая** погрешность связана с недостатками прибора или метода, **случайная** вызывает разброс при повторных измерениях и оценивается статистически. **Грубые** погрешности (промахи) отбрасываются." },
      { uz: "n ta to‘g‘ri o‘lchashda o‘rtacha qiymat, o‘rtachaning standart xatoligi va Styudent koeffitsiyenti bilan ishonchli oraliq topiladi (P = 0,95 da n = 5 uchun t = 2,78; n = 10 uchun t = 2,26). Bilvosita o‘lchashda nisbiy xatolik formuladagi kattaliklarning nisbiy xatoliklaridan yig‘iladi.", en: "For n direct measurements we find the mean, the standard error of the mean and the confidence interval using Student's coefficient (at P = 0.95, t = 2.78 for n = 5 and t = 2.26 for n = 10). For an indirect measurement the relative error is built from the relative errors of the quantities in the formula.", ru: "При n прямых измерениях находят среднее, стандартную погрешность среднего и доверительный интервал с коэффициентом Стьюдента (при P = 0,95 для n = 5 t = 2,78, для n = 10 t = 2,26). При косвенном измерении относительная погрешность складывается из относительных погрешностей величин формулы." },
    ],
    formulas: [
      { f: "\\bar x=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i", note: { uz: "o‘rtacha arifmetik qiymat", en: "arithmetic mean", ru: "среднее арифметическое" } },
      { f: "S_{\\bar x}=\\sqrt{\\dfrac{\\sum (x_i-\\bar x)^2}{n(n-1)}}", note: { uz: "o‘rtachaning standart xatoligi", en: "standard error of the mean", ru: "стандартная погрешность среднего" } },
      { f: "\\Delta x=t_{P,n}\\,S_{\\bar x},\\qquad x=\\bar x\\pm\\Delta x,\\qquad \\varepsilon=\\dfrac{\\Delta x}{\\bar x}\\cdot100\\%", note: { uz: "ishonchli oraliq va nisbiy xatolik", en: "confidence interval and relative error", ru: "доверительный интервал и относительная погрешность" } },
      { f: "y=\\dfrac{a^{m}b^{n}}{c^{k}}\\ \\Rightarrow\\ \\varepsilon_y=m\\,\\varepsilon_a+n\\,\\varepsilon_b+k\\,\\varepsilon_c", note: { uz: "bilvosita o‘lchash xatoligi (yuqori chegara)", en: "error of an indirect measurement (upper bound)", ru: "погрешность косвенного измерения (верхняя оценка)" } },
    ],
    examples: [
      {
        q: { uz: "Puls davri 5 marta o‘lchandi: 0,82; 0,85; 0,80; 0,84; 0,83 s. Natijani P = 0,95 ishonchlilik bilan yozing va yurak urish chastotasini toping.", en: "A pulse period was measured 5 times: 0.82, 0.85, 0.80, 0.84, 0.83 s. Write the result with P = 0.95 and find the heart rate.", ru: "Период пульса измерен 5 раз: 0,82; 0,85; 0,80; 0,84; 0,83 с. Запишите результат с надёжностью P = 0,95 и найдите частоту сердечных сокращений." },
        sol: [
          { uz: "O‘rtacha: T̄ = 4,14/5 = 0,828 s.", en: "Mean: T̄ = 4.14/5 = 0.828 s.", ru: "Среднее: T̄ = 4,14/5 = 0,828 с." },
          { uz: "Chetlanishlar kvadratlari yig‘indisi: Σ(Tᵢ − T̄)² = 1,48·10⁻³ s².", en: "Sum of squared deviations: Σ(Tᵢ − T̄)² = 1.48·10⁻³ s².", ru: "Сумма квадратов отклонений: Σ(Tᵢ − T̄)² = 1,48·10⁻³ с²." },
          { uz: "S = √(1,48·10⁻³/20) = 0,0086 s; ΔT = 2,78 · 0,0086 = 0,024 s.", en: "S = √(1.48·10⁻³/20) = 0.0086 s; ΔT = 2.78 · 0.0086 = 0.024 s.", ru: "S = √(1,48·10⁻³/20) = 0,0086 с; ΔT = 2,78 · 0,0086 = 0,024 с." },
          { uz: "ε = 0,024/0,828 = 2,9 %. Chastota: ν = 60/0,828 ≈ 72 zarba/min.", en: "ε = 0.024/0.828 = 2.9 %. Rate: ν = 60/0.828 ≈ 72 beats/min.", ru: "ε = 0,024/0,828 = 2,9 %. Частота: ν = 60/0,828 ≈ 72 уд/мин." },
        ],
        ans: { uz: "T = (0,83 ± 0,02) s, ε ≈ 3 %; ≈ 72 zarba/min", en: "T = (0.83 ± 0.02) s, ε ≈ 3 %; ≈ 72 beats/min", ru: "T = (0,83 ± 0,02) с, ε ≈ 3 %; ≈ 72 уд/мин" },
      },
      {
        q: { uz: "Namuna massasi m = (12,0 ± 0,1) g, hajmi V = (10,0 ± 0,2) cm³. Zichlik va uning xatoligini toping.", en: "A sample has mass m = (12.0 ± 0.1) g and volume V = (10.0 ± 0.2) cm³. Find its density and error.", ru: "Масса образца m = (12,0 ± 0,1) г, объём V = (10,0 ± 0,2) см³. Найдите плотность и её погрешность." },
        sol: [
          { uz: "ρ = m/V = 12,0/10,0 = 1,20 g/cm³.", en: "ρ = m/V = 12.0/10.0 = 1.20 g/cm³.", ru: "ρ = m/V = 12,0/10,0 = 1,20 г/см³." },
          { uz: "ε = Δm/m + ΔV/V = 0,1/12 + 0,2/10 = 0,008 + 0,020 = 0,028.", en: "ε = Δm/m + ΔV/V = 0.1/12 + 0.2/10 = 0.008 + 0.020 = 0.028.", ru: "ε = Δm/m + ΔV/V = 0,1/12 + 0,2/10 = 0,008 + 0,020 = 0,028." },
          { uz: "Δρ = 0,028 · 1,20 = 0,034 ≈ 0,03 g/cm³.", en: "Δρ = 0.028 · 1.20 = 0.034 ≈ 0.03 g/cm³.", ru: "Δρ = 0,028 · 1,20 = 0,034 ≈ 0,03 г/см³." },
        ],
        ans: { uz: "ρ = (1,20 ± 0,03) g/cm³, ε ≈ 2,8 %", en: "ρ = (1.20 ± 0.03) g/cm³, ε ≈ 2.8 %", ru: "ρ = (1,20 ± 0,03) г/см³, ε ≈ 2,8 %" },
      },
      {
        q: { uz: "Arterial bosim 120/80 mm Hg. Uni kilopaskalda ifodalang.", en: "Arterial pressure is 120/80 mm Hg. Express it in kilopascals.", ru: "Артериальное давление 120/80 мм рт. ст. Выразите его в килопаскалях." },
        sol: [
          { uz: "1 mm Hg = 133,3 Pa. 120 · 133,3 = 16 000 Pa = 16,0 kPa; 80 · 133,3 = 10 660 Pa ≈ 10,7 kPa.", en: "1 mm Hg = 133.3 Pa. 120 · 133.3 = 16 000 Pa = 16.0 kPa; 80 · 133.3 = 10 660 Pa ≈ 10.7 kPa.", ru: "1 мм рт. ст. = 133,3 Па. 120 · 133,3 = 16 000 Па = 16,0 кПа; 80 · 133,3 = 10 660 Па ≈ 10,7 кПа." },
        ],
        ans: { uz: "16,0/10,7 kPa", en: "16.0/10.7 kPa", ru: "16,0/10,7 кПа" },
      },
    ],
    tips: [
      { uz: "Natijada xatolikni 1–2 qiymatli raqamgacha yaxlitlang, o‘rtachani esa xatolik bilan bir xil xonagacha yozing: 0,828 ± 0,024 emas, 0,83 ± 0,02.", en: "Round the error to 1–2 significant figures and write the mean to the same decimal place: not 0.828 ± 0.024 but 0.83 ± 0.02.", ru: "Округляйте погрешность до 1–2 значащих цифр, а среднее — до того же разряда: не 0,828 ± 0,024, а 0,83 ± 0,02." },
      { uz: "Darajali kattalikning nisbiy xatoligi daraja ko‘rsatkichiga ko‘paytiriladi: Puazeyl formulasida R⁴ uchun ε_R to‘rt marta kattalashadi.", en: "For a power the relative error is multiplied by the exponent: in Poiseuille's formula R⁴ multiplies ε_R by four.", ru: "Относительная погрешность степени умножается на показатель: в формуле Пуазейля R⁴ увеличивает ε_R в четыре раза." },
      { uz: "Kam o‘lchashda Styudent koeffitsiyentini unutmang: n = 3 da t = 4,30.", en: "Do not forget Student's coefficient for few measurements: t = 4.30 for n = 3.", ru: "Не забывайте коэффициент Стьюдента при малом числе измерений: при n = 3 t = 4,30." },
    ],
    tasks: [
      { q: { uz: "Tana harorati 36,6; 36,8; 36,7; 36,6; 36,8 °C. Natijani P = 0,95 bilan yozing.", en: "Body temperature readings: 36.6, 36.8, 36.7, 36.6, 36.8 °C. Write the result with P = 0.95.", ru: "Температура тела: 36,6; 36,8; 36,7; 36,6; 36,8 °C. Запишите результат с P = 0,95." }, ans: { uz: "(36,7 ± 0,1) °C", en: "(36.7 ± 0.1) °C", ru: "(36,7 ± 0,1) °C" } },
      { q: { uz: "37 °C ni kelvinda ifodalang.", en: "Express 37 °C in kelvins.", ru: "Выразите 37 °C в кельвинах." }, ans: { uz: "310 K", en: "310 K", ru: "310 К" } },
      { q: { uz: "Silindr hajmi V = πd²h/4; d = (2,00 ± 0,01) cm, h = (5,0 ± 0,1) cm. Nisbiy xatolik qancha?", en: "Cylinder volume V = πd²h/4; d = (2.00 ± 0.01) cm, h = (5.0 ± 0.1) cm. What is the relative error?", ru: "Объём цилиндра V = πd²h/4; d = (2,00 ± 0,01) см, h = (5,0 ± 0,1) см. Какова относительная погрешность?" }, ans: { uz: "3 %", en: "3 %", ru: "3 %" } },
      { q: { uz: "Tanaga sutkada 2500 kkal energiya kerak. Buni MJ va o‘rtacha quvvatda (W) ifodalang.", en: "A body needs 2500 kcal per day. Express this in MJ and as an average power in W.", ru: "Организму нужно 2500 ккал в сутки. Выразите это в МДж и в средней мощности (Вт)." }, ans: { uz: "≈ 10,5 MJ; ≈ 121 W", en: "≈ 10.5 MJ; ≈ 121 W", ru: "≈ 10,5 МДж; ≈ 121 Вт" } },
    ],
  });

  /* 2. Akustika, tovush va eshitish a’zolari, eshitish chegarasi */
  B.am("A02", {
    title: { uz: "Akustika: tovush va eshitish a’zolari, eshitish chegarasini aniqlash", en: "Acoustics: sound and the hearing organ, determining the threshold of hearing", ru: "Акустика: звук и органы слуха, определение порога слышимости" },
    kind: h4, lectures: [lec(2)], source: src(2),
    aim: { uz: "Tovushning obyektiv va subyektiv tavsiflarini bog‘lashni, detsibel shkalasida hisoblashni va audiogramma tuzishni o‘rganish.", en: "Learn to relate the objective and subjective characteristics of sound, calculate on the decibel scale and build an audiogram.", ru: "Научиться связывать объективные и субъективные характеристики звука, вычислять в шкале децибел и строить аудиограмму." },
    theory: [
      { uz: "Tovush intensivligi I (W/m²) — obyektiv kattalik. Uning darajasi L = 10 lg(I/I₀) dB bilan o‘lchanadi, bunda I₀ = 10⁻¹² W/m² — 1 kHz dagi eshitish chegarasi. Bosim bo‘yicha L = 20 lg(p/p₀), p₀ = 20 µPa.", en: "Sound intensity I (W/m²) is an objective quantity. Its level is L = 10 lg(I/I₀) dB, where I₀ = 10⁻¹² W/m² is the threshold of hearing at 1 kHz. In terms of pressure L = 20 lg(p/p₀) with p₀ = 20 µPa.", ru: "Интенсивность звука I (Вт/м²) — объективная величина. Её уровень L = 10 lg(I/I₀) дБ, где I₀ = 10⁻¹² Вт/м² — порог слышимости при 1 кГц. Через давление L = 20 lg(p/p₀), p₀ = 20 мкПа." },
      { uz: "Eshitish chegarasi chastotaga bog‘liq; audiometr turli chastotalarda bemor eshita boshlagan eng kichik darajani aniqlaydi. Audiogrammada chegaraning me’yordan oshishi (dB) eshitish yo‘qotilishini ko‘rsatadi: 0–25 dB me’yor, 26–40 dB yengil, 41–55 dB o‘rtacha daraja.", en: "The threshold depends on frequency; an audiometer finds the lowest level the patient begins to hear at each frequency. On an audiogram the excess over normal (dB) shows hearing loss: 0–25 dB normal, 26–40 dB mild, 41–55 dB moderate.", ru: "Порог зависит от частоты; аудиометр находит наименьший уровень, который пациент начинает слышать на каждой частоте. На аудиограмме превышение порога над нормой (дБ) показывает потерю слуха: 0–25 дБ норма, 26–40 дБ лёгкая, 41–55 дБ средняя степень." },
      { uz: "Ultratovush tashxisida chuqurlik d = vt/2 bilan topiladi (v = 1540 m/s), chegaradan qaytish ulushi esa akustik impedanslar bilan aniqlanadi.", en: "In ultrasound diagnostics depth is d = vt/2 (v = 1540 m/s), and the reflected fraction at a boundary is set by the acoustic impedances.", ru: "В ультразвуковой диагностике глубина d = vt/2 (v = 1540 м/с), а доля отражения на границе определяется акустическими импедансами." },
    ],
    formulas: [
      { f: "L=10\\lg\\dfrac{I}{I_0}=20\\lg\\dfrac{p}{p_0}", note: { uz: "intensivlik darajasi, dB", en: "intensity level, dB", ru: "уровень интенсивности, дБ" } },
      { f: "I=\\dfrac{p^{2}}{\\rho v},\\qquad I=\\dfrac{P}{4\\pi r^{2}}", note: { uz: "intensivlik (p — samarali bosim) va nuqtaviy manba", en: "intensity (p is the effective pressure) and a point source", ru: "интенсивность (p — эффективное давление) и точечный источник" } },
      { f: "L_{\\Sigma}=10\\lg\\sum_i 10^{L_i/10}", note: { uz: "bir nechta manba darajalarini qo‘shish", en: "adding levels of several sources", ru: "сложение уровней нескольких источников" } },
      { f: "R=\\left(\\dfrac{Z_2-Z_1}{Z_2+Z_1}\\right)^{2},\\qquad d=\\dfrac{vt}{2}", note: { uz: "qaytish koeffitsiyenti va exo-chuqurlik", en: "reflection coefficient and echo depth", ru: "коэффициент отражения и глубина по эху" } },
    ],
    examples: [
      { q: { uz: "Intensivligi 10⁻⁶ W/m² bo‘lgan tovushning darajasi qancha?", en: "What is the level of a sound with intensity 10⁻⁶ W/m²?", ru: "Каков уровень звука интенсивностью 10⁻⁶ Вт/м²?" },
        sol: [{ uz: "L = 10 lg(10⁻⁶/10⁻¹²) = 10 lg 10⁶ = 60 dB.", en: "L = 10 lg(10⁻⁶/10⁻¹²) = 10 lg 10⁶ = 60 dB.", ru: "L = 10 lg(10⁻⁶/10⁻¹²) = 10 lg 10⁶ = 60 дБ." }],
        ans: { uz: "60 dB (oddiy suhbat)", en: "60 dB (normal conversation)", ru: "60 дБ (обычный разговор)" } },
      { q: { uz: "Ikki bir xil manba har biri 60 dB beradi. Birga qancha?", en: "Two identical sources give 60 dB each. What do they give together?", ru: "Два одинаковых источника дают по 60 дБ. Сколько вместе?" },
        sol: [{ uz: "Intensivliklar qo‘shiladi: I = 2I₁. L = 60 + 10 lg 2 = 60 + 3 = 63 dB.", en: "Intensities add: I = 2I₁. L = 60 + 10 lg 2 = 60 + 3 = 63 dB.", ru: "Складываются интенсивности: I = 2I₁. L = 60 + 10 lg 2 = 60 + 3 = 63 дБ." }],
        ans: { uz: "63 dB (120 emas!)", en: "63 dB (not 120!)", ru: "63 дБ (а не 120!)" } },
      { q: { uz: "Bemorning 1 kHz dagi chegarasi 35 dB. Uning eshitishi uchun intensivlik me’yordan necha marta katta bo‘lishi kerak?", en: "A patient's threshold at 1 kHz is 35 dB. How many times greater than normal must the intensity be for them to hear it?", ru: "Порог пациента на 1 кГц равен 35 дБ. Во сколько раз интенсивность должна превышать норму, чтобы он услышал звук?" },
        sol: [{ uz: "I/I₀ = 10^(35/10) = 10^3,5 ≈ 3,2·10³.", en: "I/I₀ = 10^(35/10) = 10^3.5 ≈ 3.2·10³.", ru: "I/I₀ = 10^(35/10) = 10^3,5 ≈ 3,2·10³." }, { uz: "Bu yengil darajadagi eshitish pasayishi (26–40 dB).", en: "This is mild hearing loss (26–40 dB).", ru: "Это лёгкая степень тугоухости (26–40 дБ)." }],
        ans: { uz: "≈ 3200 marta", en: "≈ 3200 times", ru: "≈ в 3200 раз" } },
      { q: { uz: "Ultratovush exosi 65 µs dan keyin qaytdi. Chegara qanday chuqurlikda?", en: "An ultrasound echo returns after 65 µs. How deep is the boundary?", ru: "Ультразвуковое эхо вернулось через 65 мкс. На какой глубине граница?" },
        sol: [{ uz: "d = vt/2 = 1540 · 65·10⁻⁶ / 2 = 0,050 m.", en: "d = vt/2 = 1540 · 65·10⁻⁶ / 2 = 0.050 m.", ru: "d = vt/2 = 1540 · 65·10⁻⁶ / 2 = 0,050 м." }],
        ans: { uz: "5,0 cm", en: "5.0 cm", ru: "5,0 см" } },
    ],
    tips: [
      { uz: "Detsibellar qo‘shilmaydi — avval intensivliklarga o‘ting, ularni qo‘shing, keyin yana dB ga qayting.", en: "Decibels do not add: convert to intensities, add them, then return to dB.", ru: "Децибелы не складываются: перейдите к интенсивностям, сложите их и вернитесь к дБ." },
      { uz: "+10 dB — intensivlik 10 marta, +20 dB — 100 marta, +3 dB — 2 marta ortadi.", en: "+10 dB means 10 times the intensity, +20 dB means 100 times, +3 dB means twice.", ru: "+10 дБ — интенсивность в 10 раз больше, +20 дБ — в 100 раз, +3 дБ — в 2 раза." },
      { uz: "Exo-chuqurlik formulasida 2 ga bo‘lishni unutmang: tovush borib-qaytadi.", en: "Remember to divide by 2 in the echo-depth formula: sound travels there and back.", ru: "Не забывайте делить на 2 в формуле глубины: звук проходит путь туда и обратно." },
    ],
    tasks: [
      { q: { uz: "90 dB darajali shovqin intensivligini toping.", en: "Find the intensity of 90 dB noise.", ru: "Найдите интенсивность шума уровнем 90 дБ." }, ans: { uz: "10⁻³ W/m²", en: "10⁻³ W/m²", ru: "10⁻³ Вт/м²" } },
      { q: { uz: "1 m da 80 dB. Nuqtaviy manbadan 10 m da daraja qancha?", en: "At 1 m the level is 80 dB. What is it 10 m from the point source?", ru: "На расстоянии 1 м уровень 80 дБ. Каков он в 10 м от точечного источника?" }, ans: { uz: "60 dB", en: "60 dB", ru: "60 дБ" } },
      { q: { uz: "3 MHz ultratovushning yumshoq to‘qimadagi to‘lqin uzunligi qancha?", en: "What is the wavelength of 3 MHz ultrasound in soft tissue?", ru: "Какова длина волны ультразвука 3 МГц в мягкой ткани?" }, ans: { uz: "≈ 0,51 mm", en: "≈ 0.51 mm", ru: "≈ 0,51 мм" } },
      { q: { uz: "Yumshoq to‘qima (Z = 1,63·10⁶) va suyak (Z = 7,0·10⁶) chegarasida qaytish koeffitsiyenti qancha?", en: "What is the reflection coefficient at a soft tissue (Z = 1.63·10⁶) – bone (Z = 7.0·10⁶) boundary?", ru: "Каков коэффициент отражения на границе мягкая ткань (Z = 1,63·10⁶) – кость (Z = 7,0·10⁶)?" }, ans: { uz: "≈ 0,39", en: "≈ 0.39", ru: "≈ 0,39" } },
    ],
  });

  /* 3. Biologik suyuqliklarning qovushqoqligi */
  B.am("A03", {
    title: { uz: "Biologik suyuqliklarning qovushqoqligi va uning tibbiyotdagi ahamiyati", en: "Viscosity of biological fluids and its importance in medicine", ru: "Вязкость биологических жидкостей и её значение в медицине" },
    kind: h4, lectures: [lec(3)], source: src(3),
    aim: { uz: "Nyuton va Puazeyl qonunlarini qo‘llashni, nisbiy qovushqoqlikni hisoblashni va qon qovushqoqligining diagnostik ahamiyatini tushunishni o‘rganish.", en: "Learn to apply the laws of Newton and Poiseuille, calculate relative viscosity and understand the diagnostic value of blood viscosity.", ru: "Научиться применять законы Ньютона и Пуазейля, вычислять относительную вязкость и понимать диагностическое значение вязкости крови." },
    theory: [
      { uz: "Qovushqoqlik — suyuqlik qatlamlari orasidagi ichki ishqalanish: F = ηS·dv/dx. Nyuton suyuqliklarida η o‘zgarmas; qon esa nonyuton suyuqlik — sekin oqimda eritrotsitlar agregatlanib, η ortadi.", en: "Viscosity is internal friction between fluid layers: F = ηS·dv/dx. In Newtonian fluids η is constant; blood is non-Newtonian, and in slow flow red cells aggregate and η rises.", ru: "Вязкость — внутреннее трение между слоями жидкости: F = ηS·dv/dx. У ньютоновских жидкостей η постоянна; кровь — неньютоновская жидкость, при медленном течении эритроциты агрегируют и η растёт." },
      { uz: "**Kapillyar viskozimetr** (Ostvald) Puazeyl qonuniga asoslangan: bir xil hajm bir xil kapillyardan oqib o‘tish vaqti η/ρ ga proporsional. Shuning uchun etalon suyuqlik (suv) bilan solishtirib, nisbiy qovushqoqlik topiladi. Klinikada Gess viskozimetri qonning suvga nisbatan qovushqoqligini o‘lchaydi.", en: "The **capillary viscometer** (Ostwald) relies on Poiseuille's law: the time for a fixed volume to flow through the same capillary is proportional to η/ρ. Comparing with a reference liquid (water) gives the relative viscosity. In the clinic the Hess viscometer measures blood viscosity relative to water.", ru: "**Капиллярный вискозиметр** (Оствальда) основан на законе Пуазейля: время истечения одного и того же объёма через один капилляр пропорционально η/ρ. Сравнивая с эталонной жидкостью (водой), находят относительную вязкость. В клинике вискозиметр Гесса измеряет вязкость крови относительно воды." },
      { uz: "Qon qovushqoqligi me’yorda ≈ 4–5 mPa·s. Politsitemiya va suvsizlanishda u ortadi (tromb xavfi, yurak yuklamasi), kamqonlikda kamayadi (turbulentlik, yurak shovqinlari).", en: "Normal blood viscosity is ≈ 4–5 mPa·s. It rises in polycythaemia and dehydration (risk of thrombosis, load on the heart) and falls in anaemia (turbulence, heart murmurs).", ru: "Вязкость крови в норме ≈ 4–5 мПа·с. Она повышается при полицитемии и обезвоживании (риск тромбоза, нагрузка на сердце) и понижается при анемии (турбулентность, шумы)." },
    ],
    formulas: [
      { f: "F=\\eta\\,S\\,\\dfrac{dv}{dx}", note: { uz: "Nyuton formulasi", en: "Newton's formula", ru: "формула Ньютона" } },
      { f: "Q=\\dfrac{\\pi R^{4}\\Delta p}{8\\eta l},\\qquad X=\\dfrac{8\\eta l}{\\pi R^{4}}", note: { uz: "Puazeyl qonuni va gidravlik qarshilik", en: "Poiseuille's law and hydraulic resistance", ru: "закон Пуазейля и гидравлическое сопротивление" } },
      { f: "\\eta=\\eta_0\\,\\dfrac{\\rho\\,t}{\\rho_0\\,t_0}", note: { uz: "Ostvald viskozimetri: nisbiy usul", en: "Ostwald viscometer: relative method", ru: "вискозиметр Оствальда: относительный метод" } },
      { f: "Re=\\dfrac{\\rho v d}{\\eta}", note: { uz: "Reynolds soni; Re_kr ≈ 2000", en: "Reynolds number; Re_cr ≈ 2000", ru: "число Рейнольдса; Re_кр ≈ 2000" } },
    ],
    examples: [
      { q: { uz: "Ostvald viskozimetrida suv 40 s da (η₀ = 1,0 mPa·s, ρ₀ = 1000 kg/m³), eritma 52 s da oqib o‘tdi (ρ = 1030 kg/m³). Eritma qovushqoqligi qancha?", en: "In an Ostwald viscometer water flows in 40 s (η₀ = 1.0 mPa·s, ρ₀ = 1000 kg/m³) and a solution in 52 s (ρ = 1030 kg/m³). What is the solution's viscosity?", ru: "В вискозиметре Оствальда вода протекает за 40 с (η₀ = 1,0 мПа·с, ρ₀ = 1000 кг/м³), раствор — за 52 с (ρ = 1030 кг/м³). Какова вязкость раствора?" },
        sol: [{ uz: "η = 1,0 · (1030 · 52)/(1000 · 40) = 1,34 mPa·s.", en: "η = 1.0 · (1030 · 52)/(1000 · 40) = 1.34 mPa·s.", ru: "η = 1,0 · (1030 · 52)/(1000 · 40) = 1,34 мПа·с." }],
        ans: { uz: "≈ 1,34 mPa·s", en: "≈ 1.34 mPa·s", ru: "≈ 1,34 мПа·с" } },
      { q: { uz: "Ichki radiusi 0,2 mm, uzunligi 3 cm igna orqali suv (η = 1 mPa·s) 10 kPa bosim farqi bilan yuborilmoqda. Hajmiy oqim qancha?", en: "Water (η = 1 mPa·s) is pushed through a needle of inner radius 0.2 mm and length 3 cm with a pressure difference of 10 kPa. What is the flow rate?", ru: "Вода (η = 1 мПа·с) проталкивается через иглу внутренним радиусом 0,2 мм и длиной 3 см при разности давлений 10 кПа. Каков объёмный расход?" },
        sol: [{ uz: "R⁴ = (2·10⁻⁴)⁴ = 1,6·10⁻¹⁵ m⁴.", en: "R⁴ = (2·10⁻⁴)⁴ = 1.6·10⁻¹⁵ m⁴.", ru: "R⁴ = (2·10⁻⁴)⁴ = 1,6·10⁻¹⁵ м⁴." }, { uz: "Q = π · 1,6·10⁻¹⁵ · 10⁴ / (8 · 10⁻³ · 0,03) = 2,1·10⁻⁷ m³/s.", en: "Q = π · 1.6·10⁻¹⁵ · 10⁴ / (8 · 10⁻³ · 0.03) = 2.1·10⁻⁷ m³/s.", ru: "Q = π · 1,6·10⁻¹⁵ · 10⁴ / (8 · 10⁻³ · 0,03) = 2,1·10⁻⁷ м³/с." }],
        ans: { uz: "≈ 0,21 mL/s", en: "≈ 0.21 mL/s", ru: "≈ 0,21 мл/с" } },
      { q: { uz: "Aortada qon oqimi laminarmi? ρ = 1050 kg/m³, o‘rtacha v = 0,3 m/s, d = 2,5 cm, η = 4,5 mPa·s.", en: "Is blood flow in the aorta laminar? ρ = 1050 kg/m³, mean v = 0.3 m/s, d = 2.5 cm, η = 4.5 mPa·s.", ru: "Ламинарно ли течение крови в аорте? ρ = 1050 кг/м³, средняя v = 0,3 м/с, d = 2,5 см, η = 4,5 мПа·с." },
        sol: [{ uz: "Re = 1050 · 0,3 · 0,025 / 0,0045 ≈ 1750 < 2000.", en: "Re = 1050 · 0.3 · 0.025 / 0.0045 ≈ 1750 < 2000.", ru: "Re = 1050 · 0,3 · 0,025 / 0,0045 ≈ 1750 < 2000." }, { uz: "O‘rtacha tezlikda laminar, ammo sistola cho‘qqisida (v ≈ 1 m/s) chegaraga yetadi.", en: "Laminar at the mean velocity, but at peak systole (v ≈ 1 m/s) it reaches the limit.", ru: "При средней скорости ламинарно, но на пике систолы (v ≈ 1 м/с) достигает предела." }],
        ans: { uz: "Re ≈ 1750 — laminar", en: "Re ≈ 1750: laminar", ru: "Re ≈ 1750 — ламинарное" } },
    ],
    tips: [
      { uz: "Puazeyl formulasida radiusni metrda olib, to‘rtinchi darajaga ko‘tarishda xato qilmang: 0,2 mm = 2·10⁻⁴ m, R⁴ = 1,6·10⁻¹⁵ m⁴.", en: "In Poiseuille's formula take the radius in metres and be careful with the fourth power: 0.2 mm = 2·10⁻⁴ m, R⁴ = 1.6·10⁻¹⁵ m⁴.", ru: "В формуле Пуазейля берите радиус в метрах и аккуратно возводите в четвёртую степень: 0,2 мм = 2·10⁻⁴ м, R⁴ = 1,6·10⁻¹⁵ м⁴." },
      { uz: "1 mPa·s = 10⁻³ Pa·s = 1 sP (santipuaz).", en: "1 mPa·s = 10⁻³ Pa·s = 1 cP (centipoise).", ru: "1 мПа·с = 10⁻³ Па·с = 1 сП (сантипуаз)." },
      { uz: "Viskozimetrni o‘lchashlar orasida yaxshi yuving va harorat bir xil bo‘lsin: η haroratga kuchli bog‘liq.", en: "Rinse the viscometer between measurements and keep the temperature constant: η depends strongly on temperature.", ru: "Тщательно промывайте вискозиметр между измерениями и поддерживайте одну температуру: η сильно зависит от температуры." },
    ],
    tasks: [
      { q: { uz: "Gess viskozimetrida suv 5 bo‘lim, qon 1 bo‘lim siljidi. Qonning nisbiy qovushqoqligi?", en: "In a Hess viscometer water moves 5 divisions while blood moves 1. What is blood's relative viscosity?", ru: "В вискозиметре Гесса вода прошла 5 делений, кровь — 1. Какова относительная вязкость крови?" }, ans: { uz: "5", en: "5", ru: "5" } },
      { q: { uz: "Tomir radiusi 2 marta kamaysa, oqim (Δp o‘zgarmas) necha marta kamayadi?", en: "If a vessel radius halves at constant Δp, by what factor does the flow fall?", ru: "Во сколько раз уменьшится расход при уменьшении радиуса сосуда вдвое (Δp постоянно)?" }, ans: { uz: "16 marta", en: "16 times", ru: "в 16 раз" } },
      { q: { uz: "S = 100 cm² plastinka 1 mm qatlamli qon (η = 4 mPa·s) ustida 0,1 m/s tezlikda siljiydi. Ishqalanish kuchi?", en: "A plate of S = 100 cm² slides at 0.1 m/s over a 1 mm layer of blood (η = 4 mPa·s). What is the friction force?", ru: "Пластина S = 100 см² движется со скоростью 0,1 м/с по слою крови 1 мм (η = 4 мПа·с). Какова сила трения?" }, ans: { uz: "4·10⁻⁴ N", en: "4·10⁻⁴ N", ru: "4·10⁻⁴ Н" } },
      { q: { uz: "Qarshiligi X bo‘lgan ikkita bir xil tomir parallel ulangan. Umumiy qarshilik?", en: "Two identical vessels of resistance X are connected in parallel. What is the total resistance?", ru: "Два одинаковых сосуда сопротивлением X соединены параллельно. Каково общее сопротивление?" }, ans: { uz: "X/2", en: "X/2", ru: "X/2" } },
    ],
  });

  /* 4. Stoks usuli */
  B.am("A04", {
    title: { uz: "Suyuqlik qovushqoqligini Stoks usuli bilan aniqlash", en: "Determining viscosity by the Stokes method", ru: "Определение вязкости жидкости методом Стокса" },
    kind: h4, lectures: [lec(3)], source: src(4),
    aim: { uz: "Qovushoq muhitda sharchaning tekis tushishini tahlil qilish, Stoks kuchi orqali qovushqoqlikni hisoblash va eritrotsitlar cho‘kish tezligi (ECHT) bilan bog‘lash.", en: "Analyse the steady fall of a ball in a viscous medium, calculate viscosity via the Stokes force and connect it with the erythrocyte sedimentation rate (ESR).", ru: "Проанализировать равномерное падение шарика в вязкой среде, вычислить вязкость через силу Стокса и связать это с СОЭ (скоростью оседания эритроцитов)." },
    theory: [
      { uz: "Qovushoq suyuqlikda kichik tezlik bilan harakatlanayotgan sharchaga Stoks qarshilik kuchi ta’sir qiladi: F = 6πηrv. Sharcha tushganda unga og‘irlik, Arximed va Stoks kuchlari ta’sir qiladi; tezlik ortib, kuchlar muvozanatlashgach, harakat tekis bo‘ladi.", en: "A ball moving slowly in a viscous liquid feels the Stokes drag F = 6πηrv. A falling ball is acted on by gravity, buoyancy and Stokes drag; as speed grows the forces balance and the motion becomes uniform.", ru: "На шарик, медленно движущийся в вязкой жидкости, действует сила Стокса F = 6πηrv. При падении на шарик действуют сила тяжести, сила Архимеда и сила Стокса; по мере роста скорости силы уравновешиваются и движение становится равномерным." },
      { uz: "Tekis tushish tezligini o‘lchab, η topiladi. Usul faqat Re = ρ_s v d/η ≪ 1 bo‘lganda to‘g‘ri; tezlik idish markazida, belgilar orasida o‘lchanadi.", en: "Measuring the terminal speed gives η. The method is valid only for Re = ρ_l v d/η ≪ 1; the speed is measured in the middle of the vessel between marks.", ru: "Измерив скорость равномерного падения, находят η. Метод справедлив лишь при Re = ρж v d/η ≪ 1; скорость измеряют в середине сосуда между метками." },
      { uz: "ECHT (СОЭ) — eritrotsitlarning plazmada cho‘kishi; u ham Stoks qonuniga bo‘ysunadi va v ∝ r². Yallig‘lanishda eritrotsitlar agregatlanadi, samarali radius ortadi va ECHT keskin ko‘payadi.", en: "ESR is the sedimentation of red cells in plasma; it also obeys Stokes' law, so v ∝ r². In inflammation red cells aggregate, the effective radius grows and ESR rises sharply.", ru: "СОЭ — оседание эритроцитов в плазме; оно тоже подчиняется закону Стокса, v ∝ r². При воспалении эритроциты агрегируют, эффективный радиус растёт и СОЭ резко увеличивается." },
    ],
    formulas: [
      { f: "F_{S}=6\\pi\\eta r v", note: { uz: "Stoks kuchi", en: "Stokes drag", ru: "сила Стокса" } },
      { f: "\\tfrac43\\pi r^{3}\\rho g=\\tfrac43\\pi r^{3}\\rho_s g+6\\pi\\eta r v", note: { uz: "tekis tushish sharti", en: "condition for uniform fall", ru: "условие равномерного падения" } },
      { f: "\\eta=\\dfrac{2r^{2}g(\\rho-\\rho_s)}{9v},\\qquad v=\\dfrac{l}{t}", note: { uz: "ishchi formula", en: "working formula", ru: "рабочая формула" } },
    ],
    examples: [
      { q: { uz: "Diametri 2 mm qo‘rg‘oshin sharcha (ρ = 11 300 kg/m³) glitserinda (ρ_s = 1260 kg/m³) 10 cm ni 6,8 s da o‘tdi. η = ?", en: "A lead ball of diameter 2 mm (ρ = 11 300 kg/m³) falls 10 cm through glycerol (ρ_l = 1260 kg/m³) in 6.8 s. Find η.", ru: "Свинцовый шарик диаметром 2 мм (ρ = 11 300 кг/м³) проходит в глицерине (ρж = 1260 кг/м³) 10 см за 6,8 с. Найдите η." },
        sol: [{ uz: "v = 0,10/6,8 = 0,0147 m/s; r = 1·10⁻³ m.", en: "v = 0.10/6.8 = 0.0147 m/s; r = 1·10⁻³ m.", ru: "v = 0,10/6,8 = 0,0147 м/с; r = 1·10⁻³ м." }, { uz: "η = 2 · 10⁻⁶ · 9,81 · 10 040 / (9 · 0,0147) = 1,49 Pa·s.", en: "η = 2 · 10⁻⁶ · 9.81 · 10 040 / (9 · 0.0147) = 1.49 Pa·s.", ru: "η = 2 · 10⁻⁶ · 9,81 · 10 040 / (9 · 0,0147) = 1,49 Па·с." }, { uz: "Tekshiruv: Re = 1260 · 0,0147 · 0,002/1,49 ≈ 0,025 ≪ 1 — usul to‘g‘ri.", en: "Check: Re = 1260 · 0.0147 · 0.002/1.49 ≈ 0.025 ≪ 1, so the method is valid.", ru: "Проверка: Re = 1260 · 0,0147 · 0,002/1,49 ≈ 0,025 ≪ 1 — метод применим." }],
        ans: { uz: "η ≈ 1,5 Pa·s", en: "η ≈ 1.5 Pa·s", ru: "η ≈ 1,5 Па·с" } },
      { q: { uz: "Eritrotsitni radiusi 4 µm sharcha deb (ρ = 1100 kg/m³) plazmada (ρ_s = 1030 kg/m³, η = 1,2 mPa·s) cho‘kish tezligini mm/soat da toping.", en: "Treat a red cell as a sphere of radius 4 µm (ρ = 1100 kg/m³) in plasma (ρ_l = 1030 kg/m³, η = 1.2 mPa·s). Find its settling speed in mm/h.", ru: "Считая эритроцит шариком радиусом 4 мкм (ρ = 1100 кг/м³) в плазме (ρж = 1030 кг/м³, η = 1,2 мПа·с), найдите скорость оседания в мм/ч." },
        sol: [{ uz: "v = 2 · (4·10⁻⁶)² · 9,81 · 70 / (9 · 1,2·10⁻³) = 2,0·10⁻⁶ m/s.", en: "v = 2 · (4·10⁻⁶)² · 9.81 · 70 / (9 · 1.2·10⁻³) = 2.0·10⁻⁶ m/s.", ru: "v = 2 · (4·10⁻⁶)² · 9,81 · 70 / (9 · 1,2·10⁻³) = 2,0·10⁻⁶ м/с." }, { uz: "Bir soatda: 2,0·10⁻⁶ · 3600 = 7,3·10⁻³ m.", en: "In one hour: 2.0·10⁻⁶ · 3600 = 7.3·10⁻³ m.", ru: "За час: 2,0·10⁻⁶ · 3600 = 7,3·10⁻³ м." }],
        ans: { uz: "≈ 7 mm/soat — me’yordagi ECHT oralig‘ida", en: "≈ 7 mm/h, within the normal ESR range", ru: "≈ 7 мм/ч — в пределах нормы СОЭ" } },
    ],
    tips: [
      { uz: "Vaqtni yuqori belgi sharcha tezligi barqarorlashgandan keyin qo‘yilgan joydan o‘lchang.", en: "Start timing at a top mark placed where the ball has already reached steady speed.", ru: "Начинайте отсчёт времени с верхней метки, где скорость шарика уже установилась." },
      { uz: "Sharcha idish devoriga yaqin tushsa, qarshilik ortadi — uni o‘q bo‘ylab tushiring.", en: "A ball falling close to the wall feels extra drag, so drop it along the axis.", ru: "Шарик у стенки испытывает дополнительное сопротивление — опускайте его по оси сосуда." },
      { uz: "r — radius, d emas! Formulada r² bor, xato 4 marta xatolik beradi.", en: "r is the radius, not the diameter; with r² in the formula this mistake gives a factor of 4 error.", ru: "r — радиус, а не диаметр! В формуле r², ошибка даст расхождение в 4 раза." },
    ],
    tasks: [
      { q: { uz: "Po‘lat sharcha (r = 1,5 mm, ρ = 7800 kg/m³) kanakunjut moyida (ρ_s = 960 kg/m³, η = 0,99 Pa·s) qanday tezlik bilan tushadi?", en: "At what speed does a steel ball (r = 1.5 mm, ρ = 7800 kg/m³) fall in castor oil (ρ_l = 960 kg/m³, η = 0.99 Pa·s)?", ru: "С какой скоростью падает стальной шарик (r = 1,5 мм, ρ = 7800 кг/м³) в касторовом масле (ρж = 960 кг/м³, η = 0,99 Па·с)?" }, ans: { uz: "≈ 3,4 cm/s", en: "≈ 3.4 cm/s", ru: "≈ 3,4 см/с" } },
      { q: { uz: "Sharcha radiusi 2 marta ortsa, tekis tushish tezligi necha marta ortadi?", en: "If the ball radius doubles, by what factor does the terminal speed grow?", ru: "Во сколько раз возрастёт скорость равномерного падения при увеличении радиуса шарика вдвое?" }, ans: { uz: "4 marta", en: "4 times", ru: "в 4 раза" } },
      { q: { uz: "r = 1 mm sharcha η = 1 Pa·s suyuqlikda 1 cm/s tezlikda harakatlanmoqda. Stoks kuchi?", en: "A ball of r = 1 mm moves at 1 cm/s in a liquid with η = 1 Pa·s. Find the Stokes force.", ru: "Шарик r = 1 мм движется со скоростью 1 см/с в жидкости с η = 1 Па·с. Найдите силу Стокса." }, ans: { uz: "≈ 1,9·10⁻⁴ N", en: "≈ 1.9·10⁻⁴ N", ru: "≈ 1,9·10⁻⁴ Н" } },
      { q: { uz: "Agregatlar samarali radiusi bitta eritrotsitnikidan 3 marta katta. ECHT necha marta ortadi?", en: "Aggregates have an effective radius 3 times that of a single red cell. By what factor does ESR increase?", ru: "Эффективный радиус агрегатов в 3 раза больше, чем у одного эритроцита. Во сколько раз возрастёт СОЭ?" }, ans: { uz: "≈ 9 marta", en: "≈ 9 times", ru: "≈ в 9 раз" } },
    ],
  });

  /* 5. Sirt tarangligi */
  B.am("A05", {
    title: { uz: "Suyuqlik sirt taranglik koeffitsiyentini tomchilarning uzilish usuli bilan aniqlash", en: "Determining surface tension by the drop-separation method", ru: "Определение коэффициента поверхностного натяжения методом отрыва капель" },
    kind: h4, lectures: [lec(1), lec(3)], source: src(5),
    aim: { uz: "Sirt taranglik hodisasini, Laplas bosimini va sirt-faol moddalarning (surfaktant) organizmdagi rolini o‘rganish; σ ni tomchi usuli bilan aniqlash.", en: "Study surface tension, Laplace pressure and the role of surfactants in the body; measure σ by the drop method.", ru: "Изучить поверхностное натяжение, давление Лапласа и роль поверхностно-активных веществ (сурфактанта) в организме; определить σ методом капель." },
    theory: [
      { uz: "Suyuqlik sirtidagi molekulalarga ichkariga yo‘nalgan natijaviy kuch ta’sir qiladi, shuning uchun sirt qisqarishga intiladi. Sirt taranglik koeffitsiyenti σ = F/l = ΔE/ΔS; suv uchun 20 °C da 72,8 mN/m.", en: "Molecules at a liquid surface feel a net inward force, so the surface tends to shrink. The surface tension coefficient σ = F/l = ΔE/ΔS; for water at 20 °C it is 72.8 mN/m.", ru: "На молекулы поверхности жидкости действует результирующая сила, направленная внутрь, поэтому поверхность стремится сократиться. Коэффициент поверхностного натяжения σ = F/l = ΔE/ΔS; для воды при 20 °C он 72,8 мН/м." },
      { uz: "Tomchi pipetka uchidan uning og‘irligi bo‘yin aylanasi bo‘ylab ta’sir qiluvchi sirt taranglik kuchiga tenglashganda uziladi: mg = σπd. Nisbiy usulda bir xil hajmdagi tomchilar soni sanaladi: σ = σ₀n₀ρ/(nρ₀).", en: "A drop breaks off a pipette tip when its weight equals the surface tension force around the neck: mg = σπd. In the relative method the number of drops in the same volume is counted: σ = σ₀n₀ρ/(nρ₀).", ru: "Капля отрывается от кончика пипетки, когда её вес сравнивается с силой поверхностного натяжения по окружности шейки: mg = σπd. В относительном методе считают число капель одного и того же объёма: σ = σ₀n₀ρ/(nρ₀)." },
      { uz: "Egri sirt ostida qo‘shimcha (Laplas) bosim bor: sferik sirt uchun Δp = 2σ/r. Alveolalardagi surfaktant σ ni kamaytirib, nafas chiqarishda ularning yopishib qolishiga yo‘l qo‘ymaydi; chala tug‘ilgan chaqaloqlarda uning yetishmasligi nafas buzilishiga olib keladi. Tomirga tushgan havo pufakchalari Laplas bosimi tufayli emboliya keltiradi.", en: "There is extra (Laplace) pressure under a curved surface: for a sphere Δp = 2σ/r. Surfactant in the alveoli lowers σ and keeps them from collapsing on exhalation; its deficiency in premature babies causes respiratory distress. Air bubbles in a vessel cause embolism because of Laplace pressure.", ru: "Под искривлённой поверхностью есть добавочное (лапласово) давление: для сферы Δp = 2σ/r. Сурфактант в альвеолах снижает σ и не даёт им спадаться на выдохе; его недостаток у недоношенных детей вызывает дыхательные расстройства. Пузырьки воздуха в сосуде вызывают эмболию из-за давления Лапласа." },
    ],
    formulas: [
      { f: "\\sigma=\\dfrac{F}{l}=\\dfrac{\\Delta E}{\\Delta S}", note: { uz: "sirt taranglik koeffitsiyenti, N/m", en: "surface tension coefficient, N/m", ru: "коэффициент поверхностного натяжения, Н/м" } },
      { f: "mg=\\sigma\\pi d\\ \\Rightarrow\\ \\sigma=\\dfrac{mg}{\\pi d}", note: { uz: "tomchining uzilish sharti", en: "condition for a drop to break off", ru: "условие отрыва капли" } },
      { f: "\\sigma=\\sigma_0\\,\\dfrac{n_0\\,\\rho}{n\\,\\rho_0}", note: { uz: "nisbiy usul (tomchilar soni)", en: "relative method (number of drops)", ru: "относительный метод (число капель)" } },
      { f: "\\Delta p=\\dfrac{2\\sigma}{r},\\qquad h=\\dfrac{2\\sigma\\cos\\theta}{\\rho g r}", note: { uz: "Laplas bosimi va kapillyar ko‘tarilish (Jyuren)", en: "Laplace pressure and capillary rise (Jurin)", ru: "давление Лапласа и капиллярный подъём (Жюрен)" } },
    ],
    examples: [
      { q: { uz: "Pipetka uchi diametri 2,0 mm. 50 ta suv tomchisi massasi 2,30 g. σ = ?", en: "The pipette tip diameter is 2.0 mm. 50 drops of water weigh 2.30 g. Find σ.", ru: "Диаметр кончика пипетки 2,0 мм. Масса 50 капель воды 2,30 г. Найдите σ." },
        sol: [{ uz: "Bitta tomchi: m = 2,30/50 = 0,046 g = 4,6·10⁻⁵ kg.", en: "One drop: m = 2.30/50 = 0.046 g = 4.6·10⁻⁵ kg.", ru: "Одна капля: m = 2,30/50 = 0,046 г = 4,6·10⁻⁵ кг." }, { uz: "σ = 4,6·10⁻⁵ · 9,81 / (π · 2·10⁻³) = 0,072 N/m.", en: "σ = 4.6·10⁻⁵ · 9.81 / (π · 2·10⁻³) = 0.072 N/m.", ru: "σ = 4,6·10⁻⁵ · 9,81 / (π · 2·10⁻³) = 0,072 Н/м." }],
        ans: { uz: "≈ 72 mN/m", en: "≈ 72 mN/m", ru: "≈ 72 мН/м" } },
      { q: { uz: "Bir xil hajmda suvdan 50 ta, eritmadan 62 ta tomchi chiqdi (zichliklar teng). σ₀ = 72,8 mN/m. Eritma σ si?", en: "The same volume gave 50 drops of water and 62 drops of solution (equal densities). σ₀ = 72.8 mN/m. Find the solution's σ.", ru: "Из одного объёма получилось 50 капель воды и 62 капли раствора (плотности равны). σ₀ = 72,8 мН/м. Найдите σ раствора." },
        sol: [{ uz: "σ = 72,8 · 50/62 = 58,7 mN/m — eritmada sirt-faol modda bor.", en: "σ = 72.8 · 50/62 = 58.7 mN/m: the solution contains a surfactant.", ru: "σ = 72,8 · 50/62 = 58,7 мН/м — в растворе есть ПАВ." }],
        ans: { uz: "≈ 59 mN/m", en: "≈ 59 mN/m", ru: "≈ 59 мН/м" } },
      { q: { uz: "Radiusi 0,1 mm alveolada surfaktantsiz (σ = 0,05 N/m) va surfaktant bilan (σ = 0,005 N/m) Laplas bosimini solishtiring.", en: "Compare the Laplace pressure in an alveolus of radius 0.1 mm without surfactant (σ = 0.05 N/m) and with it (σ = 0.005 N/m).", ru: "Сравните давление Лапласа в альвеоле радиусом 0,1 мм без сурфактанта (σ = 0,05 Н/м) и с ним (σ = 0,005 Н/м)." },
        sol: [{ uz: "Δp₁ = 2 · 0,05/10⁻⁴ = 1000 Pa ≈ 7,5 mm Hg.", en: "Δp₁ = 2 · 0.05/10⁻⁴ = 1000 Pa ≈ 7.5 mm Hg.", ru: "Δp₁ = 2 · 0,05/10⁻⁴ = 1000 Па ≈ 7,5 мм рт. ст." }, { uz: "Δp₂ = 2 · 0,005/10⁻⁴ = 100 Pa — 10 marta kam, alveola yopishmaydi.", en: "Δp₂ = 2 · 0.005/10⁻⁴ = 100 Pa, ten times less, so the alveolus does not collapse.", ru: "Δp₂ = 2 · 0,005/10⁻⁴ = 100 Па — в 10 раз меньше, альвеола не спадается." }],
        ans: { uz: "1000 Pa va 100 Pa", en: "1000 Pa and 100 Pa", ru: "1000 Па и 100 Па" } },
    ],
    tips: [
      { uz: "Tomchilar sekin, bir tekisda tushsin — tez oqimda tomchi massasi kattalashadi.", en: "Let drops form slowly and evenly; with fast flow the drop mass increases.", ru: "Капли должны падать медленно и равномерно — при быстром истечении масса капли увеличивается." },
      { uz: "Pipetka uchi toza va yog‘sizlangan bo‘lishi shart: yog‘ izlari σ ni kamaytiradi.", en: "The pipette tip must be clean and degreased: traces of grease lower σ.", ru: "Кончик пипетки должен быть чистым и обезжиренным: следы жира снижают σ." },
      { uz: "Harorat ortsa σ kamayadi — o‘lchash haroratini yozib qo‘ying.", en: "σ falls as temperature rises, so record the temperature.", ru: "С ростом температуры σ уменьшается — записывайте температуру измерения." },
    ],
    tasks: [
      { q: { uz: "Radiusi 0,5 mm kapillyarda suv qanchaga ko‘tariladi (σ = 0,073 N/m, to‘liq ho‘llash)?", en: "How high does water rise in a capillary of radius 0.5 mm (σ = 0.073 N/m, complete wetting)?", ru: "На какую высоту поднимется вода в капилляре радиусом 0,5 мм (σ = 0,073 Н/м, полное смачивание)?" }, ans: { uz: "≈ 3,0 cm", en: "≈ 3.0 cm", ru: "≈ 3,0 см" } },
      { q: { uz: "Uchi diametri 1 mm pipetkadan uzilgan suv tomchisi massasi (σ = 0,073 N/m)?", en: "What is the mass of a water drop breaking off a 1 mm pipette tip (σ = 0.073 N/m)?", ru: "Какова масса капли воды, отрывающейся от пипетки диаметром 1 мм (σ = 0,073 Н/м)?" }, ans: { uz: "≈ 23 mg", en: "≈ 23 mg", ru: "≈ 23 мг" } },
      { q: { uz: "Suvdan 50 ta tomchi chiqqan hajmdan sovun eritmasidan (σ = 0,030 N/m, ρ ≈ ρ₀) nechta tomchi chiqadi?", en: "A volume gives 50 drops of water. How many drops of soap solution (σ = 0.030 N/m, ρ ≈ ρ₀) does it give?", ru: "Из объёма получается 50 капель воды. Сколько капель мыльного раствора (σ = 0,030 Н/м, ρ ≈ ρ₀) получится?" }, ans: { uz: "≈ 122", en: "≈ 122", ru: "≈ 122" } },
      { q: { uz: "Qondagi radiusi 1 µm havo pufakchasidagi qo‘shimcha bosim (σ = 0,05 N/m)?", en: "What is the excess pressure in an air bubble of radius 1 µm in blood (σ = 0.05 N/m)?", ru: "Каково добавочное давление в пузырьке воздуха радиусом 1 мкм в крови (σ = 0,05 Н/м)?" }, ans: { uz: "10⁵ Pa ≈ 1 atm", en: "10⁵ Pa ≈ 1 atm", ru: "10⁵ Па ≈ 1 атм" } },
    ],
  });

  /* 6. Termodinamika qonunlari, Kleman–Dezorm */
  B.am("A06", {
    title: { uz: "Termodinamika qonunlarining tirik organizmga qo‘llanilishi. Havo uchun Cp/Cv ni Kleman–Dezorm usuli bilan aniqlash", en: "Laws of thermodynamics in living organisms. Determining Cp/Cv of air by the Clément–Desormes method", ru: "Законы термодинамики в живых организмах. Определение Cp/Cv воздуха методом Клемана–Дезорма" },
    kind: h6, lectures: [lec(4)], source: src(6),
    aim: { uz: "Birinchi va ikkinchi qonunlarni organizm energetikasiga qo‘llash, adiabatik jarayonni o‘rganish va havoning adiabata ko‘rsatkichini o‘lchash.", en: "Apply the first and second laws to the energetics of the body, study the adiabatic process and measure the adiabatic index of air.", ru: "Применить первое и второе начала к энергетике организма, изучить адиабатный процесс и измерить показатель адиабаты воздуха." },
    theory: [
      { uz: "Birinchi qonun: Q = ΔU + A. Gaz uchun issiqlik sig‘imlari nisbati γ = Cp/Cv; ikki atomli gaz (havo) uchun γ = (i + 2)/i = 7/5 = 1,40.", en: "First law: Q = ΔU + A. For a gas the ratio of heat capacities is γ = Cp/Cv; for a diatomic gas (air) γ = (i + 2)/i = 7/5 = 1.40.", ru: "Первое начало: Q = ΔU + A. Для газа отношение теплоёмкостей γ = Cp/Cv; для двухатомного газа (воздуха) γ = (i + 2)/i = 7/5 = 1,40." },
      { uz: "**Kleman–Dezorm usuli.** Ballonga havo damlanadi, harorat tenglashgach manometrda h₁ farq qayd qilinadi. Klapan qisqa ochilib yopiladi — gaz adiabatik kengayadi va soviydi. Qayta isiganida bosim ortib, h₂ farq qayd qilinadi. Shunda γ = h₁/(h₁ − h₂).", en: "**Clément–Desormes method.** Air is pumped into a flask; after temperature equalises the manometer shows h₁. The valve is opened briefly and closed: the gas expands adiabatically and cools. As it warms again the pressure rises and the manometer shows h₂. Then γ = h₁/(h₁ − h₂).", ru: "**Метод Клемана–Дезорма.** В баллон накачивают воздух; после выравнивания температуры манометр показывает h₁. Клапан кратковременно открывают и закрывают — газ адиабатно расширяется и охлаждается. При последующем нагревании давление растёт, манометр показывает h₂. Тогда γ = h₁/(h₁ − h₂)." },
      { uz: "Organizm uchun energiya balansi: oziq energiyasi = issiqlik + ish + zaxira. Energiya sarfi kislorod iste’moli bo‘yicha (≈ 20 kJ/L) topiladi. Ikkinchi qonun: issiqlik issiq jismdan sovuqqa o‘tganda umumiy entropiya ortadi.", en: "Energy balance of the body: food energy = heat + work + stores. Expenditure is found from oxygen consumption (≈ 20 kJ/L). Second law: when heat flows from a hot body to a cold one, total entropy increases.", ru: "Энергетический баланс организма: энергия пищи = теплота + работа + запас. Расход энергии находят по потреблению кислорода (≈ 20 кДж/л). Второе начало: при переходе теплоты от горячего тела к холодному общая энтропия растёт." },
    ],
    formulas: [
      { f: "\\gamma=\\dfrac{C_p}{C_v}=\\dfrac{i+2}{i},\\qquad pV^{\\gamma}=\\text{const}", note: { uz: "adiabata ko‘rsatkichi va Puasson tenglamasi", en: "adiabatic index and Poisson's equation", ru: "показатель адиабаты и уравнение Пуассона" } },
      { f: "\\gamma=\\dfrac{h_1}{h_1-h_2}", note: { uz: "Kleman–Dezorm ishchi formulasi", en: "Clément–Desormes working formula", ru: "рабочая формула Клемана–Дезорма" } },
      { f: "P=q_{O_2}\\cdot\\dfrac{V_{O_2}}{t},\\qquad q_{O_2}\\approx 20\\ \\tfrac{\\text{kJ}}{\\text{L}}", note: { uz: "bilvosita kalorimetriya", en: "indirect calorimetry", ru: "непрямая калориметрия" } },
      { f: "\\Delta S=\\dfrac{Q}{T_2}-\\dfrac{Q}{T_1}>0\\quad (T_1>T_2)", note: { uz: "issiqlik uzatishda entropiya o‘zgarishi", en: "entropy change in heat transfer", ru: "изменение энтропии при теплопередаче" } },
    ],
    examples: [
      { q: { uz: "Tajribada h₁ = 22,0 cm, h₂ = 6,2 cm. γ ni toping va nazariy qiymat bilan solishtiring.", en: "In the experiment h₁ = 22.0 cm and h₂ = 6.2 cm. Find γ and compare with theory.", ru: "В опыте h₁ = 22,0 см, h₂ = 6,2 см. Найдите γ и сравните с теорией." },
        sol: [{ uz: "γ = 22,0/(22,0 − 6,2) = 22,0/15,8 = 1,39.", en: "γ = 22.0/(22.0 − 6.2) = 22.0/15.8 = 1.39.", ru: "γ = 22,0/(22,0 − 6,2) = 22,0/15,8 = 1,39." }, { uz: "Nazariy 1,40; farq ≈ 0,6 %.", en: "Theory gives 1.40; the difference is ≈ 0.6 %.", ru: "Теория даёт 1,40; расхождение ≈ 0,6 %." }],
        ans: { uz: "γ ≈ 1,39", en: "γ ≈ 1.39", ru: "γ ≈ 1,39" } },
      { q: { uz: "Tinch holatda odam daqiqasiga 0,25 L O₂ iste’mol qiladi. Asosiy almashinuv quvvati va sutkalik sarf qancha?", en: "At rest a person consumes 0.25 L of O₂ per minute. Find the basal metabolic power and daily expenditure.", ru: "В покое человек потребляет 0,25 л O₂ в минуту. Найдите мощность основного обмена и суточный расход." },
        sol: [{ uz: "P = 0,25 · 20,2·10³ / 60 ≈ 84 W.", en: "P = 0.25 · 20.2·10³ / 60 ≈ 84 W.", ru: "P = 0,25 · 20,2·10³ / 60 ≈ 84 Вт." }, { uz: "Sutkada: 0,25 · 1440 · 20,2 ≈ 7,3·10³ kJ ≈ 1740 kkal.", en: "Per day: 0.25 · 1440 · 20.2 ≈ 7.3·10³ kJ ≈ 1740 kcal.", ru: "За сутки: 0,25 · 1440 · 20,2 ≈ 7,3·10³ кДж ≈ 1740 ккал." }],
        ans: { uz: "≈ 84 W; ≈ 7,3 MJ", en: "≈ 84 W; ≈ 7.3 MJ", ru: "≈ 84 Вт; ≈ 7,3 МДж" } },
      { q: { uz: "Bir soat davomida 300 W issiqlikni faqat bug‘lanish bilan chiqarish uchun qancha ter bug‘lanishi kerak (r = 2,4 MJ/kg)?", en: "How much sweat must evaporate to remove 300 W for one hour by evaporation alone (r = 2.4 MJ/kg)?", ru: "Сколько пота должно испариться, чтобы за час отвести 300 Вт только испарением (r = 2,4 МДж/кг)?" },
        sol: [{ uz: "Q = 300 · 3600 = 1,08·10⁶ J; m = Q/r = 1,08·10⁶/2,4·10⁶ = 0,45 kg.", en: "Q = 300 · 3600 = 1.08·10⁶ J; m = Q/r = 1.08·10⁶/2.4·10⁶ = 0.45 kg.", ru: "Q = 300 · 3600 = 1,08·10⁶ Дж; m = Q/r = 1,08·10⁶/2,4·10⁶ = 0,45 кг." }],
        ans: { uz: "≈ 0,45 kg", en: "≈ 0.45 kg", ru: "≈ 0,45 кг" } },
      { q: { uz: "100 J issiqlik tanadan (310 K) havoga (293 K) o‘tdi. Umumiy entropiya o‘zgarishi?", en: "100 J of heat flows from the body (310 K) to the air (293 K). What is the total entropy change?", ru: "100 Дж теплоты переходит от тела (310 К) к воздуху (293 К). Каково общее изменение энтропии?" },
        sol: [{ uz: "ΔS = −100/310 + 100/293 = −0,3226 + 0,3413 = +0,019 J/K.", en: "ΔS = −100/310 + 100/293 = −0.3226 + 0.3413 = +0.019 J/K.", ru: "ΔS = −100/310 + 100/293 = −0,3226 + 0,3413 = +0,019 Дж/К." }],
        ans: { uz: "+0,019 J/K > 0", en: "+0.019 J/K > 0", ru: "+0,019 Дж/К > 0" } },
    ],
    tips: [
      { uz: "Klapanni juda qisqa (≈ 1 s) oching: uzoq ochiq tursa, jarayon adiabatik bo‘lmay qoladi va γ kamayib chiqadi.", en: "Open the valve very briefly (≈ 1 s): if it stays open too long the process is no longer adiabatic and γ comes out low.", ru: "Открывайте клапан очень кратко (≈ 1 с): при долгом открытии процесс перестаёт быть адиабатным и γ получается заниженным." },
      { uz: "h₂ ni harorat to‘liq tenglashgandan keyin (2–3 daqiqa) o‘qing.", en: "Read h₂ only after the temperature has fully equalised (2–3 min).", ru: "Снимайте h₂ только после полного выравнивания температуры (2–3 мин)." },
      { uz: "Kaloriya va joul: 1 kkal = 4,19 kJ.", en: "Calories and joules: 1 kcal = 4.19 kJ.", ru: "Калории и джоули: 1 ккал = 4,19 кДж." },
    ],
    tasks: [
      { q: { uz: "h₁ = 18 cm, h₂ = 5 cm. γ = ?", en: "h₁ = 18 cm, h₂ = 5 cm. Find γ.", ru: "h₁ = 18 см, h₂ = 5 см. Найдите γ." }, ans: { uz: "≈ 1,38", en: "≈ 1.38", ru: "≈ 1,38" } },
      { q: { uz: "70 kg odam 3 m balandlikka ko‘tarildi. Bajarilgan ish va mushak FIK 20 % bo‘lganda sarflangan energiya?", en: "A 70 kg person climbs 3 m. Find the work done and the energy spent at 20 % muscle efficiency.", ru: "Человек массой 70 кг поднялся на 3 м. Найдите работу и затраченную энергию при КПД мышц 20 %." }, ans: { uz: "≈ 2,1 kJ; ≈ 10 kJ", en: "≈ 2.1 kJ; ≈ 10 kJ", ru: "≈ 2,1 кДж; ≈ 10 кДж" } },
      { q: { uz: "Teri 33 °C, devorlar 20 °C, S = 1,8 m², ε = 0,98. Nurlanish orqali yo‘qotiladigan quvvat?", en: "Skin at 33 °C, walls at 20 °C, S = 1.8 m², ε = 0.98. What power is lost by radiation?", ru: "Кожа 33 °C, стены 20 °C, S = 1,8 м², ε = 0,98. Какая мощность теряется излучением?" }, ans: { uz: "≈ 140 W", en: "≈ 140 W", ru: "≈ 140 Вт" } },
      { q: { uz: "V(CO₂) = 0,20 L/min, V(O₂) = 0,25 L/min. Nafas koeffitsiyenti va asosan qaysi modda oksidlanmoqda?", en: "V(CO₂) = 0.20 L/min, V(O₂) = 0.25 L/min. What is the respiratory quotient and which nutrient is mainly being oxidised?", ru: "V(CO₂) = 0,20 л/мин, V(O₂) = 0,25 л/мин. Каков дыхательный коэффициент и что преимущественно окисляется?" }, ans: { uz: "RQ = 0,8 — aralash (oqsil/yog‘–uglevod)", en: "RQ = 0.8: a mixed diet (protein/fat–carbohydrate)", ru: "ДК = 0,8 — смешанное питание (белки/жиры–углеводы)" } },
    ],
  });
})(window.BIO);

/* ==== P07_11.js ==== */
/* Biofizika — amaliy mashg'ulotlar 7–11 (uch tilda) */
(function (B) {
  const { h4 } = B.amHours, lec = B.amLec, self = B.amSelf, src = B.amSrc;

  /* 7. O‘zgarmas tok o‘tkazuvchanligi, aeroionlar */
  B.am("A07", {
    title: { uz: "Biologik suyuqlik va to‘qimalarning o‘zgarmas tokdagi elektr o‘tkazuvchanligi. Aeroionlar va ularning davolovchi ta’siri", en: "DC conductivity of biological fluids and tissues. Air ions and their therapeutic effect", ru: "Электропроводность биологических жидкостей и тканей при постоянном токе. Аэроионы и их лечебное действие" },
    kind: h4, lectures: [self], source: src(7),
    aim: { uz: "To‘qimalarning solishtirma qarshiligi va o‘tkazuvchanligini, galvanizatsiya va elektroforez fizikasini hamda aeroionlarning ta’sirini o‘rganish.", en: "Study the resistivity and conductivity of tissues, the physics of galvanisation and electrophoresis, and the action of air ions.", ru: "Изучить удельное сопротивление и проводимость тканей, физику гальванизации и электрофореза, а также действие аэроионов." },
    theory: [
      { uz: "Biologik suyuqliklar — elektrolitlar: tokni Na⁺, K⁺, Cl⁻ kabi ionlar tashiydi. Solishtirma o‘tkazuvchanlik γ = qn(b₊ + b₋), bunda b — ionlar harakatchanligi. Om qonuni differensial ko‘rinishda: j = γE.", en: "Biological fluids are electrolytes: current is carried by ions such as Na⁺, K⁺ and Cl⁻. The conductivity is γ = qn(b₊ + b₋), where b is ion mobility. Ohm's law in differential form: j = γE.", ru: "Биологические жидкости — электролиты: ток переносят ионы Na⁺, K⁺, Cl⁻. Удельная проводимость γ = qn(b₊ + b₋), где b — подвижность ионов. Закон Ома в дифференциальной форме: j = γE." },
      { uz: "Solishtirma qarshilik (taxminan): orqa miya suyuqligi ≈ 0,55 Ω·m, qon ≈ 1,5 Ω·m, mushak ≈ 2 Ω·m, yog‘ ≈ 30 Ω·m, suyak ≈ 100 Ω·m va undan ko‘p, quruq teri ≈ 10⁵ Ω·m. Teri asosiy qarshilikni beradi; elektrodlar ostiga ho‘l prokladka qo‘yiladi. O‘zgarmas tokda to‘qimalarda **qutblanish** sodir bo‘ladi va tok vaqt o‘tishi bilan kamayadi.", en: "Approximate resistivities: cerebrospinal fluid ≈ 0.55 Ω·m, blood ≈ 1.5 Ω·m, muscle ≈ 2 Ω·m, fat ≈ 30 Ω·m, bone ≈ 100 Ω·m or more, dry skin ≈ 10⁵ Ω·m. Skin provides most of the resistance, so wet pads are placed under electrodes. With direct current tissues **polarise** and the current falls with time.", ru: "Удельное сопротивление (примерно): ликвор ≈ 0,55 Ом·м, кровь ≈ 1,5 Ом·м, мышца ≈ 2 Ом·м, жир ≈ 30 Ом·м, кость ≈ 100 Ом·м и более, сухая кожа ≈ 10⁵ Ом·м. Основное сопротивление создаёт кожа, поэтому под электроды кладут влажные прокладки. При постоянном токе в тканях возникает **поляризация**, и ток со временем уменьшается." },
      { uz: "**Galvanizatsiya** — kichik zichlikli (≤ 0,1 mA/cm²) o‘zgarmas tok bilan davolash; **elektroforez** — shu tok yordamida dori ionlarini teri orqali kiritish. **Aeroionlar** — havodagi zaryadlangan molekulalar klasterlari; toza havoda 1 cm³ da 1000–2000 ta. Yengil manfiy aeroionlar nafas yo‘llari va kayfiyatga ijobiy ta’sir qiladi deb hisoblanadi (aeroionoterapiya, Chijevskiy lyustrasi).", en: "**Galvanisation** is treatment with low-density direct current (≤ 0.1 mA/cm²); **electrophoresis** uses this current to drive drug ions through the skin. **Air ions** are charged molecular clusters in air; clean air contains 1000–2000 per cm³. Light negative air ions are thought to benefit the airways and mood (air-ion therapy, the Chizhevsky chandelier).", ru: "**Гальванизация** — лечение постоянным током малой плотности (≤ 0,1 мА/см²); **электрофорез** — введение ионов лекарства через кожу с помощью этого тока. **Аэроионы** — заряженные кластеры молекул в воздухе; в чистом воздухе их 1000–2000 в 1 см³. Лёгкие отрицательные аэроионы считаются полезными для дыхательных путей и самочувствия (аэроионотерапия, люстра Чижевского)." },
    ],
    formulas: [
      { f: "R=\\rho\\,\\dfrac{l}{S},\\qquad \\gamma=\\dfrac{1}{\\rho}", note: { uz: "qarshilik va o‘tkazuvchanlik", en: "resistance and conductivity", ru: "сопротивление и проводимость" } },
      { f: "j=\\dfrac{I}{S}=\\gamma E", note: { uz: "tok zichligi, Om qonuni", en: "current density, Ohm's law", ru: "плотность тока, закон Ома" } },
      { f: "\\gamma=q\\,n\\,(b_{+}+b_{-}),\\qquad v=bE", note: { uz: "elektrolit o‘tkazuvchanligi, ion dreyf tezligi", en: "electrolyte conductivity, ion drift speed", ru: "проводимость электролита, скорость дрейфа ионов" } },
      { f: "Q=I^{2}Rt,\\qquad q=It", note: { uz: "ajralgan issiqlik va o‘tgan zaryad", en: "heat released and charge passed", ru: "выделившаяся теплота и прошедший заряд" } },
    ],
    examples: [
      { q: { uz: "Uzunligi 10 cm, kesimi 1 cm² nayda qon (ρ = 1,5 Ω·m) ustuni qarshiligi?", en: "What is the resistance of a blood column (ρ = 1.5 Ω·m) 10 cm long with a 1 cm² cross-section?", ru: "Каково сопротивление столба крови (ρ = 1,5 Ом·м) длиной 10 см и сечением 1 см²?" },
        sol: [{ uz: "R = 1,5 · 0,1 / 10⁻⁴ = 1500 Ω.", en: "R = 1.5 · 0.1 / 10⁻⁴ = 1500 Ω.", ru: "R = 1,5 · 0,1 / 10⁻⁴ = 1500 Ом." }],
        ans: { uz: "1,5 kΩ", en: "1.5 kΩ", ru: "1,5 кОм" } },
      { q: { uz: "Galvanizatsiyada elektrod 10 × 10 cm, tok zichligi 0,05 mA/cm². Tok kuchi va 20 daqiqada o‘tgan zaryad?", en: "In galvanisation the electrode is 10 × 10 cm and the current density 0.05 mA/cm². Find the current and the charge passed in 20 min.", ru: "При гальванизации электрод 10 × 10 см, плотность тока 0,05 мА/см². Найдите силу тока и заряд, прошедший за 20 мин." },
        sol: [{ uz: "I = jS = 0,05 · 100 = 5 mA.", en: "I = jS = 0.05 · 100 = 5 mA.", ru: "I = jS = 0,05 · 100 = 5 мА." }, { uz: "q = It = 5·10⁻³ · 1200 = 6 C.", en: "q = It = 5·10⁻³ · 1200 = 6 C.", ru: "q = It = 5·10⁻³ · 1200 = 6 Кл." }],
        ans: { uz: "5 mA; 6 C", en: "5 mA; 6 C", ru: "5 мА; 6 Кл" } },
      { q: { uz: "Ion harakatchanligi b = 5·10⁻⁸ m²/(V·s), maydon E = 100 V/m. Elektroforezda ion 20 daqiqada qancha masofa bosadi?", en: "Ion mobility b = 5·10⁻⁸ m²/(V·s), field E = 100 V/m. How far does an ion travel in 20 min of electrophoresis?", ru: "Подвижность иона b = 5·10⁻⁸ м²/(В·с), поле E = 100 В/м. Какое расстояние пройдёт ион за 20 мин электрофореза?" },
        sol: [{ uz: "v = bE = 5·10⁻⁶ m/s; s = vt = 5·10⁻⁶ · 1200 = 6·10⁻³ m.", en: "v = bE = 5·10⁻⁶ m/s; s = vt = 5·10⁻⁶ · 1200 = 6·10⁻³ m.", ru: "v = bE = 5·10⁻⁶ м/с; s = vt = 5·10⁻⁶ · 1200 = 6·10⁻³ м." }],
        ans: { uz: "≈ 6 mm", en: "≈ 6 mm", ru: "≈ 6 мм" } },
      { q: { uz: "Xonada aeroionlar konsentratsiyasi 10⁴ cm⁻³. Odam daqiqasiga 8 L havo bilan nechta ion yutadi?", en: "The air-ion concentration in a room is 10⁴ cm⁻³. How many ions does a person inhale per minute with 8 L of air?", ru: "Концентрация аэроионов в комнате 10⁴ см⁻³. Сколько ионов вдыхает человек за минуту с 8 л воздуха?" },
        sol: [{ uz: "n = 10⁴ cm⁻³ = 10¹⁰ m⁻³; N = 10¹⁰ · 8·10⁻³ = 8·10⁷.", en: "n = 10⁴ cm⁻³ = 10¹⁰ m⁻³; N = 10¹⁰ · 8·10⁻³ = 8·10⁷.", ru: "n = 10⁴ см⁻³ = 10¹⁰ м⁻³; N = 10¹⁰ · 8·10⁻³ = 8·10⁷." }],
        ans: { uz: "8·10⁷ ion/min", en: "8·10⁷ ions/min", ru: "8·10⁷ ионов/мин" } },
    ],
    tips: [
      { uz: "cm² dan m² ga o‘tishda 10⁻⁴ ko‘paytuvchini unutmang.", en: "Remember the factor 10⁻⁴ when converting cm² to m².", ru: "Не забывайте множитель 10⁻⁴ при переходе от см² к м²." },
      { uz: "Elektrodlar ostidagi prokladka qalin va ho‘l bo‘lsin: elektroliz mahsulotlari teriga tegsa, kimyoviy kuyish bo‘ladi.", en: "Pads under the electrodes must be thick and wet: electrolysis products touching the skin cause chemical burns.", ru: "Прокладки под электродами должны быть толстыми и влажными: продукты электролиза вызывают химический ожог кожи." },
      { uz: "Dori ioni zaryadiga qarab elektrod tanlanadi: musbat ionlar anoddan (+), manfiylar katoddan (−) kiritiladi.", en: "Choose the electrode by the drug ion's charge: positive ions are introduced from the anode (+), negative ones from the cathode (−).", ru: "Электрод выбирают по заряду иона лекарства: положительные ионы вводят с анода (+), отрицательные — с катода (−)." },
    ],
    tasks: [
      { q: { uz: "Mushak (ρ = 2 Ω·m) bo‘lagi: l = 5 cm, S = 4 cm². Qarshiligi?", en: "A piece of muscle (ρ = 2 Ω·m) has l = 5 cm and S = 4 cm². Find its resistance.", ru: "Кусок мышцы (ρ = 2 Ом·м): l = 5 см, S = 4 см². Найдите сопротивление." }, ans: { uz: "250 Ω", en: "250 Ω", ru: "250 Ом" } },
      { q: { uz: "Yuzasi 200 cm² elektroddan 10 mA tok o‘tmoqda. Tok zichligi ruxsat etilgan chegaradami?", en: "A current of 10 mA flows through a 200 cm² electrode. Is the current density within the permitted limit?", ru: "Через электрод площадью 200 см² идёт ток 10 мА. В допустимых ли пределах плотность тока?" }, ans: { uz: "0,05 mA/cm² — ha", en: "0.05 mA/cm²: yes", ru: "0,05 мА/см² — да" } },
      { q: { uz: "5 mA tok 2 kΩ to‘qimadan 15 daqiqa o‘tdi. Ajralgan issiqlik?", en: "A 5 mA current passes through 2 kΩ of tissue for 15 min. How much heat is released?", ru: "Ток 5 мА проходит через ткань 2 кОм в течение 15 мин. Сколько выделилось теплоты?" }, ans: { uz: "45 J", en: "45 J", ru: "45 Дж" } },
      { q: { uz: "Qarshiligi 100 kΩ quruq teriga 50 V kuchlanish qo‘yildi. Tok kuchi? Ho‘l teri (1 kΩ) bilan-chi?", en: "50 V is applied across dry skin of 100 kΩ. What is the current? And with wet skin (1 kΩ)?", ru: "К сухой коже сопротивлением 100 кОм приложено 50 В. Каков ток? А для влажной кожи (1 кОм)?" }, ans: { uz: "0,5 mA; 50 mA — xavfli!", en: "0.5 mA; 50 mA, which is dangerous!", ru: "0,5 мА; 50 мА — опасно!" } },
    ],
  });

  /* 8. Termoparani darajalash */
  B.am("A08", {
    title: { uz: "Termoparani termometr sifatida darajalash", en: "Calibrating a thermocouple as a thermometer", ru: "Градуировка термопары как термометра" },
    kind: h4, lectures: [lec(4)], source: src(8),
    aim: { uz: "Termoelektrik hodisani o‘rganish, termoparaning darajalash grafigini qurish va uning yordamida noma’lum haroratni aniqlash; tibbiy termometriya bilan tanishish.", en: "Study the thermoelectric effect, build a thermocouple calibration graph and use it to find an unknown temperature; get to know medical thermometry.", ru: "Изучить термоэлектрическое явление, построить градуировочный график термопары и с его помощью определить неизвестную температуру; познакомиться с медицинской термометрией." },
    theory: [
      { uz: "Ikki turli metalldan yasalgan zanjirda kavsharlangan joylar turli haroratda bo‘lsa, termo-EYuK hosil bo‘ladi (Zeebek effekti). Kichik harorat oralig‘ida u harorat farqiga proporsional: E = α(T − T₀). Mis–konstantan juftligi uchun α ≈ 40 µV/K.", en: "In a circuit of two different metals, a thermo-emf appears when the junctions are at different temperatures (the Seebeck effect). Over a small range it is proportional to the temperature difference: E = α(T − T₀). For copper–constantan α ≈ 40 µV/K.", ru: "В цепи из двух разных металлов при разной температуре спаев возникает термо-ЭДС (эффект Зеебека). В небольшом интервале она пропорциональна разности температур: E = α(T − T₀). Для пары медь–константан α ≈ 40 мкВ/К." },
      { uz: "**Darajalash**: «sovuq» kavshar muzli suvda (0 °C), «issiq» kavshar suv bilan birga isitiladi; har bir haroratda EYuK o‘lchanadi va E(t) grafigi quriladi. To‘g‘ri chiziq og‘ishi α ni beradi. Keyin grafikdan foydalanib, istalgan EYuK bo‘yicha haroratni topish mumkin.", en: "**Calibration**: the cold junction is kept in ice water (0 °C) while the hot junction is heated with water; the emf is measured at each temperature and the E(t) graph is drawn. The slope of the straight line gives α. The graph then converts any emf into a temperature.", ru: "**Градуировка**: «холодный» спай держат в тающем льду (0 °C), «горячий» нагревают вместе с водой; при каждой температуре измеряют ЭДС и строят график E(t). Наклон прямой даёт α. Затем по графику любую ЭДС можно перевести в температуру." },
      { uz: "Termoparalar kichik o‘lchamli va inersiyasiz bo‘lgani uchun teri, to‘qima va qon tomirlari ichidagi haroratni o‘lchashda qo‘llanadi. Tibbiyotda qarshilik termometrlari R = R₀(1 + αt) va termistorlar ham keng ishlatiladi.", en: "Thermocouples are small and fast, so they are used to measure temperature of skin, tissue and even inside vessels. Medicine also widely uses resistance thermometers R = R₀(1 + αt) and thermistors.", ru: "Термопары малы и малоинерционны, поэтому их применяют для измерения температуры кожи, тканей и даже внутри сосудов. В медицине широко используют также термометры сопротивления R = R₀(1 + αt) и термисторы." },
    ],
    formulas: [
      { f: "E=\\alpha\\,(T-T_0)", note: { uz: "termo-EYuK; α — termoparaning sezgirligi", en: "thermo-emf; α is the thermocouple sensitivity", ru: "термо-ЭДС; α — чувствительность термопары" } },
      { f: "t=t_0+\\dfrac{E}{\\alpha}", note: { uz: "darajalangan termopara bo‘yicha harorat", en: "temperature from a calibrated thermocouple", ru: "температура по проградуированной термопаре" } },
      { f: "I=\\dfrac{E}{R_t+R_g}", note: { uz: "zanjirdagi tok (galvanometr bilan)", en: "current in the circuit (with a galvanometer)", ru: "ток в цепи (с гальванометром)" } },
      { f: "R=R_0(1+\\alpha t)", note: { uz: "metall qarshilik termometri; platina α = 3,85·10⁻³ K⁻¹", en: "metal resistance thermometer; platinum α = 3.85·10⁻³ K⁻¹", ru: "металлический термометр сопротивления; платина α = 3,85·10⁻³ К⁻¹" } },
    ],
    examples: [
      { q: { uz: "Darajalash: ΔT = 0; 20; 40; 60 K da E = 0; 0,82; 1,64; 2,47 mV. Noma’lum muhitda E = 1,52 mV (sovuq kavshar 0 °C). Harorat?", en: "Calibration: E = 0, 0.82, 1.64, 2.47 mV at ΔT = 0, 20, 40, 60 K. In an unknown medium E = 1.52 mV (cold junction at 0 °C). What is the temperature?", ru: "Градуировка: при ΔT = 0; 20; 40; 60 К E = 0; 0,82; 1,64; 2,47 мВ. В неизвестной среде E = 1,52 мВ (холодный спай 0 °C). Какова температура?" },
        sol: [{ uz: "Eng kichik kvadratlar: α = (4 · 230,2 − 120 · 4,93)/(4 · 5600 − 120²) = 0,0412 mV/K = 41 µV/K.", en: "Least squares: α = (4 · 230.2 − 120 · 4.93)/(4 · 5600 − 120²) = 0.0412 mV/K = 41 µV/K.", ru: "Метод наименьших квадратов: α = (4 · 230,2 − 120 · 4,93)/(4 · 5600 − 120²) = 0,0412 мВ/К = 41 мкВ/К." }, { uz: "ΔT = 1,52/0,0412 = 37,0 K ⇒ t = 37,0 °C.", en: "ΔT = 1.52/0.0412 = 37.0 K ⇒ t = 37.0 °C.", ru: "ΔT = 1,52/0,0412 = 37,0 К ⇒ t = 37,0 °C." }],
        ans: { uz: "≈ 37 °C", en: "≈ 37 °C", ru: "≈ 37 °C" } },
      { q: { uz: "Termopara qarshiligi 5 Ω, galvanometrniki 45 Ω, α = 41 µV/K. ΔT = 10 K da zanjirdagi tok?", en: "The thermocouple resistance is 5 Ω and the galvanometer's 45 Ω, α = 41 µV/K. What current flows at ΔT = 10 K?", ru: "Сопротивление термопары 5 Ом, гальванометра 45 Ом, α = 41 мкВ/К. Какой ток идёт при ΔT = 10 К?" },
        sol: [{ uz: "E = 41·10⁻⁶ · 10 = 0,41 mV; I = 0,41·10⁻³/50 = 8,2·10⁻⁶ A.", en: "E = 41·10⁻⁶ · 10 = 0.41 mV; I = 0.41·10⁻³/50 = 8.2·10⁻⁶ A.", ru: "E = 41·10⁻⁶ · 10 = 0,41 мВ; I = 0,41·10⁻³/50 = 8,2·10⁻⁶ А." }],
        ans: { uz: "≈ 8 µA", en: "≈ 8 µA", ru: "≈ 8 мкА" } },
      { q: { uz: "Platina termometr R₀ = 100 Ω. 37 °C da uning qarshiligi?", en: "A platinum thermometer has R₀ = 100 Ω. What is its resistance at 37 °C?", ru: "Платиновый термометр R₀ = 100 Ом. Каково его сопротивление при 37 °C?" },
        sol: [{ uz: "R = 100 · (1 + 3,85·10⁻³ · 37) = 114,2 Ω.", en: "R = 100 · (1 + 3.85·10⁻³ · 37) = 114.2 Ω.", ru: "R = 100 · (1 + 3,85·10⁻³ · 37) = 114,2 Ом." }],
        ans: { uz: "≈ 114 Ω", en: "≈ 114 Ω", ru: "≈ 114 Ом" } },
    ],
    tips: [
      { uz: "Sovuq kavsharni butun tajriba davomida muzli suvda saqlang — aks holda T₀ o‘zgarib, grafik siljiydi.", en: "Keep the cold junction in ice water throughout, otherwise T₀ drifts and the graph shifts.", ru: "Держите холодный спай в тающем льду весь опыт — иначе T₀ изменится и график сместится." },
      { uz: "Termometr va issiq kavsharni bir joyda tuting, suvni aralashtirib turing.", en: "Keep the thermometer next to the hot junction and stir the water.", ru: "Держите термометр рядом с горячим спаем и перемешивайте воду." },
      { uz: "Grafikni nuqtalar bo‘yicha emas, eng yaxshi to‘g‘ri chiziq bo‘yicha o‘tkazing.", en: "Draw the best-fit straight line, not a line through each point.", ru: "Проводите не ломаную по точкам, а наилучшую прямую." },
    ],
    tasks: [
      { q: { uz: "α = 40 µV/K, E = 1,40 mV, sovuq kavshar 20 °C. Issiq kavshar harorati?", en: "α = 40 µV/K, E = 1.40 mV, cold junction at 20 °C. What is the hot junction temperature?", ru: "α = 40 мкВ/К, E = 1,40 мВ, холодный спай при 20 °C. Какова температура горячего спая?" }, ans: { uz: "55 °C", en: "55 °C", ru: "55 °C" } },
      { q: { uz: "10 ta termopara ketma-ket (termobatareya), α = 40 µV/K, ΔT = 0,5 K. Umumiy EYuK?", en: "10 thermocouples in series (a thermopile), α = 40 µV/K, ΔT = 0.5 K. What is the total emf?", ru: "10 термопар последовательно (термобатарея), α = 40 мкВ/К, ΔT = 0,5 К. Какова общая ЭДС?" }, ans: { uz: "0,2 mV", en: "0.2 mV", ru: "0,2 мВ" } },
      { q: { uz: "Platina termometr (R₀ = 100 Ω) 112 Ω ko‘rsatdi. Harorat?", en: "A platinum thermometer (R₀ = 100 Ω) reads 112 Ω. What is the temperature?", ru: "Платиновый термометр (R₀ = 100 Ом) показывает 112 Ом. Какова температура?" }, ans: { uz: "≈ 31 °C", en: "≈ 31 °C", ru: "≈ 31 °C" } },
      { q: { uz: "0,1 K farqni sezish uchun (α = 40 µV/K) voltmetr qanday ajrata olishga ega bo‘lishi kerak?", en: "What resolution must a voltmeter have to detect a 0.1 K difference (α = 40 µV/K)?", ru: "Какое разрешение должен иметь вольтметр, чтобы заметить разницу 0,1 К (α = 40 мкВ/К)?" }, ans: { uz: "4 µV", en: "4 µV", ru: "4 мкВ" } },
    ],
  });

  /* 9. Biopotensiallar va elektrografiya */
  B.am("A09", {
    title: { uz: "Biopotensiallarni qayd qilish. Elektrografiyaning fizik asoslari", en: "Recording biopotentials. Physical basis of electrography", ru: "Регистрация биопотенциалов. Физические основы электрографии" },
    kind: h4, lectures: [self], source: src(9),
    aim: { uz: "Tinchlik va harakat potensiallarining kelib chiqishini, yurakning dipol modelini va EKG ni tahlil qilish asoslarini o‘rganish.", en: "Study the origin of resting and action potentials, the dipole model of the heart and the basics of ECG analysis.", ru: "Изучить происхождение потенциалов покоя и действия, дипольную модель сердца и основы анализа ЭКГ." },
    theory: [
      { uz: "Hujayra membranasi ikki tomonida ionlar konsentratsiyasi farq qiladi: ichkarida K⁺ ko‘p, tashqarida Na⁺ va Cl⁻ ko‘p. Tinch holatda membrana asosan K⁺ ni o‘tkazadi, shuning uchun ichki tomon manfiy zaryadlanadi: tinchlik potensiali ≈ −70…−90 mV. Bitta ion uchun muvozanat potensiali Nernst tenglamasi bilan, bir nechta ion uchun Goldman tenglamasi bilan hisoblanadi.", en: "Ion concentrations differ across the cell membrane: K⁺ is high inside, Na⁺ and Cl⁻ outside. At rest the membrane is mainly permeable to K⁺, so the inside becomes negative: the resting potential is ≈ −70…−90 mV. The equilibrium potential of one ion is given by the Nernst equation, of several ions by the Goldman equation.", ru: "Концентрации ионов по разные стороны мембраны различны: внутри много K⁺, снаружи — Na⁺ и Cl⁻. В покое мембрана проницаема в основном для K⁺, поэтому внутренняя сторона заряжается отрицательно: потенциал покоя ≈ −70…−90 мВ. Равновесный потенциал одного иона даёт уравнение Нернста, нескольких — уравнение Гольдмана." },
      { uz: "Qo‘zg‘alishda Na⁺ kanallari ochilib, ichki tomon qisqa vaqt musbat bo‘ladi (≈ +30 mV) — harakat potensiali. Yurak qo‘zg‘alganda u **tok dipoli** kabi ishlaydi; dipol momentining vektori sikl davomida aylanadi va tana sirtida potensiallar farqini hosil qiladi.", en: "On excitation Na⁺ channels open and the inside briefly becomes positive (≈ +30 mV): the action potential. When the heart is excited it acts like a **current dipole**; the dipole moment vector rotates during the cycle and creates potential differences on the body surface.", ru: "При возбуждении открываются Na⁺-каналы, и внутренняя сторона ненадолго становится положительной (≈ +30 мВ) — потенциал действия. Возбуждённое сердце работает как **токовый диполь**; вектор дипольного момента поворачивается в течение цикла и создаёт разность потенциалов на поверхности тела." },
      { uz: "Eyntxoven nazariyasi: elektrodlar (o‘ng qo‘l, chap qo‘l, chap oyoq) teng tomonli uchburchak uchlarida, yurak dipoli uning markazida. Standart ulanishlar: U_I, U_II, U_III va U_II = U_I + U_III. EKG tasmasi tezligi odatda 25 mm/s (1 mm = 0,04 s), kuchaytirish 10 mm/mV.", en: "Einthoven's theory: the electrodes (right arm, left arm, left leg) sit at the corners of an equilateral triangle with the heart dipole at its centre. Standard leads: U_I, U_II, U_III with U_II = U_I + U_III. ECG paper usually runs at 25 mm/s (1 mm = 0.04 s) with a gain of 10 mm/mV.", ru: "Теория Эйнтховена: электроды (правая рука, левая рука, левая нога) находятся в вершинах равностороннего треугольника, диполь сердца — в его центре. Стандартные отведения: U_I, U_II, U_III, причём U_II = U_I + U_III. Скорость ленты ЭКГ обычно 25 мм/с (1 мм = 0,04 с), усиление 10 мм/мВ." },
    ],
    formulas: [
      { f: "\\varphi_{in}-\\varphi_{out}=\\dfrac{RT}{zF}\\ln\\dfrac{c_{out}}{c_{in}}", note: { uz: "Nernst tenglamasi; 37 °C da RT/F = 26,7 mV", en: "Nernst equation; at 37 °C RT/F = 26.7 mV", ru: "уравнение Нернста; при 37 °C RT/F = 26,7 мВ" } },
      { f: "\\varphi_m=\\dfrac{RT}{F}\\ln\\dfrac{P_K[K]_o+P_{Na}[Na]_o+P_{Cl}[Cl]_i}{P_K[K]_i+P_{Na}[Na]_i+P_{Cl}[Cl]_o}", note: { uz: "Goldman–Xojkin–Kats tenglamasi", en: "Goldman–Hodgkin–Katz equation", ru: "уравнение Гольдмана–Ходжкина–Катца" } },
      { f: "U_{II}=U_I+U_{III},\\qquad \\tan\\alpha=\\dfrac{2U_{III}+U_I}{\\sqrt3\\,U_I}", note: { uz: "Eyntxoven qoidasi va elektr o‘qi burchagi", en: "Einthoven's rule and the electrical axis angle", ru: "правило Эйнтховена и угол электрической оси" } },
      { f: "\\text{HR}=\\dfrac{60}{RR},\\qquad RR=\\dfrac{l_{RR}}{v}", note: { uz: "yurak urish chastotasi (RR — s, v — mm/s)", en: "heart rate (RR in s, paper speed v in mm/s)", ru: "частота сердечных сокращений (RR — с, v — мм/с)" } },
    ],
    examples: [
      { q: { uz: "37 °C da K⁺ uchun muvozanat potensialini toping: [K]_in = 140 mmol/L, [K]_out = 4 mmol/L.", en: "Find the K⁺ equilibrium potential at 37 °C: [K]_in = 140 mmol/L, [K]_out = 4 mmol/L.", ru: "Найдите равновесный потенциал K⁺ при 37 °C: [K]внутр = 140 ммоль/л, [K]наруж = 4 ммоль/л." },
        sol: [{ uz: "RT/F = 8,314 · 310/96 485 = 0,0267 V.", en: "RT/F = 8.314 · 310/96 485 = 0.0267 V.", ru: "RT/F = 8,314 · 310/96 485 = 0,0267 В." }, { uz: "φ = 0,0267 · ln(4/140) = 0,0267 · (−3,56) = −0,095 V.", en: "φ = 0.0267 · ln(4/140) = 0.0267 · (−3.56) = −0.095 V.", ru: "φ = 0,0267 · ln(4/140) = 0,0267 · (−3,56) = −0,095 В." }],
        ans: { uz: "≈ −95 mV", en: "≈ −95 mV", ru: "≈ −95 мВ" } },
      { q: { uz: "Xuddi shunday Na⁺ uchun: [Na]_out = 145, [Na]_in = 12 mmol/L.", en: "Likewise for Na⁺: [Na]_out = 145, [Na]_in = 12 mmol/L.", ru: "Аналогично для Na⁺: [Na]наруж = 145, [Na]внутр = 12 ммоль/л." },
        sol: [{ uz: "φ = 26,7 · ln(145/12) = 26,7 · 2,49 = +67 mV — harakat potensiali cho‘qqisi shu tomonga intiladi.", en: "φ = 26.7 · ln(145/12) = 26.7 · 2.49 = +67 mV; the peak of the action potential tends towards this value.", ru: "φ = 26,7 · ln(145/12) = 26,7 · 2,49 = +67 мВ — к этому значению стремится пик потенциала действия." }],
        ans: { uz: "≈ +67 mV", en: "≈ +67 mV", ru: "≈ +67 мВ" } },
      { q: { uz: "EKG da (25 mm/s) qo‘shni R tishlar orasi 20 mm. Yurak urish chastotasi?", en: "On an ECG (25 mm/s) adjacent R waves are 20 mm apart. What is the heart rate?", ru: "На ЭКГ (25 мм/с) расстояние между соседними зубцами R равно 20 мм. Какова ЧСС?" },
        sol: [{ uz: "RR = 20/25 = 0,8 s; HR = 60/0,8 = 75 /min.", en: "RR = 20/25 = 0.8 s; HR = 60/0.8 = 75 /min.", ru: "RR = 20/25 = 0,8 с; ЧСС = 60/0,8 = 75 /мин." }],
        ans: { uz: "75 zarba/min", en: "75 beats/min", ru: "75 уд/мин" } },
      { q: { uz: "U_I = 0,6 mV, U_III = 0,5 mV. U_II va elektr o‘qi burchagini toping.", en: "U_I = 0.6 mV, U_III = 0.5 mV. Find U_II and the angle of the electrical axis.", ru: "U_I = 0,6 мВ, U_III = 0,5 мВ. Найдите U_II и угол электрической оси." },
        sol: [{ uz: "U_II = 0,6 + 0,5 = 1,1 mV.", en: "U_II = 0.6 + 0.5 = 1.1 mV.", ru: "U_II = 0,6 + 0,5 = 1,1 мВ." }, { uz: "tan α = (2 · 0,5 + 0,6)/(1,732 · 0,6) = 1,54 ⇒ α ≈ 57° — normal holat (30°–70°).", en: "tan α = (2 · 0.5 + 0.6)/(1.732 · 0.6) = 1.54 ⇒ α ≈ 57°, a normal axis (30°–70°).", ru: "tg α = (2 · 0,5 + 0,6)/(1,732 · 0,6) = 1,54 ⇒ α ≈ 57° — нормальное положение (30°–70°)." }],
        ans: { uz: "1,1 mV; ≈ 57°", en: "1.1 mV; ≈ 57°", ru: "1,1 мВ; ≈ 57°" } },
    ],
    tips: [
      { uz: "Nernst tenglamasida z ishorasini hisobga oling: Cl⁻ uchun z = −1.", en: "Mind the sign of z in the Nernst equation: z = −1 for Cl⁻.", ru: "Учитывайте знак z в уравнении Нернста: для Cl⁻ z = −1." },
      { uz: "EKG elektrodlari ostidagi terini spirt bilan artib, gel qo‘ying — kontakt qarshiligi va shovqin kamayadi.", en: "Wipe the skin under ECG electrodes with alcohol and apply gel to lower contact resistance and noise.", ru: "Протрите кожу под электродами ЭКГ спиртом и нанесите гель — уменьшатся сопротивление контакта и помехи." },
      { uz: "Tasma tezligini tekshiring: 50 mm/s da 1 mm = 0,02 s.", en: "Check the paper speed: at 50 mm/s 1 mm = 0.02 s.", ru: "Проверяйте скорость ленты: при 50 мм/с 1 мм = 0,02 с." },
    ],
    tasks: [
      { q: { uz: "Cl⁻ uchun muvozanat potensiali (37 °C): [Cl]_out = 110, [Cl]_in = 10 mmol/L.", en: "Equilibrium potential of Cl⁻ (37 °C): [Cl]_out = 110, [Cl]_in = 10 mmol/L.", ru: "Равновесный потенциал Cl⁻ (37 °C): [Cl]наруж = 110, [Cl]внутр = 10 ммоль/л." }, ans: { uz: "≈ −64 mV", en: "≈ −64 mV", ru: "≈ −64 мВ" } },
      { q: { uz: "25 mm/s da RR = 24 mm. Yurak urish chastotasi?", en: "At 25 mm/s RR = 24 mm. What is the heart rate?", ru: "При 25 мм/с RR = 24 мм. Какова ЧСС?" }, ans: { uz: "≈ 63 /min", en: "≈ 63 /min", ru: "≈ 63 /мин" } },
      { q: { uz: "R tish balandligi 1,2 mV, kuchaytirish 10 mm/mV. Tasmada necha mm?", en: "The R wave is 1.2 mV and the gain 10 mm/mV. How many mm is it on the paper?", ru: "Зубец R равен 1,2 мВ, усиление 10 мм/мВ. Сколько мм на ленте?" }, ans: { uz: "12 mm", en: "12 mm", ru: "12 мм" } },
      { q: { uz: "Agar yurak dipoli biror ulanish chizig‘iga perpendikulyar bo‘lsa, shu ulanishda signal qanday bo‘ladi?", en: "If the heart dipole is perpendicular to a lead line, what signal does that lead show?", ru: "Каким будет сигнал в отведении, если диполь сердца перпендикулярен его линии?" }, ans: { uz: "nolga teng (proyeksiya yo‘q)", en: "zero (no projection)", ru: "нулевым (нет проекции)" } },
    ],
  });

  /* 10. Difraksion panjara */
  B.am("A10", {
    title: { uz: "Yorug‘lik to‘lqin uzunligini difraksion panjara yordamida aniqlash", en: "Determining the wavelength of light with a diffraction grating", ru: "Определение длины световой волны с помощью дифракционной решётки" },
    kind: h4, lectures: [lec(5)], source: src(10),
    aim: { uz: "Difraksiya hodisasini o‘rganish, panjara tenglamasi yordamida to‘lqin uzunligini o‘lchash va spektral asboblarning ajrata olish qobiliyatini baholash.", en: "Study diffraction, measure wavelength with the grating equation and estimate the resolving power of spectral instruments.", ru: "Изучить дифракцию, измерить длину волны по уравнению решётки и оценить разрешающую способность спектральных приборов." },
    theory: [
      { uz: "Difraksion panjara — bir-biridan d masofada joylashgan ko‘p parallel tirqishlar. Har bir tirqishdan chiqqan to‘lqinlar qo‘shilib, faqat yo‘l farqi to‘lqin uzunliklarining butun soniga teng bo‘lgan yo‘nalishlarda kuchayadi: d sinφ = kλ.", en: "A diffraction grating is many parallel slits a distance d apart. Waves from the slits add and reinforce only where the path difference equals a whole number of wavelengths: d sinφ = kλ.", ru: "Дифракционная решётка — множество параллельных щелей на расстоянии d друг от друга. Волны от щелей складываются и усиливаются лишь там, где разность хода равна целому числу длин волн: d sinφ = kλ." },
      { uz: "Tajribada lazer nuri panjaradan o‘tib, undan L masofadagi ekranda maksimumlar hosil qiladi. Markaziy maksimumdan k-maksimumgacha bo‘lgan x masofani o‘lchab, tg φ = x/L topiladi. Panjara doimiysi d = 1/N, N — 1 mm dagi chiziqlar soni.", en: "In the experiment a laser beam passes the grating and forms maxima on a screen at distance L. Measuring the distance x from the central maximum to the k-th gives tan φ = x/L. The grating period is d = 1/N, where N is the number of lines per mm.", ru: "В опыте луч лазера проходит решётку и даёт максимумы на экране на расстоянии L. Измерив расстояние x от центрального до k-го максимума, находят tg φ = x/L. Период решётки d = 1/N, N — число штрихов на 1 мм." },
      { uz: "Panjaraning ajrata olish qobiliyati R = λ/Δλ = kN_umum (N_umum — yoritilgan chiziqlar soni). Spektroskopiya qon va to‘qimalar tarkibini, dori moddalarini tahlil qilishda ishlatiladi.", en: "The resolving power of a grating is R = λ/Δλ = kN_total (N_total is the number of illuminated lines). Spectroscopy is used to analyse blood and tissue composition and drugs.", ru: "Разрешающая способность решётки R = λ/Δλ = kN_общ (N_общ — число освещённых штрихов). Спектроскопию применяют для анализа состава крови, тканей и лекарственных веществ." },
    ],
    formulas: [
      { f: "d\\sin\\varphi=k\\lambda,\\qquad d=\\dfrac{1}{N}", note: { uz: "panjara tenglamasi", en: "grating equation", ru: "уравнение решётки" } },
      { f: "\\tan\\varphi=\\dfrac{x_k}{L},\\qquad \\lambda=\\dfrac{d\\sin\\varphi}{k}", note: { uz: "ishchi formula", en: "working formula", ru: "рабочая формула" } },
      { f: "k_{\\max}\\le\\dfrac{d}{\\lambda},\\qquad R=\\dfrac{\\lambda}{\\Delta\\lambda}=kN_{\\Sigma}", note: { uz: "eng katta tartib va ajrata olish qobiliyati", en: "highest order and resolving power", ru: "наибольший порядок и разрешающая способность" } },
    ],
    examples: [
      { q: { uz: "Panjarada 1 mm ga 100 chiziq. L = 1,00 m da birinchi tartibli dog‘lar markazdan 6,34 cm da. λ = ?", en: "The grating has 100 lines per mm. At L = 1.00 m the first-order spots are 6.34 cm from the centre. Find λ.", ru: "Решётка 100 штрихов на 1 мм. При L = 1,00 м пятна первого порядка находятся в 6,34 см от центра. Найдите λ." },
        sol: [{ uz: "d = 1/100 mm = 10 µm; tg φ = 0,0634 ⇒ φ = 3,63°, sin φ = 0,0633.", en: "d = 1/100 mm = 10 µm; tan φ = 0.0634 ⇒ φ = 3.63°, sin φ = 0.0633.", ru: "d = 1/100 мм = 10 мкм; tg φ = 0,0634 ⇒ φ = 3,63°, sin φ = 0,0633." }, { uz: "λ = 10·10⁻⁶ · 0,0633 = 633 nm — geliy-neon lazeri.", en: "λ = 10·10⁻⁶ · 0.0633 = 633 nm: a helium–neon laser.", ru: "λ = 10·10⁻⁶ · 0,0633 = 633 нм — гелий-неоновый лазер." }],
        ans: { uz: "≈ 633 nm", en: "≈ 633 nm", ru: "≈ 633 нм" } },
      { q: { uz: "Shu panjara va lazer uchun eng katta tartib?", en: "What is the highest order for the same grating and laser?", ru: "Каков наибольший порядок для той же решётки и лазера?" },
        sol: [{ uz: "k ≤ d/λ = 10·10⁻⁶/633·10⁻⁹ = 15,8 ⇒ k_max = 15.", en: "k ≤ d/λ = 10·10⁻⁶/633·10⁻⁹ = 15.8 ⇒ k_max = 15.", ru: "k ≤ d/λ = 10·10⁻⁶/633·10⁻⁹ = 15,8 ⇒ k_max = 15." }],
        ans: { uz: "15", en: "15", ru: "15" } },
      { q: { uz: "Natriy dubleti 589,0 va 589,6 nm ni 1-tartibda ajratish uchun nechta chiziq yoritilishi kerak?", en: "How many lines must be illuminated to resolve the sodium doublet 589.0 and 589.6 nm in first order?", ru: "Сколько штрихов нужно осветить, чтобы разрешить дублет натрия 589,0 и 589,6 нм в первом порядке?" },
        sol: [{ uz: "R = λ/Δλ = 589,3/0,6 ≈ 982 = 1 · N ⇒ N ≥ 982.", en: "R = λ/Δλ = 589.3/0.6 ≈ 982 = 1 · N ⇒ N ≥ 982.", ru: "R = λ/Δλ = 589,3/0,6 ≈ 982 = 1 · N ⇒ N ≥ 982." }],
        ans: { uz: "≈ 1000 chiziq", en: "≈ 1000 lines", ru: "≈ 1000 штрихов" } },
    ],
    tips: [
      { uz: "x ni chap va o‘ng maksimumlar orasidagi masofaning yarmi sifatida o‘lchang — markazni aniqlash xatosi yo‘qoladi.", en: "Measure x as half the distance between the left and right maxima; this removes the error in locating the centre.", ru: "Измеряйте x как половину расстояния между левым и правым максимумами — так исключается ошибка определения центра." },
      { uz: "Lazer nuriga to‘g‘ridan-to‘g‘ri qaramang!", en: "Never look straight into the laser beam!", ru: "Не смотрите прямо в луч лазера!" },
      { uz: "Kichik burchaklarda sin φ ≈ tg φ, lekin katta tartiblarda aniq formuladan foydalaning.", en: "For small angles sin φ ≈ tan φ, but use the exact formula for high orders.", ru: "При малых углах sin φ ≈ tg φ, но для высоких порядков пользуйтесь точной формулой." },
    ],
    tasks: [
      { q: { uz: "200 chiziq/mm panjara, λ = 550 nm. Birinchi tartib burchagi?", en: "A 200 lines/mm grating, λ = 550 nm. What is the first-order angle?", ru: "Решётка 200 штрихов/мм, λ = 550 нм. Каков угол первого порядка?" }, ans: { uz: "≈ 6,3°", en: "≈ 6.3°", ru: "≈ 6,3°" } },
      { q: { uz: "Yashil lazer 532 nm, d = 10 µm, L = 50 cm. Birinchi maksimum markazdan qancha uzoqda?", en: "A green laser at 532 nm, d = 10 µm, L = 50 cm. How far from the centre is the first maximum?", ru: "Зелёный лазер 532 нм, d = 10 мкм, L = 50 см. На каком расстоянии от центра первый максимум?" }, ans: { uz: "≈ 2,7 cm", en: "≈ 2.7 cm", ru: "≈ 2,7 см" } },
      { q: { uz: "500 chiziq/mm panjara va 650 nm uchun eng katta tartib?", en: "What is the highest order for a 500 lines/mm grating and 650 nm?", ru: "Каков наибольший порядок для решётки 500 штрихов/мм и 650 нм?" }, ans: { uz: "3", en: "3", ru: "3" } },
      { q: { uz: "d = 10 µm panjarada ikkinchi tartib 7,0° da. λ = ?", en: "With d = 10 µm the second order is at 7.0°. Find λ.", ru: "Для решётки d = 10 мкм второй порядок под углом 7,0°. Найдите λ." }, ans: { uz: "≈ 609 nm", en: "≈ 609 nm", ru: "≈ 609 нм" } },
    ],
  });

  /* 11. Fotoelektrokolorimetr */
  B.am("A11", {
    title: { uz: "Eritmalarning optik zichligi va o‘tkazish koeffitsiyentini fotoelektrokolorimetr yordamida aniqlash", en: "Determining the optical density and transmittance of solutions with a photoelectrocolorimeter", ru: "Определение оптической плотности и коэффициента пропускания растворов с помощью фотоэлектроколориметра" },
    kind: h4, lectures: [lec(5)], source: src(11),
    aim: { uz: "Buger–Lambert–Ber qonunini o‘rganish, fotoelektrokolorimetrda o‘lchash, darajalash grafigini qurish va noma’lum konsentratsiyani topish.", en: "Study the Bouguer–Lambert–Beer law, measure with a photoelectrocolorimeter, build a calibration graph and find an unknown concentration.", ru: "Изучить закон Бугера–Ламберта–Бера, провести измерения на фотоэлектроколориметре, построить градуировочный график и найти неизвестную концентрацию." },
    theory: [
      { uz: "Eritmadan o‘tgan yorug‘lik intensivligi I = I₀·10^(−εcl). O‘tkazish koeffitsiyenti T = I/I₀ (ko‘pincha % da), optik zichlik D = lg(1/T) = εcl. D konsentratsiyaga to‘g‘ri proporsional — bu kolorimetriyaning asosi.", en: "Light leaving a solution has intensity I = I₀·10^(−εcl). Transmittance T = I/I₀ (often in %), optical density D = lg(1/T) = εcl. D is directly proportional to concentration, which is the basis of colorimetry.", ru: "Интенсивность света после раствора I = I₀·10^(−εcl). Коэффициент пропускания T = I/I₀ (часто в %), оптическая плотность D = lg(1/T) = εcl. D прямо пропорциональна концентрации — на этом основана колориметрия." },
      { uz: "**FEK** tuzilishi: yorug‘lik manbai → yorug‘lik filtri → kyuveta → fotoelement → o‘lchov asbobi. Filtr modda eng kuchli yutadigan to‘lqin uzunligiga (eritma rangiga qo‘shimcha rang) moslab tanlanadi. Avval erituvchi bilan nol sozlanadi (T = 100 %).", en: "A **photoelectrocolorimeter** consists of a light source → colour filter → cuvette → photocell → meter. The filter is chosen at the wavelength the substance absorbs most strongly (the colour complementary to the solution's). First the instrument is zeroed with the pure solvent (T = 100 %).", ru: "Устройство **ФЭК**: источник света → светофильтр → кювета → фотоэлемент → измерительный прибор. Светофильтр выбирают по длине волны наибольшего поглощения вещества (цвет, дополнительный к цвету раствора). Сначала прибор настраивают по растворителю (T = 100 %)." },
      { uz: "Klinikada FEK gemoglobin (gemiglobintsianid usuli, 540 nm), bilirubin, glyukoza, xolesterin va boshqalarni aniqlashda qo‘llanadi. Ma’lum konsentratsiyali standart eritmalar bo‘yicha darajalash grafigi D(c) quriladi.", en: "In the clinic the instrument measures haemoglobin (the haemiglobincyanide method at 540 nm), bilirubin, glucose, cholesterol and more. A calibration graph D(c) is built from standard solutions of known concentration.", ru: "В клинике ФЭК используют для определения гемоглобина (гемиглобинцианидный метод, 540 нм), билирубина, глюкозы, холестерина и др. По стандартным растворам известной концентрации строят градуировочный график D(c)." },
    ],
    formulas: [
      { f: "T=\\dfrac{I}{I_0},\\qquad D=\\lg\\dfrac{I_0}{I}=-\\lg T", note: { uz: "o‘tkazish koeffitsiyenti va optik zichlik", en: "transmittance and optical density", ru: "коэффициент пропускания и оптическая плотность" } },
      { f: "D=\\varepsilon\\,c\\,l", note: { uz: "Ber qonuni; ε — molyar yutilish koeffitsiyenti", en: "Beer's law; ε is the molar absorption coefficient", ru: "закон Бера; ε — молярный коэффициент поглощения" } },
      { f: "c_x=c_{st}\\,\\dfrac{D_x}{D_{st}}", note: { uz: "standart bilan solishtirish usuli", en: "comparison with a standard", ru: "метод сравнения со стандартом" } },
    ],
    examples: [
      { q: { uz: "Eritmaning o‘tkazish koeffitsiyenti 25 %. Optik zichligi?", en: "A solution transmits 25 %. What is its optical density?", ru: "Коэффициент пропускания раствора 25 %. Какова оптическая плотность?" },
        sol: [{ uz: "D = lg(1/0,25) = lg 4 = 0,602.", en: "D = lg(1/0.25) = lg 4 = 0.602.", ru: "D = lg(1/0,25) = lg 4 = 0,602." }],
        ans: { uz: "D ≈ 0,60", en: "D ≈ 0.60", ru: "D ≈ 0,60" } },
      { q: { uz: "Standart (c = 2,0 mmol/L) uchun D = 0,40, namuna uchun D = 0,58. Namuna konsentratsiyasi?", en: "A standard (c = 2.0 mmol/L) gives D = 0.40 and the sample D = 0.58. What is the sample concentration?", ru: "Для стандарта (c = 2,0 ммоль/л) D = 0,40, для образца D = 0,58. Какова концентрация образца?" },
        sol: [{ uz: "c = 2,0 · 0,58/0,40 = 2,9 mmol/L.", en: "c = 2.0 · 0.58/0.40 = 2.9 mmol/L.", ru: "c = 2,0 · 0,58/0,40 = 2,9 ммоль/л." }],
        ans: { uz: "2,9 mmol/L", en: "2.9 mmol/L", ru: "2,9 ммоль/л" } },
      { q: { uz: "Gemoglobin: qon 251 marta suyultirilgan, l = 1 cm, 540 nm da D = 0,40, ε = 11,0 L/(mmol·cm), M = 16 114 g/mol (gem hisobida). Hb konsentratsiyasi?", en: "Haemoglobin: blood diluted 251 times, l = 1 cm, D = 0.40 at 540 nm, ε = 11.0 L/(mmol·cm), M = 16 114 g/mol (per haem). Find the Hb concentration.", ru: "Гемоглобин: кровь разведена в 251 раз, l = 1 см, D = 0,40 при 540 нм, ε = 11,0 л/(ммоль·см), M = 16 114 г/моль (на гем). Найдите концентрацию Hb." },
        sol: [{ uz: "Suyultirilgan eritmada c = D/(εl) = 0,40/11,0 = 0,0364 mmol/L.", en: "In the diluted solution c = D/(εl) = 0.40/11.0 = 0.0364 mmol/L.", ru: "В разведённом растворе c = D/(εl) = 0,40/11,0 = 0,0364 ммоль/л." }, { uz: "Qonda: 0,0364 · 251 = 9,13 mmol/L; Hb = 9,13 · 16,114 = 147 g/L.", en: "In blood: 0.0364 · 251 = 9.13 mmol/L; Hb = 9.13 · 16.114 = 147 g/L.", ru: "В крови: 0,0364 · 251 = 9,13 ммоль/л; Hb = 9,13 · 16,114 = 147 г/л." }],
        ans: { uz: "≈ 147 g/L — me’yorda", en: "≈ 147 g/L, within the normal range", ru: "≈ 147 г/л — норма" } },
    ],
    tips: [
      { uz: "Kyuveta devorlarini barmoq bilan ushlamang va pufakchalar qolmasin.", en: "Do not touch the cuvette walls with your fingers and make sure no bubbles remain.", ru: "Не касайтесь пальцами рабочих стенок кюветы и следите, чтобы не было пузырьков." },
      { uz: "Eng aniq o‘lchash D ≈ 0,2–0,8 oralig‘ida; zich eritmani suyultiring yoki ingichkaroq kyuveta oling.", en: "Measurements are most accurate for D ≈ 0.2–0.8; dilute a dense solution or use a thinner cuvette.", ru: "Наиболее точны измерения при D ≈ 0,2–0,8; густой раствор разбавьте или возьмите более тонкую кювету." },
      { uz: "Har bir filtr almashtirilganda asbobni erituvchi bo‘yicha qaytadan nolga sozlang.", en: "Re-zero the instrument with the solvent each time you change the filter.", ru: "При каждой смене светофильтра заново настраивайте прибор по растворителю." },
    ],
    tasks: [
      { q: { uz: "D = 1 va D = 2 ga qanday T mos keladi?", en: "What transmittance corresponds to D = 1 and to D = 2?", ru: "Какой коэффициент пропускания соответствует D = 1 и D = 2?" }, ans: { uz: "10 % va 1 %", en: "10 % and 1 %", ru: "10 % и 1 %" } },
      { q: { uz: "l = 1 cm da T = 40 %. Shu eritma l = 3 cm kyuvetada qanday T beradi?", en: "T = 40 % at l = 1 cm. What T does the same solution give in a 3 cm cuvette?", ru: "При l = 1 см T = 40 %. Какой T даст тот же раствор в кювете 3 см?" }, ans: { uz: "≈ 6,4 %", en: "≈ 6.4 %", ru: "≈ 6,4 %" } },
      { q: { uz: "Standart 5,0 mg/dL uchun D = 0,25; namuna D = 0,33. Namuna konsentratsiyasi?", en: "A 5.0 mg/dL standard gives D = 0.25; the sample gives D = 0.33. Find the sample concentration.", ru: "Для стандарта 5,0 мг/дл D = 0,25; для образца D = 0,33. Найдите концентрацию образца." }, ans: { uz: "6,6 mg/dL", en: "6.6 mg/dL", ru: "6,6 мг/дл" } },
      { q: { uz: "ε = 2,0·10⁴ L/(mol·cm), c = 2,0·10⁻⁵ mol/L, l = 1 cm. D va T?", en: "ε = 2.0·10⁴ L/(mol·cm), c = 2.0·10⁻⁵ mol/L, l = 1 cm. Find D and T.", ru: "ε = 2,0·10⁴ л/(моль·см), c = 2,0·10⁻⁵ моль/л, l = 1 см. Найдите D и T." }, ans: { uz: "D = 0,40; T ≈ 40 %", en: "D = 0.40; T ≈ 40 %", ru: "D = 0,40; T ≈ 40 %" } },
    ],
  });
})(window.BIO);

