/* Molekulyar fizika — laboratoriya ishlari 11–15 */
(function (M) {
  const L3 = M.L3, TAU = Math.PI * 2, line = M.labLine, cw = 4186;
  /* kalorimetr rasmi: ichki va tashqi idish, suv, termometr, aralashtirgich */
  const calor = (g, C, D, x, y, w, h, fill, tC) => {
    g.fillStyle = C.dark ? "#2a3346" : "#d8dee8"; D.rrect(g, x - 14, y - 14, w + 28, h + 22, 8); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); D.rrect(g, x - 14, y - 14, w + 28, h + 22, 8); g.stroke();
    g.fillStyle = C.surface; g.fillRect(x, y, w, h); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x, y, w, h);
    g.fillStyle = "rgba(70,140,230,.42)"; g.fillRect(x + 3, y + h * (1 - fill), w - 6, h * fill - 3);
    const tx = x + w - 22; g.fillStyle = C.surface; g.fillRect(tx - 4, y - 70, 8, h + 40); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(tx - 4, y - 70, 8, h + 40);
    const ty = y + h - 30 - Math.max(0, Math.min(100, tC)) / 100 * (h + 10); g.fillStyle = C.bad; g.fillRect(tx - 1.5, ty, 3, y + h - 30 - ty); g.beginPath(); g.arc(tx, y + h - 28, 6, 0, TAU); g.fill();
    line(g, [[x + 20, y - 40], [x + 20, y + h - 18], [x + 50, y + h - 18]], C.metal, 3);
  };
  M.calor = calor;

  /* ============ 11. Qattiq jismlar solishtirma issiqlik sig‘imi va entropiya ============ */
  M.lab("L11", {
    title: ["Qattiq jismlarning solishtirma issiqlik sig‘imini aniqlash va issiqlik almashinuvida entropiya o‘zgarishini hisoblash", "Determining the specific heat of solids and calculating the entropy change in heat exchange", "Определение удельной теплоёмкости твёрдых тел и расчёт изменения энтропии при теплообмене"],
    aim: ["Aralashtirish usuli bilan metallarning c sini o‘lchash, Dyulong–Pti qonunini tekshirish va qaytmas issiqlik almashinuvida ΔS > 0 ekanini ko‘rsatish.", "Measure c of metals by the method of mixtures, check the Dulong–Petit law and show that ΔS > 0 in irreversible heat exchange.", "Измерить c металлов методом смешения, проверить закон Дюлонга–Пти и показать, что при необратимом теплообмене ΔS > 0."],
    virtual: ["Metall namuna qaynayotgan suvda 100 °C gacha isitilgan. Uni kalorimetrdagi suvga tushiring: harorat ko‘tarilib, umumiy θ ga yetadi. Barqaror harorat avtomatik yoziladi.", "A metal sample has been heated to 100 °C in boiling water. Drop it into the calorimeter water: the temperature rises to a common value θ. The steady temperature is logged automatically.", "Металлический образец нагрет до 100 °C в кипящей воде. Опустите его в воду калориметра: температура поднимется до общего значения θ. Установившаяся температура записывается автоматически."],
    equipment: [["Metall namunalar (Al, Cu, po‘lat, latun, Pb)", "Qaynatgich", "Alyumin kalorimetr (m_k = 45 g), aralashtirgich", "Termometr (0,1 °C), tarozi"], ["Metal samples (Al, Cu, steel, brass, Pb)", "Boiler", "Aluminium calorimeter (m_c = 45 g), stirrer", "Thermometer (0.1 °C), balance"], ["Металлические образцы (Al, Cu, сталь, латунь, Pb)", "Кипятильник", "Алюминиевый калориметр (m_к = 45 г), мешалка", "Термометр (0,1 °C), весы"]],
    theory: [["Issiqlik balansi: c·m(t₂ − θ) = (c_s m_s + c_k m_k)(θ − t₁), bundan c = (c_s m_s + c_k m_k)(θ − t₁)/[m(t₂ − θ)].", "Dyulong–Pti qonuni: xona haroratida ko‘pchilik qattiq jismlarning molyar issiqlik sig‘imi C_μ = cM ≈ 3R ≈ 25 J/(mol·K).", "Entropiya o‘zgarishi: issiq jism uchun ΔS₁ = mc·ln(Θ/T₂) < 0, sovuq suv va kalorimetr uchun ΔS₂ = (c_s m_s + c_k m_k)·ln(Θ/T₁) > 0. Jami ΔS = ΔS₁ + ΔS₂ > 0 — jarayon qaytmas."], ["Heat balance: c·m(t₂ − θ) = (c_w m_w + c_c m_c)(θ − t₁), so c = (c_w m_w + c_c m_c)(θ − t₁)/[m(t₂ − θ)].", "Dulong–Petit law: at room temperature the molar heat capacity of most solids is C_μ = cM ≈ 3R ≈ 25 J/(mol·K).", "Entropy change: for the hot body ΔS₁ = mc·ln(Θ/T₂) < 0, for the cold water and calorimeter ΔS₂ = (c_w m_w + c_c m_c)·ln(Θ/T₁) > 0. In total ΔS = ΔS₁ + ΔS₂ > 0: the process is irreversible."], ["Тепловой баланс: c·m(t₂ − θ) = (c_в m_в + c_к m_к)(θ − t₁), откуда c = (c_в m_в + c_к m_к)(θ − t₁)/[m(t₂ − θ)].", "Закон Дюлонга–Пти: при комнатной температуре молярная теплоёмкость большинства твёрдых тел C_μ = cM ≈ 3R ≈ 25 Дж/(моль·К).", "Изменение энтропии: для горячего тела ΔS₁ = mc·ln(Θ/T₂) < 0, для холодной воды и калориметра ΔS₂ = (c_в m_в + c_к m_к)·ln(Θ/T₁) > 0. Всего ΔS = ΔS₁ + ΔS₂ > 0 — процесс необратим."]],
    formulas: [
      { tex: "c=\\dfrac{(c_s m_s+c_k m_k)(\\theta-t_1)}{m(t_2-\\theta)}", note: ["solishtirma issiqlik sig‘imi", "specific heat", "удельная теплоёмкость"] },
      { tex: "\\Delta S=mc\\ln\\dfrac{\\Theta}{T_2}+(c_s m_s+c_k m_k)\\ln\\dfrac{\\Theta}{T_1}>0", note: ["entropiya o‘zgarishi", "entropy change", "изменение энтропии"] },
    ],
    procedure: [["Metall va uning massasini tanlang.", "«Namunani tushirish» ni bosing va termometrni kuzating.", "θ barqarorlashgach natija jadvalga yoziladi; «Yangi tajriba» bilan qaytaring.", "Har bir metall uchun c, C_μ va ΔS ni toping."], ["Choose the metal and its mass.", "Press Drop sample and watch the thermometer.", "When θ settles the result is logged; repeat with New run.", "Find c, C_μ and ΔS for each metal."], ["Выберите металл и его массу.", "Нажмите «Опустить образец» и следите за термометром.", "После установления θ результат записывается; повторите кнопкой «Новый опыт».", "Найдите c, C_μ и ΔS для каждого металла."]],
    questions: [["Issiqlik balansi tenglamasini yozing.", "Dyulong–Pti qonunining molekulyar-kinetik izohi qanday?", "Nima uchun past haroratlarda bu qonun buziladi?", "Nima uchun issiqlik almashinuvida jami entropiya ortadi?"], ["Write the heat-balance equation.", "What is the molecular-kinetic explanation of the Dulong–Petit law?", "Why does the law fail at low temperatures?", "Why does the total entropy increase in heat exchange?"], ["Запишите уравнение теплового баланса.", "Каково молекулярно-кинетическое объяснение закона Дюлонга–Пти?", "Почему закон нарушается при низких температурах?", "Почему при теплообмене суммарная энтропия возрастает?"]],
    safety: ["Qaynoq namunani faqat ip yoki qisqich bilan ushlang.", "Handle the hot sample only by its thread or with tongs.", "Горячий образец держите только за нить или щипцами."],
  });
  M.SIMS.L11 = function (ctx) {
    const T = ctx.T, cAl = 900, mk = 0.045, mw = 0.15;
    const MET = { al: { name: L3(["alyuminiy", "aluminium", "алюминий"]), c: 900, M: 0.02698, col: "#c9ced6" }, cu: { name: L3(["mis", "copper", "медь"]), c: 385, M: 0.06355, col: "#c47a4a" }, fe: { name: L3(["po‘lat", "steel", "сталь"]), c: 460, M: 0.05585, col: "#7d848e" }, br: { name: L3(["latun", "brass", "латунь"]), c: 380, M: 0.0645, col: "#c9a94a" }, pb: { name: L3(["qo‘rg‘oshin", "lead", "свинец"]), c: 130, M: 0.2072, col: "#5d6470" } };
    const st = { met: "al", m: 0.1, t1: 20, t: 20, th: 20, phase: "idle", y: 0, wait: 0 };
    const S = ctx.canvas(800, 460);
    const Ck = cw * mw + cAl * mk;
    ctx.select({ id: "met", label: L3(["Metall", "Metal", "Металл"]), value: st.met, options: Object.keys(MET).map((k) => ({ value: k, label: MET[k].name })), onChange: (v) => { st.met = v; reset(); } });
    ctx.slider({ id: "m", label: L3(["Namuna massasi", "Sample mass", "Масса образца"]), min: 50, max: 250, step: 10, value: 100, unit: "g", digits: 0, onInput: (v) => { st.m = v / 1000; reset(); } });
    ctx.buttons([{ label: L3(["Namunani tushirish", "Drop sample", "Опустить образец"]), primary: true, onClick: () => { if (st.phase !== "idle") reset(); st.phase = "drop"; } }, { label: L3(["Yangi tajriba", "New run", "Новый опыт"]), onClick: reset }]);
    const roT = ctx.readout({ label: L3(["Termometr", "Thermometer", "Термометр"]), unit: "°C", digits: 1 });
    function reset() { st.t1 = Math.round((19 + 2 * Math.random()) * 10) / 10; st.t = st.t1; st.phase = "idle"; st.y = 0; st.wait = 0; const mc = st.m * MET[st.met].c; st.th = (mc * 99.6 + Ck * st.t1) / (mc + Ck); }
    reset();
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "met", label: L3(["Metall", "Metal", "Металл"]) }, { key: "m", label: "m", unit: "g", digits: 0 }, { key: "t1", label: "t₁", unit: "°C", digits: 1 }, { key: "th", label: "θ", unit: "°C", digits: 1 }, { key: "c", label: "c", unit: "J/(kg·K)", digits: 0 }, { key: "dS", label: "ΔS", unit: "J/K", digits: 2 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.met = T(MET[r.key].name); }));
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.met);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const c = ctx.mean(rows.map((r) => r.c)), last = rows[rows.length - 1];
      return [[L3(["c (o‘rtacha)", "c (mean)", "c (среднее)"]), ctx.fmt(c, 0) + " J/(kg·K)", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), MET[st.met].c + " J/(kg·K)"], [L3(["Molyar issiqlik sig‘imi cM", "Molar heat capacity cM", "Молярная теплоёмкость cM"]), ctx.fmt(c * MET[st.met].M, 1) + " J/(mol·K)  (3R = " + ctx.fmt(24.94, 1) + ")"], ["ΔS₁ (" + T(L3(["metall", "metal", "металл"])) + ")", ctx.fmt(last.dS1, 3) + " J/K"], ["ΔS₂ (" + T(L3(["suv + kalorimetr", "water + calorimeter", "вода + калориметр"])) + ")", "+" + ctx.fmt(last.dS2, 3) + " J/K"], ["ΔS = ΔS₁ + ΔS₂", "+" + ctx.fmt(last.dS, 3) + " J/K > 0", true]];
    });
    ctx.loop((dt) => {
      if (st.phase === "drop") { st.y += dt * 1.6; if (st.y >= 1) { st.y = 1; st.phase = "mix"; st.wait = 0; } }
      if (st.phase === "mix") { st.wait += dt; st.t += (st.th - 0.12 - st.t) * (1 - Math.exp(-dt / 1.4)); if (st.wait > 7) { const th = Math.round(st.t * 10) / 10, met = MET[st.met]; const c = Ck * (th - st.t1) / (st.m * (100 - th)); const dS1 = st.m * c * Math.log((th + 273.15) / 373.15), dS2 = Ck * Math.log((th + 273.15) / (st.t1 + 273.15)); table.add({ key: st.met, met: T(met.name), m: st.m * 1000, t1: st.t1, th, c, dS: dS1 + dS2, dS1, dS2 }); st.phase = "done"; } }
      roT.set(st.t);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // qaynatgich
      g.fillStyle = C.metal; D.rrect(g, 50, 260, 140, 130, 12); g.fill(); g.fillStyle = "rgba(70,140,230,.5)"; g.fillRect(58, 290, 124, 92);
      for (let k = 0; k < 6; k++) { const yy = 380 - ((Date.now() / 8 + k * 17) % 90); g.strokeStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(70 + k * 20, yy, 3, 0, TAU); g.stroke(); }
      g.fillStyle = "#e8743b"; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(62 + k * 21, 420); g.lineTo(72 + k * 21, 398 - 6 * Math.sin(Date.now() / 110 + k)); g.lineTo(82 + k * 21, 420); g.fill(); }
      D.text(g, "100 °C", 120, 250, { size: 13, align: "center", color: C.muted });
      // namuna traektoriyasi
      const sx = st.phase === "idle" ? 120 : 120 + (420 - 120) * Math.min(1, st.y * 1.4), sy = st.phase === "idle" ? 330 : (st.y < 0.7 ? 330 - Math.sin(st.y / 0.7 * Math.PI) * 180 : 330 + (st.y - 0.7) / 0.3 * 40);
      const side = 18 + 10 * Math.cbrt(st.m / 0.1);
      calor(g, C, D, 340, 250, 160, 150, 0.7, st.t);
      line(g, [[sx, sy - side / 2], [sx, 40]], C.muted, 1);
      g.fillStyle = MET[st.met].col; g.fillRect(sx - side / 2, sy - side / 2, side, side); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(sx - side / 2, sy - side / 2, side, side);
      D.text(g, ctx.fmt(st.t, 1) + " °C", 560, 110, { size: 28, weight: 700, fam: "mono" });
      D.text(g, T(MET[st.met].name) + ", m = " + Math.round(st.m * 1000) + " g", 560, 145, { size: 14, color: C.muted });
      D.text(g, "m_s = 150 g, t₁ = " + ctx.fmt(st.t1, 1) + " °C", 560, 170, { size: 14, color: C.muted });
      D.text(g, "cm(t₂ − θ) = C(θ − t₁)", 540, 430, { size: 14, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 12. Muzning erish solishtirma issiqligi ============ */
  M.lab("L12", {
    title: ["Muzning erish solishtirma issiqligini aniqlash", "Determining the specific latent heat of fusion of ice", "Определение удельной теплоты плавления льда"],
    aim: ["Muzni iliq suvda eritib, issiqlik balansidan λ ni aniqlash va erishdagi entropiya o‘zgarishini hisoblash.", "Melt ice in warm water, determine λ from the heat balance and calculate the entropy change on melting.", "Растопив лёд в тёплой воде, определить λ из теплового баланса и рассчитать изменение энтропии при плавлении."],
    virtual: ["Kalorimetrda iliq suv bor. 0 °C li quruq muz bo‘lagini tashlang: muz erib, harorat θ gacha tushadi. Muz massasi tarozi ko‘rsatkichi farqidan topiladi.", "The calorimeter holds warm water. Drop in a dry piece of ice at 0 °C: the ice melts and the temperature falls to θ. The ice mass is found from the change in the balance reading.", "В калориметре тёплая вода. Бросьте сухой кусок льда при 0 °C: лёд тает, и температура падает до θ. Масса льда находится по изменению показаний весов."],
    equipment: [["Kalorimetr (m_k = 45 g, alyumin)", "Tayyor muz bo‘laklari (0 °C), filtr qog‘oz", "Elektron tarozi, termometr"], ["Calorimeter (m_c = 45 g, aluminium)", "Pieces of melting ice (0 °C), filter paper", "Electronic balance, thermometer"], ["Калориметр (m_к = 45 г, алюминий)", "Кусочки тающего льда (0 °C), фильтровальная бумага", "Электронные весы, термометр"]],
    theory: [["Suv va kalorimetr beradigan issiqlik (c_s m_s + c_k m_k)(t₁ − θ) muzni eritishga λm va hosil bo‘lgan suvni 0 °C dan θ gacha isitishga c_s m θ sarflanadi.", "Demak λ = [(c_s m_s + c_k m_k)(t₁ − θ) − c_s m θ]/m. Jadval qiymati λ = 334 kJ/kg.", "Erishda entropiya ΔS = λm/T₀ ga ortadi (T₀ = 273 K): kristall panjara tartibi yo‘qoladi."], ["The heat given by the water and calorimeter (c_w m_w + c_c m_c)(t₁ − θ) goes into melting the ice, λm, and warming the melt water from 0 °C to θ, c_w m θ.", "So λ = [(c_w m_w + c_c m_c)(t₁ − θ) − c_w m θ]/m. Table value λ = 334 kJ/kg.", "On melting the entropy rises by ΔS = λm/T₀ (T₀ = 273 K): the order of the crystal lattice is lost."], ["Теплота, отданная водой и калориметром (c_в m_в + c_к m_к)(t₁ − θ), идёт на плавление льда λm и нагрев талой воды от 0 °C до θ: c_в m θ.", "Значит λ = [(c_в m_в + c_к m_к)(t₁ − θ) − c_в m θ]/m. Табличное значение λ = 334 кДж/кг.", "При плавлении энтропия возрастает на ΔS = λm/T₀ (T₀ = 273 К): теряется порядок кристаллической решётки."]],
    formulas: [
      { tex: "\\lambda=\\dfrac{(c_s m_s+c_k m_k)(t_1-\\theta)-c_s m\\,\\theta}{m}", note: ["issiqlik balansi", "heat balance", "тепловой баланс"] },
      { tex: "\\Delta S=\\dfrac{\\lambda m}{T_0}", note: ["erishda entropiya ortishi", "entropy increase on melting", "рост энтропии при плавлении"] },
    ],
    procedure: [["Suv massasini tanlang; boshlang‘ich harorat t₁ ko‘rsatiladi.", "«Muzni tashlash» ni bosing va aralashtiring.", "Muz to‘liq erib, harorat barqarorlashgach natija yoziladi.", "Tajribani 3 marta takrorlang."], ["Choose the water mass; the initial temperature t₁ is shown.", "Press Drop ice and stir.", "When the ice has melted and the temperature settles, the result is logged.", "Repeat 3 times."], ["Выберите массу воды; показывается начальная температура t₁.", "Нажмите «Бросить лёд» и перемешивайте.", "Когда лёд растает и температура установится, результат запишется.", "Повторите опыт 3 раза."]],
    questions: [["Nima uchun muzni filtr qog‘oz bilan quritish kerak?", "Erish jarayonida harorat nima uchun o‘zgarmaydi?", "Boshlang‘ich harorat xona haroratidan qancha yuqori bo‘lishi maqsadga muvofiq?", "Erish va qotishda entropiya qanday o‘zgaradi?"], ["Why must the ice be dried with filter paper?", "Why does the temperature stay constant during melting?", "How far above room temperature should the initial temperature be?", "How does entropy change on melting and on freezing?"], ["Зачем лёд обсушивают фильтровальной бумагой?", "Почему при плавлении температура не меняется?", "Насколько начальная температура должна превышать комнатную?", "Как меняется энтропия при плавлении и отвердевании?"]],
    safety: ["Kalorimetrni stolning chetiga qo‘ymang; to‘kilgan suvni darhol arting.", "Do not place the calorimeter at the table's edge; wipe up spills at once.", "Не ставьте калориметр на край стола; пролитую воду сразу вытирайте."],
  });
  M.SIMS.L12 = function (ctx) {
    const T = ctx.T, cAl = 900, mk = 0.045, lam = 334e3;
    const st = { mw: 0.2, t1: 36, t: 36, mi: 0.03, left: 0, phase: "idle", wait: 0, y: 0 };
    const S = ctx.canvas(800, 460);
    ctx.select({ id: "mw", label: L3(["Kalorimetrdagi suv", "Water in calorimeter", "Вода в калориметре"]), value: "200", options: ["150", "200", "250"].map((v) => ({ value: v, label: v + " g" })), onChange: (v) => { st.mw = +v / 1000; reset(); } });
    ctx.buttons([{ label: L3(["Muzni tashlash", "Drop ice", "Бросить лёд"]), primary: true, onClick: () => { if (st.phase !== "idle") reset(); st.phase = "drop"; } }, { label: L3(["Yangi tajriba", "New run", "Новый опыт"]), onClick: reset }]);
    const roT = ctx.readout({ label: L3(["Termometr", "Thermometer", "Термометр"]), unit: "°C", digits: 1 });
    const roM = ctx.readout({ label: L3(["Tarozi", "Balance", "Весы"]), unit: "g", digits: 1 });
    function reset() { st.t1 = Math.round((34 + 4 * Math.random()) * 10) / 10; st.t = st.t1; st.mi = Math.round((22 + 14 * Math.random()) * 10) / 10 / 1000; st.left = st.mi; st.phase = "idle"; st.wait = 0; st.y = 0; }
    reset();
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "mw", label: "m_s", unit: "g", digits: 0 }, { key: "t1", label: "t₁", unit: "°C", digits: 1 }, { key: "m", label: "m", unit: "g", digits: 1 }, { key: "th", label: "θ", unit: "°C", digits: 1 }, { key: "l", label: "λ", unit: "kJ/kg", digits: 0 }] });
    ctx.results(() => {
      if (!table.rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const l = ctx.mean(table.rows.map((r) => r.l)), last = table.rows[table.rows.length - 1];
      return [[L3(["λ (o‘rtacha)", "λ (mean)", "λ (среднее)"]), ctx.fmt(l, 0) + " kJ/kg", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), "334 kJ/kg"], [L3(["Erishdagi ΔS (oxirgi tajriba)", "ΔS on melting (last run)", "ΔS при плавлении (последний опыт)"]), ctx.fmt(l * 1e3 * last.m / 1000 / 273.15, 1) + " J/K"]];
    });
    ctx.loop((dt) => {
      const Ck = cw * st.mw + cAl * mk;
      if (st.phase === "drop") { st.y += dt * 2; if (st.y >= 1) { st.y = 1; st.phase = "melt"; } }
      if (st.phase === "melt") {
        const sp = 4, rate = Math.min(st.left, 0.0025 * Math.max(0.3, st.t / 30) * dt * sp * (0.25 + Math.cbrt(st.left / 0.03)));
        st.left -= rate; const melted = st.mi - st.left;
        st.t -= rate * (lam + cw * st.t) / (Ck + cw * melted);
        if (st.left <= 1e-6) { st.left = 0; st.phase = "mix"; st.wait = 0; }
        st.t += 0.1 * (22 - st.t) * dt * sp / (Ck + cw * st.mi);
      }
      if (st.phase === "mix") {
        st.wait += dt; if (st.wait > 2) { const th = Math.round(st.t * 10) / 10, m = Math.round(st.mi * 1e4) / 10; const l = ((cw * st.mw + cAl * mk) * (st.t1 - th) - cw * m / 1000 * th) / (m / 1000); table.add({ mw: st.mw * 1000, t1: st.t1, m, th, l: l / 1000 }); st.phase = "done"; }
      }
      roT.set(st.t); roM.set((mk + st.mw + (st.phase === "idle" ? 0 : st.mi)) * 1000);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      calor(g, C, D, 300, 220, 180, 170, 0.7 + 0.15 * (st.mi - st.left) / 0.03 * (st.phase === "idle" ? 0 : 1) * 0.3, st.t);
      // muz
      if (st.left > 0) { const side = 34 * Math.cbrt(st.left / 0.03); const x = st.phase === "idle" ? 150 : 150 + (370 - 150) * st.y, y = st.phase === "idle" ? 200 : (st.phase === "drop" ? 200 - Math.sin(st.y * Math.PI) * 90 + st.y * 80 : 290); g.fillStyle = "rgba(225,240,255,.95)"; g.strokeStyle = "#8fb3d9"; g.lineWidth = 1.5; g.save(); g.translate(x, y); g.rotate(0.25); g.fillRect(-side / 2, -side / 2, side, side); g.strokeRect(-side / 2, -side / 2, side, side); g.restore(); }
      if (st.phase === "idle") { g.fillStyle = C.surface; g.fillRect(100, 222, 100, 10); D.text(g, "0 °C", 150, 255, { size: 13, align: "center", color: C.muted }); }
      g.fillStyle = C.ink; D.rrect(g, 290, 400, 200, 34, 6); g.fill(); D.text(g, ctx.fmt((mk + st.mw + (st.phase === "idle" ? 0 : st.mi)) * 1000, 1) + " g", 390, 423, { size: 15, align: "center", fam: "mono", color: "#7fe0a0", weight: 700 });
      D.text(g, ctx.fmt(st.t, 1) + " °C", 560, 110, { size: 28, weight: 700, fam: "mono" });
      D.text(g, "t₁ = " + ctx.fmt(st.t1, 1) + " °C", 560, 145, { size: 14, color: C.muted });
      D.text(g, "λm + c m θ = C(t₁ − θ)", 540, 380, { size: 14, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 13. Chiziqli kengayish ============ */
  M.lab("L13", {
    title: ["Qattiq jismlarning chiziqli issiqlik kengayish koeffitsiyentini aniqlash", "Determining the coefficient of linear thermal expansion of solids", "Определение коэффициента линейного теплового расширения твёрдых тел"],
    aim: ["Metall sterjen uzayishini harorat funksiyasi sifatida o‘lchab, α ni aniqlash.", "Measure the elongation of a metal rod as a function of temperature and determine α.", "Измерив удлинение металлического стержня в зависимости от температуры, определить α."],
    virtual: ["Uzunligi l₀ = 600 mm bo‘lgan quvursimon sterjen ichidan termostat suvi oqadi. Bir uchi mahkamlangan, ikkinchisiga indikator soat (0,01 mm) tiralgan. Termostat haroratini o‘rnating, sterjen harorati barqarorlashgach «Yozish» ni bosing.", "Thermostat water flows through a tubular rod of length l₀ = 600 mm. One end is fixed and a dial indicator (0.01 mm) rests on the other. Set the thermostat temperature and press Record when the rod temperature settles.", "Через трубчатый стержень длиной l₀ = 600 мм протекает вода термостата. Один конец закреплён, ко второму упирается индикатор часового типа (0,01 мм). Установите температуру термостата и, когда температура стержня установится, нажмите «Записать»."],
    equipment: [["Quvursimon sterjenlar (Cu, Al, po‘lat, latun), l₀ = 600 mm", "Termostat", "Indikator soat (0,01 mm)", "Termometr"], ["Tubular rods (Cu, Al, steel, brass), l₀ = 600 mm", "Thermostat", "Dial indicator (0.01 mm)", "Thermometer"], ["Трубчатые стержни (Cu, Al, сталь, латунь), l₀ = 600 мм", "Термостат", "Индикатор часового типа (0,01 мм)", "Термометр"]],
    theory: [["Atomlarning o‘zaro ta’sir potensiali nosimmetrik (ango‘armonik): harorat ortganda tebranish amplitudasi oshib, o‘rtacha masofa kattalashadi.", "Kichik harorat oraliqlarida Δl = αl₀Δt, ya’ni α = Δl/(l₀Δt).", "Δl(Δt) grafigining qiyaligi k = αl₀. Hajmiy kengayish koeffitsiyenti izotrop jismlar uchun β ≈ 3α."], ["The interatomic potential is asymmetric (anharmonic): as temperature rises the oscillation amplitude grows and the mean spacing increases.", "For small temperature ranges Δl = αl₀Δt, so α = Δl/(l₀Δt).", "The slope of Δl against Δt is k = αl₀. For isotropic bodies the volume expansion coefficient β ≈ 3α."], ["Потенциал взаимодействия атомов несимметричен (ангармоничен): с ростом температуры амплитуда колебаний растёт, и среднее расстояние увеличивается.", "В небольших интервалах температур Δl = αl₀Δt, то есть α = Δl/(l₀Δt).", "Наклон графика Δl(Δt) k = αl₀. Для изотропных тел коэффициент объёмного расширения β ≈ 3α."]],
    formulas: [
      { tex: "\\alpha=\\dfrac{\\Delta l}{l_0\\,\\Delta t}=\\dfrac{k}{l_0}", note: ["ishchi formula", "working formula", "рабочая формула"] },
      { tex: "\\beta\\approx3\\alpha", note: ["hajmiy kengayish", "volume expansion", "объёмное расширение"] },
    ],
    procedure: [["Sterjenni tanlang. Boshlang‘ich holatda (20 °C) «Yozish» ni bosing.", "Termostatni 30, 40, … 80 °C ga o‘rnatib, har safar barqarorlashgach yozing.", "Δl(Δt) grafigi qiyaligidan α ni toping.", "Turli metallarni solishtiring."], ["Choose the rod. Press Record in the initial state (20 °C).", "Set the thermostat to 30, 40, … 80 °C and record each time once it has settled.", "Find α from the slope of the Δl(Δt) graph.", "Compare different metals."], ["Выберите стержень. В начальном состоянии (20 °C) нажмите «Записать».", "Устанавливая термостат на 30, 40, … 80 °C, каждый раз записывайте после установления.", "Найдите α по наклону графика Δl(Δt).", "Сравните разные металлы."]],
    questions: [["Issiqlik kengayishining molekulyar sababi nima?", "Garmonik potensialda kengayish bo‘ladimi?", "Relslar orasida nima uchun tirqish qoldiriladi?", "β ≈ 3α ni isbotlang."], ["What is the molecular cause of thermal expansion?", "Would there be expansion in a harmonic potential?", "Why are gaps left between rails?", "Prove that β ≈ 3α."], ["Какова молекулярная причина теплового расширения?", "Было бы расширение в гармоническом потенциале?", "Зачем между рельсами оставляют зазоры?", "Докажите, что β ≈ 3α."]],
    safety: ["Termostat suvi 80 °C gacha qiziydi: shlanglar ulanishini tekshiring, issiq sterjenga tegmang.", "The thermostat water reaches 80 °C: check the hose connections and do not touch the hot rod.", "Вода термостата нагревается до 80 °C: проверьте соединения шлангов, не касайтесь горячего стержня."],
  });
  M.SIMS.L13 = function (ctx) {
    const T = ctx.T, l0 = 600;
    const ROD = { cu: { name: L3(["mis", "copper", "медь"]), a: 16.8e-6, col: "#c47a4a" }, al: { name: L3(["alyuminiy", "aluminium", "алюминий"]), a: 23.1e-6, col: "#c9ced6" }, fe: { name: L3(["po‘lat", "steel", "сталь"]), a: 12.0e-6, col: "#7d848e" }, br: { name: L3(["latun", "brass", "латунь"]), a: 19.0e-6, col: "#c9a94a" } };
    const st = { rod: "cu", set: 20, bath: 20, tr: 20 };
    const S = ctx.canvas(800, 460);
    const dl = () => ROD[st.rod].a * l0 * (st.tr - 20) * (1 + 0.0006 * (st.tr - 20));
    ctx.select({ id: "rod", label: L3(["Sterjen", "Rod", "Стержень"]), value: st.rod, options: Object.keys(ROD).map((k) => ({ value: k, label: ROD[k].name })), onChange: (v) => { st.rod = v; st.set = st.bath = st.tr = 20; sl.set(20); upd(); } });
    const sl = ctx.slider({ id: "set", label: L3(["Termostat", "Thermostat", "Термостат"]), min: 20, max: 80, step: 5, value: 20, unit: "°C", digits: 0, onInput: (v) => { st.set = v; } });
    ctx.buttons([{ label: L3(["Yozish", "Record", "Записать"]), primary: true, onClick: () => { const t = Math.round(st.tr * 10) / 10, d = Math.round((dl() + ctx.gauss(0.004)) * 100) / 100; table.add({ key: st.rod, rod: T(ROD[st.rod].name), t, dt: Math.round((t - 20) * 10) / 10, dl: d }); } }]);
    const roT = ctx.readout({ label: L3(["Sterjen harorati", "Rod temperature", "Температура стержня"]), unit: "°C", digits: 1 });
    const roD = ctx.readout({ label: "Δl", unit: "mm", digits: 2 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "rod", label: L3(["Sterjen", "Rod", "Стержень"]) }, { key: "t", label: "t", unit: "°C", digits: 1 }, { key: "dt", label: "Δt", unit: "K", digits: 1 }, { key: "dl", label: "Δl", unit: "mm", digits: 2 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.rod = T(ROD[r.key].name); }));
    const chart = ctx.chart({ x: { label: "Δt", unit: "K" }, y: { label: "Δl", unit: "mm" }, fit: "line", xmin: 0, xmax: 60 });
    function upd() { chart.set([{ label: ROD[st.rod].name, points: table.rows.filter((r) => r.key === st.rod).map((r) => [r.dt, r.dl]) }]); }
    table.onChange = upd;
    ctx.results(() => {
      const pts = table.rows.filter((r) => r.key === st.rod).map((r) => [r.dt, r.dl]);
      if (pts.length < 3) return [[L3(["Natija", "Result", "Результат"]), L3(["kamida 3 nuqta oling", "take at least 3 points", "снимите хотя бы 3 точки"])]];
      const f = ctx.linfit(pts);
      return [[L3(["Qiyalik k", "Slope k", "Наклон k"]), ctx.fmt(f.k * 1000, 2) + " µm/K"], ["α = k / l₀", ctx.fmt(f.k / l0 * 1e6, 1) + "·10⁻⁶ K⁻¹", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), ctx.fmt(ROD[st.rod].a * 1e6, 1) + "·10⁻⁶ K⁻¹"], ["R²", ctx.fmt(f.r2, 4)]];
    });
    ctx.loop((dt) => {
      const sp = 4; st.bath += (st.set - st.bath) * (1 - Math.exp(-dt * sp / 12)); st.tr += (st.bath - st.tr) * (1 - Math.exp(-dt * sp / 6));
      roT.set(st.tr); roD.set(dl());
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const y = 230, x0 = 80, len = 480 + dl() * 40;
      g.fillStyle = C.metal; g.fillRect(50, y - 60, 30, 120);
      const grd = g.createLinearGradient(0, y - 12, 0, y + 12); grd.addColorStop(0, ROD[st.rod].col); grd.addColorStop(0.5, "#ffffff"); grd.addColorStop(1, ROD[st.rod].col);
      g.fillStyle = grd; g.fillRect(x0, y - 12, len, 24); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(x0, y - 12, len, 24);
      const hot = (st.tr - 20) / 60; g.fillStyle = `rgba(230,90,30,${0.35 * hot})`; g.fillRect(x0, y - 12, len, 24);
      line(g, [[x0 + 30, y + 12], [x0 + 30, y + 80], [x0 - 40, y + 80]], "#3c7dd9", 4); line(g, [[x0 + len - 30, y + 12], [x0 + len - 30, y + 80], [x0 + len + 10, y + 80]], "#3c7dd9", 4);
      // indikator soat
      const cx = 660, cy = y, R = 56; line(g, [[x0 + len, y], [cx - R, y]], C.ink, 3);
      g.fillStyle = C.surface; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke();
      for (let k = 0; k < 100; k += 2) { const a = -Math.PI / 2 + k / 100 * TAU; line(g, [[cx + (R - 4) * Math.cos(a), cy + (R - 4) * Math.sin(a)], [cx + (R - (k % 10 ? 9 : 15)) * Math.cos(a), cy + (R - (k % 10 ? 9 : 15)) * Math.sin(a)]], C.ink, 1); }
      const a = -Math.PI / 2 + (dl() % 1) * TAU; D.arrow(g, cx, cy, cx + (R - 12) * Math.cos(a), cy + (R - 12) * Math.sin(a), C.bad, 2.2);
      D.text(g, ctx.fmt(dl(), 2) + " mm", cx, cy + R + 26, { size: 17, align: "center", weight: 700, fam: "mono" });
      // termostat
      g.fillStyle = C.surface; D.rrect(g, 80, 360, 170, 70, 8); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); D.rrect(g, 80, 360, 170, 70, 8); g.stroke();
      D.text(g, T(L3(["Termostat", "Thermostat", "Термостат"])), 165, 382, { size: 13, align: "center", color: C.muted });
      D.text(g, ctx.fmt(st.bath, 1) + " °C", 165, 414, { size: 20, align: "center", weight: 700, fam: "mono" });
      D.text(g, "l₀ = 600 mm, " + T(ROD[st.rod].name), 300, 140, { size: 14, weight: 700 });
      D.text(g, "α = Δl / (l₀Δt)", 470, 420, { size: 15, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 14. Suyuqlikning hajmiy kengayishi ============ */
  M.lab("L14", {
    title: ["Suyuqlikning hajmiy kengayish koeffitsiyentini dilatometr yordamida aniqlash", "Determining the volume expansion coefficient of a liquid with a dilatometer", "Определение коэффициента объёмного расширения жидкости дилатометром"],
    aim: ["Dilatometr kapillyaridagi sath ko‘tarilishini o‘lchab, β ni aniqlash va suvning anomal kengayishini kuzatish.", "Measure the rise of the level in the dilatometer capillary, determine β and observe the anomalous expansion of water.", "Измеряя подъём уровня в капилляре дилатометра, определить β и пронаблюдать аномальное расширение воды."],
    virtual: ["Hajmi V₀ = 20 cm³ bo‘lgan shisha kolba ingichka kapillyar bilan tugaydi (kesimi S = 7,0 mm²). Kolba suv hammomida. Hammom haroratini o‘zgartirib, kapillyardagi sath h ni yozing (20 °C da h = 0).", "A glass bulb of volume V₀ = 20 cm³ ends in a narrow capillary (cross-section S = 7.0 mm²). The bulb sits in a water bath. Change the bath temperature and record the level h in the capillary (h = 0 at 20 °C).", "Стеклянная колба объёмом V₀ = 20 см³ заканчивается узким капилляром (сечение S = 7,0 мм²). Колба в водяной бане. Меняя температуру бани, записывайте уровень h в капилляре (h = 0 при 20 °C)."],
    equipment: [["Dilatometr: V₀ = 20 cm³, S = 7,0 mm²", "Termostatlangan suv hammomi (2–60 °C)", "Millimetrli shkala, termometr"], ["Dilatometer: V₀ = 20 cm³, S = 7.0 mm²", "Thermostatted water bath (2–60 °C)", "Millimetre scale, thermometer"], ["Дилатометр: V₀ = 20 см³, S = 7,0 мм²", "Термостатированная водяная баня (2–60 °C)", "Миллиметровая шкала, термометр"]],
    theory: [["Suyuqlik hajmi V = V₀(1 + βΔt). Idish ham kengayadi, shuning uchun kapillyarda faqat ko‘rinma o‘zgarish ΔV_k = Sh kuzatiladi: β_k = Sh/(V₀Δt).", "Haqiqiy koeffitsiyent β = β_k + 3α_shisha, oddiy shisha uchun 3α ≈ 2,5·10⁻⁵ K⁻¹.", "Suv anomal: 0 dan 4 °C gacha isitilganda u qisqaradi, 4 °C da zichligi maksimal. Buni vodorod bog‘lari hosil qilgan ochiq tuzilma bilan izohlash mumkin."], ["Liquid volume V = V₀(1 + βΔt). The vessel also expands, so the capillary shows only the apparent change ΔV_a = Sh: β_a = Sh/(V₀Δt).", "The true coefficient β = β_a + 3α_glass; for ordinary glass 3α ≈ 2.5·10⁻⁵ K⁻¹.", "Water is anomalous: heated from 0 to 4 °C it contracts, and its density is greatest at 4 °C. This is explained by the open structure formed by hydrogen bonds."], ["Объём жидкости V = V₀(1 + βΔt). Сосуд тоже расширяется, поэтому в капилляре видно лишь кажущееся изменение ΔV_к = Sh: β_к = Sh/(V₀Δt).", "Истинный коэффициент β = β_к + 3α_стекла; для обычного стекла 3α ≈ 2,5·10⁻⁵ К⁻¹.", "Вода аномальна: при нагревании от 0 до 4 °C она сжимается, её плотность максимальна при 4 °C. Это объясняется ажурной структурой, образованной водородными связями."]],
    formulas: [
      { tex: "\\beta=\\dfrac{S\\,\\Delta h}{V_0\\,\\Delta t}+3\\alpha_{sh}", note: ["ishchi formula", "working formula", "рабочая формула"] },
    ],
    procedure: [["Suyuqlikni tanlang.", "Hammom haroratini 20 °C dan boshlab 5 K qadam bilan o‘zgartiring; barqarorlashgach «Yozish».", "h(t) grafigidan β ni toping.", "Suv uchun 2–10 °C oralig‘ida batafsil o‘lchab, anomaliyani ko‘ring."], ["Choose the liquid.", "Change the bath temperature in 5 K steps from 20 °C; press Record once settled.", "Find β from the h(t) graph.", "For water, measure in detail between 2 and 10 °C to see the anomaly."], ["Выберите жидкость.", "Меняйте температуру бани с шагом 5 К от 20 °C; после установления — «Записать».", "Найдите β по графику h(t).", "Для воды подробно измерьте интервал 2–10 °C и увидьте аномалию."]],
    questions: [["Nima uchun idishning kengayishini hisobga olish kerak?", "Suv anomaliyasining tabiatdagi ahamiyati nimada?", "Nima uchun suyuqliklarda β qattiq jismlarnikidan katta?", "β haroratga bog‘liqmi?"], ["Why must the expansion of the vessel be taken into account?", "What is the importance of water's anomaly in nature?", "Why is β larger for liquids than for solids?", "Does β depend on temperature?"], ["Почему нужно учитывать расширение сосуда?", "Каково значение аномалии воды в природе?", "Почему у жидкостей β больше, чем у твёрдых тел?", "Зависит ли β от температуры?"]],
    safety: ["Dilatometr kapillyari mo‘rt — ehtiyotkorlik bilan ishlang.", "The dilatometer capillary is fragile: handle it with care.", "Капилляр дилатометра хрупкий — обращайтесь осторожно."],
  });
  M.SIMS.L14 = function (ctx) {
    const T = ctx.T, V0 = 20, Smm = 7.0, a3 = 2.5e-5;
    const rhoW = (t) => 1000 * (1 - (t + 288.9414) / (508929.2 * (t + 68.12963)) * (t - 3.9863) ** 2);
    const LQ = { water: { name: L3(["suv", "water", "вода"]), v: (t) => rhoW(20) / rhoW(t), col: "rgba(110,170,240,.6)" }, eth: { name: L3(["etil spirti", "ethanol", "этиловый спирт"]), v: (t) => 1 + 1.04e-3 * (t - 20) + 1.6e-6 * (t - 20) ** 2, col: "rgba(190,215,245,.65)" }, gly: { name: L3(["glitserin", "glycerol", "глицерин"]), v: (t) => 1 + 5.0e-4 * (t - 20), col: "rgba(240,230,170,.7)" }, oil: { name: L3(["kungaboqar yog‘i", "sunflower oil", "подсолнечное масло"]), v: (t) => 1 + 7.2e-4 * (t - 20), col: "rgba(240,200,110,.6)" } };
    const st = { lq: "water", set: 20, bath: 20 };
    const S = ctx.canvas(800, 460);
    const hOf = (t) => (V0 * (LQ[st.lq].v(t) - 1) - V0 * a3 * (t - 20)) * 1000 / Smm; // mm
    ctx.select({ id: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]), value: st.lq, options: Object.keys(LQ).map((k) => ({ value: k, label: LQ[k].name })), onChange: (v) => { st.lq = v; st.set = st.bath = 20; sl.set(20); upd(); } });
    const sl = ctx.slider({ id: "set", label: L3(["Hammom harorati", "Bath temperature", "Температура бани"]), min: 2, max: 60, step: 1, value: 20, unit: "°C", digits: 0, onInput: (v) => { st.set = v; } });
    ctx.buttons([{ label: L3(["Yozish", "Record", "Записать"]), primary: true, onClick: () => { const t = Math.round(st.bath * 10) / 10; table.add({ key: st.lq, lq: T(LQ[st.lq].name), t, h: Math.round((hOf(st.bath) + ctx.gauss(0.15)) * 10) / 10 }); } }]);
    const roT = ctx.readout({ label: L3(["Termometr", "Thermometer", "Термометр"]), unit: "°C", digits: 1 });
    const roH = ctx.readout({ label: "h", unit: "mm", digits: 1 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]) }, { key: "t", label: "t", unit: "°C", digits: 1 }, { key: "h", label: "h", unit: "mm", digits: 1 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.lq = T(LQ[r.key].name); }));
    const chart = ctx.chart({ x: { label: "t", unit: "°C" }, y: { label: "h", unit: "mm" }, fit: "none", xmin: 0, xmax: 60 });
    function upd() { chart.set([{ label: LQ[st.lq].name, points: table.rows.filter((r) => r.key === st.lq).map((r) => [r.t, r.h]).sort((a, b) => a[0] - b[0]) }]); }
    table.onChange = upd;
    ctx.results(() => {
      const pts = table.rows.filter((r) => r.key === st.lq && r.t >= 15).map((r) => [r.t, r.h]);
      if (pts.length < 2) return [[L3(["Natija", "Result", "Результат"]), L3(["15 °C dan yuqorida kamida 2 nuqta oling", "take at least 2 points above 15 °C", "снимите хотя бы 2 точки выше 15 °C"])]];
      const f = ctx.linfit(pts), ba = f.k * Smm / 1000 / V0, tm = ctx.mean(pts.map((p) => p[0]));
      const ref = st.lq === "water" ? (LQ.water.v(tm + 0.5) - LQ.water.v(tm - 0.5)) / LQ.water.v(tm) : (LQ[st.lq].v(tm + 0.5) - LQ[st.lq].v(tm - 0.5)) / LQ[st.lq].v(tm);
      const out = [[L3(["Ko‘rinma β_k", "Apparent β_a", "Кажущийся β_к"]), ctx.fmt(ba * 1e4, 2) + "·10⁻⁴ K⁻¹"], ["β = β_k + 3α", ctx.fmt((ba + a3) * 1e4, 2) + "·10⁻⁴ K⁻¹  (t̄ ≈ " + ctx.fmt(tm, 0) + " °C)", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), ctx.fmt(ref * 1e4, 2) + "·10⁻⁴ K⁻¹"]];
      if (st.lq === "water") { const lo = table.rows.filter((r) => r.key === "water" && r.t < 10); if (lo.length >= 2) { const mn = lo.reduce((a, b) => (b.h < a.h ? b : a)); out.push([L3(["Eng past sath (suv)", "Lowest level (water)", "Наинизший уровень (вода)"]), "t ≈ " + ctx.fmt(mn.t, 0) + " °C"]); } }
      return out;
    });
    ctx.loop((dt) => {
      st.bath += (st.set - st.bath) * (1 - Math.exp(-dt * 4 / 10));
      const h = hOf(st.bath); roT.set(st.bath); roH.set(h);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // hammom
      const cold = st.bath < 15 ? (15 - st.bath) / 13 : 0, warm = st.bath > 25 ? (st.bath - 25) / 35 : 0;
      g.fillStyle = `rgba(${120 + 100 * warm},${170 - 40 * warm + 30 * cold},${230 - 80 * warm},.35)`; g.fillRect(120, 250, 260, 170); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(120, 230, 260, 190);
      // kolba
      g.fillStyle = LQ[st.lq].col; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(250, 340, 58, 0, TAU); g.fill(); g.stroke();
      const baseY = 200, sc = 2.2; // 20 °C sathi
      g.fillStyle = C.surface; g.fillRect(244, 30, 12, 254); g.strokeRect(244, 30, 12, 254);
      const yl = baseY - h * sc; g.fillStyle = LQ[st.lq].col.replace(/[\d.]+\)$/, "1)"); g.fillRect(246, Math.max(32, yl), 8, 284 - Math.max(32, yl));
      g.fillStyle = C.surface; g.fillRect(272, 30, 40, 254); g.strokeStyle = C.muted; g.lineWidth = 1; g.strokeRect(272, 30, 40, 254);
      for (let k = -30; k <= 75; k += 5) { const yy = baseY - k * sc; if (yy < 32 || yy > 282) continue; line(g, [[272, yy], [k % 10 ? 280 : 286, yy]], C.ink, 1); if (k % 20 === 0) D.text(g, String(k), 290, yy + 4, { size: 10, fam: "mono" }); }
      line(g, [[236, yl], [270, yl]], C.bad, 1.5);
      D.text(g, "h, mm", 272, 22, { size: 11, color: C.muted });
      D.text(g, ctx.fmt(st.bath, 1) + " °C", 470, 110, { size: 28, weight: 700, fam: "mono" });
      D.text(g, "h = " + ctx.fmt(h, 1) + " mm", 470, 150, { size: 18, weight: 700, fam: "mono" });
      D.text(g, T(LQ[st.lq].name) + ",  V₀ = 20 cm³,  S = 7 mm²", 470, 185, { size: 13, color: C.muted });
      D.text(g, "β = SΔh / (V₀Δt) + 3α", 470, 420, { size: 15, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 15. Gaz bosimining haroratga bog‘liqligi ============ */
  M.lab("L15", {
    title: ["O‘zgarmas hajmda gaz bosimining haroratga bog‘liqligini o‘rganish (Sharl qonuni). Absolyut nolni aniqlash", "Pressure of a gas versus temperature at constant volume (Charles's/Gay-Lussac's law). Finding absolute zero", "Зависимость давления газа от температуры при постоянном объёме (закон Шарля). Определение абсолютного нуля"],
    aim: ["Izoxorik jarayonda p(t) chiziqli ekanini tekshirish, bosimning termik koeffitsiyentini va absolyut nol haroratini ekstrapolyatsiya bilan topish.", "Check that p(t) is linear in an isochoric process, find the pressure coefficient and the temperature of absolute zero by extrapolation.", "Проверить линейность p(t) в изохорном процессе, найти термический коэффициент давления и температуру абсолютного нуля экстраполяцией."],
    virtual: ["Havo to‘ldirilgan metall shar suv hammomiga botirilgan va raqamli manometrga ulangan (absolyut bosim). Hammomni muzli suvdan qaynashgacha isiting, har bir barqaror haroratda bosimni yozing.", "A metal sphere filled with air is immersed in a water bath and connected to a digital gauge (absolute pressure). Heat the bath from ice water to boiling and record the pressure at each steady temperature.", "Металлический шар с воздухом погружён в водяную баню и соединён с цифровым манометром (абсолютное давление). Нагревайте баню от ледяной воды до кипения и записывайте давление при каждой установившейся температуре."],
    equipment: [["Havoli metall shar (V ≈ 0,5 L)", "Raqamli absolyut manometr (0,1 kPa)", "Isitgichli suv hammomi, muz", "Termometr"], ["Metal sphere with air (V ≈ 0.5 L)", "Digital absolute pressure gauge (0.1 kPa)", "Water bath with heater, ice", "Thermometer"], ["Металлический шар с воздухом (V ≈ 0,5 л)", "Цифровой манометр абсолютного давления (0,1 кПа)", "Водяная баня с нагревателем, лёд", "Термометр"]],
    theory: [["Ideal gaz uchun V = const da p = p₀(1 + γt), γ = 1/273,15 K⁻¹ — bosimning termik koeffitsiyenti.", "p(t) to‘g‘ri chizig‘i p = 0 ga ekstrapolyatsiya qilinsa t₀ = −1/γ ≈ −273 °C — absolyut nol. Shunda p ~ T.", "Kichik xatoliklar: manometr trubkasidagi «o‘lik» hajm xona haroratida qoladi va idish biroz kengayadi."], ["For an ideal gas at V = const, p = p₀(1 + γt), with γ = 1/273.15 K⁻¹ the pressure coefficient.", "Extrapolating the line p(t) to p = 0 gives t₀ = −1/γ ≈ −273 °C: absolute zero. Then p ~ T.", "Small errors: the 'dead' volume in the gauge tube stays at room temperature, and the vessel expands slightly."], ["Для идеального газа при V = const p = p₀(1 + γt), γ = 1/273,15 К⁻¹ — термический коэффициент давления.", "Экстраполяция прямой p(t) к p = 0 даёт t₀ = −1/γ ≈ −273 °C — абсолютный ноль. Тогда p ~ T.", "Малые погрешности: «мёртвый» объём трубки манометра остаётся при комнатной температуре, и сосуд немного расширяется."]],
    formulas: [
      { tex: "p=p_0(1+\\gamma t),\\qquad \\gamma=\\dfrac{k}{p_0}", note: ["Sharl qonuni", "Charles's law", "закон Шарля"] },
      { tex: "t_0=-\\dfrac{b}{k}=-\\dfrac{1}{\\gamma}", note: ["absolyut nol (p = kt + b)", "absolute zero (p = kt + b)", "абсолютный ноль (p = kt + b)"] },
    ],
    procedure: [["Hammomni 0 °C (muzli suv) holatida boshlang va bosimni yozing.", "Haroratni 10–15 K qadam bilan 95 °C gacha oshirib, har safar barqarorlashgach yozing.", "p(t) grafigini chizing; chiziqni p = 0 gacha davom ettiring.", "γ va t₀ ni toping, nazariy qiymat bilan solishtiring."], ["Start the bath at 0 °C (ice water) and record the pressure.", "Raise the temperature to 95 °C in 10–15 K steps, recording each time once settled.", "Plot p(t) and extend the line down to p = 0.", "Find γ and t₀ and compare with theory."], ["Начните с бани при 0 °C (ледяная вода) и запишите давление.", "Повышайте температуру до 95 °C шагами 10–15 К, записывая каждый раз после установления.", "Постройте график p(t), продолжите прямую до p = 0.", "Найдите γ и t₀, сравните с теорией."]],
    questions: [["Sharl qonunini molekulyar-kinetik nazariya asosida tushuntiring.", "Nima uchun ekstrapolyatsiya bilan topilgan t₀ absolyut nol bo‘ladi?", "Real gazda past haroratda qonun qanday buziladi?", "O‘lik hajm t₀ ni qaysi tomonga siljitadi?"], ["Explain Charles's law using molecular-kinetic theory.", "Why is the extrapolated t₀ absolute zero?", "How does the law fail for a real gas at low temperature?", "In which direction does the dead volume shift t₀?"], ["Объясните закон Шарля на основе молекулярно-кинетической теории.", "Почему найденная экстраполяцией t₀ — абсолютный ноль?", "Как нарушается закон для реального газа при низких температурах?", "В какую сторону мёртвый объём смещает t₀?"]],
    safety: ["Qaynayotgan suv hammomiga qo‘l tiqmang, isitgichni suvsiz yoqmang.", "Do not put your hands into the boiling bath and never switch on the heater without water.", "Не опускайте руки в кипящую баню, не включайте нагреватель без воды."],
  });
  M.SIMS.L15 = function (ctx) {
    const T = ctx.T, Vs = 0.5, Vd = 0.003, Troom = 295.15, n_R = 100.0 * (Vs / 273.15 + Vd / Troom); // p0 ≈ 100 kPa da 0 °C
    const pOf = (t) => n_R / (Vs * (1 + 3.6e-5 * t) / (t + 273.15) + Vd / Troom);
    const st = { set: 0, bath: 0 };
    const S = ctx.canvas(800, 460);
    ctx.slider({ id: "set", label: L3(["Hammom harorati", "Bath temperature", "Температура бани"]), min: 0, max: 95, step: 5, value: 0, unit: "°C", digits: 0, onInput: (v) => { st.set = v; } });
    ctx.buttons([{ label: L3(["Yozish", "Record", "Записать"]), primary: true, onClick: () => { const t = Math.round(st.bath * 10) / 10; table.add({ t, p: Math.round((pOf(st.bath) + ctx.gauss(0.05)) * 10) / 10 }); } }]);
    const roT = ctx.readout({ label: L3(["Termometr", "Thermometer", "Термометр"]), unit: "°C", digits: 1 });
    const roP = ctx.readout({ label: L3(["Manometr", "Gauge", "Манометр"]), unit: "kPa", digits: 1 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "t", label: "t", unit: "°C", digits: 1 }, { key: "p", label: "p", unit: "kPa", digits: 1 }] });
    const chart = ctx.chart({ x: { label: "t", unit: "°C" }, y: { label: "p", unit: "kPa" }, fit: "line", xmin: -300, xmax: 100, ymin: 0, ymax: 140 });
    table.onChange = () => chart.set([{ label: L3(["o‘lchashlar", "measurements", "измерения"]), points: table.rows.map((r) => [r.t, r.p]) }]);
    ctx.results(() => {
      if (table.rows.length < 3) return [[L3(["Natija", "Result", "Результат"]), L3(["kamida 3 nuqta oling", "take at least 3 points", "снимите хотя бы 3 точки"])]];
      const f = ctx.linfit(table.rows.map((r) => [r.t, r.p])), t0 = -f.b / f.k;
      return [["k = Δp/Δt", ctx.fmt(f.k, 4) + " kPa/K"], ["p₀ (0 °C)", ctx.fmt(f.b, 1) + " kPa"], ["γ = k/p₀", ctx.fmt(f.k / f.b * 1e3, 3) + "·10⁻³ K⁻¹  (1/273.15 K = " + ctx.fmt(3.661, 3) + "·10⁻³)"], [L3(["Absolyut nol t₀", "Absolute zero t₀", "Абсолютный ноль t₀"]), ctx.fmt(t0, 0) + " °C", true], ["R²", ctx.fmt(f.r2, 5)]];
    });
    ctx.loop((dt) => {
      st.bath += (st.set - st.bath) * (1 - Math.exp(-dt * 4 / 12));
      const p = pOf(st.bath); roT.set(st.bath); roP.set(p);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const warm = st.bath / 95;
      g.fillStyle = `rgba(${110 + 120 * warm},${170 - 50 * warm},${235 - 120 * warm},.38)`; g.fillRect(100, 220, 280, 190); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(100, 200, 280, 210);
      if (st.bath < 3) for (let k = 0; k < 6; k++) { g.fillStyle = "rgba(235,245,255,.9)"; g.save(); g.translate(130 + k * 40, 232 + (k % 2) * 6); g.rotate(k); g.fillRect(-10, -10, 20, 20); g.restore(); }
      if (st.bath > 90) for (let k = 0; k < 8; k++) { const yy = 400 - ((Date.now() / 7 + k * 23) % 170); g.strokeStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(120 + k * 32, yy, 3, 0, TAU); g.stroke(); }
      g.fillStyle = "#d9dde3"; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(240, 320, 62, 0, TAU); g.fill(); g.stroke();
      // molekulalar
      const vsc = Math.sqrt((st.bath + 273.15) / 300);
      for (let k = 0; k < 26; k++) { const a = k * 2.399 + Date.now() / 1000 * vsc * (1 + (k % 5) * 0.3), rr = 12 + (k * 37) % 44; g.fillStyle = C.accent; g.beginPath(); g.arc(240 + rr * Math.cos(a), 320 + rr * Math.sin(a * 1.3), 3, 0, TAU); g.fill(); }
      line(g, [[240, 258], [240, 120], [520, 120], [520, 160]], C.ink, 3);
      g.fillStyle = C.ink; D.rrect(g, 450, 160, 160, 80, 10); g.fill();
      D.text(g, ctx.fmt(p, 1), 530, 210, { size: 28, align: "center", fam: "mono", color: "#7fe0a0", weight: 700 }); D.text(g, "kPa", 530, 232, { size: 12, align: "center", color: "#7fe0a0" });
      D.text(g, ctx.fmt(st.bath, 1) + " °C", 450, 300, { size: 26, weight: 700, fam: "mono" });
      D.text(g, "V = const", 450, 335, { size: 14, color: C.muted });
      D.text(g, "p = p₀(1 + γt)", 450, 420, { size: 16, weight: 700, fam: "mono", color: C.accent });
    });
  };
})(window.MOL);
