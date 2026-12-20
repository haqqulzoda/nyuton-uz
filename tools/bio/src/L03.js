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
