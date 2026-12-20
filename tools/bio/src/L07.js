/* Biofizika — 7-ma'ruza: Zamonaviy vizualizatsiya usullari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* rentgen nurlanishi spektri: tormozli va xarakteristik */
  A.bio_xspec = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 340, gw = 440, gh = 250;
    arr(g, ox, oy, ox + gw + 8, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh - 8, C.ink, 1.4);
    tx(g, "λ", ox + gw + 4, oy + 18, { weight: 700 }); tx(g, "I", ox - 16, oy - gh, { weight: 700 });
    const U = 80 + 40 * (0.5 - 0.5 * Math.cos(TAU * cyc(t, 6)));
    const lmin = 1.24 / U, X = (l) => ox + (l - 0.005) / 0.075 * gw;
    const pts = []; let mx = 0;
    const f = (l) => l <= lmin ? 0 : (1 / (l * l)) * (1 / lmin - 1 / l) * Math.exp(-Math.pow(0.012 / l, 3));
    for (let k = 0; k <= 300; k++) mx = Math.max(mx, f(0.005 + 0.075 * k / 300));
    const ref = f(0.022) * 0 + mx;
    for (let k = 0; k <= 300; k++) { const l = 0.005 + 0.075 * k / 300; pts.push([X(l), oy - f(l) / (ref * 1.35) * gh * (U / 120)]); }
    line(g, pts, C.accent, 2.4);
    if (U > 69.5) { const lk = 0.0209, lk2 = 0.0184; [[lk, 0.9], [lk2, 0.55]].forEach(([l, h]) => line(g, [[X(l), oy - f(l) / (ref * 1.35) * gh * (U / 120)], [X(l), oy - (f(l) / (ref * 1.35) * (U / 120) + h * 0.5) * gh]], C.signal, 3)); tx(g, "Kα, Kβ (W)", X(0.0215) + 6, oy - gh * 0.75, { size: 13, weight: 700, color: C.signal }); }
    line(g, [[X(lmin), oy], [X(lmin), oy - 30]], C.bad, 2); tx(g, "λₘᵢₙ", X(lmin) - 10, oy + 18, { size: 13, weight: 700, color: C.bad });
    tx(g, "λₘᵢₙ = hc/(eU) = 1,24/U(kV) nm", 210, 70, { size: 15, weight: 700, fam: "mono" });
    tx(g, "U = " + Math.round(U) + " kV", 210, 96, { size: 15, weight: 700, fam: "mono", color: C.accent });
  };

  /* KT: proyeksiyalar va teskari proyeksiyalash */
  A.bio_ct = (g, t, C) => {
    panel(g, C);
    const cx = 200, cy = 210, R = 120;
    g.strokeStyle = C.muted; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, R + 34, 0, TAU); g.stroke();
    // fantom
    g.fillStyle = C.dark ? "#3a4258" : "#e7ebf2"; g.beginPath(); g.ellipse(cx, cy, 90, 70, 0, 0, TAU); g.fill();
    g.fillStyle = "#f5f0e1"; g.beginPath(); g.arc(cx - 30, cy + 8, 20, 0, TAU); g.fill();
    g.fillStyle = "#c62828"; g.beginPath(); g.arc(cx + 34, cy - 12, 12, 0, TAU); g.fill();
    const a = t * 0.8;
    const sx = cx + (R + 34) * Math.cos(a), sy = cy + (R + 34) * Math.sin(a);
    const dx = cx - (R + 34) * Math.cos(a), dy = cy - (R + 34) * Math.sin(a);
    g.fillStyle = C.ink; g.save(); g.translate(sx, sy); g.rotate(a); g.fillRect(-10, -14, 20, 28); g.restore();
    g.save(); g.translate(dx, dy); g.rotate(a); g.fillStyle = C.accent; g.fillRect(-6, -80, 12, 160); g.restore();
    for (let k = -4; k <= 4; k++) { const px = -Math.sin(a), py = Math.cos(a); line(g, [[sx, sy], [dx + px * k * 18, dy + py * k * 18]], "rgba(120,140,255,.35)", 1); }
    // tiklangan tasvir
    const ix = 450, iy = 210, s = 0.55;
    g.fillStyle = "#111"; g.fillRect(ix - 80, iy - 80, 160, 160);
    const fr = Math.min(1, (t % 12) / 8);
    g.globalAlpha = fr; g.fillStyle = "#777"; g.beginPath(); g.ellipse(ix, iy, 90 * s * 1.4, 70 * s * 1.4, 0, 0, TAU); g.fill();
    g.fillStyle = "#eee"; g.beginPath(); g.arc(ix - 30 * s * 1.4, iy + 8 * s * 1.4, 20 * s * 1.4, 0, TAU); g.fill();
    g.fillStyle = "#999"; g.beginPath(); g.arc(ix + 34 * s * 1.4, iy - 12 * s * 1.4, 12 * s * 1.4, 0, TAU); g.fill(); g.globalAlpha = 1;
    tx(g, "HU = 1000·(μ − μ_w)/μ_w", 230, 386, { size: 15, weight: 700, fam: "mono" });
  };

  /* MRT: proton spinining pretsessiyasi */
  A.bio_larmor = (g, t, C) => {
    panel(g, C);
    const cx = 220, cy = 250;
    arr(g, cx, 380, cx, 70, C.muted, 2); tx(g, "B₀", cx + 8, 80, { size: 17, weight: 700, color: C.muted });
    const th = 0.5, w = 3.0, L = 150;
    g.strokeStyle = C.grid; g.lineWidth = 1.2; g.beginPath(); g.ellipse(cx, cy - L * Math.cos(th), L * Math.sin(th), 18, 0, 0, TAU); g.stroke();
    const x = cx + L * Math.sin(th) * Math.cos(w * t), y = cy - L * Math.cos(th) + 18 * Math.sin(w * t);
    arr(g, cx, cy, x, y, C.signal, 3.4); tx(g, "μ", x + 8, y - 6, { size: 17, weight: 700, color: C.signal });
    g.fillStyle = C.accent; g.beginPath(); g.arc(cx, cy, 14, 0, TAU); g.fill(); tx(g, "¹H", cx - 9, cy + 5, { size: 12, weight: 700, color: "#fff" });
    tx(g, "ω₀ = γB₀", 340, 120, { size: 18, weight: 700, fam: "mono" });
    tx(g, "γ/2π = 42,58 MHz/T", 340, 150, { size: 15, fam: "mono", color: C.muted });
    tx(g, "B₀ = 1,5 T → 63,9 MHz", 340, 180, { size: 15, fam: "mono", color: C.accent, weight: 700 });
    tx(g, "B₀ = 3 T → 127,7 MHz", 340, 206, { size: 15, fam: "mono", color: C.accent, weight: 700 });
    // T1, T2
    const ox = 340, oy = 370, gw = 180, gh = 110;
    line(g, [[ox, oy], [ox + gw, oy]], C.ink, 1.2); line(g, [[ox, oy], [ox, oy - gh]], C.ink, 1.2);
    const p1 = [], p2 = []; for (let k = 0; k <= 60; k++) { const s = k / 60 * 5; p1.push([ox + k / 60 * gw, oy - (1 - Math.exp(-s / 1.2)) * gh]); p2.push([ox + k / 60 * gw, oy - Math.exp(-s / 0.5) * gh]); }
    line(g, p1, C.accent, 2); line(g, p2, C.bad, 2);
    tx(g, "M_z (T1)", ox + gw - 56, oy - gh - 4, { size: 12, weight: 700, color: C.accent }); tx(g, "M_xy (T2)", ox + 30, oy - gh * 0.6, { size: 12, weight: 700, color: C.bad });
  };

  /* PET: annigilyatsiya va mos keluvchi qayd */
  A.bio_pet = (g, t, C) => {
    panel(g, C);
    const cx = 280, cy = 210, R = 150;
    for (let k = 0; k < 36; k++) { const a = k / 36 * TAU; g.save(); g.translate(cx + R * Math.cos(a), cy + R * Math.sin(a)); g.rotate(a); g.fillStyle = C.dark ? "#4a5672" : "#c9d2e3"; g.fillRect(-8, -11, 16, 22); g.restore(); }
    g.fillStyle = C.dark ? "#3a2a2a" : "#f4e6e6"; g.beginPath(); g.ellipse(cx, cy, 80, 64, 0, 0, TAU); g.fill();
    g.fillStyle = "#e57373"; g.beginPath(); g.arc(cx + 20, cy - 10, 16, 0, TAU); g.fill();
    const ph = cyc(t, 1.6), a = Math.floor(t / 1.6) * 2.1;
    const px = cx + 20, py = cy - 10;
    if (ph < 0.25) { APP.draw.ball(g, px + 10 * ph * 4, py, 4, "#1565c0"); tx(g, "e⁺", px + 14, py - 8, { size: 13, weight: 700, color: "#1565c0" }); }
    else {
      const r = (ph - 0.25) / 0.75 * R;
      const x1 = px + r * Math.cos(a), y1 = py + r * Math.sin(a), x2 = px - r * Math.cos(a), y2 = py - r * Math.sin(a);
      line(g, [[x2, y2], [x1, y1]], C.signal, 2.4);
      APP.draw.ball(g, x1, y1, 5, C.signal); APP.draw.ball(g, x2, y2, 5, C.signal);
      if (ph > 0.9) { g.strokeStyle = C.bad; g.lineWidth = 3; [[x1, y1], [x2, y2]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 12, 0, TAU); g.stroke(); }); }
    }
    tx(g, "e⁺ + e⁻ → 2γ (2 × 511 keV, 180°)", 40, 396, { size: 15, weight: 700, fam: "mono" });
  };

  const sl = [
    {
      title: { uz: "Tibbiy vizualizatsiya usullari", en: "Methods of medical imaging", ru: "Методы медицинской визуализации" },
      points: {
        uz: ["Rentgenografiya va kompyuter tomografiya (KT) — rentgen nurlarining susayishi", "Ultratovush tekshiruvi (UTT) — exolokatsiya", "Magnit-rezonans tomografiya (MRT) — yadro magnit rezonansi", "Radionuklid usullar (SPEKT, PET) — radiofarmpreparat nurlanishi"],
        en: ["Radiography and computed tomography (CT) use the attenuation of X-rays", "Ultrasound imaging uses echolocation", "Magnetic resonance imaging (MRI) uses nuclear magnetic resonance", "Radionuclide methods (SPECT, PET) use the radiation of radiopharmaceuticals"],
        ru: ["Рентгенография и компьютерная томография (КТ) — ослабление рентгеновских лучей", "Ультразвуковое исследование (УЗИ) — эхолокация", "Магнитно-резонансная томография (МРТ) — ядерный магнитный резонанс", "Радионуклидные методы (ОФЭКТ, ПЭТ) — излучение радиофармпрепаратов"]
      },
      narration: {
        uz: "Zamonaviy tibbiyot organlarni kesmasdan ko‘rish imkonini beruvchi bir qancha usullarga tayanadi. Ularning har biri boshqa fizik hodisaga asoslangan: rentgen nurlarining yutilishi, ultratovushning qaytishi, yadrolarning magnit rezonansi yoki radioaktiv izotoplar nurlanishi. Shuning uchun har bir usul organizmning turli xossalarini ko‘rsatadi va o‘z afzalligi hamda cheklovlariga ega.",
        en: "Modern medicine relies on several methods that let us see organs without cutting. Each is based on a different physical phenomenon: absorption of X-rays, reflection of ultrasound, magnetic resonance of nuclei or radiation from radioactive isotopes. Therefore each method shows different properties of the body and has its own advantages and limitations.",
        ru: "Современная медицина опирается на ряд методов, позволяющих увидеть органы без разреза. Каждый основан на своём физическом явлении: поглощении рентгеновских лучей, отражении ультразвука, магнитном резонансе ядер или излучении радиоактивных изотопов. Поэтому каждый метод показывает разные свойства организма и имеет свои преимущества и ограничения."
      }
    },
    {
      title: { uz: "Rentgen nurlarini olish", en: "Producing X-rays", ru: "Получение рентгеновского излучения" },
      points: {
        uz: ["Rentgen trubkasi: katoddan uchgan elektronlar anodda keskin tormozlanadi", "Tormozli nurlanish — uzluksiz spektr, λₘᵢₙ = hc/(eU)", "Xarakteristik nurlanish — anod moddasining chiziqli spektri", "FIK ≈ kZU ≈ 1 %: energiyaning qolgani anodni qizdiradi"],
        en: ["X-ray tube: electrons from the cathode are sharply braked at the anode", "Bremsstrahlung gives a continuous spectrum with λₘᵢₙ = hc/(eU)", "Characteristic radiation gives the line spectrum of the anode material", "Efficiency ≈ kZU ≈ 1 %: the rest of the energy heats the anode"],
        ru: ["Рентгеновская трубка: электроны с катода резко тормозятся на аноде", "Тормозное излучение — сплошной спектр, λₘᵢₙ = hc/(eU)", "Характеристическое излучение — линейчатый спектр вещества анода", "КПД ≈ kZU ≈ 1 %: остальная энергия нагревает анод"]
      },
      formula: "\\lambda_{\\min}=\\dfrac{hc}{eU},\\qquad \\Phi=kIU^{2}Z",
      anim: "bio_xspec",
      narration: {
        uz: "Rentgen trubkasida katoddan chiqqan elektronlar yuqori kuchlanish bilan tezlashtiriladi va volfram anodga urilib keskin tormozlanadi. Bunda uzluksiz spektrli tormozli nurlanish hosil bo‘ladi; uning qisqa to‘lqinli chegarasi faqat kuchlanishga bog‘liq. Kuchlanish yetarli bo‘lsa, anod atomlarining ichki qobiqlari uyg‘onib, chiziqli xarakteristik spektr ham paydo bo‘ladi.",
        en: "In an X-ray tube electrons emitted by the cathode are accelerated by a high voltage and sharply braked on striking the tungsten anode. This produces bremsstrahlung with a continuous spectrum whose short-wavelength limit depends only on the voltage. If the voltage is high enough, inner shells of the anode atoms are excited and a characteristic line spectrum appears as well.",
        ru: "В рентгеновской трубке электроны, испущенные катодом, ускоряются высоким напряжением и резко тормозятся при ударе о вольфрамовый анод. Возникает тормозное излучение со сплошным спектром, коротковолновая граница которого зависит только от напряжения. При достаточном напряжении возбуждаются внутренние оболочки атомов анода, и появляется также линейчатый характеристический спектр."
      }
    },
    {
      title: { uz: "Rentgen nurlarining susayishi va kontrast", en: "X-ray attenuation and contrast", ru: "Ослабление рентгеновских лучей и контраст" },
      points: {
        uz: ["I = I₀e^(−μx); fotoeffekt uchun μₘ ∝ λ³Z³", "Suyak (Ca, Z = 20) yumshoq to‘qimadan (Z_ef ≈ 7) ancha kuchli yutadi", "Kontrast moddalar: BaSO₄ (oshqozon-ichak), yod preparatlari (tomirlar)", "Yumshoq nurlar teri dozasini oshiradi — filtr qo‘yiladi"],
        en: ["I = I₀e^(−μx); for the photoelectric effect μₘ ∝ λ³Z³", "Bone (Ca, Z = 20) absorbs far more than soft tissue (Z_eff ≈ 7)", "Contrast agents: BaSO₄ for the gut, iodine compounds for vessels", "Soft rays only raise the skin dose, so a filter is used"],
        ru: ["I = I₀e^(−μx); для фотоэффекта μₘ ∝ λ³Z³", "Кость (Ca, Z = 20) поглощает гораздо сильнее мягкой ткани (Z_эф ≈ 7)", "Контрастные вещества: BaSO₄ (ЖКТ), препараты йода (сосуды)", "Мягкие лучи лишь повышают дозу на кожу — ставят фильтр"]
      },
      formula: "I=I_0\\,e^{-\\mu x},\\qquad \\mu_m=k\\,\\lambda^{3}Z^{3}",
      narration: {
        uz: "Rentgen tasviri turli to‘qimalarning nurni turlicha susaytirishiga asoslangan. Tibbiy diagnostik energiyalarda fotoeffekt muhim bo‘lib, massaviy susayish koeffitsiyenti atom raqamining kubiga proporsional; shu sababli kalsiyga boy suyak yumshoq to‘qimalardan ancha yorqin ko‘rinadi. Bir-biridan kam farq qiladigan yumshoq to‘qimalarni ajratish uchun bariy yoki yod asosidagi kontrast moddalar qo‘llaniladi.",
        en: "An X-ray image is based on different tissues attenuating the beam differently. At diagnostic energies the photoelectric effect is important, and the mass attenuation coefficient is proportional to the cube of the atomic number; so calcium-rich bone stands out clearly from soft tissue. To distinguish soft tissues that differ little, contrast agents based on barium or iodine are used.",
        ru: "Рентгеновское изображение основано на том, что разные ткани по-разному ослабляют пучок. При диагностических энергиях важен фотоэффект, и массовый коэффициент ослабления пропорционален кубу атомного номера; поэтому богатая кальцием кость хорошо видна на фоне мягких тканей. Для различения мало отличающихся мягких тканей применяют контрастные вещества на основе бария или йода."
      }
    },
    {
      title: { uz: "Kompyuter tomografiya", en: "Computed tomography", ru: "Компьютерная томография" },
      points: {
        uz: ["Trubka va detektorlar bemor atrofida aylanadi — yuzlab proyeksiyalar", "Kompyuter teskari proyeksiyalash orqali kesim tasvirini tiklaydi", "Xaunsfild shkalasi: havo −1000, yog‘ ≈ −100, suv 0, yumshoq to‘qima +20…+60, suyak +400…+1000 va undan ko‘p", "Afzallik: qatlamlar ustma-ust tushmaydi; kamchilik: doza nisbatan katta"],
        en: ["The tube and detectors rotate around the patient, taking hundreds of projections", "A computer reconstructs the slice by back projection", "Hounsfield scale: air −1000, fat ≈ −100, water 0, soft tissue +20…+60, bone +400…+1000 and above", "Advantage: no overlapping structures; drawback: relatively high dose"],
        ru: ["Трубка и детекторы вращаются вокруг пациента — сотни проекций", "Компьютер восстанавливает изображение среза обратным проецированием", "Шкала Хаунсфилда: воздух −1000, жир ≈ −100, вода 0, мягкие ткани +20…+60, кость +400…+1000 и выше", "Достоинство: структуры не накладываются; недостаток: сравнительно большая доза"]
      },
      formula: "HU=1000\\cdot\\dfrac{\\mu-\\mu_{w}}{\\mu_{w}}",
      anim: "bio_ct",
      narration: {
        uz: "Oddiy rentgenogrammada barcha to‘qimalarning soyasi bir tekislikka ustma-ust tushadi. Kompyuter tomografiyada esa nur manbai va detektorlar bemor atrofida aylanib, turli burchaklardan yuzlab proyeksiyalar oladi va kompyuter ulardan yupqa kesimning tasvirini tiklaydi. Har bir piksel Xaunsfild birliklarida ifodalanadi: suv nol, havo minus ming, zich suyak esa bir necha yuzdan ortiq.",
        en: "On a plain radiograph the shadows of all tissues overlap in one plane. In computed tomography the source and detectors rotate around the patient, record hundreds of projections from different angles, and a computer reconstructs an image of a thin slice from them. Each pixel is expressed in Hounsfield units: water is zero, air is minus one thousand, and dense bone is several hundred or more.",
        ru: "На обычной рентгенограмме тени всех тканей накладываются в одной плоскости. В компьютерной томографии источник и детекторы вращаются вокруг пациента, регистрируют сотни проекций под разными углами, и компьютер восстанавливает по ним изображение тонкого среза. Каждый пиксель выражается в единицах Хаунсфилда: вода — ноль, воздух — минус тысяча, плотная кость — несколько сотен и больше."
      }
    },
    {
      title: { uz: "Ultratovush tasviri", en: "Ultrasound imaging", ru: "Ультразвуковая визуализация" },
      points: {
        uz: ["Exo-impuls usuli: d = vt/2, B-rejimda real vaqtli kesim", "Bo‘ylama ajrata olish ≈ impuls uzunligi (bir necha λ)", "Dopler va rangli dopler — qon oqimi tezligi va yo‘nalishi", "Ionlashtiruvchi nurlanish yo‘q — homiladorlikda xavfsiz; havo va suyak orqali yomon ko‘rinadi"],
        en: ["Pulse-echo method: d = vt/2, real-time cross-sections in B-mode", "Axial resolution ≈ pulse length (a few λ)", "Doppler and colour Doppler show blood velocity and direction", "No ionising radiation, safe in pregnancy; poor imaging through air and bone"],
        ru: ["Эхоимпульсный метод: d = vt/2, срез в реальном времени в В-режиме", "Продольное разрешение ≈ длине импульса (несколько λ)", "Допплер и цветной допплер — скорость и направление кровотока", "Нет ионизирующего излучения — безопасно при беременности; плохо видно через воздух и кость"]
      },
      formula: "d=\\dfrac{vt}{2},\\qquad \\lambda=\\dfrac{v}{\\nu}",
      narration: {
        uz: "Ultratovush tekshiruvi exolokatsiya tamoyilida ishlaydi va tasvirni real vaqtda beradi, shuning uchun yurak harakati yoki homilani kuzatish mumkin. Uning eng katta afzalligi — ionlashtiruvchi nurlanish yo‘qligi va arzonligi. Cheklovi esa shundaki, havo va suyak ultratovushni deyarli to‘liq qaytaradi, shuning uchun o‘pka va bosh miyani bu usulda ko‘rish qiyin.",
        en: "Ultrasound examination works on the echolocation principle and gives images in real time, so heart motion or a foetus can be watched. Its greatest advantages are the absence of ionising radiation and its low cost. Its limitation is that air and bone reflect ultrasound almost completely, so the lungs and brain are hard to image this way.",
        ru: "Ультразвуковое исследование работает на принципе эхолокации и даёт изображение в реальном времени, поэтому можно наблюдать работу сердца или плод. Его главные достоинства — отсутствие ионизирующего излучения и дешевизна. Ограничение в том, что воздух и кость почти полностью отражают ультразвук, поэтому лёгкие и головной мозг этим методом увидеть трудно."
      }
    },
    {
      title: { uz: "MRT asoslari: yadro magnit rezonansi", en: "MRI basics: nuclear magnetic resonance", ru: "Основы МРТ: ядерный магнитный резонанс" },
      points: {
        uz: ["Vodorod yadrosi (proton) magnit momentiga ega", "B₀ maydonda (1,5–3 T) spinlar Larmor chastotasi bilan pretsessiyalanadi: ω₀ = γB₀", "Larmor chastotasidagi radioimpuls spinlarni og‘diradi — rezonans", "Impuls o‘chgach signal: T1 (bo‘ylama) va T2 (ko‘ndalang) relaksatsiya"],
        en: ["The hydrogen nucleus (proton) has a magnetic moment", "In a field B₀ (1.5–3 T) spins precess at the Larmor frequency ω₀ = γB₀", "A radio pulse at the Larmor frequency tips the spins: resonance", "After the pulse the signal decays: T1 (longitudinal) and T2 (transverse) relaxation"],
        ru: ["Ядро водорода (протон) обладает магнитным моментом", "В поле B₀ (1,5–3 Тл) спины прецессируют с ларморовой частотой ω₀ = γB₀", "Радиоимпульс на ларморовой частоте отклоняет спины — резонанс", "После импульса сигнал затухает: релаксация T1 (продольная) и T2 (поперечная)"]
      },
      formula: "\\omega_0=\\gamma B_0,\\qquad \\nu_0=42{,}58\\ \\tfrac{\\text{MHz}}{\\text{T}}\\cdot B_0",
      anim: "bio_larmor",
      narration: {
        uz: "Organizmda suv va yog‘ tarkibida vodorod juda ko‘p, uning yadrosi esa kichik magnit kabi o‘zini tutadi. Kuchli magnit maydonda proton spinlari maydon atrofida Larmor chastotasi bilan pretsessiyalanadi; bir yarim teslada bu chastota taxminan oltmish to‘rt megagers. Shu chastotali radioimpuls spinlarni og‘diradi, impuls o‘chgach ular qaytib, radiosignal chiqaradi va bu signal T1 hamda T2 vaqtlari bilan so‘nadi.",
        en: "The body contains a great deal of hydrogen in water and fat, and its nucleus behaves like a tiny magnet. In a strong magnetic field the proton spins precess around the field at the Larmor frequency; at one and a half tesla this is about sixty-four megahertz. A radio pulse at this frequency tips the spins; after the pulse they relax back and emit a radio signal that decays with times T1 and T2.",
        ru: "В организме много водорода в составе воды и жира, а его ядро ведёт себя как маленький магнит. В сильном магнитном поле спины протонов прецессируют вокруг поля с ларморовой частотой; при полутора теслах она около шестидесяти четырёх мегагерц. Радиоимпульс на этой частоте отклоняет спины; после импульса они возвращаются и излучают радиосигнал, затухающий с временами T1 и T2."
      }
    },
    {
      title: { uz: "MRT tasvir kontrasti va xavfsizlik", en: "MRI contrast and safety", ru: "Контраст в МРТ и безопасность" },
      points: {
        uz: ["T1 va T2 to‘qimalarda turlicha — yumshoq to‘qimalarning yuqori kontrasti", "T2-tasvirda suyuqlik (shish, likvor) yorqin; T1 da yog‘ yorqin", "Gradiyent maydonlar ω(x) = γ(B₀ + Gx) — joylashuvni kodlaydi", "Ionlashtirmaydi; qarshi ko‘rsatma: ferromagnit implantlar, ayrim kardiostimulyatorlar"],
        en: ["T1 and T2 differ between tissues, giving high soft-tissue contrast", "On T2 images fluid (oedema, CSF) is bright; on T1 fat is bright", "Gradient fields ω(x) = γ(B₀ + Gx) encode position", "No ionisation; contraindications: ferromagnetic implants, some pacemakers"],
        ru: ["T1 и T2 различны для тканей — высокий контраст мягких тканей", "На T2-изображении жидкость (отёк, ликвор) яркая; на T1 яркий жир", "Градиентные поля ω(x) = γ(B₀ + Gx) кодируют положение", "Не ионизирует; противопоказания: ферромагнитные импланты, некоторые кардиостимуляторы"]
      },
      formula: "\\omega(x)=\\gamma\\,(B_0+G_x x)",
      narration: {
        uz: "Turli to‘qimalarda relaksatsiya vaqtlari turlicha bo‘lgani uchun MRT yumshoq to‘qimalarni — bosh miya, orqa miya, bo‘g‘imlarni — juda yaxshi farqlaydi. Joylashuvni aniqlash uchun asosiy maydonga gradiyent maydon qo‘shiladi: shunda Larmor chastotasi koordinataga bog‘liq bo‘ladi va signal qayerdan kelgani ma’lum bo‘ladi. MRT ionlashtirmaydi, ammo kuchli maydon tufayli metall buyumlar va ayrim implantlar xavf tug‘diradi.",
        en: "Because relaxation times differ between tissues, MRI distinguishes soft tissues such as brain, spinal cord and joints extremely well. To localise the signal a gradient field is added to the main field, so the Larmor frequency depends on position and we know where the signal came from. MRI does not ionise, but because of the strong field metal objects and some implants are dangerous.",
        ru: "Поскольку времена релаксации разных тканей различны, МРТ прекрасно различает мягкие ткани — головной и спинной мозг, суставы. Для определения положения к основному полю добавляют градиентное, тогда ларморова частота зависит от координаты и известно, откуда пришёл сигнал. МРТ не ионизирует, но из-за сильного поля опасны металлические предметы и некоторые импланты."
      }
    },
    {
      title: { uz: "Radionuklid vizualizatsiya: SPEKT va PET", en: "Radionuclide imaging: SPECT and PET", ru: "Радионуклидная визуализация: ОФЭКТ и ПЭТ" },
      points: {
        uz: ["Gamma-kamera: kollimator + ssintillyator — radiofarmpreparat taqsimoti", "SPEKT: aylanuvchi gamma-kamera — kesim tasvirlari", "PET: β⁺ → e⁺ + e⁻ annigilyatsiyasi → 2 ta 511 keV foton qarama-qarshi yo‘nalishda", "Mos keluvchi qayd — manba ikki detektorni tutashtiruvchi chiziqda yotadi"],
        en: ["Gamma camera: collimator + scintillator show where a radiopharmaceutical collects", "SPECT: a rotating gamma camera produces cross-sections", "PET: β⁺ annihilation e⁺ + e⁻ gives two 511 keV photons in opposite directions", "Coincidence detection: the source lies on the line joining the two detectors"],
        ru: ["Гамма-камера: коллиматор + сцинтиллятор — распределение радиофармпрепарата", "ОФЭКТ: вращающаяся гамма-камера даёт изображения срезов", "ПЭТ: аннигиляция e⁺ + e⁻ после β⁺ → два фотона 511 кэВ в противоположных направлениях", "Регистрация совпадений — источник лежит на линии, соединяющей два детектора"]
      },
      formula: "e^{+}+e^{-}\\to 2\\gamma,\\qquad E_{\\gamma}=m_ec^{2}=511\\ \\text{keV}",
      anim: "bio_pet",
      narration: {
        uz: "Radionuklid usullar organning shaklini emas, balki funksiyasini — qon bilan ta’minlanishi va metabolizmini ko‘rsatadi. PETda pozitron chiqaruvchi izotop, masalan ftor-o‘n sakkiz bilan belgilangan glyukoza yuboriladi; pozitron elektron bilan annigilyatsiyalanib, qarama-qarshi tomonga ikki gamma-kvant chiqaradi. Ikkala detektor bir vaqtda signal olganda manba ularni tutashtiruvchi chiziqda ekani aniqlanadi.",
        en: "Radionuclide methods show not the shape of an organ but its function: blood supply and metabolism. In PET a positron-emitting isotope is injected, for example glucose labelled with fluorine-18; the positron annihilates with an electron and emits two gamma photons in opposite directions. When two detectors fire at the same time, the source is known to lie on the line joining them.",
        ru: "Радионуклидные методы показывают не форму органа, а его функцию — кровоснабжение и обмен веществ. При ПЭТ вводят изотоп, испускающий позитроны, например глюкозу, меченную фтором-18; позитрон аннигилирует с электроном, испуская два гамма-кванта в противоположных направлениях. Когда два детектора срабатывают одновременно, источник лежит на соединяющей их линии."
      }
    },
    {
      title: { uz: "Usullarni taqqoslash", en: "Comparing the methods", ru: "Сравнение методов" },
      points: {
        uz: ["Rentgen/KT: suyak, o‘pka, qon quyilishi; tez; ionlashtiruvchi", "UTT: yumshoq organlar, homila, yurak; real vaqt; xavfsiz, arzon", "MRT: miya, orqa miya, bo‘g‘imlar; eng yaxshi yumshoq to‘qima kontrasti; qimmat, uzoq", "PET/SPEKT: funksiya va metabolizm, o‘smalar; ajrata olish past, ko‘pincha KT bilan birga"],
        en: ["X-ray/CT: bone, lungs, haemorrhage; fast; ionising", "Ultrasound: soft organs, foetus, heart; real time; safe and cheap", "MRI: brain, spinal cord, joints; best soft-tissue contrast; costly and slow", "PET/SPECT: function and metabolism, tumours; low resolution, often combined with CT"],
        ru: ["Рентген/КТ: кости, лёгкие, кровоизлияния; быстро; ионизирующее", "УЗИ: мягкие органы, плод, сердце; реальное время; безопасно, дёшево", "МРТ: головной и спинной мозг, суставы; лучший контраст мягких тканей; дорого, долго", "ПЭТ/ОФЭКТ: функция и метаболизм, опухоли; низкое разрешение, часто вместе с КТ"]
      },
      narration: {
        uz: "Usullar bir-birini to‘ldiradi. Rentgen va KT suyaklar, o‘pka va o‘tkir qon quyilishlarini tez ko‘rsatadi, ultratovush xavfsiz va arzon bo‘lib, real vaqtda ishlaydi. MRT yumshoq to‘qimalarni eng yaxshi farqlaydi, PET va SPEKT esa organ faoliyatini ko‘rsatadi; zamonaviy apparatlarda PET va KT bitta qurilmada birlashtirilgan. Shifokor savolga va bemor holatiga qarab eng mos usulni tanlaydi.",
        en: "The methods complement each other. X-rays and CT quickly show bones, lungs and acute haemorrhage, while ultrasound is safe, cheap and works in real time. MRI distinguishes soft tissues best, and PET and SPECT reveal organ function; modern scanners combine PET and CT in one machine. The physician chooses the most suitable method according to the clinical question and the patient's condition.",
        ru: "Методы дополняют друг друга. Рентген и КТ быстро показывают кости, лёгкие и острые кровоизлияния, а ультразвук безопасен, дёшев и работает в реальном времени. МРТ лучше всего различает мягкие ткани, а ПЭТ и ОФЭКТ показывают работу органов; в современных аппаратах ПЭТ и КТ объединены в одном устройстве. Врач выбирает наиболее подходящий метод в зависимости от клинического вопроса и состояния пациента."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["Rentgen: λₘᵢₙ = hc/(eU), I = I₀e^(−μx), μₘ ∝ λ³Z³", "KT: Xaunsfild birliklari HU", "UTT: d = vt/2, Dopler", "MRT: ω₀ = γB₀, T1/T2; PET: 2 × 511 keV"],
        en: ["X-rays: λₘᵢₙ = hc/(eU), I = I₀e^(−μx), μₘ ∝ λ³Z³", "CT: Hounsfield units HU", "Ultrasound: d = vt/2, Doppler", "MRI: ω₀ = γB₀, T1/T2; PET: 2 × 511 keV"],
        ru: ["Рентген: λₘᵢₙ = hc/(eU), I = I₀e^(−μx), μₘ ∝ λ³Z³", "КТ: единицы Хаунсфилда HU", "УЗИ: d = vt/2, Доплер", "МРТ: ω₀ = γB₀, T1/T2; ПЭТ: 2 × 511 кэВ"]
      },
      narration: {
        uz: "Xulosa: zamonaviy vizualizatsiya usullari biz kurs davomida o‘rgangan fizik hodisalarga — to‘lqinlar, yutilish, rezonans va radioaktivlikka asoslangan. Har bir usulning fizikasini tushunish shifokorga tasvirni to‘g‘ri talqin qilish va bemor uchun eng xavfsiz tekshiruvni tanlash imkonini beradi. Shu bilan biofizika ma’ruzalari kursi yakunlanadi; amaliy mashg‘ulotlar va laboratoriya ishlarida bilimlarni mustahkamlaymiz.",
        en: "In summary: modern imaging methods rest on the physical phenomena we studied in this course: waves, absorption, resonance and radioactivity. Understanding the physics of each method helps a physician interpret images correctly and choose the safest examination for the patient. This completes the biophysics lecture course; we will consolidate the knowledge in the practical sessions and laboratory work.",
        ru: "Итак: современные методы визуализации основаны на физических явлениях, изученных в курсе, — волнах, поглощении, резонансе и радиоактивности. Понимание физики каждого метода помогает врачу правильно интерпретировать изображения и выбирать самое безопасное для пациента исследование. На этом курс лекций по биофизике завершён; знания закрепим на практических занятиях и в лабораторных работах."
      }
    },
  ];
  B.LECTURES.L07 = {
    title: { uz: "Zamonaviy vizualizatsiya usullari", en: "Modern imaging methods", ru: "Современные методы визуализации" },
    slides: sl,
  };
})(window.BIO);
