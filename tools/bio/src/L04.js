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
