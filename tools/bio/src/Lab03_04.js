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
