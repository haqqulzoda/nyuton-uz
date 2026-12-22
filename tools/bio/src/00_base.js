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
  /* chuqurlashtirish: to‘liq ma’ruza matni (n), ta’rif/qonun/qoida (d), formulalar zanjiri (e), rasm (a), yangi slaydlar (add) */
  B.deep = (k, arr) => {
    const L = B.LECTURES[k]; if (!L) throw new Error("deep: " + k);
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
