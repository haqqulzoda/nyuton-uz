/* Elektr va magnetizm — laboratoriya ishlari 7–11 */
(function (E) {
  const L3 = E.L3, TAU = Math.PI * 2;
  const { line, box, resH, capH, dial } = E.labTools;

  /* ============ 7. Kondensatorning zaryadlanishi va razryadlanishi ============ */
  E.lab("L07", {
    title: ["Kondensatorning zaryadlanishi va razryadlanishini o‘rganish", "Studying the charging and discharging of a capacitor", "Изучение зарядки и разрядки конденсатора"],
    aim: ["RC zanjirda kuchlanishning vaqtga bog‘liqligini o‘lchash, vaqt doimiysini aniqlash va uni RC bilan solishtirish.", "Measure the time dependence of voltage in an RC circuit, determine the time constant and compare it with RC.", "Измерить зависимость напряжения от времени в RC-цепи, определить постоянную времени и сравнить её с RC."],
    virtual: ["Kalit bilan kondensatorni 10 V manbadan zaryadlang yoki rezistor orqali razryadlang. Voltmetr ko‘rsatishi har 2 sekundda jadvalga avtomatik yoziladi. Razryadlanish nuqtalari bo‘yicha ln U(t) to‘g‘ri chizig‘idan τ topiladi.", "Use the switch to charge the capacitor from a 10 V source or discharge it through the resistor. The voltmeter reading is logged to the table every 2 seconds automatically. From the discharge points τ is found from the straight line ln U(t).", "Ключом заряжайте конденсатор от источника 10 В или разряжайте через резистор. Показание вольтметра каждые 2 секунды автоматически записывается в таблицу. По точкам разрядки из прямой ln U(t) находят τ."],
    equipment: [["Elektrolitik kondensatorlar (100–1000 μF)", "Rezistorlar (10–100 kΩ)", "Manba 10 V", "Ikki holatli kalit", "Raqamli voltmetr", "Sekundomer"], ["Electrolytic capacitors (100–1000 μF)", "Resistors (10–100 kΩ)", "10 V source", "Two-way switch", "Digital voltmeter", "Stopwatch"], ["Электролитические конденсаторы (100–1000 мкФ)", "Резисторы (10–100 кОм)", "Источник 10 В", "Переключатель", "Цифровой вольтметр", "Секундомер"]],
    theory: [["Zaryadlanishda U(t) = U₀(1 − e^(−t/τ)), razryadlanishda U(t) = U₀e^(−t/τ), bu yerda τ = RC — vaqt doimiysi.", "t = τ da razryadlanayotgan kondensator kuchlanishi e ≈ 2,72 marta kamayadi, zaryadlanayotganniki esa 63 % ga yetadi.", "ln U = ln U₀ − t/τ chiziqli bog‘lanish; uning og‘ishidan τ = −1/k aniq topiladi."], ["On charging U(t) = U₀(1 − e^(−t/τ)), on discharging U(t) = U₀e^(−t/τ), where τ = RC is the time constant.", "At t = τ the voltage of a discharging capacitor falls by a factor e ≈ 2.72, while a charging one reaches 63 %.", "ln U = ln U₀ − t/τ is linear; its slope gives τ = −1/k accurately."], ["При зарядке U(t) = U₀(1 − e^(−t/τ)), при разрядке U(t) = U₀e^(−t/τ), где τ = RC — постоянная времени.", "При t = τ напряжение разряжающегося конденсатора уменьшается в e ≈ 2,72 раза, заряжающегося — достигает 63 %.", "ln U = ln U₀ − t/τ — линейная зависимость; по её наклону точно находят τ = −1/k."]],
    formulas: [
      { tex: "U=U_0\\left(1-e^{-t/RC}\\right),\\qquad U=U_0e^{-t/RC}", note: ["zaryadlanish va razryadlanish", "charging and discharging", "зарядка и разрядка"] },
      { tex: "\\ln U=\\ln U_0-\\dfrac{t}{\\tau}\\ \\Rightarrow\\ \\tau=-\\dfrac{1}{k}", note: ["grafikdan τ", "τ from the graph", "τ по графику"] },
    ],
    procedure: [["R va C ni tanlang, τ = RC ni hisoblang.", "«Zaryadlash» ni bosing va kuchlanish o‘sishini kuzating.", "To‘liq zaryadlangach, «Razryadlash» ni bosing — nuqtalar avtomatik yoziladi.", "Natijalar bo‘limida τ ni RC bilan solishtiring.", "Boshqa R, C juftliklari uchun takrorlang."], ["Choose R and C and calculate τ = RC.", "Press Charge and watch the voltage rise.", "When fully charged, press Discharge: points are logged automatically.", "Compare τ with RC in the Results section.", "Repeat for other pairs of R and C."], ["Выберите R и C, вычислите τ = RC.", "Нажмите «Зарядить» и наблюдайте рост напряжения.", "После полной зарядки нажмите «Разрядить» — точки запишутся автоматически.", "Сравните τ с RC в разделе результатов.", "Повторите для других пар R и C."]],
    questions: [["U(t) formulasini Kirxgof qoidasidan keltirib chiqaring.", "τ ning fizik ma’nosi nima?", "Zaryadlanish qachon amalda tugagan deb hisoblanadi?", "Voltmetr ichki qarshiligi natijaga qanday ta’sir qiladi?"], ["Derive U(t) from Kirchhoff's rule.", "What is the physical meaning of τ?", "When is charging practically complete?", "How does the voltmeter's internal resistance affect the result?"], ["Выведите U(t) из правила Кирхгофа.", "Каков физический смысл τ?", "Когда зарядку можно считать практически законченной?", "Как влияет внутреннее сопротивление вольтметра на результат?"]],
    safety: ["Elektrolitik kondensator qutblarini adashtirmang; katta sig‘imli zaryadlangan kondensatorni qisqa tutashtirmang.", "Do not reverse the polarity of an electrolytic capacitor; do not short-circuit a charged large capacitor.", "Не путайте полярность электролитического конденсатора; не замыкайте накоротко заряженный конденсатор большой ёмкости."],
  });

  E.SIMS.L07 = function (ctx) {
    const T = ctx.T, U0 = 10;
    const st = { R: 47, C: 470, U: 0, mode: "idle", t: 0, tl: 0 };
    const tau = () => st.R * 1e3 * st.C * 1e-6;
    const S = ctx.canvas(800, 400);
    ctx.select({ id: "R", label: "R", value: "47", options: [10, 22, 47, 100].map((v) => ({ value: String(v), label: v + " kΩ" })), onChange: (v) => { st.R = +v; } });
    ctx.select({ id: "C", label: "C", value: "470", options: [100, 220, 470, 1000].map((v) => ({ value: String(v), label: v + " μF" })), onChange: (v) => { st.C = +v; } });
    ctx.buttons([
      { label: L3(["Zaryadlash", "Charge", "Зарядить"]), primary: true, onClick: () => { st.mode = "ch"; st.t = 0; st.tl = 0; } },
      { label: L3(["Razryadlash", "Discharge", "Разрядить"]), onClick: () => { st.mode = "dis"; st.t = 0; st.tl = 0; st.U0d = st.U; table.clear(); } },
    ]);
    const roU = ctx.readout({ label: "U", unit: "V", digits: 2 });
    const roT = ctx.readout({ label: "t", unit: "s", digits: 1 });
    const roTau = ctx.readout({ label: "τ = RC", unit: "s", digits: 1 });
    ctx.note(L3(["Vaqt tezlashtirilgan: τ = RC = 22 s bo‘lsa, ekranda taxminan 7 s. Razryadlanishda har 2 s da nuqta yoziladi.", "Time is accelerated: with τ = RC = 22 s it takes about 7 s on screen. During discharge a point is recorded every 2 s.", "Время ускорено: при τ = RC = 22 с на экране примерно 7 с. При разрядке точка записывается каждые 2 с."]));
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "t", label: "t", unit: "s", digits: 0 }, { key: "U", label: "U", unit: "V", digits: 3 }, { key: "ln", label: "ln U", digits: 3 }] });
    const chart = ctx.chart({ x: { label: "t", unit: "s" }, y: { label: "ln U" }, fit: "line" });
    table.onChange = () => chart.set([{ label: "ln U(t)", points: table.rows.filter((r) => r.U > 0.05).map((r) => [r.t, r.ln]), kind: "dots" }]);
    ctx.results(() => {
      const pts = table.rows.filter((r) => r.U > 0.05).map((r) => [r.t, r.ln]);
      if (pts.length < 3) return [[L3(["Razryadlanish nuqtalari kerak", "Discharge points needed", "Нужны точки разрядки"]), "—"]];
      const f = ctx.linfit(pts), tm = -1 / f.k;
      return [[L3(["τ (grafikdan)", "τ (from the graph)", "τ (по графику)"]), ctx.fmt(tm, 1) + " s", true], ["τ = RC", ctx.fmt(tau(), 1) + " s"], [L3(["Farq", "Difference", "Отличие"]), ctx.fmt(Math.abs(tm - tau()) / tau() * 100, 1) + " %"]];
    });
    ctx.loop((dt) => {
      const sp = 3, dts = dt * sp;
      if (st.mode === "ch") { st.t += dts; st.U += (U0 - st.U) * (1 - Math.exp(-dts / tau())); }
      else if (st.mode === "dis") { st.t += dts; st.U *= Math.exp(-dts / tau()); if (st.t >= st.tl) { const u = Math.max(1e-4, st.U * (1 + ctx.gauss(0.003))); table.add({ t: Math.round(st.tl), U: u, ln: Math.log(u) }); st.tl += 2; if (st.U < 0.08 || st.tl > 6 * tau()) st.mode = "idle"; } }
      roU.set(st.U); roT.set(st.t); roTau.set(tau());
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      box(g, C, D, 60, 170, 90, 60, "10 V");
      line(g, [[105, 170], [105, 90], [260, 90]], C.ink, 2); line(g, [[105, 230], [105, 330], [520, 330]], C.ink, 2);
      const sw = st.mode === "ch" ? [260, 90, 330, 90] : [260, 90, 320, 140]; line(g, [[sw[0], sw[1]], [sw[2], sw[3]]], C.ink, 3); g.fillStyle = C.ink; [[260, 90], [330, 90], [330, 150]].forEach((p) => { g.beginPath(); g.arc(p[0], p[1], 4, 0, TAU); g.fill(); });
      line(g, [[330, 90], [520, 90], [520, 180]], C.ink, 2); line(g, [[330, 150], [330, 250], [420, 250]], C.ink, 2); resH(g, C, D, 420, 520, 250, "R = " + st.R + " kΩ");
      line(g, [[520, 180], [520, 196]], C.ink, 2); line(g, [[495, 196], [545, 196]], C.ink, 4); line(g, [[495, 210], [545, 210]], C.ink, 4); line(g, [[520, 210], [520, 330]], C.ink, 2);
      D.text(g, "C = " + st.C + " μF", 560, 208, { size: 13, weight: 700 });
      for (let k = 0; k < 5; k++) { const a = st.U / U0; g.globalAlpha = a; D.text(g, "+", 503 + k * 9, 192, { size: 11, weight: 700, color: C.bad }); D.text(g, "−", 503 + k * 9, 224, { size: 11, weight: 700, color: C.signal }); g.globalAlpha = 1; }
      dial(g, C, D, 680, 160, 60, st.U / U0, "V", ""); D.text(g, ctx.fmt(st.U, 2) + " V", 680, 210, { size: 16, weight: 700, fam: "mono", align: "center" });
      D.text(g, T(st.mode === "ch" ? L3(["zaryadlanmoqda", "charging", "зарядка"]) : st.mode === "dis" ? L3(["razryadlanmoqda", "discharging", "разрядка"]) : L3(["tayyor", "ready", "готово"])), 680, 260, { size: 14, weight: 700, align: "center", color: C.accent });
    });
  };

  /* ============ 8. O‘zgaruvchan tok uchun Om qonuni ============ */
  E.lab("L08", {
    title: ["O‘zgaruvchan tok uchun Om qonunini o‘rganish", "Studying Ohm's law for alternating current", "Изучение закона Ома для переменного тока"],
    aim: ["Ketma-ket RLC zanjirda tok va elementlardagi kuchlanishlarni chastotaga bog‘liq o‘lchash, impedans va rezonansni o‘rganish.", "Measure the current and element voltages in a series RLC circuit as functions of frequency; study impedance and resonance.", "Измерить ток и напряжения на элементах последовательной RLC-цепи в зависимости от частоты; изучить импеданс и резонанс."],
    virtual: ["Generator 10 V effektiv kuchlanish beradi, chastotani 20 dan 300 Hz gacha o‘zgartiring. Ampermetr va voltmetrlar I, U_R, U_L, U_C ni ko‘rsatadi. Zanjirga kiradigan elementlarni tanlab, Z = U/I ni Z = √(R² + (X_L − X_C)²) bilan solishtiring va rezonans chastotasini toping.", "The generator gives 10 V rms; vary the frequency from 20 to 300 Hz. The ammeter and voltmeters show I, U_R, U_L and U_C. Choose which elements are in the circuit, compare Z = U/I with Z = √(R² + (X_L − X_C)²) and find the resonant frequency.", "Генератор даёт действующее напряжение 10 В; меняйте частоту от 20 до 300 Гц. Амперметр и вольтметры показывают I, U_R, U_L, U_C. Выбирая элементы цепи, сравните Z = U/I с Z = √(R² + (X_L − X_C)²) и найдите резонансную частоту."],
    equipment: [["Tovush generatori", "Rezistor R = 100 Ω", "G‘altak L = 0,5 H (r = 20 Ω)", "Kondensator C = 10 μF", "O‘zgaruvchan tok ampermetri va voltmetrlari"], ["Audio generator", "Resistor R = 100 Ω", "Coil L = 0.5 H (r = 20 Ω)", "Capacitor C = 10 μF", "AC ammeter and voltmeters"], ["Звуковой генератор", "Резистор R = 100 Ом", "Катушка L = 0,5 Гн (r = 20 Ом)", "Конденсатор C = 10 мкФ", "Амперметр и вольтметры переменного тока"]],
    theory: [["Ketma-ket zanjirda I = U/Z, Z = √(R² + (ωL − 1/(ωC))²). G‘altakning aktiv qarshiligi r ham R ga qo‘shiladi.", "Elementlardagi kuchlanishlar U_R = IR, U_L = IωL, U_C = I/(ωC); ular turli fazada, shuning uchun U ≠ U_R + U_L + U_C.", "ω₀ = 1/√(LC) da tok eng katta, Z = R + r, U_L va U_C esa umumiy kuchlanishdan katta bo‘lishi mumkin."], ["In a series circuit I = U/Z, Z = √(R² + (ωL − 1/(ωC))²). The coil's resistance r adds to R.", "The element voltages are U_R = IR, U_L = IωL, U_C = I/(ωC); they are in different phases, so U ≠ U_R + U_L + U_C.", "At ω₀ = 1/√(LC) the current is greatest, Z = R + r, and U_L and U_C can exceed the total voltage."], ["В последовательной цепи I = U/Z, Z = √(R² + (ωL − 1/(ωC))²). Активное сопротивление катушки r добавляется к R.", "Напряжения на элементах U_R = IR, U_L = IωL, U_C = I/(ωC); они в разных фазах, поэтому U ≠ U_R + U_L + U_C.", "При ω₀ = 1/√(LC) ток наибольший, Z = R + r, а U_L и U_C могут превышать общее напряжение."]],
    formulas: [
      { tex: "I=\\dfrac{U}{\\sqrt{(R+r)^{2}+\\left(\\omega L-\\dfrac{1}{\\omega C}\\right)^{2}}}", note: ["o‘zgaruvchan tok uchun Om qonuni", "Ohm's law for AC", "закон Ома для переменного тока"] },
      { tex: "\\nu_0=\\dfrac{1}{2\\pi\\sqrt{LC}}=\\dfrac{1}{2\\pi\\sqrt{0{,}5\\cdot10^{-5}}}\\approx71\\ \\text{Hz}", note: ["rezonans chastotasi", "resonant frequency", "резонансная частота"] },
    ],
    procedure: [["«R, L, C» zanjirini tanlang, chastotani 20 Hz dan 300 Hz gacha 10–20 Hz qadam bilan o‘zgartirib, har birida «O‘lchash» ni bosing.", "Grafikdan rezonans chastotasini aniqlang va ν₀ bilan solishtiring.", "Faqat R va C yoki R va L zanjirlarida Z(ν) ni o‘lchang.", "Bir nuqtada U_R, U_L, U_C dan vektor diagramma quring."], ["Choose the R, L, C circuit, vary the frequency from 20 to 300 Hz in 10–20 Hz steps and press Measure at each.", "Find the resonant frequency from the graph and compare with ν₀.", "Measure Z(ν) for R and C only and for R and L only.", "At one point build a phasor diagram from U_R, U_L, U_C."], ["Выберите цепь «R, L, C», меняйте частоту от 20 до 300 Гц шагом 10–20 Гц, нажимая «Измерить».", "Определите по графику резонансную частоту и сравните с ν₀.", "Измерьте Z(ν) для цепей только R и C и только R и L.", "В одной точке постройте векторную диаграмму по U_R, U_L, U_C."]],
    questions: [["Nima uchun U ≠ U_R + U_L + U_C?", "Rezonansda zanjir qanday tutadi?", "Faqat RC zanjirida tok chastota bilan qanday o‘zgaradi?", "Rezonans egri chizig‘i kengligi nimaga bog‘liq?"], ["Why is U ≠ U_R + U_L + U_C?", "How does the circuit behave at resonance?", "How does the current change with frequency in an RC-only circuit?", "What does the width of the resonance curve depend on?"], ["Почему U ≠ U_R + U_L + U_C?", "Как ведёт себя цепь при резонансе?", "Как меняется ток с частотой в цепи только RC?", "От чего зависит ширина резонансной кривой?"]],
    safety: ["Rezonansda kondensatordagi kuchlanish generatornikidan katta — kondensator nominaliga e’tibor bering.", "At resonance the capacitor voltage exceeds the generator's: watch the capacitor's rating.", "При резонансе напряжение на конденсаторе больше генераторного — следите за номиналом конденсатора."],
  });

  E.SIMS.L08 = function (ctx) {
    const T = ctx.T, U = 10, R = 100, r = 20, L = 0.5, Cc = 10e-6;
    const CIR = { rlc: "R, L, C", rc: "R, C", rl: "R, L" };
    const st = { c: "rlc", f: 50 };
    const calc = () => { const w = TAU * st.f, hasL = st.c !== "rc", hasC = st.c !== "rl", XL = hasL ? w * L : 0, XC = hasC ? 1 / (w * Cc) : 0, Rt = R + (hasL ? r : 0), Z = Math.hypot(Rt, XL - XC), I = U / Z; return { I, Z, UR: I * R, UL: hasL ? I * Math.hypot(r, XL) : 0, UC: I * XC, phi: Math.atan2(XL - XC, Rt) * 180 / Math.PI }; };
    const S = ctx.canvas(800, 380);
    ctx.select({ id: "c", label: L3(["Zanjir", "Circuit", "Цепь"]), value: st.c, options: Object.keys(CIR).map((k) => ({ value: k, label: CIR[k] })), onChange: (v) => { st.c = v; } });
    ctx.slider({ id: "f", label: L3(["Chastota ν", "Frequency ν", "Частота ν"]), min: 20, max: 300, step: 1, value: 50, unit: "Hz", digits: 0, onInput: (v) => { st.f = v; } });
    ctx.buttons([{ label: L3(["O‘lchash", "Measure", "Измерить"]), primary: true, onClick: () => { const k = calc(), n = 1 + ctx.gauss(0.004); table.add({ c: st.c, cn: CIR[st.c], f: st.f, I: k.I * 1000 * n, UR: k.UR * n, UL: k.UL * n, UC: k.UC * n, Z: U / (k.I * n) }); } }]);
    const roI = ctx.readout({ label: "I", unit: "mA", digits: 1 }), roR = ctx.readout({ label: "U(R)", unit: "V", digits: 2 }), roL = ctx.readout({ label: "U(L)", unit: "V", digits: 2 }), roC = ctx.readout({ label: "U(C)", unit: "V", digits: 2 }), roP = ctx.readout({ label: "φ", unit: "°", digits: 0 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "cn", label: L3(["Zanjir", "Circuit", "Цепь"]) }, { key: "f", label: "ν", unit: "Hz", digits: 0 }, { key: "I", label: "I", unit: "mA", digits: 1 }, { key: "UR", label: "U(R)", unit: "V", digits: 2 }, { key: "UL", label: "U(L)", unit: "V", digits: 2 }, { key: "UC", label: "U(C)", unit: "V", digits: 2 }, { key: "Z", label: "Z = U/I", unit: "Ω", digits: 0 }] });
    const chart = ctx.chart({ x: { label: "ν", unit: "Hz" }, y: { label: "I", unit: "mA" }, fit: "none", xmin: 0, xmax: 300 });
    table.onChange = () => chart.set(Object.keys(CIR).map((k, i) => ({ label: CIR[k], points: table.rows.filter((r2) => r2.c === k).map((r2) => [r2.f, r2.I]), kind: "dots", color: ["signal", "accent", "good"][i] })));
    ctx.results(() => {
      const rows = table.rows.filter((r2) => r2.c === "rlc");
      const f0 = 1 / (TAU * Math.sqrt(L * Cc));
      if (rows.length < 3) return [[L3(["Nazariy ν₀", "Theoretical ν₀", "Теоретическая ν₀"]), ctx.fmt(f0, 1) + " Hz"]];
      const best = rows.reduce((a, b) => (b.I > a.I ? b : a));
      return [[L3(["Rezonans (o‘lchangan)", "Resonance (measured)", "Резонанс (измер.)"]), "≈ " + best.f + " Hz, I = " + ctx.fmt(best.I, 1) + " mA", true], [L3(["Nazariy ν₀", "Theoretical ν₀", "Теоретическая ν₀"]), ctx.fmt(f0, 1) + " Hz"], [L3(["Rezonansda Z ≈ R + r", "At resonance Z ≈ R + r", "При резонансе Z ≈ R + r"]), ctx.fmt(best.Z, 0) + " Ω"]];
    });
    ctx.loop((dt, now) => {
      const k = calc(); roI.set(k.I * 1000); roR.set(k.UR); roL.set(k.UL); roC.set(k.UC); roP.set(k.phi);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      box(g, C, D, 60, 160, 110, 60, "~ " + st.f + " Hz");
      line(g, [[115, 160], [115, 80], [200, 80]], C.ink, 2); resH(g, C, D, 200, 320, 80, "R");
      let x = 320;
      if (st.c !== "rc") { line(g, [[x, 80], [x + 20, 80]], C.ink, 2); for (let i = 0; i < 6; i++) { g.strokeStyle = "#c98a4a"; g.lineWidth = 3; g.beginPath(); g.arc(x + 28 + i * 14, 80, 7, Math.PI, 0); g.stroke(); } D.text(g, "L", x + 62, 62, { size: 13, weight: 700, align: "center" }); line(g, [[x + 104, 80], [x + 120, 80]], C.ink, 2); x += 120; }
      if (st.c !== "rl") { capH(g, C, D, x, x + 80, 80, "C"); x += 80; }
      line(g, [[x, 80], [640, 80], [640, 300], [115, 300], [115, 220]], C.ink, 2);
      const sc = 100; const p = []; for (let i = 0; i <= 120; i++) { const tt = i / 120 * 2; p.push([360 + i * 2.5, 220 - 40 * Math.sin(TAU * tt - now * 3)]); } line(g, p, C.bad, 1.6);
      const q = []; for (let i = 0; i <= 120; i++) { const tt = i / 120 * 2; q.push([360 + i * 2.5, 220 - 40 * Math.min(1, k.I / 0.08) * Math.sin(TAU * tt - now * 3 - k.phi * Math.PI / 180)]); } line(g, q, C.signal, 2);
      D.text(g, "u(t)", 680, 200, { size: 13, weight: 700, color: C.bad }); D.text(g, "i(t)", 680, 225, { size: 13, weight: 700, color: C.signal });
      D.text(g, "Z = " + ctx.fmt(k.Z, 0) + " Ω,  φ = " + ctx.fmt(k.phi, 0) + "°", 400, 350, { size: 16, weight: 700, fam: "mono", align: "center", color: C.accent });
    });
  };

  /* ============ 9. Yer magnit maydonining gorizontal tashkil etuvchisi ============ */
  E.lab("L09", {
    title: ["Yer magnit maydoni gorizontal tashkil etuvchisini aniqlash", "Determining the horizontal component of the Earth's magnetic field", "Определение горизонтальной составляющей магнитного поля Земли"],
    aim: ["Tangens-galvanometr yordamida Yer magnit maydonining gorizontal tashkil etuvchisini o‘lchash.", "Measure the horizontal component of the Earth's magnetic field with a tangent galvanometer.", "Измерить горизонтальную составляющую магнитного поля Земли с помощью тангенс-гальванометра."],
    virtual: ["G‘altak tekisligi magnit meridian bo‘ylab joylashgan. Tok berilganda strelka g‘altak maydoni va Yer maydoni natijaviysi bo‘ylab buriladi. Tok yo‘nalishini almashtirib, ikki og‘ishning o‘rtachasini oling va B_Yer ni hisoblang.", "The coil plane lies along the magnetic meridian. When current flows the needle turns along the resultant of the coil's field and the Earth's field. Reverse the current, take the mean of the two deflections and calculate B_Earth.", "Плоскость катушки расположена по магнитному меридиану. При пропускании тока стрелка поворачивается по результирующему полю катушки и Земли. Изменив направление тока, возьмите среднее двух отклонений и вычислите B_Земли."],
    equipment: [["Tangens-galvanometr (R = 10 cm; 5, 10, 15 o‘ram)", "Kompas strelkasi", "Tok manbai va reostat", "Ampermetr", "Tok yo‘nalishini o‘zgartirgich"], ["Tangent galvanometer (R = 10 cm; 5, 10, 15 turns)", "Compass needle", "Current source and rheostat", "Ammeter", "Current reverser"], ["Тангенс-гальванометр (R = 10 см; 5, 10, 15 витков)", "Магнитная стрелка", "Источник тока и реостат", "Амперметр", "Переключатель направления тока"]],
    theory: [["G‘altak markazidagi maydon B_g = μ₀NI/(2R) g‘altak tekisligiga perpendikulyar, ya’ni Yer maydonining gorizontal tashkil etuvchisi B_Y ga perpendikulyar.", "Strelka natijaviy maydon bo‘ylab φ burchakka buriladi: tg φ = B_g/B_Y.", "Demak B_Y = μ₀NI/(2R·tg φ). Nisbiy xatolik φ = 45° da eng kichik."], ["The field at the coil centre B_c = μ₀NI/(2R) is perpendicular to the coil plane, hence to the horizontal component B_E of the Earth's field.", "The needle turns through angle φ along the resultant field: tan φ = B_c/B_E.", "So B_E = μ₀NI/(2R·tan φ). The relative error is smallest at φ = 45°."], ["Поле в центре катушки B_к = μ₀NI/(2R) перпендикулярно плоскости катушки, а значит, горизонтальной составляющей поля Земли B_З.", "Стрелка поворачивается на угол φ по результирующему полю: tg φ = B_к/B_З.", "Значит B_З = μ₀NI/(2R·tg φ). Относительная погрешность наименьшая при φ = 45°."]],
    formulas: [
      { tex: "\\operatorname{tg}\\varphi=\\dfrac{\\mu_0NI}{2RB_e}\\ \\Rightarrow\\ B_e=\\dfrac{\\mu_0NI}{2R\\operatorname{tg}\\varphi}", note: ["ishchi formula (B_e — Yer maydoni)", "working formula (B_e is the Earth's field)", "рабочая формула (B_e — поле Земли)"] },
      { tex: "\\varphi=\\dfrac{\\varphi_1+\\varphi_2}{2}", note: ["ikki tok yo‘nalishi bo‘yicha o‘rtacha", "mean over both current directions", "среднее по двум направлениям тока"] },
    ],
    procedure: [["O‘ramlar sonini tanlang, tok nol bo‘lganda strelka 0° ni ko‘rsatishini tekshiring.", "Tokni og‘ish ≈ 45° bo‘ladigan qilib sozlang.", "«O‘lchash» ni bosing, so‘ng tok yo‘nalishini almashtirib yana o‘lchang.", "Turli N va I da takrorlang.", "B_Y ning o‘rtacha qiymati va xatoligini toping."], ["Choose the number of turns and check that the needle reads 0° at zero current.", "Set the current so that the deflection is ≈ 45°.", "Press Measure, then reverse the current and measure again.", "Repeat for different N and I.", "Find the mean value of B_E and its error."], ["Выберите число витков, проверьте, что при нулевом токе стрелка показывает 0°.", "Подберите ток так, чтобы отклонение было ≈ 45°.", "Нажмите «Измерить», затем измените направление тока и измерьте снова.", "Повторите при разных N и I.", "Найдите среднее значение B_З и его погрешность."]],
    questions: [["Nima uchun g‘altak magnit meridian bo‘ylab joylashtiriladi?", "Nima uchun 45° atrofida o‘lchash ma’qul?", "Tok yo‘nalishini almashtirish qanday xatolikni yo‘qotadi?", "Asbobni ampermetr sifatida qanday ishlatish mumkin?"], ["Why is the coil set along the magnetic meridian?", "Why is it best to measure around 45°?", "What error does reversing the current remove?", "How can the instrument be used as an ammeter?"], ["Почему катушку располагают по магнитному меридиану?", "Почему лучше измерять около 45°?", "Какую погрешность устраняет смена направления тока?", "Как использовать прибор как амперметр?"]],
    safety: ["Yaqinda temir buyumlar va boshqa tokli simlar bo‘lmasligi kerak — ular natijani buzadi.", "There must be no iron objects or other current-carrying wires nearby: they spoil the result.", "Рядом не должно быть железных предметов и других проводов с током — они искажают результат."],
  });

  E.SIMS.L09 = function (ctx) {
    const T = ctx.T, mu0 = 4e-7 * Math.PI, R = 0.1, BE = 2.83e-5, off = 0.6;
    const st = { N: 10, I: 0, dir: 1, ang: 0 };
    const S = ctx.canvas(800, 420);
    ctx.select({ id: "N", label: L3(["O‘ramlar soni N", "Number of turns N", "Число витков N"]), value: "10", options: [5, 10, 15].map((v) => ({ value: String(v), label: String(v) })), onChange: (v) => { st.N = +v; } });
    ctx.slider({ id: "I", label: L3(["Tok I", "Current I", "Ток I"]), min: 0, max: 1, step: 0.01, value: 0, unit: "A", digits: 2, onInput: (v) => { st.I = v; } });
    ctx.buttons([
      { label: L3(["O‘lchash", "Measure", "Измерить"]), primary: true, onClick: () => { const p = Math.round((st.ang + ctx.gauss(0.25)) * 2) / 2; table.add({ N: st.N, I: st.I, dir: st.dir > 0 ? "+" : "−", phi: p }); } },
      { label: L3(["Tok yo‘nalishini almashtirish", "Reverse current", "Изменить направление тока"]), onClick: () => { st.dir = -st.dir; } },
    ]);
    const roP = ctx.readout({ label: L3(["Og‘ish φ", "Deflection φ", "Отклонение φ"]), unit: "°", digits: 1 });
    const roB = ctx.readout({ label: "B(g)", unit: "μT", digits: 1 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "N", label: "N", digits: 0 }, { key: "I", label: "I", unit: "A", digits: 2 }, { key: "dir", label: L3(["Yo‘nalish", "Direction", "Направление"]) }, { key: "phi", label: "φ", unit: "°", digits: 1 }] });
    ctx.results(() => {
      const groups = {};
      table.rows.forEach((r) => { const k = r.N + "|" + r.I; (groups[k] = groups[k] || []).push(r); });
      const vals = [];
      Object.keys(groups).forEach((k) => { const g = groups[k], p = g.find((r) => r.dir === "+"), m = g.find((r) => r.dir === "−"); if (p && m) { const ph = (Math.abs(p.phi) + Math.abs(m.phi)) / 2; if (ph > 3) vals.push(mu0 * p.N * p.I / (2 * R * Math.tan(ph * Math.PI / 180))); } });
      if (!vals.length) return [[L3(["Har bir tok uchun ikki yo‘nalishda o‘lchang", "Measure both directions for each current", "Измерьте оба направления для каждого тока"]), "—"]];
      const m = ctx.mean(vals), se = vals.length > 1 ? ctx.stdErr(vals) : 0;
      return [[L3(["B(Yer) (gorizontal)", "B_Earth (horizontal)", "B_Земли (горизонт.)"]), ctx.fmt(m * 1e6, 1) + (se ? " ± " + ctx.fmt(2.5 * se * 1e6, 1) : "") + " μT", true], [L3(["Juftliklar soni", "Number of pairs", "Число пар"]), String(vals.length)]];
    });
    ctx.loop((dt) => {
      const Bc = mu0 * st.N * st.I / (2 * R), target = st.dir * Math.atan2(Bc, BE) * 180 / Math.PI + off;
      st.ang += (target - st.ang) * Math.min(1, dt * 3); roP.set(st.ang); roB.set(Bc * 1e6);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const cx = 330, cy = 220;
      g.strokeStyle = "#c98a4a"; g.lineWidth = 10; g.beginPath(); g.ellipse(cx, cy, 30, 170, 0, 0, TAU); g.stroke();
      g.fillStyle = C.surface; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.ellipse(cx, cy, 110, 60, 0, 0, TAU); g.fill(); g.stroke();
      for (let a = -90; a <= 90; a += 10) { const r = a * Math.PI / 180; line(g, [[cx + 96 * Math.sin(r), cy - 52 * Math.cos(r)], [cx + 108 * Math.sin(r), cy - 58 * Math.cos(r)]], C.muted, 1); if (a % 30 === 0) D.text(g, String(a), cx + 124 * Math.sin(r), cy - 66 * Math.cos(r) + 4, { size: 11, align: "center", color: C.muted }); }
      const r = st.ang * Math.PI / 180; g.fillStyle = C.bad; g.beginPath(); g.moveTo(cx + 90 * Math.sin(r), cy - 49 * Math.cos(r)); g.lineTo(cx + 6 * Math.cos(r), cy + 3 * Math.sin(r)); g.lineTo(cx - 6 * Math.cos(r), cy - 3 * Math.sin(r)); g.fill();
      g.fillStyle = "#2f6fd6"; g.beginPath(); g.moveTo(cx - 90 * Math.sin(r), cy + 49 * Math.cos(r)); g.lineTo(cx + 6 * Math.cos(r), cy + 3 * Math.sin(r)); g.lineTo(cx - 6 * Math.cos(r), cy - 3 * Math.sin(r)); g.fill();
      D.arrow(g, 600, 300, 600, 200, "#2f6fd6", 2.4); D.text(g, "B(Yer) (N)", 612, 210, { size: 13, weight: 700, color: "#2f6fd6" });
      D.arrow(g, 600, 300, 600 + st.dir * Math.min(140, 100 * (mu0 * st.N * st.I / (2 * R)) / BE), 300, C.bad, 2.4); D.text(g, "B(g)", 610, 325, { size: 13, weight: 700, color: C.bad });
      D.text(g, "φ = " + ctx.fmt(st.ang, 1) + "°", cx, 60, { size: 18, weight: 700, fam: "mono", align: "center" });
      D.text(g, "tg φ = μ₀NI / (2R·B)", 620, 90, { size: 15, weight: 700, fam: "mono", color: C.accent, align: "center" });
    });
  };

  /* ============ 10. Galvanometr ichki qarshiligi ============ */
  E.lab("L10", {
    title: ["Galvanometrning ichki qarshiligini doimiy tok ko‘prigi yordamida aniqlash", "Determining the internal resistance of a galvanometer with a DC bridge", "Определение внутреннего сопротивления гальванометра мостом постоянного тока"],
    aim: ["Uitston ko‘prigi sxemasida galvanometr qarshiligini o‘lchash va uni shunt va qo‘shimcha qarshilik hisoblashda qo‘llash.", "Measure the resistance of a galvanometer in a Wheatstone bridge and use it to calculate a shunt and a series resistor.", "Измерить сопротивление гальванометра по схеме моста Уитстона и применить его для расчёта шунта и добавочного сопротивления."],
    virtual: ["Galvanometr ko‘prikning to‘rtinchi yelkasiga ulangan, nul-indikator sifatida boshqa sezgir mikroampermetr ishlatiladi. R₁/R₂ nisbatini tanlang va qarshiliklar magazini R₃ ni sozlab, indikatorni nolga keltiring. R_g = R₃·R₂/R₁.", "The galvanometer is the fourth arm of the bridge, and another sensitive microammeter serves as the null indicator. Choose the ratio R₁/R₂ and adjust the resistance box R₃ to null the indicator. R_g = R₃·R₂/R₁.", "Гальванометр включён в четвёртое плечо моста, нуль-индикатором служит другой чувствительный микроамперметр. Выберите отношение R₁/R₂ и, регулируя магазин R₃, сведите показание индикатора к нулю. R_g = R₃·R₂/R₁."],
    equipment: [["Tekshiriladigan galvanometr", "Qarshiliklar magazini R₃ (0–9999 Ω)", "Nisbat yelkalari R₁, R₂", "Nul-indikator (mikroampermetr)", "Manba 1,5 V va kalit"], ["Galvanometer under test", "Resistance box R₃ (0–9999 Ω)", "Ratio arms R₁, R₂", "Null indicator (microammeter)", "1.5 V source and key"], ["Исследуемый гальванометр", "Магазин сопротивлений R₃ (0–9999 Ом)", "Плечи отношения R₁, R₂", "Нуль-индикатор (микроамперметр)", "Источник 1,5 В и ключ"]],
    theory: [["Ko‘prik muvozanatda R₁/R₂ = R₃/R_g — diagonaldagi indikatordan tok o‘tmaydi.", "R₁/R₂ nisbatini 1:10 yoki 10:1 tanlab, o‘lchash diapazonini o‘zgartirish mumkin.", "Ma’lum R_g va to‘liq og‘ish toki I_g bilan shunt R_sh = R_gI_g/(I − I_g) va qo‘shimcha qarshilik R_d = U/I_g − R_g hisoblanadi."], ["At balance R₁/R₂ = R₃/R_g: no current flows through the indicator in the diagonal.", "By choosing the ratio R₁/R₂ as 1:10 or 10:1 the measuring range can be changed.", "With R_g and the full-scale current I_g known, the shunt R_sh = R_gI_g/(I − I_g) and the series resistor R_d = U/I_g − R_g are calculated."], ["При равновесии моста R₁/R₂ = R₃/R_g — ток через индикатор в диагонали не идёт.", "Выбирая отношение R₁/R₂ равным 1:10 или 10:1, можно менять диапазон измерений.", "Зная R_g и ток полного отклонения I_g, рассчитывают шунт R_sh = R_gI_g/(I − I_g) и добавочное сопротивление R_d = U/I_g − R_g."]],
    formulas: [
      { tex: "R_g=R_3\\dfrac{R_2}{R_1}", note: ["muvozanat sharti", "balance condition", "условие равновесия"] },
      { tex: "R_{sh}=\\dfrac{R_gI_g}{I-I_g},\\qquad R_d=\\dfrac{U}{I_g}-R_g", note: ["shunt va qo‘shimcha qarshilik", "shunt and series resistor", "шунт и добавочное сопротивление"] },
    ],
    procedure: [["R₁/R₂ = 1 ni tanlang, R₃ ni sozlab indikatorni nolga keltiring, «Yozish» ni bosing.", "R₁/R₂ = 0,1 va 10 nisbatlarda takrorlang.", "R_g ning o‘rtacha qiymatini toping.", "I_g = 100 μA deb, 1 A ampermetr uchun shunt va 10 V voltmetr uchun qo‘shimcha qarshilikni hisoblang."], ["Choose R₁/R₂ = 1, adjust R₃ to null the indicator, press Record.", "Repeat for ratios R₁/R₂ = 0.1 and 10.", "Find the mean value of R_g.", "Taking I_g = 100 μA, calculate the shunt for a 1 A ammeter and the series resistor for a 10 V voltmeter."], ["Выберите R₁/R₂ = 1, регулируя R₃, сведите индикатор к нулю, нажмите «Записать».", "Повторите при отношениях R₁/R₂ = 0,1 и 10.", "Найдите среднее значение R_g.", "Принимая I_g = 100 мкА, рассчитайте шунт для амперметра на 1 А и добавочное сопротивление для вольтметра на 10 В."]],
    questions: [["Ko‘prik muvozanat shartini keltirib chiqaring.", "Nisbat yelkalari o‘lchash aniqligiga qanday ta’sir qiladi?", "Shunt nima uchun parallel ulanadi?", "Ideal ampermetr va voltmetr qarshiligi qanday bo‘lishi kerak?"], ["Derive the balance condition of the bridge.", "How do the ratio arms affect the accuracy?", "Why is a shunt connected in parallel?", "What should the resistance of an ideal ammeter and voltmeter be?"], ["Выведите условие равновесия моста.", "Как плечи отношения влияют на точность?", "Почему шунт включают параллельно?", "Каким должно быть сопротивление идеальных амперметра и вольтметра?"]],
    safety: ["Galvanometrdan katta tok o‘tkazmang — avval R₃ ni katta qiymatga qo‘ying.", "Do not pass a large current through the galvanometer: first set R₃ to a large value.", "Не пропускайте через гальванометр большой ток — сначала установите R₃ большим."],
  });

  E.SIMS.L10 = function (ctx) {
    const T = ctx.T, Rg = 186.4, U = 1.5;
    const st = { k: 1, R3: 500 };
    const S = ctx.canvas(800, 400);
    ctx.select({ id: "k", label: "R₁ / R₂", value: "1", options: [["0.1", "1 : 10"], ["1", "1 : 1"], ["10", "10 : 1"]].map((v) => ({ value: v[0], label: v[1] })), onChange: (v) => { st.k = +v; } });
    ctx.slider({ id: "R3", label: L3(["Magazin R₃", "Box R₃", "Магазин R₃"]), min: 0, max: 3000, step: 1, value: 500, unit: "Ω", digits: 0, onInput: (v) => { st.R3 = v; } });
    ctx.buttons([{ label: L3(["Yozish", "Record", "Записать"]), primary: true, onClick: () => { table.add({ k: st.k, R3: st.R3, Rg: st.R3 / st.k }); } }]);
    const roI = ctx.readout({ label: L3(["Indikator toki", "Indicator current", "Ток индикатора"]), unit: "μA", digits: 2 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "k", label: "R₁/R₂", digits: 1 }, { key: "R3", label: "R₃", unit: "Ω", digits: 0 }, { key: "Rg", label: "R(g)", unit: "Ω", digits: 1 }] });
    ctx.results(() => {
      if (!table.rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const v = table.rows.map((r) => r.Rg), m = ctx.mean(v), se = v.length > 1 ? ctx.stdErr(v) : 0, Ig = 1e-4;
      return [[L3(["R(g) (o‘rtacha)", "R(g) (mean)", "R(g) (среднее)"]), ctx.fmt(m, 1) + (se ? " ± " + ctx.fmt(2.5 * se, 1) : "") + " Ω", true], [L3(["1 A uchun shunt", "Shunt for 1 A", "Шунт на 1 А"]), ctx.fmt(m * Ig / (1 - Ig) * 1000, 2) + " mΩ"], [L3(["10 V uchun qo‘shimcha qarshilik", "Series resistor for 10 V", "Добавочное сопротивление на 10 В"]), ctx.fmt(10 / Ig - m, 0) + " Ω"]];
    });
    ctx.loop((dt, now) => {
      const R1 = 100 * st.k, R2 = 100, R3 = st.R3, Rx = Rg, Rd = 500;
      const Va = U * R2 / (R1 + R2), Vb = U * Rx / (R3 + Rx); const Rth = R1 * R2 / (R1 + R2) + R3 * Rx / (R3 + Rx + 1e-9); const Id = (Va - Vb) / (Rth + Rd) * 1e6;
      roI.set(Id);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const A = [400, 60], Bp = [180, 200], Cp = [620, 200], Dp = [400, 340];
      line(g, [A, Bp], C.ink, 2); line(g, [A, Cp], C.ink, 2); line(g, [Bp, Dp], C.ink, 2); line(g, [Cp, Dp], C.ink, 2);
      const lab = (p, q, txt) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; g.fillStyle = C.surface; g.strokeStyle = C.ink; g.lineWidth = 2; g.save(); g.translate(m[0], m[1]); g.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); g.fillRect(-30, -10, 60, 20); g.strokeRect(-30, -10, 60, 20); g.restore(); D.text(g, txt, m[0] + (m[0] < 400 ? -60 : 60), m[1], { size: 13, weight: 700, align: "center" }); };
      lab(A, Bp, "R₁ = " + 100 * st.k + " Ω"); lab(Bp, Dp, "R₂ = 100 Ω"); lab(A, Cp, "R₃ = " + st.R3 + " Ω"); lab(Cp, Dp, "G (R(g))");
      line(g, [Bp, [330, 200]], C.ink, 2); line(g, [[470, 200], Cp], C.ink, 2); dial(g, C, D, 400, 215, 52, 0.5 + Math.max(-0.5, Math.min(0.5, Id / 40)), "μA", "");
      line(g, [A, [400, 30], [90, 30], [90, 370], [400, 370], Dp], C.ink, 2); box(g, C, D, 60, 170, 60, 60, "1,5 V");
      D.text(g, "R(g) = R₃ · R₂ / R₁", 640, 380, { size: 16, weight: 700, fam: "mono", color: C.accent, align: "center" });
    });
  };

  /* ============ 11. Misning elektrokimyoviy ekvivalenti ============ */
  E.lab("L11", {
    title: ["Misning elektrokimyoviy ekvivalentini aniqlash", "Determining the electrochemical equivalent of copper", "Определение электрохимического эквивалента меди"],
    aim: ["Elektroliz orqali misning elektrokimyoviy ekvivalentini o‘lchash, Faradey doimiysi va elementar zaryadni baholash.", "Measure the electrochemical equivalent of copper by electrolysis and estimate the Faraday constant and the elementary charge.", "Измерить электрохимический эквивалент меди при электролизе, оценить постоянную Фарадея и элементарный заряд."],
    virtual: ["Mis kuporosi eritmasidagi mis katod tortib olinadi, so‘ng berilgan tok va vaqt davomida elektroliz o‘tkaziladi va katod qayta tortiladi. Ajralgan massa va o‘tgan zaryaddan k = Δm/(It) hisoblanadi. Vaqt tezlashtirilgan.", "The copper cathode in copper sulphate solution is weighed, electrolysis is carried out for a given current and time, and the cathode is weighed again. From the deposited mass and the charge passed, k = Δm/(It). Time is accelerated.", "Медный катод в растворе медного купороса взвешивают, затем проводят электролиз при заданном токе и времени и снова взвешивают катод. По выделившейся массе и прошедшему заряду k = Δm/(It). Время ускорено."],
    equipment: [["Elektrolitik vanna (CuSO₄ eritmasi)", "Mis elektrodlar", "Analitik tarozi (0,1 mg)", "Ampermetr va reostat", "Doimiy tok manbai", "Sekundomer"], ["Electrolytic cell (CuSO₄ solution)", "Copper electrodes", "Analytical balance (0.1 mg)", "Ammeter and rheostat", "DC source", "Stopwatch"], ["Электролитическая ванна (раствор CuSO₄)", "Медные электроды", "Аналитические весы (0,1 мг)", "Амперметр и реостат", "Источник постоянного тока", "Секундомер"]],
    theory: [["Faradeyning birinchi qonuni: katodda ajralgan massa o‘tgan zaryadga proporsional, m = kIt.", "Ikkinchi qonun: k = M/(Fz); mis uchun M = 63,5 g/mol, z = 2, nazariy k = 0,329 mg/C.", "Tajribadan F = M/(zk) va e = F/N_A ni topish mumkin — bu elementar zaryadni o‘lchashning tarixiy usuli."], ["Faraday's first law: the mass deposited at the cathode is proportional to the charge passed, m = kIt.", "Second law: k = M/(Fz); for copper M = 63.5 g/mol, z = 2, theoretical k = 0.329 mg/C.", "From the experiment F = M/(zk) and e = F/N_A can be found: a historical way of measuring the elementary charge."], ["Первый закон Фарадея: масса, выделившаяся на катоде, пропорциональна прошедшему заряду, m = kIt.", "Второй закон: k = M/(Fz); для меди M = 63,5 г/моль, z = 2, теоретически k = 0,329 мг/Кл.", "Из опыта можно найти F = M/(zk) и e = F/N_A — исторический способ измерения элементарного заряда."]],
    formulas: [
      { tex: "k=\\dfrac{m_2-m_1}{It}", note: ["ishchi formula", "working formula", "рабочая формула"] },
      { tex: "F=\\dfrac{M}{zk},\\qquad e=\\dfrac{F}{N_A}", note: ["Faraday doimiysi va elementar zaryad", "Faraday constant and elementary charge", "постоянная Фарадея и элементарный заряд"] },
    ],
    procedure: [["Tok va vaqtni tanlang (I·t ≈ 1000–3000 C).", "«Elektrolizni boshlash» ni bosing; tugagach massa avtomatik yoziladi.", "Turli tok va vaqtlar bilan 3–4 marta takrorlang.", "k, F va e ni hisoblang, jadvaldagi qiymatlar bilan solishtiring."], ["Choose the current and time (I·t ≈ 1000–3000 C).", "Press Start electrolysis; when it ends, the mass is recorded automatically.", "Repeat 3–4 times with different currents and times.", "Calculate k, F and e and compare with tabulated values."], ["Выберите ток и время (I·t ≈ 1000–3000 Кл).", "Нажмите «Начать электролиз»; по окончании масса запишется автоматически.", "Повторите 3–4 раза с разными токами и временами.", "Вычислите k, F и e, сравните с табличными значениями."]],
    questions: [["Faradey qonunlarini ta’riflang.", "Nima uchun tok o‘zgarmas saqlanishi kerak?", "Katod tortishdan oldin nima uchun quritiladi?", "Elektroliz qanday texnik maqsadlarda qo‘llaniladi?"], ["State Faraday's laws.", "Why must the current be kept constant?", "Why is the cathode dried before weighing?", "What are the technical applications of electrolysis?"], ["Сформулируйте законы Фарадея.", "Почему ток нужно поддерживать постоянным?", "Зачем катод высушивают перед взвешиванием?", "Где в технике применяется электролиз?"]],
    safety: ["Mis kuporosi zaharli — qo‘l bilan ushlamang, ishdan keyin qo‘lni yuving.", "Copper sulphate is toxic: do not touch it, wash your hands after work.", "Медный купорос ядовит — не трогайте руками, после работы вымойте руки."],
  });

  E.SIMS.L11 = function (ctx) {
    const T = ctx.T, k0 = 0.3294e-6, M = 0.0635, NA = 6.022e23;
    const st = { I: 1, tm: 20, run: false, t: 0, m1: 52.4316, m: 52.4316 };
    const S = ctx.canvas(800, 400);
    ctx.slider({ id: "I", label: L3(["Tok I", "Current I", "Ток I"]), min: 0.2, max: 2, step: 0.05, value: 1, unit: "A", digits: 2, onInput: (v) => { if (!st.run) st.I = v; } });
    ctx.select({ id: "t", label: L3(["Vaqt t", "Time t", "Время t"]), value: "20", options: [10, 20, 30, 40].map((v) => ({ value: String(v), label: v + " min" })), onChange: (v) => { if (!st.run) st.tm = +v; } });
    ctx.buttons([{ label: L3(["Elektrolizni boshlash", "Start electrolysis", "Начать электролиз"]), primary: true, onClick: () => { if (st.run) return; st.run = true; st.t = 0; st.m1 = st.m; } }]);
    const roM = ctx.readout({ label: L3(["Katod massasi", "Cathode mass", "Масса катода"]), unit: "g", digits: 4 });
    const roT = ctx.readout({ label: "t", unit: "min", digits: 1 });
    const roQ = ctx.readout({ label: "q = It", unit: "C", digits: 0 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "I", label: "I", unit: "A", digits: 2 }, { key: "t", label: "t", unit: "s", digits: 0 }, { key: "m1", label: "m₁", unit: "g", digits: 4 }, { key: "m2", label: "m₂", unit: "g", digits: 4 }, { key: "k", label: "k", unit: "mg/C", digits: 4 }] });
    ctx.results(() => {
      if (!table.rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const v = table.rows.map((r) => r.k), m = ctx.mean(v), se = v.length > 1 ? ctx.stdErr(v) : 0, F = M / (2 * m * 1e-6);
      return [[L3(["k (o‘rtacha)", "k (mean)", "k (среднее)"]), ctx.fmt(m, 4) + (se ? " ± " + ctx.fmt(2.5 * se, 4) : "") + " mg/C", true], [L3(["Jadval qiymati", "Table value", "Табличное значение"]), "0,3294 mg/C"], [L3(["Faraday doimiysi F", "Faraday constant F", "Постоянная Фарадея F"]), ctx.fmt(F, 0) + " C/mol"], [L3(["Elementar zaryad e", "Elementary charge e", "Элементарный заряд e"]), ctx.fmtE(F / NA, 3) + " C"]];
    });
    ctx.loop((dt, now) => {
      if (st.run) { const sp = 120; st.t = Math.min(st.tm * 60, st.t + dt * sp); st.m = st.m1 + k0 * st.I * st.t * 1000 * (1 + 0.004 * Math.sin(st.t)); if (st.t >= st.tm * 60) { st.run = false; const m2 = Math.round((st.m1 + k0 * st.I * st.t * 1000 * (1 + ctx.gauss(0.006))) * 1e4) / 1e4; st.m = m2; table.add({ I: st.I, t: st.t, m1: st.m1, m2, k: (m2 - st.m1) / 1000 / (st.I * st.t) * 1e6 }); } }
      roM.set(st.m); roT.set(st.t / 60); roQ.set(st.I * st.t);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      g.fillStyle = "rgba(70,140,220,.35)"; g.fillRect(140, 170, 320, 180); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(140, 150, 320, 200);
      const th = 6 + Math.min(12, (st.m - 52.4316) * 4); g.fillStyle = "#b5652a"; g.fillRect(190, 110, 16, 220); g.fillStyle = "#c98a4a"; g.fillRect(206, 120, th - 6, 210);
      g.fillStyle = "#c98a4a"; g.fillRect(394, 110, 16, 220);
      D.text(g, T(L3(["katod (−)", "cathode (−)", "катод (−)"])), 198, 100, { size: 13, weight: 700, align: "center" }); D.text(g, T(L3(["anod (+)", "anode (+)", "анод (+)"])), 402, 100, { size: 13, weight: 700, align: "center" });
      if (st.run) for (let q = 0; q < 10; q++) { const u = (now * 0.4 + q / 10) % 1; g.fillStyle = "rgba(216,69,59,.8)"; g.beginPath(); g.arc(390 - u * 170, 190 + (q * 37 % 140), 5, 0, TAU); g.fill(); }
      line(g, [[198, 110], [198, 60], [270, 60]], C.ink, 2); line(g, [[402, 110], [402, 60], [330, 60]], C.ink, 2); box(g, C, D, 270, 40, 60, 40, "=");
      dial(g, C, D, 620, 140, 60, st.I / 2, "A", ""); D.text(g, ctx.fmt(st.I, 2) + " A", 620, 190, { size: 16, weight: 700, fam: "mono", align: "center" });
      D.text(g, ctx.fmt(st.t / 60, 1) + " / " + st.tm + " min", 620, 250, { size: 16, weight: 700, fam: "mono", align: "center" });
      D.text(g, "m = kIt", 620, 320, { size: 18, weight: 700, fam: "mono", color: C.accent, align: "center" });
    });
  };
})(window.ELM);
