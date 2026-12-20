/* Biofizika — amaliy mashg'ulotlar 1–6 (uch tilda) */
(function (B) {
  const pick = (o, l) => {
    if (Array.isArray(o)) return o.map((x) => pick(x, l));
    if (o && typeof o === "object") {
      if ("uz" in o && "en" in o) return o[l] != null ? o[l] : o.en;
      const r = {}; for (const k in o) r[k] = pick(o[k], l); return r;
    }
    return o;
  };
  B.am = (key, o) => { ["uz", "en", "ru"].forEach((l) => { B.AMALIY[l][key] = pick(o, l); }); };
  const h4 = { uz: "4 soat", en: "4 hours", ru: "4 часа" }, h6 = { uz: "6 soat", en: "6 hours", ru: "6 часов" };
  B.amHours = { h4, h6 };
  const lec = (n) => ({ uz: n + "-ma’ruza", en: "Lecture " + n, ru: "Лекция " + n });
  const self = { uz: "mustaqil o‘rganish mavzusi", en: "self-study topic", ru: "тема для самостоятельного изучения" };
  B.amLec = lec; B.amSelf = self;
  const src = (n) => ({ uz: "TTA «Tibbiy va biologik fizika» fan dasturi, " + n + "-mashg‘ulot. Davidovits (2008), Kukurova va boshq. (2013).", en: "TMA syllabus “Medical and Biological Physics”, session " + n + ". Davidovits (2008), Kukurova et al. (2013).", ru: "Программа ТМА «Медицинская и биологическая физика», занятие " + n + ". Davidovits (2008), Kukurova и др. (2013)." });
  B.amSrc = src;

  /* 1. Fizik kattaliklar, birliklar, xatoliklar nazariyasi */
  B.am("A01", {
    title: { uz: "Fizik kattaliklar, birliklar va o‘lchash xatoliklari nazariyasi", en: "Physical quantities, units and the theory of measurement errors", ru: "Физические величины, единицы и теория погрешностей измерений" },
    kind: h4, lectures: [self], source: src(1),
    aim: { uz: "SI birliklar tizimi bilan ishlashni, to‘g‘ri va bilvosita o‘lchashlar xatoligini hisoblashni hamda natijani to‘g‘ri yozishni o‘rganish.", en: "Learn to work with SI units, calculate the errors of direct and indirect measurements and write a result correctly.", ru: "Научиться работать с единицами СИ, рассчитывать погрешности прямых и косвенных измерений и правильно записывать результат." },
    theory: [
      { uz: "**SI** ning 7 asosiy birligi: metr, kilogramm, sekund, amper, kelvin, mol, kandela. Tibbiyotda tizimdan tashqari birliklar ham uchraydi: mm Hg (1 mm Hg = 133,3 Pa), kaloriya (1 kal = 4,19 J), litr.", en: "The 7 base **SI** units are the metre, kilogram, second, ampere, kelvin, mole and candela. Medicine also uses non-SI units: mm Hg (1 mm Hg = 133.3 Pa), the calorie (1 cal = 4.19 J), the litre.", ru: "7 основных единиц **СИ**: метр, килограмм, секунда, ампер, кельвин, моль, кандела. В медицине встречаются и внесистемные единицы: мм рт. ст. (1 мм рт. ст. = 133,3 Па), калория (1 кал = 4,19 Дж), литр." },
      { uz: "Har qanday o‘lchash xatolikka ega. **Sistematik** xatolik asbob yoki usul kamchiligidan kelib chiqadi, **tasodifiy** xatolik esa takroriy o‘lchashlarda tarqoqlik beradi va statistik usullar bilan baholanadi. **Qo‘pol** xatoliklar (promahlar) natijalardan chiqarib tashlanadi.", en: "Every measurement has an error. A **systematic** error comes from flaws of the instrument or method, while a **random** error causes scatter in repeated measurements and is estimated statistically. **Gross** errors (blunders) are discarded.", ru: "Любое измерение имеет погрешность. **Систематическая** погрешность связана с недостатками прибора или метода, **случайная** вызывает разброс при повторных измерениях и оценивается статистически. **Грубые** погрешности (промахи) отбрасываются." },
      { uz: "n ta to‘g‘ri o‘lchashda o‘rtacha qiymat, o‘rtachaning standart xatoligi va Styudent koeffitsiyenti bilan ishonchli oraliq topiladi (P = 0,95 da n = 5 uchun t = 2,78; n = 10 uchun t = 2,26). Bilvosita o‘lchashda nisbiy xatolik formuladagi kattaliklarning nisbiy xatoliklaridan yig‘iladi.", en: "For n direct measurements we find the mean, the standard error of the mean and the confidence interval using Student's coefficient (at P = 0.95, t = 2.78 for n = 5 and t = 2.26 for n = 10). For an indirect measurement the relative error is built from the relative errors of the quantities in the formula.", ru: "При n прямых измерениях находят среднее, стандартную погрешность среднего и доверительный интервал с коэффициентом Стьюдента (при P = 0,95 для n = 5 t = 2,78, для n = 10 t = 2,26). При косвенном измерении относительная погрешность складывается из относительных погрешностей величин формулы." },
    ],
    formulas: [
      { f: "\\bar x=\\dfrac{1}{n}\\sum_{i=1}^{n}x_i", note: { uz: "o‘rtacha arifmetik qiymat", en: "arithmetic mean", ru: "среднее арифметическое" } },
      { f: "S_{\\bar x}=\\sqrt{\\dfrac{\\sum (x_i-\\bar x)^2}{n(n-1)}}", note: { uz: "o‘rtachaning standart xatoligi", en: "standard error of the mean", ru: "стандартная погрешность среднего" } },
      { f: "\\Delta x=t_{P,n}\\,S_{\\bar x},\\qquad x=\\bar x\\pm\\Delta x,\\qquad \\varepsilon=\\dfrac{\\Delta x}{\\bar x}\\cdot100\\%", note: { uz: "ishonchli oraliq va nisbiy xatolik", en: "confidence interval and relative error", ru: "доверительный интервал и относительная погрешность" } },
      { f: "y=\\dfrac{a^{m}b^{n}}{c^{k}}\\ \\Rightarrow\\ \\varepsilon_y=m\\,\\varepsilon_a+n\\,\\varepsilon_b+k\\,\\varepsilon_c", note: { uz: "bilvosita o‘lchash xatoligi (yuqori chegara)", en: "error of an indirect measurement (upper bound)", ru: "погрешность косвенного измерения (верхняя оценка)" } },
    ],
    examples: [
      {
        q: { uz: "Puls davri 5 marta o‘lchandi: 0,82; 0,85; 0,80; 0,84; 0,83 s. Natijani P = 0,95 ishonchlilik bilan yozing va yurak urish chastotasini toping.", en: "A pulse period was measured 5 times: 0.82, 0.85, 0.80, 0.84, 0.83 s. Write the result with P = 0.95 and find the heart rate.", ru: "Период пульса измерен 5 раз: 0,82; 0,85; 0,80; 0,84; 0,83 с. Запишите результат с надёжностью P = 0,95 и найдите частоту сердечных сокращений." },
        sol: [
          { uz: "O‘rtacha: T̄ = 4,14/5 = 0,828 s.", en: "Mean: T̄ = 4.14/5 = 0.828 s.", ru: "Среднее: T̄ = 4,14/5 = 0,828 с." },
          { uz: "Chetlanishlar kvadratlari yig‘indisi: Σ(Tᵢ − T̄)² = 1,48·10⁻³ s².", en: "Sum of squared deviations: Σ(Tᵢ − T̄)² = 1.48·10⁻³ s².", ru: "Сумма квадратов отклонений: Σ(Tᵢ − T̄)² = 1,48·10⁻³ с²." },
          { uz: "S = √(1,48·10⁻³/20) = 0,0086 s; ΔT = 2,78 · 0,0086 = 0,024 s.", en: "S = √(1.48·10⁻³/20) = 0.0086 s; ΔT = 2.78 · 0.0086 = 0.024 s.", ru: "S = √(1,48·10⁻³/20) = 0,0086 с; ΔT = 2,78 · 0,0086 = 0,024 с." },
          { uz: "ε = 0,024/0,828 = 2,9 %. Chastota: ν = 60/0,828 ≈ 72 zarba/min.", en: "ε = 0.024/0.828 = 2.9 %. Rate: ν = 60/0.828 ≈ 72 beats/min.", ru: "ε = 0,024/0,828 = 2,9 %. Частота: ν = 60/0,828 ≈ 72 уд/мин." },
        ],
        ans: { uz: "T = (0,83 ± 0,02) s, ε ≈ 3 %; ≈ 72 zarba/min", en: "T = (0.83 ± 0.02) s, ε ≈ 3 %; ≈ 72 beats/min", ru: "T = (0,83 ± 0,02) с, ε ≈ 3 %; ≈ 72 уд/мин" },
      },
      {
        q: { uz: "Namuna massasi m = (12,0 ± 0,1) g, hajmi V = (10,0 ± 0,2) cm³. Zichlik va uning xatoligini toping.", en: "A sample has mass m = (12.0 ± 0.1) g and volume V = (10.0 ± 0.2) cm³. Find its density and error.", ru: "Масса образца m = (12,0 ± 0,1) г, объём V = (10,0 ± 0,2) см³. Найдите плотность и её погрешность." },
        sol: [
          { uz: "ρ = m/V = 12,0/10,0 = 1,20 g/cm³.", en: "ρ = m/V = 12.0/10.0 = 1.20 g/cm³.", ru: "ρ = m/V = 12,0/10,0 = 1,20 г/см³." },
          { uz: "ε = Δm/m + ΔV/V = 0,1/12 + 0,2/10 = 0,008 + 0,020 = 0,028.", en: "ε = Δm/m + ΔV/V = 0.1/12 + 0.2/10 = 0.008 + 0.020 = 0.028.", ru: "ε = Δm/m + ΔV/V = 0,1/12 + 0,2/10 = 0,008 + 0,020 = 0,028." },
          { uz: "Δρ = 0,028 · 1,20 = 0,034 ≈ 0,03 g/cm³.", en: "Δρ = 0.028 · 1.20 = 0.034 ≈ 0.03 g/cm³.", ru: "Δρ = 0,028 · 1,20 = 0,034 ≈ 0,03 г/см³." },
        ],
        ans: { uz: "ρ = (1,20 ± 0,03) g/cm³, ε ≈ 2,8 %", en: "ρ = (1.20 ± 0.03) g/cm³, ε ≈ 2.8 %", ru: "ρ = (1,20 ± 0,03) г/см³, ε ≈ 2,8 %" },
      },
      {
        q: { uz: "Arterial bosim 120/80 mm Hg. Uni kilopaskalda ifodalang.", en: "Arterial pressure is 120/80 mm Hg. Express it in kilopascals.", ru: "Артериальное давление 120/80 мм рт. ст. Выразите его в килопаскалях." },
        sol: [
          { uz: "1 mm Hg = 133,3 Pa. 120 · 133,3 = 16 000 Pa = 16,0 kPa; 80 · 133,3 = 10 660 Pa ≈ 10,7 kPa.", en: "1 mm Hg = 133.3 Pa. 120 · 133.3 = 16 000 Pa = 16.0 kPa; 80 · 133.3 = 10 660 Pa ≈ 10.7 kPa.", ru: "1 мм рт. ст. = 133,3 Па. 120 · 133,3 = 16 000 Па = 16,0 кПа; 80 · 133,3 = 10 660 Па ≈ 10,7 кПа." },
        ],
        ans: { uz: "16,0/10,7 kPa", en: "16.0/10.7 kPa", ru: "16,0/10,7 кПа" },
      },
    ],
    tips: [
      { uz: "Natijada xatolikni 1–2 qiymatli raqamgacha yaxlitlang, o‘rtachani esa xatolik bilan bir xil xonagacha yozing: 0,828 ± 0,024 emas, 0,83 ± 0,02.", en: "Round the error to 1–2 significant figures and write the mean to the same decimal place: not 0.828 ± 0.024 but 0.83 ± 0.02.", ru: "Округляйте погрешность до 1–2 значащих цифр, а среднее — до того же разряда: не 0,828 ± 0,024, а 0,83 ± 0,02." },
      { uz: "Darajali kattalikning nisbiy xatoligi daraja ko‘rsatkichiga ko‘paytiriladi: Puazeyl formulasida R⁴ uchun ε_R to‘rt marta kattalashadi.", en: "For a power the relative error is multiplied by the exponent: in Poiseuille's formula R⁴ multiplies ε_R by four.", ru: "Относительная погрешность степени умножается на показатель: в формуле Пуазейля R⁴ увеличивает ε_R в четыре раза." },
      { uz: "Kam o‘lchashda Styudent koeffitsiyentini unutmang: n = 3 da t = 4,30.", en: "Do not forget Student's coefficient for few measurements: t = 4.30 for n = 3.", ru: "Не забывайте коэффициент Стьюдента при малом числе измерений: при n = 3 t = 4,30." },
    ],
    tasks: [
      { q: { uz: "Tana harorati 36,6; 36,8; 36,7; 36,6; 36,8 °C. Natijani P = 0,95 bilan yozing.", en: "Body temperature readings: 36.6, 36.8, 36.7, 36.6, 36.8 °C. Write the result with P = 0.95.", ru: "Температура тела: 36,6; 36,8; 36,7; 36,6; 36,8 °C. Запишите результат с P = 0,95." }, ans: { uz: "(36,7 ± 0,1) °C", en: "(36.7 ± 0.1) °C", ru: "(36,7 ± 0,1) °C" } },
      { q: { uz: "37 °C ni kelvinda ifodalang.", en: "Express 37 °C in kelvins.", ru: "Выразите 37 °C в кельвинах." }, ans: { uz: "310 K", en: "310 K", ru: "310 К" } },
      { q: { uz: "Silindr hajmi V = πd²h/4; d = (2,00 ± 0,01) cm, h = (5,0 ± 0,1) cm. Nisbiy xatolik qancha?", en: "Cylinder volume V = πd²h/4; d = (2.00 ± 0.01) cm, h = (5.0 ± 0.1) cm. What is the relative error?", ru: "Объём цилиндра V = πd²h/4; d = (2,00 ± 0,01) см, h = (5,0 ± 0,1) см. Какова относительная погрешность?" }, ans: { uz: "3 %", en: "3 %", ru: "3 %" } },
      { q: { uz: "Tanaga sutkada 2500 kkal energiya kerak. Buni MJ va o‘rtacha quvvatda (W) ifodalang.", en: "A body needs 2500 kcal per day. Express this in MJ and as an average power in W.", ru: "Организму нужно 2500 ккал в сутки. Выразите это в МДж и в средней мощности (Вт)." }, ans: { uz: "≈ 10,5 MJ; ≈ 121 W", en: "≈ 10.5 MJ; ≈ 121 W", ru: "≈ 10,5 МДж; ≈ 121 Вт" } },
    ],
  });

  /* 2. Akustika, tovush va eshitish a’zolari, eshitish chegarasi */
  B.am("A02", {
    title: { uz: "Akustika: tovush va eshitish a’zolari, eshitish chegarasini aniqlash", en: "Acoustics: sound and the hearing organ, determining the threshold of hearing", ru: "Акустика: звук и органы слуха, определение порога слышимости" },
    kind: h4, lectures: [lec(2)], source: src(2),
    aim: { uz: "Tovushning obyektiv va subyektiv tavsiflarini bog‘lashni, detsibel shkalasida hisoblashni va audiogramma tuzishni o‘rganish.", en: "Learn to relate the objective and subjective characteristics of sound, calculate on the decibel scale and build an audiogram.", ru: "Научиться связывать объективные и субъективные характеристики звука, вычислять в шкале децибел и строить аудиограмму." },
    theory: [
      { uz: "Tovush intensivligi I (W/m²) — obyektiv kattalik. Uning darajasi L = 10 lg(I/I₀) dB bilan o‘lchanadi, bunda I₀ = 10⁻¹² W/m² — 1 kHz dagi eshitish chegarasi. Bosim bo‘yicha L = 20 lg(p/p₀), p₀ = 20 µPa.", en: "Sound intensity I (W/m²) is an objective quantity. Its level is L = 10 lg(I/I₀) dB, where I₀ = 10⁻¹² W/m² is the threshold of hearing at 1 kHz. In terms of pressure L = 20 lg(p/p₀) with p₀ = 20 µPa.", ru: "Интенсивность звука I (Вт/м²) — объективная величина. Её уровень L = 10 lg(I/I₀) дБ, где I₀ = 10⁻¹² Вт/м² — порог слышимости при 1 кГц. Через давление L = 20 lg(p/p₀), p₀ = 20 мкПа." },
      { uz: "Eshitish chegarasi chastotaga bog‘liq; audiometr turli chastotalarda bemor eshita boshlagan eng kichik darajani aniqlaydi. Audiogrammada chegaraning me’yordan oshishi (dB) eshitish yo‘qotilishini ko‘rsatadi: 0–25 dB me’yor, 26–40 dB yengil, 41–55 dB o‘rtacha daraja.", en: "The threshold depends on frequency; an audiometer finds the lowest level the patient begins to hear at each frequency. On an audiogram the excess over normal (dB) shows hearing loss: 0–25 dB normal, 26–40 dB mild, 41–55 dB moderate.", ru: "Порог зависит от частоты; аудиометр находит наименьший уровень, который пациент начинает слышать на каждой частоте. На аудиограмме превышение порога над нормой (дБ) показывает потерю слуха: 0–25 дБ норма, 26–40 дБ лёгкая, 41–55 дБ средняя степень." },
      { uz: "Ultratovush tashxisida chuqurlik d = vt/2 bilan topiladi (v = 1540 m/s), chegaradan qaytish ulushi esa akustik impedanslar bilan aniqlanadi.", en: "In ultrasound diagnostics depth is d = vt/2 (v = 1540 m/s), and the reflected fraction at a boundary is set by the acoustic impedances.", ru: "В ультразвуковой диагностике глубина d = vt/2 (v = 1540 м/с), а доля отражения на границе определяется акустическими импедансами." },
    ],
    formulas: [
      { f: "L=10\\lg\\dfrac{I}{I_0}=20\\lg\\dfrac{p}{p_0}", note: { uz: "intensivlik darajasi, dB", en: "intensity level, dB", ru: "уровень интенсивности, дБ" } },
      { f: "I=\\dfrac{p^{2}}{\\rho v},\\qquad I=\\dfrac{P}{4\\pi r^{2}}", note: { uz: "intensivlik (p — samarali bosim) va nuqtaviy manba", en: "intensity (p is the effective pressure) and a point source", ru: "интенсивность (p — эффективное давление) и точечный источник" } },
      { f: "L_{\\Sigma}=10\\lg\\sum_i 10^{L_i/10}", note: { uz: "bir nechta manba darajalarini qo‘shish", en: "adding levels of several sources", ru: "сложение уровней нескольких источников" } },
      { f: "R=\\left(\\dfrac{Z_2-Z_1}{Z_2+Z_1}\\right)^{2},\\qquad d=\\dfrac{vt}{2}", note: { uz: "qaytish koeffitsiyenti va exo-chuqurlik", en: "reflection coefficient and echo depth", ru: "коэффициент отражения и глубина по эху" } },
    ],
    examples: [
      { q: { uz: "Intensivligi 10⁻⁶ W/m² bo‘lgan tovushning darajasi qancha?", en: "What is the level of a sound with intensity 10⁻⁶ W/m²?", ru: "Каков уровень звука интенсивностью 10⁻⁶ Вт/м²?" },
        sol: [{ uz: "L = 10 lg(10⁻⁶/10⁻¹²) = 10 lg 10⁶ = 60 dB.", en: "L = 10 lg(10⁻⁶/10⁻¹²) = 10 lg 10⁶ = 60 dB.", ru: "L = 10 lg(10⁻⁶/10⁻¹²) = 10 lg 10⁶ = 60 дБ." }],
        ans: { uz: "60 dB (oddiy suhbat)", en: "60 dB (normal conversation)", ru: "60 дБ (обычный разговор)" } },
      { q: { uz: "Ikki bir xil manba har biri 60 dB beradi. Birga qancha?", en: "Two identical sources give 60 dB each. What do they give together?", ru: "Два одинаковых источника дают по 60 дБ. Сколько вместе?" },
        sol: [{ uz: "Intensivliklar qo‘shiladi: I = 2I₁. L = 60 + 10 lg 2 = 60 + 3 = 63 dB.", en: "Intensities add: I = 2I₁. L = 60 + 10 lg 2 = 60 + 3 = 63 dB.", ru: "Складываются интенсивности: I = 2I₁. L = 60 + 10 lg 2 = 60 + 3 = 63 дБ." }],
        ans: { uz: "63 dB (120 emas!)", en: "63 dB (not 120!)", ru: "63 дБ (а не 120!)" } },
      { q: { uz: "Bemorning 1 kHz dagi chegarasi 35 dB. Uning eshitishi uchun intensivlik me’yordan necha marta katta bo‘lishi kerak?", en: "A patient's threshold at 1 kHz is 35 dB. How many times greater than normal must the intensity be for them to hear it?", ru: "Порог пациента на 1 кГц равен 35 дБ. Во сколько раз интенсивность должна превышать норму, чтобы он услышал звук?" },
        sol: [{ uz: "I/I₀ = 10^(35/10) = 10^3,5 ≈ 3,2·10³.", en: "I/I₀ = 10^(35/10) = 10^3.5 ≈ 3.2·10³.", ru: "I/I₀ = 10^(35/10) = 10^3,5 ≈ 3,2·10³." }, { uz: "Bu yengil darajadagi eshitish pasayishi (26–40 dB).", en: "This is mild hearing loss (26–40 dB).", ru: "Это лёгкая степень тугоухости (26–40 дБ)." }],
        ans: { uz: "≈ 3200 marta", en: "≈ 3200 times", ru: "≈ в 3200 раз" } },
      { q: { uz: "Ultratovush exosi 65 µs dan keyin qaytdi. Chegara qanday chuqurlikda?", en: "An ultrasound echo returns after 65 µs. How deep is the boundary?", ru: "Ультразвуковое эхо вернулось через 65 мкс. На какой глубине граница?" },
        sol: [{ uz: "d = vt/2 = 1540 · 65·10⁻⁶ / 2 = 0,050 m.", en: "d = vt/2 = 1540 · 65·10⁻⁶ / 2 = 0.050 m.", ru: "d = vt/2 = 1540 · 65·10⁻⁶ / 2 = 0,050 м." }],
        ans: { uz: "5,0 cm", en: "5.0 cm", ru: "5,0 см" } },
    ],
    tips: [
      { uz: "Detsibellar qo‘shilmaydi — avval intensivliklarga o‘ting, ularni qo‘shing, keyin yana dB ga qayting.", en: "Decibels do not add: convert to intensities, add them, then return to dB.", ru: "Децибелы не складываются: перейдите к интенсивностям, сложите их и вернитесь к дБ." },
      { uz: "+10 dB — intensivlik 10 marta, +20 dB — 100 marta, +3 dB — 2 marta ortadi.", en: "+10 dB means 10 times the intensity, +20 dB means 100 times, +3 dB means twice.", ru: "+10 дБ — интенсивность в 10 раз больше, +20 дБ — в 100 раз, +3 дБ — в 2 раза." },
      { uz: "Exo-chuqurlik formulasida 2 ga bo‘lishni unutmang: tovush borib-qaytadi.", en: "Remember to divide by 2 in the echo-depth formula: sound travels there and back.", ru: "Не забывайте делить на 2 в формуле глубины: звук проходит путь туда и обратно." },
    ],
    tasks: [
      { q: { uz: "90 dB darajali shovqin intensivligini toping.", en: "Find the intensity of 90 dB noise.", ru: "Найдите интенсивность шума уровнем 90 дБ." }, ans: { uz: "10⁻³ W/m²", en: "10⁻³ W/m²", ru: "10⁻³ Вт/м²" } },
      { q: { uz: "1 m da 80 dB. Nuqtaviy manbadan 10 m da daraja qancha?", en: "At 1 m the level is 80 dB. What is it 10 m from the point source?", ru: "На расстоянии 1 м уровень 80 дБ. Каков он в 10 м от точечного источника?" }, ans: { uz: "60 dB", en: "60 dB", ru: "60 дБ" } },
      { q: { uz: "3 MHz ultratovushning yumshoq to‘qimadagi to‘lqin uzunligi qancha?", en: "What is the wavelength of 3 MHz ultrasound in soft tissue?", ru: "Какова длина волны ультразвука 3 МГц в мягкой ткани?" }, ans: { uz: "≈ 0,51 mm", en: "≈ 0.51 mm", ru: "≈ 0,51 мм" } },
      { q: { uz: "Yumshoq to‘qima (Z = 1,63·10⁶) va suyak (Z = 7,0·10⁶) chegarasida qaytish koeffitsiyenti qancha?", en: "What is the reflection coefficient at a soft tissue (Z = 1.63·10⁶) – bone (Z = 7.0·10⁶) boundary?", ru: "Каков коэффициент отражения на границе мягкая ткань (Z = 1,63·10⁶) – кость (Z = 7,0·10⁶)?" }, ans: { uz: "≈ 0,39", en: "≈ 0.39", ru: "≈ 0,39" } },
    ],
  });

  /* 3. Biologik suyuqliklarning qovushqoqligi */
  B.am("A03", {
    title: { uz: "Biologik suyuqliklarning qovushqoqligi va uning tibbiyotdagi ahamiyati", en: "Viscosity of biological fluids and its importance in medicine", ru: "Вязкость биологических жидкостей и её значение в медицине" },
    kind: h4, lectures: [lec(3)], source: src(3),
    aim: { uz: "Nyuton va Puazeyl qonunlarini qo‘llashni, nisbiy qovushqoqlikni hisoblashni va qon qovushqoqligining diagnostik ahamiyatini tushunishni o‘rganish.", en: "Learn to apply the laws of Newton and Poiseuille, calculate relative viscosity and understand the diagnostic value of blood viscosity.", ru: "Научиться применять законы Ньютона и Пуазейля, вычислять относительную вязкость и понимать диагностическое значение вязкости крови." },
    theory: [
      { uz: "Qovushqoqlik — suyuqlik qatlamlari orasidagi ichki ishqalanish: F = ηS·dv/dx. Nyuton suyuqliklarida η o‘zgarmas; qon esa nonyuton suyuqlik — sekin oqimda eritrotsitlar agregatlanib, η ortadi.", en: "Viscosity is internal friction between fluid layers: F = ηS·dv/dx. In Newtonian fluids η is constant; blood is non-Newtonian, and in slow flow red cells aggregate and η rises.", ru: "Вязкость — внутреннее трение между слоями жидкости: F = ηS·dv/dx. У ньютоновских жидкостей η постоянна; кровь — неньютоновская жидкость, при медленном течении эритроциты агрегируют и η растёт." },
      { uz: "**Kapillyar viskozimetr** (Ostvald) Puazeyl qonuniga asoslangan: bir xil hajm bir xil kapillyardan oqib o‘tish vaqti η/ρ ga proporsional. Shuning uchun etalon suyuqlik (suv) bilan solishtirib, nisbiy qovushqoqlik topiladi. Klinikada Gess viskozimetri qonning suvga nisbatan qovushqoqligini o‘lchaydi.", en: "The **capillary viscometer** (Ostwald) relies on Poiseuille's law: the time for a fixed volume to flow through the same capillary is proportional to η/ρ. Comparing with a reference liquid (water) gives the relative viscosity. In the clinic the Hess viscometer measures blood viscosity relative to water.", ru: "**Капиллярный вискозиметр** (Оствальда) основан на законе Пуазейля: время истечения одного и того же объёма через один капилляр пропорционально η/ρ. Сравнивая с эталонной жидкостью (водой), находят относительную вязкость. В клинике вискозиметр Гесса измеряет вязкость крови относительно воды." },
      { uz: "Qon qovushqoqligi me’yorda ≈ 4–5 mPa·s. Politsitemiya va suvsizlanishda u ortadi (tromb xavfi, yurak yuklamasi), kamqonlikda kamayadi (turbulentlik, yurak shovqinlari).", en: "Normal blood viscosity is ≈ 4–5 mPa·s. It rises in polycythaemia and dehydration (risk of thrombosis, load on the heart) and falls in anaemia (turbulence, heart murmurs).", ru: "Вязкость крови в норме ≈ 4–5 мПа·с. Она повышается при полицитемии и обезвоживании (риск тромбоза, нагрузка на сердце) и понижается при анемии (турбулентность, шумы)." },
    ],
    formulas: [
      { f: "F=\\eta\\,S\\,\\dfrac{dv}{dx}", note: { uz: "Nyuton formulasi", en: "Newton's formula", ru: "формула Ньютона" } },
      { f: "Q=\\dfrac{\\pi R^{4}\\Delta p}{8\\eta l},\\qquad X=\\dfrac{8\\eta l}{\\pi R^{4}}", note: { uz: "Puazeyl qonuni va gidravlik qarshilik", en: "Poiseuille's law and hydraulic resistance", ru: "закон Пуазейля и гидравлическое сопротивление" } },
      { f: "\\eta=\\eta_0\\,\\dfrac{\\rho\\,t}{\\rho_0\\,t_0}", note: { uz: "Ostvald viskozimetri: nisbiy usul", en: "Ostwald viscometer: relative method", ru: "вискозиметр Оствальда: относительный метод" } },
      { f: "Re=\\dfrac{\\rho v d}{\\eta}", note: { uz: "Reynolds soni; Re_kr ≈ 2000", en: "Reynolds number; Re_cr ≈ 2000", ru: "число Рейнольдса; Re_кр ≈ 2000" } },
    ],
    examples: [
      { q: { uz: "Ostvald viskozimetrida suv 40 s da (η₀ = 1,0 mPa·s, ρ₀ = 1000 kg/m³), eritma 52 s da oqib o‘tdi (ρ = 1030 kg/m³). Eritma qovushqoqligi qancha?", en: "In an Ostwald viscometer water flows in 40 s (η₀ = 1.0 mPa·s, ρ₀ = 1000 kg/m³) and a solution in 52 s (ρ = 1030 kg/m³). What is the solution's viscosity?", ru: "В вискозиметре Оствальда вода протекает за 40 с (η₀ = 1,0 мПа·с, ρ₀ = 1000 кг/м³), раствор — за 52 с (ρ = 1030 кг/м³). Какова вязкость раствора?" },
        sol: [{ uz: "η = 1,0 · (1030 · 52)/(1000 · 40) = 1,34 mPa·s.", en: "η = 1.0 · (1030 · 52)/(1000 · 40) = 1.34 mPa·s.", ru: "η = 1,0 · (1030 · 52)/(1000 · 40) = 1,34 мПа·с." }],
        ans: { uz: "≈ 1,34 mPa·s", en: "≈ 1.34 mPa·s", ru: "≈ 1,34 мПа·с" } },
      { q: { uz: "Ichki radiusi 0,2 mm, uzunligi 3 cm igna orqali suv (η = 1 mPa·s) 10 kPa bosim farqi bilan yuborilmoqda. Hajmiy oqim qancha?", en: "Water (η = 1 mPa·s) is pushed through a needle of inner radius 0.2 mm and length 3 cm with a pressure difference of 10 kPa. What is the flow rate?", ru: "Вода (η = 1 мПа·с) проталкивается через иглу внутренним радиусом 0,2 мм и длиной 3 см при разности давлений 10 кПа. Каков объёмный расход?" },
        sol: [{ uz: "R⁴ = (2·10⁻⁴)⁴ = 1,6·10⁻¹⁵ m⁴.", en: "R⁴ = (2·10⁻⁴)⁴ = 1.6·10⁻¹⁵ m⁴.", ru: "R⁴ = (2·10⁻⁴)⁴ = 1,6·10⁻¹⁵ м⁴." }, { uz: "Q = π · 1,6·10⁻¹⁵ · 10⁴ / (8 · 10⁻³ · 0,03) = 2,1·10⁻⁷ m³/s.", en: "Q = π · 1.6·10⁻¹⁵ · 10⁴ / (8 · 10⁻³ · 0.03) = 2.1·10⁻⁷ m³/s.", ru: "Q = π · 1,6·10⁻¹⁵ · 10⁴ / (8 · 10⁻³ · 0,03) = 2,1·10⁻⁷ м³/с." }],
        ans: { uz: "≈ 0,21 mL/s", en: "≈ 0.21 mL/s", ru: "≈ 0,21 мл/с" } },
      { q: { uz: "Aortada qon oqimi laminarmi? ρ = 1050 kg/m³, o‘rtacha v = 0,3 m/s, d = 2,5 cm, η = 4,5 mPa·s.", en: "Is blood flow in the aorta laminar? ρ = 1050 kg/m³, mean v = 0.3 m/s, d = 2.5 cm, η = 4.5 mPa·s.", ru: "Ламинарно ли течение крови в аорте? ρ = 1050 кг/м³, средняя v = 0,3 м/с, d = 2,5 см, η = 4,5 мПа·с." },
        sol: [{ uz: "Re = 1050 · 0,3 · 0,025 / 0,0045 ≈ 1750 < 2000.", en: "Re = 1050 · 0.3 · 0.025 / 0.0045 ≈ 1750 < 2000.", ru: "Re = 1050 · 0,3 · 0,025 / 0,0045 ≈ 1750 < 2000." }, { uz: "O‘rtacha tezlikda laminar, ammo sistola cho‘qqisida (v ≈ 1 m/s) chegaraga yetadi.", en: "Laminar at the mean velocity, but at peak systole (v ≈ 1 m/s) it reaches the limit.", ru: "При средней скорости ламинарно, но на пике систолы (v ≈ 1 м/с) достигает предела." }],
        ans: { uz: "Re ≈ 1750 — laminar", en: "Re ≈ 1750: laminar", ru: "Re ≈ 1750 — ламинарное" } },
    ],
    tips: [
      { uz: "Puazeyl formulasida radiusni metrda olib, to‘rtinchi darajaga ko‘tarishda xato qilmang: 0,2 mm = 2·10⁻⁴ m, R⁴ = 1,6·10⁻¹⁵ m⁴.", en: "In Poiseuille's formula take the radius in metres and be careful with the fourth power: 0.2 mm = 2·10⁻⁴ m, R⁴ = 1.6·10⁻¹⁵ m⁴.", ru: "В формуле Пуазейля берите радиус в метрах и аккуратно возводите в четвёртую степень: 0,2 мм = 2·10⁻⁴ м, R⁴ = 1,6·10⁻¹⁵ м⁴." },
      { uz: "1 mPa·s = 10⁻³ Pa·s = 1 sP (santipuaz).", en: "1 mPa·s = 10⁻³ Pa·s = 1 cP (centipoise).", ru: "1 мПа·с = 10⁻³ Па·с = 1 сП (сантипуаз)." },
      { uz: "Viskozimetrni o‘lchashlar orasida yaxshi yuving va harorat bir xil bo‘lsin: η haroratga kuchli bog‘liq.", en: "Rinse the viscometer between measurements and keep the temperature constant: η depends strongly on temperature.", ru: "Тщательно промывайте вискозиметр между измерениями и поддерживайте одну температуру: η сильно зависит от температуры." },
    ],
    tasks: [
      { q: { uz: "Gess viskozimetrida suv 5 bo‘lim, qon 1 bo‘lim siljidi. Qonning nisbiy qovushqoqligi?", en: "In a Hess viscometer water moves 5 divisions while blood moves 1. What is blood's relative viscosity?", ru: "В вискозиметре Гесса вода прошла 5 делений, кровь — 1. Какова относительная вязкость крови?" }, ans: { uz: "5", en: "5", ru: "5" } },
      { q: { uz: "Tomir radiusi 2 marta kamaysa, oqim (Δp o‘zgarmas) necha marta kamayadi?", en: "If a vessel radius halves at constant Δp, by what factor does the flow fall?", ru: "Во сколько раз уменьшится расход при уменьшении радиуса сосуда вдвое (Δp постоянно)?" }, ans: { uz: "16 marta", en: "16 times", ru: "в 16 раз" } },
      { q: { uz: "S = 100 cm² plastinka 1 mm qatlamli qon (η = 4 mPa·s) ustida 0,1 m/s tezlikda siljiydi. Ishqalanish kuchi?", en: "A plate of S = 100 cm² slides at 0.1 m/s over a 1 mm layer of blood (η = 4 mPa·s). What is the friction force?", ru: "Пластина S = 100 см² движется со скоростью 0,1 м/с по слою крови 1 мм (η = 4 мПа·с). Какова сила трения?" }, ans: { uz: "4·10⁻⁴ N", en: "4·10⁻⁴ N", ru: "4·10⁻⁴ Н" } },
      { q: { uz: "Qarshiligi X bo‘lgan ikkita bir xil tomir parallel ulangan. Umumiy qarshilik?", en: "Two identical vessels of resistance X are connected in parallel. What is the total resistance?", ru: "Два одинаковых сосуда сопротивлением X соединены параллельно. Каково общее сопротивление?" }, ans: { uz: "X/2", en: "X/2", ru: "X/2" } },
    ],
  });

  /* 4. Stoks usuli */
  B.am("A04", {
    title: { uz: "Suyuqlik qovushqoqligini Stoks usuli bilan aniqlash", en: "Determining viscosity by the Stokes method", ru: "Определение вязкости жидкости методом Стокса" },
    kind: h4, lectures: [lec(3)], source: src(4),
    aim: { uz: "Qovushoq muhitda sharchaning tekis tushishini tahlil qilish, Stoks kuchi orqali qovushqoqlikni hisoblash va eritrotsitlar cho‘kish tezligi (ECHT) bilan bog‘lash.", en: "Analyse the steady fall of a ball in a viscous medium, calculate viscosity via the Stokes force and connect it with the erythrocyte sedimentation rate (ESR).", ru: "Проанализировать равномерное падение шарика в вязкой среде, вычислить вязкость через силу Стокса и связать это с СОЭ (скоростью оседания эритроцитов)." },
    theory: [
      { uz: "Qovushoq suyuqlikda kichik tezlik bilan harakatlanayotgan sharchaga Stoks qarshilik kuchi ta’sir qiladi: F = 6πηrv. Sharcha tushganda unga og‘irlik, Arximed va Stoks kuchlari ta’sir qiladi; tezlik ortib, kuchlar muvozanatlashgach, harakat tekis bo‘ladi.", en: "A ball moving slowly in a viscous liquid feels the Stokes drag F = 6πηrv. A falling ball is acted on by gravity, buoyancy and Stokes drag; as speed grows the forces balance and the motion becomes uniform.", ru: "На шарик, медленно движущийся в вязкой жидкости, действует сила Стокса F = 6πηrv. При падении на шарик действуют сила тяжести, сила Архимеда и сила Стокса; по мере роста скорости силы уравновешиваются и движение становится равномерным." },
      { uz: "Tekis tushish tezligini o‘lchab, η topiladi. Usul faqat Re = ρ_s v d/η ≪ 1 bo‘lganda to‘g‘ri; tezlik idish markazida, belgilar orasida o‘lchanadi.", en: "Measuring the terminal speed gives η. The method is valid only for Re = ρ_l v d/η ≪ 1; the speed is measured in the middle of the vessel between marks.", ru: "Измерив скорость равномерного падения, находят η. Метод справедлив лишь при Re = ρж v d/η ≪ 1; скорость измеряют в середине сосуда между метками." },
      { uz: "ECHT (СОЭ) — eritrotsitlarning plazmada cho‘kishi; u ham Stoks qonuniga bo‘ysunadi va v ∝ r². Yallig‘lanishda eritrotsitlar agregatlanadi, samarali radius ortadi va ECHT keskin ko‘payadi.", en: "ESR is the sedimentation of red cells in plasma; it also obeys Stokes' law, so v ∝ r². In inflammation red cells aggregate, the effective radius grows and ESR rises sharply.", ru: "СОЭ — оседание эритроцитов в плазме; оно тоже подчиняется закону Стокса, v ∝ r². При воспалении эритроциты агрегируют, эффективный радиус растёт и СОЭ резко увеличивается." },
    ],
    formulas: [
      { f: "F_{S}=6\\pi\\eta r v", note: { uz: "Stoks kuchi", en: "Stokes drag", ru: "сила Стокса" } },
      { f: "\\tfrac43\\pi r^{3}\\rho g=\\tfrac43\\pi r^{3}\\rho_s g+6\\pi\\eta r v", note: { uz: "tekis tushish sharti", en: "condition for uniform fall", ru: "условие равномерного падения" } },
      { f: "\\eta=\\dfrac{2r^{2}g(\\rho-\\rho_s)}{9v},\\qquad v=\\dfrac{l}{t}", note: { uz: "ishchi formula", en: "working formula", ru: "рабочая формула" } },
    ],
    examples: [
      { q: { uz: "Diametri 2 mm qo‘rg‘oshin sharcha (ρ = 11 300 kg/m³) glitserinda (ρ_s = 1260 kg/m³) 10 cm ni 6,8 s da o‘tdi. η = ?", en: "A lead ball of diameter 2 mm (ρ = 11 300 kg/m³) falls 10 cm through glycerol (ρ_l = 1260 kg/m³) in 6.8 s. Find η.", ru: "Свинцовый шарик диаметром 2 мм (ρ = 11 300 кг/м³) проходит в глицерине (ρж = 1260 кг/м³) 10 см за 6,8 с. Найдите η." },
        sol: [{ uz: "v = 0,10/6,8 = 0,0147 m/s; r = 1·10⁻³ m.", en: "v = 0.10/6.8 = 0.0147 m/s; r = 1·10⁻³ m.", ru: "v = 0,10/6,8 = 0,0147 м/с; r = 1·10⁻³ м." }, { uz: "η = 2 · 10⁻⁶ · 9,81 · 10 040 / (9 · 0,0147) = 1,49 Pa·s.", en: "η = 2 · 10⁻⁶ · 9.81 · 10 040 / (9 · 0.0147) = 1.49 Pa·s.", ru: "η = 2 · 10⁻⁶ · 9,81 · 10 040 / (9 · 0,0147) = 1,49 Па·с." }, { uz: "Tekshiruv: Re = 1260 · 0,0147 · 0,002/1,49 ≈ 0,025 ≪ 1 — usul to‘g‘ri.", en: "Check: Re = 1260 · 0.0147 · 0.002/1.49 ≈ 0.025 ≪ 1, so the method is valid.", ru: "Проверка: Re = 1260 · 0,0147 · 0,002/1,49 ≈ 0,025 ≪ 1 — метод применим." }],
        ans: { uz: "η ≈ 1,5 Pa·s", en: "η ≈ 1.5 Pa·s", ru: "η ≈ 1,5 Па·с" } },
      { q: { uz: "Eritrotsitni radiusi 4 µm sharcha deb (ρ = 1100 kg/m³) plazmada (ρ_s = 1030 kg/m³, η = 1,2 mPa·s) cho‘kish tezligini mm/soat da toping.", en: "Treat a red cell as a sphere of radius 4 µm (ρ = 1100 kg/m³) in plasma (ρ_l = 1030 kg/m³, η = 1.2 mPa·s). Find its settling speed in mm/h.", ru: "Считая эритроцит шариком радиусом 4 мкм (ρ = 1100 кг/м³) в плазме (ρж = 1030 кг/м³, η = 1,2 мПа·с), найдите скорость оседания в мм/ч." },
        sol: [{ uz: "v = 2 · (4·10⁻⁶)² · 9,81 · 70 / (9 · 1,2·10⁻³) = 2,0·10⁻⁶ m/s.", en: "v = 2 · (4·10⁻⁶)² · 9.81 · 70 / (9 · 1.2·10⁻³) = 2.0·10⁻⁶ m/s.", ru: "v = 2 · (4·10⁻⁶)² · 9,81 · 70 / (9 · 1,2·10⁻³) = 2,0·10⁻⁶ м/с." }, { uz: "Bir soatda: 2,0·10⁻⁶ · 3600 = 7,3·10⁻³ m.", en: "In one hour: 2.0·10⁻⁶ · 3600 = 7.3·10⁻³ m.", ru: "За час: 2,0·10⁻⁶ · 3600 = 7,3·10⁻³ м." }],
        ans: { uz: "≈ 7 mm/soat — me’yordagi ECHT oralig‘ida", en: "≈ 7 mm/h, within the normal ESR range", ru: "≈ 7 мм/ч — в пределах нормы СОЭ" } },
    ],
    tips: [
      { uz: "Vaqtni yuqori belgi sharcha tezligi barqarorlashgandan keyin qo‘yilgan joydan o‘lchang.", en: "Start timing at a top mark placed where the ball has already reached steady speed.", ru: "Начинайте отсчёт времени с верхней метки, где скорость шарика уже установилась." },
      { uz: "Sharcha idish devoriga yaqin tushsa, qarshilik ortadi — uni o‘q bo‘ylab tushiring.", en: "A ball falling close to the wall feels extra drag, so drop it along the axis.", ru: "Шарик у стенки испытывает дополнительное сопротивление — опускайте его по оси сосуда." },
      { uz: "r — radius, d emas! Formulada r² bor, xato 4 marta xatolik beradi.", en: "r is the radius, not the diameter; with r² in the formula this mistake gives a factor of 4 error.", ru: "r — радиус, а не диаметр! В формуле r², ошибка даст расхождение в 4 раза." },
    ],
    tasks: [
      { q: { uz: "Po‘lat sharcha (r = 1,5 mm, ρ = 7800 kg/m³) kanakunjut moyida (ρ_s = 960 kg/m³, η = 0,99 Pa·s) qanday tezlik bilan tushadi?", en: "At what speed does a steel ball (r = 1.5 mm, ρ = 7800 kg/m³) fall in castor oil (ρ_l = 960 kg/m³, η = 0.99 Pa·s)?", ru: "С какой скоростью падает стальной шарик (r = 1,5 мм, ρ = 7800 кг/м³) в касторовом масле (ρж = 960 кг/м³, η = 0,99 Па·с)?" }, ans: { uz: "≈ 3,4 cm/s", en: "≈ 3.4 cm/s", ru: "≈ 3,4 см/с" } },
      { q: { uz: "Sharcha radiusi 2 marta ortsa, tekis tushish tezligi necha marta ortadi?", en: "If the ball radius doubles, by what factor does the terminal speed grow?", ru: "Во сколько раз возрастёт скорость равномерного падения при увеличении радиуса шарика вдвое?" }, ans: { uz: "4 marta", en: "4 times", ru: "в 4 раза" } },
      { q: { uz: "r = 1 mm sharcha η = 1 Pa·s suyuqlikda 1 cm/s tezlikda harakatlanmoqda. Stoks kuchi?", en: "A ball of r = 1 mm moves at 1 cm/s in a liquid with η = 1 Pa·s. Find the Stokes force.", ru: "Шарик r = 1 мм движется со скоростью 1 см/с в жидкости с η = 1 Па·с. Найдите силу Стокса." }, ans: { uz: "≈ 1,9·10⁻⁴ N", en: "≈ 1.9·10⁻⁴ N", ru: "≈ 1,9·10⁻⁴ Н" } },
      { q: { uz: "Agregatlar samarali radiusi bitta eritrotsitnikidan 3 marta katta. ECHT necha marta ortadi?", en: "Aggregates have an effective radius 3 times that of a single red cell. By what factor does ESR increase?", ru: "Эффективный радиус агрегатов в 3 раза больше, чем у одного эритроцита. Во сколько раз возрастёт СОЭ?" }, ans: { uz: "≈ 9 marta", en: "≈ 9 times", ru: "≈ в 9 раз" } },
    ],
  });

  /* 5. Sirt tarangligi */
  B.am("A05", {
    title: { uz: "Suyuqlik sirt taranglik koeffitsiyentini tomchilarning uzilish usuli bilan aniqlash", en: "Determining surface tension by the drop-separation method", ru: "Определение коэффициента поверхностного натяжения методом отрыва капель" },
    kind: h4, lectures: [lec(1), lec(3)], source: src(5),
    aim: { uz: "Sirt taranglik hodisasini, Laplas bosimini va sirt-faol moddalarning (surfaktant) organizmdagi rolini o‘rganish; σ ni tomchi usuli bilan aniqlash.", en: "Study surface tension, Laplace pressure and the role of surfactants in the body; measure σ by the drop method.", ru: "Изучить поверхностное натяжение, давление Лапласа и роль поверхностно-активных веществ (сурфактанта) в организме; определить σ методом капель." },
    theory: [
      { uz: "Suyuqlik sirtidagi molekulalarga ichkariga yo‘nalgan natijaviy kuch ta’sir qiladi, shuning uchun sirt qisqarishga intiladi. Sirt taranglik koeffitsiyenti σ = F/l = ΔE/ΔS; suv uchun 20 °C da 72,8 mN/m.", en: "Molecules at a liquid surface feel a net inward force, so the surface tends to shrink. The surface tension coefficient σ = F/l = ΔE/ΔS; for water at 20 °C it is 72.8 mN/m.", ru: "На молекулы поверхности жидкости действует результирующая сила, направленная внутрь, поэтому поверхность стремится сократиться. Коэффициент поверхностного натяжения σ = F/l = ΔE/ΔS; для воды при 20 °C он 72,8 мН/м." },
      { uz: "Tomchi pipetka uchidan uning og‘irligi bo‘yin aylanasi bo‘ylab ta’sir qiluvchi sirt taranglik kuchiga tenglashganda uziladi: mg = σπd. Nisbiy usulda bir xil hajmdagi tomchilar soni sanaladi: σ = σ₀n₀ρ/(nρ₀).", en: "A drop breaks off a pipette tip when its weight equals the surface tension force around the neck: mg = σπd. In the relative method the number of drops in the same volume is counted: σ = σ₀n₀ρ/(nρ₀).", ru: "Капля отрывается от кончика пипетки, когда её вес сравнивается с силой поверхностного натяжения по окружности шейки: mg = σπd. В относительном методе считают число капель одного и того же объёма: σ = σ₀n₀ρ/(nρ₀)." },
      { uz: "Egri sirt ostida qo‘shimcha (Laplas) bosim bor: sferik sirt uchun Δp = 2σ/r. Alveolalardagi surfaktant σ ni kamaytirib, nafas chiqarishda ularning yopishib qolishiga yo‘l qo‘ymaydi; chala tug‘ilgan chaqaloqlarda uning yetishmasligi nafas buzilishiga olib keladi. Tomirga tushgan havo pufakchalari Laplas bosimi tufayli emboliya keltiradi.", en: "There is extra (Laplace) pressure under a curved surface: for a sphere Δp = 2σ/r. Surfactant in the alveoli lowers σ and keeps them from collapsing on exhalation; its deficiency in premature babies causes respiratory distress. Air bubbles in a vessel cause embolism because of Laplace pressure.", ru: "Под искривлённой поверхностью есть добавочное (лапласово) давление: для сферы Δp = 2σ/r. Сурфактант в альвеолах снижает σ и не даёт им спадаться на выдохе; его недостаток у недоношенных детей вызывает дыхательные расстройства. Пузырьки воздуха в сосуде вызывают эмболию из-за давления Лапласа." },
    ],
    formulas: [
      { f: "\\sigma=\\dfrac{F}{l}=\\dfrac{\\Delta E}{\\Delta S}", note: { uz: "sirt taranglik koeffitsiyenti, N/m", en: "surface tension coefficient, N/m", ru: "коэффициент поверхностного натяжения, Н/м" } },
      { f: "mg=\\sigma\\pi d\\ \\Rightarrow\\ \\sigma=\\dfrac{mg}{\\pi d}", note: { uz: "tomchining uzilish sharti", en: "condition for a drop to break off", ru: "условие отрыва капли" } },
      { f: "\\sigma=\\sigma_0\\,\\dfrac{n_0\\,\\rho}{n\\,\\rho_0}", note: { uz: "nisbiy usul (tomchilar soni)", en: "relative method (number of drops)", ru: "относительный метод (число капель)" } },
      { f: "\\Delta p=\\dfrac{2\\sigma}{r},\\qquad h=\\dfrac{2\\sigma\\cos\\theta}{\\rho g r}", note: { uz: "Laplas bosimi va kapillyar ko‘tarilish (Jyuren)", en: "Laplace pressure and capillary rise (Jurin)", ru: "давление Лапласа и капиллярный подъём (Жюрен)" } },
    ],
    examples: [
      { q: { uz: "Pipetka uchi diametri 2,0 mm. 50 ta suv tomchisi massasi 2,30 g. σ = ?", en: "The pipette tip diameter is 2.0 mm. 50 drops of water weigh 2.30 g. Find σ.", ru: "Диаметр кончика пипетки 2,0 мм. Масса 50 капель воды 2,30 г. Найдите σ." },
        sol: [{ uz: "Bitta tomchi: m = 2,30/50 = 0,046 g = 4,6·10⁻⁵ kg.", en: "One drop: m = 2.30/50 = 0.046 g = 4.6·10⁻⁵ kg.", ru: "Одна капля: m = 2,30/50 = 0,046 г = 4,6·10⁻⁵ кг." }, { uz: "σ = 4,6·10⁻⁵ · 9,81 / (π · 2·10⁻³) = 0,072 N/m.", en: "σ = 4.6·10⁻⁵ · 9.81 / (π · 2·10⁻³) = 0.072 N/m.", ru: "σ = 4,6·10⁻⁵ · 9,81 / (π · 2·10⁻³) = 0,072 Н/м." }],
        ans: { uz: "≈ 72 mN/m", en: "≈ 72 mN/m", ru: "≈ 72 мН/м" } },
      { q: { uz: "Bir xil hajmda suvdan 50 ta, eritmadan 62 ta tomchi chiqdi (zichliklar teng). σ₀ = 72,8 mN/m. Eritma σ si?", en: "The same volume gave 50 drops of water and 62 drops of solution (equal densities). σ₀ = 72.8 mN/m. Find the solution's σ.", ru: "Из одного объёма получилось 50 капель воды и 62 капли раствора (плотности равны). σ₀ = 72,8 мН/м. Найдите σ раствора." },
        sol: [{ uz: "σ = 72,8 · 50/62 = 58,7 mN/m — eritmada sirt-faol modda bor.", en: "σ = 72.8 · 50/62 = 58.7 mN/m: the solution contains a surfactant.", ru: "σ = 72,8 · 50/62 = 58,7 мН/м — в растворе есть ПАВ." }],
        ans: { uz: "≈ 59 mN/m", en: "≈ 59 mN/m", ru: "≈ 59 мН/м" } },
      { q: { uz: "Radiusi 0,1 mm alveolada surfaktantsiz (σ = 0,05 N/m) va surfaktant bilan (σ = 0,005 N/m) Laplas bosimini solishtiring.", en: "Compare the Laplace pressure in an alveolus of radius 0.1 mm without surfactant (σ = 0.05 N/m) and with it (σ = 0.005 N/m).", ru: "Сравните давление Лапласа в альвеоле радиусом 0,1 мм без сурфактанта (σ = 0,05 Н/м) и с ним (σ = 0,005 Н/м)." },
        sol: [{ uz: "Δp₁ = 2 · 0,05/10⁻⁴ = 1000 Pa ≈ 7,5 mm Hg.", en: "Δp₁ = 2 · 0.05/10⁻⁴ = 1000 Pa ≈ 7.5 mm Hg.", ru: "Δp₁ = 2 · 0,05/10⁻⁴ = 1000 Па ≈ 7,5 мм рт. ст." }, { uz: "Δp₂ = 2 · 0,005/10⁻⁴ = 100 Pa — 10 marta kam, alveola yopishmaydi.", en: "Δp₂ = 2 · 0.005/10⁻⁴ = 100 Pa, ten times less, so the alveolus does not collapse.", ru: "Δp₂ = 2 · 0,005/10⁻⁴ = 100 Па — в 10 раз меньше, альвеола не спадается." }],
        ans: { uz: "1000 Pa va 100 Pa", en: "1000 Pa and 100 Pa", ru: "1000 Па и 100 Па" } },
    ],
    tips: [
      { uz: "Tomchilar sekin, bir tekisda tushsin — tez oqimda tomchi massasi kattalashadi.", en: "Let drops form slowly and evenly; with fast flow the drop mass increases.", ru: "Капли должны падать медленно и равномерно — при быстром истечении масса капли увеличивается." },
      { uz: "Pipetka uchi toza va yog‘sizlangan bo‘lishi shart: yog‘ izlari σ ni kamaytiradi.", en: "The pipette tip must be clean and degreased: traces of grease lower σ.", ru: "Кончик пипетки должен быть чистым и обезжиренным: следы жира снижают σ." },
      { uz: "Harorat ortsa σ kamayadi — o‘lchash haroratini yozib qo‘ying.", en: "σ falls as temperature rises, so record the temperature.", ru: "С ростом температуры σ уменьшается — записывайте температуру измерения." },
    ],
    tasks: [
      { q: { uz: "Radiusi 0,5 mm kapillyarda suv qanchaga ko‘tariladi (σ = 0,073 N/m, to‘liq ho‘llash)?", en: "How high does water rise in a capillary of radius 0.5 mm (σ = 0.073 N/m, complete wetting)?", ru: "На какую высоту поднимется вода в капилляре радиусом 0,5 мм (σ = 0,073 Н/м, полное смачивание)?" }, ans: { uz: "≈ 3,0 cm", en: "≈ 3.0 cm", ru: "≈ 3,0 см" } },
      { q: { uz: "Uchi diametri 1 mm pipetkadan uzilgan suv tomchisi massasi (σ = 0,073 N/m)?", en: "What is the mass of a water drop breaking off a 1 mm pipette tip (σ = 0.073 N/m)?", ru: "Какова масса капли воды, отрывающейся от пипетки диаметром 1 мм (σ = 0,073 Н/м)?" }, ans: { uz: "≈ 23 mg", en: "≈ 23 mg", ru: "≈ 23 мг" } },
      { q: { uz: "Suvdan 50 ta tomchi chiqqan hajmdan sovun eritmasidan (σ = 0,030 N/m, ρ ≈ ρ₀) nechta tomchi chiqadi?", en: "A volume gives 50 drops of water. How many drops of soap solution (σ = 0.030 N/m, ρ ≈ ρ₀) does it give?", ru: "Из объёма получается 50 капель воды. Сколько капель мыльного раствора (σ = 0,030 Н/м, ρ ≈ ρ₀) получится?" }, ans: { uz: "≈ 122", en: "≈ 122", ru: "≈ 122" } },
      { q: { uz: "Qondagi radiusi 1 µm havo pufakchasidagi qo‘shimcha bosim (σ = 0,05 N/m)?", en: "What is the excess pressure in an air bubble of radius 1 µm in blood (σ = 0.05 N/m)?", ru: "Каково добавочное давление в пузырьке воздуха радиусом 1 мкм в крови (σ = 0,05 Н/м)?" }, ans: { uz: "10⁵ Pa ≈ 1 atm", en: "10⁵ Pa ≈ 1 atm", ru: "10⁵ Па ≈ 1 атм" } },
    ],
  });

  /* 6. Termodinamika qonunlari, Kleman–Dezorm */
  B.am("A06", {
    title: { uz: "Termodinamika qonunlarining tirik organizmga qo‘llanilishi. Havo uchun Cp/Cv ni Kleman–Dezorm usuli bilan aniqlash", en: "Laws of thermodynamics in living organisms. Determining Cp/Cv of air by the Clément–Desormes method", ru: "Законы термодинамики в живых организмах. Определение Cp/Cv воздуха методом Клемана–Дезорма" },
    kind: h6, lectures: [lec(4)], source: src(6),
    aim: { uz: "Birinchi va ikkinchi qonunlarni organizm energetikasiga qo‘llash, adiabatik jarayonni o‘rganish va havoning adiabata ko‘rsatkichini o‘lchash.", en: "Apply the first and second laws to the energetics of the body, study the adiabatic process and measure the adiabatic index of air.", ru: "Применить первое и второе начала к энергетике организма, изучить адиабатный процесс и измерить показатель адиабаты воздуха." },
    theory: [
      { uz: "Birinchi qonun: Q = ΔU + A. Gaz uchun issiqlik sig‘imlari nisbati γ = Cp/Cv; ikki atomli gaz (havo) uchun γ = (i + 2)/i = 7/5 = 1,40.", en: "First law: Q = ΔU + A. For a gas the ratio of heat capacities is γ = Cp/Cv; for a diatomic gas (air) γ = (i + 2)/i = 7/5 = 1.40.", ru: "Первое начало: Q = ΔU + A. Для газа отношение теплоёмкостей γ = Cp/Cv; для двухатомного газа (воздуха) γ = (i + 2)/i = 7/5 = 1,40." },
      { uz: "**Kleman–Dezorm usuli.** Ballonga havo damlanadi, harorat tenglashgach manometrda h₁ farq qayd qilinadi. Klapan qisqa ochilib yopiladi — gaz adiabatik kengayadi va soviydi. Qayta isiganida bosim ortib, h₂ farq qayd qilinadi. Shunda γ = h₁/(h₁ − h₂).", en: "**Clément–Desormes method.** Air is pumped into a flask; after temperature equalises the manometer shows h₁. The valve is opened briefly and closed: the gas expands adiabatically and cools. As it warms again the pressure rises and the manometer shows h₂. Then γ = h₁/(h₁ − h₂).", ru: "**Метод Клемана–Дезорма.** В баллон накачивают воздух; после выравнивания температуры манометр показывает h₁. Клапан кратковременно открывают и закрывают — газ адиабатно расширяется и охлаждается. При последующем нагревании давление растёт, манометр показывает h₂. Тогда γ = h₁/(h₁ − h₂)." },
      { uz: "Organizm uchun energiya balansi: oziq energiyasi = issiqlik + ish + zaxira. Energiya sarfi kislorod iste’moli bo‘yicha (≈ 20 kJ/L) topiladi. Ikkinchi qonun: issiqlik issiq jismdan sovuqqa o‘tganda umumiy entropiya ortadi.", en: "Energy balance of the body: food energy = heat + work + stores. Expenditure is found from oxygen consumption (≈ 20 kJ/L). Second law: when heat flows from a hot body to a cold one, total entropy increases.", ru: "Энергетический баланс организма: энергия пищи = теплота + работа + запас. Расход энергии находят по потреблению кислорода (≈ 20 кДж/л). Второе начало: при переходе теплоты от горячего тела к холодному общая энтропия растёт." },
    ],
    formulas: [
      { f: "\\gamma=\\dfrac{C_p}{C_v}=\\dfrac{i+2}{i},\\qquad pV^{\\gamma}=\\text{const}", note: { uz: "adiabata ko‘rsatkichi va Puasson tenglamasi", en: "adiabatic index and Poisson's equation", ru: "показатель адиабаты и уравнение Пуассона" } },
      { f: "\\gamma=\\dfrac{h_1}{h_1-h_2}", note: { uz: "Kleman–Dezorm ishchi formulasi", en: "Clément–Desormes working formula", ru: "рабочая формула Клемана–Дезорма" } },
      { f: "P=q_{O_2}\\cdot\\dfrac{V_{O_2}}{t},\\qquad q_{O_2}\\approx 20\\ \\tfrac{\\text{kJ}}{\\text{L}}", note: { uz: "bilvosita kalorimetriya", en: "indirect calorimetry", ru: "непрямая калориметрия" } },
      { f: "\\Delta S=\\dfrac{Q}{T_2}-\\dfrac{Q}{T_1}>0\\quad (T_1>T_2)", note: { uz: "issiqlik uzatishda entropiya o‘zgarishi", en: "entropy change in heat transfer", ru: "изменение энтропии при теплопередаче" } },
    ],
    examples: [
      { q: { uz: "Tajribada h₁ = 22,0 cm, h₂ = 6,2 cm. γ ni toping va nazariy qiymat bilan solishtiring.", en: "In the experiment h₁ = 22.0 cm and h₂ = 6.2 cm. Find γ and compare with theory.", ru: "В опыте h₁ = 22,0 см, h₂ = 6,2 см. Найдите γ и сравните с теорией." },
        sol: [{ uz: "γ = 22,0/(22,0 − 6,2) = 22,0/15,8 = 1,39.", en: "γ = 22.0/(22.0 − 6.2) = 22.0/15.8 = 1.39.", ru: "γ = 22,0/(22,0 − 6,2) = 22,0/15,8 = 1,39." }, { uz: "Nazariy 1,40; farq ≈ 0,6 %.", en: "Theory gives 1.40; the difference is ≈ 0.6 %.", ru: "Теория даёт 1,40; расхождение ≈ 0,6 %." }],
        ans: { uz: "γ ≈ 1,39", en: "γ ≈ 1.39", ru: "γ ≈ 1,39" } },
      { q: { uz: "Tinch holatda odam daqiqasiga 0,25 L O₂ iste’mol qiladi. Asosiy almashinuv quvvati va sutkalik sarf qancha?", en: "At rest a person consumes 0.25 L of O₂ per minute. Find the basal metabolic power and daily expenditure.", ru: "В покое человек потребляет 0,25 л O₂ в минуту. Найдите мощность основного обмена и суточный расход." },
        sol: [{ uz: "P = 0,25 · 20,2·10³ / 60 ≈ 84 W.", en: "P = 0.25 · 20.2·10³ / 60 ≈ 84 W.", ru: "P = 0,25 · 20,2·10³ / 60 ≈ 84 Вт." }, { uz: "Sutkada: 0,25 · 1440 · 20,2 ≈ 7,3·10³ kJ ≈ 1740 kkal.", en: "Per day: 0.25 · 1440 · 20.2 ≈ 7.3·10³ kJ ≈ 1740 kcal.", ru: "За сутки: 0,25 · 1440 · 20,2 ≈ 7,3·10³ кДж ≈ 1740 ккал." }],
        ans: { uz: "≈ 84 W; ≈ 7,3 MJ", en: "≈ 84 W; ≈ 7.3 MJ", ru: "≈ 84 Вт; ≈ 7,3 МДж" } },
      { q: { uz: "Bir soat davomida 300 W issiqlikni faqat bug‘lanish bilan chiqarish uchun qancha ter bug‘lanishi kerak (r = 2,4 MJ/kg)?", en: "How much sweat must evaporate to remove 300 W for one hour by evaporation alone (r = 2.4 MJ/kg)?", ru: "Сколько пота должно испариться, чтобы за час отвести 300 Вт только испарением (r = 2,4 МДж/кг)?" },
        sol: [{ uz: "Q = 300 · 3600 = 1,08·10⁶ J; m = Q/r = 1,08·10⁶/2,4·10⁶ = 0,45 kg.", en: "Q = 300 · 3600 = 1.08·10⁶ J; m = Q/r = 1.08·10⁶/2.4·10⁶ = 0.45 kg.", ru: "Q = 300 · 3600 = 1,08·10⁶ Дж; m = Q/r = 1,08·10⁶/2,4·10⁶ = 0,45 кг." }],
        ans: { uz: "≈ 0,45 kg", en: "≈ 0.45 kg", ru: "≈ 0,45 кг" } },
      { q: { uz: "100 J issiqlik tanadan (310 K) havoga (293 K) o‘tdi. Umumiy entropiya o‘zgarishi?", en: "100 J of heat flows from the body (310 K) to the air (293 K). What is the total entropy change?", ru: "100 Дж теплоты переходит от тела (310 К) к воздуху (293 К). Каково общее изменение энтропии?" },
        sol: [{ uz: "ΔS = −100/310 + 100/293 = −0,3226 + 0,3413 = +0,019 J/K.", en: "ΔS = −100/310 + 100/293 = −0.3226 + 0.3413 = +0.019 J/K.", ru: "ΔS = −100/310 + 100/293 = −0,3226 + 0,3413 = +0,019 Дж/К." }],
        ans: { uz: "+0,019 J/K > 0", en: "+0.019 J/K > 0", ru: "+0,019 Дж/К > 0" } },
    ],
    tips: [
      { uz: "Klapanni juda qisqa (≈ 1 s) oching: uzoq ochiq tursa, jarayon adiabatik bo‘lmay qoladi va γ kamayib chiqadi.", en: "Open the valve very briefly (≈ 1 s): if it stays open too long the process is no longer adiabatic and γ comes out low.", ru: "Открывайте клапан очень кратко (≈ 1 с): при долгом открытии процесс перестаёт быть адиабатным и γ получается заниженным." },
      { uz: "h₂ ni harorat to‘liq tenglashgandan keyin (2–3 daqiqa) o‘qing.", en: "Read h₂ only after the temperature has fully equalised (2–3 min).", ru: "Снимайте h₂ только после полного выравнивания температуры (2–3 мин)." },
      { uz: "Kaloriya va joul: 1 kkal = 4,19 kJ.", en: "Calories and joules: 1 kcal = 4.19 kJ.", ru: "Калории и джоули: 1 ккал = 4,19 кДж." },
    ],
    tasks: [
      { q: { uz: "h₁ = 18 cm, h₂ = 5 cm. γ = ?", en: "h₁ = 18 cm, h₂ = 5 cm. Find γ.", ru: "h₁ = 18 см, h₂ = 5 см. Найдите γ." }, ans: { uz: "≈ 1,38", en: "≈ 1.38", ru: "≈ 1,38" } },
      { q: { uz: "70 kg odam 3 m balandlikka ko‘tarildi. Bajarilgan ish va mushak FIK 20 % bo‘lganda sarflangan energiya?", en: "A 70 kg person climbs 3 m. Find the work done and the energy spent at 20 % muscle efficiency.", ru: "Человек массой 70 кг поднялся на 3 м. Найдите работу и затраченную энергию при КПД мышц 20 %." }, ans: { uz: "≈ 2,1 kJ; ≈ 10 kJ", en: "≈ 2.1 kJ; ≈ 10 kJ", ru: "≈ 2,1 кДж; ≈ 10 кДж" } },
      { q: { uz: "Teri 33 °C, devorlar 20 °C, S = 1,8 m², ε = 0,98. Nurlanish orqali yo‘qotiladigan quvvat?", en: "Skin at 33 °C, walls at 20 °C, S = 1.8 m², ε = 0.98. What power is lost by radiation?", ru: "Кожа 33 °C, стены 20 °C, S = 1,8 м², ε = 0,98. Какая мощность теряется излучением?" }, ans: { uz: "≈ 140 W", en: "≈ 140 W", ru: "≈ 140 Вт" } },
      { q: { uz: "V(CO₂) = 0,20 L/min, V(O₂) = 0,25 L/min. Nafas koeffitsiyenti va asosan qaysi modda oksidlanmoqda?", en: "V(CO₂) = 0.20 L/min, V(O₂) = 0.25 L/min. What is the respiratory quotient and which nutrient is mainly being oxidised?", ru: "V(CO₂) = 0,20 л/мин, V(O₂) = 0,25 л/мин. Каков дыхательный коэффициент и что преимущественно окисляется?" }, ans: { uz: "RQ = 0,8 — aralash (oqsil/yog‘–uglevod)", en: "RQ = 0.8: a mixed diet (protein/fat–carbohydrate)", ru: "ДК = 0,8 — смешанное питание (белки/жиры–углеводы)" } },
    ],
  });
})(window.BIO);
