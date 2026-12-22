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