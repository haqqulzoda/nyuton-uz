/* Biofizika — 5-ma'ruza: Optika va yorug'likning xossalari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* yorug‘lik tolasi: to‘la ichki qaytish */
  A.bio_fiber = (g, t, C) => {
    panel(g, C);
    const y0 = 150, y1 = 250, x0 = 40, x1 = 520;
    g.fillStyle = C.dark ? "#22406a" : "#d6e7ff"; g.fillRect(x0, y0 - 18, x1 - x0, y1 - y0 + 36);
    g.fillStyle = C.dark ? "#2f5c94" : "#a9cbff"; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    tx(g, "n₁ (core)", x0 + 6, y0 + 20, { size: 12.5, weight: 700 }); tx(g, "n₂ < n₁ (cladding)", x0 + 6, y0 - 4, { size: 12.5, weight: 700, color: C.muted });
    const ang = 0.72, pts = [[x0, 200]]; let x = x0, y = 200, dir = -1;
    while (x < x1) { const yt = dir < 0 ? y0 : y1, dx = Math.abs(yt - y) / Math.tan(ang); x = Math.min(x1, x + dx); y = x === x1 ? y + dir * Math.tan(ang) * (x1 - pts[pts.length - 1][0]) : yt; pts.push([x, y]); dir = -dir; }
    const L = cyc(t, 2.5) * 900; let acc = 0; const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + d < L) { out.push(pts[i]); acc += d; } else { const q = (L - acc) / d; out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * q, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * q]); break; } }
    line(g, pts, "rgba(230,60,40,.25)", 2); line(g, out, "#e53935", 3);
    tx(g, "sin αₖᵣ = n₂ / n₁", 60, 330, { size: 17, weight: 700, fam: "mono" });
    tx(g, "α > αₖᵣ ⇒ R = 100 %", 60, 360, { size: 15, weight: 700, fam: "mono", color: C.signal });
  };

  /* ko‘z: normal, miopiya, gipermetropiya va ularni tuzatish */
  A.bio_eye = (g, t, C) => {
    panel(g, C);
    const ph = Math.floor(t / 3) % 4;
    const cx = 330, cy = 210, R = 110;
    g.fillStyle = C.dark ? "#2a2f3c" : "#fafafa"; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#cfe3ff"; g.beginPath(); g.ellipse(cx - R + 34, cy, 14, 44, 0, 0, TAU); g.fill(); g.strokeStyle = C.accent; g.stroke();
    g.strokeStyle = C.bad; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R - 3, -0.9, 0.9); g.stroke();
    const retina = cx + R - 3;
    const focus = [retina, retina - 40, retina + 46, retina][ph];
    // ko‘zoynak
    const lensX = cx - R + 34;
    const corr = ph === 3;
    for (let k = -2; k <= 2; k++) {
      const y = cy + k * 18;
      const fx = corr ? retina : focus;
      line(g, [[40, y], [lensX, y]], "#e53935", 1.8);
      const ex = Math.min(fx, retina), ey = cy + (y - cy) * (1 - (ex - lensX) / (fx - lensX));
      line(g, [[lensX, y], [ex, ey]], "#e53935", 1.8);
      if (fx < retina) line(g, [[fx, cy], [retina, cy - (y - cy) * (retina - fx) / (fx - lensX)]], "#e53935", 1.8);
    }
    if (corr) { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(130, cy - 60); g.quadraticCurveTo(118, cy, 130, cy + 60); g.moveTo(150, cy - 60); g.quadraticCurveTo(162, cy, 150, cy + 60); g.stroke(); }
    const lab = [{ uz: "normal ko‘z: tasvir to‘r pardada", en: "normal eye: image on the retina", ru: "нормальный глаз: изображение на сетчатке" },
      { uz: "miopiya: fokus to‘r parda oldida → sochuvchi linza (D < 0)", en: "myopia: focus in front of the retina → diverging lens (D < 0)", ru: "миопия: фокус перед сетчаткой → рассеивающая линза (D < 0)" },
      { uz: "gipermetropiya: fokus to‘r parda ortida → yig‘uvchi linza (D > 0)", en: "hyperopia: focus behind the retina → converging lens (D > 0)", ru: "гиперметропия: фокус за сетчаткой → собирающая линза (D > 0)" },
      { uz: "tuzatilgan: linza nurlarni to‘r pardaga yig‘adi", en: "corrected: the lens brings rays onto the retina", ru: "исправлено: линза собирает лучи на сетчатке" }][ph];
    tx(g, APP.T(lab), 40, 370, { size: 14, weight: 700 });
    tx(g, "D = 1/f", 40, 60, { size: 17, weight: 700, fam: "mono" }); tx(g, APP.T({ uz: "ko‘z: D ≈ 58–60 dptr", en: "eye: D ≈ 58–60 D", ru: "глаз: D ≈ 58–60 дптр" }), 160, 60, { size: 15, fam: "mono", color: C.muted });
  };

  /* Buger–Lambert–Ber qonuni: kyuvetada yutilish */
  A.bio_beer = (g, t, C) => {
    panel(g, C);
    const x0 = 160, x1 = 380, y = 170;
    const c = 0.4 + 0.6 * (0.5 - 0.5 * Math.cos(TAU * cyc(t, 6)));
    g.fillStyle = `rgba(200,40,60,${0.15 + 0.5 * c})`; g.fillRect(x0, y - 60, x1 - x0, 120);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y - 60, x1 - x0, 120);
    const k = 2.2 * c;
    for (let i = 0; i < 40; i++) { const x = 40 + i * 12; const I = x < x0 ? 1 : x < x1 ? Math.exp(-k * (x - x0) / (x1 - x0)) : Math.exp(-k); g.fillStyle = `rgba(255,214,64,${I})`; g.fillRect(x, y - 14, 10, 28); }
    tx(g, "I₀", 50, y - 24, { size: 16, weight: 700 }); tx(g, "I", 470, y - 24, { size: 16, weight: 700 }); tx(g, "l", (x0 + x1) / 2, y + 82, { size: 16, weight: 700, align: "center" });
    line(g, [[x0, y + 70], [x1, y + 70]], C.ink, 1.2);
    const ox = 80, oy = 370, gw = 400, gh = 90;
    line(g, [[ox, oy], [ox + gw, oy]], C.ink, 1.2); line(g, [[ox, oy], [ox, oy - gh]], C.ink, 1.2);
    const pts = []; for (let i = 0; i <= 50; i++) pts.push([ox + i / 50 * gw, oy - Math.exp(-k * i / 50) * gh]); line(g, pts, C.signal, 2.4);
    tx(g, "I = I₀·10^(−εcl)", 330, 270, { size: 15, weight: 700, fam: "mono" });
    tx(g, "D = lg(I₀/I) = " + APP.fmt(k / Math.LN10, 2), 330, 296, { size: 15, weight: 700, fam: "mono", color: C.accent });
  };

  /* qutblanish: Malyus qonuni */
  A.bio_malus = (g, t, C) => {
    panel(g, C);
    const phi = (t * 0.6) % TAU, I = Math.cos(phi) ** 2;
    const disk = (x, a, lab) => { g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.ellipse(x, 190, 26, 80, 0, 0, TAU); g.stroke(); line(g, [[x - 20 * Math.sin(a) * 0.3, 190 - 70 * Math.cos(a)], [x + 20 * Math.sin(a) * 0.3, 190 + 70 * Math.cos(a)]], C.accent, 3); tx(g, lab, x, 300, { size: 14, weight: 700, align: "center" }); };
    for (let x = 40; x < 170; x += 10) { const a = x * 0.7; line(g, [[x, 190 - 26 * Math.cos(a)], [x, 190 + 26 * Math.cos(a)]], "#f2b705", 1.6); }
    disk(180, 0, "P");
    for (let x = 210; x < 330; x += 8) line(g, [[x, 190 - 30 * Math.sin(x * 0.2 - t * 6)], [x, 190]], "#f2b705", 2);
    disk(340, phi, "A");
    for (let x = 370; x < 520; x += 8) line(g, [[x, 190 - 30 * Math.sqrt(I) * Math.sin(x * 0.2 - t * 6)], [x, 190]], "#f2b705", 2);
    tx(g, "I = I₀ cos²φ", 60, 360, { size: 17, weight: 700, fam: "mono" });
    tx(g, "φ = " + Math.round(phi * 180 / PI) + "°,  I/I₀ = " + APP.fmt(I, 2), 300, 360, { size: 15, fam: "mono", color: C.accent, weight: 700 });
  };

  const sl = [
    {
      title: { uz: "Yorug‘lik tabiati", en: "The nature of light", ru: "Природа света" },
      points: {
        uz: ["Yorug‘lik — elektromagnit to‘lqin: ko‘rinadigan soha 380–760 nm", "To‘lqin xossalari: interferensiya, difraksiya, qutblanish", "Korpuskulyar xossalar: foton energiyasi E = hν", "Tibbiyotda: UB (davolash, sterilizatsiya), ko‘rinadigan, IQ (isitish, termografiya)"],
        en: ["Light is an electromagnetic wave; the visible range is 380–760 nm", "Wave properties: interference, diffraction, polarisation", "Particle properties: photon energy E = hν", "In medicine: UV (therapy, sterilisation), visible, IR (heating, thermography)"],
        ru: ["Свет — электромагнитная волна; видимая область 380–760 нм", "Волновые свойства: интерференция, дифракция, поляризация", "Корпускулярные свойства: энергия фотона E = hν", "В медицине: УФ (лечение, стерилизация), видимый, ИК (прогревание, термография)"]
      },
      formula: "c=\\lambda\\nu,\\qquad E=h\\nu=\\dfrac{hc}{\\lambda}",
      narration: {
        uz: "Yorug‘lik elektromagnit to‘lqin bo‘lib, ko‘z uch yuz sakson nanometrdan yetti yuz oltmish nanometrgacha bo‘lgan to‘lqin uzunliklarini sezadi. Interferensiya, difraksiya va qutblanish uning to‘lqin tabiatini, fotoeffekt esa kvant tabiatini ko‘rsatadi: yorug‘lik energiyasi fotonlar bilan tashiladi. Tibbiyotda ultrabinafsha, ko‘rinadigan va infraqizil nurlanishning har biri o‘z vazifasiga ega.",
        en: "Light is an electromagnetic wave, and the eye senses wavelengths from three hundred and eighty to seven hundred and sixty nanometres. Interference, diffraction and polarisation show its wave nature, while the photoelectric effect shows its quantum nature: light energy is carried by photons. In medicine ultraviolet, visible and infrared radiation each have their own uses.",
        ru: "Свет — электромагнитная волна; глаз воспринимает длины волн от трёхсот восьмидесяти до семисот шестидесяти нанометров. Интерференция, дифракция и поляризация показывают его волновую природу, а фотоэффект — квантовую: энергия света переносится фотонами. В медицине ультрафиолетовое, видимое и инфракрасное излучение имеют свои применения."
      }
    },
    {
      title: { uz: "Qaytish va sinish qonunlari", en: "Laws of reflection and refraction", ru: "Законы отражения и преломления" },
      points: {
        uz: ["Qaytish: tushish burchagi = qaytish burchagi", "Snell qonuni: n₁ sinα = n₂ sinβ", "Sindirish ko‘rsatkichi n = c/v: suv 1,33, shox parda 1,376, gavhar ≈ 1,41", "Refraktometriya: qon zardobidagi oqsil miqdorini aniqlash"],
        en: ["Reflection: angle of incidence = angle of reflection", "Snell's law: n₁ sinα = n₂ sinβ", "Refractive index n = c/v: water 1.33, cornea 1.376, lens ≈ 1.41", "Refractometry measures protein content in blood serum"],
        ru: ["Отражение: угол падения равен углу отражения", "Закон Снеллиуса: n₁ sinα = n₂ sinβ", "Показатель преломления n = c/v: вода 1,33, роговица 1,376, хрусталик ≈ 1,41", "Рефрактометрия: определение белка в сыворотке крови"]
      },
      formula: "n_1\\sin\\alpha=n_2\\sin\\beta,\\qquad n=\\dfrac{c}{v}",
      narration: {
        uz: "Ikki muhit chegarasiga tushgan yorug‘likning bir qismi qaytadi, bir qismi esa sinib ikkinchi muhitga o‘tadi. Sinish Snell qonuniga bo‘ysunadi: tushish burchagi sinusining birinchi muhit sindirish ko‘rsatkichiga ko‘paytmasi saqlanadi. Ko‘zning shox pardasi va gavhari aynan sinish hisobiga tasvir hosil qiladi, refraktometrlar esa eritmalar konsentratsiyasini sindirish ko‘rsatkichi bo‘yicha aniqlaydi.",
        en: "When light hits the boundary between two media, part of it is reflected and part is refracted into the second medium. Refraction obeys Snell's law: the product of refractive index and the sine of the angle is conserved. The cornea and lens of the eye form images by refraction, and refractometers determine solution concentrations from the refractive index.",
        ru: "На границе двух сред часть света отражается, а часть преломляется и проходит во вторую среду. Преломление подчиняется закону Снеллиуса: произведение показателя преломления на синус угла сохраняется. Роговица и хрусталик глаза создают изображение именно за счёт преломления, а рефрактометры определяют концентрацию растворов по показателю преломления."
      }
    },
    {
      title: { uz: "To‘la ichki qaytish va endoskopiya", en: "Total internal reflection and endoscopy", ru: "Полное внутреннее отражение и эндоскопия" },
      points: {
        uz: ["Optik zichroq muhitdan siyrakroqqa o‘tishda: sin αₖᵣ = n₂/n₁", "α > αₖᵣ bo‘lsa, yorug‘lik to‘liq qaytadi", "Yorug‘lik tolasi: yadro n₁ > qobiq n₂", "Endoskop: yorug‘lik va tasvir tolalar to‘plami orqali uzatiladi"],
        en: ["Going from an optically denser to a less dense medium: sin α_cr = n₂/n₁", "If α > α_cr, light is totally reflected", "Optical fibre: core n₁ > cladding n₂", "Endoscope: light and image travel through fibre bundles"],
        ru: ["При переходе из оптически более плотной среды в менее плотную: sin αпр = n₂/n₁", "Если α > αпр, свет полностью отражается", "Световод: сердцевина n₁ > оболочка n₂", "Эндоскоп: свет и изображение передаются по пучкам волокон"]
      },
      formula: "\\sin\\alpha_{kr}=\\dfrac{n_2}{n_1}",
      anim: "bio_fiber",
      narration: {
        uz: "Yorug‘lik optik zichroq muhitdan siyrakroq muhitga o‘tganda tushish burchagi chegaraviy qiymatdan katta bo‘lsa, u ikkinchi muhitga umuman o‘tmay to‘liq qaytadi. Yorug‘lik tolasida nur yadro va qobiq chegarasidan qayta-qayta qaytib, deyarli yo‘qotishsiz uzoq masofaga boradi. Endoskoplar shu hodisa yordamida ichki organlarni yoritadi va ularning tasvirini uzatadi.",
        en: "When light passes from an optically denser medium into a less dense one at an angle larger than the critical angle, it does not enter the second medium at all and is totally reflected. In an optical fibre the ray reflects again and again from the core–cladding boundary and travels a long way with almost no loss. Endoscopes use this to light up internal organs and transmit their images.",
        ru: "Если свет переходит из оптически более плотной среды в менее плотную под углом больше предельного, он совсем не проходит во вторую среду и полностью отражается. В световоде луч многократно отражается от границы сердцевины и оболочки и проходит большое расстояние почти без потерь. Эндоскопы с помощью этого явления освещают внутренние органы и передают их изображение."
      }
    },
    {
      title: { uz: "Yupqa linzalar", en: "Thin lenses", ru: "Тонкие линзы" },
      points: {
        uz: ["Linza formulasi: 1/d + 1/f = 1/F", "Optik kuch D = 1/F, dioptriya (dptr = m⁻¹)", "Yig‘uvchi linza D > 0, sochuvchi D < 0", "Yaqin turgan linzalar: D = D₁ + D₂"],
        en: ["Lens formula: 1/d + 1/f = 1/F", "Optical power D = 1/F in dioptres (m⁻¹)", "Converging lens D > 0, diverging lens D < 0", "Lenses in contact: D = D₁ + D₂"],
        ru: ["Формула линзы: 1/d + 1/f = 1/F", "Оптическая сила D = 1/F, диоптрия (дптр = м⁻¹)", "Собирающая линза D > 0, рассеивающая D < 0", "Сложенные линзы: D = D₁ + D₂"]
      },
      formula: "\\dfrac{1}{d}+\\dfrac{1}{f}=\\dfrac{1}{F}=D,\\qquad \\Gamma=\\dfrac{f}{d}",
      narration: {
        uz: "Yupqa linza buyumdan chiqqan nurlarni sindirib, tasvir hosil qiladi; buyum va tasvir masofalari linza formulasi bilan bog‘langan. Linzaning sindirish qobiliyati optik kuch bilan o‘lchanadi: u fokus masofasiga teskari va dioptriyalarda ifodalanadi. Ko‘zoynak retseptidagi minus yoki plyus belgisi linzaning sochuvchi yoki yig‘uvchi ekanini bildiradi.",
        en: "A thin lens refracts rays from an object and forms an image; the object and image distances are linked by the lens formula. The refracting ability of a lens is measured by its optical power, the reciprocal of the focal length, expressed in dioptres. The minus or plus sign in a spectacle prescription tells whether the lens is diverging or converging.",
        ru: "Тонкая линза преломляет лучи от предмета и создаёт изображение; расстояния до предмета и изображения связаны формулой линзы. Преломляющая способность линзы измеряется оптической силой — величиной, обратной фокусному расстоянию, в диоптриях. Знак минус или плюс в рецепте очков показывает, рассеивающая это линза или собирающая."
      }
    },
    {
      title: { uz: "Ko‘zning optik sistemasi", en: "The optical system of the eye", ru: "Оптическая система глаза" },
      points: {
        uz: ["Shox parda ≈ 43 dptr, gavhar ≈ 19–33 dptr, jami ≈ 58–60 dptr", "To‘r pardada haqiqiy, kichraytirilgan, teskari tasvir", "Akkomodatsiya — gavhar egriligining o‘zgarishi", "Eng yaxshi ko‘rish masofasi ≈ 25 cm; yaqin nuqta yosh bilan uzoqlashadi"],
        en: ["Cornea ≈ 43 D, lens ≈ 19–33 D, total ≈ 58–60 D", "The retina receives a real, reduced, inverted image", "Accommodation is the change in lens curvature", "Distance of best vision ≈ 25 cm; the near point recedes with age"],
        ru: ["Роговица ≈ 43 дптр, хрусталик ≈ 19–33 дптр, всего ≈ 58–60 дптр", "На сетчатке действительное, уменьшенное, перевёрнутое изображение", "Аккомодация — изменение кривизны хрусталика", "Расстояние наилучшего зрения ≈ 25 см; ближняя точка с возрастом удаляется"]
      },
      anim: "bio_eye",
      narration: {
        uz: "Ko‘z murakkab optik sistema bo‘lib, yorug‘likni asosan shox parda, so‘ng gavhar sindiradi; umumiy optik kuch taxminan oltmish dioptriya. To‘r pardada buyumning haqiqiy, kichraytirilgan va teskari tasviri hosil bo‘ladi. Yaqindagi buyumga qaraganda kiprik mushaklari gavharni bo‘rttiradi va optik kuch ortadi — bu akkomodatsiya.",
        en: "The eye is a compound optical system in which light is refracted mainly by the cornea and then by the lens; the total optical power is about sixty dioptres. A real, reduced and inverted image forms on the retina. When we look at a near object, the ciliary muscles make the lens more convex and its power increases: this is accommodation.",
        ru: "Глаз — сложная оптическая система, в которой свет преломляется в основном роговицей, а затем хрусталиком; общая оптическая сила около шестидесяти диоптрий. На сетчатке возникает действительное, уменьшенное и перевёрнутое изображение. При взгляде на близкий предмет ресничные мышцы делают хрусталик более выпуклым, и оптическая сила растёт — это аккомодация."
      }
    },
    {
      title: { uz: "Ko‘z refraksiyasi nuqsonlari", en: "Refractive errors of the eye", ru: "Нарушения рефракции глаза" },
      points: {
        uz: ["Miopiya (yaqindan ko‘rish): fokus to‘r parda oldida — sochuvchi linza", "Gipermetropiya (uzoqdan ko‘rish): fokus to‘r parda ortida — yig‘uvchi linza", "Presbiopiya: yosh bilan akkomodatsiya kamayadi", "Astigmatizm: shox parda egriligi turli yo‘nalishda turlicha — silindrik linza"],
        en: ["Myopia (short sight): focus in front of the retina, corrected with a diverging lens", "Hyperopia (long sight): focus behind the retina, corrected with a converging lens", "Presbyopia: accommodation weakens with age", "Astigmatism: corneal curvature differs by direction, corrected with a cylindrical lens"],
        ru: ["Миопия (близорукость): фокус перед сетчаткой — рассеивающая линза", "Гиперметропия (дальнозоркость): фокус за сетчаткой — собирающая линза", "Пресбиопия: с возрастом аккомодация ослабевает", "Астигматизм: кривизна роговицы различна в разных направлениях — цилиндрическая линза"]
      },
      formula: "D=-\\dfrac{1}{d_{\\max}}",
      anim: "bio_eye",
      narration: {
        uz: "Miopiyada ko‘z juda kuchli sindiradi yoki ko‘z olmasi uzun bo‘ladi, shuning uchun uzoqdagi buyum tasviri to‘r parda oldida yig‘iladi; uni sochuvchi linza tuzatadi. Gipermetropiyada esa tasvir to‘r parda ortida bo‘ladi va yig‘uvchi linza kerak. Yosh bilan gavhar elastikligini yo‘qotadi, yaqin nuqta uzoqlashadi — bu presbiopiya bo‘lib, o‘qish uchun ko‘zoynak talab qiladi.",
        en: "In myopia the eye refracts too strongly or the eyeball is too long, so the image of a distant object forms in front of the retina; a diverging lens corrects it. In hyperopia the image lies behind the retina and a converging lens is needed. With age the lens loses elasticity and the near point recedes: this is presbyopia, which calls for reading glasses.",
        ru: "При миопии глаз преломляет слишком сильно или глазное яблоко удлинено, поэтому изображение далёкого предмета собирается перед сетчаткой; его исправляет рассеивающая линза. При гиперметропии изображение находится за сетчаткой, и нужна собирающая линза. С возрастом хрусталик теряет эластичность и ближняя точка удаляется — это пресбиопия, требующая очков для чтения."
      }
    },
    {
      title: { uz: "Mikroskop va ajrata olish chegarasi", en: "The microscope and the resolution limit", ru: "Микроскоп и предел разрешения" },
      points: {
        uz: ["Kattalashtirish Γ = Γ_ob·Γ_ok = (Δ/f_ob)·(25 cm/f_ok)", "Ajrata olish chegarasi Z = 0,61λ/(n sin u) — Abbe", "Immersion moyi (n ≈ 1,5) Z ni kamaytiradi: ≈ 0,2 µm", "Ko‘zning burchak ajrata olishi ≈ 1′ — kolbachalar orasidagi masofa bilan belgilanadi"],
        en: ["Magnification Γ = Γ_ob·Γ_oc = (Δ/f_ob)·(25 cm/f_oc)", "Resolution limit Z = 0.61λ/(n sin u) (Abbe)", "Immersion oil (n ≈ 1.5) lowers Z to ≈ 0.2 µm", "The eye resolves ≈ 1′, set by the spacing of the cones"],
        ru: ["Увеличение Γ = Γоб·Γок = (Δ/fоб)·(25 см/fок)", "Предел разрешения Z = 0,61λ/(n sin u) — Аббе", "Иммерсионное масло (n ≈ 1,5) уменьшает Z до ≈ 0,2 мкм", "Угловое разрешение глаза ≈ 1′ — определяется расстоянием между колбочками"]
      },
      formula: "Z=\\dfrac{0{,}61\\,\\lambda}{n\\sin u},\\qquad \\Gamma=\\dfrac{\\Delta}{f_{ob}}\\cdot\\dfrac{25\\ \\text{cm}}{f_{ok}}",
      narration: {
        uz: "Mikroskop ikki bosqichda kattalashtiradi: obyektiv haqiqiy kattalashgan tasvir hosil qiladi, okulyar esa uni lupa kabi yana kattalashtiradi. Ammo kattalashtirishni cheksiz oshirish ma’nosiz: difraksiya tufayli ikki nuqtani ajratish mumkin bo‘lgan eng kichik masofa to‘lqin uzunligining yarmiga yaqin. Immersion moy obyektiv aperturasini oshirib, ajrata olishni taxminan nol butun ikki mikrometrgacha yaxshilaydi.",
        en: "A microscope magnifies in two stages: the objective forms a real magnified image, and the eyepiece enlarges it further like a magnifier. Yet increasing magnification without limit is pointless: because of diffraction the smallest distance at which two points can be resolved is about half the wavelength. Immersion oil raises the aperture of the objective and improves resolution to about zero point two micrometres.",
        ru: "Микроскоп увеличивает в два этапа: объектив создаёт действительное увеличенное изображение, а окуляр увеличивает его ещё раз, как лупа. Но бесконечно наращивать увеличение бессмысленно: из-за дифракции наименьшее расстояние, на котором различимы две точки, близко к половине длины волны. Иммерсионное масло увеличивает апертуру объектива и улучшает разрешение примерно до двух десятых микрометра."
      }
    },
    {
      title: { uz: "Yorug‘lik difraksiyasi va difraksion panjara", en: "Diffraction of light and the grating", ru: "Дифракция света и дифракционная решётка" },
      points: {
        uz: ["Difraksiya — to‘lqinning to‘siqni aylanib o‘tishi", "Panjara: d sinφ = kλ, d — panjara doimiysi", "Oq yorug‘lik spektrga ajraladi — spektral tahlil", "Rentgen difraksiyasi: oqsillar va DNK tuzilishi aniqlangan"],
        en: ["Diffraction is the bending of waves around obstacles", "Grating: d sinφ = kλ, where d is the grating period", "White light splits into a spectrum, the basis of spectral analysis", "X-ray diffraction revealed the structure of proteins and DNA"],
        ru: ["Дифракция — огибание волнами препятствий", "Решётка: d sinφ = kλ, d — период решётки", "Белый свет разлагается в спектр — спектральный анализ", "Рентгеновская дифракция позволила определить строение белков и ДНК"]
      },
      formula: "d\\sin\\varphi=k\\lambda,\\qquad k=0,\\pm1,\\pm2,\\dots",
      narration: {
        uz: "Yorug‘lik o‘lchami to‘lqin uzunligiga yaqin bo‘lgan to‘siq yoki tirqishdan o‘tganda to‘g‘ri chiziqdan og‘adi — bu difraksiya. Difraksion panjarada ko‘plab tirqishlardan kelgan to‘lqinlar qo‘shilib, faqat ma’lum burchaklarda kuchayadi; shu burchakni o‘lchab, to‘lqin uzunligini aniqlaymiz. Bu amaliy mashg‘ulotlardan birining mavzusi bo‘lib, spektral asboblar ham shu tamoyilda ishlaydi.",
        en: "When light passes an obstacle or slit comparable in size to its wavelength, it deviates from a straight line: this is diffraction. In a grating the waves from many slits add up and reinforce only at certain angles; measuring that angle gives the wavelength. This is the topic of one of the practical sessions, and spectral instruments work on the same principle.",
        ru: "Когда свет проходит препятствие или щель с размером порядка длины волны, он отклоняется от прямолинейного пути — это дифракция. В дифракционной решётке волны от многих щелей складываются и усиливаются лишь под определёнными углами; измерив угол, находим длину волны. Это тема одного из практических занятий, и спектральные приборы работают на том же принципе."
      }
    },
    {
      title: { uz: "Yorug‘likning qutblanishi", en: "Polarisation of light", ru: "Поляризация света" },
      points: {
        uz: ["Qutblangan yorug‘likda E vektori bir tekislikda tebranadi", "Malyus qonuni: I = I₀cos²φ", "Bryuster qonuni: tg α_B = n — qaytgan nur to‘liq qutblanadi", "Polyarimetriya: φ = [α]·c·l — siydikdagi glyukoza miqdori"],
        en: ["In polarised light the E vector oscillates in one plane", "Malus's law: I = I₀cos²φ", "Brewster's law: tan α_B = n, the reflected ray is fully polarised", "Polarimetry: φ = [α]·c·l measures glucose in urine"],
        ru: ["В поляризованном свете вектор E колеблется в одной плоскости", "Закон Малюса: I = I₀cos²φ", "Закон Брюстера: tg αБ = n — отражённый луч полностью поляризован", "Поляриметрия: φ = [α]·c·l — содержание глюкозы в моче"]
      },
      formula: "I=I_0\\cos^{2}\\varphi,\\qquad \\varphi=[\\alpha]\\,c\\,l",
      anim: "bio_malus",
      narration: {
        uz: "Tabiiy yorug‘likda elektr maydon vektori barcha yo‘nalishlarda tebranadi, polyarizator esa faqat bitta tekislikdagi tebranishni o‘tkazadi. Ikkinchi polyarizator — analizatordan o‘tgan yorug‘lik intensivligi Malyus qonuniga ko‘ra ular orasidagi burchak kosinusi kvadratiga proporsional. Glyukoza kabi optik faol moddalar qutblanish tekisligini konsentratsiyaga proporsional burchakka buradi; polyarimetr shu orqali qand miqdorini o‘lchaydi.",
        en: "In natural light the electric field vector oscillates in all directions, while a polariser passes only vibrations in one plane. By Malus's law the intensity passing a second polariser, the analyser, is proportional to the square of the cosine of the angle between them. Optically active substances such as glucose rotate the plane of polarisation by an angle proportional to concentration; a polarimeter uses this to measure sugar content.",
        ru: "В естественном свете вектор электрического поля колеблется во всех направлениях, а поляризатор пропускает колебания лишь в одной плоскости. По закону Малюса интенсивность света после второго поляризатора — анализатора — пропорциональна квадрату косинуса угла между ними. Оптически активные вещества, например глюкоза, поворачивают плоскость поляризации на угол, пропорциональный концентрации; поляриметр так измеряет содержание сахара."
      }
    },
    {
      title: { uz: "Yorug‘likning yutilishi: Buger–Lambert–Ber qonuni", en: "Absorption of light: the Bouguer–Lambert–Beer law", ru: "Поглощение света: закон Бугера–Ламберта–Бера" },
      points: {
        uz: ["I = I₀·10^(−εcl): intensivlik qatlam qalinligi bo‘yicha eksponensial kamayadi", "Optik zichlik D = lg(I₀/I) = εcl — konsentratsiyaga proporsional", "Fotoelektrokolorimetr: gemoglobin, bilirubin, glyukozani aniqlash", "Pulsoksimetr: 660 va 940 nm da yutilish — qonning kislorodga to‘yinishi"],
        en: ["I = I₀·10^(−εcl): intensity decays exponentially with thickness", "Optical density D = lg(I₀/I) = εcl is proportional to concentration", "Photoelectrocolorimeter: measuring haemoglobin, bilirubin, glucose", "Pulse oximeter: absorption at 660 and 940 nm gives oxygen saturation"],
        ru: ["I = I₀·10^(−εcl): интенсивность экспоненциально убывает с толщиной слоя", "Оптическая плотность D = lg(I₀/I) = εcl пропорциональна концентрации", "Фотоэлектроколориметр: определение гемоглобина, билирубина, глюкозы", "Пульсоксиметр: поглощение на 660 и 940 нм — насыщение крови кислородом"]
      },
      formula: "I=I_0\\,10^{-\\varepsilon c l},\\qquad D=\\lg\\dfrac{I_0}{I}=\\varepsilon c l,\\qquad T=\\dfrac{I}{I_0}",
      anim: "bio_beer",
      narration: {
        uz: "Yorug‘lik eritmadan o‘tganda molekulalar uning bir qismini yutadi va intensivlik qatlam qalinligi bo‘yicha eksponensial kamayadi. Optik zichlik eritma konsentratsiyasiga to‘g‘ri proporsional bo‘lgani uchun uni o‘lchab, noma’lum konsentratsiyani topish mumkin — fotoelektrokolorimetrlar shunday ishlaydi. Pulsoksimetr esa ikki to‘lqin uzunligidagi yutilish nisbatidan qondagi kislorod miqdorini aniqlaydi.",
        en: "When light passes through a solution the molecules absorb part of it, and the intensity falls exponentially with layer thickness. Optical density is directly proportional to concentration, so measuring it reveals an unknown concentration; this is how photoelectrocolorimeters work. A pulse oximeter finds the oxygen content of blood from the ratio of absorption at two wavelengths.",
        ru: "При прохождении света через раствор молекулы поглощают его часть, и интенсивность экспоненциально убывает с толщиной слоя. Оптическая плотность прямо пропорциональна концентрации, поэтому, измерив её, можно найти неизвестную концентрацию — так работают фотоэлектроколориметры. Пульсоксиметр определяет содержание кислорода в крови по отношению поглощения на двух длинах волн."
      }
    },
    {
      title: { uz: "Lazerlar tibbiyotda", en: "Lasers in medicine", ru: "Лазеры в медицине" },
      points: {
        uz: ["Majburiy nurlanish: monoxromatik, kogerent, yo‘naltirilgan, yuqori intensivlik", "Jarrohlik: «lazer skalpeli», qon to‘xtatish (koagulyatsiya)", "Oftalmologiya: to‘r pardani payvandlash, shox parda shaklini o‘zgartirish", "Past intensivli lazer terapiyasi; xavfsizlik: ko‘zni himoya qilish"],
        en: ["Stimulated emission: monochromatic, coherent, directional, high intensity", "Surgery: the 'laser scalpel', stopping bleeding by coagulation", "Ophthalmology: welding the retina, reshaping the cornea", "Low-level laser therapy; safety: eye protection"],
        ru: ["Вынужденное излучение: монохроматичность, когерентность, направленность, высокая интенсивность", "Хирургия: «лазерный скальпель», остановка кровотечения (коагуляция)", "Офтальмология: приваривание сетчатки, изменение формы роговицы", "Низкоинтенсивная лазерная терапия; безопасность: защита глаз"]
      },
      narration: {
        uz: "Lazer majburiy nurlanish asosida ishlaydi va uning nuri monoxromatik, kogerent hamda juda tor yo‘naltirilgan bo‘ladi. Shu tufayli lazer energiyasini juda kichik sohaga to‘plash mumkin: jarrohlikda u to‘qimani kesadi va bir vaqtda tomirlarni koagulyatsiya qiladi. Oftalmologiyada lazer to‘r pardani mustahkamlaydi va shox parda shaklini o‘zgartirib, ko‘rishni tuzatadi.",
        en: "A laser works by stimulated emission, and its beam is monochromatic, coherent and very narrowly directed. Therefore its energy can be focused into a tiny area: in surgery it cuts tissue and coagulates vessels at the same time. In ophthalmology the laser secures the retina and reshapes the cornea to correct vision.",
        ru: "Лазер работает на вынужденном излучении, и его луч монохроматичен, когерентен и очень узко направлен. Поэтому энергию лазера можно сосредоточить на крошечной площади: в хирургии он рассекает ткань и одновременно коагулирует сосуды. В офтальмологии лазер укрепляет сетчатку и изменяет форму роговицы, исправляя зрение."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["n₁ sinα = n₂ sinβ; sin αₖᵣ = n₂/n₁ — endoskopiya", "Ko‘z ≈ 60 dptr; miopiya va gipermetropiya linzalar bilan tuzatiladi", "Mikroskop: Z = 0,61λ/(n sin u); panjara: d sinφ = kλ", "I = I₀cos²φ; D = εcl — polyarimetriya va kolorimetriya"],
        en: ["n₁ sinα = n₂ sinβ; sin α_cr = n₂/n₁ for endoscopy", "Eye ≈ 60 D; myopia and hyperopia are corrected with lenses", "Microscope: Z = 0.61λ/(n sin u); grating: d sinφ = kλ", "I = I₀cos²φ; D = εcl for polarimetry and colorimetry"],
        ru: ["n₁ sinα = n₂ sinβ; sin αпр = n₂/n₁ — эндоскопия", "Глаз ≈ 60 дптр; миопия и гиперметропия исправляются линзами", "Микроскоп: Z = 0,61λ/(n sin u); решётка: d sinφ = kλ", "I = I₀cos²φ; D = εcl — поляриметрия и колориметрия"]
      },
      narration: {
        uz: "Xulosa: sinish va to‘la ichki qaytish ko‘z optikasi va endoskopiyaning asosi; ko‘z nuqsonlari linzalar bilan tuzatiladi. Mikroskopning imkoniyati difraksiya bilan cheklangan, qutblanish va yutilish qonunlari esa laboratoriya tahlillarida moddalar konsentratsiyasini o‘lchashga imkon beradi. Keyingi ma’ruzada radioaktivlik va ionlashtiruvchi nurlanishni o‘rganamiz.",
        en: "In summary: refraction and total internal reflection underlie the optics of the eye and endoscopy, and refractive errors are corrected with lenses. The microscope is limited by diffraction, while the laws of polarisation and absorption let clinical labs measure concentrations of substances. In the next lecture we study radioactivity and ionising radiation.",
        ru: "Итак: преломление и полное внутреннее отражение лежат в основе оптики глаза и эндоскопии, а нарушения рефракции исправляются линзами. Возможности микроскопа ограничены дифракцией, а законы поляризации и поглощения позволяют в лабораторных анализах измерять концентрации веществ. На следующей лекции изучим радиоактивность и ионизирующее излучение."
      }
    },
  ];
  B.LECTURES.L05 = {
    title: { uz: "Optika va yorug‘likning xossalari", en: "Optics and the properties of light", ru: "Оптика и свойства света" },
    slides: sl,
  };
})(window.BIO);
