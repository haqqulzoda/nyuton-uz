/* Biofizika — 6-ma'ruza: Radioaktivlik va ionlashtiruvchi nurlanishning tirik organizmga ta'siri */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* yemirilish qonuni: yadrolar to‘ri va N(t) egri chizig‘i */
  A.bio_decay = (g, t, C) => {
    panel(g, C);
    const T12 = 2.2, tt = (t % (T12 * 4.5)), n = 12;
    let alive = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = i * n + j, life = -T12 / Math.LN2 * Math.log(((k * 0.6180339) % 1) * 0.999 + 0.0005);
      const on = tt < life; if (on) alive++;
      g.fillStyle = on ? C.signal : (C.dark ? "#3a4258" : "#d7dce6"); g.beginPath(); g.arc(50 + j * 17, 70 + i * 17, 6, 0, TAU); g.fill();
    }
    const ox = 290, oy = 300, gw = 240, gh = 220;
    arr(g, ox, oy, ox + gw + 8, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 8, C.ink, 1.4);
    const pts = []; for (let k = 0; k <= 100; k++) { const x = k / 100 * 4.5 * T12; pts.push([ox + k / 100 * gw, oy - Math.exp(-Math.LN2 * x / T12) * gh]); } line(g, pts, C.accent, 2.4);
    for (let m = 1; m <= 3; m++) { const X = ox + m / 4.5 * gw, Y = oy - gh / Math.pow(2, m); line(g, [[X, oy], [X, Y], [ox, Y]], C.muted, 1, [3, 3]); tx(g, m + "T½", X, oy + 16, { size: 12, align: "center", fam: "mono" }); }
    tx(g, "N₀", ox - 26, oy - gh + 4, { size: 13, weight: 700 }); tx(g, "N₀/2", ox - 40, oy - gh / 2 + 4, { size: 12 });
    APP.draw.ball(g, ox + tt / (4.5 * T12) * gw, oy - alive / (n * n) * gh, 6, C.signal);
    tx(g, "N = N₀ e^(−λt),  T½ = ln2/λ", 40, 380, { size: 16, weight: 700, fam: "mono" });
  };

  /* α, β, γ nurlarining o‘tuvchanligi */
  A.bio_ranges = (g, t, C) => {
    panel(g, C);
    const L = (o) => APP.T(o);
    const bars = [[150, "#f5f0e1", L({ uz: "qog‘oz", en: "paper", ru: "бумага" })], [270, "#b7c0cc", "Al, 5 mm"], [400, "#6b7280", "Pb, 5 cm"]];
    bars.forEach(([x, col, lab]) => { g.fillStyle = col; g.fillRect(x, 60, x === 400 ? 34 : 12, 280); g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(x, 60, x === 400 ? 34 : 12, 280); tx(g, lab, x + 6, 360, { size: 13, weight: 700, align: "center" }); });
    const f = cyc(t, 2.2);
    const ray = (y, stop, col, lab, wavy) => {
      const xe = 40 + f * 520, xm = Math.min(xe, stop);
      if (wavy) { const pts = []; for (let x = 40; x <= xm; x += 3) pts.push([x, y + 7 * Math.sin(x * 0.25)]); line(g, pts, col, 2.4); }
      else { line(g, [[40, y], [xm, y]], col, 3); APP.draw.ball(g, xm, y, 6, col); }
      tx(g, lab, 44, y - 12, { size: 16, weight: 700, color: col });
    };
    ray(110, 150, "#d84315", "α", false);
    ray(200, 270, "#1565c0", "β", false);
    ray(290, 470, "#6a1b9a", "γ", true);
    tx(g, L({ uz: "to‘qimada: α ≈ 40 µm, β ≈ mm–cm, γ — eksponensial susayish", en: "in tissue: α ≈ 40 µm, β ≈ mm–cm, γ decays exponentially", ru: "в ткани: α ≈ 40 мкм, β ≈ мм–см, γ ослабляется экспоненциально" }), 40, 396, { size: 13, weight: 700, color: C.muted });
  };

  /* gamma-nurlanishning qatlamda susayishi, yarim susaytiruvchi qatlam */
  A.bio_atten = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 340, gw = 440, gh = 240, mu = 1.0;
    arr(g, ox, oy, ox + gw + 8, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 8, C.ink, 1.4);
    tx(g, "x", ox + gw + 4, oy + 18, { weight: 700 }); tx(g, "I", ox - 16, oy - gh, { weight: 700 });
    const xh = Math.LN2 / mu, sx = gw / 5;
    for (let m = 1; m <= 4; m++) { g.fillStyle = m % 2 ? "rgba(107,114,128,.12)" : "rgba(107,114,128,.22)"; g.fillRect(ox + (m - 1) * xh * sx, oy - gh, xh * sx, gh); tx(g, m + "·x½", ox + (m - 0.5) * xh * sx, oy + 18, { size: 11.5, align: "center", fam: "mono" }); }
    const pts = []; for (let k = 0; k <= 100; k++) { const x = k / 100 * 5; pts.push([ox + x * sx, oy - Math.exp(-mu * x) * gh]); } line(g, pts, C.accent, 2.6);
    const x = (t * 0.8) % 5; APP.draw.ball(g, ox + x * sx, oy - Math.exp(-mu * x) * gh, 6, C.signal);
    tx(g, "I = I₀ e^(−μx),  x½ = ln2/μ", 200, 70, { size: 16, weight: 700, fam: "mono" });
    tx(g, "I/I₀ = " + APP.fmt(Math.exp(-mu * x), 3), 200, 98, { size: 15, fam: "mono", color: C.signal, weight: 700 });
  };

  const sl = [
    {
      title: { uz: "Atom yadrosi", en: "The atomic nucleus", ru: "Атомное ядро" },
      points: {
        uz: ["Yadro proton va neytronlardan iborat: A = Z + N", "Izotoplar — Z bir xil, N har xil: ¹²C, ¹⁴C", "Yadro kuchlari: qisqa masofali (~10⁻¹⁵ m), kuchli", "Massa defekti: E_bog‘ = Δm·c²"],
        en: ["The nucleus consists of protons and neutrons: A = Z + N", "Isotopes have the same Z and different N: ¹²C, ¹⁴C", "Nuclear forces are short-range (~10⁻¹⁵ m) and strong", "Mass defect: binding energy E = Δm·c²"],
        ru: ["Ядро состоит из протонов и нейтронов: A = Z + N", "Изотопы — одинаковый Z, разный N: ¹²C, ¹⁴C", "Ядерные силы короткодействующие (~10⁻¹⁵ м) и сильные", "Дефект массы: энергия связи E = Δm·c²"]
      },
      formula: "{}^{A}_{Z}X,\\qquad A=Z+N,\\qquad E_{b}=\\Delta m\\,c^{2}",
      narration: {
        uz: "Atom yadrosi musbat zaryadli protonlar va neytral neytronlardan tashkil topgan; ularning umumiy soni massa soni deyiladi. Zaryad soni bir xil, ammo neytronlar soni turlicha bo‘lgan yadrolar izotoplar deb ataladi. Nuklonlarni kuchli, lekin juda qisqa masofada ta’sir qiluvchi yadro kuchlari ushlab turadi, bog‘lanish energiyasi esa massa defekti orqali hisoblanadi.",
        en: "The atomic nucleus is made of positively charged protons and neutral neutrons; their total number is the mass number. Nuclei with the same charge number but different numbers of neutrons are called isotopes. The nucleons are held together by strong but very short-range nuclear forces, and the binding energy is found from the mass defect.",
        ru: "Атомное ядро состоит из положительно заряженных протонов и нейтральных нейтронов; их общее число называется массовым числом. Ядра с одинаковым зарядовым числом, но разным числом нейтронов называются изотопами. Нуклоны удерживаются сильными, но очень короткодействующими ядерными силами, а энергия связи находится через дефект массы."
      }
    },
    {
      title: { uz: "Radioaktiv yemirilish turlari", en: "Types of radioactive decay", ru: "Виды радиоактивного распада" },
      points: {
        uz: ["α-yemirilish: ⁴He yadrosi chiqadi, Z → Z − 2, A → A − 4", "β⁻: n → p + e⁻ + ν̃, Z → Z + 1", "β⁺: p → n + e⁺ + ν, Z → Z − 1 (PET asosi)", "γ-nurlanish: uyg‘ongan yadroning energiya chiqarishi, Z va A o‘zgarmaydi"],
        en: ["Alpha decay emits a ⁴He nucleus: Z → Z − 2, A → A − 4", "β⁻: n → p + e⁻ + ν̃, Z → Z + 1", "β⁺: p → n + e⁺ + ν, Z → Z − 1 (the basis of PET)", "Gamma emission: an excited nucleus releases energy; Z and A are unchanged"],
        ru: ["α-распад: вылетает ядро ⁴He, Z → Z − 2, A → A − 4", "β⁻: n → p + e⁻ + ν̃, Z → Z + 1", "β⁺: p → n + e⁺ + ν, Z → Z − 1 (основа ПЭТ)", "γ-излучение: возбуждённое ядро отдаёт энергию, Z и A не меняются"]
      },
      formula: "{}^{A}_{Z}X\\to{}^{A-4}_{Z-2}Y+{}^{4}_{2}\\text{He},\\qquad {}^{A}_{Z}X\\to{}^{A}_{Z+1}Y+e^{-}+\\tilde\\nu",
      narration: {
        uz: "Beqaror yadrolar o‘z-o‘zidan boshqa yadrolarga aylanadi va zarralar yoki kvantlar chiqaradi; bu radioaktivlik. Alfa-yemirilishda geliy yadrosi uchib chiqadi, beta-minus yemirilishda neytron protonga aylanib elektron chiqaradi, beta-plyus yemirilishda esa pozitron chiqadi. Gamma-nurlanish yadro uyg‘ongan holatdan asosiy holatga o‘tganda chiqadigan yuqori energiyali foton oqimidir.",
        en: "Unstable nuclei spontaneously turn into other nuclei, emitting particles or quanta: this is radioactivity. In alpha decay a helium nucleus flies out; in beta-minus decay a neutron becomes a proton and emits an electron; in beta-plus decay a positron is emitted. Gamma radiation is a stream of high-energy photons emitted when a nucleus drops from an excited state to its ground state.",
        ru: "Нестабильные ядра самопроизвольно превращаются в другие ядра, испуская частицы или кванты; это радиоактивность. При альфа-распаде вылетает ядро гелия, при бета-минус-распаде нейтрон превращается в протон с испусканием электрона, при бета-плюс-распаде испускается позитрон. Гамма-излучение — поток фотонов высокой энергии, испускаемых при переходе ядра из возбуждённого состояния в основное."
      }
    },
    {
      title: { uz: "Radioaktiv yemirilish qonuni", en: "The law of radioactive decay", ru: "Закон радиоактивного распада" },
      points: {
        uz: ["dN = −λN dt ⇒ N = N₀e^(−λt)", "λ — yemirilish doimiysi; T½ = ln2/λ ≈ 0,693/λ", "Har T½ da qolgan yadrolar soni ikki marta kamayadi", "Misollar: ⁹⁹ᵐTc — 6 soat, ¹³¹I — 8 kun, ⁶⁰Co — 5,3 yil"],
        en: ["dN = −λN dt ⇒ N = N₀e^(−λt)", "λ is the decay constant; T½ = ln2/λ ≈ 0.693/λ", "Every T½ the number of remaining nuclei halves", "Examples: ⁹⁹ᵐTc 6 hours, ¹³¹I 8 days, ⁶⁰Co 5.3 years"],
        ru: ["dN = −λN dt ⇒ N = N₀e^(−λt)", "λ — постоянная распада; T½ = ln2/λ ≈ 0,693/λ", "За каждый T½ число оставшихся ядер уменьшается вдвое", "Примеры: ⁹⁹ᵐTc — 6 часов, ¹³¹I — 8 суток, ⁶⁰Co — 5,3 года"]
      },
      formula: "N=N_0\\,e^{-\\lambda t}=N_0\\,2^{-t/T_{1/2}},\\qquad T_{1/2}=\\dfrac{\\ln 2}{\\lambda}",
      anim: "bio_decay",
      narration: {
        uz: "Har bir yadroning yemirilish lahzasi tasodifiy, ammo ko‘p yadrolar uchun qat’iy qonuniyat bor: vaqt birligida yemirilgan yadrolar soni mavjud yadrolar soniga proporsional. Natijada yadrolar soni eksponensial kamayadi. Yarim yemirilish davri — yadrolarning yarmi yemirilishi uchun ketgan vaqt; tibbiyotda qisqa davrli izotoplar afzal, chunki ular organizmda uzoq qolmaydi.",
        en: "The moment any single nucleus decays is random, but for many nuclei there is a strict law: the number decaying per unit time is proportional to the number present. As a result the number of nuclei falls exponentially. The half-life is the time for half the nuclei to decay; in medicine short-lived isotopes are preferred because they do not stay long in the body.",
        ru: "Момент распада отдельного ядра случаен, но для большого числа ядер есть строгая закономерность: число распадов в единицу времени пропорционально числу имеющихся ядер. В результате число ядер убывает экспоненциально. Период полураспада — время, за которое распадается половина ядер; в медицине предпочитают короткоживущие изотопы, так как они недолго остаются в организме."
      }
    },
    {
      title: { uz: "Aktivlik", en: "Activity", ru: "Активность" },
      points: {
        uz: ["A = |dN/dt| = λN, birligi bekkerel: 1 Bq = 1 yemirilish/s", "Kyuri: 1 Ci = 3,7·10¹⁰ Bq", "A = A₀e^(−λt) — aktivlik ham eksponensial kamayadi", "Solishtirma aktivlik: A/m, Bq/kg"],
        en: ["A = |dN/dt| = λN, unit becquerel: 1 Bq = 1 decay/s", "Curie: 1 Ci = 3.7·10¹⁰ Bq", "A = A₀e^(−λt): activity also falls exponentially", "Specific activity: A/m in Bq/kg"],
        ru: ["A = |dN/dt| = λN, единица беккерель: 1 Бк = 1 распад/с", "Кюри: 1 Ки = 3,7·10¹⁰ Бк", "A = A₀e^(−λt) — активность тоже убывает экспоненциально", "Удельная активность: A/m, Бк/кг"]
      },
      formula: "A=\\lambda N=\\dfrac{\\ln 2}{T_{1/2}}\\,N,\\qquad A=A_0\\,e^{-\\lambda t}",
      narration: {
        uz: "Radioaktiv manbaning kuchini aktivlik tavsiflaydi: u bir sekundda sodir bo‘ladigan yemirilishlar soniga teng va bekkerellarda o‘lchanadi. Aktivlik yemirilish doimiysi bilan yadrolar soni ko‘paytmasiga teng, shuning uchun u ham vaqt bo‘yicha eksponensial kamayadi. Radiofarmpreparatlar dozasi bemorga yuborishdan oldin aktivlik bo‘yicha hisoblanadi.",
        en: "The strength of a radioactive source is described by its activity: the number of decays per second, measured in becquerels. Activity equals the decay constant times the number of nuclei, so it too falls exponentially with time. The dose of a radiopharmaceutical is calculated from its activity before it is given to a patient.",
        ru: "Силу радиоактивного источника характеризует активность — число распадов в секунду, измеряемое в беккерелях. Активность равна произведению постоянной распада на число ядер, поэтому она тоже убывает экспоненциально. Дозу радиофармпрепарата рассчитывают по активности перед введением пациенту."
      }
    },
    {
      title: { uz: "Nurlanishning modda bilan o‘zaro ta’siri", en: "Interaction of radiation with matter", ru: "Взаимодействие излучения с веществом" },
      points: {
        uz: ["α-zarralar: kuchli ionlashtiradi, to‘qimada ≈ 40 µm, qog‘oz to‘xtatadi", "β-zarralar: to‘qimada mm–cm, yupqa metall to‘xtatadi", "γ va rentgen: fotoeffekt, Kompton sochilishi, juft hosil bo‘lishi (> 1,02 MeV)", "Ichki nurlanishda α eng xavfli — energiya kichik hajmda yutiladi"],
        en: ["Alpha particles ionise strongly, range in tissue ≈ 40 µm, stopped by paper", "Beta particles travel mm–cm in tissue and are stopped by thin metal", "Gamma and X-rays: photoelectric effect, Compton scattering, pair production (> 1.02 MeV)", "Inside the body alpha emitters are the most dangerous: energy is deposited in a small volume"],
        ru: ["α-частицы сильно ионизируют, пробег в ткани ≈ 40 мкм, задерживаются бумагой", "β-частицы — мм–см в ткани, задерживаются тонким металлом", "γ и рентген: фотоэффект, комптоновское рассеяние, образование пар (> 1,02 МэВ)", "При внутреннем облучении α наиболее опасны — энергия поглощается в малом объёме"]
      },
      anim: "bio_ranges",
      narration: {
        uz: "Ionlashtiruvchi nurlanish moddadan o‘tganda atomlarni ionlashtiradi va energiyasini yo‘qotadi. Og‘ir alfa-zarralar juda zich ionlashtiradi va to‘qimada bir necha o‘n mikrometrda to‘xtaydi; beta-zarralar millimetrlardan santimetrlargacha boradi. Gamma-kvantlar esa aniq to‘xtash masofasiga ega emas: ular fotoeffekt, Kompton sochilishi va juft hosil bo‘lishi orqali eksponensial susayadi.",
        en: "Ionising radiation passing through matter ionises atoms and loses energy. Heavy alpha particles ionise very densely and stop within a few tens of micrometres of tissue; beta particles travel from millimetres to centimetres. Gamma photons have no definite range: they are attenuated exponentially through the photoelectric effect, Compton scattering and pair production.",
        ru: "Ионизирующее излучение, проходя через вещество, ионизирует атомы и теряет энергию. Тяжёлые альфа-частицы ионизируют очень плотно и останавливаются в ткани на нескольких десятках микрометров; бета-частицы проходят от миллиметров до сантиметров. У гамма-квантов нет определённого пробега: они ослабляются экспоненциально за счёт фотоэффекта, комптоновского рассеяния и образования пар."
      }
    },
    {
      title: { uz: "Gamma-nurlanishning susayishi", en: "Attenuation of gamma radiation", ru: "Ослабление гамма-излучения" },
      points: {
        uz: ["I = I₀e^(−μx), μ — chiziqli susayish koeffitsiyenti", "Yarim susaytiruvchi qatlam x½ = ln2/μ", "Qo‘rg‘oshin uchun (1 MeV) x½ ≈ 0,9 cm, suv uchun ≈ 10 cm", "n ta yarim qatlam intensivlikni 2ⁿ marta kamaytiradi"],
        en: ["I = I₀e^(−μx), μ is the linear attenuation coefficient", "Half-value layer x½ = ln2/μ", "For lead (1 MeV) x½ ≈ 0.9 cm, for water ≈ 10 cm", "n half-value layers cut the intensity by 2ⁿ"],
        ru: ["I = I₀e^(−μx), μ — линейный коэффициент ослабления", "Слой половинного ослабления x½ = ln2/μ", "Для свинца (1 МэВ) x½ ≈ 0,9 см, для воды ≈ 10 см", "n слоёв половинного ослабления уменьшают интенсивность в 2ⁿ раз"]
      },
      formula: "I=I_0\\,e^{-\\mu x},\\qquad x_{1/2}=\\dfrac{\\ln 2}{\\mu}",
      anim: "bio_atten",
      narration: {
        uz: "Gamma-nurlanish qatlamdan o‘tganda uning intensivligi qatlam qalinligi bo‘yicha eksponensial kamayadi. Amalda yarim susaytiruvchi qatlam tushunchasi qulay: bu nurlanishni ikki marta kamaytiradigan qalinlik. Qo‘rg‘oshin kabi og‘ir elementlar gamma-nurlarni yaxshi yutadi, shuning uchun himoya ekranlari va fartuklari qo‘rg‘oshindan tayyorlanadi.",
        en: "As gamma radiation passes through a layer, its intensity falls exponentially with thickness. In practice the half-value layer is convenient: the thickness that halves the radiation. Heavy elements such as lead absorb gamma rays well, so protective screens and aprons are made of lead.",
        ru: "При прохождении гамма-излучения через слой вещества его интенсивность убывает экспоненциально с толщиной. На практике удобен слой половинного ослабления — толщина, уменьшающая излучение вдвое. Тяжёлые элементы, например свинец, хорошо поглощают гамма-лучи, поэтому защитные экраны и фартуки делают из свинца."
      }
    },
    {
      title: { uz: "Dozimetriya: doza turlari", en: "Dosimetry: kinds of dose", ru: "Дозиметрия: виды доз" },
      points: {
        uz: ["Yutilgan doza D = E/m, grey: 1 Gy = 1 J/kg", "Ekvivalent doza H = w_R·D, zivert (Sv): foton va elektron w_R = 1, proton 2, α 20, neytron 2,5–20", "Effektiv doza E = Σ w_T·H_T: organlar sezgirligi hisobga olinadi", "Ekspozitsion doza X = q/m, C/kg (rentgen: 1 R = 2,58·10⁻⁴ C/kg)"],
        en: ["Absorbed dose D = E/m in grays: 1 Gy = 1 J/kg", "Equivalent dose H = w_R·D in sieverts: photons and electrons w_R = 1, protons 2, alpha 20, neutrons 2.5–20", "Effective dose E = Σ w_T·H_T accounts for organ sensitivity", "Exposure X = q/m in C/kg (roentgen: 1 R = 2.58·10⁻⁴ C/kg)"],
        ru: ["Поглощённая доза D = E/m, грей: 1 Гр = 1 Дж/кг", "Эквивалентная доза H = w_R·D, зиверт: фотоны и электроны w_R = 1, протоны 2, α 20, нейтроны 2,5–20", "Эффективная доза E = Σ w_T·H_T учитывает чувствительность органов", "Экспозиционная доза X = q/m, Кл/кг (рентген: 1 Р = 2,58·10⁻⁴ Кл/кг)"]
      },
      formula: "D=\\dfrac{E}{m},\\qquad H=w_R\\,D,\\qquad E=\\sum_T w_T\\,H_T",
      narration: {
        uz: "Nurlanish ta’sirini baholash uchun bir nechta doza ishlatiladi. Yutilgan doza birlik massaga berilgan energiya bo‘lib, greyda o‘lchanadi. Bir xil yutilgan dozada alfa-zarralar fotonlardan taxminan yigirma marta ko‘proq zarar keltiradi, buni ekvivalent doza hisobga oladi; effektiv doza esa organlarning turli sezgirligini inobatga olib, butun organizm uchun xavfni zivertlarda ifodalaydi.",
        en: "Several kinds of dose are used to assess radiation effects. Absorbed dose is the energy delivered per unit mass, measured in grays. At the same absorbed dose alpha particles do about twenty times more harm than photons, and the equivalent dose accounts for this; the effective dose also allows for the different sensitivities of organs and expresses whole-body risk in sieverts.",
        ru: "Для оценки действия излучения используют несколько видов доз. Поглощённая доза — энергия, переданная единице массы, измеряется в греях. При той же поглощённой дозе альфа-частицы наносят примерно в двадцать раз больший вред, чем фотоны, что учитывает эквивалентная доза; эффективная доза учитывает ещё и разную чувствительность органов и выражает риск для всего организма в зивертах."
      }
    },
    {
      title: { uz: "Doza quvvati va tabiiy fon", en: "Dose rate and natural background", ru: "Мощность дозы и естественный фон" },
      points: {
        uz: ["Doza quvvati P = D/t; nuqtaviy manba: P ∝ A/r²", "Tabiiy fon ≈ 2,4 mSv/yil (radon, kosmik, yer nurlanishi)", "Ko‘krak rentgenografiyasi ≈ 0,02–0,1 mSv; KT ≈ 2–10 mSv", "Chegaralar: aholi 1 mSv/yil, xodimlar 20 mSv/yil (5 yil o‘rtachasi)"],
        en: ["Dose rate P = D/t; point source: P ∝ A/r²", "Natural background ≈ 2.4 mSv/year (radon, cosmic, terrestrial)", "Chest radiograph ≈ 0.02–0.1 mSv; CT ≈ 2–10 mSv", "Limits: public 1 mSv/year, workers 20 mSv/year (5-year average)"],
        ru: ["Мощность дозы P = D/t; точечный источник: P ∝ A/r²", "Естественный фон ≈ 2,4 мЗв/год (радон, космическое, земное излучение)", "Рентгенография грудной клетки ≈ 0,02–0,1 мЗв; КТ ≈ 2–10 мЗв", "Пределы: население 1 мЗв/год, персонал 20 мЗв/год (в среднем за 5 лет)"]
      },
      formula: "P=\\dfrac{D}{t},\\qquad P=K_{\\gamma}\\dfrac{A}{r^{2}}",
      narration: {
        uz: "Inson doimo tabiiy radiatsiya foni ta’sirida yashaydi: radon gazi, kosmik nurlar va tuproqdagi radionuklidlar yiliga o‘rtacha ikki yarim millizivertga yaqin doza beradi. Tibbiy tekshiruvlar ham doza qo‘shadi: oddiy rentgenogramma juda kichik, kompyuter tomografiya esa bir necha millizivert beradi. Shuning uchun tekshiruv faqat zarur bo‘lganda buyuriladi.",
        en: "People always live in a natural radiation background: radon gas, cosmic rays and radionuclides in soil give an average of about two and a half millisieverts a year. Medical examinations add dose too: a plain radiograph gives very little, while a CT scan gives several millisieverts. That is why examinations are ordered only when they are needed.",
        ru: "Человек постоянно находится под действием естественного радиационного фона: газ радон, космические лучи и радионуклиды почвы дают в среднем около двух с половиной миллизивертов в год. Медицинские обследования добавляют дозу: обычная рентгенограмма — очень малую, а компьютерная томография — несколько миллизивертов. Поэтому обследование назначают только по необходимости."
      }
    },
    {
      title: { uz: "Nurlanishning biologik ta’siri", en: "Biological effects of radiation", ru: "Биологическое действие излучения" },
      points: {
        uz: ["To‘g‘ridan-to‘g‘ri ta’sir: DNK zanjirining uzilishi", "Bilvosita ta’sir: suv radiolizi → erkin radikallar (OH·, H·)", "Deterministik effektlar: chegara dozasidan keyin (masalan, o‘tkir nur kasalligi > 1 Gy)", "Stoxastik effektlar: saraton, genetik o‘zgarishlar — chegarasiz, ehtimollik dozaga proporsional"],
        en: ["Direct action: breaks in the DNA strands", "Indirect action: radiolysis of water → free radicals (OH·, H·)", "Deterministic effects occur above a threshold dose (e.g. acute radiation syndrome > 1 Gy)", "Stochastic effects, cancer and genetic changes, have no threshold; their probability grows with dose"],
        ru: ["Прямое действие: разрывы цепей ДНК", "Косвенное действие: радиолиз воды → свободные радикалы (OH·, H·)", "Детерминированные эффекты — выше пороговой дозы (например, острая лучевая болезнь > 1 Гр)", "Стохастические эффекты (рак, генетические изменения) беспороговые; вероятность растёт с дозой"]
      },
      narration: {
        uz: "Nurlanish hujayraga ikki yo‘l bilan ta’sir qiladi: DNK molekulasini bevosita shikastlaydi yoki suvni parchalab, juda faol erkin radikallar hosil qiladi. Katta dozalarda chegaraviy, ya’ni deterministik effektlar — teri kuyishi, nur kasalligi kuzatiladi. Kichik dozalarda esa stoxastik effektlar ehtimoli, masalan saraton xavfi, dozaga proporsional ortadi deb hisoblanadi. Tez bo‘linadigan hujayralar — ilik, ichak epiteliysi eng sezgir.",
        en: "Radiation acts on a cell in two ways: it damages the DNA molecule directly, or it splits water and forms highly reactive free radicals. At high doses threshold, or deterministic, effects such as skin burns and radiation sickness appear. At low doses the probability of stochastic effects, such as cancer risk, is assumed to grow in proportion to dose. Rapidly dividing cells, in bone marrow and intestinal lining, are the most sensitive.",
        ru: "Излучение действует на клетку двумя путями: непосредственно повреждает молекулу ДНК или расщепляет воду с образованием очень активных свободных радикалов. При больших дозах возникают пороговые, детерминированные эффекты — лучевые ожоги, лучевая болезнь. При малых дозах вероятность стохастических эффектов, например риска рака, считается пропорциональной дозе. Наиболее чувствительны быстро делящиеся клетки — костного мозга и эпителия кишечника."
      }
    },
    {
      title: { uz: "Radiatsion himoya", en: "Radiation protection", ru: "Радиационная защита" },
      points: {
        uz: ["Vaqt bilan himoya: D = P·t — ish vaqtini qisqartirish", "Masofa bilan himoya: P ∝ 1/r² — masofani 2 marta oshirish dozani 4 marta kamaytiradi", "Ekran: qo‘rg‘oshin, beton; β uchun — plastmassa, alyuminiy", "ALARA: doza «oqilona erishish mumkin bo‘lgan darajada past» bo‘lsin"],
        en: ["Time: D = P·t, so shorten the exposure", "Distance: P ∝ 1/r²; doubling the distance cuts the dose by four", "Shielding: lead and concrete; for beta, plastic or aluminium", "ALARA: keep doses As Low As Reasonably Achievable"],
        ru: ["Защита временем: D = P·t — сокращение времени работы", "Защита расстоянием: P ∝ 1/r² — удвоение расстояния снижает дозу в 4 раза", "Экран: свинец, бетон; для β — пластмасса, алюминий", "ALARA: доза должна быть настолько низкой, насколько разумно достижимо"]
      },
      formula: "D=P\\,t,\\qquad \\dfrac{P_2}{P_1}=\\dfrac{r_1^{2}}{r_2^{2}}",
      narration: {
        uz: "Radiatsion himoyaning uchta asosiy usuli bor: vaqt, masofa va ekran. Doza nurlanish vaqtiga proporsional, nuqtaviy manbadan masofa kvadratiga teskari proporsional, ekran esa nurlanishni eksponensial susaytiradi. Tibbiyotda ALARA tamoyili qo‘llaniladi: tashxis sifatini saqlagan holda bemor va xodim dozasi imkon qadar kichik bo‘lishi kerak.",
        en: "There are three basic means of radiation protection: time, distance and shielding. Dose is proportional to exposure time, inversely proportional to the square of the distance from a point source, and a shield attenuates radiation exponentially. Medicine follows the ALARA principle: patient and staff doses should be as low as possible while keeping diagnostic quality.",
        ru: "Есть три основных способа радиационной защиты: временем, расстоянием и экраном. Доза пропорциональна времени облучения, обратно пропорциональна квадрату расстояния от точечного источника, а экран ослабляет излучение экспоненциально. В медицине действует принцип ALARA: дозы пациента и персонала должны быть как можно ниже при сохранении качества диагностики."
      }
    },
    {
      title: { uz: "Radionuklid tashxis va nur terapiyasi", en: "Radionuclide diagnostics and radiotherapy", ru: "Радионуклидная диагностика и лучевая терапия" },
      points: {
        uz: ["⁹⁹ᵐTc: T½ = 6 soat, 140 keV γ — gamma-kamera, SPEKT", "¹³¹I (8 kun) — qalqonsimon bez tashxisi va davosi", "¹⁸F-FDG (110 daqiqa) — PET, o‘smalarning metabolizmini ko‘rsatadi", "Nur terapiyasi: ⁶⁰Co, chiziqli tezlatgichlar, braxiterapiya"],
        en: ["⁹⁹ᵐTc: T½ = 6 h, 140 keV gamma, for the gamma camera and SPECT", "¹³¹I (8 days) for diagnosing and treating the thyroid", "¹⁸F-FDG (110 min) for PET, showing tumour metabolism", "Radiotherapy: ⁶⁰Co, linear accelerators, brachytherapy"],
        ru: ["⁹⁹ᵐTc: T½ = 6 ч, γ 140 кэВ — гамма-камера, ОФЭКТ", "¹³¹I (8 суток) — диагностика и лечение щитовидной железы", "¹⁸F-ФДГ (110 мин) — ПЭТ, показывает метаболизм опухолей", "Лучевая терапия: ⁶⁰Co, линейные ускорители, брахитерапия"]
      },
      narration: {
        uz: "Radionuklid tashxisda bemorga ma’lum organda to‘planadigan radiofarmpreparat yuboriladi va uning nurlanishi gamma-kamera bilan qayd qilinadi. Eng ko‘p ishlatiladigan izotop texnetsiy-to‘qson to‘qqiz-m: uning olti soatlik yarim yemirilish davri va o‘rtacha energiyali gamma-nurlanishi tasvir olishga juda qulay. Nur terapiyasida esa yuqori doza aynan o‘smaga yo‘naltiriladi va sog‘lom to‘qima imkon qadar ayaladi.",
        en: "In radionuclide diagnostics the patient receives a radiopharmaceutical that collects in a particular organ, and its radiation is recorded with a gamma camera. The most widely used isotope is technetium-99m: its six-hour half-life and medium-energy gamma rays are ideal for imaging. In radiotherapy a high dose is aimed precisely at the tumour while sparing healthy tissue as much as possible.",
        ru: "При радионуклидной диагностике пациенту вводят радиофармпрепарат, накапливающийся в определённом органе, и регистрируют его излучение гамма-камерой. Чаще всего используют технеций-99m: его шестичасовой период полураспада и гамма-излучение средней энергии идеальны для визуализации. В лучевой терапии высокую дозу направляют точно на опухоль, по возможности щадя здоровые ткани."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["N = N₀e^(−λt), T½ = ln2/λ, A = λN", "α, β, γ turli o‘tuvchanlikka ega; I = I₀e^(−μx)", "D (Gy), H = w_R·D (Sv), E = Σw_T·H_T", "Himoya: vaqt, masofa, ekran — ALARA"],
        en: ["N = N₀e^(−λt), T½ = ln2/λ, A = λN", "α, β and γ penetrate differently; I = I₀e^(−μx)", "D (Gy), H = w_R·D (Sv), E = Σw_T·H_T", "Protection: time, distance, shielding — ALARA"],
        ru: ["N = N₀e^(−λt), T½ = ln2/λ, A = λN", "α, β, γ имеют разную проникающую способность; I = I₀e^(−μx)", "D (Гр), H = w_R·D (Зв), E = Σw_T·H_T", "Защита: время, расстояние, экран — ALARA"]
      },
      narration: {
        uz: "Xulosa: radioaktiv yemirilish eksponensial qonunga bo‘ysunadi, aktivlik bekkerellarda o‘lchanadi. Nurlanish turlari o‘tuvchanligi va biologik samaradorligi bilan farqlanadi, shuning uchun doza turlari kiritilgan. Himoya vaqt, masofa va ekran orqali amalga oshiriladi. Keyingi ma’ruzada zamonaviy tibbiy vizualizatsiya usullari bilan tanishamiz.",
        en: "In summary: radioactive decay follows an exponential law, and activity is measured in becquerels. Types of radiation differ in penetration and biological effectiveness, which is why different doses are defined. Protection relies on time, distance and shielding. In the next lecture we look at modern medical imaging methods.",
        ru: "Итак: радиоактивный распад подчиняется экспоненциальному закону, активность измеряется в беккерелях. Виды излучения различаются проникающей способностью и биологической эффективностью, поэтому введены разные дозы. Защита обеспечивается временем, расстоянием и экраном. На следующей лекции познакомимся с современными методами медицинской визуализации."
      }
    },
  ];
  B.LECTURES.L06 = {
    title: { uz: "Radioaktivlik va ionlashtiruvchi nurlanishning tirik organizmga ta’siri", en: "Radioactivity and the effects of ionising radiation on living organisms", ru: "Радиоактивность и действие ионизирующего излучения на живой организм" },
    slides: sl,
  };
})(window.BIO);
