/* Elektr va magnetizm — amaliy mashg'ulotlar 9–15 */
(function (E) {
  const L3 = E.L3, h2 = E.amH, lec = E.amLec, src = E.amSrc;
  const t = (a) => L3(a);
  const ex = (q, sol, ans) => ({ q: t(q), sol: sol.map(t), ans: t(ans) });
  const tk = (q, ans) => ({ q: t(q), ans: t(ans) });
  const fm = (f, n) => ({ f, note: t(n) });

  E.am("A09", {
    title: t(["Amper va Lorens kuchlari. Zarralar harakati. Xoll effekti", "Ampère and Lorentz forces. Particle motion. The Hall effect", "Силы Ампера и Лоренца. Движение частиц. Эффект Холла"]),
    kind: h2, lectures: lec(18, 21), source: src,
    aim: t(["Tokli o‘tkazgich va ramkaga ta’sir qiluvchi kuch va momentni, zaryadli zarra trayektoriyasini va Xoll kuchlanishini hisoblash.", "Calculate the force and torque on a current-carrying conductor and loop, the trajectory of a charged particle and the Hall voltage.", "Рассчитывать силу и момент, действующие на проводник и рамку с током, траекторию заряженной частицы и напряжение Холла."]),
    theory: [
      t(["Amper kuchi F = IlB sin α, yo‘nalishi chap qo‘l qoidasi bilan. Ramkaga moment M = p_mB sin α, p_m = NIS. Parallel toklar orasida F/l = μ₀I₁I₂/(2πd).", "The Ampère force is F = IlB sin α, its direction by the left-hand rule. The torque on a loop is M = p_mB sin α, p_m = NIS. Between parallel currents F/l = μ₀I₁I₂/(2πd).", "Сила Ампера F = IlB sin α, направление — по правилу левой руки. Момент на рамку M = p_mB sin α, p_m = NIS. Между параллельными токами F/l = μ₀I₁I₂/(2πd)."]),
      t(["Lorens kuchi F = qvB sin α ish bajarmaydi. Perpendikulyar uchgan zarra R = mv/(qB) aylana chizadi, T = 2πm/(qB). Tezlik selektori v = E/B. Xoll kuchlanishi U_H = IB/(nqd).", "The Lorentz force F = qvB sin α does no work. A particle entering perpendicularly moves in a circle R = mv/(qB), T = 2πm/(qB). Velocity selector v = E/B. Hall voltage U_H = IB/(nqd).", "Сила Лоренца F = qvB sin α работы не совершает. Частица, влетевшая перпендикулярно, движется по окружности R = mv/(qB), T = 2πm/(qB). Селектор скоростей v = E/B. Напряжение Холла U_H = IB/(nqd)."]),
    ],
    formulas: [
      fm("F=IlB\\sin\\alpha,\\qquad M=NISB\\sin\\alpha", ["Amper kuchi va moment", "Ampère force and torque", "сила Ампера и момент"]),
      fm("R=\\dfrac{mv}{qB},\\qquad T=\\dfrac{2\\pi m}{qB}", ["aylana bo‘ylab harakat", "circular motion", "движение по окружности"]),
      fm("v=\\dfrac{E}{B},\\qquad U_H=\\dfrac{IB}{nqd}", ["selektor va Xoll effekti", "selector and Hall effect", "селектор и эффект Холла"]),
    ],
    examples: [
      ex(["0,5 m sim, I = 4 A, B = 0,2 T maydonga 30° burchak ostida. Kuch?", "A 0.5 m wire, I = 4 A, at 30° to a field B = 0.2 T. The force?", "Провод 0,5 м, I = 4 А, под углом 30° к полю B = 0,2 Тл. Сила?"], [["F = IlB sin α = 4·0,5·0,2·0,5 = 0,2 N.", "F = IlB sin α = 4·0.5·0.2·0.5 = 0.2 N.", "F = IlB sin α = 4·0,5·0,2·0,5 = 0,2 Н."]], ["0,2 N", "0.2 N", "0,2 Н"]),
      ex(["1 kV dan tezlangan elektron B = 1 mT maydonga perpendikulyar uchib kiradi. Radius va davr?", "An electron accelerated through 1 kV enters a field B = 1 mT perpendicularly. Radius and period?", "Электрон, ускоренный 1 кВ, влетает перпендикулярно в поле B = 1 мТл. Радиус и период?"],
        [["v = √(2eU/m) = √(2·1,76·10¹¹·10³) ≈ 1,88·10⁷ m/s.", "v = √(2eU/m) = √(2·1.76·10¹¹·10³) ≈ 1.88·10⁷ m/s.", "v = √(2eU/m) = √(2·1,76·10¹¹·10³) ≈ 1,88·10⁷ м/с."], ["R = v/((e/m)B) = 1,88·10⁷/(1,76·10⁸) ≈ 0,107 m; T = 2π/((e/m)B) ≈ 3,6·10⁻⁸ s.", "R = v/((e/m)B) = 1.88·10⁷/(1.76·10⁸) ≈ 0.107 m; T = 2π/((e/m)B) ≈ 3.6·10⁻⁸ s.", "R = v/((e/m)B) = 1,88·10⁷/(1,76·10⁸) ≈ 0,107 м; T = 2π/((e/m)B) ≈ 3,6·10⁻⁸ с."]], ["≈ 10,7 cm; 36 ns", "≈ 10.7 cm; 36 ns", "≈ 10,7 см; 36 нс"]),
      ex(["N = 100 o‘ramli, S = 4 cm² ramkadan 0,1 A tok o‘tadi, B = 0,5 T. Eng katta moment?", "A loop of N = 100 turns, S = 4 cm², carries 0.1 A in B = 0.5 T. The maximum torque?", "Рамка из N = 100 витков, S = 4 см², ток 0,1 А, B = 0,5 Тл. Максимальный момент?"], [["M_max = NISB = 100·0,1·4·10⁻⁴·0,5 = 2·10⁻³ N·m.", "M_max = NISB = 100·0.1·4·10⁻⁴·0.5 = 2·10⁻³ N·m.", "M_max = NISB = 100·0,1·4·10⁻⁴·0,5 = 2·10⁻³ Н·м."]], ["2 mN·m", "2 mN·m", "2 мН·м"]),
    ],
    tips: [t(["Manfiy zaryad uchun chap qo‘l qoidasidan topilgan yo‘nalishni teskarisiga o‘zgartiring.", "For a negative charge reverse the direction found by the left-hand rule.", "Для отрицательного заряда меняйте направление, найденное по правилу левой руки, на противоположное."]), t(["Zarra energiyasi berilgan bo‘lsa, avval impulsni toping: p = √(2mW).", "If the particle's energy is given, first find its momentum: p = √(2mW).", "Если дана энергия частицы, сначала найдите импульс: p = √(2mW)."])],
    tasks: [
      tk(["v = 10⁶ m/s proton B = 0,5 T maydonda. Aylana radiusi?", "A proton with v = 10⁶ m/s in B = 0.5 T. Radius?", "Протон со скоростью 10⁶ м/с в поле 0,5 Тл. Радиус?"], ["≈ 2,1 cm", "≈ 2.1 cm", "≈ 2,1 см"]),
      tk(["5 cm oraliqdagi 10 A va 20 A parallel toklar orasidagi birlik uzunlikka kuch?", "The force per unit length between parallel currents of 10 A and 20 A 5 cm apart?", "Сила на единицу длины между параллельными токами 10 А и 20 А на расстоянии 5 см?"], ["8·10⁻⁴ N/m", "8·10⁻⁴ N/m", "8·10⁻⁴ Н/м"]),
      tk(["E = 10⁴ V/m, B = 0,02 T selektor qaysi tezlikni o‘tkazadi?", "Which speed does a selector with E = 10⁴ V/m, B = 0.02 T pass?", "Какую скорость пропускает селектор с E = 10⁴ В/м, B = 0,02 Тл?"], ["5·10⁵ m/s", "5·10⁵ m/s", "5·10⁵ м/с"]),
      tk(["Qalinligi 0,1 mm mis tasma, I = 5 A, B = 1 T (n = 8,5·10²⁸ m⁻³). Xoll kuchlanishi?", "A copper strip 0.1 mm thick, I = 5 A, B = 1 T (n = 8.5·10²⁸ m⁻³). Hall voltage?", "Медная полоска толщиной 0,1 мм, I = 5 А, B = 1 Тл (n = 8,5·10²⁸ м⁻³). Напряжение Холла?"], ["≈ 3,7 μV", "≈ 3.7 μV", "≈ 3,7 мкВ"]),
    ],
  });

  E.am("A10", {
    title: t(["Toklar maydonini hisoblash: Bio–Savar–Laplas va to‘liq tok qonuni", "Calculating fields of currents: Biot–Savart–Laplace and Ampère's law", "Расчёт полей токов: закон Био–Савара–Лапласа и закон полного тока"]),
    kind: h2, lectures: lec(19, 20), source: src,
    aim: t(["To‘g‘ri, aylanma toklar, solenoid va toroid maydonini topish; superpozitsiya va sirkulyatsiya teoremasini qo‘llash.", "Find the fields of straight and circular currents, solenoids and toroids; apply superposition and the circulation theorem.", "Находить поля прямого и кругового токов, соленоида и тороида; применять суперпозицию и теорему о циркуляции."]),
    theory: [
      t(["Bio–Savar–Laplas qonuni dB = (μ₀/4π)I dl × r/r³. Cheksiz sim B = μ₀I/(2πr), halqa markazi B = μ₀I/(2R), o‘qda B = μ₀IR²/[2(R² + x²)^(3/2)].", "Biot–Savart–Laplace: dB = (μ₀/4π)I dl × r/r³. Infinite wire B = μ₀I/(2πr), ring centre B = μ₀I/(2R), on the axis B = μ₀IR²/[2(R² + x²)^(3/2)].", "Закон Био–Савара–Лапласа dB = (μ₀/4π)I dl × r/r³. Бесконечный провод B = μ₀I/(2πr), центр кольца B = μ₀I/(2R), на оси B = μ₀IR²/[2(R² + x²)^(3/2)]."]),
      t(["Simmetrik hollarda ∮B·dl = μ₀ΣI: solenoid B = μ₀nI, toroid B = μ₀NI/(2πr), qalin sim ichida B = μ₀Ir/(2πR²). Bir nechta manba maydonlari vektor qo‘shiladi.", "In symmetric cases ∮B·dl = μ₀ΣI: solenoid B = μ₀nI, toroid B = μ₀NI/(2πr), inside a thick wire B = μ₀Ir/(2πR²). The fields of several sources add as vectors.", "В симметричных случаях ∮B·dl = μ₀ΣI: соленоид B = μ₀nI, тороид B = μ₀NI/(2πr), внутри толстого провода B = μ₀Ir/(2πR²). Поля нескольких источников складываются векторно."]),
    ],
    formulas: [
      fm("B=\\dfrac{\\mu_0I}{2\\pi r},\\qquad B_0=\\dfrac{\\mu_0I}{2R}", ["to‘g‘ri tok va halqa markazi", "straight current and ring centre", "прямой ток и центр кольца"]),
      fm("B(x)=\\dfrac{\\mu_0IR^{2}}{2\\left(R^{2}+x^{2}\\right)^{3/2}}", ["halqa o‘qida", "on the ring axis", "на оси кольца"]),
      fm("B=\\mu_0nI,\\qquad B=\\dfrac{\\mu_0NI}{2\\pi r}", ["solenoid va toroid", "solenoid and toroid", "соленоид и тороид"]),
    ],
    examples: [
      ex(["10 A tokli to‘g‘ri simdan 5 cm dagi B?", "B at 5 cm from a straight wire with 10 A?", "B на расстоянии 5 см от прямого провода с током 10 А?"], [["B = 2·10⁻⁷·10/0,05 = 4·10⁻⁵ T.", "B = 2·10⁻⁷·10/0.05 = 4·10⁻⁵ T.", "B = 2·10⁻⁷·10/0,05 = 4·10⁻⁵ Тл."]], ["40 μT", "40 μT", "40 мкТл"]),
      ex(["Radiusi 10 cm, 50 o‘ramli g‘altakdan 5 A tok o‘tadi. Markazdagi B?", "A 10 cm coil of 50 turns carries 5 A. B at the centre?", "Катушка радиусом 10 см из 50 витков, ток 5 А. B в центре?"], [["Bitta o‘ram: B₁ = μ₀I/(2R) = 1,257·10⁻⁶·5/0,2 ≈ 3,14·10⁻⁵ T.", "One turn: B₁ = μ₀I/(2R) = 1.257·10⁻⁶·5/0.2 ≈ 3.14·10⁻⁵ T.", "Один виток: B₁ = μ₀I/(2R) = 1,257·10⁻⁶·5/0,2 ≈ 3,14·10⁻⁵ Тл."], ["B = NB₁ ≈ 1,57·10⁻³ T.", "B = NB₁ ≈ 1.57·10⁻³ T.", "B = NB₁ ≈ 1,57·10⁻³ Тл."]], ["≈ 1,57 mT", "≈ 1.57 mT", "≈ 1,57 мТл"]),
      ex(["l = 40 cm, N = 800 o‘ramli solenoiddan 2 A o‘tadi. Ichidagi B va S = 5 cm² kesim orqali oqim?", "A solenoid l = 40 cm with N = 800 turns carries 2 A. B inside and the flux through S = 5 cm²?", "Соленоид l = 40 см, N = 800 витков, ток 2 А. B внутри и поток через сечение S = 5 см²?"], [["n = 2000 m⁻¹; B = μ₀nI = 1,257·10⁻⁶·2000·2 ≈ 5,0·10⁻³ T.", "n = 2000 m⁻¹; B = μ₀nI = 1.257·10⁻⁶·2000·2 ≈ 5.0·10⁻³ T.", "n = 2000 м⁻¹; B = μ₀nI = 1,257·10⁻⁶·2000·2 ≈ 5,0·10⁻³ Тл."], ["Φ = BS ≈ 2,5·10⁻⁶ Wb.", "Φ = BS ≈ 2.5·10⁻⁶ Wb.", "Φ = BS ≈ 2,5·10⁻⁶ Вб."]], ["5 mT; 2,5 μWb", "5 mT; 2.5 μWb", "5 мТл; 2,5 мкВб"]),
    ],
    tips: [t(["μ₀/(2π) = 2·10⁻⁷ T·m/A — to‘g‘ri tok uchun hisobni tezlashtiradi.", "μ₀/(2π) = 2·10⁻⁷ T·m/A speeds up straight-current calculations.", "μ₀/(2π) = 2·10⁻⁷ Тл·м/А ускоряет расчёты для прямого тока."]), t(["Har bir manba maydoni yo‘nalishini o‘ng parma qoidasi bilan alohida chizing, keyin qo‘shing.", "Draw the direction of each source's field separately by the right-hand screw rule, then add.", "Рисуйте направление поля каждого источника отдельно по правилу правого винта, затем складывайте."])],
    tasks: [
      tk(["10 cm oraliqdagi qarama-qarshi 10 A toklar o‘rtasidagi B?", "B midway between opposite 10 A currents 10 cm apart?", "B посередине между противоположными токами по 10 А на расстоянии 10 см?"], ["8·10⁻⁵ T", "8·10⁻⁵ T", "8·10⁻⁵ Тл"]),
      tk(["N = 500, I = 1 A toroid ichida r = 10 cm dagi B?", "B inside a toroid N = 500, I = 1 A at r = 10 cm?", "B внутри тороида N = 500, I = 1 А при r = 10 см?"], ["1 mT", "1 mT", "1 мТл"]),
      tk(["R = 10 cm, I = 5 A halqa o‘qida x = 10 cm dagi B?", "B on the axis of a ring R = 10 cm, I = 5 A at x = 10 cm?", "B на оси кольца R = 10 см, I = 5 А при x = 10 см?"], ["≈ 11 μT", "≈ 11 μT", "≈ 11 мкТл"]),
      tk(["Radiusi 2 mm sim (I = 10 A) ichida o‘qdan 1 mm dagi B?", "B inside a wire of radius 2 mm (I = 10 A) at 1 mm from the axis?", "B внутри провода радиусом 2 мм (I = 10 А) на расстоянии 1 мм от оси?"], ["0,5 mT", "0.5 mT", "0,5 мТл"]),
    ],
  });

  E.am("A11", {
    title: t(["Moddada magnit maydon. Magnetiklar", "Magnetic field in matter. Magnetic materials", "Магнитное поле в веществе. Магнетики"]),
    kind: h2, lectures: lec(22), source: src,
    aim: t(["H, B, J orasidagi bog‘lanishni qo‘llash, o‘zakli g‘altak maydonini, Kyuri qonuni va chegaraviy shartlarni hisoblash.", "Apply the relations between H, B and J, calculate the field of a cored coil, Curie's law and boundary conditions.", "Применять связь H, B и J, рассчитывать поле катушки с сердечником, закон Кюри и граничные условия."]),
    theory: [
      t(["H = B/μ₀ − J, ∮H·dl = ΣI_erkin; chiziqli magnetikda J = χH, B = μ₀μH, μ = 1 + χ. Solenoid ichida H = nI o‘zakka bog‘liq emas, B esa μ marta ortadi.", "H = B/μ₀ − J, ∮H·dl = ΣI_free; in a linear magnetic J = χH, B = μ₀μH, μ = 1 + χ. Inside a solenoid H = nI does not depend on the core, while B grows μ times.", "H = B/μ₀ − J, ∮H·dl = ΣI_своб; в линейном магнетике J = χH, B = μ₀μH, μ = 1 + χ. В соленоиде H = nI не зависит от сердечника, а B растёт в μ раз."]),
      t(["Paramagnetiklarda χ = C/T, diamagnetiklarda χ < 0 va haroratga bog‘liq emas. Chegarada B_n va H_t uzluksiz, tg α₂/tg α₁ = μ₂/μ₁. Ferromagnetikda μ ≫ 1 va T > T_C da yo‘qoladi.", "In paramagnetics χ = C/T; in diamagnetics χ < 0 and independent of temperature. At a boundary B_n and H_t are continuous, tan α₂/tan α₁ = μ₂/μ₁. In a ferromagnetic μ ≫ 1, vanishing above T_C.", "У парамагнетиков χ = C/T, у диамагнетиков χ < 0 и не зависит от температуры. На границе непрерывны B_n и H_t, tg α₂/tg α₁ = μ₂/μ₁. У ферромагнетика μ ≫ 1 и исчезает при T > T_C."]),
    ],
    formulas: [
      fm("\\vec B=\\mu_0(\\vec H+\\vec J)=\\mu_0\\mu\\vec H,\\qquad \\vec J=\\chi\\vec H", ["moddiy tenglama", "constitutive relation", "материальное уравнение"]),
      fm("\\chi=\\dfrac{C}{T},\\qquad \\chi=\\dfrac{C}{T-T_C}", ["Kyuri va Kyuri–Veys qonunlari", "Curie and Curie–Weiss laws", "законы Кюри и Кюри–Вейса"]),
      fm("\\dfrac{\\operatorname{tg}\\alpha_2}{\\operatorname{tg}\\alpha_1}=\\dfrac{\\mu_2}{\\mu_1}", ["chiziqlar sinishi", "refraction of lines", "преломление линий"]),
    ],
    examples: [
      ex(["n = 2000 m⁻¹, I = 0,5 A solenoidga μ = 1000 temir o‘zak kiritildi. H, B, J?", "An iron core μ = 1000 is placed in a solenoid n = 2000 m⁻¹, I = 0.5 A. H, B, J?", "В соленоид n = 2000 м⁻¹, I = 0,5 А вставлен железный сердечник μ = 1000. H, B, J?"], [["H = nI = 1000 A/m; B = μ₀μH = 1,257·10⁻⁶·10³·10³ ≈ 1,26 T.", "H = nI = 1000 A/m; B = μ₀μH = 1.257·10⁻⁶·10³·10³ ≈ 1.26 T.", "H = nI = 1000 А/м; B = μ₀μH = 1,257·10⁻⁶·10³·10³ ≈ 1,26 Тл."], ["J = (μ − 1)H ≈ 10⁶ A/m — maydonni asosan o‘zak hosil qiladi.", "J = (μ − 1)H ≈ 10⁶ A/m: the field comes mainly from the core.", "J = (μ − 1)H ≈ 10⁶ А/м — поле создаётся в основном сердечником."]], ["10³ A/m; 1,26 T; 10⁶ A/m", "10³ A/m; 1.26 T; 10⁶ A/m", "10³ А/м; 1,26 Тл; 10⁶ А/м"]),
      ex(["300 K da paramagnetik χ = 2·10⁻⁴. 150 K da?", "A paramagnetic has χ = 2·10⁻⁴ at 300 K. At 150 K?", "У парамагнетика при 300 К χ = 2·10⁻⁴. При 150 К?"], [["χ ∝ 1/T: χ = 2·10⁻⁴·300/150 = 4·10⁻⁴.", "χ ∝ 1/T: χ = 2·10⁻⁴·300/150 = 4·10⁻⁴.", "χ ∝ 1/T: χ = 2·10⁻⁴·300/150 = 4·10⁻⁴."]], ["4·10⁻⁴", "4·10⁻⁴", "4·10⁻⁴"]),
      ex(["Temirda n = 8,5·10²⁸ atom/m³, har biri 2,2 μ_B. To‘yinish magnitlanishi va μ₀J?", "Iron has n = 8.5·10²⁸ atoms/m³, each 2.2 μ_B. Saturation magnetisation and μ₀J?", "В железе n = 8,5·10²⁸ атом/м³, каждый 2,2 μ_B. Намагниченность насыщения и μ₀J?"], [["J = n·2,2·μ_B = 8,5·10²⁸·2,2·9,27·10⁻²⁴ ≈ 1,7·10⁶ A/m.", "J = n·2.2·μ_B = 8.5·10²⁸·2.2·9.27·10⁻²⁴ ≈ 1.7·10⁶ A/m.", "J = n·2,2·μ_B = 8,5·10²⁸·2,2·9,27·10⁻²⁴ ≈ 1,7·10⁶ А/м."], ["μ₀J ≈ 2,2 T — temirning to‘yinish induksiyasi.", "μ₀J ≈ 2.2 T: the saturation induction of iron.", "μ₀J ≈ 2,2 Тл — индукция насыщения железа."]], ["≈ 1,7·10⁶ A/m; 2,2 T", "≈ 1.7·10⁶ A/m; 2.2 T", "≈ 1,7·10⁶ А/м; 2,2 Тл"]),
    ],
    tips: [t(["H ni erkin toklardan, keyin B = μ₀μH dan toping — xuddi elektrostatikadagi D va E kabi.", "Find H from the free currents, then B = μ₀μH, just like D and E in electrostatics.", "Находите H по свободным токам, затем B = μ₀μH — как D и E в электростатике."]), t(["Ferromagnetikda μ o‘zgarmas emas: aniq hisob uchun B(H) egri chizig‘idan foydalaning.", "In a ferromagnetic μ is not constant: for accurate work use the B(H) curve.", "У ферромагнетика μ непостоянна: для точного расчёта пользуйтесь кривой B(H)."])],
    tasks: [
      tk(["Vismutda χ = −1,7·10⁻⁴. μ?", "Bismuth has χ = −1.7·10⁻⁴. μ?", "У висмута χ = −1,7·10⁻⁴. μ?"], ["0,99983", "0.99983", "0,99983"]),
      tk(["N = 500, l = 25 cm, I = 1 A, μ = 200 o‘zakli solenoidda H va B?", "H and B in a solenoid N = 500, l = 25 cm, I = 1 A with a core μ = 200?", "H и B в соленоиде N = 500, l = 25 см, I = 1 А с сердечником μ = 200?"], ["2000 A/m; ≈ 0,50 T", "2000 A/m; ≈ 0.50 T", "2000 А/м; ≈ 0,50 Тл"]),
      tk(["Havodan μ = 1000 temirga α₁ = 1° bilan kirgan chiziq qanday burchak hosil qiladi?", "A line entering iron μ = 1000 from air at α₁ = 1°: what angle inside?", "Линия входит из воздуха в железо μ = 1000 под α₁ = 1°. Угол внутри?"], ["≈ 86,7°", "≈ 86.7°", "≈ 86,7°"]),
      tk(["Temir Kyuri nuqtasi Selsiy bo‘yicha?", "The Curie point of iron in Celsius?", "Точка Кюри железа по Цельсию?"], ["≈ 770 °C", "≈ 770 °C", "≈ 770 °C"]),
    ],
  });

  E.am("A12", {
    title: t(["Elektromagnit induksiya", "Electromagnetic induction", "Электромагнитная индукция"]),
    kind: h2, lectures: lec(23), source: src,
    aim: t(["Faradey qonuni va Lens qoidasini qo‘llash; harakatdagi o‘tkazgich, aylanuvchi ramka va uyurmali elektr maydonni hisoblash.", "Apply Faraday's law and Lenz's rule; calculate a moving conductor, a rotating loop and the vortex electric field.", "Применять закон Фарадея и правило Ленца; рассчитывать движущийся проводник, вращающуюся рамку и вихревое электрическое поле."]),
    theory: [
      t(["ℰ = −dΦ/dt, N o‘ramda ℰ = −N dΦ/dt. O‘tgan zaryad q = ΔΦ/R tezlikka bog‘liq emas. Harakatdagi sterjen ℰ = Blv. Aylanuvchi ramka ℰ = NBSω sin ωt.", "ℰ = −dΦ/dt; for N turns ℰ = −N dΦ/dt. The charge passed q = ΔΦ/R does not depend on the rate. A moving rod gives ℰ = Blv. A rotating loop gives ℰ = NBSω sin ωt.", "ℰ = −dΦ/dt, для N витков ℰ = −N dΦ/dt. Прошедший заряд q = ΔΦ/R не зависит от скорости. Движущийся стержень ℰ = Blv. Вращающаяся рамка ℰ = NBSω sin ωt."]),
      t(["Lens qoidasi: induksion tok o‘z sababiga qarshi. Silindrik o‘zgaruvchan maydon ichida uyurmali E = (r/2)dB/dt, tashqarida E = (R²/2r)dB/dt.", "Lenz's rule: the induced current opposes its cause. Inside a cylindrical changing field the vortex E = (r/2)dB/dt, outside E = (R²/2r)dB/dt.", "Правило Ленца: индукционный ток противодействует своей причине. Внутри цилиндрического переменного поля вихревое E = (r/2)dB/dt, снаружи E = (R²/2r)dB/dt."]),
    ],
    formulas: [
      fm("\\mathcal{E}=-N\\dfrac{d\\Phi}{dt},\\qquad q=\\dfrac{|\\Delta\\Phi|}{R}", ["Faradey qonuni va zaryad", "Faraday's law and charge", "закон Фарадея и заряд"]),
      fm("\\mathcal{E}=Blv,\\qquad \\mathcal{E}=NBS\\omega\\sin\\omega t", ["sterjen va ramka", "rod and loop", "стержень и рамка"]),
      fm("E=\\dfrac{r}{2}\\dfrac{dB}{dt}\\ (r<R)", ["uyurmali maydon", "vortex field", "вихревое поле"]),
    ],
    examples: [
      ex(["l = 0,5 m sterjen B = 0,4 T maydonda 10 m/s tezlik bilan rels bo‘ylab harakatlanadi, zanjir R = 0,5 Ω. EYK, tok, tormozlovchi kuch va quvvat?", "A rod l = 0.5 m moves on rails at 10 m/s in B = 0.4 T, circuit R = 0.5 Ω. EMF, current, braking force and power?", "Стержень l = 0,5 м движется по рельсам со скоростью 10 м/с в поле 0,4 Тл, R = 0,5 Ом. ЭДС, ток, тормозящая сила и мощность?"], [["ℰ = Blv = 0,4·0,5·10 = 2 V; I = 4 A.", "ℰ = Blv = 0.4·0.5·10 = 2 V; I = 4 A.", "ℰ = Blv = 0,4·0,5·10 = 2 В; I = 4 А."], ["F = IlB = 0,8 N; P = Fv = 8 W = I²R.", "F = IlB = 0.8 N; P = Fv = 8 W = I²R.", "F = IlB = 0,8 Н; P = Fv = 8 Вт = I²R."]], ["2 V; 4 A; 0,8 N; 8 W", "2 V; 4 A; 0.8 N; 8 W", "2 В; 4 А; 0,8 Н; 8 Вт"]),
      ex(["N = 200, S = 10 cm² g‘altakdagi maydon 0,02 s da 0 dan 0,5 T gacha ortadi. O‘rtacha EYK?", "The field in a coil N = 200, S = 10 cm² rises from 0 to 0.5 T in 0.02 s. Average EMF?", "Поле в катушке N = 200, S = 10 см² растёт от 0 до 0,5 Тл за 0,02 с. Средняя ЭДС?"], [["ℰ = NSΔB/Δt = 200·10⁻³·0,5/0,02 = 5 V.", "ℰ = NSΔB/Δt = 200·10⁻³·0.5/0.02 = 5 V.", "ℰ = NSΔB/Δt = 200·10⁻³·0,5/0,02 = 5 В."]], ["5 V", "5 V", "5 В"]),
      ex(["Generator: N = 50, S = 0,02 m², B = 0,8 T, 3000 ayl/min. EYK amplitudasi?", "Generator: N = 50, S = 0.02 m², B = 0.8 T, 3000 rpm. EMF amplitude?", "Генератор: N = 50, S = 0,02 м², B = 0,8 Тл, 3000 об/мин. Амплитуда ЭДС?"], [["ω = 2π·50 = 314 s⁻¹; ℰ_max = NBSω = 50·0,8·0,02·314 ≈ 251 V.", "ω = 2π·50 = 314 s⁻¹; ℰ_max = NBSω = 50·0.8·0.02·314 ≈ 251 V.", "ω = 2π·50 = 314 с⁻¹; ℰ_max = NBSω = 50·0,8·0,02·314 ≈ 251 В."]], ["≈ 251 V", "≈ 251 V", "≈ 251 В"]),
    ],
    tips: [t(["Avval oqimning boshlang‘ich va oxirgi qiymatlarini aniq yozing, burchakka e’tibor bering: Φ = BS cos α.", "First write the initial and final flux carefully, watching the angle: Φ = BS cos α.", "Сначала аккуратно запишите начальный и конечный поток, следя за углом: Φ = BS cos α."]), t(["Tok yo‘nalishini Lens qoidasi bilan toping, ishorani formuladan chiqarishga urinmang.", "Find the current direction by Lenz's rule rather than from the sign in the formula.", "Направление тока находите по правилу Ленца, а не по знаку в формуле."])],
    tasks: [
      tk(["R = 2 Ω konturda oqim 4 mWb ga o‘zgardi. O‘tgan zaryad?", "The flux through a loop R = 2 Ω changes by 4 mWb. The charge passed?", "Поток через контур R = 2 Ом изменился на 4 мВб. Прошедший заряд?"], ["2 mC", "2 mC", "2 мКл"]),
      tk(["Qanotlari 30 m samolyot 250 m/s tezlikda, B ning vertikal tashkil etuvchisi 5·10⁻⁵ T. Qanot uchlari orasidagi EYK?", "A plane with 30 m wingspan at 250 m/s, vertical B component 5·10⁻⁵ T. EMF between the wingtips?", "Самолёт с размахом крыльев 30 м летит со скоростью 250 м/с, вертикальная составляющая B 5·10⁻⁵ Тл. ЭДС между концами крыльев?"], ["≈ 0,38 V", "≈ 0.38 V", "≈ 0,38 В"]),
      tk(["S = 0,1 m² ramka B = 0,2 T ga perpendikulyar holatdan parallel holatga 0,05 s da buriladi. O‘rtacha EYK?", "A loop S = 0.1 m² turns from perpendicular to parallel to B = 0.2 T in 0.05 s. Average EMF?", "Рамку S = 0,1 м² поворачивают из перпендикулярного положения к B = 0,2 Тл в параллельное за 0,05 с. Средняя ЭДС?"], ["0,4 V", "0.4 V", "0,4 В"]),
      tk(["Radiusi 5 cm solenoid ichida dB/dt = 10 T/s. r = 3 cm dagi uyurmali E?", "Inside a 5 cm solenoid dB/dt = 10 T/s. The vortex E at r = 3 cm?", "Внутри соленоида радиусом 5 см dB/dt = 10 Тл/с. Вихревое E при r = 3 см?"], ["0,15 V/m", "0.15 V/m", "0,15 В/м"]),
    ],
  });

  E.am("A13", {
    title: t(["O‘zinduksiya. Magnit maydon energiyasi", "Self-induction. Magnetic field energy", "Самоиндукция. Энергия магнитного поля"]),
    kind: h2, lectures: lec(24, 25), source: src,
    aim: t(["Induktivlik, o‘zinduksiya EYK, RL o‘tish jarayonlari, o‘zaro induktivlik va magnit energiyani hisoblash.", "Calculate inductance, self-induced EMF, RL transients, mutual inductance and magnetic energy.", "Рассчитывать индуктивность, ЭДС самоиндукции, переходные процессы в RL-цепи, взаимную индуктивность и магнитную энергию."]),
    theory: [
      t(["Solenoid L = μ₀μN²S/l. O‘zinduksiya ℰ_s = −L dI/dt. RL zanjirda τ = L/R: ulashda I = I₀(1 − e^(−t/τ)), uzishda I₀e^(−t/τ). Umumiy o‘zakda M = μ₀μN₁N₂S/l.", "Solenoid L = μ₀μN²S/l. Self-induction ℰ_s = −L dI/dt. In an RL circuit τ = L/R: on switching on I = I₀(1 − e^(−t/τ)), on switching off I₀e^(−t/τ). On a common core M = μ₀μN₁N₂S/l.", "Соленоид L = μ₀μN²S/l. Самоиндукция ℰ_s = −L dI/dt. В RL-цепи τ = L/R: при включении I = I₀(1 − e^(−t/τ)), при выключении I₀e^(−t/τ). На общем сердечнике M = μ₀μN₁N₂S/l."]),
      t(["Energiya W = LI²/2, zichlik w = B²/(2μ₀μ). Elektromagnit tirqishidagi kuch F = B²S/(2μ₀). Siljish toki I_sil = C dU/dt.", "Energy W = LI²/2, density w = B²/(2μ₀μ). The force at an electromagnet gap F = B²S/(2μ₀). Displacement current I_disp = C dU/dt.", "Энергия W = LI²/2, плотность w = B²/(2μ₀μ). Сила в зазоре электромагнита F = B²S/(2μ₀). Ток смещения I_см = C dU/dt."]),
    ],
    formulas: [
      fm("L=\\dfrac{\\mu_0\\mu N^{2}S}{l},\\qquad \\mathcal{E}_s=-L\\dfrac{dI}{dt}", ["induktivlik va o‘zinduksiya", "inductance and self-induction", "индуктивность и самоиндукция"]),
      fm("I=I_0\\left(1-e^{-t/\\tau}\\right),\\qquad \\tau=\\dfrac{L}{R}", ["RL zanjir", "RL circuit", "RL-цепь"]),
      fm("W=\\dfrac{LI^{2}}{2},\\qquad w=\\dfrac{B^{2}}{2\\mu_0\\mu},\\qquad F=\\dfrac{B^{2}S}{2\\mu_0}", ["energiya va kuch", "energy and force", "энергия и сила"]),
    ],
    examples: [
      ex(["N = 500, l = 25 cm, S = 4 cm² havo solenoidi induktivligi?", "The inductance of an air solenoid N = 500, l = 25 cm, S = 4 cm²?", "Индуктивность воздушного соленоида N = 500, l = 25 см, S = 4 см²?"], [["L = 1,257·10⁻⁶·2,5·10⁵·4·10⁻⁴/0,25 ≈ 5,0·10⁻⁴ H.", "L = 1.257·10⁻⁶·2.5·10⁵·4·10⁻⁴/0.25 ≈ 5.0·10⁻⁴ H.", "L = 1,257·10⁻⁶·2,5·10⁵·4·10⁻⁴/0,25 ≈ 5,0·10⁻⁴ Гн."]], ["≈ 0,5 mH", "≈ 0.5 mH", "≈ 0,5 мГн"]),
      ex(["L = 0,2 H g‘altakda tok 0,01 s da 5 A dan 0 ga tushdi. O‘rtacha o‘zinduksiya EYK?", "In a coil L = 0.2 H the current falls from 5 A to 0 in 0.01 s. Average self-induced EMF?", "В катушке L = 0,2 Гн ток за 0,01 с упал с 5 А до 0. Средняя ЭДС самоиндукции?"], [["ℰ = LΔI/Δt = 0,2·5/0,01 = 100 V.", "ℰ = LΔI/Δt = 0.2·5/0.01 = 100 V.", "ℰ = LΔI/Δt = 0,2·5/0,01 = 100 В."]], ["100 V", "100 V", "100 В"]),
      ex(["L = 0,5 H, I = 4 A g‘altak energiyasi? B = 1 T maydon energiya zichligi?", "The energy of a coil L = 0.5 H at 4 A? The energy density of a 1 T field?", "Энергия катушки L = 0,5 Гн при 4 А? Плотность энергии поля 1 Тл?"], [["W = LI²/2 = 0,5·16/2 = 4 J.", "W = LI²/2 = 0.5·16/2 = 4 J.", "W = LI²/2 = 0,5·16/2 = 4 Дж."], ["w = B²/(2μ₀) = 1/(2,51·10⁻⁶) ≈ 4·10⁵ J/m³.", "w = B²/(2μ₀) = 1/(2.51·10⁻⁶) ≈ 4·10⁵ J/m³.", "w = B²/(2μ₀) = 1/(2,51·10⁻⁶) ≈ 4·10⁵ Дж/м³."]], ["4 J; 4·10⁵ J/m³", "4 J; 4·10⁵ J/m³", "4 Дж; 4·10⁵ Дж/м³"]),
    ],
    tips: [t(["t = τ da tok o‘rnatilgan qiymatning 63 %, 5τ da 99 % iga yetadi — baholash uchun qulay.", "At t = τ the current reaches 63 % of its steady value, at 5τ 99 %: handy for estimates.", "При t = τ ток достигает 63 % установившегося значения, при 5τ — 99 % — удобно для оценок."]), t(["Induktivlik o‘ramlar soni kvadratiga proporsional — N ni ikki marta oshirsangiz, L to‘rt marta ortadi.", "Inductance is proportional to the square of the turns: doubling N quadruples L.", "Индуктивность пропорциональна квадрату числа витков: удвоив N, увеличите L вчетверо."])],
    tasks: [
      tk(["L = 0,1 H, R = 20 Ω. τ va t = τ dagi tok ulushi?", "L = 0.1 H, R = 20 Ω. τ and the current fraction at t = τ?", "L = 0,1 Гн, R = 20 Ом. τ и доля тока при t = τ?"], ["5 ms; 63 %", "5 ms; 63 %", "5 мс; 63 %"]),
      tk(["N₁ = 100, N₂ = 400, μ = 1000, S = 10 cm², l = 50 cm umumiy o‘zak. M?", "Common core N₁ = 100, N₂ = 400, μ = 1000, S = 10 cm², l = 50 cm. M?", "Общий сердечник N₁ = 100, N₂ = 400, μ = 1000, S = 10 см², l = 50 см. M?"], ["≈ 0,1 H", "≈ 0.1 H", "≈ 0,1 Гн"]),
      tk(["Ikki tirqishli elektromagnit, har birida B = 0,8 T, S = 20 cm². Tortish kuchi?", "A two-gap electromagnet, each gap B = 0.8 T, S = 20 cm². The pull?", "Электромагнит с двумя зазорами, в каждом B = 0,8 Тл, S = 20 см². Сила притяжения?"], ["≈ 1 kN", "≈ 1 kN", "≈ 1 кН"]),
      tk(["C = 10 μF kondensatorda kuchlanish 1000 V/s tezlikda ortmoqda. Siljish toki?", "The voltage on C = 10 μF rises at 1000 V/s. Displacement current?", "Напряжение на C = 10 мкФ растёт со скоростью 1000 В/с. Ток смещения?"], ["10 mA", "10 mA", "10 мА"]),
    ],
  });

  E.am("A14", {
    title: t(["Tebranish konturi. O‘zgaruvchan tok. Transformator", "The oscillating circuit. Alternating current. The transformer", "Колебательный контур. Переменный ток. Трансформатор"]),
    kind: h2, lectures: lec(26, 27, 28), source: src,
    aim: t(["Kontur chastotasi va aslligini, RLC zanjir impedansi, faza va quvvatini, rezonans va transformator parametrlarini hisoblash.", "Calculate the frequency and quality factor of a circuit, the impedance, phase and power of an RLC circuit, resonance and transformer parameters.", "Рассчитывать частоту и добротность контура, импеданс, фазу и мощность RLC-цепи, резонанс и параметры трансформатора."]),
    theory: [
      t(["T = 2π√(LC), Q = (1/R)√(L/C). X_L = ωL, X_C = 1/(ωC), Z = √(R² + (X_L − X_C)²), tg φ = (X_L − X_C)/R. Effektiv qiymatlar amplitudadan √2 marta kichik.", "T = 2π√(LC), Q = (1/R)√(L/C). X_L = ωL, X_C = 1/(ωC), Z = √(R² + (X_L − X_C)²), tan φ = (X_L − X_C)/R. Effective values are √2 times smaller than amplitudes.", "T = 2π√(LC), Q = (1/R)√(L/C). X_L = ωL, X_C = 1/(ωC), Z = √(R² + (X_L − X_C)²), tg φ = (X_L − X_C)/R. Действующие значения в √2 раз меньше амплитуд."]),
      t(["Aktiv quvvat P = UI cos φ = I²R. Rezonansda ω₀ = 1/√(LC), Z = R. Ideal transformator U₂/U₁ = N₂/N₁, I₂/I₁ = N₁/N₂.", "Active power P = UI cos φ = I²R. At resonance ω₀ = 1/√(LC), Z = R. Ideal transformer U₂/U₁ = N₂/N₁, I₂/I₁ = N₁/N₂.", "Активная мощность P = UI cos φ = I²R. При резонансе ω₀ = 1/√(LC), Z = R. Идеальный трансформатор U₂/U₁ = N₂/N₁, I₂/I₁ = N₁/N₂."]),
    ],
    formulas: [
      fm("T=2\\pi\\sqrt{LC},\\qquad Q=\\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}}", ["Tomson formulasi va asllik", "Thomson's formula and quality factor", "формула Томсона и добротность"]),
      fm("Z=\\sqrt{R^{2}+\\left(\\omega L-\\dfrac{1}{\\omega C}\\right)^{2}},\\qquad P=UI\\cos\\varphi", ["impedans va quvvat", "impedance and power", "импеданс и мощность"]),
      fm("\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1},\\qquad U_m=\\sqrt2\\,U_{ef}", ["transformator va effektiv qiymat", "transformer and effective value", "трансформатор и действующее значение"]),
    ],
    examples: [
      ex(["L = 2 mH, C = 50 nF kontur chastotasi va davri?", "Frequency and period of a circuit L = 2 mH, C = 50 nF?", "Частота и период контура L = 2 мГн, C = 50 нФ?"], [["ω₀ = 1/√(2·10⁻³·5·10⁻⁸) = 1/√10⁻¹⁰ = 10⁵ s⁻¹.", "ω₀ = 1/√(2·10⁻³·5·10⁻⁸) = 1/√10⁻¹⁰ = 10⁵ s⁻¹.", "ω₀ = 1/√(2·10⁻³·5·10⁻⁸) = 1/√10⁻¹⁰ = 10⁵ с⁻¹."], ["ν = ω₀/(2π) ≈ 15,9 kHz; T ≈ 62,8 μs.", "ν = ω₀/(2π) ≈ 15.9 kHz; T ≈ 62.8 μs.", "ν = ω₀/(2π) ≈ 15,9 кГц; T ≈ 62,8 мкс."]], ["≈ 15,9 kHz; 62,8 μs", "≈ 15.9 kHz; 62.8 μs", "≈ 15,9 кГц; 62,8 мкс"]),
      ex(["R = 40 Ω, X_L = 60 Ω, X_C = 30 Ω ketma-ket, U = 100 V. Z, I, cos φ, P?", "R = 40 Ω, X_L = 60 Ω, X_C = 30 Ω in series, U = 100 V. Z, I, cos φ, P?", "R = 40 Ом, X_L = 60 Ом, X_C = 30 Ом последовательно, U = 100 В. Z, I, cos φ, P?"], [["Z = √(40² + 30²) = 50 Ω; I = 2 A.", "Z = √(40² + 30²) = 50 Ω; I = 2 A.", "Z = √(40² + 30²) = 50 Ом; I = 2 А."], ["cos φ = R/Z = 0,8 (φ ≈ 37°, induktiv); P = I²R = 160 W.", "cos φ = R/Z = 0.8 (φ ≈ 37°, inductive); P = I²R = 160 W.", "cos φ = R/Z = 0,8 (φ ≈ 37°, индуктивный); P = I²R = 160 Вт."]], ["50 Ω; 2 A; 0,8; 160 W", "50 Ω; 2 A; 0.8; 160 W", "50 Ом; 2 А; 0,8; 160 Вт"]),
      ex(["220 V → 12 V transformator, N₁ = 1100. N₂? Ikkilamchi tok 2 A bo‘lsa, birlamchi?", "A 220 V → 12 V transformer, N₁ = 1100. N₂? If the secondary current is 2 A, the primary?", "Трансформатор 220 В → 12 В, N₁ = 1100. N₂? При вторичном токе 2 А — первичный?"], [["N₂ = N₁U₂/U₁ = 1100·12/220 = 60.", "N₂ = N₁U₂/U₁ = 1100·12/220 = 60.", "N₂ = N₁U₂/U₁ = 1100·12/220 = 60."], ["I₁ = I₂U₂/U₁ = 2·12/220 ≈ 0,11 A.", "I₁ = I₂U₂/U₁ = 2·12/220 ≈ 0.11 A.", "I₁ = I₂U₂/U₁ = 2·12/220 ≈ 0,11 А."]], ["60; ≈ 0,11 A", "60; ≈ 0.11 A", "60; ≈ 0,11 А"]),
    ],
    tips: [t(["ω = 2πν ni unutmang: 50 Hz da ω = 314 s⁻¹.", "Do not forget ω = 2πν: at 50 Hz ω = 314 s⁻¹.", "Не забывайте ω = 2πν: при 50 Гц ω = 314 с⁻¹."]), t(["Vektor diagramma chizing: U_L va U_C qarama-qarshi, U_R tok bilan bir yo‘nalishda.", "Draw a phasor diagram: U_L and U_C are opposite, U_R is along the current.", "Рисуйте векторную диаграмму: U_L и U_C противоположны, U_R направлено по току."])],
    tasks: [
      tk(["L = 0,1 H, C = 10 μF kontur rezonans chastotasi?", "The resonant frequency of L = 0.1 H, C = 10 μF?", "Резонансная частота контура L = 0,1 Гн, C = 10 мкФ?"], ["≈ 159 Hz", "≈ 159 Hz", "≈ 159 Гц"]),
      tk(["1 μF kondensatorning 50 Hz dagi qarshiligi?", "The reactance of 1 μF at 50 Hz?", "Сопротивление конденсатора 1 мкФ на 50 Гц?"], ["≈ 3,2 kΩ", "≈ 3.2 kΩ", "≈ 3,2 кОм"]),
      tk(["L = 10 mH, C = 1 μF, R = 5 Ω kontur aslligi?", "The quality factor of L = 10 mH, C = 1 μF, R = 5 Ω?", "Добротность контура L = 10 мГн, C = 1 мкФ, R = 5 Ом?"], ["20", "20", "20"]),
      tk(["127 V effektiv kuchlanish amplitudasi?", "The amplitude of an effective voltage of 127 V?", "Амплитуда действующего напряжения 127 В?"], ["≈ 180 V", "≈ 180 V", "≈ 180 В"]),
    ],
  });

  E.am("A15", {
    title: t(["Elektromagnit to‘lqinlar. Energiya va bosim", "Electromagnetic waves. Energy and pressure", "Электромагнитные волны. Энергия и давление"]),
    kind: h2, lectures: lec(29, 30), source: src,
    aim: t(["To‘lqin uzunligi, maydon amplitudalari, intensivlik, Poynting vektori va yorug‘lik bosimini hisoblash.", "Calculate wavelength, field amplitudes, intensity, the Poynting vector and light pressure.", "Рассчитывать длину волны, амплитуды полей, интенсивность, вектор Пойнтинга и давление света."]),
    theory: [
      t(["λ = c/ν, muhitda v = c/n va λ′ = λ/n, chastota o‘zgarmaydi. E = cB. Qabul qilgich konturi chastotasi ν = 1/(2π√(LC)) to‘lqin chastotasiga teng bo‘lishi kerak.", "λ = c/ν; in a medium v = c/n and λ′ = λ/n while the frequency is unchanged. E = cB. A receiver circuit's frequency ν = 1/(2π√(LC)) must equal the wave frequency.", "λ = c/ν, в среде v = c/n и λ′ = λ/n, частота не меняется. E = cB. Частота приёмного контура ν = 1/(2π√(LC)) должна совпадать с частотой волны."]),
      t(["Intensivlik I = cε₀E₀²/2; nuqtaviy manbadan I = P/(4πr²). Yorug‘lik bosimi P = I(1 + R)/c. Energiya zichligi w = ε₀E².", "Intensity I = cε₀E₀²/2; from a point source I = P/(4πr²). Light pressure P = I(1 + R)/c. Energy density w = ε₀E².", "Интенсивность I = cε₀E₀²/2; от точечного источника I = P/(4πr²). Давление света P = I(1 + R)/c. Плотность энергии w = ε₀E²."]),
    ],
    formulas: [
      fm("\\lambda=\\dfrac{c}{\\nu},\\qquad E=cB,\\qquad v=\\dfrac{c}{n}", ["to‘lqin parametrlari", "wave parameters", "параметры волны"]),
      fm("I=\\dfrac{c\\varepsilon_0E_0^{2}}{2}=\\dfrac{P}{4\\pi r^{2}}", ["intensivlik", "intensity", "интенсивность"]),
      fm("p=\\dfrac{I}{c}(1+R)", ["yorug‘lik bosimi", "light pressure", "давление света"]),
    ],
    examples: [
      ex(["900 MHz mobil aloqa to‘lqin uzunligi?", "The wavelength of 900 MHz mobile communication?", "Длина волны мобильной связи 900 МГц?"], [["λ = c/ν = 3·10⁸/9·10⁸ ≈ 0,33 m.", "λ = c/ν = 3·10⁸/9·10⁸ ≈ 0.33 m.", "λ = c/ν = 3·10⁸/9·10⁸ ≈ 0,33 м."]], ["≈ 33 cm", "≈ 33 cm", "≈ 33 см"]),
      ex(["1 mW lazer nuri kesimi 1 mm². Intensivlik va E₀?", "A 1 mW laser beam of 1 mm² cross-section. Intensity and E₀?", "Луч лазера 1 мВт сечением 1 мм². Интенсивность и E₀?"], [["I = P/S = 10⁻³/10⁻⁶ = 1000 W/m².", "I = P/S = 10⁻³/10⁻⁶ = 1000 W/m².", "I = P/S = 10⁻³/10⁻⁶ = 1000 Вт/м²."], ["E₀ = √(2I/(cε₀)) = √(2000/2,66·10⁻³) ≈ 870 V/m.", "E₀ = √(2I/(cε₀)) = √(2000/2.66·10⁻³) ≈ 870 V/m.", "E₀ = √(2I/(cε₀)) = √(2000/2,66·10⁻³) ≈ 870 В/м."]], ["10³ W/m²; ≈ 870 V/m", "10³ W/m²; ≈ 870 V/m", "10³ Вт/м²; ≈ 870 В/м"]),
      ex(["I = 1000 W/m² nur to‘liq yutilsa, bosim?", "The pressure of a beam I = 1000 W/m² fully absorbed?", "Давление пучка I = 1000 Вт/м² при полном поглощении?"], [["p = I/c = 1000/3·10⁸ ≈ 3,3·10⁻⁶ Pa.", "p = I/c = 1000/3·10⁸ ≈ 3.3·10⁻⁶ Pa.", "p = I/c = 1000/3·10⁸ ≈ 3,3·10⁻⁶ Па."]], ["≈ 3,3 μPa", "≈ 3.3 μPa", "≈ 3,3 мкПа"]),
    ],
    tips: [t(["Muhitga o‘tganda chastota saqlanadi — to‘lqin uzunligi va tezlik o‘zgaradi.", "On entering a medium the frequency is conserved: wavelength and speed change.", "При переходе в среду сохраняется частота — меняются длина волны и скорость."]), t(["cε₀ ≈ 2,66·10⁻³ S — intensivlik formulalarida tez-tez uchraydi.", "cε₀ ≈ 2.66·10⁻³ S appears often in intensity formulas.", "cε₀ ≈ 2,66·10⁻³ См часто встречается в формулах интенсивности."])],
    tasks: [
      tk(["λ = 300 m to‘lqinni qabul qilish uchun L = 1 mH g‘altakka qanday sig‘im kerak?", "What capacitance with L = 1 mH is needed to receive λ = 300 m?", "Какая ёмкость нужна с L = 1 мГн для приёма λ = 300 м?"], ["≈ 25 pF", "≈ 25 pF", "≈ 25 пФ"]),
      tk(["E₀ = 300 V/m bo‘lgan to‘lqinda B₀?", "B₀ in a wave with E₀ = 300 V/m?", "B₀ в волне с E₀ = 300 В/м?"], ["1 μT", "1 μT", "1 мкТл"]),
      tk(["Suvda (n = 1,33) yorug‘lik tezligi?", "The speed of light in water (n = 1.33)?", "Скорость света в воде (n = 1,33)?"], ["≈ 2,26·10⁸ m/s", "≈ 2.26·10⁸ m/s", "≈ 2,26·10⁸ м/с"]),
      tk(["1 kW izotrop manbadan 1 km dagi intensivlik?", "The intensity 1 km from an isotropic 1 kW source?", "Интенсивность в 1 км от изотропного источника 1 кВт?"], ["≈ 8·10⁻⁵ W/m²", "≈ 8·10⁻⁵ W/m²", "≈ 8·10⁻⁵ Вт/м²"]),
    ],
  });
})(window.ELM);
