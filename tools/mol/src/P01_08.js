/* Molekulyar fizika — amaliy mashg'ulotlar 1–8 */
(function (M) {
  const L3 = M.L3;
  const h2 = L3(["2 soat", "2 hours", "2 часа"]);
  const lec = (...n) => n.map((k) => L3([k + "-ma’ruza", "Lecture " + k, "Лекция " + k]));
  const src = L3(["NUU MOLB1061 dasturi. Masalalar Chertov A.G., Vorobyov A.A. va Sedrik M.S. to‘plamlari uslubida.", "NUU syllabus MOLB1061. Problems in the style of the Chertov–Vorobyov and Sedrik problem books.", "Программа НУУз MOLB1061. Задачи в стиле задачников Чертова А.Г., Воробьёва А.А. и Седрика М.С."]);
  M.amH = h2; M.amLec = lec; M.amSrc = src;
  const t = (a) => L3(a);

  M.am("A01", {
    title: t(["Modda miqdori. Molekulalar massasi va o‘lchami", "Amount of substance. Mass and size of molecules", "Количество вещества. Масса и размеры молекул"]),
    kind: h2, lectures: lec(1, 2), source: src,
    aim: t(["Modda miqdori, molyar massa, Avogadro soni va konsentratsiya bilan hisoblashni o‘rganish; molekulalar o‘lchamini baholash.", "Learn to calculate with amount of substance, molar mass, Avogadro's number and concentration; estimate molecular size.", "Научиться вычислениям с количеством вещества, молярной массой, числом Авогадро и концентрацией; оценивать размеры молекул."]),
    theory: [
      t(["Modda miqdori ν = m/M = N/N_A. Molyar massa M = M_r·10⁻³ kg/mol, bitta molekula massasi m₀ = M/N_A. Konsentratsiya n = N/V; ideal gaz uchun n = p/(kT).", "Amount of substance ν = m/M = N/N_A. Molar mass M = M_r·10⁻³ kg/mol, mass of one molecule m₀ = M/N_A. Concentration n = N/V; for an ideal gas n = p/(kT).", "Количество вещества ν = m/M = N/N_A. Молярная масса M = M_r·10⁻³ кг/моль, масса одной молекулы m₀ = M/N_A. Концентрация n = N/V; для идеального газа n = p/(kT)."]),
      t(["Suyuqlik va qattiq jismda molekulalar zich joylashgan deb hisoblasak, bitta molekulaga V₀ = M/(ρN_A) hajm to‘g‘ri keladi va uning o‘lchami d ≈ V₀^(1/3). Gazda molekulalar orasidagi o‘rtacha masofa ⟨l⟩ ≈ n^(−1/3).", "Treating molecules in a liquid or solid as closely packed, each occupies V₀ = M/(ρN_A) and its size is d ≈ V₀^(1/3). In a gas the mean distance between molecules is ⟨l⟩ ≈ n^(−1/3).", "Считая молекулы в жидкости и твёрдом теле плотно упакованными, на одну молекулу приходится V₀ = M/(ρN_A), её размер d ≈ V₀^(1/3). В газе среднее расстояние между молекулами ⟨l⟩ ≈ n^(−1/3)."]),
    ],
    formulas: [
      { f: "\\nu=\\dfrac{m}{M}=\\dfrac{N}{N_A},\\qquad m_0=\\dfrac{M}{N_A}", note: t(["modda miqdori va molekula massasi", "amount of substance and molecular mass", "количество вещества и масса молекулы"]) },
      { f: "n=\\dfrac{N}{V}=\\dfrac{\\rho N_A}{M}=\\dfrac{p}{kT}", note: t(["konsentratsiya", "concentration", "концентрация"]) },
      { f: "d\\approx\\sqrt[3]{\\dfrac{M}{\\rho N_A}},\\qquad \\langle l\\rangle\\approx n^{-1/3}", note: t(["molekula o‘lchami va molekulalararo masofa", "molecular size and intermolecular distance", "размер молекулы и межмолекулярное расстояние"]) },
    ],
    examples: [
      { q: t(["1 g suvda nechta molekula bor?", "How many molecules are there in 1 g of water?", "Сколько молекул в 1 г воды?"]),
        sol: [t(["ν = m/M = 1/18 = 0,0556 mol.", "ν = m/M = 1/18 = 0.0556 mol.", "ν = m/M = 1/18 = 0,0556 моль."]), t(["N = νN_A = 0,0556 · 6,022·10²³ = 3,35·10²².", "N = νN_A = 0.0556 · 6.022·10²³ = 3.35·10²².", "N = νN_A = 0,0556 · 6,022·10²³ = 3,35·10²²."])],
        ans: t(["3,35·10²²", "3.35·10²²", "3,35·10²²"]) },
      { q: t(["CO₂ molekulasining massasini toping.", "Find the mass of a CO₂ molecule.", "Найдите массу молекулы CO₂."]),
        sol: [t(["M = 0,044 kg/mol; m₀ = 0,044/6,022·10²³ = 7,31·10⁻²⁶ kg.", "M = 0.044 kg/mol; m₀ = 0.044/6.022·10²³ = 7.31·10⁻²⁶ kg.", "M = 0,044 кг/моль; m₀ = 0,044/6,022·10²³ = 7,31·10⁻²⁶ кг."])],
        ans: t(["7,3·10⁻²⁶ kg", "7.3·10⁻²⁶ kg", "7,3·10⁻²⁶ кг"]) },
      { q: t(["Normal sharoitda (101,3 kPa, 273 K) havo molekulalari konsentratsiyasi va ular orasidagi o‘rtacha masofa qancha?", "What are the concentration of air molecules and the mean distance between them at standard conditions (101.3 kPa, 273 K)?", "Какова концентрация молекул воздуха и среднее расстояние между ними при нормальных условиях (101,3 кПа, 273 К)?"]),
        sol: [t(["n = p/(kT) = 101 325/(1,38·10⁻²³ · 273) = 2,69·10²⁵ m⁻³.", "n = p/(kT) = 101 325/(1.38·10⁻²³ · 273) = 2.69·10²⁵ m⁻³.", "n = p/(kT) = 101 325/(1,38·10⁻²³ · 273) = 2,69·10²⁵ м⁻³."]), t(["⟨l⟩ = n^(−1/3) = 3,3·10⁻⁹ m — molekula diametridan ≈ 10 marta katta.", "⟨l⟩ = n^(−1/3) = 3.3·10⁻⁹ m, about 10 times the molecular diameter.", "⟨l⟩ = n^(−1/3) = 3,3·10⁻⁹ м — примерно в 10 раз больше диаметра молекулы."])],
        ans: t(["2,7·10²⁵ m⁻³; 3,3 nm", "2.7·10²⁵ m⁻³; 3.3 nm", "2,7·10²⁵ м⁻³; 3,3 нм"]) },
    ],
    tips: [t(["Molyar massani doim kg/mol da oling: suv uchun 0,018, 18 emas.", "Always take molar mass in kg/mol: 0.018 for water, not 18.", "Молярную массу всегда берите в кг/моль: для воды 0,018, а не 18."]), t(["Konsentratsiyani m⁻³ da hisoblang; cm⁻³ ga o‘tish uchun 10⁶ ga bo‘ling.", "Work out concentration in m⁻³; divide by 10⁶ to get cm⁻³.", "Концентрацию считайте в м⁻³; для перехода к см⁻³ делите на 10⁶."])],
    tasks: [
      { q: t(["1 kg misda (M = 63,5 g/mol) necha mol modda bor?", "How many moles are there in 1 kg of copper (M = 63.5 g/mol)?", "Сколько молей в 1 кг меди (M = 63,5 г/моль)?"]), ans: t(["≈ 15,7 mol", "≈ 15.7 mol", "≈ 15,7 моль"]) },
      { q: t(["1 cm³ temirda (ρ = 7800 kg/m³, M = 56 g/mol) nechta atom bor?", "How many atoms are there in 1 cm³ of iron (ρ = 7800 kg/m³, M = 56 g/mol)?", "Сколько атомов в 1 см³ железа (ρ = 7800 кг/м³, M = 56 г/моль)?"]), ans: t(["≈ 8,4·10²²", "≈ 8.4·10²²", "≈ 8,4·10²²"]) },
      { q: t(["Suv molekulasi o‘lchamini baholang.", "Estimate the size of a water molecule.", "Оцените размер молекулы воды."]), ans: t(["≈ 3,1·10⁻¹⁰ m", "≈ 3.1·10⁻¹⁰ m", "≈ 3,1·10⁻¹⁰ м"]) },
      { q: t(["Normal sharoitda 1 L havoning massasi (M = 29 g/mol)?", "What is the mass of 1 L of air at standard conditions (M = 29 g/mol)?", "Какова масса 1 л воздуха при нормальных условиях (M = 29 г/моль)?"]), ans: t(["≈ 1,29 g", "≈ 1.29 g", "≈ 1,29 г"]) },
    ],
  });

  M.am("A02", {
    title: t(["Ideal gaz holat tenglamasi", "The ideal-gas equation of state", "Уравнение состояния идеального газа"]),
    kind: h2, lectures: lec(4), source: src,
    aim: t(["Klapeyron–Mendeleyev tenglamasi yordamida gaz massasi, zichligi, molyar massasi va parametrlarini topishni o‘rganish.", "Learn to find a gas's mass, density, molar mass and state parameters with the Clapeyron–Mendeleev equation.", "Научиться находить массу, плотность, молярную массу и параметры газа по уравнению Клапейрона–Менделеева."]),
    theory: [
      t(["Ideal gaz uchun pV = (m/M)RT, R = 8,31 J/(mol·K). Undan zichlik ρ = pM/(RT) va molekulyar ko‘rinish p = nkT kelib chiqadi.", "For an ideal gas pV = (m/M)RT with R = 8.31 J/(mol·K). It gives density ρ = pM/(RT) and the molecular form p = nkT.", "Для идеального газа pV = (m/M)RT, R = 8,31 Дж/(моль·К). Отсюда плотность ρ = pM/(RT) и молекулярная форма p = nkT."]),
      t(["Massa o‘zgarmas bo‘lsa, birlashgan gaz qonuni p₁V₁/T₁ = p₂V₂/T₂ qulay. Haroratni doim kelvinda, bosimni paskalda, hajmni m³ da oling.", "If the mass is fixed, the combined gas law p₁V₁/T₁ = p₂V₂/T₂ is convenient. Always use kelvins, pascals and cubic metres.", "Если масса постоянна, удобен объединённый газовый закон p₁V₁/T₁ = p₂V₂/T₂. Температуру всегда берите в кельвинах, давление в паскалях, объём в м³."]),
    ],
    formulas: [
      { f: "pV=\\dfrac{m}{M}RT", note: t(["Klapeyron–Mendeleyev tenglamasi", "Clapeyron–Mendeleev equation", "уравнение Клапейрона–Менделеева"]) },
      { f: "\\rho=\\dfrac{pM}{RT},\\qquad p=nkT", note: t(["zichlik va molekulyar ko‘rinish", "density and molecular form", "плотность и молекулярная форма"]) },
      { f: "\\dfrac{p_1V_1}{T_1}=\\dfrac{p_2V_2}{T_2}", note: t(["birlashgan gaz qonuni (m = const)", "combined gas law (m = const)", "объединённый газовый закон (m = const)"]) },
    ],
    examples: [
      { q: t(["Hajmi 40 L kislorod ballonida bosim 15 MPa, harorat 20 °C. Kislorod massasi?", "An oxygen cylinder of 40 L is at 15 MPa and 20 °C. What is the mass of oxygen?", "В кислородном баллоне объёмом 40 л давление 15 МПа, температура 20 °C. Какова масса кислорода?"]),
        sol: [t(["m = pVM/(RT) = 15·10⁶ · 0,04 · 0,032/(8,31 · 293).", "m = pVM/(RT) = 15·10⁶ · 0.04 · 0.032/(8.31 · 293).", "m = pVM/(RT) = 15·10⁶ · 0,04 · 0,032/(8,31 · 293)."]), t(["m = 19 200/2435 = 7,9 kg.", "m = 19 200/2435 = 7.9 kg.", "m = 19 200/2435 = 7,9 кг."])],
        ans: t(["≈ 7,9 kg", "≈ 7.9 kg", "≈ 7,9 кг"]) },
      { q: t(["300 K va 200 kPa da vodorod zichligi?", "What is the density of hydrogen at 300 K and 200 kPa?", "Какова плотность водорода при 300 К и 200 кПа?"]),
        sol: [t(["ρ = pM/(RT) = 2·10⁵ · 0,002/(8,31 · 300) = 0,16 kg/m³.", "ρ = pM/(RT) = 2·10⁵ · 0.002/(8.31 · 300) = 0.16 kg/m³.", "ρ = pM/(RT) = 2·10⁵ · 0,002/(8,31 · 300) = 0,16 кг/м³."])],
        ans: t(["0,16 kg/m³", "0.16 kg/m³", "0,16 кг/м³"]) },
      { q: t(["Shinadagi havoning absolyut bosimi 7 °C da 300 kPa. Yo‘lda shina 42 °C gacha qizidi (V = const). Bosim?", "The absolute air pressure in a tyre is 300 kPa at 7 °C. On the road it warms to 42 °C (V = const). What is the pressure?", "Абсолютное давление воздуха в шине 300 кПа при 7 °C. В дороге шина нагрелась до 42 °C (V = const). Каково давление?"]),
        sol: [t(["p₂ = p₁T₂/T₁ = 300 · 315/280 = 337,5 kPa.", "p₂ = p₁T₂/T₁ = 300 · 315/280 = 337.5 kPa.", "p₂ = p₁T₂/T₁ = 300 · 315/280 = 337,5 кПа."])],
        ans: t(["≈ 338 kPa", "≈ 338 kPa", "≈ 338 кПа"]) },
    ],
    tips: [t(["°C ni K ga o‘tkazishni unutmang: T = t + 273.", "Do not forget to convert °C to K: T = t + 273.", "Не забывайте переводить °C в К: T = t + 273."]), t(["Manometr ko‘pincha ortiqcha bosimni ko‘rsatadi; formulaga absolyut bosim kerak.", "Gauges often show excess pressure; the formula needs absolute pressure.", "Манометр часто показывает избыточное давление; в формулу нужно абсолютное."])],
    tasks: [
      { q: t(["6 g gaz 27 °C va 100 kPa da 5 L hajm egallaydi. Molyar massa?", "6 g of gas occupies 5 L at 27 °C and 100 kPa. What is its molar mass?", "6 г газа занимают 5 л при 27 °C и 100 кПа. Какова молярная масса?"]), ans: t(["≈ 30 g/mol", "≈ 30 g/mol", "≈ 30 г/моль"]) },
      { q: t(["20 °C va 101,3 kPa da 1 mol gaz hajmi?", "Volume of 1 mol of gas at 20 °C and 101.3 kPa?", "Объём 1 моля газа при 20 °C и 101,3 кПа?"]), ans: t(["≈ 24,0 L", "≈ 24.0 L", "≈ 24,0 л"]) },
      { q: t(["2 g geliy 300 K va 100 kPa da qancha hajm egallaydi?", "What volume does 2 g of helium occupy at 300 K and 100 kPa?", "Какой объём занимают 2 г гелия при 300 К и 100 кПа?"]), ans: t(["≈ 12,5 L", "≈ 12.5 L", "≈ 12,5 л"]) },
      { q: t(["10⁻³ Pa vakuumda (300 K) 1 cm³ dagi molekulalar soni?", "Number of molecules per cm³ in a vacuum of 10⁻³ Pa (300 K)?", "Число молекул в 1 см³ при вакууме 10⁻³ Па (300 К)?"]), ans: t(["≈ 2,4·10¹¹", "≈ 2.4·10¹¹", "≈ 2,4·10¹¹"]) },
    ],
  });

  M.am("A03", {
    title: t(["Izojarayonlar. Gazlar aralashmasi", "Isoprocesses. Gas mixtures", "Изопроцессы. Смеси газов"]),
    kind: h2, lectures: lec(4), source: src,
    aim: t(["Izotermik, izobarik va izoxorik jarayonlar qonunlarini hamda Dalton qonunini masalalarda qo‘llash.", "Apply the laws of isothermal, isobaric and isochoric processes and Dalton's law to problems.", "Применять законы изотермического, изобарного и изохорного процессов и закон Дальтона в задачах."]),
    theory: [
      t(["m = const da: T = const ⇒ pV = const; p = const ⇒ V/T = const; V = const ⇒ p/T = const. Grafiklarni p–V, V–T, p–T o‘qlarida chizishni o‘rganing.", "At m = const: T = const ⇒ pV = const; p = const ⇒ V/T = const; V = const ⇒ p/T = const. Practise drawing graphs on p–V, V–T and p–T axes.", "При m = const: T = const ⇒ pV = const; p = const ⇒ V/T = const; V = const ⇒ p/T = const. Научитесь строить графики в осях p–V, V–T, p–T."]),
      t(["Aralashmada har bir gaz mustaqil bosim beradi: p = Σpᵢ, pᵢ = νᵢRT/V. O‘rtacha molyar massa M = Σmᵢ/Σνᵢ.", "In a mixture each gas exerts pressure independently: p = Σpᵢ, pᵢ = νᵢRT/V. The mean molar mass is M = Σmᵢ/Σνᵢ.", "В смеси каждый газ создаёт давление независимо: p = Σpᵢ, pᵢ = νᵢRT/V. Средняя молярная масса M = Σmᵢ/Σνᵢ."]),
    ],
    formulas: [
      { f: "p_1V_1=p_2V_2,\\qquad \\dfrac{V_1}{T_1}=\\dfrac{V_2}{T_2},\\qquad \\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}", note: t(["izojarayon qonunlari", "isoprocess laws", "законы изопроцессов"]) },
      { f: "p=\\sum_i p_i=\\dfrac{RT}{V}\\sum_i\\nu_i", note: t(["Dalton qonuni", "Dalton's law", "закон Дальтона"]) },
      { f: "M=\\dfrac{\\sum m_i}{\\sum \\nu_i}", note: t(["aralashmaning o‘rtacha molyar massasi", "mean molar mass of a mixture", "средняя молярная масса смеси"]) },
    ],
    examples: [
      { q: t(["100 kPa dagi 6 L gaz izotermik ravishda 2 L gacha siqildi. Oxirgi bosim?", "6 L of gas at 100 kPa is compressed isothermally to 2 L. Final pressure?", "6 л газа при 100 кПа изотермически сжали до 2 л. Конечное давление?"]),
        sol: [t(["p₂ = p₁V₁/V₂ = 100 · 6/2 = 300 kPa.", "p₂ = p₁V₁/V₂ = 100 · 6/2 = 300 kPa.", "p₂ = p₁V₁/V₂ = 100 · 6/2 = 300 кПа."])],
        ans: t(["300 kPa", "300 kPa", "300 кПа"]) },
      { q: t(["10 L idishda 300 K da 4 g geliy va 32 g kislorod bor. Aralashma bosimi va o‘rtacha molyar massasi?", "A 10 L vessel at 300 K holds 4 g of helium and 32 g of oxygen. Find the mixture's pressure and mean molar mass.", "В сосуде 10 л при 300 К находятся 4 г гелия и 32 г кислорода. Найдите давление смеси и среднюю молярную массу."]),
        sol: [t(["ν(He) = 1 mol, ν(O₂) = 1 mol.", "ν(He) = 1 mol, ν(O₂) = 1 mol.", "ν(He) = 1 моль, ν(O₂) = 1 моль."]), t(["p = 2 · 8,31 · 300/0,01 = 4,99·10⁵ Pa; har bir parsial bosim 249 kPa.", "p = 2 · 8.31 · 300/0.01 = 4.99·10⁵ Pa; each partial pressure is 249 kPa.", "p = 2 · 8,31 · 300/0,01 = 4,99·10⁵ Па; каждое парциальное давление 249 кПа."]), t(["M = 36/2 = 18 g/mol.", "M = 36/2 = 18 g/mol.", "M = 36/2 = 18 г/моль."])],
        ans: t(["≈ 499 kPa; 18 g/mol", "≈ 499 kPa; 18 g/mol", "≈ 499 кПа; 18 г/моль"]) },
      { q: t(["300 K dagi 2 m³ gaz izobarik ravishda 450 K gacha isitildi. Yangi hajm?", "2 m³ of gas at 300 K is heated isobarically to 450 K. New volume?", "2 м³ газа при 300 К изобарно нагрели до 450 К. Новый объём?"]),
        sol: [t(["V₂ = V₁T₂/T₁ = 2 · 450/300 = 3 m³.", "V₂ = V₁T₂/T₁ = 2 · 450/300 = 3 m³.", "V₂ = V₁T₂/T₁ = 2 · 450/300 = 3 м³."])],
        ans: t(["3 m³", "3 m³", "3 м³"]) },
    ],
    tips: [t(["Masalada qaysi parametr o‘zgarmasligini birinchi aniqlang.", "First decide which parameter stays constant.", "Сначала определите, какой параметр постоянен."]), t(["Suv chuqurligida bosim p = p₀ + ρgh.", "Pressure at a depth in water is p = p₀ + ρgh.", "Давление на глубине p = p₀ + ρgh."])],
    tasks: [
      { q: t(["20 m chuqurlikdan ko‘tarilgan havo pufagi hajmi sirtda necha marta ortadi (T = const)?", "By what factor does an air bubble rising from 20 m depth grow at the surface (T = const)?", "Во сколько раз увеличится объём пузырька воздуха, поднявшегося с глубины 20 м (T = const)?"]), ans: t(["≈ 2,9 marta", "≈ 2.9 times", "≈ в 2,9 раза"]) },
      { q: t(["27 °C dagi gaz V = const da bosimi 2 marta ortguncha isitildi. Oxirgi harorat?", "A gas at 27 °C is heated at V = const until its pressure doubles. Final temperature?", "Газ при 27 °C нагрели при V = const до удвоения давления. Конечная температура?"]), ans: t(["600 K (327 °C)", "600 K (327 °C)", "600 К (327 °C)"]) },
      { q: t(["Havo hajm bo‘yicha 78 % N₂, 21 % O₂, 1 % Ar. O‘rtacha molyar massa?", "Air is 78 % N₂, 21 % O₂, 1 % Ar by volume. Mean molar mass?", "Воздух по объёму: 78 % N₂, 21 % O₂, 1 % Ar. Средняя молярная масса?"]), ans: t(["≈ 29 g/mol", "≈ 29 g/mol", "≈ 29 г/моль"]) },
      { q: t(["101,3 kPa bosimli havoda kislorodning parsial bosimi?", "Partial pressure of oxygen in air at 101.3 kPa?", "Парциальное давление кислорода в воздухе при 101,3 кПа?"]), ans: t(["≈ 21,3 kPa", "≈ 21.3 kPa", "≈ 21,3 кПа"]) },
    ],
  });

  M.am("A04", {
    title: t(["MKN ning asosiy tenglamasi. Molekulalar tezligi va energiyasi", "The basic equation of kinetic theory. Molecular speeds and energies", "Основное уравнение МКТ. Скорости и энергии молекул"]),
    kind: h2, lectures: lec(5), source: src,
    aim: t(["Gaz bosimini molekulalar harakati orqali hisoblash, o‘rtacha kvadratik tezlik va o‘rtacha kinetik energiyani topish.", "Calculate gas pressure from molecular motion and find the rms speed and mean kinetic energy.", "Рассчитывать давление газа через движение молекул, находить среднюю квадратичную скорость и среднюю кинетическую энергию."]),
    theory: [
      t(["Asosiy tenglama: p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩ = ⅓ρ⟨v²⟩. p = nkT bilan solishtirsak ⟨ε⟩ = (3/2)kT.", "Basic equation: p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩ = ⅓ρ⟨v²⟩. Comparing with p = nkT gives ⟨ε⟩ = (3/2)kT.", "Основное уравнение: p = ⅓nm₀⟨v²⟩ = ⅔n⟨ε⟩ = ⅓ρ⟨v²⟩. Сравнение с p = nkT даёт ⟨ε⟩ = (3/2)kT."]),
      t(["O‘rtacha kvadratik tezlik v_kv = √(3RT/M). U haroratning ildiziga proporsional va molyar massaning ildiziga teskari proporsional.", "The rms speed is v_rms = √(3RT/M), proportional to the square root of temperature and inversely to the square root of molar mass.", "Средняя квадратичная скорость v_кв = √(3RT/M) пропорциональна корню из температуры и обратно пропорциональна корню из молярной массы."]),
    ],
    formulas: [
      { f: "p=\\tfrac13 n m_0\\langle v^{2}\\rangle=\\tfrac23 n\\langle\\varepsilon\\rangle=\\tfrac13\\rho\\langle v^{2}\\rangle", note: t(["MKN asosiy tenglamasi", "basic equation of kinetic theory", "основное уравнение МКТ"]) },
      { f: "\\langle\\varepsilon\\rangle=\\tfrac32 kT", note: t(["ilgarilanma harakat o‘rtacha energiyasi", "mean translational energy", "средняя энергия поступательного движения"]) },
      { f: "v_{kv}=\\sqrt{\\dfrac{3kT}{m_0}}=\\sqrt{\\dfrac{3RT}{M}}=\\sqrt{\\dfrac{3p}{\\rho}}", note: t(["o‘rtacha kvadratik tezlik", "rms speed", "средняя квадратичная скорость"]) },
    ],
    examples: [
      { q: t(["27 °C da azot molekulalarining o‘rtacha kvadratik tezligi?", "rms speed of nitrogen molecules at 27 °C?", "Средняя квадратичная скорость молекул азота при 27 °C?"]),
        sol: [t(["v = √(3 · 8,31 · 300/0,028) = √(2,67·10⁵) = 517 m/s.", "v = √(3 · 8.31 · 300/0.028) = √(2.67·10⁵) = 517 m/s.", "v = √(3 · 8,31 · 300/0,028) = √(2,67·10⁵) = 517 м/с."])],
        ans: t(["≈ 517 m/s", "≈ 517 m/s", "≈ 517 м/с"]) },
      { q: t(["37 °C da molekula ilgarilanma harakatining o‘rtacha kinetik energiyasi?", "Mean translational kinetic energy of a molecule at 37 °C?", "Средняя кинетическая энергия поступательного движения молекулы при 37 °C?"]),
        sol: [t(["⟨ε⟩ = 1,5 · 1,38·10⁻²³ · 310 = 6,42·10⁻²¹ J.", "⟨ε⟩ = 1.5 · 1.38·10⁻²³ · 310 = 6.42·10⁻²¹ J.", "⟨ε⟩ = 1,5 · 1,38·10⁻²³ · 310 = 6,42·10⁻²¹ Дж."])],
        ans: t(["6,4·10⁻²¹ J", "6.4·10⁻²¹ J", "6,4·10⁻²¹ Дж"]) },
      { q: t(["Azot konsentratsiyasi 3·10²⁵ m⁻³, v_kv = 500 m/s. Bosim?", "Nitrogen has concentration 3·10²⁵ m⁻³ and v_rms = 500 m/s. Pressure?", "Концентрация азота 3·10²⁵ м⁻³, v_кв = 500 м/с. Давление?"]),
        sol: [t(["m₀ = 0,028/6,022·10²³ = 4,65·10⁻²⁶ kg.", "m₀ = 0.028/6.022·10²³ = 4.65·10⁻²⁶ kg.", "m₀ = 0,028/6,022·10²³ = 4,65·10⁻²⁶ кг."]), t(["p = ⅓ · 3·10²⁵ · 4,65·10⁻²⁶ · 2,5·10⁵ = 1,16·10⁵ Pa.", "p = ⅓ · 3·10²⁵ · 4.65·10⁻²⁶ · 2.5·10⁵ = 1.16·10⁵ Pa.", "p = ⅓ · 3·10²⁵ · 4,65·10⁻²⁶ · 2,5·10⁵ = 1,16·10⁵ Па."])],
        ans: t(["≈ 116 kPa", "≈ 116 kPa", "≈ 116 кПа"]) },
    ],
    tips: [t(["⟨ε⟩ faqat haroratga bog‘liq — gaz turiga bog‘liq emas.", "⟨ε⟩ depends only on temperature, not on the kind of gas.", "⟨ε⟩ зависит только от температуры, а не от рода газа."]), t(["v_kv ni tovush tezligi bilan solishtirib, natijani tekshiring (yuzlab m/s).", "Check v_rms against the speed of sound (hundreds of m/s).", "Проверяйте v_кв сравнением со скоростью звука (сотни м/с)."])],
    tasks: [
      { q: t(["Qanday haroratda kislorod molekulalarining v_kv = 600 m/s bo‘ladi?", "At what temperature is v_rms of oxygen molecules 600 m/s?", "При какой температуре v_кв молекул кислорода равна 600 м/с?"]), ans: t(["≈ 462 K", "≈ 462 K", "≈ 462 К"]) },
      { q: t(["Bir xil T da vodorod va kislorod v_kv nisbati?", "Ratio of v_rms of hydrogen to oxygen at the same T?", "Отношение v_кв водорода и кислорода при одной T?"]), ans: t(["4", "4", "4"]) },
      { q: t(["300 K da 1 mol gaz molekulalarining ilgarilanma harakat energiyasi?", "Translational energy of 1 mol of gas molecules at 300 K?", "Энергия поступательного движения молекул 1 моля газа при 300 К?"]), ans: t(["≈ 3,74 kJ", "≈ 3.74 kJ", "≈ 3,74 кДж"]) },
      { q: t(["p = 100 kPa da v_kv = 480 m/s bo‘lgan gaz zichligi?", "Density of a gas with v_rms = 480 m/s at p = 100 kPa?", "Плотность газа с v_кв = 480 м/с при p = 100 кПа?"]), ans: t(["≈ 1,30 kg/m³", "≈ 1.30 kg/m³", "≈ 1,30 кг/м³"]) },
    ],
  });

  M.am("A05", {
    title: t(["Maksvell taqsimoti. Xarakterli tezliklar", "The Maxwell distribution. Characteristic speeds", "Распределение Максвелла. Характерные скорости"]),
    kind: h2, lectures: lec(7, 8), source: src,
    aim: t(["Maksvell taqsimotidan foydalanib xarakterli tezliklarni va berilgan oraliqdagi molekulalar ulushini hisoblash.", "Use the Maxwell distribution to compute characteristic speeds and the fraction of molecules in a given range.", "С помощью распределения Максвелла вычислять характерные скорости и долю молекул в заданном интервале."]),
    theory: [
      t(["f(v) = 4π(m₀/2πkT)^(3/2)v²e^(−m₀v²/2kT). Nisbiy tezlik u = v/v_eh kiritilsa: f(u) = (4/√π)u²e^(−u²) — barcha gazlar uchun universal.", "f(v) = 4π(m₀/2πkT)^(3/2)v²e^(−m₀v²/2kT). In terms of the relative speed u = v/v_p: f(u) = (4/√π)u²e^(−u²), universal for all gases.", "f(v) = 4π(m₀/2πkT)^(3/2)v²e^(−m₀v²/2kT). Через относительную скорость u = v/v_в: f(u) = (4/√π)u²e^(−u²) — универсально для всех газов."]),
      t(["Kichik oraliq Δu uchun ulush ΔN/N ≈ f(u)Δu. Xarakterli tezliklar: v_eh = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_kv = √(3RT/M).", "For a small interval Δu the fraction is ΔN/N ≈ f(u)Δu. Characteristic speeds: v_p = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_rms = √(3RT/M).", "Для малого интервала Δu доля ΔN/N ≈ f(u)Δu. Характерные скорости: v_в = √(2RT/M), ⟨v⟩ = √(8RT/πM), v_кв = √(3RT/M)."]),
    ],
    formulas: [
      { f: "\\dfrac{\\Delta N}{N}=\\dfrac{4}{\\sqrt\\pi}\\,u^{2}e^{-u^{2}}\\,\\Delta u,\\qquad u=\\dfrac{v}{v_{eh}}", note: t(["nisbiy tezliklarda Maksvell taqsimoti", "Maxwell distribution in relative speeds", "распределение Максвелла в относительных скоростях"]) },
      { f: "v_{eh}=\\sqrt{\\dfrac{2RT}{M}},\\quad \\langle v\\rangle=\\sqrt{\\dfrac{8RT}{\\pi M}},\\quad v_{kv}=\\sqrt{\\dfrac{3RT}{M}}", note: t(["xarakterli tezliklar", "characteristic speeds", "характерные скорости"]) },
    ],
    examples: [
      { q: t(["300 K da azot uchun uchala xarakterli tezlikni toping.", "Find all three characteristic speeds for nitrogen at 300 K.", "Найдите три характерные скорости для азота при 300 К."]),
        sol: [t(["v_eh = √(2 · 8,31 · 300/0,028) = 422 m/s.", "v_p = √(2 · 8.31 · 300/0.028) = 422 m/s.", "v_в = √(2 · 8,31 · 300/0,028) = 422 м/с."]), t(["⟨v⟩ = 1,128 · 422 = 476 m/s; v_kv = 1,225 · 422 = 517 m/s.", "⟨v⟩ = 1.128 · 422 = 476 m/s; v_rms = 1.225 · 422 = 517 m/s.", "⟨v⟩ = 1,128 · 422 = 476 м/с; v_кв = 1,225 · 422 = 517 м/с."])],
        ans: t(["422; 476; 517 m/s", "422; 476; 517 m/s", "422; 476; 517 м/с"]) },
      { q: t(["Tezligi v_eh dan 1,01·v_eh gacha bo‘lgan molekulalar ulushi?", "What fraction of molecules has speeds between v_p and 1.01·v_p?", "Какая доля молекул имеет скорости от v_в до 1,01·v_в?"]),
        sol: [t(["u = 1, Δu = 0,01: ΔN/N = (4/√π) · e⁻¹ · 0,01 = 2,257 · 0,368 · 0,01 = 0,0083.", "u = 1, Δu = 0.01: ΔN/N = (4/√π) · e⁻¹ · 0.01 = 2.257 · 0.368 · 0.01 = 0.0083.", "u = 1, Δu = 0,01: ΔN/N = (4/√π) · e⁻¹ · 0,01 = 2,257 · 0,368 · 0,01 = 0,0083."])],
        ans: t(["≈ 0,83 %", "≈ 0.83 %", "≈ 0,83 %"]) },
      { q: t(["Qanday haroratda azotning ⟨v⟩ = 500 m/s?", "At what temperature is ⟨v⟩ of nitrogen 500 m/s?", "При какой температуре ⟨v⟩ азота равна 500 м/с?"]),
        sol: [t(["T = πM⟨v⟩²/(8R) = 3,14 · 0,028 · 2,5·10⁵/(8 · 8,31) = 331 K.", "T = πM⟨v⟩²/(8R) = 3.14 · 0.028 · 2.5·10⁵/(8 · 8.31) = 331 K.", "T = πM⟨v⟩²/(8R) = 3,14 · 0,028 · 2,5·10⁵/(8 · 8,31) = 331 К."])],
        ans: t(["≈ 331 K", "≈ 331 K", "≈ 331 К"]) },
    ],
    tips: [t(["Nisbat v_eh : ⟨v⟩ : v_kv = 1 : 1,128 : 1,225 ni eslab qoling — hisoblarni tezlashtiradi.", "Remember the ratio v_p : ⟨v⟩ : v_rms = 1 : 1.128 : 1.225; it speeds up calculations.", "Запомните отношение v_в : ⟨v⟩ : v_кв = 1 : 1,128 : 1,225 — оно ускоряет расчёты."]), t(["Ulush formulasi faqat kichik oraliq uchun; katta oraliqda integral kerak.", "The fraction formula holds only for a small interval; a large one needs an integral.", "Формула доли верна лишь для малого интервала; для большого нужен интеграл."])],
    tasks: [
      { q: t(["0 °C da kislorodning eng ehtimolli tezligi?", "Most probable speed of oxygen at 0 °C?", "Наиболее вероятная скорость кислорода при 0 °C?"]), ans: t(["≈ 377 m/s", "≈ 377 m/s", "≈ 377 м/с"]) },
      { q: t(["v_eh 2 marta ortishi uchun harorat necha marta ortishi kerak?", "By what factor must temperature rise for v_p to double?", "Во сколько раз нужно повысить температуру, чтобы v_в удвоилась?"]), ans: t(["4 marta", "4 times", "в 4 раза"]) },
      { q: t(["300 K da geliyning o‘rtacha arifmetik tezligi?", "Mean speed of helium at 300 K?", "Средняя арифметическая скорость гелия при 300 К?"]), ans: t(["≈ 1260 m/s", "≈ 1260 m/s", "≈ 1260 м/с"]) },
      { q: t(["Tezligi 0,99·v_eh dan 1,01·v_eh gacha bo‘lgan molekulalar ulushi?", "Fraction of molecules with speeds from 0.99·v_p to 1.01·v_p?", "Доля молекул со скоростями от 0,99·v_в до 1,01·v_в?"]), ans: t(["≈ 1,7 %", "≈ 1.7 %", "≈ 1,7 %"]) },
    ],
  });

  M.am("A06", {
    title: t(["Barometrik formula va Bolsman taqsimoti", "The barometric formula and the Boltzmann distribution", "Барометрическая формула и распределение Больцмана"]),
    kind: h2, lectures: lec(9), source: src,
    aim: t(["Atmosfera bosimining balandlikka bog‘liqligini va potensial maydondagi zarralar taqsimotini hisoblash.", "Calculate how atmospheric pressure depends on height and how particles are distributed in a potential field.", "Рассчитывать зависимость атмосферного давления от высоты и распределение частиц в потенциальном поле."]),
    theory: [
      t(["Izotermik atmosferada p = p₀e^(−Mgh/RT), n = n₀e^(−m₀gh/kT). Balandlik shkalasi H = RT/(Mg): havo uchun ≈ 8 km.", "In an isothermal atmosphere p = p₀e^(−Mgh/RT), n = n₀e^(−m₀gh/kT). The scale height H = RT/(Mg) is ≈ 8 km for air.", "В изотермической атмосфере p = p₀e^(−Mgh/RT), n = n₀e^(−m₀gh/kT). Шкала высот H = RT/(Mg) для воздуха ≈ 8 км."]),
      t(["Umumiy Bolsman taqsimoti: n = n₀e^(−E_p/kT). Suyuqlikdagi zarralar uchun Arximed kuchi hisobga olinadi: m′ = V(ρ − ρ_s).", "The general Boltzmann distribution is n = n₀e^(−E_p/kT). For particles in a liquid buoyancy is included: m′ = V(ρ − ρ_l).", "Общее распределение Больцмана: n = n₀e^(−E_p/kT). Для частиц в жидкости учитывают силу Архимеда: m′ = V(ρ − ρж)."]),
    ],
    formulas: [
      { f: "p=p_0\\,e^{-\\frac{Mgh}{RT}},\\qquad h=\\dfrac{RT}{Mg}\\ln\\dfrac{p_0}{p}", note: t(["barometrik formula va balandlikni o‘lchash", "barometric formula and measuring height", "барометрическая формула и измерение высоты"]) },
      { f: "n=n_0\\,e^{-E_p/kT}", note: t(["Bolsman taqsimoti", "Boltzmann distribution", "распределение Больцмана"]) },
    ],
    examples: [
      { q: t(["5 km balandlikdagi bosimni toping (T = 273 K, p₀ = 101,3 kPa).", "Find the pressure at 5 km (T = 273 K, p₀ = 101.3 kPa).", "Найдите давление на высоте 5 км (T = 273 К, p₀ = 101,3 кПа)."]),
        sol: [t(["Mgh/(RT) = 0,029 · 9,81 · 5000/(8,31 · 273) = 0,627.", "Mgh/(RT) = 0.029 · 9.81 · 5000/(8.31 · 273) = 0.627.", "Mgh/(RT) = 0,029 · 9,81 · 5000/(8,31 · 273) = 0,627."]), t(["p = 101,3 · e^(−0,627) = 54 kPa.", "p = 101.3 · e^(−0.627) = 54 kPa.", "p = 101,3 · e^(−0,627) = 54 кПа."])],
        ans: t(["≈ 54 kPa", "≈ 54 kPa", "≈ 54 кПа"]) },
      { q: t(["Qanday balandlikda bosim ikki marta kamayadi (273 K)?", "At what height does pressure halve (273 K)?", "На какой высоте давление уменьшается вдвое (273 К)?"]),
        sol: [t(["h = RT ln2/(Mg) = 8,31 · 273 · 0,693/(0,029 · 9,81) = 5,5 km.", "h = RT ln2/(Mg) = 8.31 · 273 · 0.693/(0.029 · 9.81) = 5.5 km.", "h = RT ln2/(Mg) = 8,31 · 273 · 0,693/(0,029 · 9,81) = 5,5 км."])],
        ans: t(["≈ 5,5 km", "≈ 5.5 km", "≈ 5,5 км"]) },
      { q: t(["Perren tajribasida zarrachaning samarali massasi m′ = 6,7·10⁻¹⁸ kg, T = 290 K. Balandlik farqi 60 µm bo‘lgan qatlamlardagi konsentratsiyalar nisbati?", "In Perrin's experiment the effective particle mass is m′ = 6.7·10⁻¹⁸ kg at T = 290 K. Ratio of concentrations in layers 60 µm apart?", "В опыте Перрена эффективная масса частицы m′ = 6,7·10⁻¹⁸ кг, T = 290 К. Отношение концентраций в слоях, разнесённых на 60 мкм?"]),
        sol: [t(["m′gΔh = 6,7·10⁻¹⁸ · 9,81 · 6·10⁻⁵ = 3,94·10⁻²¹ J; kT = 4,0·10⁻²¹ J.", "m′gΔh = 6.7·10⁻¹⁸ · 9.81 · 6·10⁻⁵ = 3.94·10⁻²¹ J; kT = 4.0·10⁻²¹ J.", "m′gΔh = 6,7·10⁻¹⁸ · 9,81 · 6·10⁻⁵ = 3,94·10⁻²¹ Дж; kT = 4,0·10⁻²¹ Дж."]), t(["n₁/n₂ = e^0,985 ≈ 2,7.", "n₁/n₂ = e^0.985 ≈ 2.7.", "n₁/n₂ = e^0,985 ≈ 2,7."])],
        ans: t(["≈ 2,7", "≈ 2.7", "≈ 2,7"]) },
    ],
    tips: [t(["Eksponenta ko‘rsatkichi o‘lchamsiz bo‘lishini tekshiring.", "Check that the exponent is dimensionless.", "Проверяйте безразмерность показателя экспоненты."]), t(["Barometrik formula izotermik atmosfera uchun; real atmosferada harorat balandlik bilan kamayadi.", "The barometric formula assumes an isothermal atmosphere; in reality temperature falls with height.", "Барометрическая формула — для изотермической атмосферы; в реальной температура падает с высотой."])],
    tasks: [
      { q: t(["Everest cho‘qqisida (8850 m, T ≈ 250 K) bosim?", "Pressure at the top of Everest (8850 m, T ≈ 250 K)?", "Давление на вершине Эвереста (8850 м, T ≈ 250 К)?"]), ans: t(["≈ 30 kPa", "≈ 30 kPa", "≈ 30 кПа"]) },
      { q: t(["Tog‘ etagida barometr 100 kPa, cho‘qqida 90 kPa (T = 280 K). Tog‘ balandligi?", "A barometer reads 100 kPa at the foot and 90 kPa at the top (T = 280 K). Height of the mountain?", "У подножия барометр показывает 100 кПа, на вершине 90 кПа (T = 280 К). Высота горы?"]), ans: t(["≈ 860 m", "≈ 860 m", "≈ 860 м"]) },
      { q: t(["300 K da vodorod konsentratsiyasi qanday balandlikda 2 marta kamayadi?", "At what height does hydrogen concentration halve at 300 K?", "На какой высоте концентрация водорода уменьшится вдвое при 300 К?"]), ans: t(["≈ 88 km", "≈ 88 km", "≈ 88 км"]) },
      { q: t(["1 km balandlikda (T = 290 K) havo konsentratsiyasi dengiz sathidagining qancha qismi?", "What fraction of the sea-level air concentration remains at 1 km (T = 290 K)?", "Какую долю от концентрации у уровня моря составляет концентрация воздуха на высоте 1 км (T = 290 К)?"]), ans: t(["≈ 0,89", "≈ 0.89", "≈ 0,89"]) },
    ],
  });

  M.am("A07", {
    title: t(["O‘rtacha erkin yugurish yo‘li va to‘qnashishlar soni", "Mean free path and collision frequency", "Длина свободного пробега и число столкновений"]),
    kind: h2, lectures: lec(14), source: src,
    aim: t(["Effektiv diametr, erkin yugurish yo‘li va to‘qnashishlar sonini hisoblash; vakuum darajasini baholash.", "Calculate effective diameter, mean free path and collision rate; judge the degree of vacuum.", "Вычислять эффективный диаметр, длину свободного пробега и число столкновений; оценивать степень вакуума."]),
    theory: [
      t(["λ = 1/(√2πd²n) = kT/(√2πd²p), z = ⟨v⟩/λ. Erkin yugurish yo‘li bosimga teskari proporsional va n = const da haroratga bog‘liq emas.", "λ = 1/(√2πd²n) = kT/(√2πd²p), z = ⟨v⟩/λ. The free path is inversely proportional to pressure and at n = const does not depend on temperature.", "λ = 1/(√2πd²n) = kT/(√2πd²p), z = ⟨v⟩/λ. Длина пробега обратно пропорциональна давлению и при n = const не зависит от температуры."]),
      t(["Agar λ idish o‘lchamidan katta bo‘lsa, yuqori vakuum: molekulalar asosan devorlar bilan to‘qnashadi.", "If λ exceeds the vessel size, the vacuum is high: molecules collide mainly with the walls.", "Если λ больше размеров сосуда, вакуум высокий: молекулы сталкиваются в основном со стенками."]),
    ],
    formulas: [
      { f: "\\lambda=\\dfrac{kT}{\\sqrt2\\,\\pi d^{2}p}", note: t(["erkin yugurish yo‘li", "mean free path", "длина свободного пробега"]) },
      { f: "z=\\sqrt2\\,\\pi d^{2}n\\langle v\\rangle=\\dfrac{\\langle v\\rangle}{\\lambda}", note: t(["bir sekunddagi to‘qnashishlar", "collisions per second", "число столкновений в секунду"]) },
    ],
    examples: [
      { q: t(["Normal sharoitda azot uchun λ va z (d = 3,8·10⁻¹⁰ m)?", "λ and z for nitrogen at standard conditions (d = 3.8·10⁻¹⁰ m)?", "λ и z для азота при нормальных условиях (d = 3,8·10⁻¹⁰ м)?"]),
        sol: [t(["λ = 1,38·10⁻²³ · 273/(1,414 · 3,14 · 1,44·10⁻¹⁹ · 101 325) = 5,8·10⁻⁸ m.", "λ = 1.38·10⁻²³ · 273/(1.414 · 3.14 · 1.44·10⁻¹⁹ · 101 325) = 5.8·10⁻⁸ m.", "λ = 1,38·10⁻²³ · 273/(1,414 · 3,14 · 1,44·10⁻¹⁹ · 101 325) = 5,8·10⁻⁸ м."]), t(["⟨v⟩ = √(8RT/πM) = 454 m/s; z = 454/5,8·10⁻⁸ = 7,8·10⁹ s⁻¹.", "⟨v⟩ = √(8RT/πM) = 454 m/s; z = 454/5.8·10⁻⁸ = 7.8·10⁹ s⁻¹.", "⟨v⟩ = √(8RT/πM) = 454 м/с; z = 454/5,8·10⁻⁸ = 7,8·10⁹ с⁻¹."])],
        ans: t(["5,8·10⁻⁸ m; 7,8·10⁹ s⁻¹", "5.8·10⁻⁸ m; 7.8·10⁹ s⁻¹", "5,8·10⁻⁸ м; 7,8·10⁹ с⁻¹"]) },
      { q: t(["Elektron lampada bosim 10⁻³ Pa, T = 300 K. Azot uchun λ?", "In a vacuum tube the pressure is 10⁻³ Pa at 300 K. λ for nitrogen?", "В электронной лампе давление 10⁻³ Па, T = 300 К. λ для азота?"]),
        sol: [t(["λ = 4,14·10⁻²¹/(6,4·10⁻¹⁹ · 10⁻³) ≈ 6,5 m — lampa o‘lchamidan ancha katta: yuqori vakuum.", "λ = 4.14·10⁻²¹/(6.4·10⁻¹⁹ · 10⁻³) ≈ 6.5 m, far larger than the tube: high vacuum.", "λ = 4,14·10⁻²¹/(6,4·10⁻¹⁹ · 10⁻³) ≈ 6,5 м — гораздо больше лампы: высокий вакуум."])],
        ans: t(["≈ 6,5 m", "≈ 6.5 m", "≈ 6,5 м"]) },
    ],
    tips: [t(["d² ni to‘g‘ri hisoblang: (3,8·10⁻¹⁰)² = 1,44·10⁻¹⁹ m².", "Compute d² carefully: (3.8·10⁻¹⁰)² = 1.44·10⁻¹⁹ m².", "Аккуратно вычисляйте d²: (3,8·10⁻¹⁰)² = 1,44·10⁻¹⁹ м²."]), t(["z uchun o‘rtacha arifmetik tezlik ⟨v⟩ olinadi.", "For z use the mean speed ⟨v⟩.", "Для z берётся средняя арифметическая скорость ⟨v⟩."])],
    tasks: [
      { q: t(["Geliy (d = 2,2·10⁻¹⁰ m) uchun 300 K va 100 kPa da λ?", "λ for helium (d = 2.2·10⁻¹⁰ m) at 300 K and 100 kPa?", "λ для гелия (d = 2,2·10⁻¹⁰ м) при 300 К и 100 кПа?"]), ans: t(["≈ 1,9·10⁻⁷ m", "≈ 1.9·10⁻⁷ m", "≈ 1,9·10⁻⁷ м"]) },
      { q: t(["T = const da bosim 10 marta kamaysa λ qanday o‘zgaradi?", "How does λ change if pressure drops tenfold at T = const?", "Как изменится λ при уменьшении давления в 10 раз при T = const?"]), ans: t(["10 marta ortadi", "grows tenfold", "увеличится в 10 раз"]) },
      { q: t(["Yopiq idishda (V = const) harorat 2 marta ortsa λ?", "In a closed vessel (V = const) temperature doubles. What happens to λ?", "В закрытом сосуде (V = const) температура удвоилась. Что с λ?"]), ans: t(["o‘zgarmaydi", "unchanged", "не изменится"]) },
      { q: t(["300 K da havo uchun (d = 3,7·10⁻¹⁰ m) λ = 1 cm bo‘ladigan bosim?", "At what pressure is λ = 1 cm for air (d = 3.7·10⁻¹⁰ m) at 300 K?", "При каком давлении λ = 1 см для воздуха (d = 3,7·10⁻¹⁰ м) при 300 К?"]), ans: t(["≈ 0,7 Pa", "≈ 0.7 Pa", "≈ 0,7 Па"]) },
    ],
  });

  M.am("A08", {
    title: t(["Ko‘chish hodisalari: diffuziya, issiqlik o‘tkazuvchanlik, qovushqoqlik", "Transport phenomena: diffusion, thermal conduction, viscosity", "Явления переноса: диффузия, теплопроводность, вязкость"]),
    kind: h2, lectures: lec(15, 16), source: src,
    aim: t(["Fik, Furye va Nyuton qonunlarini qo‘llash; ko‘chish koeffitsiyentlarini kinetik nazariya bo‘yicha baholash.", "Apply the laws of Fick, Fourier and Newton; estimate transport coefficients from kinetic theory.", "Применять законы Фика, Фурье и Ньютона; оценивать коэффициенты переноса по кинетической теории."]),
    theory: [
      t(["Oqimlar gradiyentga proporsional: j = −D·dn/dx, q = −κ·dT/dx, F/S = −η·du/dz. Kinetik nazariya: D = ⅓⟨v⟩λ, η = ⅓ρ⟨v⟩λ, κ = ηc_V.", "Fluxes are proportional to gradients: j = −D·dn/dx, q = −κ·dT/dx, F/S = −η·du/dz. Kinetic theory: D = ⅓⟨v⟩λ, η = ⅓ρ⟨v⟩λ, κ = ηc_V.", "Потоки пропорциональны градиентам: j = −D·dn/dx, q = −κ·dT/dx, F/S = −η·du/dz. Кинетическая теория: D = ⅓⟨v⟩λ, η = ⅓ρ⟨v⟩λ, κ = ηc_V."]),
      t(["Oddiy kinetik nazariya koeffitsiyentlarni tartib bo‘yicha to‘g‘ri beradi (1,5–2 marta farq bilan). Diffuziya vaqti t ~ x²/(2D).", "Simple kinetic theory gives the coefficients to the right order (within a factor of 1.5–2). Diffusion time is t ~ x²/(2D).", "Простая кинетическая теория даёт коэффициенты по порядку величины верно (с точностью до 1,5–2 раз). Время диффузии t ~ x²/(2D)."]),
    ],
    formulas: [
      { f: "M=-D\\,\\dfrac{d\\rho}{dx}\\,S\\,t,\\qquad Q=-\\kappa\\,\\dfrac{dT}{dx}\\,S\\,t", note: t(["ko‘chgan massa va issiqlik", "mass and heat transferred", "перенесённые масса и теплота"]) },
      { f: "D=\\tfrac13\\langle v\\rangle\\lambda,\\quad \\eta=\\rho D,\\quad \\kappa=\\eta c_V", note: t(["koeffitsiyentlar va ular orasidagi bog‘lanish", "coefficients and their relations", "коэффициенты и связь между ними"]) },
    ],
    examples: [
      { q: t(["Normal sharoitda azot uchun D va η ni baholang (λ = 5,8·10⁻⁸ m, ⟨v⟩ = 454 m/s, ρ = 1,25 kg/m³).", "Estimate D and η for nitrogen at standard conditions (λ = 5.8·10⁻⁸ m, ⟨v⟩ = 454 m/s, ρ = 1.25 kg/m³).", "Оцените D и η для азота при нормальных условиях (λ = 5,8·10⁻⁸ м, ⟨v⟩ = 454 м/с, ρ = 1,25 кг/м³)."]),
        sol: [t(["D = ⅓ · 454 · 5,8·10⁻⁸ = 8,8·10⁻⁶ m²/s.", "D = ⅓ · 454 · 5.8·10⁻⁸ = 8.8·10⁻⁶ m²/s.", "D = ⅓ · 454 · 5,8·10⁻⁸ = 8,8·10⁻⁶ м²/с."]), t(["η = ρD = 1,25 · 8,8·10⁻⁶ = 1,1·10⁻⁵ Pa·s (tajriba: 1,7·10⁻⁵).", "η = ρD = 1.25 · 8.8·10⁻⁶ = 1.1·10⁻⁵ Pa·s (experiment: 1.7·10⁻⁵).", "η = ρD = 1,25 · 8,8·10⁻⁶ = 1,1·10⁻⁵ Па·с (опыт: 1,7·10⁻⁵)."])],
        ans: t(["D ≈ 9·10⁻⁶ m²/s; η ≈ 1,1·10⁻⁵ Pa·s", "D ≈ 9·10⁻⁶ m²/s; η ≈ 1.1·10⁻⁵ Pa·s", "D ≈ 9·10⁻⁶ м²/с; η ≈ 1,1·10⁻⁵ Па·с"]) },
      { q: t(["Qo‘sh oyna: havo qatlami 1 cm, S = 1 m², ΔT = 20 K, κ = 0,026 W/(m·K). Issiqlik oqimi?", "Double glazing: air gap 1 cm, S = 1 m², ΔT = 20 K, κ = 0.026 W/(m·K). Heat flow?", "Двойное окно: воздушный слой 1 см, S = 1 м², ΔT = 20 К, κ = 0,026 Вт/(м·К). Тепловой поток?"]),
        sol: [t(["P = κSΔT/d = 0,026 · 1 · 20/0,01 = 52 W.", "P = κSΔT/d = 0.026 · 1 · 20/0.01 = 52 W.", "P = κSΔT/d = 0,026 · 1 · 20/0,01 = 52 Вт."]), t(["Taqqoslash: 4 mm shisha (κ = 0,8) orqali nazariy 4000 W — havo qatlami juda samarali.", "Compare: through 4 mm of glass (κ = 0.8) theoretically 4000 W, so the air gap is very effective.", "Сравнение: через 4 мм стекла (κ = 0,8) теоретически 4000 Вт — воздушный слой очень эффективен."])],
        ans: t(["52 W", "52 W", "52 Вт"]) },
    ],
    tips: [t(["Gradiyent ishorasi oqim yo‘nalishini ko‘rsatadi; kattalik uchun modul oling.", "The sign of the gradient gives the direction; use the magnitude for size.", "Знак градиента показывает направление; для величины берите модуль."]), t(["Gazlarda η va κ bosimga bog‘liq emas (λ ≪ L bo‘lsa).", "In gases η and κ do not depend on pressure (if λ ≪ L).", "В газах η и κ не зависят от давления (если λ ≪ L)."])],
    tasks: [
      { q: t(["D = 10⁻⁵ m²/s, dρ/dx = 0,5 kg/m⁴, S = 100 cm², t = 100 s. Ko‘chgan massa?", "D = 10⁻⁵ m²/s, dρ/dx = 0.5 kg/m⁴, S = 100 cm², t = 100 s. Mass transferred?", "D = 10⁻⁵ м²/с, dρ/dx = 0,5 кг/м⁴, S = 100 см², t = 100 с. Перенесённая масса?"]), ans: t(["5 mg", "5 mg", "5 мг"]) },
      { q: t(["Havo uchun η = 1,8·10⁻⁵ Pa·s, ρ = 1,2 kg/m³. D = ?", "For air η = 1.8·10⁻⁵ Pa·s, ρ = 1.2 kg/m³. Find D.", "Для воздуха η = 1,8·10⁻⁵ Па·с, ρ = 1,2 кг/м³. Найдите D."]), ans: t(["1,5·10⁻⁵ m²/s", "1.5·10⁻⁵ m²/s", "1,5·10⁻⁵ м²/с"]) },
      { q: t(["Mis sterjen: κ = 400 W/(m·K), S = 1 cm², l = 0,5 m, ΔT = 100 K. 1 daqiqada o‘tgan issiqlik?", "Copper rod: κ = 400 W/(m·K), S = 1 cm², l = 0.5 m, ΔT = 100 K. Heat in 1 min?", "Медный стержень: κ = 400 Вт/(м·К), S = 1 см², l = 0,5 м, ΔT = 100 К. Теплота за 1 мин?"]), ans: t(["480 J", "480 J", "480 Дж"]) },
      { q: t(["Suvda (D = 10⁻⁹ m²/s) modda 1 cm ga taxminan qancha vaqtda diffuziyalanadi?", "Roughly how long does a substance take to diffuse 1 cm in water (D = 10⁻⁹ m²/s)?", "За какое время примерно вещество продиффундирует на 1 см в воде (D = 10⁻⁹ м²/с)?"]), ans: t(["≈ 14 soat", "≈ 14 hours", "≈ 14 часов"]) },
    ],
  });
})(window.MOL);
