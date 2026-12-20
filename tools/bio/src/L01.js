/* Biofizika — 1-ma'ruza: Qattiq jismlar va biologik to'qimalarning mexanik xossalari */
(function (B) {
  const { W, H, PI, TAU, tx, line, arr, cyc, panel } = B.draw;
  const A = window.ANIMS;

  /* sterjenning cho‘zilishi: F, S, l0, Δl */
  A.bio_stretch = (g, t, C) => {
    panel(g, C);
    const k = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 3.2)), dl = 46 * k;
    const x0 = 70, y = 200, l0 = 300, hh = 56;
    g.fillStyle = C.ink; g.fillRect(x0 - 26, y - 80, 26, 160); APP.draw.hatch && APP.draw.hatch(g, x0 - 26, y - 80, 26, 160, C.muted);
    const thin = 6 * k;
    const grd = g.createLinearGradient(0, y - hh / 2, 0, y + hh / 2); grd.addColorStop(0, "#f1c6a8"); grd.addColorStop(1, "#d98f6c");
    g.fillStyle = grd; g.beginPath(); g.moveTo(x0, y - hh / 2 + thin / 2); g.lineTo(x0 + l0 + dl, y - hh / 2 + thin); g.lineTo(x0 + l0 + dl, y + hh / 2 - thin); g.lineTo(x0, y + hh / 2 - thin / 2); g.closePath(); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    for (let i = 1; i < 9; i++) line(g, [[x0 + i * (l0 + dl) / 9, y - hh / 2 + 6], [x0 + i * (l0 + dl) / 9, y + hh / 2 - 6]], "rgba(120,50,30,.35)", 1);
    arr(g, x0 + l0 + dl, y, x0 + l0 + dl + 70 + 40 * k, y, C.signal, 3);
    tx(g, "F", x0 + l0 + dl + 80 + 40 * k, y + 6, { size: 20, weight: 700, color: C.signal });
    line(g, [[x0, y + 70], [x0 + l0, y + 70]], C.muted, 1.4); tx(g, "l₀", x0 + l0 / 2, y + 92, { size: 16, align: "center", color: C.muted, weight: 600 });
    line(g, [[x0 + l0, y + 58], [x0 + l0, y + 82]], C.muted, 1.2);
    if (dl > 4) { line(g, [[x0 + l0, y + 70], [x0 + l0 + dl, y + 70]], C.accent, 3); tx(g, "Δl", x0 + l0 + dl / 2, y + 92, { size: 16, align: "center", color: C.accent, weight: 700 }); }
    g.save(); g.strokeStyle = C.accent; g.setLineDash([4, 4]); g.beginPath(); g.ellipse(x0 + 150, y, 10, hh / 2 - 3, 0, 0, TAU); g.stroke(); g.restore();
    tx(g, "S", x0 + 140, y - hh / 2 - 10, { size: 16, weight: 700, color: C.accent });
    tx(g, "σ = F / S", 70, 60, { size: 18, weight: 700, fam: "mono" });
    tx(g, "ε = Δl / l₀", 260, 60, { size: 18, weight: 700, fam: "mono", color: C.accent });
    tx(g, "σ = E·ε", 70, 360, { size: 18, weight: 700, fam: "mono", color: C.signal });
  };

  /* kuchlanish–deformatsiya diagrammasi (qattiq jism) */
  A.bio_curve = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 360, sx = 440, sy = 290;
    const f = (e) => e < 0.2 ? e / 0.2 * 0.55 : e < 0.26 ? 0.55 + (e - 0.2) * 0.8 : e < 0.36 ? 0.6 + 0.01 * Math.sin((e - 0.26) * 60) : e < 0.85 ? 0.6 + 0.4 * Math.sin((e - 0.36) / 0.49 * PI / 2) : 1 - (e - 0.85) * 1.2;
    arr(g, ox, oy, ox + sx + 20, oy, C.ink, 1.6); arr(g, ox, oy, ox, oy - sy - 20, C.ink, 1.6);
    tx(g, "ε", ox + sx + 14, oy + 22, { size: 17, weight: 700 }); tx(g, "σ", ox - 26, oy - sy - 10, { size: 17, weight: 700 });
    const pts = []; for (let k = 0; k <= 200; k++) { const e = k / 200 * 0.95; pts.push([ox + e * sx, oy - f(e) * sy]); }
    line(g, pts, C.muted, 1.4, [5, 4]);
    const e1 = 0.95 * cyc(t, 6); const p2 = pts.filter((p) => p[0] <= ox + e1 * sx); line(g, p2, C.accent, 3);
    APP.draw.ball(g, ox + e1 * sx, oy - f(e1) * sy, 7, C.signal);
    const mk = (e, lab, dy) => { const X = ox + e * sx, Y = oy - f(e) * sy; g.fillStyle = C.ink; g.beginPath(); g.arc(X, Y, 3.5, 0, TAU); g.fill(); tx(g, lab, X + 6, Y + (dy || -10), { size: 14, weight: 700, fam: "mono" }); };
    mk(0.2, "A  σₚᵣ"); mk(0.26, "B  σₑₗ", -14); mk(0.33, "C  σₒ‘", 20); mk(0.85, "D  σₘₐₓ"); mk(0.95, "E", 4);
    line(g, [[ox + 0.2 * sx, oy], [ox + 0.2 * sx, oy - 0.55 * sy]], C.grid, 1, [3, 3]);
    tx(g, "σ = Eε", ox + 20, oy - 70, { size: 15, color: C.signal, weight: 700, fam: "mono" });
  };

  /* yumshoq to‘qima (J-egri chiziq) va suyak */
  A.bio_jcurve = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 350, sx = 420, sy = 270;
    arr(g, ox, oy, ox + sx + 20, oy, C.ink, 1.6); arr(g, ox, oy, ox, oy - sy - 20, C.ink, 1.6);
    tx(g, "ε", ox + sx + 14, oy + 22, { size: 17, weight: 700 }); tx(g, "σ", ox - 26, oy - sy - 10, { size: 17, weight: 700 });
    const bone = [], soft = [];
    for (let k = 0; k <= 100; k++) { const e = k / 100; bone.push([ox + e * 0.16 * sx, oy - e * 0.95 * sy]); soft.push([ox + e * sx, oy - (0.04 * e + 0.96 * Math.pow(e, 3.2)) * sy * 0.9]); }
    line(g, bone, C.ink, 3); line(g, soft, C.signal, 3);
    tx(g, "suyak / bone / кость", ox + 0.17 * sx + 8, oy - 0.9 * sy, { size: 13, weight: 600 });
    tx(g, "pay, teri / tendon, skin / сухожилие, кожа", ox + 0.25 * sx, oy - 0.95 * sy * 0.9 + 18, { size: 13, weight: 600, color: C.signal });
    // kollagen tolalari: to‘g‘rilanish
    const k = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 4));
    const bx = 250, by = 175;
    for (let i = 0; i < 4; i++) {
      const pts = []; for (let j = 0; j <= 60; j++) { const x = bx - 40 * k + j * (2 + 1.4 * k); pts.push([x, by + i * 11 + (1 - k) * 5 * Math.sin(j * 0.5 + i)]); }
      line(g, pts, "#b5651d", 2);
    }
    arr(g, bx + 125 + 44 * k, by + 16, bx + 160 + 44 * k, by + 16, C.signal, 2); arr(g, bx - 8 - 40 * k, by + 16, bx - 43 - 40 * k, by + 16, C.signal, 2);
    tx(g, "kollagen / collagen / коллаген", bx + 10, by + 62, { size: 12.5, color: C.muted });
  };

  /* viskoelastiklik: Maksvell va Kelvin–Foygt modellari, polzuchest */
  A.bio_visco = (g, t, C) => {
    panel(g, C);
    const s = cyc(t, 7) * 7;
    const spring = (x1, y1, x2) => APP.draw.spring(g, x1, y1, x2, y1, 6, 9, C.ink, 1.8);
    const dash = (x1, y, x2, ext) => { g.strokeStyle = C.ink; g.lineWidth = 1.8; line(g, [[x1, y], [x1 + 20, y]], C.ink, 1.8); g.strokeRect(x1 + 20, y - 14, 46, 28); line(g, [[x1 + 30 + ext, y - 10], [x1 + 30 + ext, y + 10]], C.accent, 3); line(g, [[x1 + 30 + ext, y], [x2, y]], C.ink, 1.8); };
    // Maksvell: ketma-ket
    tx(g, "Maxwell", 40, 60, { size: 15, weight: 700 });
    const on = s > 1 && s < 4.5, eM = on ? 18 + 12 * (s - 1) : s >= 4.5 ? 12 * 3.5 : 0, eS = on ? 18 : 0;
    g.fillStyle = C.muted; g.fillRect(30, 80, 8, 40);
    spring(38, 100, 140 + eS); dash(140 + eS, 100, 250 + eS + eM, Math.min(eM, 30));
    if (on) { arr(g, 250 + eS + eM, 100, 290 + eS + eM, 100, C.signal, 2.4); tx(g, "σ", 296 + eS + eM, 106, { weight: 700, color: C.signal }); }
    // Kelvin–Foygt: parallel
    tx(g, "Kelvin–Voigt", 40, 170, { size: 15, weight: 700 });
    const eK = s > 1 ? (s < 4.5 ? 60 * (1 - Math.exp(-(s - 1) / 0.9)) : 60 * (1 - Math.exp(-3.5 / 0.9)) * Math.exp(-(s - 4.5) / 0.9)) : 0;
    g.fillStyle = C.muted; g.fillRect(30, 185, 8, 70);
    line(g, [[38, 220], [50, 220]], C.ink, 1.8); line(g, [[50, 198], [50, 242]], C.ink, 1.8);
    spring(50, 198, 170 + eK); dash(50, 242, 170 + eK, Math.min(eK * 0.5, 30));
    line(g, [[170 + eK, 198], [170 + eK, 242]], C.ink, 1.8); line(g, [[170 + eK, 220], [190 + eK, 220]], C.ink, 1.8);
    if (s > 1 && s < 4.5) { arr(g, 190 + eK, 220, 230 + eK, 220, C.signal, 2.4); tx(g, "σ", 236 + eK, 226, { weight: 700, color: C.signal }); }
    // ε(t) grafigi
    const ox = 330, oy = 380, gw = 200, gh = 120;
    arr(g, ox, oy, ox + gw + 10, oy, C.ink, 1.2); arr(g, ox, oy, ox, oy - gh - 10, C.ink, 1.2);
    tx(g, "t", ox + gw + 6, oy + 16, { weight: 700 }); tx(g, "ε", ox - 16, oy - gh, { weight: 700 });
    const pm = [], pk = [];
    for (let k = 0; k <= 100; k++) { const tt = k / 100 * 7, X = ox + k / 100 * gw;
      const m = tt < 1 ? 0 : tt < 4.5 ? 0.25 + 0.15 * (tt - 1) : 0.15 * 3.5; pm.push([X, oy - m * gh / 0.8]);
      const kk = tt < 1 ? 0 : tt < 4.5 ? 0.75 * (1 - Math.exp(-(tt - 1) / 0.9)) : 0.75 * (1 - Math.exp(-3.5 / 0.9)) * Math.exp(-(tt - 4.5) / 0.9); pk.push([X, oy - kk * gh / 0.8]); }
    line(g, pm, C.accent, 2.2); line(g, pk, C.signal, 2.2);
    line(g, [[ox + s / 7 * gw, oy], [ox + s / 7 * gw, oy - gh]], C.muted, 1, [3, 3]);
    tx(g, "Maxwell", ox + gw - 60, oy - gh * 0.62, { size: 12, color: C.accent, weight: 700 }); tx(g, "K–V", ox + 70, oy - gh * 0.98, { size: 12, color: C.signal, weight: 700 });
  };

  /* naysimon suyakning egilishi: siqilish va cho‘zilish tomonlari */
  A.bio_bone = (g, t, C) => {
    panel(g, C);
    const k = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 3.4)), b = 26 * k;
    const x0 = 80, x1 = 480, yc = 170;
    const yAt = (x) => yc + b * Math.sin(PI * (x - x0) / (x1 - x0));
    const top = [], bot = [], inT = [], inB = [];
    for (let i = 0; i <= 60; i++) { const x = x0 + (x1 - x0) * i / 60, y = yAt(x); top.push([x, y - 34]); bot.push([x, y + 34]); inT.push([x, y - 18]); inB.push([x, y + 18]); }
    g.fillStyle = "#efe6d2"; g.beginPath(); top.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); bot.slice().reverse().forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    g.fillStyle = "#d7b48b"; g.beginPath(); inT.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); inB.slice().reverse().forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill();
    line(g, top, C.ink, 1.6); line(g, bot, C.ink, 1.6);
    // tayanchlar va kuch
    g.fillStyle = C.muted; [[x0 + 10, yc + 34], [x1 - 10, yc + 34]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 22); g.lineTo(x + 14, y + 22); g.closePath(); g.fill(); });
    arr(g, (x0 + x1) / 2, yc - 110, (x0 + x1) / 2, yc - 40 + b, C.signal, 3); tx(g, "F", (x0 + x1) / 2 + 10, yc - 90, { size: 18, weight: 700, color: C.signal });
    // kuchlanish strelkalari
    for (let i = 1; i < 6; i++) { const x = x0 + (x1 - x0) * i / 6, y = yAt(x); const s = 10 + 16 * k;
      arr(g, x - s, y - 44, x - 2, y - 44, C.accent, 1.6); arr(g, x + s, y - 44, x + 2, y - 44, C.accent, 1.6);
      arr(g, x - 2, y + 46, x - s, y + 46, C.bad, 1.6); arr(g, x + 2, y + 46, x + s, y + 46, C.bad, 1.6); }
    tx(g, "siqilish / compression / сжатие", 150, yc - 64, { size: 12.5, color: C.accent, weight: 700 });
    tx(g, "cho‘zilish / tension / растяжение", 150, yc + 78 + b, { size: 12.5, color: C.bad, weight: 700 });
    // kesim: quvur va yaxlit sterjen
    const cy = 330;
    g.fillStyle = "#efe6d2"; g.beginPath(); g.arc(170, cy, 40, 0, TAU); g.fill(); g.fillStyle = "#d7b48b"; g.beginPath(); g.arc(170, cy, 24, 0, TAU); g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 1.4; g.beginPath(); g.arc(170, cy, 40, 0, TAU); g.stroke();
    g.fillStyle = "#efe6d2"; g.beginPath(); g.arc(380, cy, 32, 0, TAU); g.fill(); g.beginPath(); g.arc(380, cy, 32, 0, TAU); g.stroke();
    tx(g, "I = π(R⁴ − r⁴)/4", 230, cy + 6, { size: 14, fam: "mono", weight: 700 });
  };

  const sl = [
    {
      title: { uz: "Biomexanika nimani o‘rganadi", en: "What biomechanics studies", ru: "Что изучает биомеханика" },
      points: {
        uz: ["Suyak, pay, tog‘ay, mushak, teri va tomir devori — har biri o‘ziga xos mexanik xossaga ega", "Shikastlanish, sinish, protez va implant tanlash — mexanik kattaliklar bilan tushuntiriladi", "Ma’ruza rejasi: deformatsiya, Guk qonuni, σ–ε diagramma, suyak, yumshoq to‘qima, viskoelastiklik"],
        en: ["Bone, tendon, cartilage, muscle, skin and vessel walls each have their own mechanical properties", "Injuries, fractures and the choice of prostheses and implants are explained with mechanical quantities", "Plan: deformation, Hooke's law, the σ–ε diagram, bone, soft tissue, viscoelasticity"],
        ru: ["Кость, сухожилие, хрящ, мышца, кожа и стенка сосуда обладают своими механическими свойствами", "Травмы, переломы, выбор протезов и имплантов объясняются механическими величинами", "План: деформация, закон Гука, диаграмма σ–ε, кость, мягкие ткани, вязкоупругость"]
      },
      narration: {
        uz: "Bugungi ma’ruzada qattiq jismlar va biologik to‘qimalarning mexanik xossalarini o‘rganamiz. Organizmdagi har bir to‘qima — suyak, pay, tog‘ay, mushak, teri va tomir devori — tashqi kuchga turlicha javob beradi. Shifokor uchun bu bilim sinishlar, cho‘zilishlar va implantlarni to‘g‘ri tushunishga yordam beradi.",
        en: "In today's lecture we study the mechanical properties of solids and biological tissues. Every tissue in the body, whether bone, tendon, cartilage, muscle, skin or vessel wall, responds to external force in its own way. For a physician this knowledge helps to understand fractures, sprains and implants correctly.",
        ru: "Сегодня мы изучаем механические свойства твёрдых тел и биологических тканей. Каждая ткань организма — кость, сухожилие, хрящ, мышца, кожа и стенка сосуда — по-своему отвечает на внешнюю силу. Врачу эти знания помогают правильно понимать переломы, растяжения и импланты."
      }
    },
    {
      title: { uz: "Deformatsiya turlari", en: "Types of deformation", ru: "Виды деформации" },
      points: {
        uz: ["Cho‘zilish va siqilish — umurtqa, son suyagi, paylar", "Siljish (sdvig) — bo‘g‘im tog‘ayi, teri", "Egilish va buralish — naysimon suyaklar, sport jarohatlari", "Elastik deformatsiya kuch olingach yo‘qoladi, plastik deformatsiya qoladi"],
        en: ["Tension and compression: spine, femur, tendons", "Shear: joint cartilage, skin", "Bending and torsion: long bones, sports injuries", "Elastic deformation disappears when the force is removed; plastic deformation remains"],
        ru: ["Растяжение и сжатие: позвоночник, бедренная кость, сухожилия", "Сдвиг: суставной хрящ, кожа", "Изгиб и кручение: трубчатые кости, спортивные травмы", "Упругая деформация исчезает после снятия нагрузки, пластическая остаётся"]
      },
      narration: {
        uz: "Jism shakli yoki o‘lchamining tashqi kuch ta’sirida o‘zgarishi deformatsiya deyiladi. Asosiy turlari cho‘zilish, siqilish, siljish, egilish va buralishdir; murakkab deformatsiyalar shularning yig‘indisidir. Agar kuch olingach jism avvalgi holatiga qaytsa, deformatsiya elastik, qaytmasa plastik deyiladi.",
        en: "A change in the shape or size of a body under external force is called deformation. The basic types are tension, compression, shear, bending and torsion; complex deformations are combinations of these. If the body returns to its original state when the force is removed, the deformation is elastic; if it does not, it is plastic.",
        ru: "Изменение формы или размеров тела под действием внешней силы называется деформацией. Основные виды — растяжение, сжатие, сдвиг, изгиб и кручение; сложные деформации складываются из них. Если после снятия силы тело возвращается в исходное состояние, деформация упругая, если нет — пластическая."
      }
    },
    {
      title: { uz: "Mexanik kuchlanish va nisbiy deformatsiya", en: "Stress and strain", ru: "Механическое напряжение и относительная деформация" },
      points: {
        uz: ["Kuchlanish σ = F/S — kesim yuzasiga to‘g‘ri keladigan kuch, Pa", "Nisbiy deformatsiya ε = Δl/l₀ — o‘lchamsiz", "Bir xil kuch ingichka payda katta kuchlanish hosil qiladi"],
        en: ["Stress σ = F/S is force per cross-sectional area, Pa", "Strain ε = Δl/l₀ is dimensionless", "The same force creates a larger stress in a thinner tendon"],
        ru: ["Напряжение σ = F/S — сила на единицу площади сечения, Па", "Относительная деформация ε = Δl/l₀ безразмерна", "Одна и та же сила создаёт большее напряжение в тонком сухожилии"]
      },
      formula: "\\sigma=\\dfrac{F}{S},\\qquad \\varepsilon=\\dfrac{\\Delta l}{l_0}",
      anim: "bio_stretch",
      narration: {
        uz: "Deformatsiyani miqdoriy tavsiflash uchun ikki kattalik kiritiladi. Mexanik kuchlanish sigma kuchning kesim yuzasiga nisbatiga teng va paskalda o‘lchanadi. Nisbiy deformatsiya epsilon esa uzayishning boshlang‘ich uzunlikka nisbati bo‘lib, o‘lchamsiz kattalikdir.",
        en: "Two quantities describe deformation numerically. Stress sigma equals force divided by cross-sectional area and is measured in pascals. Strain epsilon is the elongation divided by the original length, a dimensionless quantity.",
        ru: "Для количественного описания деформации вводят две величины. Механическое напряжение сигма равно отношению силы к площади сечения и измеряется в паскалях. Относительная деформация эпсилон — это удлинение, делённое на начальную длину; она безразмерна."
      }
    },
    {
      title: { uz: "Guk qonuni va Yung moduli", en: "Hooke's law and Young's modulus", ru: "Закон Гука и модуль Юнга" },
      points: {
        uz: ["Kichik deformatsiyalarda σ = Eε", "Kortikal suyak E ≈ 18 GPa, pay ≈ 1 GPa, tog‘ay ≈ 1–10 MPa", "Arteriya devori ≈ 0,5–1 MPa, bo‘shashgan mushak ≈ 10–100 kPa", "Taqqoslash: po‘lat ≈ 200 GPa"],
        en: ["For small strains σ = Eε", "Cortical bone E ≈ 18 GPa, tendon ≈ 1 GPa, cartilage ≈ 1–10 MPa", "Artery wall ≈ 0.5–1 MPa, relaxed muscle ≈ 10–100 kPa", "For comparison: steel ≈ 200 GPa"],
        ru: ["При малых деформациях σ = Eε", "Кортикальная кость E ≈ 18 ГПа, сухожилие ≈ 1 ГПа, хрящ ≈ 1–10 МПа", "Стенка артерии ≈ 0,5–1 МПа, расслабленная мышца ≈ 10–100 кПа", "Для сравнения: сталь ≈ 200 ГПа"]
      },
      formula: "\\sigma=E\\,\\varepsilon,\\qquad F=\\dfrac{ES}{l_0}\\,\\Delta l",
      narration: {
        uz: "Elastik sohada kuchlanish nisbiy deformatsiyaga to‘g‘ri proporsional: bu Guk qonuni. Proporsionallik koeffitsiyenti E Yung moduli deyiladi va materialning bikrligini ko‘rsatadi. To‘qimalarning Yung moduli bir necha tartibga farq qiladi: suyak taxminan o‘n sakkiz gigapaskal, pay bir gigapaskal, mushak esa bor-yo‘g‘i o‘nlab kilopaskal.",
        en: "In the elastic region stress is directly proportional to strain: this is Hooke's law. The coefficient E is called Young's modulus and shows how stiff a material is. Tissue moduli differ by several orders of magnitude: bone is about eighteen gigapascals, tendon about one gigapascal, and muscle only tens of kilopascals.",
        ru: "В упругой области напряжение прямо пропорционально деформации: это закон Гука. Коэффициент E называется модулем Юнга и характеризует жёсткость материала. Модули тканей различаются на несколько порядков: у кости около восемнадцати гигапаскалей, у сухожилия около одного гигапаскаля, а у мышцы лишь десятки килопаскалей."
      }
    },
    {
      title: { uz: "Kuchlanish–deformatsiya diagrammasi", en: "The stress–strain diagram", ru: "Диаграмма напряжение–деформация" },
      points: {
        uz: ["OA — proporsionallik sohasi (Guk qonuni bajariladi)", "B — elastiklik chegarasi; C — oquvchanlik chegarasi", "D — mustahkamlik chegarasi σₘₐₓ; E — uzilish", "Mo‘rt jism (suyak) plastik sohasiz sinadi"],
        en: ["OA: proportional region (Hooke's law holds)", "B: elastic limit; C: yield point", "D: ultimate strength σₘₐₓ; E: fracture", "A brittle body (bone) breaks with almost no plastic region"],
        ru: ["OA — область пропорциональности (выполняется закон Гука)", "B — предел упругости; C — предел текучести", "D — предел прочности σₘₐₓ; E — разрыв", "Хрупкое тело (кость) разрушается почти без пластической области"]
      },
      anim: "bio_curve",
      narration: {
        uz: "Namunani asta-sekin cho‘zib, kuchlanishning deformatsiyaga bog‘lanishini chizamiz. Boshida chiziq to‘g‘ri — bu Guk qonuni sohasi; elastiklik chegarasidan keyin qoldiq deformatsiya paydo bo‘ladi. Mustahkamlik chegarasi materialning chidashi mumkin bo‘lgan eng katta kuchlanishdir; suyak kabi mo‘rt materiallar unga yetgach deyarli plastik deformatsiyasiz sinadi.",
        en: "We stretch a sample slowly and plot stress against strain. At first the graph is a straight line, the region of Hooke's law; beyond the elastic limit a permanent deformation appears. The ultimate strength is the largest stress the material can bear; brittle materials such as bone break at that point with almost no plastic deformation.",
        ru: "Медленно растягивая образец, строим зависимость напряжения от деформации. Вначале график прямой — это область закона Гука; за пределом упругости появляется остаточная деформация. Предел прочности — наибольшее напряжение, которое выдерживает материал; хрупкие материалы, например кость, разрушаются почти без пластической деформации."
      }
    },
    {
      title: { uz: "Siljish, hajmiy siqilish va Puasson koeffitsiyenti", en: "Shear, bulk compression and Poisson's ratio", ru: "Сдвиг, всестороннее сжатие и коэффициент Пуассона" },
      points: {
        uz: ["Siljish: τ = Gγ, G — siljish moduli", "Hajmiy siqilish: Δp = −K·ΔV/V", "Puasson koeffitsiyenti μ = ε⊥/ε∥: suyak ≈ 0,3, yumshoq to‘qima ≈ 0,5", "μ ≈ 0,5 — to‘qima deyarli siqilmaydi (suvga boy)"],
        en: ["Shear: τ = Gγ, where G is the shear modulus", "Bulk compression: Δp = −K·ΔV/V", "Poisson's ratio μ = ε⊥/ε∥: bone ≈ 0.3, soft tissue ≈ 0.5", "μ ≈ 0.5 means the tissue is almost incompressible (water-rich)"],
        ru: ["Сдвиг: τ = Gγ, G — модуль сдвига", "Всестороннее сжатие: Δp = −K·ΔV/V", "Коэффициент Пуассона μ = ε⊥/ε∥: кость ≈ 0,3, мягкая ткань ≈ 0,5", "μ ≈ 0,5 — ткань практически несжимаема (богата водой)"]
      },
      formula: "\\tau=G\\gamma,\\qquad G=\\dfrac{E}{2(1+\\mu)}",
      narration: {
        uz: "Siljishda kuch sirtga parallel ta’sir qiladi va qatlamlar bir-biriga nisbatan suriladi; bunda urinma kuchlanish siljish burchagiga proporsional. Cho‘zilgan jism ko‘ndalang yo‘nalishda ingichkalashadi; ko‘ndalang va bo‘ylama deformatsiyalar nisbati Puasson koeffitsiyenti deyiladi. Suvga boy yumshoq to‘qimalarda u yarimga yaqin, ya’ni hajm deyarli o‘zgarmaydi.",
        en: "In shear the force acts parallel to the surface and layers slide over one another; the shear stress is proportional to the shear angle. A stretched body becomes thinner sideways; the ratio of lateral to longitudinal strain is Poisson's ratio. In water-rich soft tissue it is close to one half, which means the volume hardly changes.",
        ru: "При сдвиге сила действует параллельно поверхности, и слои смещаются друг относительно друга; касательное напряжение пропорционально углу сдвига. Растянутое тело утончается в поперечном направлении; отношение поперечной и продольной деформаций — коэффициент Пуассона. В богатых водой мягких тканях он близок к половине, то есть объём почти не меняется."
      }
    },
    {
      title: { uz: "Elastik deformatsiya energiyasi", en: "Energy of elastic deformation", ru: "Энергия упругой деформации" },
      points: {
        uz: ["Birlik hajmdagi energiya w = σε/2 = Eε²/2", "Ahil payi yugurishda energiyani to‘plab, keyin qaytaradi (≈ 90 %)", "Bo‘g‘im tog‘ayi va umurtqalararo disklar zarbani yumshatadi"],
        en: ["Energy per unit volume w = σε/2 = Eε²/2", "The Achilles tendon stores energy during running and returns about 90 % of it", "Joint cartilage and intervertebral discs absorb impacts"],
        ru: ["Энергия в единице объёма w = σε/2 = Eε²/2", "Ахиллово сухожилие запасает энергию при беге и возвращает около 90 %", "Суставной хрящ и межпозвонковые диски смягчают удары"]
      },
      formula: "w=\\dfrac{\\sigma\\varepsilon}{2}=\\dfrac{E\\varepsilon^{2}}{2},\\qquad W=\\dfrac{k(\\Delta l)^{2}}{2}",
      narration: {
        uz: "Elastik deformatsiyalangan jismda potensial energiya to‘planadi; uning hajm birligiga to‘g‘ri keladigan qiymati kuchlanish bilan deformatsiya ko‘paytmasining yarmiga teng. Organizm bundan foydalanadi: yugurishda Ahil payi har qadamda energiyani yig‘ib, keyingi itarilishda qaytaradi. Tog‘ay va disklar esa zarba energiyasini yutib, suyaklarni himoya qiladi.",
        en: "An elastically deformed body stores potential energy; per unit volume it equals half the product of stress and strain. The body uses this: when running, the Achilles tendon stores energy at each step and returns it in the next push-off. Cartilage and discs absorb impact energy and protect the bones.",
        ru: "В упруго деформированном теле запасается потенциальная энергия; в единице объёма она равна половине произведения напряжения на деформацию. Организм этим пользуется: при беге ахиллово сухожилие на каждом шаге запасает энергию и возвращает её при отталкивании. Хрящи и диски поглощают энергию удара и защищают кости."
      }
    },
    {
      title: { uz: "Suyak to‘qimasi — tabiiy kompozit", en: "Bone: a natural composite", ru: "Костная ткань — природный композит" },
      points: {
        uz: ["Mineral (gidroksiapatit, ~70 %) bikrlik beradi, kollagen — egiluvchanlik", "Siqilishda mustahkamlik ≈ 170 MPa, cho‘zilishda ≈ 120 MPa", "Egilishda bir tomon siqiladi, ikkinchisi cho‘ziladi — sinish cho‘zilgan tomondan boshlanadi", "Naysimon shakl: kam massada katta egilish bikrligi"],
        en: ["Mineral (hydroxyapatite, ~70 %) gives stiffness, collagen gives toughness", "Strength ≈ 170 MPa in compression and ≈ 120 MPa in tension", "In bending one side is compressed and the other stretched; fracture starts on the stretched side", "Tubular shape: high bending stiffness at low mass"],
        ru: ["Минерал (гидроксиапатит, ~70 %) даёт жёсткость, коллаген — вязкость", "Прочность ≈ 170 МПа при сжатии и ≈ 120 МПа при растяжении", "При изгибе одна сторона сжимается, другая растягивается — перелом начинается с растянутой стороны", "Трубчатая форма: большая жёсткость на изгиб при малой массе"]
      },
      anim: "bio_bone",
      narration: {
        uz: "Suyak mineral kristallar va kollagen tolalaridan tuzilgan kompozit materialdir: mineral unga bikrlik, kollagen esa sinishga chidamlilik beradi. Suyak siqilishga cho‘zilishdan yaxshiroq chidaydi, shuning uchun egilishda sinish odatda cho‘zilgan tomondan boshlanadi. Naysimon suyakda material o‘qdan uzoqda joylashgani uchun u kam massa bilan katta egilish bikrligiga ega.",
        en: "Bone is a composite of mineral crystals and collagen fibres: the mineral gives it stiffness and the collagen gives resistance to fracture. Bone withstands compression better than tension, so in bending a fracture usually starts on the stretched side. In a tubular bone the material lies far from the axis, giving high bending stiffness with little mass.",
        ru: "Кость — композит из минеральных кристаллов и коллагеновых волокон: минерал придаёт ей жёсткость, а коллаген — сопротивление разрушению. Кость лучше выдерживает сжатие, чем растяжение, поэтому при изгибе перелом обычно начинается с растянутой стороны. В трубчатой кости материал удалён от оси, что даёт большую жёсткость на изгиб при малой массе."
      }
    },
    {
      title: { uz: "Yumshoq to‘qimalar: J-simon egri chiziq", en: "Soft tissues: the J-shaped curve", ru: "Мягкие ткани: J-образная кривая" },
      points: {
        uz: ["Kollagen tolalari dastlab burmalangan — kichik kuchda oson cho‘ziladi", "Tolalar to‘g‘rilangach bikrlik keskin ortadi", "Elastin katta (100 % gacha) elastik cho‘zilishni ta’minlaydi", "Teri, pay, tomir devori Guk qonuniga bo‘ysunmaydi"],
        en: ["Collagen fibres are crimped at first, so the tissue stretches easily under small force", "Once the fibres straighten, stiffness rises sharply", "Elastin provides large elastic stretch (up to 100 %)", "Skin, tendon and vessel walls do not obey Hooke's law"],
        ru: ["Коллагеновые волокна вначале извиты — ткань легко растягивается малой силой", "После распрямления волокон жёсткость резко растёт", "Эластин обеспечивает большое упругое растяжение (до 100 %)", "Кожа, сухожилие и стенка сосуда не подчиняются закону Гука"]
      },
      anim: "bio_jcurve",
      narration: {
        uz: "Yumshoq to‘qimalarning kuchlanish–deformatsiya egri chizig‘i J harfiga o‘xshaydi. Avval burmalangan kollagen tolalari to‘g‘rilanadi va to‘qima oson cho‘ziladi; tolalar tortilgach bikrlik keskin ortadi. Bu himoya mexanizmi: kichik yuklamada to‘qima yumshoq, katta yuklamada esa uzilishga qarshilik ko‘rsatadi.",
        en: "The stress–strain curve of soft tissue looks like the letter J. First the crimped collagen fibres straighten and the tissue stretches easily; once the fibres are taut the stiffness rises sharply. This is a protective mechanism: under small loads the tissue is soft, under large loads it resists rupture.",
        ru: "Кривая напряжение–деформация мягких тканей похожа на букву J. Сначала распрямляются извитые коллагеновые волокна, и ткань легко растягивается; когда волокна натянуты, жёсткость резко возрастает. Это защитный механизм: при малой нагрузке ткань мягкая, при большой — сопротивляется разрыву."
      }
    },
    {
      title: { uz: "Viskoelastiklik: polzuchest va relaksatsiya", en: "Viscoelasticity: creep and relaxation", ru: "Вязкоупругость: ползучесть и релаксация" },
      points: {
        uz: ["Prujina — elastik xossa (E), porshen — qovushoq xossa (η)", "Maksvell modeli: ketma-ket ulanish → kuchlanish relaksatsiyasi", "Kelvin–Foygt modeli: parallel ulanish → kechikuvchi deformatsiya (polzuchest)", "Relaksatsiya vaqti τ = η/E"],
        en: ["Spring: elastic property (E); dashpot: viscous property (η)", "Maxwell model: elements in series → stress relaxation", "Kelvin–Voigt model: elements in parallel → delayed strain (creep)", "Relaxation time τ = η/E"],
        ru: ["Пружина — упругое свойство (E), поршень — вязкое (η)", "Модель Максвелла: последовательное соединение → релаксация напряжения", "Модель Кельвина–Фойгта: параллельное соединение → запаздывающая деформация (ползучесть)", "Время релаксации τ = η/E"]
      },
      formula: "\\sigma(t)=\\sigma_0\\,e^{-t/\\tau},\\qquad \\varepsilon(t)=\\dfrac{\\sigma}{E}\\left(1-e^{-t/\\tau}\\right),\\qquad \\tau=\\dfrac{\\eta}{E}",
      anim: "bio_visco",
      narration: {
        uz: "Biologik to‘qimalar bir vaqtda ham elastik, ham qovushoq xossaga ega; bu viskoelastiklik deyiladi. Uni prujina va qovushoq suyuqlikli porshen modellari bilan tasvirlaymiz. Ketma-ket ulangan Maksvell modeli doimiy deformatsiyada kuchlanishning kamayishini, parallel Kelvin–Foygt modeli esa doimiy yukda deformatsiyaning asta-sekin ortishini tushuntiradi.",
        en: "Biological tissues are elastic and viscous at the same time; this is called viscoelasticity. We model it with springs and dashpots filled with viscous fluid. The series Maxwell model explains how stress falls at constant strain, and the parallel Kelvin–Voigt model explains how strain grows slowly under a constant load.",
        ru: "Биологические ткани одновременно упруги и вязки; это называется вязкоупругостью. Её описывают моделями из пружин и поршней с вязкой жидкостью. Последовательная модель Максвелла объясняет спад напряжения при постоянной деформации, а параллельная модель Кельвина–Фойгта — медленный рост деформации при постоянной нагрузке."
      }
    },
    {
      title: { uz: "Tomir devori va Laplas qonuni", en: "The vessel wall and Laplace's law", ru: "Стенка сосуда и закон Лапласа" },
      points: {
        uz: ["Silindrik tomir devoridagi taranglik T = pR", "Devor kuchlanishi σ = pR/h (h — devor qalinligi)", "Anevrizma: R ortadi → T ortadi → tomir yana kengayadi", "Kapillyarlar ingichka devorga qaramay yorilmaydi — R juda kichik"],
        en: ["Tension in the wall of a cylindrical vessel T = pR", "Wall stress σ = pR/h (h is wall thickness)", "Aneurysm: R grows → T grows → the vessel widens further", "Capillaries do not burst despite thin walls because R is very small"],
        ru: ["Натяжение стенки цилиндрического сосуда T = pR", "Напряжение в стенке σ = pR/h (h — толщина стенки)", "Аневризма: R растёт → T растёт → сосуд расширяется дальше", "Капилляры не разрываются при тонкой стенке, потому что R очень мал"]
      },
      formula: "T=p\\,R,\\qquad \\sigma=\\dfrac{pR}{h}",
      narration: {
        uz: "Tomir ichidagi bosim devorni cho‘zadi; silindrik tomir uchun devor tarangligi bosim bilan radius ko‘paytmasiga teng, bu Laplas qonuni. Shu sababli aortada devor qalin va mustahkam, kapillyarda esa radius juda kichik bo‘lgani uchun yupqa devor ham yetarli. Anevrizmada radius ortishi taranglikni oshiradi va bu xavfli musbat teskari aloqa hosil qiladi.",
        en: "Pressure inside a vessel stretches its wall; for a cylindrical vessel the wall tension equals pressure times radius, which is Laplace's law. That is why the aorta has a thick, strong wall, while in a capillary the radius is so small that a thin wall is enough. In an aneurysm the growing radius raises the tension, creating a dangerous positive feedback.",
        ru: "Давление внутри сосуда растягивает его стенку; для цилиндрического сосуда натяжение стенки равно произведению давления на радиус — это закон Лапласа. Поэтому у аорты толстая прочная стенка, а у капилляра радиус так мал, что достаточно тонкой стенки. При аневризме рост радиуса увеличивает натяжение, и возникает опасная положительная обратная связь."
      }
    },
    {
      title: { uz: "Xulosa", en: "Summary", ru: "Итоги" },
      points: {
        uz: ["σ = F/S, ε = Δl/l₀, elastik sohada σ = Eε", "Suyak — bikr va mo‘rt kompozit; yumshoq to‘qima — J-simon egri chiziq", "To‘qimalar viskoelastik: polzuchest va relaksatsiya, τ = η/E", "Laplas qonuni: T = pR — tomir va anevrizma mexanikasi"],
        en: ["σ = F/S, ε = Δl/l₀, and σ = Eε in the elastic region", "Bone is a stiff, brittle composite; soft tissue follows a J-shaped curve", "Tissues are viscoelastic: creep and relaxation, τ = η/E", "Laplace's law T = pR explains vessel and aneurysm mechanics"],
        ru: ["σ = F/S, ε = Δl/l₀, в упругой области σ = Eε", "Кость — жёсткий хрупкий композит; мягкая ткань — J-образная кривая", "Ткани вязкоупруги: ползучесть и релаксация, τ = η/E", "Закон Лапласа T = pR — механика сосудов и аневризм"]
      },
      narration: {
        uz: "Xulosa qilamiz. Kuchlanish va nisbiy deformatsiya Yung moduli orqali bog‘lanadi; suyak bikr va mo‘rt, yumshoq to‘qimalar esa J-simon egri chiziqqa ega va viskoelastik. Laboratoriya ishida Yung modulini o‘zimiz o‘lchaymiz, keyingi ma’ruzada esa akustika va tovushning tibbiyotdagi qo‘llanilishiga o‘tamiz.",
        en: "To sum up. Stress and strain are linked by Young's modulus; bone is stiff and brittle, while soft tissues follow a J-shaped curve and are viscoelastic. In the lab we will measure Young's modulus ourselves, and in the next lecture we move on to acoustics and the medical uses of sound.",
        ru: "Подведём итоги. Напряжение и деформация связаны модулем Юнга; кость жёсткая и хрупкая, а мягкие ткани имеют J-образную кривую и вязкоупруги. В лабораторной работе мы сами измерим модуль Юнга, а на следующей лекции перейдём к акустике и применению звука в медицине."
      }
    },
  ];
  B.LECTURES.L01 = {
    title: { uz: "Qattiq jismlar va biologik to‘qimalarning mexanik xossalari", en: "Mechanical properties of solids and biological tissues", ru: "Механические свойства твёрдых тел и биологических тканей" },
    slides: sl,
  };
})(window.BIO);
