/* Molekulyar fizika — amaliy mashg'ulotlar 9–15 */
(function (M) {
  const t = M.L3, h2 = M.amH, lec = M.amLec, src = M.amSrc;

  M.am("A09", {
    title: t(["Ichki energiya va issiqlik sig‘imi", "Internal energy and heat capacity", "Внутренняя энергия и теплоёмкость"]),
    kind: h2, lectures: lec(10, 12), source: src,
    aim: t(["Erkinlik darajalari bo‘yicha ichki energiya, molyar va solishtirma issiqlik sig‘imlari hamda γ ni hisoblash.", "Calculate internal energy from degrees of freedom, molar and specific heat capacities, and γ.", "Вычислять внутреннюю энергию по степеням свободы, молярные и удельные теплоёмкости и γ."]),
    theory: [
      t(["U = (i/2)νRT; C_V = (i/2)R, C_p = C_V + R, γ = (i + 2)/i. Solishtirma: c = C/M.", "U = (i/2)νRT; C_V = (i/2)R, C_p = C_V + R, γ = (i + 2)/i. Specific: c = C/M.", "U = (i/2)νRT; C_V = (i/2)R, C_p = C_V + R, γ = (i + 2)/i. Удельная: c = C/M."]),
      t(["Aralashma uchun C_V = Σνᵢ C_Vᵢ/Σνᵢ. Xonadagi havo ichki energiyasi U = (i/2)pV — p va V o‘zgarmasa, haroratga bog‘liq emas.", "For a mixture C_V = Σνᵢ C_Vᵢ/Σνᵢ. The internal energy of air in a room is U = (i/2)pV, so at fixed p and V it does not depend on temperature.", "Для смеси C_V = Σνᵢ C_Vᵢ/Σνᵢ. Внутренняя энергия воздуха в комнате U = (i/2)pV — при неизменных p и V не зависит от температуры."]),
    ],
    formulas: [
      { f: "U=\\dfrac{i}{2}\\nu RT=\\dfrac{i}{2}pV", note: t(["ideal gaz ichki energiyasi", "internal energy of an ideal gas", "внутренняя энергия идеального газа"]) },
      { f: "c_V=\\dfrac{i}{2}\\dfrac{R}{M},\\qquad c_p=\\dfrac{i+2}{2}\\dfrac{R}{M},\\qquad \\gamma=\\dfrac{i+2}{i}", note: t(["solishtirma issiqlik sig‘imlari", "specific heat capacities", "удельные теплоёмкости"]) },
      { f: "v_s=\\sqrt{\\dfrac{\\gamma RT}{M}}", note: t(["gazda tovush tezligi", "speed of sound in a gas", "скорость звука в газе"]) },
    ],
    examples: [
      { q: t(["Kislorodning c_V va c_p ni toping.", "Find c_V and c_p for oxygen.", "Найдите c_V и c_p кислорода."]),
        sol: [t(["i = 5: c_V = 2,5 · 8,31/0,032 = 649 J/(kg·K).", "i = 5: c_V = 2.5 · 8.31/0.032 = 649 J/(kg·K).", "i = 5: c_V = 2,5 · 8,31/0,032 = 649 Дж/(кг·К)."]), t(["c_p = 3,5 · 8,31/0,032 = 909 J/(kg·K).", "c_p = 3.5 · 8.31/0.032 = 909 J/(kg·K).", "c_p = 3,5 · 8,31/0,032 = 909 Дж/(кг·К)."])],
        ans: t(["649 va 909 J/(kg·K)", "649 and 909 J/(kg·K)", "649 и 909 Дж/(кг·К)"]) },
      { q: t(["60 m³ xonadagi havoning (p = 100 kPa) ichki energiyasi?", "Internal energy of the air in a 60 m³ room (p = 100 kPa)?", "Внутренняя энергия воздуха в комнате 60 м³ (p = 100 кПа)?"]),
        sol: [t(["U = (5/2)pV = 2,5 · 10⁵ · 60 = 1,5·10⁷ J.", "U = (5/2)pV = 2.5 · 10⁵ · 60 = 1.5·10⁷ J.", "U = (5/2)pV = 2,5 · 10⁵ · 60 = 1,5·10⁷ Дж."]), t(["Isitganda havo tashqariga chiqadi, U o‘zgarmaydi!", "When heated, air escapes outside, so U stays the same!", "При нагревании воздух уходит наружу, и U не меняется!"])],
        ans: t(["15 MJ", "15 MJ", "15 МДж"]) },
      { q: t(["1 mol geliy va 1 mol azot aralashmasi uchun γ?", "γ for a mixture of 1 mol of helium and 1 mol of nitrogen?", "γ для смеси 1 моля гелия и 1 моля азота?"]),
        sol: [t(["C_V = (1,5R + 2,5R)/2 = 2R; C_p = 3R.", "C_V = (1.5R + 2.5R)/2 = 2R; C_p = 3R.", "C_V = (1,5R + 2,5R)/2 = 2R; C_p = 3R."]), t(["γ = 3R/2R = 1,5.", "γ = 3R/2R = 1.5.", "γ = 3R/2R = 1,5."])],
        ans: t(["1,5", "1.5", "1,5"]) },
    ],
    tips: [t(["Ikki atomli gazlar (havo, N₂, O₂, H₂) uchun xona haroratida i = 5.", "For diatomic gases (air, N₂, O₂, H₂) at room temperature i = 5.", "Для двухатомных газов (воздух, N₂, O₂, H₂) при комнатной температуре i = 5."]), t(["Molyar va solishtirma issiqlik sig‘imini adashtirmang.", "Do not confuse molar and specific heat capacities.", "Не путайте молярную и удельную теплоёмкости."])],
    tasks: [
      { q: t(["CO₂ (i = 6) uchun γ?", "γ for CO₂ (i = 6)?", "γ для CO₂ (i = 6)?"]), ans: t(["≈ 1,33", "≈ 1.33", "≈ 1,33"]) },
      { q: t(["1 kg havoni V = const da 10 K ga isitish uchun issiqlik?", "Heat to warm 1 kg of air by 10 K at V = const?", "Теплота для нагревания 1 кг воздуха на 10 К при V = const?"]), ans: t(["≈ 7,2 kJ", "≈ 7.2 kJ", "≈ 7,2 кДж"]) },
      { q: t(["Gaz uchun c_V = 3116 J/(kg·K), i = 3. Qaysi gaz?", "A gas has c_V = 3116 J/(kg·K) and i = 3. Which gas?", "У газа c_V = 3116 Дж/(кг·К), i = 3. Какой это газ?"]), ans: t(["geliy (M = 4 g/mol)", "helium (M = 4 g/mol)", "гелий (M = 4 г/моль)"]) },
      { q: t(["300 K da havoda tovush tezligi?", "Speed of sound in air at 300 K?", "Скорость звука в воздухе при 300 К?"]), ans: t(["≈ 347 m/s", "≈ 347 m/s", "≈ 347 м/с"]) },
    ],
  });

  M.am("A10", {
    title: t(["Termodinamikaning birinchi qonuni. Izojarayonlarda ish va issiqlik", "The first law. Work and heat in isoprocesses", "Первое начало. Работа и теплота в изопроцессах"]),
    kind: h2, lectures: lec(11, 13), source: src,
    aim: t(["Izoxorik, izobarik va izotermik jarayonlarda Q, A va ΔU ni hisoblash.", "Calculate Q, A and ΔU in isochoric, isobaric and isothermal processes.", "Вычислять Q, A и ΔU в изохорном, изобарном и изотермическом процессах."]),
    theory: [
      t(["Q = ΔU + A, ΔU = νC_VΔT. Izoxora: A = 0; izobara: A = pΔV = νRΔT, Q = νC_pΔT; izoterma: ΔU = 0, Q = A = νRT ln(V₂/V₁).", "Q = ΔU + A, ΔU = νC_VΔT. Isochore: A = 0; isobar: A = pΔV = νRΔT, Q = νC_pΔT; isotherm: ΔU = 0, Q = A = νRT ln(V₂/V₁).", "Q = ΔU + A, ΔU = νC_VΔT. Изохора: A = 0; изобара: A = pΔV = νRΔT, Q = νC_pΔT; изотерма: ΔU = 0, Q = A = νRT ln(V₂/V₁)."]),
      t(["Izobarik jarayonda ikki atomli gaz uchun issiqlikning 2/7 qismi ishga, 5/7 qismi ichki energiyaga ketadi.", "In an isobaric process for a diatomic gas 2/7 of the heat becomes work and 5/7 internal energy.", "В изобарном процессе у двухатомного газа 2/7 теплоты идёт на работу, 5/7 — на внутреннюю энергию."]),
    ],
    formulas: [
      { f: "Q=\\Delta U+A,\\qquad \\Delta U=\\nu C_V\\Delta T", note: t(["birinchi qonun", "first law", "первое начало"]) },
      { f: "A_p=\\nu R\\Delta T,\\qquad A_T=\\nu RT\\ln\\dfrac{V_2}{V_1}", note: t(["izobarik va izotermik ish", "isobaric and isothermal work", "изобарная и изотермическая работа"]) },
    ],
    examples: [
      { q: t(["10 g kislorod izobarik ravishda 20 °C dan 120 °C gacha isitildi. Q, A, ΔU?", "10 g of oxygen is heated isobarically from 20 °C to 120 °C. Find Q, A, ΔU.", "10 г кислорода изобарно нагрели от 20 °C до 120 °C. Найдите Q, A, ΔU."]),
        sol: [t(["ν = 10/32 = 0,3125 mol; A = νRΔT = 0,3125 · 8,31 · 100 = 260 J.", "ν = 10/32 = 0.3125 mol; A = νRΔT = 0.3125 · 8.31 · 100 = 260 J.", "ν = 10/32 = 0,3125 моль; A = νRΔT = 0,3125 · 8,31 · 100 = 260 Дж."]), t(["ΔU = 2,5 · 260 = 650 J; Q = 910 J.", "ΔU = 2.5 · 260 = 650 J; Q = 910 J.", "ΔU = 2,5 · 260 = 650 Дж; Q = 910 Дж."])],
        ans: t(["Q ≈ 910 J, A ≈ 260 J, ΔU ≈ 650 J", "Q ≈ 910 J, A ≈ 260 J, ΔU ≈ 650 J", "Q ≈ 910 Дж, A ≈ 260 Дж, ΔU ≈ 650 Дж"]) },
      { q: t(["1 mol gaz 300 K da izotermik ravishda 10 L dan 5 L gacha siqildi. A va Q?", "1 mol of gas is compressed isothermally at 300 K from 10 L to 5 L. Find A and Q.", "1 моль газа изотермически сжали при 300 К от 10 л до 5 л. Найдите A и Q."]),
        sol: [t(["A = RT ln(V₂/V₁) = 8,31 · 300 · ln 0,5 = −1729 J.", "A = RT ln(V₂/V₁) = 8.31 · 300 · ln 0.5 = −1729 J.", "A = RT ln(V₂/V₁) = 8,31 · 300 · ln 0,5 = −1729 Дж."]), t(["Q = A = −1729 J — gaz issiqlik beradi.", "Q = A = −1729 J: the gas gives off heat.", "Q = A = −1729 Дж — газ отдаёт теплоту."])],
        ans: t(["A = Q ≈ −1,73 kJ", "A = Q ≈ −1.73 kJ", "A = Q ≈ −1,73 кДж"]) },
      { q: t(["5 L ballondagi azot bosimi 100 kPa dan 300 kPa gacha oshirildi (V = const). Q?", "The pressure of nitrogen in a 5 L cylinder rises from 100 to 300 kPa (V = const). Find Q.", "Давление азота в баллоне 5 л повысили от 100 до 300 кПа (V = const). Найдите Q."]),
        sol: [t(["Q = ΔU = (5/2)VΔp = 2,5 · 5·10⁻³ · 2·10⁵ = 2500 J.", "Q = ΔU = (5/2)VΔp = 2.5 · 5·10⁻³ · 2·10⁵ = 2500 J.", "Q = ΔU = (5/2)VΔp = 2,5 · 5·10⁻³ · 2·10⁵ = 2500 Дж."])],
        ans: t(["2,5 kJ", "2.5 kJ", "2,5 кДж"]) },
    ],
    tips: [t(["Ishoralarga e’tibor bering: gaz issiqlik bersa Q < 0, ustida ish bajarilsa A < 0.", "Watch the signs: Q < 0 if the gas gives off heat, A < 0 if work is done on it.", "Следите за знаками: Q < 0, если газ отдаёт теплоту, A < 0, если над ним совершают работу."]), t(["ΔU faqat ΔT ga bog‘liq — istalgan jarayonda νC_VΔT.", "ΔU depends only on ΔT: νC_VΔT in any process.", "ΔU зависит только от ΔT — в любом процессе νC_VΔT."])],
    tasks: [
      { q: t(["1 mol gaz izobarik ravishda 1 K ga isitilganda bajarilgan ish?", "Work done when 1 mol of gas is heated isobarically by 1 K?", "Работа при изобарном нагревании 1 моля газа на 1 К?"]), ans: t(["8,31 J", "8.31 J", "8,31 Дж"]) },
      { q: t(["4 g geliy izobarik ravishda 100 K ga isitildi. Q?", "4 g of helium is heated isobarically by 100 K. Find Q.", "4 г гелия изобарно нагрели на 100 К. Найдите Q."]), ans: t(["≈ 2,08 kJ", "≈ 2.08 kJ", "≈ 2,08 кДж"]) },
      { q: t(["Havoga izobarik ravishda 7 kJ issiqlik berildi. A va ΔU?", "7 kJ of heat is given to air isobarically. Find A and ΔU.", "Воздуху изобарно сообщили 7 кДж теплоты. Найдите A и ΔU."]), ans: t(["A = 2 kJ, ΔU = 5 kJ", "A = 2 kJ, ΔU = 5 kJ", "A = 2 кДж, ΔU = 5 кДж"]) },
      { q: t(["2 mol gaz 400 K da izotermik ravishda hajmini 2 marta oshirdi. A?", "2 mol of gas doubles its volume isothermally at 400 K. Find A.", "2 моля газа изотермически увеличили объём вдвое при 400 К. Найдите A."]), ans: t(["≈ 4,6 kJ", "≈ 4.6 kJ", "≈ 4,6 кДж"]) },
    ],
  });

  M.am("A11", {
    title: t(["Adiabatik va politropik jarayonlar", "Adiabatic and polytropic processes", "Адиабатный и политропный процессы"]),
    kind: h2, lectures: lec(13), source: src,
    aim: t(["Puasson tenglamalari yordamida adiabatik jarayon parametrlarini va ishini, politropik jarayon issiqlik sig‘imini hisoblash.", "Use Poisson's equations to find parameters and work in adiabatic processes and the heat capacity of polytropic ones.", "По уравнениям Пуассона находить параметры и работу адиабатного процесса и теплоёмкость политропного."]),
    theory: [
      t(["Adiabata: pV^γ = const, TV^(γ−1) = const, T^γ p^(1−γ) = const. Ish A = −ΔU = νC_V(T₁ − T₂) = (p₁V₁ − p₂V₂)/(γ − 1).", "Adiabat: pV^γ = const, TV^(γ−1) = const, T^γ p^(1−γ) = const. Work A = −ΔU = νC_V(T₁ − T₂) = (p₁V₁ − p₂V₂)/(γ − 1).", "Адиабата: pV^γ = const, TV^(γ−1) = const, T^γ p^(1−γ) = const. Работа A = −ΔU = νC_V(T₁ − T₂) = (p₁V₁ − p₂V₂)/(γ − 1)."]),
      t(["Politropa pVⁿ = const, issiqlik sig‘imi C = C_V(n − γ)/(n − 1). 1 < n < γ bo‘lsa C < 0: gaz issiqlik olsa ham soviydi.", "Polytrope pVⁿ = const with heat capacity C = C_V(n − γ)/(n − 1). For 1 < n < γ, C < 0: the gas cools even though it receives heat.", "Политропа pVⁿ = const, теплоёмкость C = C_V(n − γ)/(n − 1). При 1 < n < γ C < 0: газ охлаждается, хотя получает теплоту."]),
    ],
    formulas: [
      { f: "pV^{\\gamma}=\\text{const},\\quad TV^{\\gamma-1}=\\text{const},\\quad T_2=T_1\\left(\\dfrac{p_2}{p_1}\\right)^{\\frac{\\gamma-1}{\\gamma}}", note: t(["Puasson tenglamalari", "Poisson's equations", "уравнения Пуассона"]) },
      { f: "A=\\nu C_V(T_1-T_2)=\\dfrac{p_1V_1-p_2V_2}{\\gamma-1}", note: t(["adiabatik ish", "adiabatic work", "работа при адиабатном процессе"]) },
      { f: "C=C_V\\,\\dfrac{n-\\gamma}{n-1}", note: t(["politropik issiqlik sig‘imi", "polytropic heat capacity", "политропная теплоёмкость"]) },
    ],
    examples: [
      { q: t(["100 kPa va 300 K dagi havo adiabatik ravishda 10 marta siqildi. p₂ va T₂?", "Air at 100 kPa and 300 K is compressed adiabatically tenfold. Find p₂ and T₂.", "Воздух при 100 кПа и 300 К адиабатно сжали в 10 раз. Найдите p₂ и T₂."]),
        sol: [t(["p₂ = 100 · 10^1,4 = 2512 kPa.", "p₂ = 100 · 10^1.4 = 2512 kPa.", "p₂ = 100 · 10^1,4 = 2512 кПа."]), t(["T₂ = 300 · 10^0,4 = 754 K.", "T₂ = 300 · 10^0.4 = 754 K.", "T₂ = 300 · 10^0,4 = 754 К."])],
        ans: t(["≈ 2,5 MPa; ≈ 754 K", "≈ 2.5 MPa; ≈ 754 K", "≈ 2,5 МПа; ≈ 754 К"]) },
      { q: t(["1 mol geliy adiabatik kengayib 600 K dan 300 K gacha soviydi. Ish?", "1 mol of helium expands adiabatically and cools from 600 K to 300 K. Work?", "1 моль гелия адиабатно расширяется, охлаждаясь от 600 К до 300 К. Работа?"]),
        sol: [t(["A = νC_VΔT = 1,5 · 8,31 · 300 = 3740 J.", "A = νC_VΔT = 1.5 · 8.31 · 300 = 3740 J.", "A = νC_VΔT = 1,5 · 8,31 · 300 = 3740 Дж."])],
        ans: t(["≈ 3,74 kJ", "≈ 3.74 kJ", "≈ 3,74 кДж"]) },
      { q: t(["Ikki atomli gaz pV^1,2 = const bo‘yicha siqilmoqda. Molyar issiqlik sig‘imi?", "A diatomic gas is compressed following pV^1.2 = const. Molar heat capacity?", "Двухатомный газ сжимают по закону pV^1,2 = const. Молярная теплоёмкость?"]),
        sol: [t(["C = 20,8 · (1,2 − 1,4)/(1,2 − 1) = −20,8 J/(mol·K).", "C = 20.8 · (1.2 − 1.4)/(1.2 − 1) = −20.8 J/(mol·K).", "C = 20,8 · (1,2 − 1,4)/(1,2 − 1) = −20,8 Дж/(моль·К)."]), t(["Siqilishda gaz qiziydi va issiqlik beradi.", "On compression the gas heats up and gives off heat.", "При сжатии газ нагревается и отдаёт теплоту."])],
        ans: t(["−20,8 J/(mol·K)", "−20.8 J/(mol·K)", "−20,8 Дж/(моль·К)"]) },
    ],
    tips: [t(["Adiabata izotermadan tik: bir xil siqishda bosim ko‘proq ortadi.", "An adiabat is steeper than an isotherm: the same compression raises pressure more.", "Адиабата круче изотермы: при одинаковом сжатии давление растёт сильнее."]), t(["Kalkulyatorda darajani ehtiyotkorlik bilan hisoblang: 10^0,4 = 2,512.", "Evaluate powers carefully on the calculator: 10^0.4 = 2.512.", "Аккуратно вычисляйте степени: 10^0,4 = 2,512."])],
    tasks: [
      { q: t(["300 K dagi havo adiabatik ravishda hajmini 2 marta oshirdi. T₂?", "Air at 300 K doubles its volume adiabatically. Find T₂.", "Воздух при 300 К адиабатно увеличил объём вдвое. Найдите T₂."]), ans: t(["≈ 227 K", "≈ 227 K", "≈ 227 К"]) },
      { q: t(["Velosiped nasosida havo tez 100 kPa dan 400 kPa gacha siqildi (T₁ = 300 K). T₂?", "In a bicycle pump air is quickly compressed from 100 to 400 kPa (T₁ = 300 K). Find T₂.", "В велосипедном насосе воздух быстро сжали от 100 до 400 кПа (T₁ = 300 К). Найдите T₂."]), ans: t(["≈ 446 K", "≈ 446 K", "≈ 446 К"]) },
      { q: t(["Shu siqishda 1 mol havo ustida bajarilgan ish?", "Work done on 1 mol of air in that compression?", "Работа над 1 молем воздуха при этом сжатии?"]), ans: t(["≈ 3 kJ", "≈ 3 kJ", "≈ 3 кДж"]) },
      { q: t(["Izobarik jarayon uchun politropa ko‘rsatkichi n?", "Polytropic index n of an isobaric process?", "Показатель политропы n для изобарного процесса?"]), ans: t(["0", "0", "0"]) },
    ],
  });

  M.am("A12", {
    title: t(["Aylanma jarayonlar. Karno sikli. Issiqlik mashinalari", "Cycles. The Carnot cycle. Heat engines", "Круговые процессы. Цикл Карно. Тепловые машины"]),
    kind: h2, lectures: lec(18, 19), source: src,
    aim: t(["Sikl ishini, issiqlik dvigatellari FIK ini, sovitgich va issiqlik nasosi koeffitsiyentlarini hisoblash.", "Calculate the work of a cycle, the efficiency of heat engines, and the coefficients of refrigerators and heat pumps.", "Вычислять работу цикла, КПД тепловых двигателей, коэффициенты холодильников и тепловых насосов."]),
    theory: [
      t(["Sikl ishi = p–V diagrammadagi yuza = Q₁ − Q₂. FIK η = A/Q₁. Karno: η_K = 1 − T₂/T₁ — eng katta mumkin bo‘lgan FIK.", "The work of a cycle = area on the p–V diagram = Q₁ − Q₂. Efficiency η = A/Q₁. Carnot: η_C = 1 − T₂/T₁, the greatest possible.", "Работа цикла = площадь на p–V-диаграмме = Q₁ − Q₂. КПД η = A/Q₁. Карно: η_К = 1 − T₂/T₁ — наибольший возможный."]),
      t(["Ideal sovitgich: ε = T₂/(T₁ − T₂); ideal issiqlik nasosi: φ = T₁/(T₁ − T₂).", "Ideal refrigerator: ε = T₂/(T₁ − T₂); ideal heat pump: φ = T₁/(T₁ − T₂).", "Идеальный холодильник: ε = T₂/(T₁ − T₂); идеальный тепловой насос: φ = T₁/(T₁ − T₂)."]),
    ],
    formulas: [
      { f: "\\eta=\\dfrac{A}{Q_1}=1-\\dfrac{Q_2}{Q_1}\\le 1-\\dfrac{T_2}{T_1}", note: t(["FIK va Karno chegarasi", "efficiency and the Carnot limit", "КПД и предел Карно"]) },
      { f: "\\varepsilon=\\dfrac{T_2}{T_1-T_2},\\qquad \\varphi=\\dfrac{T_1}{T_1-T_2}", note: t(["ideal sovitgich va issiqlik nasosi", "ideal refrigerator and heat pump", "идеальные холодильник и тепловой насос"]) },
    ],
    examples: [
      { q: t(["Karno mashinasi 227 °C va 27 °C orasida ishlaydi, Q₁ = 10 kJ. η, A, Q₂?", "A Carnot engine works between 227 °C and 27 °C with Q₁ = 10 kJ. Find η, A, Q₂.", "Машина Карно работает между 227 °C и 27 °C, Q₁ = 10 кДж. Найдите η, A, Q₂."]),
        sol: [t(["η = 1 − 300/500 = 0,4.", "η = 1 − 300/500 = 0.4.", "η = 1 − 300/500 = 0,4."]), t(["A = 4 kJ, Q₂ = 6 kJ.", "A = 4 kJ, Q₂ = 6 kJ.", "A = 4 кДж, Q₂ = 6 кДж."])],
        ans: t(["40 %; 4 kJ; 6 kJ", "40 %; 4 kJ; 6 kJ", "40 %; 4 кДж; 6 кДж"]) },
      { q: t(["Real dvigatel FIK 30 %, T₁ = 800 K, T₂ = 300 K. U Karno FIK ining qancha qismi?", "A real engine has 30 % efficiency with T₁ = 800 K and T₂ = 300 K. What fraction of the Carnot efficiency is this?", "КПД реального двигателя 30 %, T₁ = 800 К, T₂ = 300 К. Какую долю КПД Карно он составляет?"]),
        sol: [t(["η_K = 1 − 300/800 = 0,625; 0,30/0,625 = 0,48.", "η_C = 1 − 300/800 = 0.625; 0.30/0.625 = 0.48.", "η_К = 1 − 300/800 = 0,625; 0,30/0,625 = 0,48."])],
        ans: t(["≈ 48 %", "≈ 48 %", "≈ 48 %"]) },
      { q: t(["Muzlatgich: kamera −18 °C, xona 25 °C. Ideal sovitish koeffitsiyenti?", "A freezer at −18 °C in a room at 25 °C. Ideal coefficient of performance?", "Морозильник: камера −18 °C, комната 25 °C. Идеальный холодильный коэффициент?"]),
        sol: [t(["ε = 255/(298 − 255) = 255/43 = 5,9.", "ε = 255/(298 − 255) = 255/43 = 5.9.", "ε = 255/(298 − 255) = 255/43 = 5,9."])],
        ans: t(["≈ 5,9", "≈ 5.9", "≈ 5,9"]) },
    ],
    tips: [t(["Haroratlarni faqat kelvinda qo‘ying.", "Use temperatures only in kelvins.", "Подставляйте температуры только в кельвинах."]), t(["Sikl soat strelkasi bo‘ylab bo‘lsa — dvigatel, teskari bo‘lsa — sovitgich.", "A clockwise cycle is an engine; anticlockwise is a refrigerator.", "Цикл по часовой стрелке — двигатель, против — холодильник."])],
    tasks: [
      { q: t(["Karno FIK 30 %, T₂ = 280 K. T₁?", "Carnot efficiency 30 %, T₂ = 280 K. Find T₁.", "КПД Карно 30 %, T₂ = 280 К. Найдите T₁."]), ans: t(["400 K", "400 K", "400 К"]) },
      { q: t(["Quvvati 50 kW, FIK 25 % dvigatel bir soatda qancha issiqlik oladi?", "How much heat does a 50 kW engine with 25 % efficiency take in per hour?", "Сколько теплоты получает за час двигатель мощностью 50 кВт с КПД 25 %?"]), ans: t(["720 MJ", "720 MJ", "720 МДж"]) },
      { q: t(["To‘g‘ri to‘rtburchak sikl: p 100–300 kPa, V 1–3 L. Sikl ishi?", "A rectangular cycle: p from 100 to 300 kPa, V from 1 to 3 L. Work per cycle?", "Прямоугольный цикл: p 100–300 кПа, V 1–3 л. Работа за цикл?"]), ans: t(["400 J", "400 J", "400 Дж"]) },
      { q: t(["Issiqlik nasosi φ = 4 bilan 2 kW elektr sarflaydi. Uyga beriladigan issiqlik quvvati?", "A heat pump with φ = 4 uses 2 kW of electricity. What heating power does it deliver?", "Тепловой насос с φ = 4 потребляет 2 кВт. Какую тепловую мощность он отдаёт в дом?"]), ans: t(["8 kW", "8 kW", "8 кВт"]) },
    ],
  });

  M.am("A13", {
    title: t(["Entropiya va uning o‘zgarishi", "Entropy and its change", "Энтропия и её изменение"]),
    kind: h2, lectures: lec(20, 21), source: src,
    aim: t(["Fazaviy o‘tish, isitish, aralashtirish va gaz kengayishida entropiya o‘zgarishini hisoblash; statistik ma’nosini tushunish.", "Calculate entropy changes in phase transitions, heating, mixing and gas expansion; understand its statistical meaning.", "Вычислять изменение энтропии при фазовых переходах, нагревании, смешении и расширении газа; понимать её статистический смысл."]),
    theory: [
      t(["ΔS = ∫δQ/T. Fazaviy o‘tishda ΔS = rm/T; isitishda ΔS = mc ln(T₂/T₁); ideal gaz uchun ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁).", "ΔS = ∫δQ/T. For a phase transition ΔS = rm/T; for heating ΔS = mc ln(T₂/T₁); for an ideal gas ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁).", "ΔS = ∫δQ/T. При фазовом переходе ΔS = rm/T; при нагревании ΔS = mc ln(T₂/T₁); для идеального газа ΔS = νC_V ln(T₂/T₁) + νR ln(V₂/V₁)."]),
      t(["Qaytmas jarayonda izolyatsiyalangan sistema entropiyasi ortadi. Bolsman: S = k ln W.", "In an irreversible process the entropy of an isolated system grows. Boltzmann: S = k ln W.", "В необратимом процессе энтропия изолированной системы растёт. Больцман: S = k ln W."]),
    ],
    formulas: [
      { f: "\\Delta S=\\dfrac{rm}{T},\\qquad \\Delta S=mc\\ln\\dfrac{T_2}{T_1}", note: t(["fazaviy o‘tish va isitish", "phase transition and heating", "фазовый переход и нагревание"]) },
      { f: "\\Delta S=\\nu C_V\\ln\\dfrac{T_2}{T_1}+\\nu R\\ln\\dfrac{V_2}{V_1},\\qquad S=k\\ln W", note: t(["ideal gaz; Bolsman formulasi", "ideal gas; Boltzmann's formula", "идеальный газ; формула Больцмана"]) },
    ],
    examples: [
      { q: t(["0 °C dagi 1 kg muz eriganda entropiya o‘zgarishi (λ = 334 kJ/kg)?", "Entropy change when 1 kg of ice melts at 0 °C (λ = 334 kJ/kg)?", "Изменение энтропии при таянии 1 кг льда при 0 °C (λ = 334 кДж/кг)?"]),
        sol: [t(["ΔS = 334 000/273 = 1223 J/K.", "ΔS = 334 000/273 = 1223 J/K.", "ΔS = 334 000/273 = 1223 Дж/К."])],
        ans: t(["≈ 1,22 kJ/K", "≈ 1.22 kJ/K", "≈ 1,22 кДж/К"]) },
      { q: t(["80 °C li 1 kg va 20 °C li 1 kg suv aralashtirildi. Umumiy ΔS?", "1 kg of water at 80 °C is mixed with 1 kg at 20 °C. Total ΔS?", "Смешали 1 кг воды при 80 °C и 1 кг при 20 °C. Общее ΔS?"]),
        sol: [t(["Oxirgi harorat 50 °C = 323 K.", "Final temperature 50 °C = 323 K.", "Конечная температура 50 °C = 323 К."]), t(["ΔS = 4190 · [ln(323/353) + ln(323/293)] = 4190 · (−0,0888 + 0,0974) = +36 J/K.", "ΔS = 4190 · [ln(323/353) + ln(323/293)] = 4190 · (−0.0888 + 0.0974) = +36 J/K.", "ΔS = 4190 · [ln(323/353) + ln(323/293)] = 4190 · (−0,0888 + 0,0974) = +36 Дж/К."])],
        ans: t(["≈ +36 J/K", "≈ +36 J/K", "≈ +36 Дж/К"]) },
      { q: t(["1 mol gaz bo‘shliqqa kengayib hajmini 3 marta oshirdi. ΔS?", "1 mol of gas expands freely to three times its volume. ΔS?", "1 моль газа расширился в пустоту, увеличив объём втрое. ΔS?"]),
        sol: [t(["ΔS = R ln 3 = 8,31 · 1,099 = 9,13 J/K.", "ΔS = R ln 3 = 8.31 · 1.099 = 9.13 J/K.", "ΔS = R ln 3 = 8,31 · 1,099 = 9,13 Дж/К."])],
        ans: t(["≈ 9,1 J/K", "≈ 9.1 J/K", "≈ 9,1 Дж/К"]) },
    ],
    tips: [t(["Qaytmas jarayon uchun ham ΔS ni qaytar yo‘l bo‘yicha hisoblang.", "Even for an irreversible process compute ΔS along a reversible path.", "Даже для необратимого процесса считайте ΔS по обратимому пути."]), t(["Issiqlik beruvchi jism entropiyasi kamayadi, ammo umumiy entropiya ortadi.", "The entropy of the body giving off heat falls, but total entropy rises.", "Энтропия тела, отдающего теплоту, уменьшается, но общая энтропия растёт."])],
    tasks: [
      { q: t(["100 °C da 100 g suv bug‘ga aylanganda ΔS (r = 2,26 MJ/kg)?", "ΔS when 100 g of water boils at 100 °C (r = 2.26 MJ/kg)?", "ΔS при выкипании 100 г воды при 100 °C (r = 2,26 МДж/кг)?"]), ans: t(["≈ 606 J/K", "≈ 606 J/K", "≈ 606 Дж/К"]) },
      { q: t(["2 mol gaz izotermik ravishda hajmini 2 marta oshirdi. ΔS?", "2 mol of gas doubles its volume isothermally. ΔS?", "2 моля газа изотермически удвоили объём. ΔS?"]), ans: t(["≈ 11,5 J/K", "≈ 11.5 J/K", "≈ 11,5 Дж/К"]) },
      { q: t(["1000 J issiqlik 500 K manbadan 300 K manbaga o‘tdi. Umumiy ΔS?", "1000 J of heat flows from a 500 K reservoir to a 300 K one. Total ΔS?", "1000 Дж теплоты перешли от резервуара 500 К к резервуару 300 К. Общее ΔS?"]), ans: t(["≈ +1,33 J/K", "≈ +1.33 J/K", "≈ +1,33 Дж/К"]) },
      { q: t(["4 ta molekula idishning ikki yarmida. Hammasi bir yarmida bo‘lish ehtimolligi?", "4 molecules in the two halves of a vessel. Probability that all are in one half?", "4 молекулы в двух половинах сосуда. Вероятность, что все в одной половине?"]), ans: t(["2/16 = 0,125", "2/16 = 0.125", "2/16 = 0,125"]) },
    ],
  });

  M.am("A14", {
    title: t(["Real gazlar. Van-der-Vaals tenglamasi. Fazaviy o‘tishlar", "Real gases. The van der Waals equation. Phase transitions", "Реальные газы. Уравнение Ван-дер-Ваальса. Фазовые переходы"]),
    kind: h2, lectures: lec(23, 24, 26), source: src,
    aim: t(["Van-der-Vaals tenglamasi, kritik parametrlar va Klapeyron–Klauzius tenglamasi bilan hisoblash.", "Calculate with the van der Waals equation, critical parameters and the Clausius–Clapeyron equation.", "Проводить расчёты по уравнению Ван-дер-Ваальса, критическим параметрам и уравнению Клапейрона–Клаузиуса."]),
    theory: [
      t(["(p + a/V_m²)(V_m − b) = RT. Kritik parametrlar: V_k = 3b, p_k = a/(27b²), T_k = 8a/(27Rb); teskari: b = RT_k/(8p_k), a = 27R²T_k²/(64p_k).", "(p + a/V_m²)(V_m − b) = RT. Critical parameters: V_c = 3b, p_c = a/(27b²), T_c = 8a/(27Rb); inversely b = RT_c/(8p_c), a = 27R²T_c²/(64p_c).", "(p + a/V_m²)(V_m − b) = RT. Критические параметры: V_к = 3b, p_к = a/(27b²), T_к = 8a/(27Rb); обратно b = RT_к/(8p_к), a = 27R²T_к²/(64p_к)."]),
      t(["Bug‘ uchun Klapeyron–Klauzius tenglamasining integral ko‘rinishi: ln(p₂/p₁) = −(rM/R)(1/T₂ − 1/T₁).", "Integrated Clausius–Clapeyron equation for vapour: ln(p₂/p₁) = −(rM/R)(1/T₂ − 1/T₁).", "Интегральная форма уравнения Клапейрона–Клаузиуса для пара: ln(p₂/p₁) = −(rM/R)(1/T₂ − 1/T₁)."]),
    ],
    formulas: [
      { f: "p=\\dfrac{RT}{V_m-b}-\\dfrac{a}{V_m^{2}}", note: t(["Van-der-Vaals tenglamasi (1 mol)", "van der Waals equation (1 mol)", "уравнение Ван-дер-Ваальса (1 моль)"]) },
      { f: "T_k=\\dfrac{8a}{27Rb},\\quad p_k=\\dfrac{a}{27b^{2}},\\quad T_{inv}=\\dfrac{2a}{Rb}", note: t(["kritik va inversiya haroratlari", "critical and inversion temperatures", "критическая температура и температура инверсии"]) },
      { f: "\\ln\\dfrac{p_2}{p_1}=-\\dfrac{rM}{R}\\left(\\dfrac{1}{T_2}-\\dfrac{1}{T_1}\\right)", note: t(["Klapeyron–Klauzius (bug‘)", "Clausius–Clapeyron (vapour)", "Клапейрон–Клаузиус (пар)"]) },
    ],
    examples: [
      { q: t(["CO₂ uchun a = 0,364 Pa·m⁶/mol², b = 4,27·10⁻⁵ m³/mol. Kritik parametrlar?", "For CO₂ a = 0.364 Pa·m⁶/mol², b = 4.27·10⁻⁵ m³/mol. Critical parameters?", "Для CO₂ a = 0,364 Па·м⁶/моль², b = 4,27·10⁻⁵ м³/моль. Критические параметры?"]),
        sol: [t(["T_k = 8 · 0,364/(27 · 8,31 · 4,27·10⁻⁵) = 304 K.", "T_c = 8 · 0.364/(27 · 8.31 · 4.27·10⁻⁵) = 304 K.", "T_к = 8 · 0,364/(27 · 8,31 · 4,27·10⁻⁵) = 304 К."]), t(["p_k = 0,364/(27 · 1,82·10⁻⁹) = 7,4 MPa; V_k = 3b = 1,28·10⁻⁴ m³/mol.", "p_c = 0.364/(27 · 1.82·10⁻⁹) = 7.4 MPa; V_c = 3b = 1.28·10⁻⁴ m³/mol.", "p_к = 0,364/(27 · 1,82·10⁻⁹) = 7,4 МПа; V_к = 3b = 1,28·10⁻⁴ м³/моль."])],
        ans: t(["304 K; 7,4 MPa; 128 cm³/mol", "304 K; 7.4 MPa; 128 cm³/mol", "304 К; 7,4 МПа; 128 см³/моль"]) },
      { q: t(["Azot uchun T_k = 126,2 K, p_k = 3,39 MPa. a va b ni toping.", "For nitrogen T_c = 126.2 K, p_c = 3.39 MPa. Find a and b.", "Для азота T_к = 126,2 К, p_к = 3,39 МПа. Найдите a и b."]),
        sol: [t(["b = 8,31 · 126,2/(8 · 3,39·10⁶) = 3,87·10⁻⁵ m³/mol.", "b = 8.31 · 126.2/(8 · 3.39·10⁶) = 3.87·10⁻⁵ m³/mol.", "b = 8,31 · 126,2/(8 · 3,39·10⁶) = 3,87·10⁻⁵ м³/моль."]), t(["a = 27 · 8,31² · 126,2²/(64 · 3,39·10⁶) = 0,137 Pa·m⁶/mol².", "a = 27 · 8.31² · 126.2²/(64 · 3.39·10⁶) = 0.137 Pa·m⁶/mol².", "a = 27 · 8,31² · 126,2²/(64 · 3,39·10⁶) = 0,137 Па·м⁶/моль²."])],
        ans: t(["a ≈ 0,137; b ≈ 3,9·10⁻⁵", "a ≈ 0.137; b ≈ 3.9·10⁻⁵", "a ≈ 0,137; b ≈ 3,9·10⁻⁵"]) },
      { q: t(["70 kPa bosimda suv qanday haroratda qaynaydi (r = 2,26 MJ/kg)?", "At what temperature does water boil at 70 kPa (r = 2.26 MJ/kg)?", "При какой температуре кипит вода при давлении 70 кПа (r = 2,26 МДж/кг)?"]),
        sol: [t(["rM = 2,26·10⁶ · 0,018 = 40 680 J/mol; ln(70/101,3) = −0,370.", "rM = 2.26·10⁶ · 0.018 = 40 680 J/mol; ln(70/101.3) = −0.370.", "rM = 2,26·10⁶ · 0,018 = 40 680 Дж/моль; ln(70/101,3) = −0,370."]), t(["1/T₂ = 1/373 + 0,370 · 8,31/40 680 = 0,002755 ⇒ T₂ = 363 K ≈ 90 °C.", "1/T₂ = 1/373 + 0.370 · 8.31/40 680 = 0.002755 ⇒ T₂ = 363 K ≈ 90 °C.", "1/T₂ = 1/373 + 0,370 · 8,31/40 680 = 0,002755 ⇒ T₂ = 363 К ≈ 90 °C."])],
        ans: t(["≈ 90 °C", "≈ 90 °C", "≈ 90 °C"]) },
    ],
    tips: [t(["a va b ning birliklarini tekshiring: a — Pa·m⁶/mol², b — m³/mol.", "Check the units: a in Pa·m⁶/mol², b in m³/mol.", "Проверяйте единицы: a — Па·м⁶/моль², b — м³/моль."]), t(["Siyrak gazda Van-der-Vaals tuzatmalari kichik — natija ideal gazga yaqin chiqishi kerak.", "In a dilute gas the van der Waals corrections are small, so the result should be close to the ideal gas.", "В разреженном газе поправки Ван-дер-Ваальса малы — результат должен быть близок к идеальному газу."])],
    tasks: [
      { q: t(["Azot uchun (a = 0,137, b = 3,87·10⁻⁵) inversiya harorati?", "Inversion temperature of nitrogen (a = 0.137, b = 3.87·10⁻⁵)?", "Температура инверсии азота (a = 0,137, b = 3,87·10⁻⁵)?"]), ans: t(["≈ 850 K", "≈ 850 K", "≈ 850 К"]) },
      { q: t(["1 L idishdagi 1 mol azot bosimi 300 K da (Van-der-Vaals bo‘yicha)?", "Pressure of 1 mol of nitrogen in 1 L at 300 K (van der Waals)?", "Давление 1 моля азота в 1 л при 300 К (по Ван-дер-Ваальсу)?"]), ans: t(["≈ 2,46 MPa (ideal: 2,49)", "≈ 2.46 MPa (ideal: 2.49)", "≈ 2,46 МПа (идеальный: 2,49)"]) },
      { q: t(["Bosimli qozonda suv 120 °C da qaynaydi. Ichki bosim?", "In a pressure cooker water boils at 120 °C. What is the pressure inside?", "В скороварке вода кипит при 120 °C. Каково давление внутри?"]), ans: t(["≈ 197 kPa", "≈ 197 kPa", "≈ 197 кПа"]) },
      { q: t(["1 kg CO₂ ning kritik hajmi?", "Critical volume of 1 kg of CO₂?", "Критический объём 1 кг CO₂?"]), ans: t(["≈ 2,9 L", "≈ 2.9 L", "≈ 2,9 л"]) },
    ],
  });

  M.am("A15", {
    title: t(["Suyuqlik va qattiq jismlarning xossalari", "Properties of liquids and solids", "Свойства жидкостей и твёрдых тел"]),
    kind: h2, lectures: lec(27, 28, 30), source: src,
    aim: t(["Sirt taranglik, Laplas bosimi, kapillyarlik, issiqlikdan kengayish va qattiq jismlar issiqlik sig‘imiga oid masalalarni yechish.", "Solve problems on surface tension, Laplace pressure, capillarity, thermal expansion and the heat capacity of solids.", "Решать задачи на поверхностное натяжение, давление Лапласа, капиллярность, тепловое расширение и теплоёмкость твёрдых тел."]),
    theory: [
      t(["σ = F/l = A/ΔS; Δp = 2σ/R (sovun pufagi 4σ/R); h = 2σ cos θ/(ρgr).", "σ = F/l = A/ΔS; Δp = 2σ/R (soap bubble 4σ/R); h = 2σ cos θ/(ρgr).", "σ = F/l = A/ΔS; Δp = 2σ/R (мыльный пузырь 4σ/R); h = 2σ cos θ/(ρgr)."]),
      t(["Issiqlikdan kengayish Δl = αl₀ΔT, ΔV = βV₀ΔT. Dyulong–Pti: C_μ = 3R, solishtirma c = 3R/M.", "Thermal expansion Δl = αl₀ΔT, ΔV = βV₀ΔT. Dulong–Petit: C_μ = 3R, specific c = 3R/M.", "Тепловое расширение Δl = αl₀ΔT, ΔV = βV₀ΔT. Дюлонг–Пти: C_μ = 3R, удельная c = 3R/M."]),
    ],
    formulas: [
      { f: "h=\\dfrac{2\\sigma\\cos\\theta}{\\rho g r},\\qquad \\Delta p=\\dfrac{2\\sigma}{R}", note: t(["Jyuren formulasi, Laplas bosimi", "Jurin's law, Laplace pressure", "формула Жюрена, давление Лапласа"]) },
      { f: "\\Delta l=\\alpha l_0\\Delta T,\\qquad \\Delta V=\\beta V_0\\Delta T", note: t(["issiqlikdan kengayish", "thermal expansion", "тепловое расширение"]) },
      { f: "c=\\dfrac{3R}{M}", note: t(["Dyulong–Pti qonuni", "Dulong–Petit law", "закон Дюлонга–Пти"]) },
    ],
    examples: [
      { q: t(["Radiusi 0,5 mm kapillyarda suv qancha ko‘tariladi (σ = 0,073 N/m, θ = 0)?", "How high does water rise in a capillary of radius 0.5 mm (σ = 0.073 N/m, θ = 0)?", "На какую высоту поднимется вода в капилляре радиусом 0,5 мм (σ = 0,073 Н/м, θ = 0)?"]),
        sol: [t(["h = 2 · 0,073/(1000 · 9,81 · 5·10⁻⁴) = 0,030 m.", "h = 2 · 0.073/(1000 · 9.81 · 5·10⁻⁴) = 0.030 m.", "h = 2 · 0,073/(1000 · 9,81 · 5·10⁻⁴) = 0,030 м."])],
        ans: t(["≈ 3,0 cm", "≈ 3.0 cm", "≈ 3,0 см"]) },
      { q: t(["Radiusi 2 cm sovun pufagidagi qo‘shimcha bosim (σ = 0,04 N/m)?", "Excess pressure in a soap bubble of radius 2 cm (σ = 0.04 N/m)?", "Добавочное давление в мыльном пузыре радиусом 2 см (σ = 0,04 Н/м)?"]),
        sol: [t(["Ikki sirt: Δp = 4σ/R = 4 · 0,04/0,02 = 8 Pa.", "Two surfaces: Δp = 4σ/R = 4 · 0.04/0.02 = 8 Pa.", "Две поверхности: Δp = 4σ/R = 4 · 0,04/0,02 = 8 Па."])],
        ans: t(["8 Pa", "8 Pa", "8 Па"]) },
      { q: t(["25 m po‘lat rels 40 K ga isiganda qancha uzayadi (α = 1,2·10⁻⁵ K⁻¹)?", "How much does a 25 m steel rail lengthen when heated by 40 K (α = 1.2·10⁻⁵ K⁻¹)?", "На сколько удлинится стальной рельс 25 м при нагревании на 40 К (α = 1,2·10⁻⁵ К⁻¹)?"]),
        sol: [t(["Δl = 1,2·10⁻⁵ · 25 · 40 = 0,012 m.", "Δl = 1.2·10⁻⁵ · 25 · 40 = 0.012 m.", "Δl = 1,2·10⁻⁵ · 25 · 40 = 0,012 м."])],
        ans: t(["12 mm", "12 mm", "12 мм"]) },
      { q: t(["Dyulong–Pti bo‘yicha misning solishtirma issiqlik sig‘imi (M = 63,5 g/mol)?", "Specific heat of copper by Dulong–Petit (M = 63.5 g/mol)?", "Удельная теплоёмкость меди по Дюлонгу–Пти (M = 63,5 г/моль)?"]),
        sol: [t(["c = 3 · 8,31/0,0635 = 393 J/(kg·K) (tajriba: 385).", "c = 3 · 8.31/0.0635 = 393 J/(kg·K) (experiment: 385).", "c = 3 · 8,31/0,0635 = 393 Дж/(кг·К) (опыт: 385)."])],
        ans: t(["≈ 393 J/(kg·K)", "≈ 393 J/(kg·K)", "≈ 393 Дж/(кг·К)"]) },
    ],
    tips: [t(["Sovun pufagida ikki sirt bor — 4σ/R; tomchida bitta — 2σ/R.", "A soap bubble has two surfaces (4σ/R); a drop has one (2σ/R).", "У мыльного пузыря две поверхности — 4σ/R; у капли одна — 2σ/R."]), t(["Ho‘llamaydigan suyuqlikda cos θ < 0 — suyuqlik pastga tushadi.", "For a non-wetting liquid cos θ < 0 and the liquid is depressed.", "Для несмачивающей жидкости cos θ < 0 — жидкость опускается."])],
    tasks: [
      { q: t(["Radiusi 1 mm shisha naydagi simob sathining pasayishi (σ = 0,47 N/m, θ = 140°, ρ = 13 600 kg/m³)?", "Depression of mercury in a glass tube of radius 1 mm (σ = 0.47 N/m, θ = 140°, ρ = 13 600 kg/m³)?", "Опускание ртути в стеклянной трубке радиусом 1 мм (σ = 0,47 Н/м, θ = 140°, ρ = 13 600 кг/м³)?"]), ans: t(["≈ 5,4 mm", "≈ 5.4 mm", "≈ 5,4 мм"]) },
      { q: t(["1 L suv 50 K ga isitilganda hajmi qancha ortadi (β = 2,1·10⁻⁴ K⁻¹)?", "How much does 1 L of water expand when heated by 50 K (β = 2.1·10⁻⁴ K⁻¹)?", "На сколько увеличится объём 1 л воды при нагревании на 50 К (β = 2,1·10⁻⁴ К⁻¹)?"]), ans: t(["≈ 10,5 mL", "≈ 10.5 mL", "≈ 10,5 мл"]) },
      { q: t(["Dyulong–Pti bo‘yicha alyuminiy uchun c (M = 27 g/mol)?", "c for aluminium by Dulong–Petit (M = 27 g/mol)?", "c алюминия по Дюлонгу–Пти (M = 27 г/моль)?"]), ans: t(["≈ 920 J/(kg·K)", "≈ 920 J/(kg·K)", "≈ 920 Дж/(кг·К)"]) },
      { q: t(["Yuzasi 10 cm² sovun pardasini (ikki tomonli) hosil qilish ishi (σ = 0,04 N/m)?", "Work to form a two-sided soap film of area 10 cm² (σ = 0.04 N/m)?", "Работа по образованию двусторонней мыльной плёнки площадью 10 см² (σ = 0,04 Н/м)?"]), ans: t(["8·10⁻⁵ J", "8·10⁻⁵ J", "8·10⁻⁵ Дж"]) },
    ],
  });
})(window.MOL);
