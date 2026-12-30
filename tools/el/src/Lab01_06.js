/* Elektr va magnetizm — laboratoriya ishlari 1–6 (tavsif va virtual qurilmalar) */
(function (E) {
  const L3 = E.L3;
  const TAU = Math.PI * 2;
  const line = (g, pts, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); };
  /* umumiy chizma elementlari */
  const box = (g, C, D, x, y, w, h, lab) => { g.fillStyle = C.surface; g.strokeStyle = C.ink; g.lineWidth = 2; D.rrect(g, x, y, w, h, 6); g.fill(); g.stroke(); if (lab) D.text(g, lab, x + w / 2, y + h / 2 + 5, { size: 14, weight: 700, align: "center" }); };
  const resH = (g, C, D, x1, x2, y, lab) => { const m = (x1 + x2) / 2; line(g, [[x1, y], [m - 30, y]], C.ink, 2); line(g, [[m + 30, y], [x2, y]], C.ink, 2); g.fillStyle = C.surface; g.fillRect(m - 30, y - 10, 60, 20); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(m - 30, y - 10, 60, 20); if (lab) D.text(g, lab, m, y - 16, { size: 13, weight: 700, align: "center" }); };
  const capH = (g, C, D, x1, x2, y, lab) => { const m = (x1 + x2) / 2; line(g, [[x1, y], [m - 6, y]], C.ink, 2); line(g, [[m + 6, y], [x2, y]], C.ink, 2); line(g, [[m - 6, y - 16], [m - 6, y + 16]], C.ink, 3); line(g, [[m + 6, y - 16], [m + 6, y + 16]], C.ink, 3); if (lab) D.text(g, lab, m, y - 22, { size: 13, weight: 700, align: "center" }); };
  const dial = (g, C, D, x, y, r, val, lab, unit) => {
    g.fillStyle = C.surface; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    for (let k = 0; k <= 10; k++) { const a = Math.PI + k / 10 * Math.PI; line(g, [[x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a)], [x + r * Math.cos(a), y + r * Math.sin(a)]], C.muted, 1); }
    const a = Math.PI + Math.max(0, Math.min(1, val)) * Math.PI; line(g, [[x, y], [x + (r - 6) * Math.cos(a), y + (r - 6) * Math.sin(a)]], C.bad, 2.4);
    if (lab) D.text(g, lab, x, y + 18, { size: 13, weight: 700, align: "center" }); if (unit) D.text(g, unit, x, y - r * 0.35, { size: 11, align: "center", color: C.muted });
  };
  E.labTools = { line, box, resH, capH, dial };

  /* ============ 1. O‘zgaruvchan tok ko‘prigi bilan qarshilik ============ */
  E.lab("L01", {
    title: ["O‘zgaruvchan tok ko‘prigi yordamida qarshilikni aniqlash", "Measuring resistance with an AC bridge", "Определение сопротивления с помощью моста переменного тока"],
    aim: ["Reoxordli Uitston ko‘prigining ishlash prinsipini o‘rganish va noma’lum qarshiliklarni o‘lchash.", "Study the slide-wire Wheatstone bridge and measure unknown resistances.", "Изучить принцип работы мостика Уитстона с реохордом и измерить неизвестные сопротивления."],
    virtual: ["Ko‘prik tovush generatoridan ta’minlanadi, nul-indikator — millivoltmetr. Reoxord kontaktini surib, indikator ko‘rsatishini nolga keltiring va o‘lchashni yozing. Namuna qarshilik R₀ ni o‘zgartirib, eng aniq natija qachon olinishini ko‘ring.", "The bridge is fed by an audio generator; the null indicator is a millivoltmeter. Slide the contact along the wire until the indicator reads zero and record the measurement. Change the standard resistor R₀ and see when the result is most accurate.", "Мост питается звуковым генератором, нуль-индикатор — милливольтметр. Перемещая движок реохорда, добейтесь нулевого показания индикатора и запишите измерение. Меняя образцовое сопротивление R₀, посмотрите, когда результат наиболее точен."],
    equipment: [["Reoxord (L = 100 cm)", "Namuna qarshiliklar magazini R₀", "Noma’lum qarshiliklar R_x", "Tovush generatori (1 kHz)", "Nul-indikator (millivoltmetr yoki quloqchin)"], ["Slide wire (L = 100 cm)", "Standard resistance box R₀", "Unknown resistors R_x", "Audio generator (1 kHz)", "Null indicator (millivoltmeter or headphones)"], ["Реохорд (L = 100 см)", "Магазин образцовых сопротивлений R₀", "Неизвестные сопротивления R_x", "Звуковой генератор (1 кГц)", "Нуль-индикатор (милливольтметр или наушники)"]],
    theory: [["Ko‘prik to‘rt yelkadan iborat: R_x, R₀ va reoxordning l₁, l₂ qismlari. Diagonalga indikator, ikkinchi diagonalga manba ulanadi.", "Indikator orqali tok bo‘lmaganda diagonal uchlari potensiallari teng va R_x/R₀ = l₁/l₂ — muvozanat sharti. Reoxord bir jinsli bo‘lgani uchun qarshiliklar uzunliklarga proporsional.", "O‘zgaruvchan tok elektrolitik va kontakt EYK larining ta’sirini yo‘qotadi. Eng kichik nisbiy xatolik kontakt reoxord o‘rtasida bo‘lganda (l₁ ≈ l₂), ya’ni R₀ ≈ R_x tanlanganda."], ["The bridge has four arms: R_x, R₀ and the parts l₁, l₂ of the slide wire. The indicator is in one diagonal and the source in the other.", "When no current flows through the indicator the ends of its diagonal are at equal potential and R_x/R₀ = l₁/l₂: the balance condition. Since the wire is uniform, its resistances are proportional to the lengths.", "Alternating current removes the effect of electrolytic and contact EMFs. The smallest relative error is obtained with the contact near the middle (l₁ ≈ l₂), i.e. when R₀ ≈ R_x."], ["Мост состоит из четырёх плеч: R_x, R₀ и частей реохорда l₁, l₂. В одну диагональ включён индикатор, в другую — источник.", "Когда ток через индикатор не идёт, концы диагонали имеют равные потенциалы и R_x/R₀ = l₁/l₂ — условие равновесия. Реохорд однороден, поэтому его сопротивления пропорциональны длинам.", "Переменный ток устраняет влияние электролитических и контактных ЭДС. Наименьшая относительная погрешность — при положении движка около середины (l₁ ≈ l₂), т.е. при R₀ ≈ R_x."]],
    formulas: [
      { tex: "R_x=R_0\\dfrac{l_1}{l_2}=R_0\\dfrac{l_1}{L-l_1}", note: ["ishchi formula", "working formula", "рабочая формула"] },
      { tex: "\\dfrac{\\Delta R_x}{R_x}=\\dfrac{L\\,\\Delta l}{l_1(L-l_1)}", note: ["nisbiy xatolik — l₁ = L/2 da eng kichik", "relative error, smallest at l₁ = L/2", "относительная погрешность — наименьшая при l₁ = L/2"] },
      { tex: "R_{s}=R_1+R_2,\\qquad \\dfrac{1}{R_{p}}=\\dfrac{1}{R_1}+\\dfrac{1}{R_2}", note: ["ulanishlarni tekshirish", "checking connections", "проверка соединений"] },
    ],
    procedure: [["Noma’lum qarshilikni tanlang, R₀ ni taxminan unga yaqin oling.", "Reoxord kontaktini surib, indikatorni minimumga keltiring.", "«Yozish» ni bosing — l₁, l₂ va R_x jadvalga tushadi.", "Har bir R_x uchun uchta turli R₀ bilan o‘lchang.", "Ketma-ket va parallel ulanishlarni o‘lchab, formula bilan solishtiring."], ["Choose the unknown resistor and take R₀ close to it.", "Slide the contact to bring the indicator to its minimum.", "Press Record: l₁, l₂ and R_x go to the table.", "Measure each R_x with three different R₀.", "Measure the series and parallel combinations and compare with the formulas."], ["Выберите неизвестное сопротивление, R₀ возьмите близким к нему.", "Перемещая движок, сведите показание индикатора к минимуму.", "Нажмите «Записать» — l₁, l₂ и R_x попадут в таблицу.", "Измерьте каждое R_x при трёх различных R₀.", "Измерьте последовательное и параллельное соединения и сравните с формулами."]],
    questions: [["Ko‘prikning muvozanat shartini keltirib chiqaring.", "Nima uchun o‘zgaruvchan tok ishlatiladi?", "Qachon xatolik eng kichik bo‘ladi?", "Manba kuchlanishi muvozanat shartiga ta’sir qiladimi?"], ["Derive the balance condition of the bridge.", "Why is alternating current used?", "When is the error smallest?", "Does the source voltage affect the balance condition?"], ["Выведите условие равновесия моста.", "Почему используется переменный ток?", "Когда погрешность наименьшая?", "Влияет ли напряжение источника на условие равновесия?"]],
    safety: ["Kontaktni reoxord simiga qattiq bosmang — sim yeyiladi.", "Do not press the contact hard onto the wire: it wears.", "Не нажимайте сильно движком на проволоку — она истирается."],
  });

  E.SIMS.L01 = function (ctx) {
    const T = ctx.T, L = 100;
    const RX = { a: { n: "R₁", v: 47.3 }, b: { n: "R₂", v: 218 }, c: { n: "R₃", v: 682 }, s: { n: "R₁ + R₂", v: 265.3 }, p: { n: "R₁ ∥ R₂", v: 47.3 * 218 / 265.3 } };
    const st = { x: "b", R0: 200, l1: 50 };
    const S = ctx.canvas(800, 420);
    ctx.select({ id: "rx", label: L3(["Noma’lum qarshilik", "Unknown resistor", "Неизвестное сопротивление"]), value: st.x, options: Object.keys(RX).map((k) => ({ value: k, label: RX[k].n })), onChange: (v) => { st.x = v; } });
    ctx.select({ id: "r0", label: L3(["Namuna R₀", "Standard R₀", "Образцовое R₀"]), value: "200", options: [10, 50, 100, 200, 500, 1000].map((v) => ({ value: String(v), label: v + " Ω" })), onChange: (v) => { st.R0 = +v; } });
    const sl = ctx.slider({ id: "l1", label: L3(["Kontakt holati l₁", "Contact position l₁", "Положение движка l₁"]), min: 1, max: 99, step: 0.1, value: 50, unit: "cm", digits: 1, onInput: (v) => { st.l1 = v; } });
    ctx.buttons([{ label: L3(["Yozish", "Record", "Записать"]), primary: true, onClick: () => {
      const l1 = Math.round((st.l1 + ctx.gauss(0.05)) * 10) / 10, l2 = L - l1;
      table.add({ key: st.x, n: RX[st.x].n, R0: st.R0, l1, l2, Rx: st.R0 * l1 / l2 });
    } }]);
    const roU = ctx.readout({ label: L3(["Indikator", "Indicator", "Индикатор"]), unit: "mV", digits: 1 });
    ctx.note(L3(["Kontaktni indikator nolga yaqinlashguncha suring, so‘ng «Yozish» ni bosing.", "Slide the contact until the indicator is near zero, then press Record.", "Перемещайте движок, пока показание индикатора не станет близким к нулю, затем нажмите «Записать»."]));
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "n", label: "Rₓ" }, { key: "R0", label: "R₀", unit: "Ω", digits: 0 }, { key: "l1", label: "l₁", unit: "cm", digits: 1 }, { key: "l2", label: "l₂", unit: "cm", digits: 1 }, { key: "Rx", label: "Rₓ", unit: "Ω", digits: 1 }] });
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.x);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const v = rows.map((r) => r.Rx), m = ctx.mean(v), se = v.length > 1 ? ctx.stdErr(v) : 0;
      return [[L3(["Rₓ (o‘rtacha)", "Rₓ (mean)", "Rₓ (среднее)"]), ctx.fmt(m, 1) + (se ? " ± " + ctx.fmt(2.5 * se, 1) : "") + " Ω", true], [L3(["O‘lchashlar soni", "Number of measurements", "Число измерений"]), String(v.length)]];
    });
    ctx.loop((dt, now) => {
      const Rx = RX[st.x].v, u = 1000 * Math.abs(st.l1 / L - Rx / (Rx + st.R0));
      roU.set(u * (1 + 0.02 * Math.sin(now * 40)));
      draw(u, now);
    });
    function draw(u, now) {
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const x0 = 120, x1 = 680, yw = 320, xc = x0 + (x1 - x0) * st.l1 / L;
      D.ruler(g, x0, x1, yw + 26, 0, 100, 10, 1, { digits: 0 });
      line(g, [[x0, yw], [x1, yw]], "#c98a4a", 4);
      resH(g, C, D, x0, 400, 120, "Rₓ = " + RX[st.x].n); resH(g, C, D, 400, x1, 120, "R₀ = " + st.R0 + " Ω");
      line(g, [[x0, 120], [x0, yw]], C.ink, 2); line(g, [[x1, 120], [x1, yw]], C.ink, 2);
      line(g, [[400, 120], [400, 200]], C.ink, 2); line(g, [[400, 260], [xc, yw - 14]], C.ink, 2);
      g.fillStyle = C.ink; g.beginPath(); g.moveTo(xc, yw - 2); g.lineTo(xc - 7, yw - 16); g.lineTo(xc + 7, yw - 16); g.fill();
      dial(g, C, D, 400, 250, 40, Math.min(1, u / 400), "mV", "");
      box(g, C, D, 340, 360, 120, 40, "~ 1 kHz"); line(g, [[x0, yw], [x0, 380], [340, 380]], C.ink, 2); line(g, [[460, 380], [x1, 380], [x1, yw]], C.ink, 2);
      D.text(g, "l₁ = " + ctx.fmt(st.l1, 1) + " cm", (x0 + xc) / 2, yw - 12, { size: 13, weight: 700, align: "center", color: C.signal });
      D.text(g, "l₂ = " + ctx.fmt(L - st.l1, 1) + " cm", (xc + x1) / 2, yw - 12, { size: 13, weight: 700, align: "center", color: C.signal });
      D.text(g, "Rₓ = R₀ · l₁ / l₂", 620, 60, { size: 16, weight: 700, fam: "mono", color: C.accent, align: "center" });
    }
  };

  /* ============ 2. Elektrostatik maydonni o‘rganish ============ */
  E.lab("L02", {
    title: ["Elektrostatik maydonni modellashtirish va o‘rganish", "Modelling and studying an electrostatic field", "Моделирование и исследование электростатического поля"],
    aim: ["Elektrolitik vannada ekvipotensial sirtlarni topish, kuch chiziqlarini qurish va maydon kuchlanganligini baholash.", "Find equipotential surfaces in an electrolytic tank, construct field lines and estimate the field strength.", "Найти эквипотенциальные поверхности в электролитической ванне, построить силовые линии и оценить напряжённость поля."],
    virtual: ["Vannada ikki elektrod, ular orasida 10 V. Zondni x va y bo‘yicha suring — voltmetr zond potensialini ko‘rsatadi. Bir xil potensialli nuqtalarni yozib, ekvipotensiallarni chizing. Elektrodlar shaklini o‘zgartirib, maydon manzarasi qanday o‘zgarishini ko‘ring.", "The tank has two electrodes with 10 V between them. Move the probe in x and y: the voltmeter shows its potential. Record points of equal potential and draw the equipotentials. Change the electrode shapes and see how the field pattern changes.", "В ванне два электрода, между ними 10 В. Перемещайте зонд по x и y — вольтметр показывает его потенциал. Записывая точки равного потенциала, постройте эквипотенциали. Меняя форму электродов, посмотрите, как меняется картина поля."],
    equipment: [["Elektrolitik vanna (suv)", "Elektrodlar to‘plami", "Manba 10 V", "Zond va voltmetr", "Millimetrli qog‘oz"], ["Electrolytic tank (water)", "Set of electrodes", "10 V source", "Probe and voltmeter", "Graph paper"], ["Электролитическая ванна (вода)", "Набор электродов", "Источник 10 В", "Зонд и вольтметр", "Миллиметровая бумага"]],
    theory: [["Statsionar tok maydoni zaryadlarsiz sohada elektrostatik maydon bilan bir xil Laplas tenglamasiga bo‘ysunadi, shuning uchun vannadagi potensial taqsimoti elektrostatik maydonni modellashtiradi.", "Ekvipotensial chiziqlar bir xil potensialli nuqtalarni tutashtiradi; kuch chiziqlari ularga perpendikulyar va potensial kamayish tomoniga yo‘nalgan.", "Kuchlanganlik E ≈ Δφ/Δl, bu yerda Δl — ikki qo‘shni ekvipotensial orasidagi masofa. Ekvipotensiallar zich joyda maydon kuchli."], ["In a region without charges the field of a steady current obeys the same Laplace equation as the electrostatic field, so the potential distribution in the tank models the electrostatic field.", "Equipotential lines join points of equal potential; field lines are perpendicular to them and point towards decreasing potential.", "The field strength is E ≈ Δφ/Δl, where Δl is the distance between neighbouring equipotentials. Where equipotentials crowd together, the field is strong."], ["Поле стационарного тока в области без зарядов подчиняется тому же уравнению Лапласа, что и электростатическое, поэтому распределение потенциала в ванне моделирует электростатическое поле.", "Эквипотенциальные линии соединяют точки равного потенциала; силовые линии перпендикулярны им и направлены в сторону убывания потенциала.", "Напряжённость E ≈ Δφ/Δl, где Δl — расстояние между соседними эквипотенциалями. Где эквипотенциали гуще, поле сильнее."]],
    formulas: [
      { tex: "\\nabla^{2}\\varphi=0", note: ["Laplas tenglamasi", "Laplace's equation", "уравнение Лапласа"] },
      { tex: "\\vec E=-\\nabla\\varphi,\\qquad E\\approx\\dfrac{\\Delta\\varphi}{\\Delta l}", note: ["kuchlanganlikni baholash", "estimating the field", "оценка напряжённости"] },
      { tex: "\\varphi=\\dfrac{U}{2}\\,\\dfrac{\\ln(r_2/r_1)}{\\ln(2d/a)}", note: ["ikki ip elektrod (2D model)", "two line electrodes (2D model)", "два линейных электрода (2D модель)"] },
    ],
    procedure: [["Elektrodlar shaklini tanlang.", "Zondni 2, 4, 6, 8 V potensialli nuqtalarga qo‘yib, har biri uchun 5–7 nuqta yozing.", "«Ekvipotensiallarni ko‘rsatish» ni yoqib natijani tekshiring.", "Kuch chiziqlarini ekvipotensiallarga perpendikulyar qilib chizing.", "Ikki nuqtada E ni baholang va solishtiring."], ["Choose the electrode shape.", "Place the probe at points with 2, 4, 6, 8 V and record 5–7 points for each.", "Switch on Show equipotentials to check the result.", "Draw field lines perpendicular to the equipotentials.", "Estimate E at two points and compare."], ["Выберите форму электродов.", "Ставя зонд в точки с потенциалом 2, 4, 6, 8 В, запишите по 5–7 точек для каждого.", "Включите «Показать эквипотенциали» и проверьте результат.", "Постройте силовые линии перпендикулярно эквипотенциалям.", "Оцените E в двух точках и сравните."]],
    questions: [["Nima uchun tok maydoni elektrostatik maydonni modellashtiradi?", "Ekvipotensial va kuch chiziqlari qanday joylashgan?", "Maydon qayerda kuchliroq?", "Elektrod sirti ekvipotensialmi?"], ["Why does a current field model an electrostatic field?", "How are equipotentials and field lines arranged?", "Where is the field stronger?", "Is an electrode surface equipotential?"], ["Почему поле тока моделирует электростатическое поле?", "Как расположены эквипотенциали и силовые линии?", "Где поле сильнее?", "Эквипотенциальна ли поверхность электрода?"]],
    safety: ["Suvli vannani elektr tarmog‘idan uzoq tuting, faqat past kuchlanishli manbadan foydalaning.", "Keep the water tank away from mains power; use only a low-voltage source.", "Держите ванну с водой вдали от сети, используйте только низковольтный источник."],
  });

  E.SIMS.L02 = function (ctx) {
    const T = ctx.T, U = 10;
    const CF = { dip: L3(["Ikki nuqtaviy elektrod", "Two point electrodes", "Два точечных электрода"]), pl: L3(["Ikki parallel plastinka", "Two parallel plates", "Две параллельные пластины"]), pp: L3(["Nuqta va plastinka", "Point and plate", "Точка и пластина"]) };
    const st = { cf: "dip", x: 0, y: 0, show: false };
    const phi = (x, y) => {
      if (st.cf === "dip") { const d = 6, a = 0.6, r1 = Math.max(a, Math.hypot(x + d, y)), r2 = Math.max(a, Math.hypot(x - d, y)); return U / 2 + U / 2 * Math.log(r2 / r1) / Math.log((2 * d - a) / a); }
      if (st.cf === "pl") return Math.max(0, Math.min(U, U * (6 - x) / 12));
      const d = 6, p = 6, a = 0.6, r = Math.max(a, Math.hypot(x + d, y)), ri = Math.hypot(x - (2 * p + d), y); if (x >= p) return 0; return Math.max(0, Math.min(U, U * Math.log(ri / r) / Math.log((2 * (p + d) - a) / a)));
    };
    const S = ctx.canvas(800, 440);
    ctx.select({ id: "cf", label: L3(["Elektrodlar", "Electrodes", "Электроды"]), value: st.cf, options: Object.keys(CF).map((k) => ({ value: k, label: CF[k] })), onChange: (v) => { st.cf = v; } });
    ctx.slider({ id: "x", label: "x", min: -10, max: 10, step: 0.1, value: 0, unit: "cm", digits: 1, onInput: (v) => { st.x = v; } });
    ctx.slider({ id: "y", label: "y", min: -7, max: 7, step: 0.1, value: 0, unit: "cm", digits: 1, onInput: (v) => { st.y = v; } });
    ctx.check({ id: "sh", label: L3(["Ekvipotensiallarni ko‘rsatish", "Show equipotentials", "Показать эквипотенциали"]), value: false, onChange: (v) => { st.show = v; } });
    ctx.buttons([{ label: L3(["Nuqtani yozish", "Record point", "Записать точку"]), primary: true, onClick: () => {
      const f = phi(st.x, st.y) + ctx.gauss(0.02), h = 0.2, Ex = -(phi(st.x + h, st.y) - phi(st.x - h, st.y)) / (2 * h), Ey = -(phi(st.x, st.y + h) - phi(st.x, st.y - h)) / (2 * h);
      table.add({ cf: st.cf, x: st.x, y: st.y, phi: f, E: Math.hypot(Ex, Ey) * 100 });
    } }]);
    const roP = ctx.readout({ label: L3(["Zond potensiali φ", "Probe potential φ", "Потенциал зонда φ"]), unit: "V", digits: 2 });
    const roE = ctx.readout({ label: L3(["Maydon E (baho)", "Field E (estimate)", "Поле E (оценка)"]), unit: "V/m", digits: 0 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "x", label: "x", unit: "cm", digits: 1 }, { key: "y", label: "y", unit: "cm", digits: 1 }, { key: "phi", label: "φ", unit: "V", digits: 2 }, { key: "E", label: "E", unit: "V/m", digits: 0 }] });
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.cf === st.cf);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const lv = [2, 4, 6, 8].map((v) => rows.filter((r) => Math.abs(r.phi - v) < 0.25).length);
      return [[L3(["Yozilgan nuqtalar", "Recorded points", "Записано точек"]), String(rows.length), true], [L3(["2/4/6/8 V ekvipotensiallardagi nuqtalar", "Points on the 2/4/6/8 V equipotentials", "Точек на эквипотенциалях 2/4/6/8 В"]), lv.join(" / ")], [L3(["E (o‘rtacha)", "E (mean)", "E (среднее)"]), ctx.fmt(ctx.mean(rows.map((r) => r.E)), 0) + " V/m"]];
    });
    const X = (x) => 400 + x * 32, Y = (y) => 230 - y * 26;
    ctx.loop(() => {
      const f = phi(st.x, st.y), h = 0.2; roP.set(f); roE.set(Math.hypot(phi(st.x + h, st.y) - phi(st.x - h, st.y), phi(st.x, st.y + h) - phi(st.x, st.y - h)) / (2 * h) * 100);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      g.fillStyle = "rgba(120,180,230,.25)"; D.rrect(g, X(-11), Y(8), 22 * 32, 16 * 26, 10); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
      D.grid(g, X(-11), Y(8), 22 * 32, 16 * 26, 32, "rgba(90,110,150,.18)");
      if (st.show) { for (let i = 0; i <= 140; i += 2) for (let j = 0; j <= 104; j += 2) { const x = -11 + i * 22 / 140, y = 8 - j * 16 / 104, v = phi(x, y); for (const lv of [1, 2, 3, 4, 5, 6, 7, 8, 9]) if (Math.abs(v - lv) < 0.07) { g.fillStyle = "rgba(216,69,59,.55)"; g.fillRect(X(x) - 1, Y(y) - 1, 2.4, 2.4); } } }
      g.fillStyle = "#c98a4a";
      if (st.cf === "dip") { g.beginPath(); g.arc(X(-6), Y(0), 10, 0, TAU); g.fill(); g.beginPath(); g.arc(X(6), Y(0), 10, 0, TAU); g.fill(); }
      else if (st.cf === "pl") { g.fillRect(X(-6) - 5, Y(7), 10, 14 * 26); g.fillRect(X(6) - 5, Y(7), 10, 14 * 26); }
      else { g.beginPath(); g.arc(X(-6), Y(0), 10, 0, TAU); g.fill(); g.fillRect(X(6) - 5, Y(7), 10, 14 * 26); }
      D.text(g, "+10 V", X(-6), Y(0) - 18, { size: 13, weight: 700, align: "center", color: C.bad }); D.text(g, "0 V", X(6), Y(0) - 18, { size: 13, weight: 700, align: "center", color: C.signal });
      table.rows.filter((r) => r.cf === st.cf).forEach((r) => { g.fillStyle = "hsl(" + (240 - r.phi * 24) + ",70%,45%)"; g.beginPath(); g.arc(X(r.x), Y(r.y), 4.5, 0, TAU); g.fill(); });
      line(g, [[X(st.x), Y(st.y)], [X(st.x) + 30, Y(st.y) - 60]], C.ink, 2); g.fillStyle = C.bad; g.beginPath(); g.arc(X(st.x), Y(st.y), 5, 0, TAU); g.fill();
      D.text(g, ctx.fmt(f, 2) + " V", X(st.x) + 34, Y(st.y) - 62, { size: 15, weight: 700, fam: "mono" });
    });
  };

  /* ============ 3. Tokli o‘tkazgichga magnit maydon ta’siri ============ */
  E.lab("L03", {
    title: ["Magnit maydonning tokli o‘tkazgichga ta’sirini o‘rganish", "Studying the force of a magnetic field on a current-carrying conductor", "Изучение действия магнитного поля на проводник с током"],
    aim: ["Amper kuchining tok kuchi va o‘tkazgich uzunligiga bog‘liqligini tekshirish va magnit induksiyani o‘lchash.", "Check how the Ampère force depends on current and conductor length, and measure the magnetic induction.", "Проверить зависимость силы Ампера от тока и длины проводника и измерить магнитную индукцию."],
    virtual: ["Doimiy magnit elektron tarozida turibdi, uning qutblari orasidan gorizontal o‘tkazgich o‘tadi. O‘tkazgichdan tok o‘tganda Amper kuchiga teng va qarama-qarshi kuch magnitga ta’sir qiladi va tarozi ko‘rsatishi o‘zgaradi. Tok va o‘tkazgich uzunligini o‘zgartirib, F(I) grafigini quring.", "A permanent magnet stands on an electronic balance, and a horizontal conductor passes between its poles. When current flows, a force equal and opposite to the Ampère force acts on the magnet and the balance reading changes. Vary the current and conductor length and plot F(I).", "Постоянный магнит стоит на электронных весах, между его полюсами проходит горизонтальный проводник. При пропускании тока на магнит действует сила, равная и противоположная силе Ампера, и показания весов меняются. Меняя ток и длину проводника, постройте график F(I)."],
    equipment: [["Doimiy magnit (taqasimon)", "Elektron tarozi (0,01 g)", "Almashtiriladigan o‘tkazgichlar (2, 4, 8 cm)", "Tok manbai 0–5 A", "Ampermetr"], ["Permanent (horseshoe) magnet", "Electronic balance (0.01 g)", "Interchangeable conductors (2, 4, 8 cm)", "0–5 A current source", "Ammeter"], ["Постоянный (подковообразный) магнит", "Электронные весы (0,01 г)", "Сменные проводники (2, 4, 8 см)", "Источник тока 0–5 А", "Амперметр"]],
    theory: [["Bir jinsli maydondagi l uzunlikli to‘g‘ri o‘tkazgichga F = IlB sin α Amper kuchi ta’sir qiladi; o‘tkazgich B ga perpendikulyar bo‘lsa, F = IlB.", "Nyutonning uchinchi qonuniga ko‘ra magnitga teng va qarama-qarshi kuch ta’sir qiladi, tarozi ko‘rsatishi Δm = F/g ga o‘zgaradi.", "F(I) grafigi koordinata boshidan o‘tuvchi to‘g‘ri chiziq, og‘ishi k = lB. Bundan B = k/l topiladi."], ["A straight conductor of length l in a uniform field experiences the Ampère force F = IlB sin α; if it is perpendicular to B, F = IlB.", "By Newton's third law an equal and opposite force acts on the magnet, and the balance reading changes by Δm = F/g.", "The graph F(I) is a straight line through the origin with slope k = lB, from which B = k/l."], ["На прямой проводник длины l в однородном поле действует сила Ампера F = IlB sin α; если он перпендикулярен B, F = IlB.", "По третьему закону Ньютона на магнит действует равная и противоположная сила, показание весов меняется на Δm = F/g.", "График F(I) — прямая через начало координат с наклоном k = lB, откуда B = k/l."]],
    formulas: [
      { tex: "F=IlB=\\Delta m\\,g", note: ["Amper kuchi va tarozi ko‘rsatishi", "Ampère force and balance reading", "сила Ампера и показание весов"] },
      { tex: "B=\\dfrac{k}{l},\\qquad k=\\dfrac{\\Delta F}{\\Delta I}", note: ["grafikdan induksiya", "induction from the graph", "индукция по графику"] },
    ],
    procedure: [["O‘tkazgich uzunligini tanlang, tok nol bo‘lganda tarozini nolga keltiring.", "Tokni 0,5 A qadam bilan 5 A gacha oshirib, har birida «O‘lchash» ni bosing.", "F(I) grafigidan og‘ish k ni toping va B = k/l ni hisoblang.", "Boshqa uzunliklar uchun takrorlang va F ning l ga bog‘liqligini tekshiring.", "Tok yo‘nalishini o‘zgartirib, kuch ishorasi o‘zgarishini kuzating."], ["Choose the conductor length and zero the balance at zero current.", "Raise the current in 0.5 A steps up to 5 A, pressing Measure at each.", "Find the slope k from the F(I) graph and calculate B = k/l.", "Repeat for other lengths and check that F depends on l.", "Reverse the current and observe the sign of the force change."], ["Выберите длину проводника, при нулевом токе обнулите весы.", "Увеличивайте ток шагом 0,5 А до 5 А, нажимая «Измерить» на каждом шаге.", "По графику F(I) найдите наклон k и вычислите B = k/l.", "Повторите для других длин и проверьте зависимость F от l.", "Измените направление тока и наблюдайте смену знака силы."]],
    questions: [["Amper kuchi yo‘nalishi qanday aniqlanadi?", "Nima uchun tarozi magnitga ta’sir qiluvchi kuchni ko‘rsatadi?", "F(I) grafigi nima uchun to‘g‘ri chiziq?", "O‘tkazgich maydonga burchak ostida bo‘lsa, nima o‘zgaradi?"], ["How is the direction of the Ampère force found?", "Why does the balance show the force on the magnet?", "Why is the F(I) graph a straight line?", "What changes if the conductor is at an angle to the field?"], ["Как определяется направление силы Ампера?", "Почему весы показывают силу, действующую на магнит?", "Почему график F(I) — прямая?", "Что изменится, если проводник расположен под углом к полю?"]],
    safety: ["Katta tokda o‘tkazgich qiziydi — uzoq vaqt 5 A da qoldirmang.", "At high current the conductor heats up: do not leave it at 5 A for long.", "При большом токе проводник нагревается — не оставляйте его надолго при 5 А."],
  });

  E.SIMS.L03 = function (ctx) {
    const T = ctx.T, B = 0.118, g0 = 9.81;
    const st = { l: 4, I: 0, dir: 1, m: 0 };
    const S = ctx.canvas(800, 420);
    ctx.select({ id: "l", label: L3(["O‘tkazgich uzunligi", "Conductor length", "Длина проводника"]), value: "4", options: [2, 4, 8].map((v) => ({ value: String(v), label: v + " cm" })), onChange: (v) => { st.l = +v; } });
    ctx.slider({ id: "I", label: L3(["Tok I", "Current I", "Ток I"]), min: 0, max: 5, step: 0.1, value: 0, unit: "A", digits: 1, onInput: (v) => { st.I = v; } });
    ctx.buttons([
      { label: L3(["O‘lchash", "Measure", "Измерить"]), primary: true, onClick: () => { const F = st.dir * st.I * st.l / 100 * B + ctx.gauss(0.00004); table.add({ l: st.l, I: st.dir * st.I, dm: F / g0 * 1000, F: F * 1000 }); } },
      { label: L3(["Tok yo‘nalishini almashtirish", "Reverse current", "Изменить направление тока"]), onClick: () => { st.dir = -st.dir; } },
    ]);
    const roM = ctx.readout({ label: L3(["Tarozi Δm", "Balance Δm", "Весы Δm"]), unit: "g", digits: 2 });
    const roF = ctx.readout({ label: "F", unit: "mN", digits: 2 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "l", label: "l", unit: "cm", digits: 0 }, { key: "I", label: "I", unit: "A", digits: 1 }, { key: "dm", label: "Δm", unit: "g", digits: 2 }, { key: "F", label: "F", unit: "mN", digits: 2 }] });
    const chart = ctx.chart({ x: { label: "I", unit: "A" }, y: { label: "F", unit: "mN" }, fit: "line" });
    table.onChange = () => chart.set([{ label: "l = " + st.l + " cm", points: table.rows.filter((r) => r.l === st.l).map((r) => [r.I, r.F]), kind: "dots" }]);
    ctx.results(() => {
      const pts = table.rows.filter((r) => r.l === st.l).map((r) => [r.I, r.F]);
      if (pts.length < 2) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const f = ctx.linfit(pts), Bm = f.k / 1000 / (st.l / 100);
      return [[L3(["Og‘ish k = lB", "Slope k = lB", "Наклон k = lB"]), ctx.fmt(f.k, 3) + " mN/A"], [L3(["Magnit induksiya B", "Magnetic induction B", "Магнитная индукция B"]), ctx.fmt(Bm, 3) + " T", true]];
    });
    ctx.loop((dt, now) => {
      const F = st.dir * st.I * st.l / 100 * B; st.m += (F / g0 * 1000 - st.m) * Math.min(1, dt * 4);
      roM.set(st.m + 0.003 * Math.sin(now * 7)); roF.set(F * 1000);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      box(g, C, D, 230, 300, 340, 60, ""); D.text(g, (st.m >= 0 ? "+" : "") + ctx.fmt(st.m, 2) + " g", 400, 340, { size: 22, weight: 700, fam: "mono", align: "center" });
      g.fillStyle = "#d8453b"; g.fillRect(260, 160, 90, 140); g.fillStyle = "#2f6fd6"; g.fillRect(450, 160, 90, 140); g.fillStyle = "#8a95aa"; g.fillRect(260, 270, 280, 30);
      D.text(g, "N", 305, 200, { size: 18, weight: 700, color: "#fff", align: "center" }); D.text(g, "S", 495, 200, { size: 18, weight: 700, color: "#fff", align: "center" });
      const lw = st.l * 22; line(g, [[400 - lw / 2, 215], [400 + lw / 2, 215]], "#c98a4a", 8); line(g, [[400 - lw / 2, 215], [400 - lw / 2, 60]], C.ink, 3); line(g, [[400 + lw / 2, 215], [400 + lw / 2, 60]], C.ink, 3);
      for (let k = 0; k < 4; k++) D.arrow(g, 355, 180 + k * 22, 445, 180 + k * 22, "rgba(47,111,214,.5)", 1.4);
      if (st.I > 0) D.arrow(g, 400, 215, 400, 215 - st.dir * 18 * st.I, C.signal, 3);
      D.text(g, "I = " + ctx.fmt(st.dir * st.I, 1) + " A", 640, 120, { size: 16, weight: 700, fam: "mono" });
      D.text(g, "F = IlB", 640, 160, { size: 18, weight: 700, fam: "mono", color: C.accent });
    });
  };

  /* ============ 4. Sig‘imni ko‘prik usulida aniqlash ============ */
  E.lab("L04", {
    title: ["Kondensator sig‘imini ko‘prik usulida aniqlash", "Measuring capacitance by the bridge method", "Определение ёмкости конденсатора мостовым методом"],
    aim: ["O‘zgaruvchan tok ko‘prigi yordamida kondensatorlar sig‘imini o‘lchash va ularni ulash qoidalarini tekshirish.", "Measure the capacitance of capacitors with an AC bridge and check the rules for connecting them.", "Измерить ёмкость конденсаторов мостом переменного тока и проверить правила их соединения."],
    virtual: ["Ko‘prikning ikki yelkasi — noma’lum C_x va namuna C₀ kondensatorlar, qolgan ikkitasi — reoxord qismlari. Kontaktni surib, indikatorni nolga keltiring. Sig‘imlar qarshiliklarga teskari bo‘lgani uchun formula R_x ko‘prigidan farq qiladi.", "Two arms of the bridge are the unknown C_x and the standard C₀, the other two are parts of the slide wire. Slide the contact to null the indicator. Since capacitive reactance is inversely proportional to capacitance, the formula differs from the R_x bridge.", "Два плеча моста — неизвестный C_x и образцовый C₀ конденсаторы, два других — части реохорда. Перемещая движок, добейтесь нуля индикатора. Так как ёмкостное сопротивление обратно пропорционально ёмкости, формула отличается от моста для R_x."],
    equipment: [["Reoxord (L = 100 cm)", "Namuna kondensatorlar C₀", "Noma’lum kondensatorlar C_x", "Tovush generatori", "Nul-indikator"], ["Slide wire (L = 100 cm)", "Standard capacitors C₀", "Unknown capacitors C_x", "Audio generator", "Null indicator"], ["Реохорд (L = 100 см)", "Образцовые конденсаторы C₀", "Неизвестные конденсаторы C_x", "Звуковой генератор", "Нуль-индикатор"]],
    theory: [["Kondensatorning o‘zgaruvchan tokka qarshiligi X_C = 1/(ωC). Ko‘prik muvozanatida X_x/X₀ = l₁/l₂.", "Demak, (1/C_x)/(1/C₀) = l₁/l₂ va C_x = C₀·l₂/l₁ — sig‘imlar nisbati uzunliklar nisbatiga teskari.", "Parallel ulashda sig‘imlar qo‘shiladi, ketma-ket ulashda teskari qiymatlar qo‘shiladi — buni tajribada tekshiramiz."], ["The reactance of a capacitor to AC is X_C = 1/(ωC). At balance X_x/X₀ = l₁/l₂.", "So (1/C_x)/(1/C₀) = l₁/l₂ and C_x = C₀·l₂/l₁: the capacitance ratio is the inverse of the length ratio.", "In parallel capacitances add; in series their reciprocals add; we check this experimentally."], ["Сопротивление конденсатора переменному току X_C = 1/(ωC). При равновесии моста X_x/X₀ = l₁/l₂.", "Значит, (1/C_x)/(1/C₀) = l₁/l₂ и C_x = C₀·l₂/l₁ — отношение ёмкостей обратно отношению длин.", "При параллельном соединении ёмкости складываются, при последовательном — обратные величины; проверим это на опыте."]],
    formulas: [
      { tex: "C_x=C_0\\dfrac{l_2}{l_1}", note: ["ishchi formula", "working formula", "рабочая формула"] },
      { tex: "C_\\parallel=C_1+C_2,\\qquad C_s=\\dfrac{C_1C_2}{C_1+C_2}", note: ["ulash qoidalari", "connection rules", "правила соединения"] },
    ],
    procedure: [["C_x va C₀ ni tanlang.", "Kontaktni surib, indikatorni minimumga keltiring va «Yozish» ni bosing.", "Har bir C_x ni ikki xil C₀ bilan o‘lchang.", "Parallel va ketma-ket ulanishlar sig‘imini o‘lchab, formulalar bilan solishtiring."], ["Choose C_x and C₀.", "Slide the contact to the minimum of the indicator and press Record.", "Measure each C_x with two different C₀.", "Measure the parallel and series combinations and compare with the formulas."], ["Выберите C_x и C₀.", "Перемещая движок, сведите показание индикатора к минимуму и нажмите «Записать».", "Измерьте каждый C_x с двумя разными C₀.", "Измерьте ёмкость параллельного и последовательного соединений и сравните с формулами."]],
    questions: [["Nima uchun formula C_x = C₀l₂/l₁ ko‘rinishida?", "Kondensator o‘zgarmas tokni o‘tkazadimi?", "Generator chastotasi natijaga ta’sir qiladimi?", "Ketma-ket ulangan kondensatorlar sig‘imi nima uchun kichikroq?"], ["Why does the formula read C_x = C₀l₂/l₁?", "Does a capacitor pass direct current?", "Does the generator frequency affect the result?", "Why is the capacitance of capacitors in series smaller?"], ["Почему формула имеет вид C_x = C₀l₂/l₁?", "Пропускает ли конденсатор постоянный ток?", "Влияет ли частота генератора на результат?", "Почему ёмкость последовательно соединённых конденсаторов меньше?"]],
    safety: ["Elektrolitik kondensatorlarni teskari qutbda ulamang.", "Do not connect electrolytic capacitors with reversed polarity.", "Не включайте электролитические конденсаторы в обратной полярности."],
  });

  E.SIMS.L04 = function (ctx) {
    const T = ctx.T, L = 100;
    const CX = { a: { n: "C₁", v: 0.47 }, b: { n: "C₂", v: 1.52 }, c: { n: "C₃", v: 3.28 }, p: { n: "C₁ ∥ C₂", v: 1.99 }, s: { n: "C₁ + C₂ (ketma-ket)", v: 0.47 * 1.52 / 1.99 } };
    const st = { x: "b", C0: 1, l1: 50 };
    const S = ctx.canvas(800, 420);
    ctx.select({ id: "cx", label: L3(["Noma’lum Cₓ", "Unknown Cₓ", "Неизвестная Cₓ"]), value: st.x, options: Object.keys(CX).map((k) => ({ value: k, label: k === "s" ? L3(["C₁, C₂ ketma-ket", "C₁, C₂ in series", "C₁, C₂ последовательно"]) : CX[k].n })), onChange: (v) => { st.x = v; } });
    ctx.select({ id: "c0", label: L3(["Namuna C₀", "Standard C₀", "Образцовая C₀"]), value: "1", options: [0.5, 1, 2, 5].map((v) => ({ value: String(v), label: v + " μF" })), onChange: (v) => { st.C0 = +v; } });
    ctx.slider({ id: "l1", label: L3(["Kontakt holati l₁", "Contact position l₁", "Положение движка l₁"]), min: 1, max: 99, step: 0.1, value: 50, unit: "cm", digits: 1, onInput: (v) => { st.l1 = v; } });
    ctx.buttons([{ label: L3(["Yozish", "Record", "Записать"]), primary: true, onClick: () => { const l1 = Math.round((st.l1 + ctx.gauss(0.05)) * 10) / 10, l2 = L - l1; table.add({ key: st.x, n: CX[st.x].n, C0: st.C0, l1, l2, Cx: st.C0 * l2 / l1 }); } }]);
    const roU = ctx.readout({ label: L3(["Indikator", "Indicator", "Индикатор"]), unit: "mV", digits: 1 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "n", label: "Cₓ" }, { key: "C0", label: "C₀", unit: "μF", digits: 1 }, { key: "l1", label: "l₁", unit: "cm", digits: 1 }, { key: "l2", label: "l₂", unit: "cm", digits: 1 }, { key: "Cx", label: "Cₓ", unit: "μF", digits: 3 }] });
    ctx.results(() => {
      const rows = table.rows.filter((r) => r.key === st.x);
      if (!rows.length) return [[L3(["Natija", "Result", "Результат"]), "—"]];
      const v = rows.map((r) => r.Cx), m = ctx.mean(v), se = v.length > 1 ? ctx.stdErr(v) : 0;
      return [[L3(["Cₓ (o‘rtacha)", "Cₓ (mean)", "Cₓ (среднее)"]), ctx.fmt(m, 3) + (se ? " ± " + ctx.fmt(2.5 * se, 3) : "") + " μF", true], [L3(["O‘lchashlar soni", "Number of measurements", "Число измерений"]), String(v.length)]];
    });
    ctx.loop((dt, now) => {
      const Cx = CX[st.x].v, Xx = 1 / Cx, X0 = 1 / st.C0, u = 1000 * Math.abs(st.l1 / L - Xx / (Xx + X0));
      roU.set(u * (1 + 0.02 * Math.sin(now * 40)));
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const x0 = 120, x1 = 680, yw = 320, xc = x0 + (x1 - x0) * st.l1 / L;
      D.ruler(g, x0, x1, yw + 26, 0, 100, 10, 1, { digits: 0 });
      line(g, [[x0, yw], [x1, yw]], "#c98a4a", 4);
      capH(g, C, D, x0, 400, 120, "Cₓ"); capH(g, C, D, 400, x1, 120, "C₀ = " + st.C0 + " μF");
      line(g, [[x0, 120], [x0, yw]], C.ink, 2); line(g, [[x1, 120], [x1, yw]], C.ink, 2); line(g, [[400, 120], [400, 200]], C.ink, 2); line(g, [[400, 260], [xc, yw - 14]], C.ink, 2);
      g.fillStyle = C.ink; g.beginPath(); g.moveTo(xc, yw - 2); g.lineTo(xc - 7, yw - 16); g.lineTo(xc + 7, yw - 16); g.fill();
      dial(g, C, D, 400, 250, 40, Math.min(1, u / 400), "mV", "");
      box(g, C, D, 340, 360, 120, 40, "~ 1 kHz"); line(g, [[x0, yw], [x0, 380], [340, 380]], C.ink, 2); line(g, [[460, 380], [x1, 380], [x1, yw]], C.ink, 2);
      D.text(g, "Cₓ = C₀ · l₂ / l₁", 620, 60, { size: 16, weight: 700, fam: "mono", color: C.accent, align: "center" });
    });
  };

  /* ============ 5. Vakuum diod VAX ============ */
  E.lab("L05", {
    title: ["Vakuum diodning volt-amper xarakteristikasini o‘rganish", "Studying the current–voltage characteristic of a vacuum diode", "Изучение вольт-амперной характеристики вакуумного диода"],
    aim: ["Diod VAX ini turli katod haroratlarida o‘lchash, «3/2 qonuni» ni tekshirish va to‘yinish tokini aniqlash.", "Measure the diode characteristic at different cathode temperatures, check the 3/2 law and find the saturation current.", "Измерить ВАХ диода при разных температурах катода, проверить закон 3/2 и определить ток насыщения."],
    virtual: ["Qizdirish tokini (katod haroratini) tanlang va anod kuchlanishini 0 dan 200 V gacha o‘zgartiring. Har nuqtada anod toki yoziladi. Grafikda hajmiy zaryad sohasi va to‘yinish ko‘rinadi; jadvaldan ln I — ln U bog‘lanishining og‘ishi hisoblanadi.", "Choose the filament current (cathode temperature) and vary the anode voltage from 0 to 200 V. The anode current is recorded at each point. The graph shows the space-charge region and saturation; the slope of ln I against ln U is computed from the table.", "Выберите ток накала (температуру катода) и меняйте анодное напряжение от 0 до 200 В. В каждой точке записывается анодный ток. На графике видны область объёмного заряда и насыщение; по таблице вычисляется наклон зависимости ln I от ln U."],
    equipment: [["Vakuum diod", "Qizdirish manbai", "Anod manbai 0–200 V", "Milliampermetr", "Voltmetr"], ["Vacuum diode", "Filament supply", "Anode supply 0–200 V", "Milliammeter", "Voltmeter"], ["Вакуумный диод", "Источник накала", "Анодный источник 0–200 В", "Миллиамперметр", "Вольтметр"]],
    theory: [["Qizdirilgan katod termoelektron emissiya bilan elektronlar chiqaradi, emissiya toki zichligi Richardson–Deshman formulasi bilan beriladi.", "Kichik anod kuchlanishida katod oldidagi manfiy hajmiy zaryad tokni cheklaydi va I = BU^(3/2) — Boguslavskiy–Lengmyur qonuni.", "Katta kuchlanishda barcha emissiya elektronlari anodga yetadi, tok to‘yinadi va I_to‘y katod haroratiga keskin bog‘liq."], ["A heated cathode emits electrons by thermionic emission; the emission current density is given by the Richardson–Dushman formula.", "At low anode voltage the negative space charge in front of the cathode limits the current, and I = BU^(3/2): the Child–Langmuir law.", "At high voltage all emitted electrons reach the anode, the current saturates, and I_sat depends strongly on the cathode temperature."], ["Нагретый катод испускает электроны за счёт термоэлектронной эмиссии; плотность тока эмиссии даётся формулой Ричардсона–Дешмана.", "При малом анодном напряжении ток ограничивает отрицательный объёмный заряд у катода, и I = BU^(3/2) — закон Богуславского–Ленгмюра.", "При большом напряжении все испущенные электроны достигают анода, ток насыщается, и I_нас сильно зависит от температуры катода."]],
    formulas: [
      { tex: "I=BU^{3/2}\\ \\Rightarrow\\ \\ln I=\\ln B+\\tfrac32\\ln U", note: ["3/2 qonuni va uni tekshirish", "the 3/2 law and its test", "закон 3/2 и его проверка"] },
      { tex: "j_s=AT^{2}e^{-W/kT}", note: ["to‘yinish toki zichligi (W — chiqish ishi)", "saturation current density (W is the work function)", "плотность тока насыщения (W — работа выхода)"] },
    ],
    procedure: [["Qizdirish rejimini tanlang.", "Anod kuchlanishini 10 V qadam bilan oshirib, har nuqtada «O‘lchash» ni bosing.", "Boshqa ikki qizdirish rejimi uchun takrorlang.", "Grafikda to‘yinish toklarini aniqlang.", "Natijalar bo‘limida 3/2 ko‘rsatkichini tekshiring."], ["Choose the filament mode.", "Raise the anode voltage in 10 V steps, pressing Measure at each point.", "Repeat for the other two filament modes.", "Find the saturation currents on the graph.", "Check the 3/2 exponent in the Results section."], ["Выберите режим накала.", "Увеличивайте анодное напряжение шагом 10 В, нажимая «Измерить» в каждой точке.", "Повторите для двух других режимов накала.", "Определите по графику токи насыщения.", "Проверьте показатель 3/2 в разделе результатов."]],
    questions: [["Hajmiy zaryad nima va u tokka qanday ta’sir qiladi?", "Nima uchun to‘yinish toki haroratga kuchli bog‘liq?", "Diodning bir tomonlama o‘tkazuvchanligini tushuntiring.", "3/2 ko‘rsatkichini qanday tekshirdingiz?"], ["What is space charge and how does it affect the current?", "Why does the saturation current depend strongly on temperature?", "Explain the one-way conduction of a diode.", "How did you check the 3/2 exponent?"], ["Что такое объёмный заряд и как он влияет на ток?", "Почему ток насыщения сильно зависит от температуры?", "Объясните одностороннюю проводимость диода.", "Как вы проверили показатель 3/2?"]],
    safety: ["Anod kuchlanishi 200 V gacha — sxemani faqat manba o‘chiq holda o‘zgartiring.", "The anode voltage reaches 200 V: change the circuit only with the supply off.", "Анодное напряжение до 200 В — меняйте схему только при выключенном источнике."],
  });

  E.SIMS.L05 = function (ctx) {
    const T = ctx.T, Bc = 0.0028;
    const MODE = { lo: { n: L3(["Past (1950 K)", "Low (1950 K)", "Низкий (1950 К)"]), Is: 2.1 }, md: { n: L3(["O‘rta (2050 K)", "Medium (2050 K)", "Средний (2050 К)"]), Is: 4.6 }, hi: { n: L3(["Yuqori (2150 K)", "High (2150 K)", "Высокий (2150 К)"]), Is: 9.3 } };
    const st = { m: "md", U: 0 };
    const Ia = (U) => { const a = Bc * Math.pow(Math.max(0, U), 1.5), s = MODE[st.m].Is; return Math.pow(Math.pow(a, -6) + Math.pow(s, -6), -1 / 6) || 0; };
    const S = ctx.canvas(800, 400);
    ctx.select({ id: "m", label: L3(["Qizdirish rejimi", "Filament mode", "Режим накала"]), value: st.m, options: Object.keys(MODE).map((k) => ({ value: k, label: MODE[k].n })), onChange: (v) => { st.m = v; } });
    ctx.slider({ id: "U", label: L3(["Anod kuchlanishi U", "Anode voltage U", "Анодное напряжение U"]), min: 0, max: 200, step: 1, value: 0, unit: "V", digits: 0, onInput: (v) => { st.U = v; } });
    ctx.buttons([{ label: L3(["O‘lchash", "Measure", "Измерить"]), primary: true, onClick: () => { table.add({ m: st.m, mn: T(MODE[st.m].n), U: st.U, I: Ia(st.U) * (1 + ctx.gauss(0.005)) }); } }]);
    const roI = ctx.readout({ label: L3(["Anod toki", "Anode current", "Анодный ток"]), unit: "mA", digits: 2 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "mn", label: L3(["Rejim", "Mode", "Режим"]) }, { key: "U", label: "U", unit: "V", digits: 0 }, { key: "I", label: "I", unit: "mA", digits: 3 }] });
    ctx.onLang(() => table.rows.forEach((r) => { r.mn = T(MODE[r.m].n); }));
    const chart = ctx.chart({ x: { label: "U", unit: "V" }, y: { label: "I", unit: "mA" }, fit: "none", xmin: 0, xmax: 200 });
    table.onChange = () => chart.set(Object.keys(MODE).map((k, i) => ({ label: T(MODE[k].n), points: table.rows.filter((r) => r.m === k).map((r) => [r.U, r.I]), kind: "dots", color: ["signal", "accent", "good"][i] })));
    ctx.results(() => {
      const pts = table.rows.filter((r) => r.m === st.m && r.U > 5 && r.I < 0.6 * MODE[st.m].Is).map((r) => [Math.log(r.U), Math.log(r.I)]);
      const sat = table.rows.filter((r) => r.m === st.m && r.U >= 150).map((r) => r.I);
      const out = [];
      if (pts.length >= 2) out.push([L3(["ln I(ln U) og‘ishi (≈ 1,5)", "Slope of ln I vs ln U (≈ 1.5)", "Наклон ln I от ln U (≈ 1,5)"]), ctx.fmt(ctx.linfit(pts).k, 2), true]);
      if (sat.length) out.push([L3(["To‘yinish toki", "Saturation current", "Ток насыщения"]), ctx.fmt(ctx.mean(sat), 2) + " mA"]);
      return out.length ? out : [[L3(["Natija", "Result", "Результат"]), "—"]];
    });
    ctx.loop((dt, now) => {
      const I = Ia(st.U); roI.set(I);
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      g.fillStyle = "rgba(200,220,240,.35)"; g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.ellipse(240, 200, 110, 150, 0, 0, TAU); g.fill(); g.stroke();
      const hot = { lo: 0.4, md: 0.7, hi: 1 }[st.m]; line(g, [[230, 110], [230, 290]], "rgba(240," + Math.round(120 + 100 * hot) + ",40,1)", 6);
      g.strokeStyle = C.metal; g.lineWidth = 5; g.strokeRect(190, 120, 80, 160);
      const n = Math.round(3 + 12 * I / 9.3); for (let k = 0; k < n; k++) { const u = (now * (0.5 + st.U / 120) + k / n) % 1, side = k % 2 ? 1 : -1; g.fillStyle = "#2f6fd6"; g.beginPath(); g.arc(230 + side * 40 * u, 130 + (k * 37 % 150), 3, 0, TAU); g.fill(); }
      D.text(g, L3 && T(L3(["katod", "cathode", "катод"])), 230, 320, { size: 13, align: "center", weight: 700 }); D.text(g, T(L3(["anod", "anode", "анод"])), 290, 110, { size: 13, weight: 700 });
      dial(g, C, D, 520, 150, 60, I / 10, "mA", ""); dial(g, C, D, 680, 150, 60, st.U / 200, "V", "");
      D.text(g, ctx.fmt(I, 2) + " mA", 520, 200, { size: 16, weight: 700, fam: "mono", align: "center" }); D.text(g, st.U + " V", 680, 200, { size: 16, weight: 700, fam: "mono", align: "center" });
      D.text(g, "I = BU^(3/2)", 600, 300, { size: 17, weight: 700, fam: "mono", color: C.accent, align: "center" });
    });
  };

  /* ============ 6. Havo o‘zakli g‘altak maydoni ============ */
  E.lab("L06", {
    title: ["Havo o‘zakli g‘altak magnit maydonini o‘rganish", "Studying the magnetic field of an air-core coil", "Исследование магнитного поля катушки без сердечника"],
    aim: ["G‘altak o‘qi bo‘ylab magnit induksiya taqsimotini Xoll datchigi bilan o‘lchash va Bio–Savar–Laplas qonuni natijasi bilan solishtirish.", "Measure the distribution of magnetic induction along the axis of a coil with a Hall probe and compare with the Biot–Savart–Laplace result.", "Измерить распределение магнитной индукции вдоль оси катушки датчиком Холла и сравнить с результатом закона Био–Савара–Лапласа."],
    virtual: ["Qisqa g‘altakdan (N = 100, R = 10 cm) tok o‘tadi. Xoll zondini o‘q bo‘ylab −30 dan +30 cm gacha suring va B ni yozing. Grafikda nazariy egri chiziq bilan solishtiring. Tok kuchini o‘zgartirib, B ning tokka proporsionalligini tekshiring.", "A current flows in a short coil (N = 100, R = 10 cm). Move the Hall probe along the axis from −30 to +30 cm and record B. Compare with the theoretical curve on the graph. Change the current and check that B is proportional to it.", "По короткой катушке (N = 100, R = 10 см) течёт ток. Перемещайте зонд Холла вдоль оси от −30 до +30 см и записывайте B. Сравните с теоретической кривой на графике. Меняя ток, проверьте пропорциональность B току."],
    equipment: [["Halqasimon g‘altak (N = 100, R = 10 cm)", "Tok manbai 0–3 A", "Xoll datchikli teslametr", "Shkalali reyka"], ["Ring coil (N = 100, R = 10 cm)", "0–3 A current source", "Hall-probe teslameter", "Scaled rail"], ["Кольцевая катушка (N = 100, R = 10 см)", "Источник тока 0–3 А", "Тесламетр с датчиком Холла", "Рейка со шкалой"]],
    theory: [["Bio–Savar–Laplas qonunidan N o‘ramli halqa o‘qidagi maydon B(x) = μ₀NIR²/[2(R² + x²)^(3/2)].", "Markazda B₀ = μ₀NI/(2R), uzoqda B ∝ 1/x³ — magnit dipol maydoni.", "Xoll datchigi Yer maydonini ham sezadi, shuning uchun tok nol bo‘lganda nol nuqtani sozlash yoki tok yo‘nalishini almashtirib o‘rtacha olish kerak."], ["From the Biot–Savart–Laplace law the field on the axis of an N-turn ring is B(x) = μ₀NIR²/[2(R² + x²)^(3/2)].", "At the centre B₀ = μ₀NI/(2R); far away B ∝ 1/x³, the field of a magnetic dipole.", "The Hall probe also senses the Earth's field, so the zero must be set at zero current, or readings averaged with the current reversed."], ["Из закона Био–Савара–Лапласа поле на оси кольца из N витков B(x) = μ₀NIR²/[2(R² + x²)^(3/2)].", "В центре B₀ = μ₀NI/(2R), вдали B ∝ 1/x³ — поле магнитного диполя.", "Датчик Холла чувствует и поле Земли, поэтому нуль надо устанавливать при нулевом токе или усреднять показания при смене направления тока."]],
    formulas: [
      { tex: "B(x)=\\dfrac{\\mu_0NIR^{2}}{2\\left(R^{2}+x^{2}\\right)^{3/2}}", note: ["g‘altak o‘qidagi maydon", "field on the coil axis", "поле на оси катушки"] },
      { tex: "B_0=\\dfrac{\\mu_0NI}{2R}", note: ["markazdagi maydon", "field at the centre", "поле в центре"] },
    ],
    procedure: [["Tokni 2 A ga qo‘ying.", "Zondni −30 dan +30 cm gacha 2–5 cm qadam bilan surib, har nuqtada «O‘lchash» ni bosing.", "Grafikda nazariy egri chiziq bilan solishtiring.", "Zondni markazga qo‘yib, turli toklarda B₀ ni o‘lchang.", "B₀ ning nazariy qiymatdan farqini baholang."], ["Set the current to 2 A.", "Move the probe from −30 to +30 cm in 2–5 cm steps, pressing Measure at each point.", "Compare with the theoretical curve on the graph.", "Place the probe at the centre and measure B₀ at different currents.", "Estimate the difference of B₀ from theory."], ["Установите ток 2 А.", "Перемещайте зонд от −30 до +30 см шагом 2–5 см, нажимая «Измерить» в каждой точке.", "Сравните с теоретической кривой на графике.", "Поместите зонд в центр и измерьте B₀ при разных токах.", "Оцените отличие B₀ от теоретического значения."]],
    questions: [["B(x) formulasini keltirib chiqaring.", "Nima uchun markazdan uzoqda B ∝ 1/x³?", "Xoll datchigi qanday ishlaydi?", "Yer maydoni o‘lchashga qanday ta’sir qiladi?"], ["Derive the formula for B(x).", "Why does B ∝ 1/x³ far from the centre?", "How does a Hall probe work?", "How does the Earth's field affect the measurement?"], ["Выведите формулу B(x).", "Почему вдали от центра B ∝ 1/x³?", "Как работает датчик Холла?", "Как влияет поле Земли на измерение?"]],
    safety: ["G‘altakni uzoq vaqt 3 A da qoldirmang — qiziydi.", "Do not leave the coil at 3 A for long: it heats up.", "Не оставляйте катушку надолго при 3 А — она нагревается."],
  });

  E.SIMS.L06 = function (ctx) {
    const T = ctx.T, N = 100, R = 0.1, mu0 = 4e-7 * Math.PI, Be = 0.012;
    const st = { I: 2, x: 0 };
    const Bth = (x, I) => mu0 * N * I * R * R / (2 * Math.pow(R * R + x * x, 1.5)) * 1000;
    const S = ctx.canvas(800, 400);
    ctx.slider({ id: "I", label: L3(["Tok I", "Current I", "Ток I"]), min: 0, max: 3, step: 0.1, value: 2, unit: "A", digits: 1, onInput: (v) => { st.I = v; } });
    ctx.slider({ id: "x", label: L3(["Zond holati x", "Probe position x", "Положение зонда x"]), min: -30, max: 30, step: 0.5, value: 0, unit: "cm", digits: 1, onInput: (v) => { st.x = v; } });
    ctx.buttons([{ label: L3(["O‘lchash", "Measure", "Измерить"]), primary: true, onClick: () => { table.add({ I: st.I, x: st.x, B: Bth(st.x / 100, st.I) + Be * 0 + ctx.gauss(0.004), th: Bth(st.x / 100, st.I) }); } }]);
    const roB = ctx.readout({ label: L3(["Teslametr B", "Teslameter B", "Тесламетр B"]), unit: "mT", digits: 3 });
    const table = ctx.table({ columns: [{ key: "#", label: "№" }, { key: "I", label: "I", unit: "A", digits: 1 }, { key: "x", label: "x", unit: "cm", digits: 1 }, { key: "B", label: L3(["B (o‘lchangan)", "B (measured)", "B (измер.)"]), unit: "mT", digits: 3 }, { key: "th", label: L3(["B (nazariya)", "B (theory)", "B (теория)"]), unit: "mT", digits: 3 }] });
    const chart = ctx.chart({ x: { label: "x", unit: "cm" }, y: { label: "B", unit: "mT" }, fit: "none", xmin: -30, xmax: 30 });
    const upd = () => { const th = []; for (let x = -30; x <= 30; x += 1) th.push([x, Bth(x / 100, st.I)]); chart.set([{ label: L3(["o‘lchash", "measured", "измерение"]), points: table.rows.filter((r) => Math.abs(r.I - st.I) < 0.05).map((r) => [r.x, r.B]), kind: "dots" }, { label: L3(["nazariya", "theory", "теория"]), points: th, kind: "line", color: "accent" }]); };
    table.onChange = upd; upd();
    ctx.results(() => {
      const c = table.rows.filter((r) => Math.abs(r.x) < 0.3);
      if (!c.length) return [[L3(["Markazda o‘lchang (x = 0)", "Measure at the centre (x = 0)", "Измерьте в центре (x = 0)"]), "—"]];
      const r = c[c.length - 1], th = Bth(0, r.I);
      return [[L3(["B₀ (o‘lchangan)", "B₀ (measured)", "B₀ (измер.)"]), ctx.fmt(r.B, 3) + " mT", true], [L3(["B₀ = μ₀NI/(2R)", "B₀ = μ₀NI/(2R)", "B₀ = μ₀NI/(2R)"]), ctx.fmt(th, 3) + " mT"], [L3(["Nisbiy farq", "Relative difference", "Относительное отличие"]), ctx.fmt(Math.abs(r.B - th) / th * 100, 1) + " %"]];
    });
    let lastI = st.I;
    ctx.loop((dt, now) => {
      if (Math.abs(lastI - st.I) > 1e-6) { lastI = st.I; upd(); }
      const b = Bth(st.x / 100, st.I); roB.set(b + 0.002 * Math.sin(now * 5));
      const g = S.g, C = ctx.colors(), D = ctx.draw; S.clear(); D.labroom(g, S.W, S.H);
      const X = (x) => 400 + x * 11;
      D.ruler(g, X(-30), X(30), 300, -30, 30, 10, 2, { digits: 0 });
      line(g, [[X(-30), 230], [X(30), 230]], C.muted, 1.4, [6, 4]);
      g.strokeStyle = "#c98a4a"; g.lineWidth = 10; g.beginPath(); g.ellipse(400, 230, 24, 110, 0, 0, TAU); g.stroke();
      for (let k = -3; k <= 3; k++) { const p = []; for (let i = 0; i <= 60; i++) { const xx = -30 + i; p.push([X(xx), 230 - k * 18 * (1 + Math.abs(xx) / 12)]); } line(g, p, "rgba(47,111,214," + (0.45 - Math.abs(k) * 0.08) + ")", 1.4); }
      g.fillStyle = C.metal; g.fillRect(X(st.x) - 4, 160, 8, 70); g.fillStyle = C.bad; g.fillRect(X(st.x) - 6, 224, 12, 12);
      box(g, C, D, X(st.x) - 60, 90, 120, 50, ""); D.text(g, ctx.fmt(b, 3) + " mT", X(st.x), 122, { size: 16, weight: 700, fam: "mono", align: "center" });
      D.text(g, "N = 100, R = 10 cm, I = " + ctx.fmt(st.I, 1) + " A", 40, 40, { size: 14, weight: 700 });
    });
  };
})(window.ELM);
