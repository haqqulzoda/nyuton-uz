/* Elektr va magnetizm — amaliy mashg'ulotlar 1–8 */
(function (E) {
  const L3 = E.L3;
  const h2 = L3(["2 soat", "2 hours", "2 часа"]);
  const lec = (...n) => n.map((k) => L3([k + "-ma’ruza", "Lecture " + k, "Лекция " + k]));
  const src = L3(["NUU ELMB206 dasturi. Masalalar Chertov A.G., Vorobyov A.A. va Irodov I.E. to‘plamlari uslubida.", "NUU syllabus ELMB206. Problems in the style of the Chertov–Vorobyov and Irodov problem books.", "Программа НУУз ELMB206. Задачи в стиле задачников Чертова А.Г., Воробьёва А.А. и Иродова И.Е."]);
  E.amH = h2; E.amLec = lec; E.amSrc = src;
  const t = (a) => L3(a);
  const ex = (q, sol, ans) => ({ q: t(q), sol: sol.map(t), ans: t(ans) });
  const tk = (q, ans) => ({ q: t(q), ans: t(ans) });
  const fm = (f, n) => ({ f, note: t(n) });

  E.am("A01", {
    title: t(["Kulon qonuni. Kuchlar superpozitsiyasi", "Coulomb's law. Superposition of forces", "Закон Кулона. Суперпозиция сил"]),
    kind: h2, lectures: lec(1, 2), source: src,
    aim: t(["Nuqtaviy zaryadlar o‘zaro ta’sir kuchini hisoblash, bir nechta zaryadning natijaviy kuchini vektor qo‘shish orqali topishni o‘rganish.", "Learn to calculate the interaction force of point charges and to find the resultant force of several charges by vector addition.", "Научиться вычислять силу взаимодействия точечных зарядов и находить результирующую силу нескольких зарядов векторным сложением."]),
    theory: [
      t(["Ikki nuqtaviy zaryad orasidagi kuch F = k|q₁q₂|/r², k = 1/(4πε₀) = 9·10⁹ N·m²/C². Bir xil ishorali zaryadlar itarishadi, turli ishorali tortishadi. Muhitda kuch ε marta kamayadi.", "The force between two point charges is F = k|q₁q₂|/r², k = 1/(4πε₀) = 9·10⁹ N·m²/C². Like charges repel, unlike charges attract. In a medium the force is ε times smaller.", "Сила между двумя точечными зарядами F = k|q₁q₂|/r², k = 1/(4πε₀) = 9·10⁹ Н·м²/Кл². Одноимённые заряды отталкиваются, разноимённые притягиваются. В среде сила в ε раз меньше."]),
      t(["Bir nechta zaryad ta’sirida har bir juft kuchi alohida hisoblanadi va vektor ko‘rinishda qo‘shiladi: F = ΣF_i. Amalda kuchlarni o‘qlarga proyeksiyalab qo‘shish qulay. Tegib turgan bir xil sharlar zaryadni teng bo‘lishadi.", "With several charges each pairwise force is calculated separately and added as vectors: F = ΣF_i. In practice it is convenient to project the forces onto axes. Identical touching balls share their charge equally.", "При нескольких зарядах каждая парная сила вычисляется отдельно и складывается векторно: F = ΣF_i. На практике удобно проецировать силы на оси. Одинаковые соприкоснувшиеся шары делят заряд поровну."]),
    ],
    formulas: [
      fm("F=k\\dfrac{|q_1q_2|}{\\varepsilon r^{2}},\\qquad k=\\dfrac{1}{4\\pi\\varepsilon_0}=9\\cdot10^{9}\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2", ["Kulon qonuni", "Coulomb's law", "закон Кулона"]),
      fm("\\vec F=\\sum_i\\vec F_i,\\qquad F=\\sqrt{F_x^{2}+F_y^{2}}", ["superpozitsiya", "superposition", "суперпозиция"]),
      fm("q_1'=q_2'=\\dfrac{q_1+q_2}{2}", ["bir xil sharlar tekkanda", "identical balls in contact", "одинаковые шары при касании"]),
    ],
    examples: [
      ex(["q₁ = 2 μC va q₂ = −3 μC zaryadlar 30 cm masofada. O‘zaro ta’sir kuchini toping.", "Charges q₁ = 2 μC and q₂ = −3 μC are 30 cm apart. Find the interaction force.", "Заряды q₁ = 2 мкКл и q₂ = −3 мкКл находятся на расстоянии 30 см. Найдите силу взаимодействия."],
        [["F = 9·10⁹·2·10⁻⁶·3·10⁻⁶/0,09 = 0,054/0,09 = 0,6 N.", "F = 9·10⁹·2·10⁻⁶·3·10⁻⁶/0.09 = 0.054/0.09 = 0.6 N.", "F = 9·10⁹·2·10⁻⁶·3·10⁻⁶/0,09 = 0,054/0,09 = 0,6 Н."], ["Ishoralar turli — zaryadlar tortishadi.", "The signs differ, so the charges attract.", "Знаки разные — заряды притягиваются."]],
        ["0,6 N, tortishish", "0.6 N, attraction", "0,6 Н, притяжение"]),
      ex(["Tomoni 20 cm bo‘lgan teng tomonli uchburchakning ikki uchida 1 μC dan zaryad bor. Uchinchi uchdagi 1 μC zaryadga ta’sir qiluvchi kuchni toping.", "Two vertices of an equilateral triangle of side 20 cm carry 1 μC each. Find the force on a 1 μC charge at the third vertex.", "В двух вершинах равностороннего треугольника со стороной 20 см находятся заряды по 1 мкКл. Найдите силу, действующую на заряд 1 мкКл в третьей вершине."],
        [["Har bir kuch F₁ = 9·10⁹·10⁻¹²/0,04 = 0,225 N.", "Each force F₁ = 9·10⁹·10⁻¹²/0.04 = 0.225 N.", "Каждая сила F₁ = 9·10⁹·10⁻¹²/0,04 = 0,225 Н."], ["Kuchlar orasidagi burchak 60°, natijaviy F = 2F₁cos 30° = 0,225·1,732 ≈ 0,39 N, uchburchak balandligi bo‘ylab tashqariga.", "The angle between the forces is 60°, resultant F = 2F₁cos 30° = 0.225·1.732 ≈ 0.39 N, outward along the altitude.", "Угол между силами 60°, результирующая F = 2F₁cos 30° = 0,225·1,732 ≈ 0,39 Н, вдоль высоты наружу."]],
        ["≈ 0,39 N", "≈ 0.39 N", "≈ 0,39 Н"]),
      ex(["Ikki elektron orasidagi Kulon va gravitatsion kuchlar nisbatini toping.", "Find the ratio of the Coulomb to the gravitational force between two electrons.", "Найдите отношение кулоновской и гравитационной сил между двумя электронами."],
        [["F_e/F_g = ke²/(Gm²) = 9·10⁹·(1,6·10⁻¹⁹)²/(6,67·10⁻¹¹·(9,11·10⁻³¹)²).", "F_e/F_g = ke²/(Gm²) = 9·10⁹·(1.6·10⁻¹⁹)²/(6.67·10⁻¹¹·(9.11·10⁻³¹)²).", "F_e/F_g = ke²/(Gm²) = 9·10⁹·(1,6·10⁻¹⁹)²/(6,67·10⁻¹¹·(9,11·10⁻³¹)²)."], ["= 2,30·10⁻²⁸/5,54·10⁻⁷¹ ≈ 4,2·10⁴² — masofaga bog‘liq emas.", "= 2.30·10⁻²⁸/5.54·10⁻⁷¹ ≈ 4.2·10⁴², independent of distance.", "= 2,30·10⁻²⁸/5,54·10⁻⁷¹ ≈ 4,2·10⁴² — не зависит от расстояния."]],
        ["≈ 4,2·10⁴²", "≈ 4.2·10⁴²", "≈ 4,2·10⁴²"]),
    ],
    tips: [t(["Zaryadlarni kulonga o‘tkazing: 1 μC = 10⁻⁶ C, 1 nC = 10⁻⁹ C; masofani metrda oling.", "Convert charges to coulombs: 1 μC = 10⁻⁶ C, 1 nC = 10⁻⁹ C; take distances in metres.", "Переводите заряды в кулоны: 1 мкКл = 10⁻⁶ Кл, 1 нКл = 10⁻⁹ Кл; расстояния — в метрах."]), t(["Avval har bir kuchning yo‘nalishini chizmada belgilang, keyin proyeksiyalarni qo‘shing.", "First mark the direction of each force on a drawing, then add the projections.", "Сначала отметьте направление каждой силы на чертеже, затем складывайте проекции."])],
    tasks: [
      tk(["3 cm masofadagi ikki 10 nC zaryad qanday kuch bilan itarishadi?", "With what force do two 10 nC charges 3 cm apart repel?", "С какой силой отталкиваются два заряда по 10 нКл на расстоянии 3 см?"], ["1 mN", "1 mN", "1 мН"]),
      tk(["Kuch ikki marta kamayishi uchun masofa necha marta oshirilishi kerak?", "By what factor must the distance increase for the force to halve?", "Во сколько раз нужно увеличить расстояние, чтобы сила уменьшилась вдвое?"], ["√2 ≈ 1,41 marta", "√2 ≈ 1.41 times", "в √2 ≈ 1,41 раза"]),
      tk(["3 μC va −1 μC zaryadli bir xil sharlar 10 cm da turibdi. Ular tegizilib, yana 10 cm ga ajratildi. Kuch qanday o‘zgaradi?", "Identical balls with 3 μC and −1 μC are 10 cm apart. They are touched and separated to 10 cm again. How does the force change?", "Одинаковые шары с зарядами 3 мкКл и −1 мкКл на расстоянии 10 см. Их соприкоснули и развели снова на 10 см. Как изменится сила?"], ["2,7 N tortishish → 0,9 N itarish", "2.7 N attraction → 0.9 N repulsion", "2,7 Н притяжение → 0,9 Н отталкивание"]),
      tk(["Vodorod atomida elektron va proton orasidagi kuch (r = 0,53·10⁻¹⁰ m)?", "The force between electron and proton in hydrogen (r = 0.53·10⁻¹⁰ m)?", "Сила между электроном и протоном в атоме водорода (r = 0,53·10⁻¹⁰ м)?"], ["≈ 8,2·10⁻⁸ N", "≈ 8.2·10⁻⁸ N", "≈ 8,2·10⁻⁸ Н"]),
    ],
  });

  E.am("A02", {
    title: t(["Elektr maydon kuchlanganligi. Gauss teoremasi", "Electric field strength. Gauss's theorem", "Напряжённость электрического поля. Теорема Гаусса"]),
    kind: h2, lectures: lec(2, 3, 4), source: src,
    aim: t(["Nuqtaviy zaryadlar va uzluksiz taqsimotlar maydonini hisoblash; simmetrik hollarda Gauss teoremasini qo‘llash.", "Calculate the fields of point charges and continuous distributions; apply Gauss's theorem in symmetric cases.", "Вычислять поля точечных зарядов и непрерывных распределений; применять теорему Гаусса в симметричных случаях."]),
    theory: [
      t(["Kuchlanganlik E = F/q₀; nuqtaviy zaryad uchun E = kq/r². Bir nechta manba maydonlari vektor qo‘shiladi. Uzluksiz taqsimotda dq = λdl, σdS yoki ρdV elementlar bo‘yicha integrallanadi.", "Field strength E = F/q₀; for a point charge E = kq/r². The fields of several sources add as vectors. For continuous distributions integrate over elements dq = λdl, σdS or ρdV.", "Напряжённость E = F/q₀; для точечного заряда E = kq/r². Поля нескольких источников складываются векторно. Для непрерывного распределения интегрируют по элементам dq = λdl, σdS или ρdV."]),
      t(["Gauss teoremasi: yopiq sirt orqali oqim ∮E·dS = q_ich/ε₀. Sferik, silindrik va yassi simmetriyada sirtni E o‘zgarmas va sirtga perpendikulyar bo‘ladigan qilib tanlash kerak.", "Gauss's theorem: the flux through a closed surface is ∮E·dS = q_in/ε₀. For spherical, cylindrical and plane symmetry choose the surface so that E is constant and normal to it.", "Теорема Гаусса: поток через замкнутую поверхность ∮E·dS = q_внутр/ε₀. При сферической, цилиндрической и плоской симметрии поверхность выбирают так, чтобы E была постоянна и нормальна к ней."]),
    ],
    formulas: [
      fm("E=k\\dfrac{q}{r^{2}},\\qquad E_\\lambda=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r},\\qquad E_\\sigma=\\dfrac{\\sigma}{2\\varepsilon_0}", ["nuqta, ip, tekislik", "point, line, plane", "точка, нить, плоскость"]),
      fm("\\oint\\vec E\\cdot d\\vec S=\\dfrac{q}{\\varepsilon_0}", ["Gauss teoremasi", "Gauss's theorem", "теорема Гаусса"]),
      fm("E(r<R)=k\\dfrac{Qr}{R^{3}},\\qquad E(r\\ge R)=k\\dfrac{Q}{r^{2}}", ["hajmiy zaryadlangan shar", "uniformly charged ball", "равномерно заряженный шар"]),
      fm("E_{\\parallel}=\\dfrac{2kp}{r^{3}},\\qquad E_{\\perp}=\\dfrac{kp}{r^{3}}", ["dipol maydoni: o‘qda va unga perpendikulyar", "dipole field: on the axis and perpendicular to it", "поле диполя: на оси и перпендикулярно ей"]),
    ],
    examples: [
      ex(["5 nC zaryaddan 10 cm masofadagi maydon kuchlanganligi?", "The field 10 cm from a 5 nC charge?", "Напряжённость поля на расстоянии 10 см от заряда 5 нКл?"],
        [["E = 9·10⁹·5·10⁻⁹/0,01 = 4500 V/m.", "E = 9·10⁹·5·10⁻⁹/0.01 = 4500 V/m.", "E = 9·10⁹·5·10⁻⁹/0,01 = 4500 В/м."]], ["4,5 kV/m", "4.5 kV/m", "4,5 кВ/м"]),
      ex(["Zaryadining sirt zichligi σ = 10 nC/m² bo‘lgan cheksiz tekislik maydoni?", "The field of an infinite plane with surface charge density σ = 10 nC/m²?", "Поле бесконечной плоскости с поверхностной плотностью σ = 10 нКл/м²?"],
        [["Gauss sirti — tekislikni kesuvchi silindr: 2ES = σS/ε₀.", "Gaussian surface: a cylinder crossing the plane, 2ES = σS/ε₀.", "Гауссова поверхность — цилиндр, пересекающий плоскость: 2ES = σS/ε₀."], ["E = σ/(2ε₀) = 10⁻⁸/(1,77·10⁻¹¹) ≈ 565 V/m.", "E = σ/(2ε₀) = 10⁻⁸/(1.77·10⁻¹¹) ≈ 565 V/m.", "E = σ/(2ε₀) = 10⁻⁸/(1,77·10⁻¹¹) ≈ 565 В/м."]], ["≈ 565 V/m", "≈ 565 V/m", "≈ 565 В/м"]),
      ex(["Radiusi 5 cm, zaryadi 10 nC bo‘lgan bir jinsli zaryadlangan shar. Markazdan 2, 5 va 10 cm masofada E ni toping.", "A uniformly charged ball of radius 5 cm and charge 10 nC. Find E at 2, 5 and 10 cm from the centre.", "Равномерно заряженный шар радиусом 5 см с зарядом 10 нКл. Найдите E на расстояниях 2, 5 и 10 см от центра."],
        [["kQ = 9·10⁹·10⁻⁸ = 90 V·m.", "kQ = 9·10⁹·10⁻⁸ = 90 V·m.", "kQ = 9·10⁹·10⁻⁸ = 90 В·м."], ["Ichkarida: E = kQr/R³ = 90·0,02/1,25·10⁻⁴ = 14,4 kV/m; sirtda 90/0,0025 = 36 kV/m; tashqarida 90/0,01 = 9 kV/m.", "Inside: E = kQr/R³ = 90·0.02/1.25·10⁻⁴ = 14.4 kV/m; at the surface 90/0.0025 = 36 kV/m; outside 90/0.01 = 9 kV/m.", "Внутри: E = kQr/R³ = 90·0,02/1,25·10⁻⁴ = 14,4 кВ/м; на поверхности 90/0,0025 = 36 кВ/м; снаружи 90/0,01 = 9 кВ/м."]],
        ["14,4; 36; 9 kV/m", "14.4; 36; 9 kV/m", "14,4; 36; 9 кВ/м"]),
    ],
    tips: [t(["Gauss teoremasini faqat simmetriya E ning yo‘nalishi va kattaligini aniqlab bergan hollarda qo‘llang.", "Use Gauss's theorem only when symmetry fixes the direction and magnitude of E.", "Применяйте теорему Гаусса лишь тогда, когда симметрия задаёт направление и модуль E."]), t(["Natijani chegaraviy holda tekshiring: uzoqda har qanday zaryadlangan jism nuqtaviy zaryad kabi.", "Check the result in a limiting case: far away any charged body looks like a point charge.", "Проверяйте результат в предельном случае: вдали любое заряженное тело — как точечный заряд."])],
    tasks: [
      tk(["Chiziqli zichligi 2 nC/m bo‘lgan cheksiz ipdan 5 cm dagi maydon?", "The field 5 cm from an infinite line with charge density 2 nC/m?", "Поле на расстоянии 5 см от бесконечной нити с плотностью 2 нКл/м?"], ["720 V/m", "720 V/m", "720 В/м"]),
      tk(["Ichida 8,85 nC zaryad bo‘lgan yopiq sirt orqali oqim?", "The flux through a closed surface enclosing 8.85 nC?", "Поток через замкнутую поверхность, охватывающую 8,85 нКл?"], ["1000 V·m", "1000 V·m", "1000 В·м"]),
      tk(["±20 nC/m² zaryadlangan ikki parallel plastinka orasidagi maydon?", "The field between two parallel plates charged ±20 nC/m²?", "Поле между двумя параллельными пластинами с ±20 нКл/м²?"], ["≈ 2,26 kV/m", "≈ 2.26 kV/m", "≈ 2,26 кВ/м"]),
      tk(["p = 10⁻¹² C·m dipol o‘qida 10 cm dagi maydon?", "The field on the axis of a dipole p = 10⁻¹² C·m at 10 cm?", "Поле на оси диполя p = 10⁻¹² Кл·м на расстоянии 10 см?"], ["18 V/m", "18 V/m", "18 В/м"]),
    ],
  });

  E.am("A03", {
    title: t(["Potensial. Maydon ishi. Zaryadlar energiyasi", "Potential. Work of the field. Energy of charges", "Потенциал. Работа поля. Энергия зарядов"]),
    kind: h2, lectures: lec(5, 6), source: src,
    aim: t(["Potensial va potensiallar farqini hisoblash, maydon ishi va zaryadlar tizimi energiyasini topish, E va φ bog‘lanishini qo‘llash.", "Calculate potential and potential difference, find the work of the field and the energy of a system of charges, use the relation between E and φ.", "Вычислять потенциал и разность потенциалов, находить работу поля и энергию системы зарядов, применять связь E и φ."]),
    theory: [
      t(["Nuqtaviy zaryad potensiali φ = kq/r; bir nechta zaryadniki algebraik yig‘indi. Maydon ishi A = q(φ₁ − φ₂) va u yo‘l shakliga bog‘liq emas.", "The potential of a point charge is φ = kq/r; for several charges it is the algebraic sum. The work of the field is A = q(φ₁ − φ₂), independent of the path.", "Потенциал точечного заряда φ = kq/r; для нескольких — алгебраическая сумма. Работа поля A = q(φ₁ − φ₂) не зависит от формы пути."]),
      t(["Bir jinsli maydonda U = Ed; umumiy holda E = −∇φ. Zaryadlar tizimi energiyasi W = ½Σq_iφ_i. Tezlatuvchi kuchlanishdan o‘tgan zarra energiyasi qU.", "In a uniform field U = Ed; in general E = −∇φ. The energy of a system of charges is W = ½Σq_iφ_i. A particle passing through an accelerating voltage gains energy qU.", "В однородном поле U = Ed; в общем случае E = −∇φ. Энергия системы зарядов W = ½Σq_iφ_i. Частица, прошедшая ускоряющее напряжение, получает энергию qU."]),
    ],
    formulas: [
      fm("\\varphi=k\\dfrac{q}{r},\\qquad A_{12}=q(\\varphi_1-\\varphi_2)", ["potensial va ish", "potential and work", "потенциал и работа"]),
      fm("\\vec E=-\\nabla\\varphi,\\qquad U=Ed", ["maydon va potensial", "field and potential", "поле и потенциал"]),
      fm("W=k\\dfrac{q_1q_2}{r},\\qquad W=\\dfrac{1}{2}\\sum_iq_i\\varphi_i", ["o‘zaro ta’sir energiyasi", "interaction energy", "энергия взаимодействия"]),
      fm("\\dfrac{mv^{2}}{2}=qU\\ \\Rightarrow\\ v=\\sqrt{\\dfrac{2qU}{m}}", ["zarrani tezlatish", "accelerating a particle", "ускорение частицы"]),
    ],
    examples: [
      ex(["4 nC zaryaddan 20 cm dagi potensial?", "The potential 20 cm from a 4 nC charge?", "Потенциал на расстоянии 20 см от заряда 4 нКл?"], [["φ = 9·10⁹·4·10⁻⁹/0,2 = 180 V.", "φ = 9·10⁹·4·10⁻⁹/0.2 = 180 V.", "φ = 9·10⁹·4·10⁻⁹/0,2 = 180 В."]], ["180 V", "180 V", "180 В"]),
      ex(["2 nC zaryadni 6 nC zaryaddan 10 cm dan 30 cm gacha uzoqlashtirishda maydon ishi?", "The work of the field in moving a 2 nC charge from 10 cm to 30 cm from a 6 nC charge?", "Работа поля при удалении заряда 2 нКл от заряда 6 нКл с 10 см до 30 см?"],
        [["φ₁ = 54/0,1 = 540 V, φ₂ = 54/0,3 = 180 V.", "φ₁ = 54/0.1 = 540 V, φ₂ = 54/0.3 = 180 V.", "φ₁ = 54/0,1 = 540 В, φ₂ = 54/0,3 = 180 В."], ["A = q(φ₁ − φ₂) = 2·10⁻⁹·360 = 7,2·10⁻⁷ J (musbat — maydon itaradi).", "A = q(φ₁ − φ₂) = 2·10⁻⁹·360 = 7.2·10⁻⁷ J (positive: the field repels).", "A = q(φ₁ − φ₂) = 2·10⁻⁹·360 = 7,2·10⁻⁷ Дж (положительна — поле отталкивает)."]], ["7,2·10⁻⁷ J", "7.2·10⁻⁷ J", "7,2·10⁻⁷ Дж"]),
      ex(["100 V kuchlanishdan o‘tgan elektron tezligi?", "The speed of an electron that has passed through 100 V?", "Скорость электрона, прошедшего разность потенциалов 100 В?"], [["v = √(2eU/m) = √(2·1,76·10¹¹·100) = √(3,52·10¹³) ≈ 5,9·10⁶ m/s.", "v = √(2eU/m) = √(2·1.76·10¹¹·100) = √(3.52·10¹³) ≈ 5.9·10⁶ m/s.", "v = √(2eU/m) = √(2·1,76·10¹¹·100) = √(3,52·10¹³) ≈ 5,9·10⁶ м/с."]], ["≈ 5,9·10⁶ m/s", "≈ 5.9·10⁶ m/s", "≈ 5,9·10⁶ м/с"]),
    ],
    tips: [t(["Potensial — skalyar: maydonlarni emas, potensiallarni oddiy qo‘shish ancha oson.", "Potential is a scalar: adding potentials is much easier than adding fields.", "Потенциал — скаляр: складывать потенциалы гораздо проще, чем поля."]), t(["Zarra energiyasini elektronvoltlarda hisoblash qulay: 1 eV = 1,6·10⁻¹⁹ J.", "It is convenient to work out particle energies in electronvolts: 1 eV = 1.6·10⁻¹⁹ J.", "Энергию частиц удобно считать в электронвольтах: 1 эВ = 1,6·10⁻¹⁹ Дж."])],
    tasks: [
      tk(["1 cm masofadagi ikki 1 μC zaryad o‘zaro ta’sir energiyasi?", "The interaction energy of two 1 μC charges 1 cm apart?", "Энергия взаимодействия двух зарядов по 1 мкКл на расстоянии 1 см?"], ["0,9 J", "0.9 J", "0,9 Дж"]),
      tk(["500 V/m bir jinsli maydonda 4 cm oraliqdagi potensiallar farqi?", "The potential difference over 4 cm in a uniform field of 500 V/m?", "Разность потенциалов на 4 см в однородном поле 500 В/м?"], ["20 V", "20 V", "20 В"]),
      tk(["1 kV dan o‘tgan proton tezligi?", "The speed of a proton accelerated through 1 kV?", "Скорость протона, ускоренного напряжением 1 кВ?"], ["≈ 4,4·10⁵ m/s", "≈ 4.4·10⁵ m/s", "≈ 4,4·10⁵ м/с"]),
      tk(["Tomoni 10 cm kvadrat uchlarida 1 nC dan zaryad. Markazdagi potensial?", "Charges of 1 nC at the corners of a 10 cm square. The potential at the centre?", "В вершинах квадрата со стороной 10 см заряды по 1 нКл. Потенциал в центре?"], ["≈ 509 V", "≈ 509 V", "≈ 509 В"]),
    ],
  });

  E.am("A04", {
    title: t(["O‘tkazgichlar. Elektr sig‘im. Kondensatorlar", "Conductors. Capacitance. Capacitors", "Проводники. Электроёмкость. Конденсаторы"]),
    kind: h2, lectures: lec(7, 8), source: src,
    aim: t(["Yakkalangan o‘tkazgich va kondensatorlar sig‘imini, ulangan kondensatorlar batareyasini va ular energiyasini hisoblash.", "Calculate the capacitance of an isolated conductor and of capacitors, of capacitor banks, and their energy.", "Рассчитывать ёмкость уединённого проводника и конденсаторов, батарей конденсаторов и их энергию."]),
    theory: [
      t(["Sig‘im C = q/φ yoki kondensator uchun C = q/U. Yassi kondensator C = εε₀S/d, shar C = 4πεε₀R. Sig‘im zaryad va kuchlanishga bog‘liq emas, faqat geometriya va muhitga bog‘liq.", "Capacitance C = q/φ, or for a capacitor C = q/U. Parallel-plate capacitor C = εε₀S/d, sphere C = 4πεε₀R. Capacitance depends only on geometry and the medium, not on charge or voltage.", "Ёмкость C = q/φ или для конденсатора C = q/U. Плоский конденсатор C = εε₀S/d, шар C = 4πεε₀R. Ёмкость зависит лишь от геометрии и среды, а не от заряда и напряжения."]),
      t(["Parallel ulashda sig‘imlar qo‘shiladi, ketma-ket ulashda teskari qiymatlar qo‘shiladi va zaryad bir xil. Energiya W = CU²/2 = q²/(2C) = qU/2.", "In parallel the capacitances add; in series their reciprocals add and the charge is the same. Energy W = CU²/2 = q²/(2C) = qU/2.", "При параллельном соединении ёмкости складываются, при последовательном складываются обратные величины, а заряд одинаков. Энергия W = CU²/2 = q²/(2C) = qU/2."]),
    ],
    formulas: [
      fm("C=\\dfrac{q}{U},\\qquad C=\\dfrac{\\varepsilon\\varepsilon_0S}{d},\\qquad C_{sh}=4\\pi\\varepsilon\\varepsilon_0R", ["sig‘im", "capacitance", "ёмкость"]),
      fm("C_\\parallel=\\sum C_i,\\qquad \\dfrac{1}{C_s}=\\sum\\dfrac{1}{C_i}", ["ulash", "connection", "соединение"]),
      fm("W=\\dfrac{CU^{2}}{2}=\\dfrac{q^{2}}{2C}=\\dfrac{qU}{2}", ["kondensator energiyasi", "energy of a capacitor", "энергия конденсатора"]),
    ],
    examples: [
      ex(["S = 100 cm², d = 1 mm havo kondensatori 100 V ga zaryadlandi. C, q va W ni toping.", "An air capacitor with S = 100 cm², d = 1 mm is charged to 100 V. Find C, q and W.", "Воздушный конденсатор S = 100 см², d = 1 мм заряжен до 100 В. Найдите C, q и W."],
        [["C = 8,85·10⁻¹²·0,01/0,001 = 88,5 pF.", "C = 8.85·10⁻¹²·0.01/0.001 = 88.5 pF.", "C = 8,85·10⁻¹²·0,01/0,001 = 88,5 пФ."], ["q = CU = 8,85 nC; W = CU²/2 = 88,5·10⁻¹²·10⁴/2 ≈ 4,4·10⁻⁷ J.", "q = CU = 8.85 nC; W = CU²/2 = 88.5·10⁻¹²·10⁴/2 ≈ 4.4·10⁻⁷ J.", "q = CU = 8,85 нКл; W = CU²/2 = 88,5·10⁻¹²·10⁴/2 ≈ 4,4·10⁻⁷ Дж."]], ["88,5 pF; 8,85 nC; 0,44 μJ", "88.5 pF; 8.85 nC; 0.44 μJ", "88,5 пФ; 8,85 нКл; 0,44 мкДж"]),
      ex(["2 μF va 3 μF kondensatorlar ketma-ket 10 V ga ulangan. Har biridagi kuchlanish?", "2 μF and 3 μF capacitors are in series across 10 V. The voltage on each?", "Конденсаторы 2 мкФ и 3 мкФ соединены последовательно под 10 В. Напряжение на каждом?"],
        [["C = 2·3/5 = 1,2 μF; q = CU = 12 μC — ikkalasida bir xil.", "C = 2·3/5 = 1.2 μF; q = CU = 12 μC, the same on both.", "C = 2·3/5 = 1,2 мкФ; q = CU = 12 мкКл — одинаков на обоих."], ["U₁ = q/C₁ = 6 V, U₂ = q/C₂ = 4 V — kichik sig‘imda kuchlanish katta.", "U₁ = q/C₁ = 6 V, U₂ = q/C₂ = 4 V: the smaller capacitance takes the larger voltage.", "U₁ = q/C₁ = 6 В, U₂ = q/C₂ = 4 В — на меньшей ёмкости напряжение больше."]], ["6 V va 4 V", "6 V and 4 V", "6 В и 4 В"]),
      ex(["Yerni (R = 6400 km) shar deb, uning sig‘imini toping.", "Treating the Earth (R = 6400 km) as a sphere, find its capacitance.", "Считая Землю (R = 6400 км) шаром, найдите её ёмкость."], [["C = 4πε₀R = R/k = 6,4·10⁶/9·10⁹ ≈ 7,1·10⁻⁴ F ≈ 710 μF — juda kichik!", "C = 4πε₀R = R/k = 6.4·10⁶/9·10⁹ ≈ 7.1·10⁻⁴ F ≈ 710 μF, very small!", "C = 4πε₀R = R/k = 6,4·10⁶/9·10⁹ ≈ 7,1·10⁻⁴ Ф ≈ 710 мкФ — очень мало!"]], ["≈ 710 μF", "≈ 710 μF", "≈ 710 мкФ"]),
    ],
    tips: [t(["Ketma-ket ulashda zaryad, parallel ulashda kuchlanish umumiy — shundan boshlang.", "In series the charge is common, in parallel the voltage — start from that.", "При последовательном соединении общий заряд, при параллельном — напряжение; с этого и начинайте."]), t(["Manbadan uzilgan kondensatorda q, ulanganida U o‘zgarmaydi.", "On a capacitor disconnected from the source q is constant; when connected, U is constant.", "У отключённого от источника конденсатора неизменен q, у подключённого — U."])],
    tasks: [
      tk(["1, 2 va 3 μF kondensatorlar parallel. Umumiy sig‘im?", "1, 2 and 3 μF in parallel. Total capacitance?", "1, 2 и 3 мкФ параллельно. Общая ёмкость?"], ["6 μF", "6 μF", "6 мкФ"]),
      tk(["Radiusi 10 cm shar 3 kV gacha zaryadlangan. Uning zaryadi?", "A 10 cm sphere is charged to 3 kV. Its charge?", "Шар радиусом 10 см заряжен до 3 кВ. Его заряд?"], ["≈ 33 nC", "≈ 33 nC", "≈ 33 нКл"]),
      tk(["200 V gacha zaryadlangan 10 μF kondensator energiyasi?", "The energy of a 10 μF capacitor charged to 200 V?", "Энергия конденсатора 10 мкФ, заряженного до 200 В?"], ["0,2 J", "0.2 J", "0,2 Дж"]),
      tk(["Uzilgan yassi kondensator plastinkalari orasidagi masofa ikki marta oshirildi. Energiya qanday o‘zgaradi?", "The plate separation of a disconnected capacitor is doubled. How does its energy change?", "Расстояние между пластинами отключённого конденсатора удвоили. Как изменится энергия?"], ["2 marta ortadi", "doubles", "увеличится вдвое"]),
    ],
  });

  E.am("A05", {
    title: t(["Dielektriklar. Elektr maydon energiyasi", "Dielectrics. Energy of the electric field", "Диэлектрики. Энергия электрического поля"]),
    kind: h2, lectures: lec(9, 10, 11), source: src,
    aim: t(["Dielektrik ta’sirida maydon, sig‘im va energiya o‘zgarishini hisoblash; D, E, P bog‘lanishini qo‘llash.", "Calculate how a dielectric changes the field, capacitance and energy; use the relation of D, E and P.", "Рассчитывать изменение поля, ёмкости и энергии под действием диэлектрика; применять связь D, E и P."]),
    theory: [
      t(["Dielektrikda maydon ε marta zaiflashadi: E = E₀/ε, elektr siljish D = ε₀εE erkin zaryadlar bilan aniqlanadi. Qutblanish P = ε₀(ε − 1)E. Dielektrik to‘ldirilsa sig‘im ε marta ortadi.", "In a dielectric the field is weakened ε times: E = E₀/ε; the displacement D = ε₀εE is fixed by the free charges. Polarisation P = ε₀(ε − 1)E. Filling a capacitor with dielectric increases C ε times.", "В диэлектрике поле ослабляется в ε раз: E = E₀/ε, смещение D = ε₀εE определяется свободными зарядами. Поляризация P = ε₀(ε − 1)E. При заполнении диэлектриком ёмкость растёт в ε раз."]),
      t(["Maydon energiya zichligi w = ε₀εE²/2 = ED/2. Qatlamli kondensator ketma-ket ulangan kondensatorlar kabi hisoblanadi. Manbadan uzilgan kondensatorga dielektrik kiritilsa energiya kamayadi, ulanganda ortadi.", "The field energy density is w = ε₀εE²/2 = ED/2. A layered capacitor is treated as capacitors in series. Inserting a dielectric into a disconnected capacitor lowers its energy; into a connected one, raises it.", "Плотность энергии поля w = ε₀εE²/2 = ED/2. Слоистый конденсатор рассчитывают как последовательно соединённые конденсаторы. Внесение диэлектрика в отключённый конденсатор уменьшает энергию, в подключённый — увеличивает."]),
    ],
    formulas: [
      fm("\\vec D=\\varepsilon_0\\vec E+\\vec P=\\varepsilon_0\\varepsilon\\vec E,\\qquad \\vec P=\\varepsilon_0(\\varepsilon-1)\\vec E", ["moddiy tenglamalar", "constitutive relations", "материальные уравнения"]),
      fm("w=\\dfrac{\\varepsilon_0\\varepsilon E^{2}}{2}=\\dfrac{ED}{2}", ["energiya zichligi", "energy density", "плотность энергии"]),
      fm("C=\\dfrac{\\varepsilon_0S}{d_1/\\varepsilon_1+d_2/\\varepsilon_2}", ["qatlamli kondensator", "layered capacitor", "слоистый конденсатор"]),
    ],
    examples: [
      ex(["88,5 pF havo kondensatori ε = 6 shisha bilan to‘ldirildi. Yangi sig‘im?", "An 88.5 pF air capacitor is filled with glass ε = 6. New capacitance?", "Воздушный конденсатор 88,5 пФ заполнили стеклом ε = 6. Новая ёмкость?"], [["C = εC₀ = 6·88,5 = 531 pF.", "C = εC₀ = 6·88.5 = 531 pF.", "C = εC₀ = 6·88,5 = 531 пФ."]], ["531 pF", "531 pF", "531 пФ"]),
      ex(["Havoda E = 1 MV/m maydon energiya zichligi?", "The energy density of a 1 MV/m field in air?", "Плотность энергии поля 1 МВ/м в воздухе?"], [["w = ε₀E²/2 = 8,85·10⁻¹²·10¹²/2 ≈ 4,4 J/m³.", "w = ε₀E²/2 = 8.85·10⁻¹²·10¹²/2 ≈ 4.4 J/m³.", "w = ε₀E²/2 = 8,85·10⁻¹²·10¹²/2 ≈ 4,4 Дж/м³."]], ["≈ 4,4 J/m³", "≈ 4.4 J/m³", "≈ 4,4 Дж/м³"]),
      ex(["100 V gacha zaryadlanib, manbadan uzilgan kondensatorga ε = 2 dielektrik to‘liq kiritildi. Kuchlanish va energiya qanday o‘zgaradi?", "A capacitor charged to 100 V and disconnected is filled with a dielectric ε = 2. How do the voltage and energy change?", "Конденсатор, заряженный до 100 В и отключённый, заполнили диэлектриком ε = 2. Как изменятся напряжение и энергия?"],
        [["q o‘zgarmaydi, C ikki marta ortadi ⇒ U = q/C = 50 V.", "q is unchanged and C doubles ⇒ U = q/C = 50 V.", "q не меняется, C удваивается ⇒ U = q/C = 50 В."], ["W = q²/(2C) ikki marta kamayadi — dielektrik maydonga tortiladi.", "W = q²/(2C) halves: the dielectric is pulled into the field.", "W = q²/(2C) уменьшается вдвое — диэлектрик втягивается в поле."]], ["U = 50 V, W ikki marta kamayadi", "U = 50 V, W halves", "U = 50 В, W вдвое меньше"]),
    ],
    tips: [t(["D ni erkin zaryaddan Gauss teoremasi bilan toping, keyin E = D/(ε₀ε).", "Find D from the free charge with Gauss's theorem, then E = D/(ε₀ε).", "Находите D по свободному заряду из теоремы Гаусса, затем E = D/(ε₀ε)."]), t(["Chegarada D_n va E_t uzluksiz ekanini eslang.", "Remember that D_n and E_t are continuous at a boundary.", "Помните, что на границе непрерывны D_n и E_t."])],
    tasks: [
      tk(["Suvda (ε = 81) ikki zaryad orasidagi kuch vakuumdagidan necha marta kichik?", "How many times smaller is the force between two charges in water (ε = 81) than in vacuum?", "Во сколько раз сила между зарядами в воде (ε = 81) меньше, чем в вакууме?"], ["81 marta", "81 times", "в 81 раз"]),
      tk(["Yassi kondensatorning yarim qalinligi ε = 3 plastina bilan to‘ldirildi. Sig‘im necha marta ortadi?", "Half the gap of a parallel-plate capacitor is filled with a slab ε = 3. By what factor does C increase?", "Половина зазора плоского конденсатора заполнена пластиной ε = 3. Во сколько раз вырастет ёмкость?"], ["1,5 marta", "1.5 times", "в 1,5 раза"]),
      tk(["E₀ = 8 kV/m maydonga perpendikulyar ε = 4 plastina kiritildi. Ichidagi E va D?", "A slab ε = 4 is placed perpendicular to a field E₀ = 8 kV/m. E and D inside?", "Пластину ε = 4 поместили перпендикулярно полю E₀ = 8 кВ/м. E и D внутри?"], ["2 kV/m; 7,1·10⁻⁸ C/m²", "2 kV/m; 7.1·10⁻⁸ C/m²", "2 кВ/м; 7,1·10⁻⁸ Кл/м²"]),
      tk(["Havoda E = 3 MV/m maydonning 1 cm³ hajmidagi energiya?", "The energy in 1 cm³ of a 3 MV/m field in air?", "Энергия в 1 см³ поля 3 МВ/м в воздухе?"], ["≈ 4·10⁻⁵ J", "≈ 4·10⁻⁵ J", "≈ 4·10⁻⁵ Дж"]),
    ],
  });

  E.am("A06", {
    title: t(["Om qonuni. Qarshilik. O‘tkazgichlarni ulash", "Ohm's law. Resistance. Connecting conductors", "Закон Ома. Сопротивление. Соединение проводников"]),
    kind: h2, lectures: lec(12, 13), source: src,
    aim: t(["Qarshilik, tok, dreyf tezligini hisoblash, berk zanjir uchun Om qonuni va o‘lchov asboblarini sozlashni o‘rganish.", "Calculate resistance, current and drift speed, use Ohm's law for a closed circuit and adapt measuring instruments.", "Рассчитывать сопротивление, ток, скорость дрейфа, применять закон Ома для замкнутой цепи и настраивать измерительные приборы."]),
    theory: [
      t(["R = ρl/S, ρ = ρ₀(1 + αt). Ketma-ket ulashda qarshiliklar qo‘shiladi, parallelda teskari qiymatlar. Tok I = enυS — dreyf tezligi juda kichik.", "R = ρl/S, ρ = ρ₀(1 + αt). In series resistances add, in parallel their reciprocals. Current I = enυS: the drift speed is very small.", "R = ρl/S, ρ = ρ₀(1 + αt). При последовательном соединении сопротивления складываются, при параллельном — обратные величины. Ток I = enυS — скорость дрейфа очень мала."]),
      t(["Berk zanjir uchun I = ℰ/(R + r), qisqa tutashuv toki ℰ/r. Ampermetr chegarasini oshirish uchun parallel shunt, voltmetr uchun ketma-ket qo‘shimcha qarshilik ulanadi.", "For a closed circuit I = ℰ/(R + r), short-circuit current ℰ/r. To extend an ammeter's range a shunt is connected in parallel; for a voltmeter, a series resistor.", "Для замкнутой цепи I = ℰ/(R + r), ток короткого замыкания ℰ/r. Для расширения предела амперметра параллельно включают шунт, для вольтметра — последовательное добавочное сопротивление."]),
    ],
    formulas: [
      fm("R=\\rho\\dfrac{l}{S},\\qquad \\rho=\\rho_0(1+\\alpha t),\\qquad I=env S", ["qarshilik va tok", "resistance and current", "сопротивление и ток"]),
      fm("I=\\dfrac{\\mathcal{E}}{R+r},\\qquad U=\\mathcal{E}-Ir", ["berk zanjir", "closed circuit", "замкнутая цепь"]),
      fm("R_{sh}=\\dfrac{R_gI_g}{I-I_g},\\qquad R_d=\\dfrac{U}{I_g}-R_g", ["shunt va qo‘shimcha qarshilik", "shunt and series resistor", "шунт и добавочное сопротивление"]),
    ],
    examples: [
      ex(["Uzunligi 100 m, kesimi 1 mm² mis sim qarshiligi (ρ = 1,7·10⁻⁸ Ω·m)? 3,4 V da tok?", "The resistance of a copper wire 100 m long with 1 mm² section (ρ = 1.7·10⁻⁸ Ω·m)? The current at 3.4 V?", "Сопротивление медного провода длиной 100 м сечением 1 мм² (ρ = 1,7·10⁻⁸ Ом·м)? Ток при 3,4 В?"], [["R = 1,7·10⁻⁸·100/10⁻⁶ = 1,7 Ω; I = U/R = 2 A.", "R = 1.7·10⁻⁸·100/10⁻⁶ = 1.7 Ω; I = U/R = 2 A.", "R = 1,7·10⁻⁸·100/10⁻⁶ = 1,7 Ом; I = U/R = 2 А."]], ["1,7 Ω; 2 A", "1.7 Ω; 2 A", "1,7 Ом; 2 А"]),
      ex(["1 mm² mis simdan 1 A tok o‘tmoqda (n = 8,5·10²⁸ m⁻³). Dreyf tezligi?", "A current of 1 A flows in a 1 mm² copper wire (n = 8.5·10²⁸ m⁻³). Drift speed?", "По медному проводу 1 мм² течёт ток 1 А (n = 8,5·10²⁸ м⁻³). Скорость дрейфа?"], [["υ = I/(enS) = 1/(1,6·10⁻¹⁹·8,5·10²⁸·10⁻⁶) ≈ 7,4·10⁻⁵ m/s — soatiga 27 cm!", "υ = I/(enS) = 1/(1.6·10⁻¹⁹·8.5·10²⁸·10⁻⁶) ≈ 7.4·10⁻⁵ m/s, 27 cm per hour!", "υ = I/(enS) = 1/(1,6·10⁻¹⁹·8,5·10²⁸·10⁻⁶) ≈ 7,4·10⁻⁵ м/с — 27 см в час!"]], ["≈ 0,07 mm/s", "≈ 0.07 mm/s", "≈ 0,07 мм/с"]),
      ex(["ℰ = 12 V, r = 0,5 Ω manbaga R = 5,5 Ω ulangan. Tok, qisqichlardagi kuchlanish va qisqa tutashuv toki?", "A source ℰ = 12 V, r = 0.5 Ω feeds R = 5.5 Ω. Current, terminal voltage and short-circuit current?", "К источнику ℰ = 12 В, r = 0,5 Ом подключено R = 5,5 Ом. Ток, напряжение на зажимах и ток короткого замыкания?"], [["I = 12/6 = 2 A; U = IR = 11 V.", "I = 12/6 = 2 A; U = IR = 11 V.", "I = 12/6 = 2 А; U = IR = 11 В."], ["I_qt = ℰ/r = 24 A.", "I_sc = ℰ/r = 24 A.", "I_кз = ℰ/r = 24 А."]], ["2 A; 11 V; 24 A", "2 A; 11 V; 24 A", "2 А; 11 В; 24 А"]),
    ],
    tips: [t(["Murakkab sxemani bosqichma-bosqich soddalashtiring: avval parallel guruhlarni bitta qarshilik bilan almashtiring.", "Simplify a complicated circuit step by step: first replace parallel groups by single resistors.", "Упрощайте сложную схему поэтапно: сначала заменяйте параллельные группы одним сопротивлением."]), t(["Bir xil potensialdagi nuqtalarni birlashtirish mumkin — simmetrik sxemalarda bu yordam beradi.", "Points at the same potential may be joined: this helps with symmetric circuits.", "Точки равного потенциала можно соединять — это помогает в симметричных схемах."])],
    tasks: [
      tk(["Uchta 6 Ω qarshilik parallel. Umumiy qarshilik?", "Three 6 Ω resistors in parallel. Total resistance?", "Три сопротивления по 6 Ом параллельно. Общее сопротивление?"], ["2 Ω", "2 Ω", "2 Ом"]),
      tk(["0 °C da 20 Ω bo‘lgan volfram tola 2500 °C da (α = 4,5·10⁻³ K⁻¹)?", "A tungsten filament of 20 Ω at 0 °C at 2500 °C (α = 4.5·10⁻³ K⁻¹)?", "Вольфрамовая нить 20 Ом при 0 °C — при 2500 °C (α = 4,5·10⁻³ К⁻¹)?"], ["≈ 245 Ω", "≈ 245 Ω", "≈ 245 Ом"]),
      tk(["R_g = 100 Ω, I_g = 1 mA galvanometr bilan 1 A o‘lchash uchun shunt?", "The shunt to measure 1 A with a galvanometer R_g = 100 Ω, I_g = 1 mA?", "Шунт для измерения 1 А гальванометром R_g = 100 Ом, I_g = 1 мА?"], ["≈ 0,1 Ω", "≈ 0.1 Ω", "≈ 0,1 Ом"]),
      tk(["Shu galvanometrni 100 V li voltmetrga aylantirish uchun qo‘shimcha qarshilik?", "The series resistor to turn the same galvanometer into a 100 V voltmeter?", "Добавочное сопротивление, чтобы сделать из того же гальванометра вольтметр на 100 В?"], ["99,9 kΩ", "99.9 kΩ", "99,9 кОм"]),
    ],
  });

  E.am("A07", {
    title: t(["Kirxgof qoidalari. Tok ishi va quvvati", "Kirchhoff's rules. Work and power of current", "Правила Кирхгофа. Работа и мощность тока"]),
    kind: h2, lectures: lec(13, 14), source: src,
    aim: t(["Tarmoqlangan zanjirlarni Kirxgof qoidalari bilan hisoblash, Joul–Lens qonuni va quvvat balansini qo‘llash.", "Solve branched circuits with Kirchhoff's rules and apply the Joule–Lenz law and the power balance.", "Рассчитывать разветвлённые цепи по правилам Кирхгофа, применять закон Джоуля–Ленца и баланс мощностей."]),
    theory: [
      t(["Birinchi qoida: tugundagi toklar algebraik yig‘indisi nol. Ikkinchi qoida: yopiq konturda IR lar yig‘indisi EYK lar yig‘indisiga teng. Tok yo‘nalishi ixtiyoriy tanlanadi; manfiy natija — teskari yo‘nalish.", "First rule: the algebraic sum of currents at a node is zero. Second rule: in a closed loop the sum of IR equals the sum of EMFs. Current directions are chosen arbitrarily; a negative result means the opposite direction.", "Первое правило: алгебраическая сумма токов в узле равна нулю. Второе: в замкнутом контуре сумма IR равна сумме ЭДС. Направления токов выбираются произвольно; отрицательный ответ — обратное направление."]),
      t(["Quvvat P = UI = I²R = U²/R. Foydali quvvat R = r da eng katta, P_max = ℰ²/(4r), FIK esa 50 %. Liniyadagi yo‘qotish I²R_l.", "Power P = UI = I²R = U²/R. Useful power is greatest at R = r, P_max = ℰ²/(4r), with efficiency 50 %. Line losses are I²R_l.", "Мощность P = UI = I²R = U²/R. Полезная мощность максимальна при R = r, P_max = ℰ²/(4r), КПД 50 %. Потери в линии I²R_л."]),
    ],
    formulas: [
      fm("\\sum_kI_k=0,\\qquad \\sum_kI_kR_k=\\sum_k\\mathcal{E}_k", ["Kirxgof qoidalari", "Kirchhoff's rules", "правила Кирхгофа"]),
      fm("P=UI=I^{2}R=\\dfrac{U^{2}}{R},\\qquad Q=I^{2}Rt", ["quvvat va issiqlik", "power and heat", "мощность и тепло"]),
      fm("P_{max}=\\dfrac{\\mathcal{E}^{2}}{4r}\\ (R=r),\\qquad \\eta=\\dfrac{R}{R+r}", ["eng katta quvvat va FIK", "maximum power and efficiency", "максимальная мощность и КПД"]),
    ],
    examples: [
      ex(["ℰ₁ = 10 V, r₁ = 1 Ω va ℰ₂ = 6 V, r₂ = 2 Ω manbalar parallel ulanib, R = 4 Ω ni ta’minlaydi. Toklarni toping.", "Sources ℰ₁ = 10 V, r₁ = 1 Ω and ℰ₂ = 6 V, r₂ = 2 Ω in parallel feed R = 4 Ω. Find the currents.", "Источники ℰ₁ = 10 В, r₁ = 1 Ом и ℰ₂ = 6 В, r₂ = 2 Ом соединены параллельно и питают R = 4 Ом. Найдите токи."],
        [["Tugun kuchlanishi U uchun: (10 − U)/1 + (6 − U)/2 = U/4 ⇒ 13 = 1,75U ⇒ U ≈ 7,43 V.", "For the node voltage U: (10 − U)/1 + (6 − U)/2 = U/4 ⇒ 13 = 1.75U ⇒ U ≈ 7.43 V.", "Для узлового напряжения U: (10 − U)/1 + (6 − U)/2 = U/4 ⇒ 13 = 1,75U ⇒ U ≈ 7,43 В."], ["I₁ = 2,57 A, I₂ = −0,71 A (ikkinchi manba zaryadlanmoqda), I = 1,86 A.", "I₁ = 2.57 A, I₂ = −0.71 A (the second source is being charged), I = 1.86 A.", "I₁ = 2,57 А, I₂ = −0,71 А (второй источник заряжается), I = 1,86 А."]], ["2,57 A; −0,71 A; 1,86 A", "2.57 A; −0.71 A; 1.86 A", "2,57 А; −0,71 А; 1,86 А"]),
      ex(["ℰ = 12 V, r = 2 Ω manbadan olinadigan eng katta foydali quvvat?", "The maximum useful power from a source ℰ = 12 V, r = 2 Ω?", "Максимальная полезная мощность от источника ℰ = 12 В, r = 2 Ом?"], [["R = r = 2 Ω da P_max = ℰ²/(4r) = 144/8 = 18 W; FIK 50 %.", "At R = r = 2 Ω, P_max = ℰ²/(4r) = 144/8 = 18 W; efficiency 50 %.", "При R = r = 2 Ом P_max = ℰ²/(4r) = 144/8 = 18 Вт; КПД 50 %."]], ["18 W", "18 W", "18 Вт"]),
      ex(["220 V, 1 kW isitgichning qarshiligi va toki? 1 soatda 20 °C dagi necha kg suvni qaynatadi?", "The resistance and current of a 220 V, 1 kW heater? How much water at 20 °C does it boil in 1 h?", "Сопротивление и ток нагревателя 220 В, 1 кВт? Сколько воды при 20 °C он доведёт до кипения за 1 ч?"], [["R = U²/P = 48,4 Ω, I = P/U ≈ 4,55 A.", "R = U²/P = 48.4 Ω, I = P/U ≈ 4.55 A.", "R = U²/P = 48,4 Ом, I = P/U ≈ 4,55 А."], ["Q = 3,6 MJ; m = Q/(cΔT) = 3,6·10⁶/(4200·80) ≈ 10,7 kg.", "Q = 3.6 MJ; m = Q/(cΔT) = 3.6·10⁶/(4200·80) ≈ 10.7 kg.", "Q = 3,6 МДж; m = Q/(cΔT) = 3,6·10⁶/(4200·80) ≈ 10,7 кг."]], ["48,4 Ω; 4,55 A; ≈ 10,7 kg", "48.4 Ω; 4.55 A; ≈ 10.7 kg", "48,4 Ом; 4,55 А; ≈ 10,7 кг"]),
    ],
    tips: [t(["Tenglamalar soni: (tugunlar − 1) birinchi qoida bo‘yicha va mustaqil konturlar soni ikkinchi qoida bo‘yicha.", "Number of equations: (nodes − 1) from the first rule plus the number of independent loops from the second.", "Число уравнений: (узлы − 1) по первому правилу и число независимых контуров по второму."]), t(["Quvvat balansini tekshiring: manbalar quvvati = barcha qarshiliklardagi issiqlik.", "Check the power balance: the power of the sources equals the heat in all resistances.", "Проверяйте баланс мощностей: мощность источников равна теплу во всех сопротивлениях."])],
    tasks: [
      tk(["220 V ga ketma-ket ulangan 60 W va 100 W (220 V) lampalar quvvati?", "The powers of 60 W and 100 W (220 V) lamps connected in series to 220 V?", "Мощности ламп 60 Вт и 100 Вт (220 В), включённых последовательно в сеть 220 В?"], ["≈ 23 W va 14 W", "≈ 23 W and 14 W", "≈ 23 Вт и 14 Вт"]),
      tk(["Muvozanatlangan Uitston ko‘prigi: R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 15 Ω. R_x = R₂R₃/R₁?", "A balanced Wheatstone bridge: R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 15 Ω. R_x = R₂R₃/R₁?", "Сбалансированный мост Уитстона: R₁ = 10 Ом, R₂ = 20 Ом, R₃ = 15 Ом. R_x = R₂R₃/R₁?"], ["30 Ω", "30 Ω", "30 Ом"]),
      tk(["ℰ = 4,5 V, r = 1 Ω manbadan 0,5 A tok olinmoqda. Tashqi qarshilik va foydali quvvat?", "A source ℰ = 4.5 V, r = 1 Ω delivers 0.5 A. External resistance and useful power?", "Источник ℰ = 4,5 В, r = 1 Ом даёт ток 0,5 А. Внешнее сопротивление и полезная мощность?"], ["8 Ω; 2 W", "8 Ω; 2 W", "8 Ом; 2 Вт"]),
      tk(["10 kW quvvat 220 V da R_l = 0,5 Ω liniya orqali uzatiladi. Yo‘qotish?", "10 kW is sent at 220 V over a line R_l = 0.5 Ω. The loss?", "10 кВт передают при 220 В по линии R_л = 0,5 Ом. Потери?"], ["≈ 1 kW (≈ 10 %)", "≈ 1 kW (≈ 10 %)", "≈ 1 кВт (≈ 10 %)"]),
    ],
  });

  E.am("A08", {
    title: t(["Turli muhitlarda tok: metallar, yarimo‘tkazgichlar, elektrolitlar, vakuum", "Current in various media: metals, semiconductors, electrolytes, vacuum", "Ток в различных средах: металлы, полупроводники, электролиты, вакуум"]),
    kind: h2, lectures: lec(15, 16, 17), source: src,
    aim: t(["Drude modeli, aralashmali o‘tkazuvchanlik, Faradey qonunlari, diod va 3/2 qonuni bo‘yicha hisob-kitoblar.", "Calculations with the Drude model, impurity conductivity, Faraday's laws, the diode equation and the 3/2 law.", "Расчёты по модели Друде, примесной проводимости, законам Фарадея, уравнению диода и закону 3/2."]),
    theory: [
      t(["Metallarda σ = ne²τ/m; yarimo‘tkazgichlarda σ = e(nμₙ + pμₚ), aralashmali n-tipda n ≈ N_d. p–n o‘tish toki I = I₀(e^(eU/kT) − 1).", "In metals σ = ne²τ/m; in semiconductors σ = e(nμₙ + pμₚ), and in n-type material n ≈ N_d. The p–n junction current is I = I₀(e^(eU/kT) − 1).", "В металлах σ = ne²τ/m; в полупроводниках σ = e(nμₙ + pμₚ), в n-типе n ≈ N_d. Ток p–n-перехода I = I₀(e^(eU/kT) − 1)."]),
      t(["Elektroliz: m = kIt = MIt/(Fz). Vakuum diodda hajmiy zaryad rejimida I = BU^(3/2), to‘yinishda I = jS va j Richardson formulasi bilan.", "Electrolysis: m = kIt = MIt/(Fz). In a vacuum diode in the space-charge regime I = BU^(3/2); at saturation I = jS, with j from Richardson's formula.", "Электролиз: m = kIt = MIt/(Fz). В вакуумном диоде в режиме объёмного заряда I = BU^(3/2), при насыщении I = jS, j — по формуле Ричардсона."]),
    ],
    formulas: [
      fm("\\sigma=\\dfrac{ne^{2}\\tau}{m},\\qquad \\sigma=e(n\\mu_n+p\\mu_p)", ["o‘tkazuvchanlik", "conductivity", "проводимость"]),
      fm("m=kIt=\\dfrac{M}{Fz}\\,It", ["Faradey qonunlari", "Faraday's laws", "законы Фарадея"]),
      fm("I=I_0\\left(e^{eU/kT}-1\\right),\\qquad I=BU^{3/2}", ["diod va vakuum diod", "diode and vacuum diode", "диод и вакуумный диод"]),
    ],
    examples: [
      ex(["Mis kuporosi eritmasidan 1 soat 2 A tok o‘tdi. Katodda qancha mis ajraladi (k = 0,329 mg/C)?", "A current of 2 A flows through copper sulphate solution for 1 h. How much copper deposits (k = 0.329 mg/C)?", "Через раствор медного купороса 1 ч течёт ток 2 А. Сколько меди выделится (k = 0,329 мг/Кл)?"], [["q = It = 7200 C; m = kq = 0,329·10⁻⁶·7200 ≈ 2,37·10⁻³ kg.", "q = It = 7200 C; m = kq = 0.329·10⁻⁶·7200 ≈ 2.37·10⁻³ kg.", "q = It = 7200 Кл; m = kq = 0,329·10⁻⁶·7200 ≈ 2,37·10⁻³ кг."]], ["≈ 2,37 g", "≈ 2.37 g", "≈ 2,37 г"]),
      ex(["Vakuum diodda anod kuchlanishi 50 dan 200 V ga oshirildi (to‘yinishdan oldin). Tok necha marta ortadi?", "The anode voltage of a vacuum diode is raised from 50 to 200 V (below saturation). By what factor does the current grow?", "Анодное напряжение вакуумного диода увеличили с 50 до 200 В (до насыщения). Во сколько раз вырастет ток?"], [["I ∝ U^(3/2): (200/50)^(3/2) = 4^(1,5) = 8.", "I ∝ U^(3/2): (200/50)^(3/2) = 4^(1.5) = 8.", "I ∝ U^(3/2): (200/50)^(3/2) = 4^(1,5) = 8."]], ["8 marta", "8 times", "в 8 раз"]),
      ex(["N_d = 10²² m⁻³ fosfor qo‘shilgan kremniy (μₙ = 0,14 m²/(V·s)) solishtirma qarshiligi?", "The resistivity of silicon doped with N_d = 10²² m⁻³ phosphorus (μₙ = 0.14 m²/(V·s))?", "Удельное сопротивление кремния с N_d = 10²² м⁻³ фосфора (μₙ = 0,14 м²/(В·с))?"], [["σ = eN_dμₙ = 1,6·10⁻¹⁹·10²²·0,14 = 224 S/m.", "σ = eN_dμₙ = 1.6·10⁻¹⁹·10²²·0.14 = 224 S/m.", "σ = eN_dμₙ = 1,6·10⁻¹⁹·10²²·0,14 = 224 См/м."], ["ρ = 1/σ ≈ 4,5·10⁻³ Ω·m.", "ρ = 1/σ ≈ 4.5·10⁻³ Ω·m.", "ρ = 1/σ ≈ 4,5·10⁻³ Ом·м."]], ["≈ 4,5 mΩ·m", "≈ 4.5 mΩ·m", "≈ 4,5 мОм·м"]),
    ],
    tips: [t(["Elektrokimyoviy ekvivalentni M/(Fz) dan hisoblang: M kg/mol da, z — ion valentligi.", "Compute the electrochemical equivalent from M/(Fz): M in kg/mol, z the ion valence.", "Электрохимический эквивалент считайте из M/(Fz): M в кг/моль, z — валентность иона."]), t(["Xona haroratida kT/e ≈ 26 mV — diod formulasida shu qiymatni ishlating.", "At room temperature kT/e ≈ 26 mV: use this in the diode formula.", "При комнатной температуре kT/e ≈ 26 мВ — используйте это в формуле диода."])],
    tasks: [
      tk(["0,5 A tokda 30 minutda qancha kumush ajraladi (k = 1,118 mg/C)?", "How much silver deposits in 30 min at 0.5 A (k = 1.118 mg/C)?", "Сколько серебра выделится за 30 мин при 0,5 А (k = 1,118 мг/Кл)?"], ["≈ 1,0 g", "≈ 1.0 g", "≈ 1,0 г"]),
      tk(["1 mol alyuminiy (z = 3) ajratish uchun qancha zaryad kerak?", "What charge is needed to deposit 1 mol of aluminium (z = 3)?", "Какой заряд нужен для выделения 1 моль алюминия (z = 3)?"], ["≈ 2,9·10⁵ C", "≈ 2.9·10⁵ C", "≈ 2,9·10⁵ Кл"]),
      tk(["Misning σ = 5,9·10⁷ S/m, n = 8,5·10²⁸ m⁻³. Drude modelidagi τ?", "Copper has σ = 5.9·10⁷ S/m, n = 8.5·10²⁸ m⁻³. τ in the Drude model?", "У меди σ = 5,9·10⁷ См/м, n = 8,5·10²⁸ м⁻³. τ в модели Друде?"], ["≈ 2,5·10⁻¹⁴ s", "≈ 2.5·10⁻¹⁴ s", "≈ 2,5·10⁻¹⁴ с"]),
      tk(["I₀ = 10⁻¹² A diodda 0,6 V to‘g‘ri kuchlanishdagi tok?", "The current in a diode with I₀ = 10⁻¹² A at 0.6 V forward bias?", "Ток диода с I₀ = 10⁻¹² А при прямом напряжении 0,6 В?"], ["≈ 10 mA", "≈ 10 mA", "≈ 10 мА"]),
    ],
  });
})(window.ELM);
