/* Molekulyar fizika — laboratoriya ishlari 6–10 */
(function (M) {
  const L3 = M.L3, TAU = Math.PI * 2, line = M.labLine;

  /* ============ 6. Kapillyar viskozimetr ============ */
  M.lab("L06", {
    title: ["Suyuqlik qovushqoqligini kapillyar viskozimetr (Ostvald) yordamida aniqlash", "Determining the viscosity of a liquid with a capillary (Ostwald) viscometer", "Определение вязкости жидкости капиллярным вискозиметром (Оствальда)"],
    aim: ["Suyuqlik qovushqoqligini suvga nisbatan o‘lchash va uning haroratga bog‘liqligini o‘rganish.", "Measure the viscosity of liquids relative to water and study its temperature dependence.", "Измерить вязкость жидкостей относительно воды и изучить её зависимость от температуры."],
    virtual: ["Termostatdagi Ostvald viskozimetrida suyuqlik yuqori belgidan pastki belgigacha oqib tushish vaqti o‘lchanadi. Avval suv, so‘ng tekshiriladigan suyuqlik uchun bir xil haroratda o‘lchang.", "In an Ostwald viscometer inside a thermostat, the time for the liquid to flow from the upper to the lower mark is measured. Measure water first, then the test liquid, at the same temperature.", "В вискозиметре Оствальда в термостате измеряется время протекания жидкости от верхней до нижней метки. Сначала измерьте воду, затем исследуемую жидкость при той же температуре."],
    equipment: [["Ostvald viskozimetri", "Suvli termostat", "Sekundomer, rezina nok", "Distillangan suv va tekshiriladigan suyuqliklar"], ["Ostwald viscometer", "Water thermostat", "Stopwatch, rubber bulb", "Distilled water and test liquids"], ["Вискозиметр Оствальда", "Водяной термостат", "Секундомер, резиновая груша", "Дистиллированная вода и исследуемые жидкости"]],
    theory: [["Puazeyl formulasiga ko‘ra kapillyardan o‘tgan hajm V = πr⁴Δp·t/(8ηl). Bir xil hajm uchun oqish vaqti t ~ η/ρ.", "Shuning uchun bir asbobda suv (η₀, ρ₀, t₀) bilan solishtirib: η = η₀·ρt/(ρ₀t₀). Asbob doimiylarini bilish shart emas.", "Suyuqliklarda molekulalar «o‘tirgan joyidan» sakrab o‘tishi uchun energiya kerak, shuning uchun η = A·e^(E/(RT)) — harorat ortsa qovushqoqlik tez kamayadi."], ["By Poiseuille's formula the volume through a capillary is V = πr⁴Δp·t/(8ηl). For the same volume the flow time t ~ η/ρ.", "So, comparing with water (η₀, ρ₀, t₀) in the same instrument: η = η₀·ρt/(ρ₀t₀). The instrument constants need not be known.", "In liquids a molecule needs energy to jump from its settled position, so η = A·e^(E/(RT)): viscosity falls rapidly as temperature rises."], ["По формуле Пуазейля объём через капилляр V = πr⁴Δp·t/(8ηl). Для одного и того же объёма время истечения t ~ η/ρ.", "Поэтому, сравнивая с водой (η₀, ρ₀, t₀) в том же приборе: η = η₀·ρt/(ρ₀t₀). Постоянные прибора знать не нужно.", "В жидкостях молекуле нужна энергия, чтобы перескочить из «осёдлого» положения, поэтому η = A·e^(E/(RT)) — вязкость быстро падает с ростом температуры."]],
    formulas: [
      { tex: "\\eta=\\eta_0\\,\\dfrac{\\rho\\,t}{\\rho_0\\,t_0}", note: ["nisbiy usul", "relative method", "относительный метод"] },
      { tex: "\\eta=A\\,e^{E/(RT)}", note: ["haroratga bog‘liqlik", "temperature dependence", "зависимость от температуры"] },
    ],
    procedure: [["Termostat haroratini o‘rnating.", "Suvni tanlab oqish vaqtini 3 marta o‘lchang (t₀).", "Tekshiriladigan suyuqlikni tanlab t ni 3 marta o‘lchang.", "Boshqa haroratlarda takrorlang va η(T) grafigini tahlil qiling."], ["Set the thermostat temperature.", "Choose water and measure the flow time 3 times (t₀).", "Choose the test liquid and measure t 3 times.", "Repeat at other temperatures and analyse the η(T) graph."], ["Установите температуру термостата.", "Выберите воду и измерьте время истечения 3 раза (t₀).", "Выберите исследуемую жидкость и измерьте t 3 раза.", "Повторите при других температурах и проанализируйте график η(T)."]],
    questions: [["Nisbiy usulning afzalligi nimada?", "Nima uchun termostat zarur?", "Gaz va suyuqlik qovushqoqligi haroratga qanday bog‘liq va nima uchun?", "Oqim laminar bo‘lishi uchun qanday shart kerak?"], ["What is the advantage of the relative method?", "Why is a thermostat needed?", "How do the viscosities of gases and liquids depend on temperature, and why?", "What condition must hold for the flow to be laminar?"], ["В чём преимущество относительного метода?", "Зачем нужен термостат?", "Как вязкость газов и жидкостей зависит от температуры и почему?", "Какое условие необходимо для ламинарности течения?"]],
    safety: ["Suyuqlikni og‘iz bilan so‘rmang — faqat rezina nokdan foydalaning. Atseton va spirt oson alangalanadi.", "Never suck liquid up by mouth; use only the rubber bulb. Acetone and alcohol are flammable.", "Не засасывайте жидкость ртом — только резиновой грушей. Ацетон и спирт легко воспламеняются."],
  });
  const LIQ_PHYS = {
    water: { name: { uz: "distillangan suv", en: "distilled water", ru: "дистиллированная вода" }, eta20: 1.002e-3, rho: 998, b: 1990, col: "#9fc9f3" },
    ethanol: { name: { uz: "etil spirti", en: "ethanol", ru: "этиловый спирт" }, eta20: 1.20e-3, rho: 789, b: 1600, col: "#d9ecff" },
    acetone: { name: { uz: "atseton", en: "acetone", ru: "ацетон" }, eta20: 0.32e-3, rho: 790, b: 850, col: "#eef6ff" },
    gl25: { name: { uz: "glitserin, 25 %", en: "glycerol, 25 %", ru: "глицерин, 25 %" }, eta20: 2.10e-3, rho: 1060, b: 2300, col: "#e8f1d0" },
    gl50: { name: { uz: "glitserin, 50 %", en: "glycerol, 50 %", ru: "глицерин, 50 %" }, eta20: 6.0e-3, rho: 1126, b: 2900, col: "#f3ecc4" },
    sug40: { name: { uz: "shakar eritmasi, 40 %", en: "sugar solution, 40 %", ru: "раствор сахара, 40 %" }, eta20: 6.2e-3, rho: 1176, b: 3000, col: "#f2e3c2" },
  };
  M.SIMS.L06 = function (ctx) { return window.BIO.makeVisc(LIQ_PHYS)(ctx); };

  /* ============ 7. Halqani uzish usuli ============ */
  M.lab("L07", {
    title: ["Suyuqlik sirt taranglik koeffitsiyentini halqani uzish usuli bilan aniqlash", "Determining the surface tension of a liquid by the ring detachment method", "Определение коэффициента поверхностного натяжения жидкости методом отрыва кольца"],
    aim: ["Halqani suyuqlik sirtidan uzish kuchini o‘lchab σ ni topish va uning haroratga hamda aralashmalarga bog‘liqligini kuzatish.", "Find σ by measuring the force needed to pull a ring off the liquid surface, and observe how it depends on temperature and admixtures.", "Определить σ, измеряя силу отрыва кольца от поверхности жидкости, и проследить её зависимость от температуры и примесей."],
    virtual: ["Yupqa metall halqa dinamometrga osilgan va suyuqlikka tegib turibdi. Stolchani asta pastga tushirganda suyuqlik pardasi cho‘ziladi, dinamometr ko‘rsatkichi ortadi va parda uzilganda keskin tushadi. Uzilish oldidagi maksimal kuch qayd qilinadi.", "A thin metal ring hangs from a force gauge and touches the liquid. As the table is slowly lowered the liquid film stretches, the gauge reading grows and falls sharply when the film breaks. The maximum force before detachment is recorded.", "Тонкое металлическое кольцо подвешено к динамометру и касается жидкости. При медленном опускании столика плёнка растягивается, показание динамометра растёт и резко падает при разрыве плёнки. Фиксируется максимальная сила перед отрывом."],
    equipment: [["Metall halqa: D_t = 40 mm, D_i = 38 mm, massasi 2,0 g", "Sezgir dinamometr (torzion tarozi)", "Ko‘tariladigan stolcha va suyuqlikli idish", "Termometr"], ["Metal ring: D_out = 40 mm, D_in = 38 mm, mass 2.0 g", "Sensitive force gauge (torsion balance)", "Adjustable table and dish of liquid", "Thermometer"], ["Металлическое кольцо: D_н = 40 мм, D_в = 38 мм, масса 2,0 г", "Чувствительный динамометр (торсионные весы)", "Подъёмный столик и сосуд с жидкостью", "Термометр"]],
    theory: [["Sirt taranglik kuchi parda chegarasining har bir uzunlik birligiga ta’sir qiladi: F = σl.", "Halqa uzilishida parda ikki aylana bo‘ylab — tashqi va ichki — tortadi: F_maks − mg = σπ(D_t + D_i).", "Harorat ortsa σ chiziqli kamayadi; sirt-faol moddalar (sovun) σ ni keskin kamaytiradi."], ["The surface tension force acts on each unit length of the film boundary: F = σl.", "At detachment the film pulls along two circles, outer and inner: F_max − mg = σπ(D_out + D_in).", "σ decreases linearly with temperature; surfactants (soap) reduce σ sharply."], ["Сила поверхностного натяжения действует на единицу длины границы плёнки: F = σl.", "При отрыве кольца плёнка тянет по двум окружностям — наружной и внутренней: F_макс − mg = σπ(D_н + D_в).", "С ростом температуры σ линейно уменьшается; поверхностно-активные вещества (мыло) резко снижают σ."]],
    formulas: [
      { tex: "\\sigma=\\dfrac{F_{max}-mg}{\\pi(D_1+D_2)}", note: ["ishchi formula", "working formula", "рабочая формула"] },
    ],
    procedure: [["Suyuqlik va haroratni tanlang.", "«Stolchani tushirish» ni bosing va dinamometrni kuzating.", "Uzilishdagi maksimal kuch jadvalga yoziladi; har bir suyuqlik uchun 3 marta.", "Suv uchun turli haroratlarda σ(t) ni o‘lchang."], ["Choose the liquid and temperature.", "Press Lower table and watch the force gauge.", "The maximum force at detachment is logged; 3 times per liquid.", "Measure σ(t) for water at different temperatures."], ["Выберите жидкость и температуру.", "Нажмите «Опустить столик» и следите за динамометром.", "Максимальная сила при отрыве записывается в таблицу; по 3 раза для каждой жидкости.", "Измерьте σ(t) для воды при разных температурах."]],
    questions: [["Sirt taranglikning molekulyar sababi nima?", "Nima uchun formulada ikki aylana uzunligi bor?", "Nima uchun halqa toza va yog‘sizlantirilgan bo‘lishi kerak?", "Kritik haroratda σ nimaga teng?"], ["What is the molecular cause of surface tension?", "Why does the formula contain two circumferences?", "Why must the ring be clean and degreased?", "What is σ at the critical temperature?"], ["Какова молекулярная причина поверхностного натяжения?", "Почему в формуле две длины окружности?", "Почему кольцо должно быть чистым и обезжиренным?", "Чему равно σ при критической температуре?"]],
    safety: ["Halqani qo‘l bilan ushlamang — yog‘ izlari natijani buzadi; pinset ishlating.", "Do not touch the ring with your fingers, grease spoils the result; use tweezers.", "Не касайтесь кольца пальцами — жир искажает результат; пользуйтесь пинцетом."],
  });
  const SURF = {
    water: { name: L3(["suv", "water", "вода"]), s: (t) => 75.64 - 0.1514 * t, rho: 998, col: "rgba(110,170,240,.55)" },
    ethanol: { name: L3(["etil spirti", "ethanol", "этиловый спирт"]), s: (t) => 24.05 - 0.0832 * t, rho: 789, col: "rgba(200,225,250,.6)" },
    glyc: { name: L3(["glitserin", "glycerol", "глицерин"]), s: (t) => 64.0 - 0.06 * (t - 20), rho: 1260, col: "rgba(240,230,170,.6)" },
    soap: { name: L3(["sovunli suv (0,5 %)", "soapy water (0.5 %)", "мыльная вода (0,5 %)"]), s: (t) => 31.5 - 0.08 * (t - 20), rho: 1000, col: "rgba(200,220,240,.6)" },
  };
  M.SURF = SURF;
  M.SIMS.L07 = function (ctx) {
    const T = ctx.T, D1 = 0.040, D2 = 0.038, mr = 0.002, g0 = 9.81;
    const st = { lq: "water", tc: 20, z: 0, run: false, F: mr * g0, Fmax: 0, broken: false };
    const S = ctx.canvas(800, 460);
    const Fpeak = () => mr * g0 + SURF[st.lq].s(st.tc) * 1e-3 * Math.PI * (D1 + D2);
    ctx.select({ id: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]), value: st.lq, options: Object.keys(SURF).map((k) => ({ value: k, label: SURF[k].name })), onChange: (v) => { st.lq = v; reset(); } });
    ctx.slider({ id: "tc", label: L3(["Harorat", "Temperature", "Температура"]), min: 10, max: 70, step: 5, value: 20, unit: "°C", digits: 0, onInput: (v) => { st.tc = v; reset(); } });
    ctx.buttons([{ label: L3(["Stolchani tushirish", "Lower table", "Опустить столик"]), primary: true, onClick: () => { reset(); st.run = true; } }, { label: L3(["Qayta tayyorlash", "Reset", "Сбросить"]), onClick: reset }]);
    const roF = ctx.readout({ label: L3(["Dinamometr", "Force gauge", "Динамометр"]), unit: "mN", digits: 2 });
    const roFm = ctx.readout({ label: "F_max", unit: "mN", digits: 2 });
    function reset() { st.z = 0; st.run = false; st.broken = false; st.Fmax = 0; st.F = mr * g0; }
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]) }, { key: "tc", label: "t", unit: "°C", digits: 0 }, { key: "F", label: "F_max", unit: "mN", digits: 2 }, { key: "s", label: "σ", unit: "mN/m", digits: 1 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.lq = T(SURF[r.key].name); }));
    const chart = ctx.chart({ x: { label: "t", unit: "°C" }, y: { label: "σ", unit: "mN/m" }, fit: "line", xmin: 0, xmax: 75 });
    table.onChange = () => chart.set([{ label: L3(["suv", "water", "вода"]), points: table.rows.filter((r) => r.key === "water").map((r) => [r.tc, r.s]) }]);
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.lq && r.tc === st.tc);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      return [[L3(["σ (o‘rtacha)", "σ (mean)", "σ (среднее)"]), ctx.fmt(ctx.mean(rows.map((r) => r.s)), 1) + " mN/m", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), ctx.fmt(SURF[st.lq].s(st.tc), 1) + " mN/m"]];
    });
    ctx.loop((dt) => {
      const Fp = Fpeak(), zb = 6e-3; // uzilish 6 mm cho‘zilishda
      if (st.run && !st.broken) {
        st.z += dt * 2.2e-3;
        const u = Math.min(1, st.z / zb); st.F = mr * g0 + (Fp - mr * g0) * Math.sin(u * Math.PI / 2) ** 0.6;
        st.Fmax = Math.max(st.Fmax, st.F);
        if (st.z >= zb) { st.broken = true; st.run = false; const Fm = st.Fmax * (1 + ctx.gauss(0.004)); table.add({ key: st.lq, lq: T(SURF[st.lq].name), tc: st.tc, F: Fm * 1e3, s: (Fm - mr * g0) / (Math.PI * (D1 + D2)) * 1e3 }); st.F = mr * g0; }
      } else if (st.broken) st.z = Math.min(st.z + dt * 2.2e-3, 1.2e-2);
      roF.set(st.F * 1e3); roFm.set(st.Fmax * 1e3);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // shtativ va dinamometr
      line(g, [[120, 440], [120, 30], [300, 30]], C.metal, 6);
      const ext = (st.F - mr * g0) / (Fp - mr * g0 + 1e-9) * 50;
      g.fillStyle = C.surface; g.fillRect(270, 40, 60, 120); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(270, 40, 60, 120);
      for (let k = 0; k <= 10; k++) line(g, [[270, 50 + k * 10], [k % 5 ? 280 : 286, 50 + k * 10]], C.muted, 1);
      g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); for (let k = 0; k <= 40; k++) { const yy = 50 + k * (50 + ext) / 40; g.lineTo(300 + (k % 2 ? 8 : -8), yy); } g.stroke();
      line(g, [[300, 100 + ext], [300, 175 + ext]], C.ink, 1.5); line(g, [[288, 100 + ext], [312, 100 + ext]], C.bad, 2.5);
      const ringY = 175 + ext + 40;
      line(g, [[300, 175 + ext], [260, ringY], [300, 175 + ext], [340, ringY]], C.ink, 1);
      // idish va suyuqlik
      const surfY = ringY + (st.broken ? 0 : 0) + st.z * 9000 * (st.broken ? 1 : 1);
      const tableY = surfY + 80;
      g.fillStyle = SURF[st.lq].col; g.fillRect(200, surfY, 200, tableY - surfY - 4);
      g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(198, surfY - 25); g.lineTo(198, tableY - 2); g.lineTo(402, tableY - 2); g.lineTo(402, surfY - 25); g.stroke();
      g.fillStyle = C.metal; g.fillRect(180, tableY, 240, 10); line(g, [[300, tableY + 10], [300, 450]], C.metal, 8);
      // parda
      if (!st.broken && st.z > 0) { g.fillStyle = SURF[st.lq].col; g.beginPath(); g.moveTo(255, ringY); g.quadraticCurveTo(262, (ringY + surfY) / 2, 240, surfY); g.lineTo(360, surfY); g.quadraticCurveTo(338, (ringY + surfY) / 2, 345, ringY); g.closePath(); g.fill(); }
      g.strokeStyle = "#7a828c"; g.lineWidth = 4; g.beginPath(); g.ellipse(300, ringY, 46, 7, 0, 0, TAU); g.stroke();
      D.text(g, ctx.fmt(st.F * 1e3, 2) + " mN", 470, 90, { size: 24, weight: 700, fam: "mono" });
      D.text(g, T(SURF[st.lq].name) + ", " + st.tc + " °C", 470, 130, { size: 15, weight: 700 });
      if (st.broken) D.text(g, T(L3(["parda uzildi", "film broke", "плёнка разорвалась"])), 470, 165, { size: 14, color: C.bad, weight: 700 });
      D.text(g, "σ = (F_max − mg) / π(D₁ + D₂)", 470, 420, { size: 14, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 8. Kapillyarda ko‘tarilish ============ */
  M.lab("L08", {
    title: ["Sirt taranglik koeffitsiyentini kapillyarda ko‘tarilish usuli bilan aniqlash", "Determining surface tension by the capillary rise method", "Определение коэффициента поверхностного натяжения методом капиллярного поднятия"],
    aim: ["Suyuqlikning turli radiusli kapillyarlarda ko‘tarilish balandligini o‘lchab, h ning 1/r ga chiziqli bog‘liqligini tekshirish va σ ni aniqlash.", "Measure how high a liquid rises in capillaries of different radii, check that h is linear in 1/r and determine σ.", "Измерив высоту поднятия жидкости в капиллярах разного радиуса, проверить линейную зависимость h от 1/r и определить σ."],
    virtual: ["Suyuqlikka bir nechta shisha kapillyar botirilgan. Kapillyarni tanlang, mikroskop-katetometr bilan menisk va idishdagi sath orasidagi balandlik o‘lchanadi. Simob uchun sath pasayadi (ho‘llamaydi).", "Several glass capillaries dip into the liquid. Choose a capillary; a travelling microscope (cathetometer) measures the height between the meniscus and the level in the dish. For mercury the level drops (it does not wet glass).", "В жидкость опущены несколько стеклянных капилляров. Выберите капилляр; катетометр измеряет высоту между мениском и уровнем в сосуде. Для ртути уровень опускается (она не смачивает стекло)."],
    equipment: [["Radiusi r = 0,25–1,0 mm bo‘lgan shisha kapillyarlar", "Keng idish", "Katetometr (aniqligi 0,1 mm)", "Termometr"], ["Glass capillaries, r = 0.25–1.0 mm", "Wide dish", "Cathetometer (0.1 mm resolution)", "Thermometer"], ["Стеклянные капилляры, r = 0,25–1,0 мм", "Широкий сосуд", "Катетометр (точность 0,1 мм)", "Термометр"]],
    theory: [["Ho‘llovchi suyuqlikda menisk botiq, Laplas bosimi Δp = 2σ/R suyuqlikni ko‘taradi; R = r/cosθ.", "Muvozanatda ρgh = 2σcosθ/r, ya’ni h = 2σcosθ/(ρgr) — Jyuren formulasi.", "h(1/r) grafigining qiyaligi k = 2σcosθ/(ρg), bundan σ = kρg/(2cosθ). Toza suv va spirt uchun θ ≈ 0, simob uchun θ ≈ 140°."], ["For a wetting liquid the meniscus is concave and the Laplace pressure Δp = 2σ/R lifts the liquid; R = r/cosθ.", "At equilibrium ρgh = 2σcosθ/r, so h = 2σcosθ/(ρgr): Jurin's law.", "The slope of h against 1/r is k = 2σcosθ/(ρg), hence σ = kρg/(2cosθ). For clean water and alcohol θ ≈ 0, for mercury θ ≈ 140°."], ["Для смачивающей жидкости мениск вогнутый, лапласово давление Δp = 2σ/R поднимает жидкость; R = r/cosθ.", "В равновесии ρgh = 2σcosθ/r, то есть h = 2σcosθ/(ρgr) — закон Жюрена.", "Наклон графика h(1/r) k = 2σcosθ/(ρg), откуда σ = kρg/(2cosθ). Для чистой воды и спирта θ ≈ 0, для ртути θ ≈ 140°."]],
    formulas: [
      { tex: "h=\\dfrac{2\\sigma\\cos\\theta}{\\rho g r}", note: ["Jyuren formulasi", "Jurin's law", "формула Жюрена"] },
      { tex: "\\sigma=\\dfrac{k\\rho g}{2\\cos\\theta},\\qquad k=\\dfrac{\\Delta h}{\\Delta(1/r)}", note: ["grafik bo‘yicha", "from the graph", "по графику"] },
    ],
    procedure: [["Suyuqlikni tanlang.", "Har bir kapillyarni tanlab «Balandlikni o‘lchash» ni bosing (har biri 2 marta).", "h(1/r) grafigi va to‘g‘ri chiziq qiyaligidan σ ni toping.", "Natijani boshqa suyuqliklar bilan solishtiring."], ["Choose the liquid.", "Select each capillary and press Measure height (twice each).", "Find σ from the h(1/r) graph and the slope of the line.", "Compare the result with other liquids."], ["Выберите жидкость.", "Выбирая каждый капилляр, нажимайте «Измерить высоту» (по 2 раза).", "Найдите σ по графику h(1/r) и наклону прямой.", "Сравните результат с другими жидкостями."]],
    questions: [["Ho‘llash va ho‘llamaslik nima? Chegaraviy burchak qanday aniqlanadi?", "Jyuren formulasini keltirib chiqaring.", "Nima uchun simob kapillyarda pasayadi?", "Kapillyar hodisalarning tabiat va texnikadagi misollarini keltiring."], ["What are wetting and non-wetting? How is the contact angle defined?", "Derive Jurin's law.", "Why does mercury fall in a capillary?", "Give examples of capillary phenomena in nature and technology."], ["Что такое смачивание и несмачивание? Как определяется краевой угол?", "Выведите формулу Жюрена.", "Почему ртуть в капилляре опускается?", "Приведите примеры капиллярных явлений в природе и технике."]],
    safety: ["Simob bug‘lari zaharli: simobli idish faqat yopiq holda ishlatiladi; virtual laboratoriyada xavfsiz kuzating.", "Mercury vapour is poisonous: a mercury dish is only used covered; in the virtual lab you can observe it safely.", "Пары ртути ядовиты: сосуд с ртутью используется только закрытым; в виртуальной лаборатории наблюдайте безопасно."],
  });
  M.SIMS.L08 = function (ctx) {
    const T = ctx.T;
    const LQ = { water: { name: L3(["suv", "water", "вода"]), s: 72.8, rho: 998, th: 0, col: "rgba(110,170,240,.6)" }, ethanol: { name: L3(["etil spirti", "ethanol", "этиловый спирт"]), s: 22.3, rho: 789, th: 0, col: "rgba(180,210,245,.65)" }, soap: { name: L3(["sovunli suv", "soapy water", "мыльная вода"]), s: 31.5, rho: 1000, th: 0, col: "rgba(200,220,240,.65)" }, hg: { name: L3(["simob", "mercury", "ртуть"]), s: 487, rho: 13546, th: 140, col: "rgba(170,175,185,.95)" } };
    const R = [0.25, 0.35, 0.5, 0.75, 1.0];
    const st = { lq: "water", ri: 2 };
    const S = ctx.canvas(800, 460);
    const hOf = (k, r) => { const L = LQ[k]; return 2 * L.s * 1e-3 * Math.cos(L.th * Math.PI / 180) / (L.rho * 9.81 * r * 1e-3); };
    ctx.select({ id: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]), value: st.lq, options: Object.keys(LQ).map((k) => ({ value: k, label: LQ[k].name })), onChange: (v) => { st.lq = v; upd(); } });
    ctx.select({ id: "r", label: L3(["Kapillyar radiusi", "Capillary radius", "Радиус капилляра"]), value: "2", options: R.map((r, i) => ({ value: String(i), label: "r = " + ctx.fmt(r, 2) + " mm" })), onChange: (v) => { st.ri = +v; } });
    ctx.buttons([{ label: L3(["Balandlikni o‘lchash", "Measure height", "Измерить высоту"]), primary: true, onClick: () => { const r = R[st.ri], h = hOf(st.lq, r) * 1e3; const hr = Math.round((h + ctx.gauss(0.25)) * 10) / 10; table.add({ key: st.lq, lq: T(LQ[st.lq].name), r, ir: 1 / r, h: hr }); } }]);
    const roH = ctx.readout({ label: "h", unit: "mm", digits: 1 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]) }, { key: "r", label: "r", unit: "mm", digits: 2 }, { key: "ir", label: "1/r", unit: "mm⁻¹", digits: 2 }, { key: "h", label: "h", unit: "mm", digits: 1 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.lq = T(LQ[r.key].name); }));
    const chart = ctx.chart({ x: { label: "1/r", unit: "mm⁻¹" }, y: { label: "h", unit: "mm" }, fit: "line" });
    function upd() { chart.set([{ label: LQ[st.lq].name, points: table.rows.filter((r) => r.key === st.lq).map((r) => [r.ir, r.h]) }]); }
    table.onChange = upd;
    ctx.results(() => {
      const pts = table.rows.filter((r) => r.key === st.lq).map((r) => [r.ir, r.h]);
      if (pts.length < 2) return [[L3(["Natija", "Result", "Результат"]), L3(["kamida 2 xil kapillyarni o‘lchang", "measure at least 2 capillaries", "измерьте хотя бы 2 капилляра"])]];
      const f = ctx.linfit(pts), L = LQ[st.lq], k = f.k * 1e-6; // m·m
      const s = k * L.rho * 9.81 / (2 * Math.cos(L.th * Math.PI / 180));
      return [[L3(["Qiyalik k", "Slope k", "Наклон k"]), ctx.fmt(f.k, 2) + " mm²"], ["σ", ctx.fmt(s * 1e3, 1) + " mN/m", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), ctx.fmt(L.s, 1) + " mN/m"], ["R²", ctx.fmt(f.r2, 4)]];
    });
    ctx.loop(() => {
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const L = LQ[st.lq], base = 330, sc = 4; // px/mm
      g.fillStyle = L.col; g.fillRect(60, base, 480, 90); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(58, base - 40); g.lineTo(58, 422); g.lineTo(542, 422); g.lineTo(542, base - 40); g.stroke();
      R.forEach((r, i) => {
        const x = 120 + i * 90, w = Math.max(3, r * 9), h = hOf(st.lq, r) * 1e3 * sc, top = 40;
        g.fillStyle = "rgba(230,240,250,.5)"; g.fillRect(x - w - 3, top, 2 * w + 6, 360 - top);
        const yl = base - h; g.fillStyle = L.col.replace(/[\d.]+\)$/, "1)"); g.fillRect(x - w, Math.min(yl, base), 2 * w, Math.abs(base - yl) + (h < 0 ? 0 : 0));
        if (h < 0) { g.fillStyle = "rgba(230,240,250,.95)"; g.fillRect(x - w, base, 2 * w, -h); }
        g.strokeStyle = C.ink; g.lineWidth = 1.2; g.strokeRect(x - w - 3, top, 2 * w + 6, 360 - top);
        g.strokeStyle = L.th > 90 ? "#5d6470" : "#1d4f99"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - w, yl); g.quadraticCurveTo(x, yl + (L.th > 90 ? -w : w), x + w, yl); g.stroke();
        if (i === st.ri) { line(g, [[x + w + 8, yl], [x + w + 30, yl]], C.bad, 1.5); line(g, [[x + w + 8, base], [x + w + 30, base]], C.bad, 1.5); D.arrow(g, x + w + 22, base, x + w + 22, yl, C.bad, 1.6); D.text(g, "▼", x, 30, { size: 14, color: C.bad, align: "center" }); }
        D.text(g, ctx.fmt(r, 2), x, 446, { size: 12, align: "center", fam: "mono" });
      });
      D.text(g, "r, mm", 560, 446, { size: 12, color: C.muted });
      const hh = hOf(st.lq, R[st.ri]) * 1e3; roH.set(hh);
      D.text(g, "h = 2σcosθ / ρgr", 580, 80, { size: 15, weight: 700, fam: "mono", color: C.accent });
      D.text(g, T(L.name), 580, 120, { size: 15, weight: 700 });
      D.text(g, "h = " + ctx.fmt(hh, 1) + " mm", 580, 160, { size: 20, weight: 700, fam: "mono" });
    });
  };

  /* ============ 9. Rebinder usuli ============ */
  M.lab("L09", {
    title: ["Sirt taranglikni pufakchadagi maksimal bosim (Rebinder) usuli bilan aniqlash", "Determining surface tension by the maximum bubble pressure (Rehbinder) method", "Определение поверхностного натяжения методом наибольшего давления в пузырьке (Ребиндера)"],
    aim: ["Kapillyar uchida havo pufakchasini hosil qilish uchun kerakli maksimal bosimni o‘lchab, suyuqliklarning σ ini suvga nisbatan aniqlash.", "Measure the maximum pressure needed to form an air bubble at a capillary tip and determine σ of liquids relative to water.", "Измерив наибольшее давление образования пузырька воздуха на кончике капилляра, определить σ жидкостей относительно воды."],
    virtual: ["Aspiratordan suv tomchilab tushadi, yopiq idishda bosim kamayadi va kapillyar uchida havo pufakchasi o‘sadi. Pufakcha uzilishi oldidagi manometr ko‘rsatkichi h_maks qayd qilinadi. Avval suv, so‘ng boshqa suyuqliklar uchun o‘lchang.", "Water drips out of an aspirator, the pressure in the sealed vessel drops and an air bubble grows at the capillary tip. The manometer reading h_max just before the bubble breaks away is recorded. Measure water first, then other liquids.", "Из аспиратора капает вода, давление в закрытом сосуде падает, и на кончике капилляра растёт пузырёк воздуха. Показание манометра h_макс перед отрывом пузырька записывается. Сначала измерьте воду, затем другие жидкости."],
    equipment: [["Rebinder asbobi: kapillyarli probirka, aspirator", "Suvli mikromanometr", "Distillangan suv va tekshiriladigan suyuqliklar"], ["Rehbinder apparatus: test tube with capillary, aspirator", "Water micromanometer", "Distilled water and test liquids"], ["Прибор Ребиндера: пробирка с капилляром, аспиратор", "Водяной микроманометр", "Дистиллированная вода и исследуемые жидкости"]],
    theory: [["Pufakcha o‘sganda uning radiusi kamayib boradi va kapillyar radiusi r ga teng bo‘lganda Laplas bosimi maksimal: Δp = 2σ/r.", "Kapillyar sirtga zo‘rg‘a tegib turgani uchun gidrostatik qo‘shimcha yo‘q, Δp = ρ_m g h_maks.", "Bir xil kapillyarda suv bilan solishtirib: σ = σ₀·h/h₀ — r ni bilish shart emas."], ["As the bubble grows its radius decreases, and when it equals the capillary radius r the Laplace pressure is maximum: Δp = 2σ/r.", "The capillary just touches the surface, so there is no hydrostatic addition: Δp = ρ_m g h_max.", "Comparing with water in the same capillary: σ = σ₀·h/h₀, so r need not be known."], ["При росте пузырька его радиус уменьшается и при равенстве радиусу капилляра r лапласово давление максимально: Δp = 2σ/r.", "Капилляр лишь касается поверхности, поэтому гидростатической добавки нет: Δp = ρм g h_макс.", "Сравнивая с водой в том же капилляре: σ = σ₀·h/h₀ — знать r не нужно."]],
    formulas: [
      { tex: "\\Delta p=\\dfrac{2\\sigma}{r}=\\rho_m g h_{max}", note: ["Laplas bosimi", "Laplace pressure", "давление Лапласа"] },
      { tex: "\\sigma=\\sigma_0\\,\\dfrac{h}{h_0}", note: ["suvga nisbatan", "relative to water", "относительно воды"] },
    ],
    procedure: [["Suvni tanlab «Jo‘mrakni ochish» ni bosing.", "Bir nechta pufakcha uzilishini kuzating; h_maks avtomatik yoziladi (≥ 3 marta).", "Boshqa suyuqlikni tanlab takrorlang.", "σ ni suvga nisbatan hisoblang."], ["Choose water and press Open tap.", "Watch several bubbles break away; h_max is logged automatically (≥ 3 times).", "Choose another liquid and repeat.", "Calculate σ relative to water."], ["Выберите воду и нажмите «Открыть кран».", "Наблюдайте отрыв нескольких пузырьков; h_макс записывается автоматически (≥ 3 раз).", "Выберите другую жидкость и повторите.", "Вычислите σ относительно воды."]],
    questions: [["Nima uchun bosim aynan r_pufak = r da maksimal?", "Pufakchalar juda tez hosil bo‘lsa natija qanday o‘zgaradi?", "Kapillyar suyuqlikka chuqur botirilsa qanday tuzatish kerak?", "Sirt-faol moddalar σ ga qanday ta’sir qiladi?"], ["Why is the pressure maximal exactly when r_bubble = r?", "How does the result change if bubbles form too fast?", "What correction is needed if the capillary is dipped deep into the liquid?", "How do surfactants affect σ?"], ["Почему давление максимально именно при r_пуз = r?", "Как изменится результат при слишком быстром образовании пузырьков?", "Какая поправка нужна, если капилляр глубоко погружён?", "Как ПАВ влияют на σ?"]],
    safety: ["Probirkani har bir suyuqlikdan keyin yaxshilab yuving: sovun izlari keyingi o‘lchashni buzadi.", "Rinse the tube well after each liquid: traces of soap spoil the next measurement.", "Тщательно промывайте пробирку после каждой жидкости: следы мыла портят следующее измерение."],
  });
  M.SIMS.L09 = function (ctx) {
    const T = ctx.T;
    const LQ = { water: { name: L3(["suv", "water", "вода"]), s: 72.8, col: "rgba(110,170,240,.55)" }, ethanol: { name: L3(["etil spirti", "ethanol", "этиловый спирт"]), s: 22.3, col: "rgba(190,215,245,.6)" }, acetone: { name: L3(["atseton", "acetone", "ацетон"]), s: 23.7, col: "rgba(215,230,250,.6)" }, soap: { name: L3(["sovunli suv", "soapy water", "мыльная вода"]), s: 31.5, col: "rgba(200,220,240,.65)" }, nacl: { name: L3(["osh tuzi eritmasi, 10 %", "salt solution, 10 %", "раствор NaCl, 10 %"]), s: 76.0, col: "rgba(120,175,235,.55)" } };
    const r = 0.45e-3;
    const st = { lq: "water", open: false, h: 0, rb: 0, n: 0 };
    const S = ctx.canvas(800, 460);
    const hmax = () => 2 * LQ[st.lq].s * 1e-3 / (r * 1000 * 9.81) * 100; // cm
    ctx.select({ id: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]), value: st.lq, options: Object.keys(LQ).map((k) => ({ value: k, label: LQ[k].name })), onChange: (v) => { st.lq = v; st.h = 0; } });
    ctx.buttons([{ label: L3(["Jo‘mrakni ochish / yopish", "Open / close tap", "Открыть / закрыть кран"]), primary: true, onClick: () => { st.open = !st.open; } }]);
    const roH = ctx.readout({ label: L3(["Manometr h", "Manometer h", "Манометр h"]), unit: "cm", digits: 2 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]) }, { key: "h", label: "h_max", unit: "cm", digits: 2 }] });
    ctx.onLang(() => table.rows.forEach((x) => { x.lq = T(LQ[x.key].name); }));
    ctx.results(() => {
      const w = table.rows.filter((x) => x.key === "water").map((x) => x.h);
      if (!w.length) return [[L3(["Natija", "Result", "Результат"]), L3(["avval suv uchun h₀ ni o‘lchang", "measure h₀ for water first", "сначала измерьте h₀ для воды"])]];
      const h0 = ctx.mean(w), out = [[L3(["h₀ (suv)", "h₀ (water)", "h₀ (вода)"]), ctx.fmt(h0, 2) + " cm"]];
      Object.keys(LQ).filter((k) => k !== "water").forEach((k) => { const hs = table.rows.filter((x) => x.key === k).map((x) => x.h); if (hs.length) out.push([T(LQ[k].name), "σ = " + ctx.fmt(72.8 * ctx.mean(hs) / h0, 1) + " mN/m  (" + T(L3(["jadval", "table", "табл."])) + " " + ctx.fmt(LQ[k].s, 1) + ")", true]); });
      return out;
    });
    let drip = 0;
    ctx.loop((dt) => {
      const Hm = hmax();
      if (st.open) {
        st.h += dt * Hm / 2.2; drip += dt;
        st.rb = Math.min(1, st.h / Hm);
        if (st.h >= Hm) { table.add({ key: st.lq, lq: T(LQ[st.lq].name), h: Math.round((Hm * (1 + ctx.gauss(0.006))) * 100) / 100 }); st.h = Hm * 0.35; st.rb = 0; st.n++; }
      } else st.h = Math.max(0, st.h - dt * 0.5);
      roH.set(st.h);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // probirka
      const px = 220; g.fillStyle = LQ[st.lq].col; g.fillRect(px - 40, 250, 80, 150); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(px - 40, 120); g.lineTo(px - 40, 400); g.arc(px, 400, 40, Math.PI, 0, true); g.lineTo(px + 40, 120); g.stroke();
      g.fillStyle = C.metal; g.fillRect(px - 46, 108, 92, 14);
      line(g, [[px - 3, 60], [px - 3, 250]], C.ink, 1.2); line(g, [[px + 3, 60], [px + 3, 250]], C.ink, 1.2);
      if (st.rb > 0) { const rr = 3 + st.rb * 9; g.strokeStyle = "rgba(255,255,255,.95)"; g.lineWidth = 1.5; g.beginPath(); g.arc(px, 250 + rr - 2, rr, 0, TAU); g.stroke(); }
      for (let k = 0; k < Math.min(st.n, 6); k++) { const yy = 250 - ((drip * 60 + k * 23) % 120) + 120; if (yy < 250 && yy > 256 - 120) { g.strokeStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.arc(px + 10 * Math.sin(yy / 9 + k), yy + 20, 4, 0, TAU); g.stroke(); } }
      line(g, [[px + 40, 140], [330, 140], [330, 90], [480, 90]], C.ink, 2);
      // aspirator
      g.fillStyle = "rgba(70,140,230,.35)"; g.fillRect(380, 180, 120, 180); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(380, 160, 120, 200);
      line(g, [[330, 140], [330, 170], [400, 170]], C.ink, 2);
      line(g, [[500, 340], [530, 340]], C.ink, 3); g.fillStyle = st.open ? C.good : C.metal; g.fillRect(528, 332, 12, 16);
      if (st.open) { const yy = 352 + (drip * 120) % 70; g.fillStyle = "rgba(70,140,230,.9)"; g.beginPath(); g.arc(536, yy, 3, 0, TAU); g.fill(); }
      M.manometer(g, C, D, 640, 230, st.h, 25, "h, cm");
      line(g, [[480, 90], [608, 90], [608, 72], [622, 72]], C.ink, 2);
      D.text(g, T(LQ[st.lq].name), 100, 440, { size: 14, weight: 700 });
      D.text(g, "σ = σ₀·h / h₀", 560, 430, { size: 15, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 10. Bug‘lanish solishtirma issiqligi ============ */
  M.lab("L10", {
    title: ["Suvning bug‘lanish solishtirma issiqligini aniqlash", "Determining the specific latent heat of vaporisation of water", "Определение удельной теплоты парообразования воды"],
    aim: ["Bug‘ni kalorimetrdagi suvga kiritib, issiqlik balansi tenglamasi orqali r ni aniqlash.", "Pass steam into water in a calorimeter and determine r from the heat-balance equation.", "Пропуская пар в воду калориметра, определить r по уравнению теплового баланса."],
    virtual: ["Qaynatgichdan chiqayotgan bug‘ quritgich orqali kalorimetrdagi suvga kiradi va kondensatsiyalanadi. Tarozi kalorimetr massasini, termometr suv haroratini ko‘rsatadi. Bug‘ni ochib, harorat ≈ 20 K ko‘tarilganda yoping.", "Steam from a boiler passes through a water trap into the calorimeter water and condenses. A balance shows the calorimeter mass and a thermometer the water temperature. Turn the steam on and turn it off when the temperature has risen by ≈ 20 K.", "Пар из кипятильника через пароосушитель поступает в воду калориметра и конденсируется. Весы показывают массу калориметра, термометр — температуру воды. Включите пар и выключите, когда температура поднимется на ≈ 20 К."],
    equipment: [["Bug‘ hosil qilgich va quritgich", "Alyumin kalorimetr (m_k = 45 g)", "Elektron tarozi (0,1 g)", "Termometr"], ["Steam generator and water trap", "Aluminium calorimeter (m_c = 45 g)", "Electronic balance (0.1 g)", "Thermometer"], ["Парообразователь и пароосушитель", "Алюминиевый калориметр (m_к = 45 г)", "Электронные весы (0,1 г)", "Термометр"]],
    theory: [["m_b massali bug‘ kondensatsiyalanib r·m_b, so‘ng hosil bo‘lgan suv 100 °C dan θ gacha sovib c_s m_b(100 − θ) issiqlik beradi.", "Bu issiqlikni kalorimetr va undagi suv oladi: (c_s m_s + c_k m_k)(θ − t₁).", "Demak r = [(c_s m_s + c_k m_k)(θ − t₁) − c_s m_b(100 − θ)]/m_b. Jadval qiymati r = 2,26 MJ/kg."], ["Steam of mass m_s releases r·m_s on condensing, then the condensed water cools from 100 °C to θ and gives c_w m_s(100 − θ).", "The calorimeter and its water absorb (c_w m_w + c_c m_c)(θ − t₁).", "So r = [(c_w m_w + c_c m_c)(θ − t₁) − c_w m_s(100 − θ)]/m_s. Table value r = 2.26 MJ/kg."], ["Пар массой m_п при конденсации отдаёт r·m_п, затем образовавшаяся вода остывает от 100 °C до θ и отдаёт c_в m_п(100 − θ).", "Калориметр и вода в нём получают (c_в m_в + c_к m_к)(θ − t₁).", "Значит r = [(c_в m_в + c_к m_к)(θ − t₁) − c_в m_п(100 − θ)]/m_п. Табличное значение r = 2,26 МДж/кг."]],
    formulas: [
      { tex: "r=\\dfrac{(c_s m_s+c_k m_k)(\\theta-t_1)-c_s m_b(100^\\circ\\!-\\theta)}{m_b}", note: ["issiqlik balansi", "heat balance", "тепловой баланс"] },
    ],
    procedure: [["Kalorimetrga suv quying (massasini tanlang) va boshlang‘ich harorat t₁ ni yozing.", "«Bug‘ni ochish» ni bosing; harorat ≈ 20 K ko‘tarilgach «Bug‘ni yopish» ni bosing.", "Harorat barqarorlashgach θ va m_b avtomatik yoziladi.", "Tajribani 3 marta takrorlang."], ["Pour water into the calorimeter (choose its mass) and note the initial temperature t₁.", "Press Steam on; when the temperature has risen by ≈ 20 K press Steam off.", "When the temperature settles θ and m_s are logged automatically.", "Repeat 3 times."], ["Налейте воду в калориметр (выберите массу) и запишите начальную температуру t₁.", "Нажмите «Включить пар»; когда температура поднимется на ≈ 20 К, нажмите «Выключить пар».", "После установления температуры θ и m_п записываются автоматически.", "Повторите опыт 3 раза."]],
    questions: [["Nima uchun bug‘ quritgichdan o‘tkaziladi?", "Bug‘lanish issiqligi molekulyar nuqtai nazardan nimaga sarflanadi?", "Issiqlik yo‘qotishlari natijani qaysi tomonga siljitadi?", "Nima uchun bug‘dan kuyish qaynoq suvdan kuyishdan xavfliroq?"], ["Why is the steam passed through a water trap?", "From the molecular point of view, what is the heat of vaporisation spent on?", "In which direction do heat losses shift the result?", "Why is a scald from steam worse than one from boiling water?"], ["Зачем пар пропускают через пароосушитель?", "На что с молекулярной точки зрения расходуется теплота парообразования?", "В какую сторону теплопотери смещают результат?", "Почему ожог паром опаснее ожога кипятком?"]],
    safety: ["Bug‘ va qaynoq suv kuydiradi: bug‘ trubkasini qo‘l bilan ushlamang, qaynatgich yonida ehtiyot bo‘ling.", "Steam and boiling water scald: do not touch the steam tube and take care near the boiler.", "Пар и кипяток обжигают: не берите паровую трубку руками, будьте осторожны у кипятильника."],
  });
  M.SIMS.L10 = function (ctx) {
    const T = ctx.T, cw = 4186, cAl = 900, mk = 0.045, rTrue = 2.256e6, mdot = 0.25e-3; // kg/s
    const st = { mw: 0.15, t1: 18, t: 18, ms: 0, steam: false, phase: "idle", wait: 0, loss: 0 };
    const S = ctx.canvas(800, 460);
    ctx.select({ id: "mw", label: L3(["Kalorimetrdagi suv", "Water in calorimeter", "Вода в калориметре"]), value: "150", options: ["120", "150", "200"].map((v) => ({ value: v, label: v + " g" })), onChange: (v) => { st.mw = +v / 1000; reset(); } });
    ctx.buttons([{ label: L3(["Bug‘ni ochish", "Steam on", "Включить пар"]), primary: true, onClick: () => { if (st.phase === "done") reset(); st.steam = true; st.phase = "steam"; } }, { label: L3(["Bug‘ni yopish", "Steam off", "Выключить пар"]), onClick: () => { if (st.steam) { st.steam = false; st.phase = "settle"; st.wait = 0; } } }, { label: L3(["Yangi tajriba", "New run", "Новый опыт"]), onClick: reset }]);
    const roT = ctx.readout({ label: L3(["Termometr", "Thermometer", "Термометр"]), unit: "°C", digits: 1 });
    const roM = ctx.readout({ label: L3(["Tarozi", "Balance", "Весы"]), unit: "g", digits: 1 });
    function reset() { st.t1 = 17 + Math.round(ctx.gauss(0.8) * 10) / 10 + 1; st.t = st.t1; st.ms = 0; st.steam = false; st.phase = "idle"; st.loss = 0; }
    reset();
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "mw", label: "m_s", unit: "g", digits: 0 }, { key: "t1", label: "t₁", unit: "°C", digits: 1 }, { key: "th", label: "θ", unit: "°C", digits: 1 }, { key: "mb", label: "m_b", unit: "g", digits: 1 }, { key: "r", label: "r", unit: "MJ/kg", digits: 3 }] });
    ctx.results(() => {
      if (!table.rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const rs = table.rows.map((x) => x.r), m = ctx.mean(rs);
      return [[L3(["r (o‘rtacha)", "r (mean)", "r (среднее)"]), ctx.fmt(m, 3) + " MJ/kg", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), "2,256 MJ/kg"], [L3(["Nisbiy farq", "Relative difference", "Относительное отличие"]), ctx.fmt((m / 2.256 - 1) * 100, 1) + " %"]];
    });
    ctx.loop((dt) => {
      const sp = 3, C0 = cw * st.mw + cAl * mk;
      if (st.steam) { const dm = mdot * dt * sp; st.ms += dm; const Cn = C0 + cw * st.ms; st.t += (dm * (rTrue + cw * (100 - st.t))) / Cn; }
      // atrofga issiqlik yo‘qotish
      st.t -= 0.15 * (st.t - 22) * dt * sp / (C0 + cw * st.ms);
      if (st.phase === "settle") { st.wait += dt * sp; if (st.wait > 12) { const th = Math.round(st.t * 10) / 10, mb = Math.round(st.ms * 1e4) / 10; const r = ((cw * st.mw + cAl * mk) * (th - st.t1) - cw * mb / 1000 * (100 - th)) / (mb / 1000); table.add({ mw: st.mw * 1000, t1: st.t1, th, mb, r: r / 1e6 }); st.phase = "done"; } }
      roT.set(st.t); roM.set((mk + st.mw + st.ms) * 1000);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // qaynatgich
      g.fillStyle = C.metal; D.rrect(g, 60, 220, 120, 170, 14); g.fill(); g.fillStyle = "rgba(70,140,230,.45)"; g.fillRect(70, 280, 100, 100);
      g.fillStyle = "#e8743b"; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(80 + k * 20, 410); g.lineTo(90 + k * 20, 392 - 6 * Math.sin(Date.now() / 120 + k)); g.lineTo(100 + k * 20, 410); g.fill(); }
      line(g, [[120, 220], [120, 150], [300, 150], [300, 250]], C.ink, 4);
      g.fillStyle = st.steam ? C.good : C.bad; g.fillRect(200, 142, 16, 16);
      // kalorimetr tarozida
      g.fillStyle = C.surface; g.fillRect(250, 230, 120, 150); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(250, 230, 120, 150);
      g.fillStyle = "rgba(70,140,230,.45)"; g.fillRect(256, 380 - (90 + st.ms * 400), 108, 90 + st.ms * 400);
      if (st.steam) for (let k = 0; k < 6; k++) { const yy = 360 - ((Date.now() / 6 + k * 30) % 90); g.strokeStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(300 + 6 * Math.sin(yy / 7), yy, 3, 0, TAU); g.stroke(); }
      line(g, [[345, 200], [345, 360]], C.bad, 3);
      g.fillStyle = C.ink; D.rrect(g, 225, 382, 170, 40, 6); g.fill(); D.text(g, ctx.fmt((mk + st.mw + st.ms) * 1000, 1) + " g", 310, 409, { size: 16, align: "center", fam: "mono", color: "#7fe0a0", weight: 700 });
      D.text(g, ctx.fmt(st.t, 1) + " °C", 470, 110, { size: 28, weight: 700, fam: "mono" });
      D.text(g, "t₁ = " + ctx.fmt(st.t1, 1) + " °C,  Δt = " + ctx.fmt(st.t - st.t1, 1) + " K", 470, 145, { size: 14, color: C.muted });
      D.text(g, "m_b = " + ctx.fmt(st.ms * 1000, 1) + " g", 470, 175, { size: 14, color: C.muted });
      D.text(g, "r·m_b + c m_b(100 − θ) = C(θ − t₁)", 430, 430, { size: 13, weight: 700, fam: "mono", color: C.accent });
    });
  };
})(window.MOL);
