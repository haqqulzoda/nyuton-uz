/* Molekulyar fizika — laboratoriya ishlari 1–5 */
(function (M) {
  const L3 = M.L3;
  const A3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
  /* laboratoriya tavsifi: maydonlar [uz, en, ru] ko‘rinishida */
  M.lab = (k, o) => {
    const r = {};
    for (const f in o) {
      if (f === "formulas") r.formulas = o.formulas.map((x) => ({ tex: x.tex, note: A3(x.note) }));
      else r[f] = A3(o[f]);
    }
    M.LABINFO[k] = r;
  };
  const TAU = Math.PI * 2;
  const line = (g, pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); };
  M.labLine = line;
  /* U-simon manometr */
  const manometer = (g, C, D, x, yMid, h, scale, lab) => {
    const hp = h * scale / 2;
    g.fillStyle = C.surface; g.fillRect(x - 30, yMid - 150, 60, 300); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(x - 30, yMid - 150, 60, 300);
    for (let k = -14; k <= 14; k++) { const y = yMid + k * 10; line(g, [[x - 30, y], [x - (k % 5 ? 24 : 18), y]], C.muted, 1); }
    g.fillStyle = "rgba(70,140,230,.75)";
    g.fillRect(x - 18, yMid + hp, 8, 150 - hp); g.fillRect(x + 10, yMid - hp, 8, 150 + hp);
    g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(x - 18, yMid - 150, 8, 300); g.strokeRect(x + 10, yMid - 150, 8, 300);
    if (lab) D.text(g, lab, x, yMid - 160, { size: 12, align: "center", weight: 700 });
  };
  M.manometer = manometer;

  /* ============ 1. Kleman–Dezorm ============ */
  M.lab("L01", {
    title: ["Gazlar issiqlik sig‘imlari nisbati Cp/Cv ni Kleman–Dezorm usuli bilan aniqlash", "Determining the ratio Cp/Cv of gases by the Clément–Desormes method", "Определение отношения теплоёмкостей Cp/Cv газов методом Клемана–Дезорма"],
    aim: ["Adiabatik va izoxorik jarayonlarni o‘rganish, γ = Cp/Cv ni o‘lchash va uni molekulalar erkinlik darajalari bilan bog‘lash.", "Study adiabatic and isochoric processes, measure γ = Cp/Cv and relate it to molecular degrees of freedom.", "Изучить адиабатный и изохорный процессы, измерить γ = Cp/Cv и связать его со степенями свободы молекул."],
    virtual: ["Ballonga nasos bilan gaz damlanadi, U-simon manometr ortiqcha bosimni ko‘rsatadi. Harorat tenglashgach (h₁) klapan qisqa ochiladi; keyin gaz isib, bosim h₂ gacha ko‘tariladi. Barqaror ko‘rsatkichlar jadvalga avtomatik yoziladi. Klapan ochiq turish vaqtini o‘zgartirib, xatolik qanday paydo bo‘lishini ko‘ring.", "Gas is pumped into a flask and a U-tube manometer shows the excess pressure. After the temperature settles (h₁) the valve is opened briefly; then the gas warms and the pressure rises to h₂. Steady readings are logged to the table automatically. Change how long the valve stays open and see how an error appears.", "Насосом в баллон накачивают газ, U-образный манометр показывает избыточное давление. После выравнивания температуры (h₁) клапан ненадолго открывают; затем газ нагревается и давление поднимается до h₂. Установившиеся показания записываются в таблицу автоматически. Меняя время открытия клапана, посмотрите, как возникает погрешность."],
    equipment: [["Shisha ballon (≈ 20 L), kran va klapan", "Rezina nasos (nok)", "Suvli U-simon manometr", "Sekundomer"], ["Glass flask (≈ 20 L) with tap and valve", "Rubber pump (bulb)", "Water U-tube manometer", "Stopwatch"], ["Стеклянный баллон (≈ 20 л) с краном и клапаном", "Резиновый насос (груша)", "Водяной U-образный манометр", "Секундомер"]],
    theory: [["Gaz damlanganda u siqilib qiziydi; harorat xona haroratiga tenglashgach ortiqcha bosim h₁ bo‘ladi (1-holat).", "Klapan qisqa ochilganda gaz atmosfera bosimigacha adiabatik kengayib soviydi (2-holat). Klapan yopilgach gaz izoxorik isiydi va bosim h₂ gacha ortadi (3-holat).", "1 → 2 adiabata va 1, 3 holatlarning izotermasi tenglamalaridan, kichik bosim farqlarida: γ = h₁/(h₁ − h₂). Havo uchun nazariy qiymat γ = 1,40 (i = 5)."], ["Pumping compresses and heats the gas; once it cools back to room temperature the excess pressure is h₁ (state 1).", "When the valve opens briefly the gas expands adiabatically to atmospheric pressure and cools (state 2). After the valve closes the gas warms at constant volume and the pressure rises to h₂ (state 3).", "From the adiabat 1 → 2 and the isotherm through states 1 and 3, for small pressure differences: γ = h₁/(h₁ − h₂). For air theory gives γ = 1.40 (i = 5)."], ["При накачивании газ сжимается и нагревается; когда температура сравняется с комнатной, избыточное давление h₁ (состояние 1).", "При кратком открытии клапана газ адиабатно расширяется до атмосферного давления и охлаждается (состояние 2). После закрытия клапана газ изохорно нагревается, давление растёт до h₂ (состояние 3).", "Из уравнений адиабаты 1 → 2 и изотермы через состояния 1 и 3 при малых перепадах давления: γ = h₁/(h₁ − h₂). Для воздуха теория даёт γ = 1,40 (i = 5)."]],
    formulas: [
      { tex: "\\gamma=\\dfrac{C_p}{C_V}=\\dfrac{h_1}{h_1-h_2}", note: ["ishchi formula", "working formula", "рабочая формула"] },
      { tex: "\\gamma=\\dfrac{i+2}{i}", note: ["nazariy qiymat", "theoretical value", "теоретическое значение"] },
    ],
    procedure: [["Gazni tanlang. «Havo damlash» ni 3–4 marta bosing (h ≈ 20 cm).", "Manometr ko‘rsatkichi barqarorlashguncha kuting — bu h₁.", "Klapan vaqtini ≈ 0,5 s qilib «Klapanni ochish» ni bosing.", "Bosim yana barqarorlashgach h₂ yoziladi; tajribani 5 marta takrorlang.", "Klapan vaqtini 2–3 s qilib natija qanday o‘zgarishini tahlil qiling."], ["Choose the gas. Press Pump 3–4 times (h ≈ 20 cm).", "Wait until the manometer reading settles: this is h₁.", "Set the valve time to ≈ 0.5 s and press Open valve.", "When the pressure settles again h₂ is recorded; repeat 5 times.", "Set the valve time to 2–3 s and analyse how the result changes."], ["Выберите газ. Нажмите «Накачать» 3–4 раза (h ≈ 20 см).", "Дождитесь установления показаний манометра — это h₁.", "Установите время клапана ≈ 0,5 с и нажмите «Открыть клапан».", "Когда давление снова установится, h₂ будет записано; повторите опыт 5 раз.", "Установите время клапана 2–3 с и проанализируйте, как меняется результат."]],
    questions: [["Nima uchun damlashdan keyin manometr ko‘rsatkichi kamayadi?", "Qaysi jarayonlar adiabatik va izoxorik?", "γ = h₁/(h₁ − h₂) formulasini keltirib chiqaring.", "Klapan uzoq ochiq tursa γ qanday chiqadi va nima uchun?", "Argon va CO₂ uchun γ nega turlicha?"], ["Why does the manometer reading fall after pumping?", "Which processes are adiabatic and which isochoric?", "Derive γ = h₁/(h₁ − h₂).", "What happens to γ if the valve stays open too long, and why?", "Why is γ different for argon and CO₂?"], ["Почему после накачивания показания манометра уменьшаются?", "Какие процессы адиабатные, а какие изохорные?", "Выведите формулу γ = h₁/(h₁ − h₂).", "Каким получится γ при долгом открытии клапана и почему?", "Почему γ различен для аргона и CO₂?"]],
    safety: ["Ballonga juda ko‘p havo damlamang — manometrdan suv otilib chiqishi mumkin.", "Do not over-pump the flask, or water may be blown out of the manometer.", "Не перекачивайте баллон — вода может выплеснуться из манометра."],
  });

  M.SIMS.L01 = function (ctx) {
    const T = ctx.T;
    const GAS = { air: { name: L3(["havo", "air", "воздух"]), g: 1.40 }, ar: { name: L3(["argon", "argon", "аргон"]), g: 1.67 }, co2: { name: L3(["karbonat angidrid CO₂", "carbon dioxide CO₂", "углекислый газ CO₂"]), g: 1.30 } };
    const st = { gas: "air", h: 0, hEq: 0, phase: "idle", t: 0, open: 0.5, h1: 0, h2t: 0, flash: 0 };
    const S = ctx.canvas(800, 460);
    ctx.select({ id: "gas", label: L3(["Gaz", "Gas", "Газ"]), value: st.gas, options: Object.keys(GAS).map((k) => ({ value: k, label: GAS[k].name })), onChange: (v) => { st.gas = v; st.h = st.hEq = 0; st.phase = "idle"; } });
    ctx.slider({ id: "open", label: L3(["Klapan ochiq turish vaqti", "Valve open time", "Время открытия клапана"]), min: 0.2, max: 3, step: 0.1, value: 0.5, unit: "s", digits: 1, onInput: (v) => { st.open = v; } });
    ctx.buttons([
      { label: L3(["Havo damlash", "Pump", "Накачать"]), primary: true, onClick: () => { if (st.phase === "open") return; st.hEq = Math.min(28, st.hEq + 5 + ctx.gauss(0.6)); st.h = st.hEq * 1.35; st.phase = "settle1"; st.t = 0; } },
      { label: L3(["Klapanni ochish", "Open valve", "Открыть клапан"]), onClick: () => { if (st.hEq < 3) return; st.h1 = st.hEq; st.phase = "open"; st.t = 0; st.flash = 1; } },
    ]);
    const roH = ctx.readout({ label: L3(["Manometr h", "Manometer h", "Манометр h"]), unit: "cm", digits: 1 });
    const roP = ctx.readout({ label: L3(["Holat", "State", "Состояние"]) });
    ctx.note(L3(["Damlang, h₁ barqarorlashishini kuting, so‘ng klapanni oching. h₂ barqarorlashganda o‘lchash jadvalga yoziladi.", "Pump, wait for h₁ to settle, then open the valve. When h₂ settles the measurement is logged to the table.", "Накачайте, дождитесь установления h₁, затем откройте клапан. Когда h₂ установится, измерение запишется в таблицу."]));
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "gas", label: L3(["Gaz", "Gas", "Газ"]) }, { key: "open", label: "τ", unit: "s", digits: 1 }, { key: "h1", label: "h₁", unit: "cm", digits: 1 }, { key: "h2", label: "h₂", unit: "cm", digits: 1 }, { key: "g", label: "γ", digits: 3 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.gas = T(GAS[r.key].name); }));
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.gas);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const gs = rows.map((r) => r.g), m = ctx.mean(gs), sd = gs.length > 1 ? Math.sqrt(gs.reduce((a, x) => a + (x - m) ** 2, 0) / (gs.length * (gs.length - 1))) : 0;
      return [[L3(["γ (o‘rtacha)", "γ (mean)", "γ (среднее)"]), ctx.fmt(m, 3) + (sd ? " ± " + ctx.fmt(2.78 * sd, 3) : ""), true],
        [L3(["Nazariy qiymat", "Theoretical value", "Теоретическое значение"]), ctx.fmt(GAS[st.gas].g, 2)],
        [L3(["Erkinlik darajalari i = 2/(γ − 1)", "Degrees of freedom i = 2/(γ − 1)", "Степени свободы i = 2/(γ − 1)"]), ctx.fmt(2 / (m - 1), 1)]];
    });
    const stateTxt = { idle: L3(["tayyor", "ready", "готово"]), settle1: L3(["harorat tenglashmoqda…", "temperature settling…", "температура выравнивается…"]), open: L3(["klapan ochiq", "valve open", "клапан открыт"]), settle2: L3(["gaz isimoqda…", "gas warming…", "газ нагревается…"]) };
    ctx.loop((dt) => {
      const sp = 3; st.t += dt * sp; st.flash = Math.max(0, st.flash - dt * 2);
      const gm = GAS[st.gas].g;
      if (st.phase === "settle1") { st.h += (st.hEq - st.h) * (1 - Math.exp(-dt * sp / 4)); }
      else if (st.phase === "open") { st.h = Math.max(0, st.h - dt * sp * 60); if (st.t >= st.open) { st.phase = "settle2"; st.t = 0; st.h2t = st.h1 * (1 - 1 / gm) * Math.exp(-Math.max(0, st.open - 0.2) / 10); st.h = 0; } }
      else if (st.phase === "settle2") { st.h += (st.h2t - st.h) * (1 - Math.exp(-dt * sp / 4)); if (st.t > 22) { const h1 = Math.round((st.h1 + ctx.gauss(0.08)) * 10) / 10, h2 = Math.round((st.h2t + ctx.gauss(0.08)) * 10) / 10; table.add({ key: st.gas, gas: T(GAS[st.gas].name), open: st.open, h1, h2, g: h1 / (h1 - h2) }); st.phase = "idle"; st.hEq = st.h2t; } }
      roH.set(st.h); roP.set(T(stateTxt[st.phase]));
      draw();
    });
    function draw() {
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // ballon
      g.fillStyle = "rgba(180,210,240,.35)"; g.strokeStyle = C.ink; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(180, 120); g.lineTo(180, 90); g.lineTo(220, 90); g.lineTo(220, 120); g.bezierCurveTo(330, 130, 330, 400, 200, 400); g.bezierCurveTo(70, 400, 70, 130, 180, 120); g.closePath(); g.fill(); g.stroke();
      // klapan
      g.fillStyle = st.phase === "open" ? C.bad : C.metal; g.fillRect(186, 60, 28, 30);
      if (st.phase === "open") for (let k = 0; k < 4; k++) D.arrow(g, 200, 55 - k * 8, 200 + (k - 1.5) * 12, 30 - k * 8, C.bad, 1.6);
      // nasos trubkasi
      line(g, [[300, 250], [370, 250], [370, 330]], C.ink, 3); g.fillStyle = "#b03a2e"; g.beginPath(); g.ellipse(370, 355, 18, 26, 0, 0, TAU); g.fill();
      // manometr
      line(g, [[90, 250], [40, 250], [40, 300]], C.ink, 3);
      manometer(g, C, D, 560, 240, st.h, 6, "h, cm");
      line(g, [[250, 160], [520, 160], [520, 90], [542, 90]], C.ink, 3);
      D.text(g, ctx.fmt(st.h, 1) + " cm", 640, 245, { size: 20, weight: 700, fam: "mono" });
      D.text(g, T(GAS[st.gas].name), 120, 440, { size: 14, weight: 700 });
      D.text(g, "γ = h₁ / (h₁ − h₂)", 600, 420, { size: 16, weight: 700, fam: "mono", color: C.accent, align: "center" });
    }
  };

  /* ============ 2. Ryuxardt usuli ============ */
  M.lab("L02", {
    title: ["Havoning adiabata ko‘rsatkichini Ryuxardt usuli bilan aniqlash", "Determining the adiabatic index of air by Rüchardt's method", "Определение показателя адиабаты воздуха методом Рюхардта"],
    aim: ["Gaz «prujinasi»dagi sharcha tebranishlari davrini o‘lchab, γ ni aniqlash.", "Determine γ by measuring the period of a ball oscillating on a gas 'spring'.", "Определить γ, измеряя период колебаний шарика на газовой «пружине»."],
    virtual: ["Katta idish bo‘yniga silliq shisha nay ulangan, unda sharcha zich sirpanadi. Sharcha tushirilganda u gaz ustida so‘nuvchi tebranadi. «20 ta tebranishni o‘lchash» sekundomer bilan 20 davr vaqtini o‘lchaydi.", "A smooth glass tube is fitted to the neck of a large vessel and a ball slides tightly inside it. Released, the ball oscillates on the gas with damping. Measure 20 oscillations times 20 periods with the stopwatch.", "К горлу большого сосуда присоединена гладкая стеклянная трубка, в которой плотно скользит шарик. Отпущенный шарик совершает затухающие колебания на газе. «Измерить 20 колебаний» засекает время 20 периодов секундомером."],
    equipment: [["Hajmi V bo‘lgan shisha idish", "Ichki diametri d bo‘lgan aniq kalibrlangan nay", "Po‘lat sharcha (m, d)", "Sekundomer, barometr"], ["Glass vessel of volume V", "Precision bore tube of inner diameter d", "Steel ball (m, d)", "Stopwatch, barometer"], ["Стеклянный сосуд объёмом V", "Прецизионная трубка внутренним диаметром d", "Стальной шарик (m, d)", "Секундомер, барометр"]],
    theory: [["Sharcha muvozanatdan x ga siljisa, gaz hajmi Sx ga o‘zgaradi. Tebranishlar tez bo‘lgani uchun jarayon adiabatik: dp = −γp·dV/V.", "Qaytaruvchi kuch F = −(γpS²/V)x, ya’ni sharcha garmonik tebranadi va davri T = 2π√(mV/(γpS²)).", "Bundan γ = 4π²mV/(T²pS²), bunda p = p₀ + mg/S — gazdagi muvozanat bosimi."], ["If the ball moves x from equilibrium, the gas volume changes by Sx. The oscillations are fast, so the process is adiabatic: dp = −γp·dV/V.", "The restoring force is F = −(γpS²/V)x, so the ball oscillates harmonically with period T = 2π√(mV/(γpS²)).", "Hence γ = 4π²mV/(T²pS²), where p = p₀ + mg/S is the equilibrium gas pressure."], ["При смещении шарика на x объём газа меняется на Sx. Колебания быстрые, поэтому процесс адиабатный: dp = −γp·dV/V.", "Возвращающая сила F = −(γpS²/V)x, то есть шарик колеблется гармонически с периодом T = 2π√(mV/(γpS²)).", "Отсюда γ = 4π²mV/(T²pS²), где p = p₀ + mg/S — равновесное давление газа."]],
    formulas: [
      { tex: "T=2\\pi\\sqrt{\\dfrac{mV}{\\gamma pS^{2}}}", note: ["tebranish davri", "period of oscillation", "период колебаний"] },
      { tex: "\\gamma=\\dfrac{4\\pi^{2}mV}{T^{2}pS^{2}},\\qquad p=p_0+\\dfrac{mg}{S}", note: ["ishchi formula", "working formula", "рабочая формула"] },
    ],
    procedure: [["Idish hajmini va gazni tanlang.", "«Sharchani tushirish» ni bosing.", "«20 ta tebranishni o‘lchash» bilan 20 davr vaqtini oling (5 marta).", "Boshqa hajm bilan takrorlang va γ ni solishtiring."], ["Choose the vessel volume and the gas.", "Press Release ball.", "Use Measure 20 oscillations to time 20 periods (5 times).", "Repeat with another volume and compare γ."], ["Выберите объём сосуда и газ.", "Нажмите «Отпустить шарик».", "Кнопкой «Измерить 20 колебаний» измерьте время 20 периодов (5 раз).", "Повторите с другим объёмом и сравните γ."]],
    questions: [["Nima uchun jarayonni adiabatik deb hisoblaymiz?", "Davr formulasini keltirib chiqaring.", "Ishqalanish va gaz sizishi natijaga qanday ta’sir qiladi?", "Hajm 2 marta ortsa davr qanday o‘zgaradi?"], ["Why do we treat the process as adiabatic?", "Derive the formula for the period.", "How do friction and gas leakage affect the result?", "How does the period change if the volume doubles?"], ["Почему процесс считают адиабатным?", "Выведите формулу периода.", "Как трение и утечка газа влияют на результат?", "Как изменится период при удвоении объёма?"]],
    safety: ["Sharchani nayga ehtiyotkorlik bilan tushiring, shisha nayni urib sindirmang.", "Insert the ball carefully so as not to crack the glass tube.", "Опускайте шарик в трубку осторожно, чтобы не разбить стекло."],
  });

  M.SIMS.L02 = function (ctx) {
    const T = ctx.T;
    const GAS = { air: { name: L3(["havo", "air", "воздух"]), g: 1.40 }, ar: { name: L3(["argon", "argon", "аргон"]), g: 1.67 }, co2: { name: L3(["CO₂", "CO₂", "CO₂"]), g: 1.30 } };
    const m = 0.0166, d = 0.016, Sa = Math.PI * d * d / 4, p0 = 101325, p = p0 + m * 9.81 / Sa;
    const st = { gas: "air", V: 5e-3, t: 0, A: 0, run: false, timing: 0, tm: 0 };
    const S = ctx.canvas(800, 460);
    const period = () => 2 * Math.PI * Math.sqrt(m * st.V / (GAS[st.gas].g * p * Sa * Sa));
    ctx.select({ id: "gas", label: L3(["Gaz", "Gas", "Газ"]), value: st.gas, options: Object.keys(GAS).map((k) => ({ value: k, label: GAS[k].name })), onChange: (v) => { st.gas = v; st.A = 0; } });
    ctx.select({ id: "V", label: L3(["Idish hajmi", "Vessel volume", "Объём сосуда"]), value: "5", options: [{ value: "2", label: "2 L" }, { value: "5", label: "5 L" }, { value: "10", label: "10 L" }], onChange: (v) => { st.V = +v * 1e-3; st.A = 0; } });
    ctx.buttons([
      { label: L3(["Sharchani tushirish", "Release ball", "Отпустить шарик"]), primary: true, onClick: () => { st.t = 0; st.A = 1; } },
      { label: L3(["20 ta tebranishni o‘lchash", "Measure 20 oscillations", "Измерить 20 колебаний"]), onClick: () => { if (st.A < 0.3) { st.t = 0; st.A = 1; } st.timing = 20 * period(); st.tm = 0; } },
    ]);
    const roT = ctx.readout({ label: L3(["Sekundomer", "Stopwatch", "Секундомер"]), unit: "s", digits: 2 });
    ctx.readout({ label: L3(["Sharcha", "Ball", "Шарик"]) }).set("m = 16,6 g, d = 16 mm");
    ctx.note(L3(["Har bir o‘lchashdan oldin sharchani qayta tushiring: tebranishlar so‘nadi.", "Release the ball again before each measurement: the oscillations die away.", "Перед каждым измерением отпускайте шарик снова: колебания затухают."]));
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "gas", label: L3(["Gaz", "Gas", "Газ"]) }, { key: "V", label: "V", unit: "L", digits: 0 }, { key: "t20", label: "t₂₀", unit: "s", digits: 2 }, { key: "T", label: "T", unit: "s", digits: 3 }, { key: "g", label: "γ", digits: 3 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.gas = T(GAS[r.key].name); }));
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.gas);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const gs = rows.map((r) => r.g), mm = ctx.mean(gs);
      return [[L3(["γ (o‘rtacha)", "γ (mean)", "γ (среднее)"]), ctx.fmt(mm, 3), true], [L3(["Nazariy qiymat", "Theoretical value", "Теоретическое значение"]), ctx.fmt(GAS[st.gas].g, 2)], [L3(["Muvozanat bosimi p", "Equilibrium pressure p", "Равновесное давление p"]), ctx.fmt(p / 1000, 2) + " kPa"]];
    });
    ctx.loop((dt) => {
      st.t += dt;
      if (st.timing > 0) { st.tm += dt * 4; if (st.tm >= st.timing) { const t20 = st.timing + ctx.gauss(0.08); const Tp = t20 / 20; table.add({ key: st.gas, gas: T(GAS[st.gas].name), V: st.V * 1e3, t20, T: Tp, g: 4 * Math.PI ** 2 * m * st.V / (Tp * Tp * p * Sa * Sa) }); st.tm = st.timing; st.timing = 0; } }
      roT.set(st.timing > 0 ? st.tm : st.tm);
      const Tp = period(), x = st.A * Math.exp(-st.t / 25) * Math.cos(TAU * st.t / Tp);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const sc = Math.cbrt(st.V / 5e-3);
      g.fillStyle = "rgba(180,210,240,.35)"; g.strokeStyle = C.ink; g.lineWidth = 2.5;
      const cx = 250, by = 420, R = 95 * sc;
      g.beginPath(); g.arc(cx, by - R, R, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = C.surface; g.fillRect(cx - 9, 60, 18, by - 2 * R - 60 + 8); g.strokeRect(cx - 9, 60, 18, by - 2 * R - 60 + 8);
      const y0 = 160 + x * 60; D.ball(g, cx, y0, 9, "#8c96a3");
      line(g, [[cx + 20, 160], [cx + 40, 160]], C.muted, 1, [3, 3]);
      // sekundomer
      const sx = 600, sy = 160, Rs = 64; g.fillStyle = C.surface; g.beginPath(); g.arc(sx, sy, Rs, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke();
      const a = -Math.PI / 2 + (st.tm % 60) / 60 * TAU; D.arrow(g, sx, sy, sx + (Rs - 14) * Math.cos(a), sy + (Rs - 14) * Math.sin(a), C.bad, 2.4);
      D.text(g, ctx.fmt(st.tm, 2) + " s", sx, sy + Rs + 28, { size: 18, align: "center", weight: 700, fam: "mono" });
      D.text(g, "T = 2π√(mV/(γpS²))", 470, 380, { size: 15, weight: 700, fam: "mono", color: C.accent });
      D.text(g, "V = " + Math.round(st.V * 1e3) + " L, " + T(GAS[st.gas].name), 80, 40, { size: 14, weight: 700 });
    });
  };

  /* ============ 3. Havoning ichki ishqalanishi ============ */
  M.lab("L03", {
    title: ["Havoning ichki ishqalanish koeffitsiyenti va molekulalarning erkin yugurish yo‘lini aniqlash", "Determining the viscosity of air and the mean free path of molecules", "Определение коэффициента внутреннего трения воздуха и длины свободного пробега молекул"],
    aim: ["Kapillyar orqali havo oqimi tezligini o‘lchab, Puazeyl formulasi bo‘yicha η ni, so‘ng kinetik nazariya bo‘yicha λ va d ni topish.", "Measure the flow of air through a capillary, find η from Poiseuille's formula and then λ and d from kinetic theory.", "Измерив расход воздуха через капилляр, найти η по формуле Пуазейля, затем λ и d по кинетической теории."],
    virtual: ["Aspirator (suvli idish) jo‘mragi ochilganda suv oqib chiqadi va idishga kapillyar orqali havo so‘riladi. Manometr bosim farqi Δh ni ko‘rsatadi. V = 200 mL suv oqib chiqqan vaqt t avtomatik o‘lchanadi (animatsiya tezlashtirilgan).", "When the aspirator tap is opened water flows out and air is drawn into the vessel through a capillary. The manometer shows the pressure difference Δh. The time t for V = 200 mL of water to flow out is measured automatically (the animation is accelerated).", "При открытии крана аспиратора вода вытекает, и в сосуд через капилляр засасывается воздух. Манометр показывает разность давлений Δh. Время t вытекания V = 200 мл воды измеряется автоматически (анимация ускорена)."],
    equipment: [["Aspirator (jo‘mrakli suv idishi)", "Kapillyar: r = 0,30 mm, l = 10 cm", "Suvli manometr", "O‘lchov silindri, sekundomer, termometr, barometr"], ["Aspirator (water vessel with tap)", "Capillary: r = 0.30 mm, l = 10 cm", "Water manometer", "Measuring cylinder, stopwatch, thermometer, barometer"], ["Аспиратор (сосуд с водой и краном)", "Капилляр: r = 0,30 мм, l = 10 см", "Водяной манометр", "Мерный цилиндр, секундомер, термометр, барометр"]],
    theory: [["Kapillyardagi laminar gaz oqimi uchun Puazeyl formulasi: V = πr⁴Δp·t/(8ηl), Δp = ρ_s gΔh. Undan η = πr⁴ρ_s gΔh·t/(8lV).", "Kinetik nazariya: η = ⅓ρ⟨v⟩λ, demak λ = 3η/(ρ⟨v⟩), bunda ρ = pM/(RT), ⟨v⟩ = √(8RT/(πM)).", "Effektiv diametr: d = √(kT/(√2πλp)). Havo uchun d ≈ 3,7·10⁻¹⁰ m."], ["For laminar gas flow in a capillary Poiseuille's formula gives V = πr⁴Δp·t/(8ηl), Δp = ρ_w gΔh. Hence η = πr⁴ρ_w gΔh·t/(8lV).", "Kinetic theory: η = ⅓ρ⟨v⟩λ, so λ = 3η/(ρ⟨v⟩), where ρ = pM/(RT) and ⟨v⟩ = √(8RT/(πM)).", "Effective diameter: d = √(kT/(√2πλp)). For air d ≈ 3.7·10⁻¹⁰ m."], ["Для ламинарного течения газа в капилляре формула Пуазейля: V = πr⁴Δp·t/(8ηl), Δp = ρв gΔh. Отсюда η = πr⁴ρв gΔh·t/(8lV).", "Кинетическая теория: η = ⅓ρ⟨v⟩λ, значит λ = 3η/(ρ⟨v⟩), где ρ = pM/(RT), ⟨v⟩ = √(8RT/(πM)).", "Эффективный диаметр: d = √(kT/(√2πλp)). Для воздуха d ≈ 3,7·10⁻¹⁰ м."]],
    formulas: [
      { tex: "\\eta=\\dfrac{\\pi r^{4}\\rho_s g\\,\\Delta h\\,t}{8\\,l\\,V}", note: ["Puazeyl bo‘yicha qovushqoqlik", "viscosity from Poiseuille", "вязкость по Пуазейлю"] },
      { tex: "\\lambda=\\dfrac{3\\eta}{\\rho\\langle v\\rangle},\\qquad d=\\sqrt{\\dfrac{kT}{\\sqrt2\\,\\pi\\lambda p}}", note: ["erkin yugurish yo‘li va effektiv diametr", "mean free path and effective diameter", "длина свободного пробега и эффективный диаметр"] },
    ],
    procedure: [["Xona haroratini o‘rnating.", "Jo‘mrak ochilishini sozlab Δh ni 6–10 cm qiling.", "«O‘lchashni boshlash» ni bosing: 200 mL suv oqib chiqqan vaqt yoziladi.", "Turli Δh da 4–5 marta takrorlang; η, λ va d natijalar kartasida chiqadi."], ["Set the room temperature.", "Adjust the tap so that Δh is 6–10 cm.", "Press Start measurement: the time for 200 mL to flow out is recorded.", "Repeat 4–5 times at different Δh; η, λ and d appear in the results card."], ["Установите температуру помещения.", "Регулируя кран, установите Δh 6–10 см.", "Нажмите «Начать измерение»: записывается время вытекания 200 мл.", "Повторите 4–5 раз при разных Δh; η, λ и d появятся в карте результатов."]],
    questions: [["Gazning ichki ishqalanishi qanday mexanizm bilan yuzaga keladi?", "Nima uchun gaz qovushqoqligi bosimga bog‘liq emas?", "Harorat ortsa havo qovushqoqligi qanday o‘zgaradi?", "Oqim laminar ekanini qanday tekshirish mumkin?"], ["What mechanism produces internal friction in a gas?", "Why does gas viscosity not depend on pressure?", "How does the viscosity of air change with temperature?", "How can you check that the flow is laminar?"], ["Каков механизм внутреннего трения в газе?", "Почему вязкость газа не зависит от давления?", "Как меняется вязкость воздуха с ростом температуры?", "Как проверить, что течение ламинарно?"]],
    safety: ["Suv to‘kilib ketmasligi uchun o‘lchov silindrini jo‘mrak ostiga to‘g‘ri qo‘ying.", "Place the measuring cylinder correctly under the tap so that no water is spilled.", "Правильно ставьте мерный цилиндр под кран, чтобы не пролить воду."],
  });

  M.SIMS.L03 = function (ctx) {
    const r = 3e-4, l = 0.1, V = 2e-4, rho_w = 1000, Mair = 0.029, R = 8.314, k = 1.380649e-23, p = 100500;
    const etaAir = (Tk) => 1.716e-5 * Math.pow(Tk / 273.15, 1.5) * (273.15 + 110.4) / (Tk + 110.4);
    const st = { tc: 22, open: 0.5, dh: 0, run: false, tm: 0, ttot: 0, drained: 0 };
    const S = ctx.canvas(800, 460);
    ctx.slider({ id: "tc", label: L3(["Xona harorati", "Room temperature", "Температура помещения"]), min: 16, max: 32, step: 1, value: 22, unit: "°C", digits: 0, onInput: (v) => { st.tc = v; } });
    ctx.slider({ id: "open", label: L3(["Jo‘mrak ochilishi", "Tap opening", "Открытие крана"]), min: 0.2, max: 1, step: 0.05, value: 0.5, digits: 2, onInput: (v) => { st.open = v; } });
    ctx.buttons([{ label: L3(["O‘lchashni boshlash", "Start measurement", "Начать измерение"]), primary: true, onClick: () => { st.run = true; st.tm = 0; st.drained = 0; } }]);
    const roH = ctx.readout({ label: "Δh", unit: "cm", digits: 1 });
    const roT = ctx.readout({ label: L3(["Sekundomer", "Stopwatch", "Секундомер"]), unit: "s", digits: 1 });
    const roV = ctx.readout({ label: L3(["Oqib chiqqan suv", "Water drained", "Вытекло воды"]), unit: "mL", digits: 0 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "tc", label: "t", unit: "°C", digits: 0 }, { key: "dh", label: "Δh", unit: "cm", digits: 1 }, { key: "t", label: "τ", unit: "s", digits: 1 }, { key: "eta", label: "η·10⁵", unit: "Pa·s", digits: 3 }] });
    ctx.results(() => {
      if (!table.rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const eta = ctx.mean(table.rows.map((x) => x.eta)) * 1e-5, Tk = 273.15 + ctx.mean(table.rows.map((x) => x.tc));
      const rho = p * Mair / (R * Tk), vm = Math.sqrt(8 * R * Tk / (Math.PI * Mair)), lam = 3 * eta / (rho * vm), d = Math.sqrt(k * Tk / (Math.SQRT2 * Math.PI * lam * p));
      return [[L3(["Qovushqoqlik η", "Viscosity η", "Вязкость η"]), ctx.fmt(eta * 1e5, 3) + "·10⁻⁵ Pa·s", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), ctx.fmt(etaAir(Tk) * 1e5, 3) + "·10⁻⁵ Pa·s"], [L3(["Erkin yugurish yo‘li λ", "Mean free path λ", "Длина свободного пробега λ"]), ctx.fmt(lam * 1e8, 2) + "·10⁻⁸ m", true], [L3(["Effektiv diametr d", "Effective diameter d", "Эффективный диаметр d"]), ctx.fmt(d * 1e10, 2) + "·10⁻¹⁰ m"]];
    });
    ctx.loop((dt) => {
      const tgt = st.run ? 3 + 9 * st.open : 0; st.dh += (tgt - st.dh) * (1 - Math.exp(-dt * 3));
      const Tk = 273.15 + st.tc, eta = etaAir(Tk);
      if (st.run && st.dh > 0.5) {
        const sp = 20, q = Math.PI * r ** 4 * rho_w * 9.81 * st.dh / 100 / (8 * eta * l);
        st.tm += dt * sp; st.drained += q * dt * sp;
        if (st.drained >= V) { const dhRead = Math.round(st.dh * 10) / 10; const tt = V / q * (1 + ctx.gauss(0.004)) + ctx.gauss(0.2); const e = Math.PI * r ** 4 * rho_w * 9.81 * dhRead / 100 * tt / (8 * l * V); table.add({ tc: st.tc, dh: dhRead, t: tt, eta: e * 1e5 }); st.run = false; st.ttot = tt; st.tm = tt; }
      }
      roH.set(st.dh); roT.set(st.tm); roV.set(Math.min(V, st.drained) * 1e6);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // aspirator
      const lvl = 1 - Math.min(1, st.drained / V) * 0.35;
      g.fillStyle = "rgba(70,140,230,.35)"; g.fillRect(200, 120 + 220 * (1 - lvl), 160, 220 * lvl); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(200, 120, 160, 220);
      // kapillyar
      line(g, [[280, 120], [280, 80], [120, 80]], C.ink, 2); g.fillStyle = C.metal; g.fillRect(110, 74, 10, 12); D.text(g, APP.T(L3(["kapillyar", "capillary", "капилляр"])), 60, 70, { size: 12, color: C.muted });
      // jo‘mrak va oqim
      line(g, [[360, 320], [400, 320]], C.ink, 3); g.fillStyle = C.metal; g.fillRect(398, 312, 14, 16);
      if (st.run) { g.strokeStyle = "rgba(70,140,230,.8)"; g.lineWidth = 2 + 2 * st.open; g.beginPath(); g.moveTo(412, 322); g.quadraticCurveTo(425, 340, 428, 400); g.stroke(); }
      g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(410, 360, 40, 70); g.fillStyle = "rgba(70,140,230,.45)"; const fv = Math.min(1, st.drained / V); g.fillRect(411, 430 - 68 * fv, 38, 68 * fv);
      // havo pufakchalari
      if (st.run) for (let kk = 0; kk < 5; kk++) { const yy = 330 - ((st.tm * 6 + kk * 40) % 200); g.strokeStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(280 + 4 * Math.sin(yy), yy, 3, 0, TAU); g.stroke(); }
      manometer(g, C, D, 600, 230, st.dh, 10, "Δh, cm");
      line(g, [[360, 140], [570, 140], [570, 80], [582, 80]], C.ink, 2);
      D.text(g, "η = πr⁴ρgΔh·t / (8lV)", 470, 420, { size: 14, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 4. Efirning kritik holati ============ */
  M.lab("L04", {
    title: ["Efirning kritik haroratini aniqlash. Kritik nuqtada suyuqlik–gaz fazaviy o‘tishi", "Determining the critical temperature of ether. The liquid–gas transition at the critical point", "Определение критической температуры эфира. Фазовый переход жидкость–газ в критической точке"],
    aim: ["Kritik holatga yaqinlashganda suyuqlik va bug‘ farqining yo‘qolishini kuzatish, kritik haroratni o‘lchash va Van-der-Vaals doimiylarini baholash.", "Watch the difference between liquid and vapour disappear near the critical state, measure the critical temperature and estimate the van der Waals constants.", "Наблюдать исчезновение различия жидкости и пара вблизи критического состояния, измерить критическую температуру и оценить постоянные Ван-дер-Ваальса."],
    virtual: ["Payvandlangan shisha ampulada etil efiri (dietil efir) va uning to‘yingan bug‘i bor; ampula kritik zichlikka yaqin to‘ldirilgan. Elektr pech uni sekin isitadi yoki sovitadi. Isitishda menisk yo‘qolgan, sovitishda qayta paydo bo‘lgan haroratni qayd qiling. Termometr pech haroratidan biroz orqada qoladi.", "A sealed glass ampoule holds diethyl ether and its saturated vapour, filled close to the critical density. An electric furnace heats or cools it slowly. Record the temperature at which the meniscus vanishes on heating and reappears on cooling. The thermometer lags slightly behind the furnace.", "Запаянная стеклянная ампула содержит диэтиловый эфир и его насыщенный пар; заполнение близко к критической плотности. Электропечь медленно нагревает или охлаждает её. Отметьте температуру исчезновения мениска при нагревании и его появления при охлаждении. Термометр немного отстаёт от печи."],
    equipment: [["Efirli payvandlangan ampula", "Shisha oynali elektr pech", "Termometr (0–250 °C)", "Reostat"], ["Sealed ampoule with ether", "Electric furnace with a glass window", "Thermometer (0–250 °C)", "Rheostat"], ["Запаянная ампула с эфиром", "Электропечь со стеклянным окном", "Термометр (0–250 °C)", "Реостат"]],
    theory: [["Harorat ortgan sari suyuqlik zichligi kamayadi, to‘yingan bug‘ zichligi esa ortadi; kritik haroratda ular tenglashadi va menisk yo‘qoladi. Efir uchun T_k = 193,6 °C, p_k = 3,64 MPa.", "Kritik nuqta yaqinida zichlik fluktuatsiyalari katta bo‘lib, modda yorug‘likni kuchli sochadi — kritik opalessensiya.", "Kritik parametrlardan Van-der-Vaals doimiylari: b = RT_k/(8p_k), a = 27R²T_k²/(64p_k)."], ["As temperature rises the liquid's density falls and the saturated vapour's rises; at the critical temperature they become equal and the meniscus vanishes. For ether T_c = 193.6 °C, p_c = 3.64 MPa.", "Near the critical point density fluctuations are large and the substance scatters light strongly: critical opalescence.", "From the critical parameters the van der Waals constants are b = RT_c/(8p_c), a = 27R²T_c²/(64p_c)."], ["С ростом температуры плотность жидкости уменьшается, а насыщенного пара растёт; при критической температуре они сравниваются, и мениск исчезает. Для эфира T_к = 193,6 °C, p_к = 3,64 МПа.", "Вблизи критической точки флуктуации плотности велики, вещество сильно рассеивает свет — критическая опалесценция.", "По критическим параметрам постоянные Ван-дер-Ваальса: b = RT_к/(8p_к), a = 27R²T_к²/(64p_к)."]],
    formulas: [
      { tex: "T_k=\\dfrac{T_1+T_2}{2}", note: ["T₁ — isitishda, T₂ — sovitishda", "T₁ on heating, T₂ on cooling", "T₁ при нагревании, T₂ при охлаждении"] },
      { tex: "b=\\dfrac{RT_k}{8p_k},\\qquad a=\\dfrac{27R^{2}T_k^{2}}{64p_k}", note: ["Van-der-Vaals doimiylari", "van der Waals constants", "постоянные Ван-дер-Ваальса"] },
    ],
    procedure: [["Isitish tezligini ≈ 2 K/min qilib «Isitish» ni bosing.", "Menisk xiralashib yo‘qolgan lahzada «Menisk yo‘qoldi» ni bosing.", "So‘ng «Sovitish» ni bosing va menisk qayta paydo bo‘lganda «Menisk paydo bo‘ldi» ni bosing.", "Tajribani 2–3 marta takrorlang, katta tezlikda ham sinab ko‘ring."], ["Set the heating rate to ≈ 2 K/min and press Heat.", "Press Meniscus vanished at the moment the meniscus blurs and disappears.", "Then press Cool and press Meniscus appeared when it returns.", "Repeat 2–3 times, and also try a high rate."], ["Установите скорость нагрева ≈ 2 К/мин и нажмите «Нагрев».", "В момент размытия и исчезновения мениска нажмите «Мениск исчез».", "Затем нажмите «Охлаждение» и при появлении мениска — «Мениск появился».", "Повторите 2–3 раза, попробуйте и большую скорость."]],
    questions: [["Kritik holat nima? Kritik haroratdan yuqorida gazni suyultirish mumkinmi?", "Nima uchun isitish va sovitishda qayd qilingan haroratlar farq qiladi?", "Kritik opalessensiya nima?", "Efir uchun a va b ni hisoblang."], ["What is the critical state? Can a gas be liquefied above the critical temperature?", "Why do the temperatures recorded on heating and cooling differ?", "What is critical opalescence?", "Calculate a and b for ether."], ["Что такое критическое состояние? Можно ли сжижить газ выше критической температуры?", "Почему температуры при нагревании и охлаждении различаются?", "Что такое критическая опалесценция?", "Рассчитайте a и b для эфира."]],
    safety: ["Ampulada bosim 3–4 MPa ga yetadi: faqat himoya oynasi orqali kuzating, ampulani pechdan olib chiqmang. Efir oson alangalanadi.", "The pressure in the ampoule reaches 3–4 MPa: watch only through the protective window and never take the ampoule out of the furnace. Ether is highly flammable.", "Давление в ампуле достигает 3–4 МПа: наблюдайте только через защитное стекло, не вынимайте ампулу из печи. Эфир легко воспламеняется."],
  });

  M.SIMS.L04 = function (ctx) {
    const Tc = 466.7, rc = 265;
    const dens = (T) => { const tau = Math.max(0, 1 - T / Tc); if (tau === 0) return [rc, rc]; const s = 1.95 * Math.pow(tau, 0.34), b = 0.75 * tau; return [rc * (1 + b + s), Math.max(1.5, rc * (1 + b - s))]; };
    const st = { T: 293, Tth: 293, rate: 2, mode: 0, rec: [] };
    const S = ctx.canvas(800, 460);
    ctx.slider({ id: "rate", label: L3(["Isitish/sovitish tezligi", "Heating/cooling rate", "Скорость нагрева/охлаждения"]), min: 0.5, max: 10, step: 0.5, value: 2, unit: "K/min", digits: 1, onInput: (v) => { st.rate = v; } });
    ctx.buttons([
      { label: L3(["Isitish", "Heat", "Нагрев"]), primary: true, onClick: () => { st.mode = 1; if (st.T < 440) st.T = st.Tth = 440; } },
      { label: L3(["Sovitish", "Cool", "Охлаждение"]), onClick: () => { st.mode = -1; } },
    ]);
    ctx.buttons([
      { label: L3(["Menisk yo‘qoldi", "Meniscus vanished", "Мениск исчез"]), onClick: () => table.add({ ev: T(L3(["yo‘qoldi (isitish)", "vanished (heating)", "исчез (нагрев)"])), k: 1, rate: st.rate, t: Math.round((st.Tth - 273.15) * 10) / 10 }) },
      { label: L3(["Menisk paydo bo‘ldi", "Meniscus appeared", "Мениск появился"]), onClick: () => table.add({ ev: T(L3(["paydo bo‘ldi (sovitish)", "appeared (cooling)", "появился (охлаждение)"])), k: -1, rate: st.rate, t: Math.round((st.Tth - 273.15) * 10) / 10 }) },
    ]);
    const T = ctx.T;
    const roT = ctx.readout({ label: L3(["Termometr", "Thermometer", "Термометр"]), unit: "°C", digits: 1 });
    ctx.note(L3(["Tezlashtirish uchun isitish 167 °C dan boshlanadi. Kritik nuqta atrofida sekin isiting.", "To save time heating starts from 167 °C. Heat slowly near the critical point.", "Для ускорения нагрев начинается со 167 °C. Вблизи критической точки нагревайте медленно."]));
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "ev", label: L3(["Hodisa", "Event", "Событие"]) }, { key: "rate", label: "v", unit: "K/min", digits: 1 }, { key: "t", label: "t", unit: "°C", digits: 1 }] });
    ctx.results(() => {
      const up = table.rows.filter((r) => r.k === 1).map((r) => r.t), dn = table.rows.filter((r) => r.k === -1).map((r) => r.t);
      if (!up.length || !dn.length) return [[L3(["Natija", "Result", "Результат"]), L3(["ikkala hodisani qayd qiling", "record both events", "отметьте оба события"])]];
      const tc = (ctx.mean(up) + ctx.mean(dn)) / 2, Tk = tc + 273.15, pc = 3.64e6, R = 8.314;
      return [[L3(["Kritik harorat", "Critical temperature", "Критическая температура"]), ctx.fmt(tc, 1) + " °C", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), "193,6 °C"], ["b = RT_k/(8p_k)", ctx.fmt(R * Tk / (8 * pc) * 1e5, 2) + "·10⁻⁵ m³/mol"], ["a = 27R²T_k²/(64p_k)", ctx.fmt(27 * R * R * Tk * Tk / (64 * pc), 2) + " Pa·m⁶/mol²"]];
    });
    ctx.loop((dt) => {
      const sp = 20; // vaqt tezlashtirilgan
      st.T += st.mode * st.rate / 60 * dt * sp; st.T = Math.max(293, Math.min(485, st.T));
      st.Tth += (st.T - st.Tth) * (1 - Math.exp(-dt * sp / 25));
      roT.set(st.Tth - 273.15 + 0.05 * Math.sin(Date.now() / 700));
      const [rl, rv] = dens(st.T), frac = rl > rv + 1 ? (rc - rv) / (rl - rv) : 0.5, contrast = Math.min(1, (rl - rv) / 80);
      const opal = Math.exp(-Math.abs(st.T - Tc) / 1.6);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      // pech
      g.fillStyle = C.dark ? "#3a2a22" : "#c9b8a6"; D.rrect(g, 150, 50, 260, 380, 18); g.fill();
      g.fillStyle = C.dark ? "#141c2e" : "#eef3fa"; g.fillRect(205, 90, 150, 300);
      for (let k = 0; k < 8; k++) { g.strokeStyle = `rgba(230,90,30,${0.25 + 0.5 * (st.T - 293) / 190})`; g.lineWidth = 3; line(g, [[165, 80 + k * 42], [190, 80 + k * 42]], g.strokeStyle, 3); line(g, [[370, 80 + k * 42], [395, 80 + k * 42]], g.strokeStyle, 3); }
      // ampula
      const ax = 255, aw = 50, ay = 130, ah = 220, ym = ay + ah * (1 - frac);
      g.save(); g.beginPath(); D.rrect(g, ax, ay, aw, ah, 22); g.clip();
      const vapA = Math.min(0.85, rv / rc * 0.55), liqA = Math.min(0.85, rl / 900);
      g.fillStyle = `rgba(150,190,240,${vapA})`; g.fillRect(ax, ay, aw, ym - ay);
      g.fillStyle = `rgba(90,140,220,${liqA})`; g.fillRect(ax, ym, aw, ay + ah - ym);
      if (contrast < 1) { const grd = g.createLinearGradient(0, ym - 40 * (1 - contrast), 0, ym + 40 * (1 - contrast)); grd.addColorStop(0, `rgba(150,190,240,${vapA})`); grd.addColorStop(1, `rgba(90,140,220,${liqA})`); g.fillStyle = grd; g.fillRect(ax, ym - 40 * (1 - contrast), aw, 80 * (1 - contrast)); }
      if (opal > 0.02) { g.fillStyle = `rgba(235,225,200,${0.85 * opal})`; g.fillRect(ax, ay, aw, ah); }
      g.restore();
      g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); D.rrect(g, ax, ay, aw, ah, 22); g.stroke();
      if (contrast > 0.08) { g.strokeStyle = `rgba(20,40,90,${contrast})`; g.lineWidth = 2; g.beginPath(); g.moveTo(ax + 2, ym - 4); g.quadraticCurveTo(ax + aw / 2, ym + 4, ax + aw - 2, ym - 4); g.stroke(); }
      // termometr
      const tx0 = 330, ty0 = 120, th = 260; g.fillStyle = C.surface; g.fillRect(tx0 - 5, ty0, 10, th); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(tx0 - 5, ty0, 10, th);
      const yT = ty0 + th - (st.Tth - 273.15) / 250 * th; g.fillStyle = C.bad; g.fillRect(tx0 - 2, yT, 4, ty0 + th - yT);
      D.text(g, ctx.fmt(st.Tth - 273.15, 1) + " °C", 520, 140, { size: 22, weight: 700, fam: "mono" });
      D.text(g, (st.mode > 0 ? "↑ " : st.mode < 0 ? "↓ " : "") + ctx.fmt(st.rate, 1) + " K/min", 520, 170, { size: 14, color: C.muted });
      // zichliklar grafigi
      const ox = 470, oy = 420, gw = 280, gh = 200;
      line(g, [[ox, oy], [ox + gw, oy]], C.ink, 1.2); line(g, [[ox, oy], [ox, oy - gh]], C.ink, 1.2);
      const pl = [], pv = []; for (let i = 0; i <= 80; i++) { const TT = 293 + (Tc - 293) * i / 80; const [a, b] = dens(TT); pl.push([ox + i / 80 * gw * 0.9, oy - a / 750 * gh]); pv.push([ox + i / 80 * gw * 0.9, oy - b / 750 * gh]); }
      line(g, pl, C.accent, 2); line(g, pv, C.signal, 2);
      const xn = ox + Math.min(1, (st.T - 293) / (Tc - 293)) * gw * 0.9; g.fillStyle = C.bad; g.beginPath(); g.arc(xn, oy - rl / 750 * gh, 4, 0, TAU); g.fill(); g.beginPath(); g.arc(xn, oy - rv / 750 * gh, 4, 0, TAU); g.fill();
      D.text(g, "ρ", ox - 14, oy - gh + 6, { weight: 700 }); D.text(g, "T", ox + gw - 6, oy + 18, { weight: 700 });
      D.text(g, "K", ox + gw * 0.9 + 4, oy - rc / 750 * gh - 6, { size: 13, weight: 700, color: C.bad });
    });
  };

  /* ============ 5. Stoks usuli ============ */
  M.lab("L05", {
    title: ["Suyuqlik ichki ishqalanish koeffitsiyentini Stoks usuli bilan aniqlash", "Determining the viscosity of a liquid by the Stokes method", "Определение коэффициента внутреннего трения жидкости методом Стокса"],
    aim: ["Sharchalarning qovushoq suyuqlikda tekis tushish tezligini o‘lchab, η ni aniqlash va uning haroratga bog‘liqligini kuzatish.", "Measure the terminal speed of balls falling in a viscous liquid, find η and observe its temperature dependence.", "Измерив скорость равномерного падения шариков в вязкой жидкости, определить η и проследить его зависимость от температуры."],
    virtual: ["Baland silindrda glitserin yoki kanakunjut moyi bor. Sharchani tanlab «Tashlash» ni bosing: u yuqori belgidan (tezligi barqarorlashgan joydan) pastki belgigacha o‘tgan vaqt avtomatik o‘lchanadi.", "A tall cylinder holds glycerol or castor oil. Choose a ball and press Drop: the time from the upper mark (where its speed is already steady) to the lower mark is measured automatically.", "В высоком цилиндре глицерин или касторовое масло. Выберите шарик и нажмите «Бросить»: время прохождения от верхней метки (где скорость уже установилась) до нижней измеряется автоматически."],
    equipment: [["Suyuqlikli shisha silindr, ikki halqa-belgi (l = 20 cm)", "Po‘lat va qo‘rg‘oshin sharchalar", "Mikrometr, sekundomer, termometr"], ["Glass cylinder with liquid, two ring marks (l = 20 cm)", "Steel and lead balls", "Micrometer, stopwatch, thermometer"], ["Стеклянный цилиндр с жидкостью, две кольцевые метки (l = 20 см)", "Стальные и свинцовые шарики", "Микрометр, секундомер, термометр"]],
    theory: [["Sharchaga og‘irlik, Arximed va Stoks kuchlari ta’sir qiladi; tekis harakatda ular muvozanatlashadi: (4/3)πr³(ρ − ρ_s)g = 6πηrv.", "Bundan η = 2r²g(ρ − ρ_s)/(9v), v = l/t. Usul Re = ρ_s v·2r/η ≪ 1 bo‘lganda to‘g‘ri.", "Suyuqliklar qovushqoqligi harorat ortishi bilan tez kamayadi: η = A·e^(b/T)."], ["Gravity, buoyancy and Stokes drag act on the ball; in uniform motion they balance: (4/3)πr³(ρ − ρ_l)g = 6πηrv.", "Hence η = 2r²g(ρ − ρ_l)/(9v), v = l/t. The method is valid when Re = ρ_l v·2r/η ≪ 1.", "The viscosity of liquids falls rapidly with temperature: η = A·e^(b/T)."], ["На шарик действуют сила тяжести, сила Архимеда и сила Стокса; при равномерном движении они уравновешены: (4/3)πr³(ρ − ρж)g = 6πηrv.", "Отсюда η = 2r²g(ρ − ρж)/(9v), v = l/t. Метод справедлив при Re = ρж v·2r/η ≪ 1.", "Вязкость жидкостей быстро уменьшается с ростом температуры: η = A·e^(b/T)."]],
    formulas: [
      { tex: "\\eta=\\dfrac{2r^{2}g(\\rho-\\rho_s)}{9v},\\qquad v=\\dfrac{l}{t}", note: ["ishchi formula", "working formula", "рабочая формула"] },
      { tex: "Re=\\dfrac{\\rho_s v\\,2r}{\\eta}\\ll 1", note: ["Stoks qonuni sharti", "condition for Stokes' law", "условие закона Стокса"] },
    ],
    procedure: [["Suyuqlik va haroratni tanlang.", "Sharchani tanlab «Tashlash» ni bosing; har bir sharcha uchun 3 marta.", "Jadvaldan η ni hisoblang, Re ni tekshiring.", "Haroratni o‘zgartirib η(T) ni kuzating."], ["Choose the liquid and temperature.", "Choose a ball and press Drop; three times per ball.", "Compute η from the table and check Re.", "Change the temperature and observe η(T)."], ["Выберите жидкость и температуру.", "Выберите шарик и нажмите «Бросить»; по 3 раза для каждого.", "Вычислите η по таблице и проверьте Re.", "Меняя температуру, проследите η(T)."]],
    questions: [["Qaysi kuchlar sharchaga ta’sir qiladi?", "Nima uchun yuqori belgi sirtdan pastroqda?", "Idish devorlari natijaga qanday ta’sir qiladi?", "Nima uchun suyuqlik qovushqoqligi harorat bilan kamayadi?"], ["Which forces act on the ball?", "Why is the upper mark below the surface?", "How do the vessel walls affect the result?", "Why does a liquid's viscosity fall with temperature?"], ["Какие силы действуют на шарик?", "Почему верхняя метка ниже поверхности?", "Как стенки сосуда влияют на результат?", "Почему вязкость жидкости уменьшается с температурой?"]],
    safety: ["Sharchalarni pinset bilan oling; to‘kilgan glitserinni darhol arting — sirpanchiq.", "Handle the balls with tweezers; wipe up spilled glycerol at once, it is slippery.", "Берите шарики пинцетом; пролитый глицерин сразу вытирайте — скользко."],
  });

  M.SIMS.L05 = function (ctx) {
    const T = ctx.T;
    const LQ = { gl: { name: L3(["glitserin", "glycerol", "глицерин"]), rho: 1260, e20: 1.41, b: 7200, col: "rgba(240,230,170,.55)" }, ri: { name: L3(["kanakunjut moyi", "castor oil", "касторовое масло"]), rho: 961, e20: 0.99, b: 6000, col: "rgba(240,200,110,.5)" } };
    const BALL = { s2: { name: L3(["po‘lat, d = 2 mm", "steel, d = 2 mm", "сталь, d = 2 мм"]), d: 2e-3, rho: 7800, col: "#8c96a3" }, s3: { name: L3(["po‘lat, d = 3 mm", "steel, d = 3 mm", "сталь, d = 3 мм"]), d: 3e-3, rho: 7800, col: "#8c96a3" }, s4: { name: L3(["po‘lat, d = 4 mm", "steel, d = 4 mm", "сталь, d = 4 мм"]), d: 4e-3, rho: 7800, col: "#8c96a3" }, p2: { name: L3(["qo‘rg‘oshin, d = 2 mm", "lead, d = 2 mm", "свинец, d = 2 мм"]), d: 2e-3, rho: 11340, col: "#5d6470" }, p3: { name: L3(["qo‘rg‘oshin, d = 3 mm", "lead, d = 3 mm", "свинец, d = 3 мм"]), d: 3e-3, rho: 11340, col: "#5d6470" } };
    const st = { lq: "gl", ball: "s2", tc: 20, y: -1, v: 0, t: 0, tm: 0, timing: false };
    const lmarks = 0.2, S = ctx.canvas(800, 460);
    const eta = () => LQ[st.lq].e20 * Math.exp(LQ[st.lq].b * (1 / (273.15 + st.tc) - 1 / 293.15));
    const vterm = () => { const B = BALL[st.ball], L = LQ[st.lq]; return 2 * (B.d / 2) ** 2 * 9.81 * (B.rho - L.rho) / (9 * eta()); };
    ctx.select({ id: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]), value: st.lq, options: Object.keys(LQ).map((k) => ({ value: k, label: LQ[k].name })), onChange: (v) => { st.lq = v; } });
    ctx.select({ id: "ball", label: L3(["Sharcha", "Ball", "Шарик"]), value: st.ball, options: Object.keys(BALL).map((k) => ({ value: k, label: BALL[k].name })), onChange: (v) => { st.ball = v; } });
    ctx.slider({ id: "tc", label: L3(["Harorat", "Temperature", "Температура"]), min: 15, max: 30, step: 1, value: 20, unit: "°C", digits: 0, onInput: (v) => { st.tc = v; } });
    ctx.buttons([{ label: L3(["Tashlash", "Drop", "Бросить"]), primary: true, onClick: () => { st.y = 0; st.v = 0; st.tm = 0; st.timing = false; } }]);
    const roT = ctx.readout({ label: L3(["Sekundomer", "Stopwatch", "Секундомер"]), unit: "s", digits: 2 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "lq", label: L3(["Suyuqlik", "Liquid", "Жидкость"]) }, { key: "tc", label: "t", unit: "°C", digits: 0 }, { key: "d", label: "d", unit: "mm", digits: 0 }, { key: "t", label: "τ", unit: "s", digits: 2 }, { key: "eta", label: "η", unit: "Pa·s", digits: 3 }, { key: "re", label: "Re", digits: 3 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.lq = T(LQ[r.key].name); }));
    const chart = ctx.chart({ x: { label: "t", unit: "°C" }, y: { label: "η", unit: "Pa·s" }, fit: "none", xmin: 15, xmax: 30 });
    table.onChange = () => chart.set([{ label: T(LQ[st.lq].name), points: table.rows.filter((r) => r.key === st.lq).map((r) => [r.tc, r.eta]), kind: "dots", color: "signal" }]);
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.lq && r.tc === st.tc);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      return [[L3(["η (o‘rtacha, shu haroratda)", "η (mean at this temperature)", "η (среднее при этой температуре)"]), ctx.fmt(ctx.mean(rows.map((r) => r.eta)), 3) + " Pa·s", true], [L3(["Jadval qiymati", "Reference value", "Табличное значение"]), ctx.fmt(eta(), 3) + " Pa·s"], [L3(["Reynolds soni", "Reynolds number", "Число Рейнольдса"]), ctx.fmt(ctx.mean(rows.map((r) => r.re)), 3) + " ≪ 1"]];
    });
    ctx.loop((dt) => {
      const B = BALL[st.ball], L = LQ[st.lq], vt = vterm(), H = 0.42, ytop = 0.08;
      if (st.y >= 0 && st.y < H) {
        const tauv = vt / 9.81 * 5; st.v += (vt - st.v) * (1 - Math.exp(-dt / Math.max(tauv, 1e-3)));
        const sp = Math.max(1, Math.min(8, 0.6 / (vt * 2))); st.y += st.v * dt * sp;
        if (st.y >= ytop && !st.timing && st.tm === 0) st.timing = true;
        if (st.timing) st.tm += dt * sp;
        if (st.timing && st.y >= ytop + lmarks) { st.timing = false; const tt = lmarks / vt * (1 + ctx.gauss(0.006)) + ctx.gauss(0.03); const v = lmarks / tt, e = 2 * (B.d / 2) ** 2 * 9.81 * (B.rho - L.rho) / (9 * v); table.add({ key: st.lq, lq: T(L.name), tc: st.tc, d: B.d * 1e3, t: tt, eta: e, re: L.rho * v * B.d / e }); st.tm = tt; }
      }
      roT.set(st.tm);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const cx = 300, top = 30, hgt = 400, pxm = hgt / 0.45;
      g.fillStyle = L.col; g.fillRect(cx - 50, top + 10, 100, hgt - 10); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(cx - 50, top, 100, hgt);
      [0.08, 0.28].forEach((yy, i) => { const Y = top + 10 + yy * pxm; line(g, [[cx - 56, Y], [cx + 56, Y]], C.bad, 2); D.text(g, i ? "B" : "A", cx + 64, Y + 5, { size: 15, weight: 700, color: C.bad }); });
      if (st.y >= 0) D.ball(g, cx, top + 10 + Math.min(st.y, 0.44) * pxm, Math.max(3, B.d * 1e3 * 1.6), B.col);
      D.text(g, "l = 20 cm", cx + 80, top + 10 + 0.18 * pxm, { size: 13, color: C.muted });
      D.text(g, T(L.name) + ", " + st.tc + " °C", 470, 80, { size: 15, weight: 700 });
      D.text(g, ctx.fmt(st.tm, 2) + " s", 470, 130, { size: 26, weight: 700, fam: "mono" });
      D.text(g, "η = 2r²g(ρ − ρₛ) / 9v", 470, 190, { size: 15, weight: 700, fam: "mono", color: C.accent });
    });
  };
})(window.MOL);
