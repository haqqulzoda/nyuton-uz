/* Biofizika — 2-ma'ruza: Akustika asoslari va tovushning tibbiyotda qo'llanilishi */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* bo‘ylama to‘lqin: zichlanish va siyraklanish */
  A.bio_soundwave = (g, t, C) => {
    panel(g, C);
    const k = TAU / 160, w = TAU * 0.6;
    for (let i = 0; i < 34; i++) for (let j = 0; j < 9; j++) {
      const x0 = 40 + i * 14.5, y = 70 + j * 18;
      const x = x0 + 9 * Math.sin(k * x0 - w * t);
      g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill();
    }
    const pts = []; for (let x = 40; x <= 520; x += 4) pts.push([x, 320 - 50 * Math.cos(k * x - w * t)]);
    line(g, [[40, 320], [520, 320]], C.grid, 1); line(g, pts, C.signal, 2.4);
    tx(g, "Δp", 22, 270, { size: 15, weight: 700, color: C.signal }); tx(g, "x", 526, 336, { weight: 700 });
    const x1 = 40 + ((w * t / k) % 160);
    line(g, [[x1 + 40, 250], [x1 + 200, 250]], C.ink, 1.4); tx(g, "λ", x1 + 114, 244, { size: 16, weight: 700 });
    tx(g, "v = λν", 380, 380, { size: 17, weight: 700, fam: "mono" });
  };

  /* eshitish sohasi: eshitish va og‘riq chegaralari */
  A.bio_audiogram = (g, t, C) => {
    panel(g, C);
    const ox = 80, oy = 360, gw = 440, gh = 300;
    const X = (f) => ox + (Math.log10(f) - Math.log10(16)) / (Math.log10(20000) - Math.log10(16)) * gw, Y = (L) => oy - (L + 10) / 150 * gh;
    for (const f of [20, 100, 1000, 10000]) { line(g, [[X(f), oy], [X(f), oy - gh]], C.grid, 1); tx(g, f >= 1000 ? f / 1000 + "k" : String(f), X(f), oy + 18, { size: 12, align: "center", fam: "mono", color: C.muted }); }
    for (let L = 0; L <= 140; L += 20) { line(g, [[ox, Y(L)], [ox + gw, Y(L)]], C.grid, 1); tx(g, String(L), ox - 8, Y(L) + 4, { size: 12, align: "right", fam: "mono", color: C.muted }); }
    const thr = (f) => { const x = Math.log10(f); return 3.64 * Math.pow(f / 1000, -0.8) - 6.5 * Math.exp(-0.6 * Math.pow(f / 1000 - 3.3, 2)) + 1e-3 * Math.pow(f / 1000, 4); };
    const p1 = [], p2 = [];
    for (let i = 0; i <= 120; i++) { const f = 16 * Math.pow(20000 / 16, i / 120); p1.push([X(f), Y(Math.min(140, thr(f)))]); p2.push([X(f), Y(120 + 8 * Math.pow(Math.abs(Math.log10(f / 1000)), 1.6))]); }
    g.fillStyle = C.accentSoft || "rgba(35,72,208,.12)"; g.beginPath(); p1.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); p2.slice().reverse().forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    line(g, p1, C.accent, 2.6); line(g, p2, C.bad, 2.6);
    const f = 16 * Math.pow(20000 / 16, 0.5 + 0.45 * Math.sin(t * 0.7));
    APP.draw.ball(g, X(f), Y(thr(f)), 6, C.signal);
    tx(g, "ν, Hz", ox + gw - 30, oy + 36, { size: 13, weight: 700 }); tx(g, "L, dB", ox - 60, oy - gh - 8, { size: 13, weight: 700 });
    tx(g, "I₀ = 10⁻¹² W/m² (1 kHz)", X(400), Y(-4) + 2, { size: 12, color: C.accent, weight: 700 });
  };

  /* ikki muhit chegarasida qaytish */
  A.bio_reflect = (g, t, C) => {
    panel(g, C);
    const mid = 280;
    g.fillStyle = C.dark ? "#1b2b48" : "#e8f1ff"; g.fillRect(14, 40, mid - 14, 330);
    g.fillStyle = C.dark ? "#4a2a2a" : "#fbe3d6"; g.fillRect(mid, 40, W - 14 - mid, 330);
    line(g, [[mid, 40], [mid, 370]], C.ink, 2);
    tx(g, "Z₁ = ρ₁v₁", 60, 70, { size: 16, weight: 700, fam: "mono" }); tx(g, "Z₂ = ρ₂v₂", 330, 70, { size: 16, weight: 700, fam: "mono" });
    const ph = cyc(t, 2.6), xp = 30 + ph * 2 * (mid - 30);
    const inc = [], ref = [], tr = [];
    for (let x = 30; x <= mid; x += 3) inc.push([x, 160 + 26 * Math.sin((x - xp) * 0.12) * Math.exp(-Math.pow((x - xp) / 50, 2))]);
    line(g, inc, C.accent, 2.4);
    if (xp > mid) {
      const d = xp - mid;
      for (let x = 30; x <= mid; x += 3) ref.push([x, 250 + 0.5 * 26 * Math.sin((x - (mid - d)) * 0.12) * Math.exp(-Math.pow((x - (mid - d)) / 50, 2))]);
      for (let x = mid; x <= 540; x += 3) tr.push([x, 160 + 0.8 * 26 * Math.sin((x - (mid + d * 0.6)) * 0.2) * Math.exp(-Math.pow((x - (mid + d * 0.6)) / 32, 2))]);
      line(g, ref, C.signal, 2.4); line(g, tr, C.good, 2.4);
    }
    tx(g, "I₀ →", 40, 120, { size: 14, weight: 700, color: C.accent }); tx(g, "← Iᵣ", 200, 300, { size: 14, weight: 700, color: C.signal }); tx(g, "Iₜ →", 420, 120, { size: 14, weight: 700, color: C.good });
    tx(g, "R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", 140, 350, { size: 16, weight: 700, fam: "mono" });
  };

  /* Doppler: harakatlanuvchi eritrotsitlardan qaytgan ultratovush */
  A.bio_doppler = (g, t, C) => {
    panel(g, C);
    g.save(); g.translate(300, 260); g.rotate(-0.0);
    g.fillStyle = C.dark ? "#4a1c26" : "#fde6e6"; g.fillRect(-270, -40, 520, 80);
    g.fillStyle = "#e7a3a3"; g.fillRect(-270, -50, 520, 10); g.fillRect(-270, 40, 520, 10);
    for (let k = 0; k < 14; k++) { const x = -270 + ((k * 43 + t * 90) % 520), y = ((k * 29) % 60) - 30; g.fillStyle = "#c62828"; g.beginPath(); g.ellipse(x, y, 9, 5, 0, 0, TAU); g.fill(); }
    arr(g, -120, 0, -40, 0, C.ink, 2.4); tx(g, "v", -84, -10, { size: 15, weight: 700 });
    g.restore();
    // datchik
    g.save(); g.translate(150, 110); g.rotate(0.6); g.fillStyle = C.ink; g.fillRect(-30, -16, 60, 32); g.restore();
    for (let i = 0; i < 4; i++) { const r = ((t * 120 + i * 40) % 160) + 10; g.strokeStyle = C.accent; g.lineWidth = 2; g.beginPath(); g.arc(150, 110, r, 0.35, 0.95); g.stroke(); }
    line(g, [[150, 110], [330, 260]], C.muted, 1.2, [4, 4]); line(g, [[200, 260], [330, 260]], C.muted, 1.2, [4, 4]);
    g.strokeStyle = C.ink; g.beginPath(); g.arc(330, 260, 40, PI, PI + 0.69); g.stroke(); tx(g, "θ", 280, 248, { size: 15, weight: 700 });
    tx(g, "Δν = 2ν₀ v cosθ / c", 260, 80, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  const sl = [
    {
      title: { uz: "Tovush — mexanik to‘lqin", en: "Sound is a mechanical wave", ru: "Звук — механическая волна" },
      points: {
        uz: ["Gaz va suyuqlikda tovush — bo‘ylama to‘lqin: zichlanish va siyraklanish", "Infratovush < 16 Hz, eshitiladigan tovush 16 Hz – 20 kHz, ultratovush > 20 kHz", "Tovush vakuumda tarqalmaydi — unga muhit kerak"],
        en: ["In gases and liquids sound is a longitudinal wave of compressions and rarefactions", "Infrasound < 16 Hz, audible sound 16 Hz – 20 kHz, ultrasound > 20 kHz", "Sound cannot travel in a vacuum; it needs a medium"],
        ru: ["В газах и жидкостях звук — продольная волна сгущений и разрежений", "Инфразвук < 16 Гц, слышимый звук 16 Гц – 20 кГц, ультразвук > 20 кГц", "В вакууме звук не распространяется — ему нужна среда"]
      },
      anim: "bio_soundwave",
      narration: {
        uz: "Akustika elastik muhitdagi mexanik tebranishlar va to‘lqinlarni o‘rganadi. Havoda va suyuqlikda tovush bo‘ylama to‘lqin bo‘lib, zarrachalar to‘lqin yo‘nalishi bo‘ylab tebranadi va zichlanish hamda siyraklanish sohalari hosil bo‘ladi. Chastotasiga ko‘ra infratovush, eshitiladigan tovush va ultratovush farqlanadi.",
        en: "Acoustics studies mechanical vibrations and waves in elastic media. In air and in liquids sound is a longitudinal wave: particles oscillate along the direction of travel, forming regions of compression and rarefaction. By frequency we distinguish infrasound, audible sound and ultrasound.",
        ru: "Акустика изучает механические колебания и волны в упругих средах. В воздухе и жидкостях звук — продольная волна: частицы колеблются вдоль направления распространения, образуя области сгущения и разрежения. По частоте различают инфразвук, слышимый звук и ультразвук."
      }
    },
    {
      title: { uz: "Tovush tezligi va to‘lqin uzunligi", en: "Speed of sound and wavelength", ru: "Скорость звука и длина волны" },
      points: {
        uz: ["v = λν; suyuqlikda v = √(K/ρ)", "Havo ≈ 340 m/s, suv ≈ 1480 m/s", "Yumshoq to‘qima ≈ 1540 m/s, suyak ≈ 3500–4000 m/s", "5 MHz ultratovush uchun to‘qimada λ ≈ 0,3 mm"],
        en: ["v = λν; in a liquid v = √(K/ρ)", "Air ≈ 340 m/s, water ≈ 1480 m/s", "Soft tissue ≈ 1540 m/s, bone ≈ 3500–4000 m/s", "For 5 MHz ultrasound in tissue λ ≈ 0.3 mm"],
        ru: ["v = λν; в жидкости v = √(K/ρ)", "Воздух ≈ 340 м/с, вода ≈ 1480 м/с", "Мягкая ткань ≈ 1540 м/с, кость ≈ 3500–4000 м/с", "Для ультразвука 5 МГц в ткани λ ≈ 0,3 мм"]
      },
      formula: "v=\\lambda\\nu,\\qquad v=\\sqrt{\\dfrac{K}{\\rho}}",
      narration: {
        uz: "Tovush tezligi muhitning elastikligi va zichligiga bog‘liq: suyuqlikda u hajmiy siqilish modulining zichlikka nisbatidan olingan ildizga teng. Yumshoq to‘qimalarda tezlik o‘rtacha bir ming besh yuz qirq metr sekundga teng; ultratovush apparatlari aynan shu qiymat bilan chuqurlikni hisoblaydi. Tezlikni chastotaga bo‘lib, to‘lqin uzunligini topamiz.",
        en: "The speed of sound depends on the elasticity and density of the medium: in a liquid it equals the square root of the bulk modulus divided by density. In soft tissue the average speed is one thousand five hundred and forty metres per second, and ultrasound scanners use exactly this value to compute depth. Dividing speed by frequency gives the wavelength.",
        ru: "Скорость звука зависит от упругости и плотности среды: в жидкости она равна корню из отношения модуля всестороннего сжатия к плотности. В мягких тканях средняя скорость составляет тысячу пятьсот сорок метров в секунду, и именно по ней ультразвуковые аппараты вычисляют глубину. Разделив скорость на частоту, получаем длину волны."
      }
    },
    {
      title: { uz: "Tovush intensivligi", en: "Sound intensity", ru: "Интенсивность звука" },
      points: {
        uz: ["I = P/S — birlik yuzadan o‘tadigan quvvat, W/m²", "I = Δp²ₘ/(2ρv) — bosim amplitudasi bilan bog‘lanish", "Nuqtaviy manba: I = P/(4πr²) — masofa ikki marta ortsa, I to‘rt marta kamayadi"],
        en: ["I = P/S is the power through unit area, W/m²", "I = Δp²ₘ/(2ρv) links intensity to pressure amplitude", "Point source: I = P/(4πr²); doubling the distance cuts I by a factor of four"],
        ru: ["I = P/S — мощность через единичную площадку, Вт/м²", "I = Δp²ₘ/(2ρv) — связь с амплитудой давления", "Точечный источник: I = P/(4πr²); при удвоении расстояния I уменьшается в четыре раза"]
      },
      formula: "I=\\dfrac{P}{S}=\\dfrac{\\Delta p_m^{2}}{2\\rho v},\\qquad I=\\dfrac{P}{4\\pi r^{2}}",
      narration: {
        uz: "Tovushning obyektiv energetik tavsifi intensivlikdir: u to‘lqin birlik yuzadan birlik vaqtda olib o‘tadigan energiyaga teng. Intensivlik bosim amplitudasining kvadratiga proporsional. Nuqtaviy manbadan uzoqlashganda energiya sfera sirti bo‘ylab taqsimlanadi, shuning uchun intensivlik masofa kvadratiga teskari proporsional kamayadi.",
        en: "The objective energy measure of sound is its intensity: the energy a wave carries through unit area in unit time. Intensity is proportional to the square of the pressure amplitude. Moving away from a point source, the energy spreads over a sphere, so intensity falls as the inverse square of distance.",
        ru: "Объективная энергетическая характеристика звука — интенсивность: энергия, переносимая волной через единичную площадку за единицу времени. Интенсивность пропорциональна квадрату амплитуды давления. При удалении от точечного источника энергия распределяется по сфере, поэтому интенсивность убывает обратно пропорционально квадрату расстояния."
      }
    },
    {
      title: { uz: "Intensivlik darajasi — detsibellar", en: "Intensity level in decibels", ru: "Уровень интенсивности — децибелы" },
      points: {
        uz: ["L = 10 lg(I/I₀) dB, I₀ = 10⁻¹² W/m²", "Shivirlash ≈ 20–30 dB, suhbat ≈ 60 dB, ko‘cha ≈ 80 dB", "Og‘riq chegarasi ≈ 120–130 dB (I ≈ 1–10 W/m²)", "I ikki marta ortsa, L 3 dB ga ortadi; 10 marta — 10 dB ga"],
        en: ["L = 10 lg(I/I₀) dB, I₀ = 10⁻¹² W/m²", "Whisper ≈ 20–30 dB, conversation ≈ 60 dB, street ≈ 80 dB", "Threshold of pain ≈ 120–130 dB (I ≈ 1–10 W/m²)", "Doubling I adds 3 dB; a tenfold increase adds 10 dB"],
        ru: ["L = 10 lg(I/I₀) дБ, I₀ = 10⁻¹² Вт/м²", "Шёпот ≈ 20–30 дБ, разговор ≈ 60 дБ, улица ≈ 80 дБ", "Порог боли ≈ 120–130 дБ (I ≈ 1–10 Вт/м²)", "Удвоение I добавляет 3 дБ, увеличение в 10 раз — 10 дБ"]
      },
      formula: "L=10\\lg\\dfrac{I}{I_0}\\ \\text{dB}=20\\lg\\dfrac{p}{p_0},\\qquad I_0=10^{-12}\\ \\tfrac{\\text{W}}{\\text{m}^2}",
      narration: {
        uz: "Quloq juda keng intensivliklar oralig‘ini — o‘n ikki tartibni — idrok etadi, shuning uchun logarifmik shkala qulay. Intensivlik darajasi detsibellarda intensivlikning eshitish chegarasiga nisbatidan olingan o‘nli logarifmning o‘n barobariga teng. Masalan, oddiy suhbat taxminan oltmish detsibel, og‘riq chegarasi esa bir yuz yigirma detsibeldan yuqori.",
        en: "The ear perceives an enormous range of intensities, twelve orders of magnitude, so a logarithmic scale is convenient. The intensity level in decibels is ten times the common logarithm of the intensity divided by the threshold of hearing. Ordinary conversation is about sixty decibels, and the threshold of pain is above one hundred and twenty.",
        ru: "Ухо воспринимает огромный диапазон интенсивностей — двенадцать порядков, поэтому удобна логарифмическая шкала. Уровень интенсивности в децибелах равен десяти десятичным логарифмам отношения интенсивности к порогу слышимости. Обычный разговор — около шестидесяти децибел, порог боли — выше ста двадцати."
      }
    },
    {
      title: { uz: "Tovushning fiziologik tavsiflari", en: "Physiological characteristics of sound", ru: "Физиологические характеристики звука" },
      points: {
        uz: ["Balandlik (ton) ← chastota; tembr ← spektr tarkibi", "Qattiqlik ← intensivlik: Veber–Fexner qonuni E = k·lg(I/I₀)", "Qattiqlik darajasi — fon: 1 kHz da fon = dB", "Murakkab tovush — asosiy ton va obertonlar"],
        en: ["Pitch ← frequency; timbre ← spectral content", "Loudness ← intensity: Weber–Fechner law E = k·lg(I/I₀)", "Loudness level is measured in phons: at 1 kHz phons = dB", "A complex tone = fundamental plus overtones"],
        ru: ["Высота ← частота; тембр ← спектральный состав", "Громкость ← интенсивность: закон Вебера–Фехнера E = k·lg(I/I₀)", "Уровень громкости — фон: при 1 кГц фон = дБ", "Сложный тон — основной тон и обертоны"]
      },
      formula: "E=k\\,\\lg\\dfrac{I}{I_0}",
      narration: {
        uz: "Har bir obyektiv tavsifga sezgining subyektiv tavsifi mos keladi: chastotaga — tovush balandligi, spektrga — tembr, intensivlikka — qattiqlik. Veber–Fexner qonuniga ko‘ra sezgi kuchi qo‘zg‘atuvchi intensivligining logarifmiga proporsional. Qattiqlik darajasi fonlarda o‘lchanadi va bir kilogers chastotada detsibellar bilan ustma-ust tushadi.",
        en: "Each objective characteristic has a subjective counterpart in perception: frequency gives pitch, the spectrum gives timbre, and intensity gives loudness. By the Weber–Fechner law the strength of a sensation is proportional to the logarithm of the stimulus intensity. Loudness level is measured in phons, which coincide with decibels at one kilohertz.",
        ru: "Каждой объективной характеристике соответствует субъективная характеристика ощущения: частоте — высота тона, спектру — тембр, интенсивности — громкость. По закону Вебера–Фехнера сила ощущения пропорциональна логарифму интенсивности раздражителя. Уровень громкости измеряют в фонах; на частоте один килогерц они совпадают с децибелами."
      }
    },
    {
      title: { uz: "Eshitish sohasi va audiometriya", en: "The hearing area and audiometry", ru: "Область слышимости и аудиометрия" },
      points: {
        uz: ["Eshitish chegarasi chastotaga bog‘liq: eng sezgir soha 2–4 kHz", "Yuqori chegara — og‘riq chegarasi", "Audiogramma: bemorning chegarasi me’yordan necha dB yuqori", "Yosh bilan yuqori chastotalarni eshitish pasayadi (presbiakuziya)"],
        en: ["The threshold of hearing depends on frequency; the most sensitive range is 2–4 kHz", "The upper boundary is the threshold of pain", "An audiogram shows how many dB the patient's threshold lies above normal", "With age, hearing of high frequencies declines (presbycusis)"],
        ru: ["Порог слышимости зависит от частоты; наиболее чувствительная область 2–4 кГц", "Верхняя граница — порог болевого ощущения", "Аудиограмма показывает, на сколько дБ порог пациента выше нормы", "С возрастом снижается слух на высоких частотах (пресбиакузис)"]
      },
      anim: "bio_audiogram",
      narration: {
        uz: "Eshitish chegarasi turli chastotalarda turlicha: quloq ikki–to‘rt kilogers atrofida eng sezgir, past va juda yuqori chastotalarda esa ancha kuchliroq tovush kerak. Eshitish chegarasi va og‘riq chegarasi orasidagi soha eshitish sohasi deyiladi. Audiometriyada turli chastotalarda bemorning chegarasi o‘lchanadi va audiogramma chiziladi.",
        en: "The threshold of hearing differs at different frequencies: the ear is most sensitive around two to four kilohertz, while at low and very high frequencies much stronger sound is needed. The region between the threshold of hearing and the threshold of pain is called the hearing area. In audiometry the patient's threshold is measured at several frequencies and drawn as an audiogram.",
        ru: "Порог слышимости на разных частотах различен: ухо наиболее чувствительно около двух–четырёх килогерц, а на низких и очень высоких частотах нужен гораздо более сильный звук. Область между порогом слышимости и порогом боли называется областью слышимости. При аудиометрии измеряют порог пациента на разных частотах и строят аудиограмму."
      }
    },
    {
      title: { uz: "Quloq — akustik qurilma", en: "The ear as an acoustic device", ru: "Ухо как акустическое устройство" },
      points: {
        uz: ["Tashqi eshituv yo‘li (~2,5 cm) — rezonator, ≈ 3 kHz ni kuchaytiradi", "O‘rta quloq: nog‘ora parda / oval darcha yuzalari nisbati ≈ 17, suyakchalar richagi ≈ 1,3", "Bosim ≈ 22 marta ortadi — havo va suyuqlik impedanslari moslashtiriladi", "Chig‘anoq: asosiy membrana turli joylarda turli chastotaga rezonans beradi"],
        en: ["The ear canal (~2.5 cm) is a resonator that boosts ≈ 3 kHz", "Middle ear: eardrum / oval window area ratio ≈ 17, ossicle lever ≈ 1.3", "Pressure rises ≈ 22 times, matching the impedances of air and fluid", "Cochlea: different places on the basilar membrane resonate at different frequencies"],
        ru: ["Наружный слуховой проход (~2,5 см) — резонатор, усиливает ≈ 3 кГц", "Среднее ухо: отношение площадей барабанной перепонки и овального окна ≈ 17, рычаг косточек ≈ 1,3", "Давление растёт ≈ в 22 раза — согласуются импедансы воздуха и жидкости", "Улитка: разные участки основной мембраны резонируют на разных частотах"]
      },
      formula: "\\dfrac{p_2}{p_1}=\\dfrac{S_1}{S_2}\\cdot\\dfrac{l_1}{l_2}\\approx 17\\cdot 1{,}3\\approx 22",
      narration: {
        uz: "Tashqi eshituv yo‘li bir uchi berk quvur kabi ishlaydi va uch kilogers atrofidagi tovushlarni kuchaytiradi. O‘rta quloq impedanslarni moslashtiradi: nog‘ora pardaning katta yuzasidagi kuch oval darchaning kichik yuzasiga to‘planadi, suyakchalar esa richag vazifasini bajaradi va bosim yigirma ikki martacha ortadi. Ichki quloqda asosiy membrananing har bir joyi o‘z chastotasiga javob beradi.",
        en: "The ear canal acts like a tube closed at one end and amplifies sounds around three kilohertz. The middle ear matches impedances: the force on the large eardrum is concentrated onto the small oval window, and the ossicles act as a lever, so pressure rises about twenty-two times. In the inner ear each place on the basilar membrane responds to its own frequency.",
        ru: "Наружный слуховой проход работает как трубка, закрытая с одного конца, и усиливает звуки около трёх килогерц. Среднее ухо согласует импедансы: сила с большой барабанной перепонки сосредотачивается на малом овальном окне, а косточки работают как рычаг, и давление возрастает примерно в двадцать два раза. Во внутреннем ухе каждый участок основной мембраны отвечает на свою частоту."
      }
    },
    {
      title: { uz: "Akustik impedans va tovushning qaytishi", en: "Acoustic impedance and reflection", ru: "Акустический импеданс и отражение звука" },
      points: {
        uz: ["Z = ρv: havo ≈ 430, suv ≈ 1,48·10⁶, yumshoq to‘qima ≈ 1,63·10⁶, suyak ≈ 7·10⁶ kg/(m²·s)", "Qaytish koeffitsiyenti R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", "Havo–teri: R ≈ 0,999 — shuning uchun datchik ostiga gel surtiladi", "Yumshoq to‘qima–suyak: R ≈ 0,4 — suyak ortida «soya»"],
        en: ["Z = ρv: air ≈ 430, water ≈ 1.48·10⁶, soft tissue ≈ 1.63·10⁶, bone ≈ 7·10⁶ kg/(m²·s)", "Reflection coefficient R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", "Air–skin: R ≈ 0.999, which is why gel is applied under the probe", "Soft tissue–bone: R ≈ 0.4, leaving an acoustic shadow behind bone"],
        ru: ["Z = ρv: воздух ≈ 430, вода ≈ 1,48·10⁶, мягкая ткань ≈ 1,63·10⁶, кость ≈ 7·10⁶ кг/(м²·с)", "Коэффициент отражения R = ((Z₂ − Z₁)/(Z₂ + Z₁))²", "Воздух–кожа: R ≈ 0,999 — поэтому под датчик наносят гель", "Мягкая ткань–кость: R ≈ 0,4 — за костью акустическая тень"]
      },
      anim: "bio_reflect",
      narration: {
        uz: "Muhitning tovushga qarshiligi akustik impedans bilan tavsiflanadi va u zichlik bilan tovush tezligining ko‘paytmasiga teng. Ikki muhit chegarasida to‘lqinning qaytgan ulushi impedanslar farqiga bog‘liq. Havo va teri impedanslari ming martadan ko‘proq farq qilgani uchun deyarli butun ultratovush qaytadi; shuning uchun datchik bilan teri orasiga gel surtiladi.",
        en: "A medium's resistance to sound is described by its acoustic impedance, the product of density and speed of sound. At a boundary between two media the reflected fraction depends on the difference between their impedances. Air and skin differ by more than a thousand times, so almost all ultrasound is reflected; that is why gel is applied between the probe and the skin.",
        ru: "Сопротивление среды звуку описывается акустическим импедансом — произведением плотности на скорость звука. На границе двух сред доля отражённой волны зависит от разности импедансов. Импедансы воздуха и кожи различаются более чем в тысячу раз, поэтому почти весь ультразвук отражается; вот почему между датчиком и кожей наносят гель."
      }
    },
    {
      title: { uz: "Ultratovush olish va uning xossalari", en: "Producing ultrasound and its properties", ru: "Получение ультразвука и его свойства" },
      points: {
        uz: ["Teskari pyezoelektrik effekt: o‘zgaruvchan kuchlanish kristallni tebratadi", "To‘g‘ri pyezoeffekt: qaytgan to‘lqin elektr signal hosil qiladi", "Tashxisda 2–15 MHz; chastota ortsa ajrata olish yaxshilanadi, lekin kirish chuqurligi kamayadi", "Yumshoq to‘qimada susayish ≈ 0,5–1 dB/(cm·MHz)"],
        en: ["Inverse piezoelectric effect: an alternating voltage makes the crystal vibrate", "Direct piezoelectric effect: the returning echo produces an electric signal", "Diagnostics use 2–15 MHz; higher frequency gives better resolution but less depth", "Attenuation in soft tissue ≈ 0.5–1 dB/(cm·MHz)"],
        ru: ["Обратный пьезоэффект: переменное напряжение заставляет кристалл колебаться", "Прямой пьезоэффект: вернувшееся эхо создаёт электрический сигнал", "В диагностике 2–15 МГц; с ростом частоты разрешение лучше, но глубина меньше", "Затухание в мягкой ткани ≈ 0,5–1 дБ/(см·МГц)"]
      },
      formula: "I(x)=I_0\\,e^{-2\\alpha x},\\qquad \\lambda=\\dfrac{v}{\\nu}",
      narration: {
        uz: "Ultratovush pyezoelektrik kristallar yordamida olinadi: kristallga o‘zgaruvchan kuchlanish berilsa, u shu chastotada tebranadi. Xuddi shu kristall qaytgan exo-signalni qabul qilib, elektr signalga aylantiradi. Chastota oshgan sari to‘lqin uzunligi qisqarib, tasvir aniqroq bo‘ladi, ammo susayish ham ortadi; shuning uchun chuqur organlar past, yuzaki tuzilmalar esa yuqori chastotada tekshiriladi.",
        en: "Ultrasound is produced with piezoelectric crystals: when an alternating voltage is applied, the crystal vibrates at that frequency. The same crystal receives the returning echo and turns it into an electric signal. As frequency rises the wavelength shortens and the image becomes sharper, but attenuation grows too, so deep organs are examined at low frequencies and superficial structures at high ones.",
        ru: "Ультразвук получают с помощью пьезоэлектрических кристаллов: под переменным напряжением кристалл колеблется с той же частотой. Тот же кристалл принимает вернувшееся эхо и превращает его в электрический сигнал. С ростом частоты длина волны уменьшается и изображение становится чётче, но растёт и затухание, поэтому глубокие органы исследуют на низких частотах, а поверхностные структуры — на высоких."
      }
    },
    {
      title: { uz: "Exolokatsiya: ultratovush tashxisi", en: "Echolocation: ultrasound diagnostics", ru: "Эхолокация: ультразвуковая диагностика" },
      points: {
        uz: ["Impuls yuboriladi, chegaralardan qaytgan exo vaqti o‘lchanadi", "Chuqurlik d = vt/2, v = 1540 m/s", "A-rejim — amplituda grafigi; B-rejim — yorqinlik bilan kesim tasviri", "M-rejim — yurak klapanlari harakati"],
        en: ["A pulse is sent and the return time of echoes from boundaries is measured", "Depth d = vt/2 with v = 1540 m/s", "A-mode is an amplitude plot; B-mode is a brightness cross-section image", "M-mode shows the motion of heart valves"],
        ru: ["Посылается импульс и измеряется время возврата эха от границ", "Глубина d = vt/2, v = 1540 м/с", "А-режим — график амплитуды; В-режим — изображение среза по яркости", "М-режим — движение клапанов сердца"]
      },
      formula: "d=\\dfrac{v\\,t}{2}",
      narration: {
        uz: "Ultratovush tashxisi exolokatsiyaga asoslangan: datchik qisqa impuls yuboradi va to‘qimalar chegarasidan qaytgan exoni kutadi. Exo kelish vaqti chuqurlikni beradi; ikkiga bo‘lishimizning sababi — to‘lqin borib-qaytadi. B-rejimda har bir exo yorqin nuqta sifatida ko‘rsatiladi va ko‘plab nurlardan organ kesimining tasviri yig‘iladi.",
        en: "Ultrasound diagnostics is based on echolocation: the probe sends a short pulse and waits for echoes from tissue boundaries. The arrival time of an echo gives the depth; we divide by two because the wave travels there and back. In B-mode each echo is shown as a bright dot, and many beams build up a cross-sectional image of the organ.",
        ru: "Ультразвуковая диагностика основана на эхолокации: датчик посылает короткий импульс и ждёт эха от границ тканей. Время прихода эха даёт глубину; делим на два, потому что волна проходит путь туда и обратно. В В-режиме каждое эхо отображается яркой точкой, и из множества лучей складывается изображение среза органа."
      }
    },
    {
      title: { uz: "Dopler effekti va qon oqimi tezligi", en: "The Doppler effect and blood velocity", ru: "Эффект Доплера и скорость кровотока" },
      points: {
        uz: ["Harakatlanuvchi eritrotsitlardan qaytgan to‘lqin chastotasi siljiydi", "Δν = 2ν₀v·cosθ/c", "Rangli dopplerografiya: qizil — datchikka, ko‘k — datchikdan", "Stenoz joyida tezlik ortadi — diagnostik belgi"],
        en: ["Waves reflected from moving red blood cells are shifted in frequency", "Δν = 2ν₀v·cosθ/c", "Colour Doppler: red means towards the probe, blue away from it", "Velocity rises at a stenosis, which is a diagnostic sign"],
        ru: ["Частота волны, отражённой от движущихся эритроцитов, смещается", "Δν = 2ν₀v·cosθ/c", "Цветное допплеровское картирование: красный — к датчику, синий — от датчика", "В месте стеноза скорость возрастает — диагностический признак"]
      },
      formula: "\\Delta\\nu=\\dfrac{2\\nu_0\\,v\\cos\\theta}{c}",
      anim: "bio_doppler",
      narration: {
        uz: "Agar to‘lqin harakatlanayotgan jismdan qaytsa, uning chastotasi o‘zgaradi: bu Dopler effekti. Qon tomirida eritrotsitlar harakatlangani uchun qaytgan ultratovush chastotasi tezlikka va nur bilan oqim orasidagi burchak kosinusiga proporsional siljiydi. Shu siljishni o‘lchab, qon oqimi tezligi topiladi va tomir torayishlari aniqlanadi.",
        en: "When a wave is reflected from a moving object its frequency changes: this is the Doppler effect. Red blood cells move in a vessel, so the reflected ultrasound is shifted in proportion to their speed and to the cosine of the angle between the beam and the flow. Measuring this shift gives blood velocity and reveals narrowed vessels.",
        ru: "Если волна отражается от движущегося объекта, её частота меняется: это эффект Доплера. В сосуде движутся эритроциты, поэтому частота отражённого ультразвука смещается пропорционально их скорости и косинусу угла между лучом и потоком. Измеряя этот сдвиг, находят скорость кровотока и выявляют сужения сосудов."
      }
    },
    {
      title: { uz: "Ultratovush terapiyasi va infratovush", en: "Ultrasound therapy and infrasound", ru: "Ультразвуковая терапия и инфразвук" },
      points: {
        uz: ["Issiqlik ta’siri va mikromassaj: fizioterapiya, 0,8–3 MHz, ≈ 1 W/cm²", "Fonoforez — dori moddasini teri orqali kiritish", "Kavitatsiya, zarba to‘lqinlari — litotripsiya (buyrak toshlarini maydalash)", "Infratovush (4–8 Hz) ichki organlarda rezonans keltirib chiqarib, holsizlik va xavotir uyg‘otadi"],
        en: ["Heating and micro-massage: physiotherapy at 0.8–3 MHz, ≈ 1 W/cm²", "Phonophoresis delivers drugs through the skin", "Cavitation and shock waves: lithotripsy breaks up kidney stones", "Infrasound (4–8 Hz) can make internal organs resonate, causing fatigue and anxiety"],
        ru: ["Тепловое действие и микромассаж: физиотерапия 0,8–3 МГц, ≈ 1 Вт/см²", "Фонофорез — введение лекарства через кожу", "Кавитация и ударные волны — литотрипсия (дробление камней в почках)", "Инфразвук (4–8 Гц) может вызывать резонанс внутренних органов, слабость и тревогу"]
      },
      narration: {
        uz: "Ultratovush davolashda ham qo‘llaniladi: kichik intensivlikda u to‘qimalarni isitadi va mikromassaj qiladi, fonoforezda esa dori moddasining teri orqali o‘tishini tezlashtiradi. Fokuslangan zarba to‘lqinlari buyrak va o‘t pufagi toshlarini jarrohliksiz maydalaydi. Infratovush esa ichki organlarning xususiy chastotalariga yaqin bo‘lgani uchun noqulay his va charchoq uyg‘otishi mumkin.",
        en: "Ultrasound is also used for treatment: at low intensity it warms tissue and gives a micro-massage, and in phonophoresis it speeds up the passage of drugs through the skin. Focused shock waves break up kidney and gallstones without surgery. Infrasound lies close to the natural frequencies of internal organs, so it can cause discomfort and fatigue.",
        ru: "Ультразвук применяют и для лечения: при малой интенсивности он прогревает ткани и производит микромассаж, а при фонофорезе ускоряет проникновение лекарства через кожу. Фокусированные ударные волны дробят камни в почках и желчном пузыре без операции. Инфразвук близок к собственным частотам внутренних органов, поэтому может вызывать дискомфорт и утомление."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["v = λν; to‘qimada v ≈ 1540 m/s", "L = 10 lg(I/I₀) dB; Veber–Fexner qonuni", "Z = ρv; qaytish impedanslar farqiga bog‘liq", "Ultratovush: d = vt/2, Dopler Δν = 2ν₀v cosθ/c"],
        en: ["v = λν; in tissue v ≈ 1540 m/s", "L = 10 lg(I/I₀) dB; the Weber–Fechner law", "Z = ρv; reflection depends on the impedance mismatch", "Ultrasound: d = vt/2, Doppler Δν = 2ν₀v cosθ/c"],
        ru: ["v = λν; в ткани v ≈ 1540 м/с", "L = 10 lg(I/I₀) дБ; закон Вебера–Фехнера", "Z = ρv; отражение зависит от разности импедансов", "Ультразвук: d = vt/2, Доплер Δν = 2ν₀v cosθ/c"]
      },
      narration: {
        uz: "Xulosa: tovush — elastik muhitdagi mexanik to‘lqin; uning obyektiv tavsiflari chastota, intensivlik va spektr bo‘lib, ularga balandlik, qattiqlik va tembr mos keladi. Akustik impedans ultratovushning chegaralardan qaytishini belgilaydi, bu esa exolokatsiya va dopplerografiyaning asosidir. Keyingi ma’ruzada qon oqimining fizikasi — gemodinamikani o‘rganamiz.",
        en: "In summary: sound is a mechanical wave in an elastic medium; its objective characteristics are frequency, intensity and spectrum, matched by pitch, loudness and timbre. Acoustic impedance determines how ultrasound reflects at boundaries, which underlies echolocation and Doppler imaging. In the next lecture we study the physics of blood flow, haemodynamics.",
        ru: "Итак: звук — механическая волна в упругой среде; его объективные характеристики — частота, интенсивность и спектр, им соответствуют высота, громкость и тембр. Акустический импеданс определяет отражение ультразвука на границах, на этом основаны эхолокация и допплерография. На следующей лекции изучим физику кровотока — гемодинамику."
      }
    },
  ];
  B.LECTURES.L02 = {
    title: { uz: "Akustika asoslari va tovushning tibbiyotda qo‘llanilishi", en: "Basics of acoustics and medical uses of sound", ru: "Основы акустики и применение звука в медицине" },
    slides: sl,
  };
})(window.BIO);
