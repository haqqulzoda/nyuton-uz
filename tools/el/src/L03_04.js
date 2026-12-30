/* Elektr va magnetizm — 3–4-ma'ruzalar: oqim, Gauss teoremasi va uning tatbiqlari */
(function (E) {
  const s = E.s;
  const A = window.ANIMS = window.ANIMS || {};
  const { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, chg, field, flines, dot } = E.draw;

  /* ---------- 3-ma'ruza chizmalari ---------- */
  A.el_flux = (g, t, C) => {
    panel(g, C);
    for (let y = 60; y <= 360; y += 30) arr(g, 40, y, 520, y, "rgba(90,130,210,.55)", 1.4);
    tx(g, "E", 500, 50, { size: 16, weight: 700 });
    const a = 0.75 * Math.sin(t * 0.7), cx = 280, cy = 210, h = 120, w = 34;
    const dx = Math.sin(a) * h, dy = Math.cos(a) * h;
    g.fillStyle = "rgba(230,140,60,.35)"; g.strokeStyle = C.signal; g.lineWidth = 2;
    g.beginPath(); g.moveTo(cx - dx - w, cy - dy); g.lineTo(cx - dx + w, cy - dy); g.lineTo(cx + dx + w, cy + dy); g.lineTo(cx + dx - w, cy + dy); g.closePath(); g.fill(); g.stroke();
    arr(g, cx, cy, cx + 70 * Math.cos(a), cy - 70 * Math.sin(a), C.accent, 2.8); tx(g, "n", cx + 76 * Math.cos(a), cy - 76 * Math.sin(a), { size: 16, weight: 700, color: C.accent });
    tx(g, "α = " + Math.round(Math.abs(a) * 180 / PI) + "°", 60, 395, { size: 16, weight: 700 });
    tx(g, "Φ = ES cos α = " + Math.cos(a).toFixed(2) + "·ES", 200, 395, { size: 16, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_closedflux = (g, t, C) => {
    panel(g, C);
    const inside = Math.sin(t * 0.5) > 0;
    const qs = inside ? [[280, 210, 1]] : [[470, 210, 1]];
    flines(g, qs, "rgba(90,130,210,.6)", { n: 16 });
    g.strokeStyle = C.signal; g.lineWidth = 2.6; g.setLineDash([7, 5]); g.beginPath(); g.ellipse(260, 210, 130, 110, 0, 0, TAU); g.stroke(); g.setLineDash([]);
    chg(g, qs[0][0], qs[0][1], 1, 15, "q");
    tx(g, inside ? "q ichkarida: Φ = q/ε₀" : "q tashqarida: Φ = 0", 60, 395, { size: 17, weight: 700, color: C.signal });
  };

  A.el_sphereflux = (g, t, C) => {
    panel(g, C);
    flines(g, [[280, 210, 1]], "rgba(90,130,210,.6)", { n: 16 });
    const R = 70 + 60 * (0.5 + 0.5 * Math.sin(t * 0.8));
    g.strokeStyle = C.signal; g.lineWidth = 2.4; g.beginPath(); g.arc(280, 210, R, 0, TAU); g.stroke();
    chg(g, 280, 210, 1, 15, "q");
    tx(g, "E = kq/R²,  S = 4πR²", 40, 370, { size: 15, weight: 700, fam: "mono" });
    tx(g, "Φ = E·S = q/ε₀", 330, 370, { size: 17, weight: 700, fam: "mono", color: C.signal });
    tx(g, "R = " + (R / 60).toFixed(2), 40, 50, { size: 15, weight: 700 });
  };

  A.el_solidangle = (g, t, C) => {
    panel(g, C);
    const q = [140, 210]; chg(g, q[0], q[1], 1, 14, "q");
    const a = 0.25 + 0.1 * Math.sin(t);
    /* konus */
    g.fillStyle = "rgba(230,140,60,.18)"; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0] + 380 * Math.cos(a), q[1] - 380 * Math.sin(a)); g.lineTo(q[0] + 380 * Math.cos(a), q[1] + 380 * Math.sin(a)); g.closePath(); g.fill();
    line(g, [q, [q[0] + 380 * Math.cos(a), q[1] - 380 * Math.sin(a)]], C.signal, 1.4); line(g, [q, [q[0] + 380 * Math.cos(a), q[1] + 380 * Math.sin(a)]], C.signal, 1.4);
    /* yoy (r = 1) va qiya dS */
    g.strokeStyle = C.accent; g.lineWidth = 3; g.beginPath(); g.arc(q[0], q[1], 90, -a, a); g.stroke();
    tx(g, "dΩ", q[0] + 100, q[1] + 5, { size: 15, weight: 700, color: C.accent });
    const x = 400; line(g, [[x - 40, q[1] - 90], [x + 40, q[1] + 90]], C.ink, 3);
    arr(g, x, q[1], x + 60, q[1] - 26, C.accent, 2); tx(g, "n", x + 64, q[1] - 30, { size: 15, weight: 700 });
    tx(g, "dΦ = (q/4πε₀)·dΩ", 60, 395, { size: 17, weight: 700, fam: "mono", color: C.signal });
    tx(g, "dΩ = dS·cos α / r²", 320, 395, { size: 15, weight: 700, fam: "mono" });
  };

  A.el_gauss = (g, t, C) => {
    panel(g, C);
    const qs = [[220, 190, 1], [320, 250, 1], [260, 280, -1], [480, 120, 1]];
    flines(g, qs, "rgba(90,130,210,.55)", { n: 10 });
    g.strokeStyle = C.signal; g.lineWidth = 2.6; g.setLineDash([7, 5]); g.beginPath();
    for (let i = 0; i <= 80; i++) { const a = i / 80 * TAU, r = 125 + 18 * Math.sin(3 * a + t * 0.8); const x = 270 + r * Math.cos(a), y = 220 + 0.85 * r * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.closePath(); g.stroke(); g.setLineDash([]);
    qs.forEach((c, i) => chg(g, c[0], c[1], c[2], 13, ["q₁", "q₂", "q₃", "q₄"][i]));
    tx(g, "∮E·dS = (q₁ + q₂ + q₃)/ε₀", 70, 395, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_div = (g, t, C) => {
    panel(g, C);
    const s3 = 110, ox = 200, oy = 150;
    const P = (x, y, z) => [ox + x * s3 + z * 0.5 * s3, oy + y * s3 - z * 0.35 * s3];
    const edges = [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[0, 0, 1], [1, 0, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[0, 1, 1], [0, 0, 1]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]]];
    edges.forEach(([a, b]) => line(g, [P(...a), P(...b)], C.ink, 1.6));
    const k = 0.5 + 0.5 * Math.sin(t);
    const c1 = P(0, 0.5, 0.5), c2 = P(1, 0.5, 0.5);
    arr(g, c1[0] - 70, c1[1], c1[0], c1[1], C.accent, 2.4); tx(g, "E(x)", c1[0] - 80, c1[1] - 10, { size: 14, weight: 700, color: C.accent });
    arr(g, c2[0], c2[1], c2[0] + 50 + 50 * k, c2[1], C.signal, 2.8); tx(g, "E(x + dx)", c2[0] + 30, c2[1] - 12, { size: 14, weight: 700, color: C.signal });
    tx(g, "dx", ox + s3 / 2, oy + s3 + 22, { size: 14, weight: 700 });
    tx(g, "dΦ = (∂Eₓ/∂x) dV", 60, 345, { size: 17, weight: 700, fam: "mono" });
    tx(g, "div E = ρ/ε₀", 330, 345, { size: 19, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_cube = (g, t, C) => {
    panel(g, C);
    const s3 = 170, ox = 170, oy = 110;
    const P = (x, y, z) => [ox + x * s3 + z * 0.45 * s3, oy + y * s3 - z * 0.3 * s3];
    flines(g, [[P(0.5, 0.5, 0.5)[0], P(0.5, 0.5, 0.5)[1], 1]], "rgba(90,130,210,.45)", { n: 14 });
    const face = [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]].map((p) => P(...p));
    g.fillStyle = "rgba(230,140,60," + (0.2 + 0.15 * Math.sin(t * 2)) + ")"; g.beginPath(); face.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
    [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[0, 0, 1], [1, 0, 1]], [[1, 0, 1], [1, 1, 1]], [[1, 1, 1], [0, 1, 1]], [[0, 1, 1], [0, 0, 1]], [[0, 0, 0], [0, 0, 1]], [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]]].forEach(([a, b]) => line(g, [P(...a), P(...b)], C.ink, 1.8));
    const c = P(0.5, 0.5, 0.5); chg(g, c[0], c[1], 1, 12, "q");
    tx(g, "Φ(yoq) = q/(6ε₀)", 330, 390, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  /* ---------- 4-ma'ruza chizmalari ---------- */
  A.el_plane = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(216,69,59,.25)"; g.beginPath(); g.moveTo(230, 40); g.lineTo(330, 90); g.lineTo(330, 380); g.lineTo(230, 330); g.closePath(); g.fill();
    for (let k = 0; k < 7; k++) chg(g, 255 + (k % 2) * 45, 90 + k * 36, 1, 7);
    for (let y = 70; y <= 350; y += 40) { arr(g, 330, y + 20, 470, y + 20, C.accent, 1.8); arr(g, 230, y, 90, y, C.accent, 1.8); }
    /* Gauss silindri */
    const w = 140 + 20 * Math.sin(t);
    g.strokeStyle = C.signal; g.lineWidth = 2.2; g.setLineDash([6, 4]);
    g.beginPath(); g.ellipse(280 - w, 210, 18, 40, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(280 + w, 210, 18, 40, 0, 0, TAU); g.stroke();
    line(g, [[280 - w, 170], [280 + w, 170]], C.signal, 2.2, [6, 4]); line(g, [[280 - w, 250], [280 + w, 250]], C.signal, 2.2, [6, 4]); g.setLineDash([]);
    tx(g, "2ES = σS/ε₀", 60, 395, { size: 17, weight: 700, fam: "mono" });
    tx(g, "E = σ/(2ε₀)", 330, 395, { size: 19, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_twoplanes = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(216,69,59,.3)"; g.fillRect(180, 50, 14, 300); g.fillStyle = "rgba(47,111,214,.3)"; g.fillRect(366, 50, 14, 300);
    for (let y = 70; y <= 330; y += 40) { chg(g, 187, y, 1, 7); chg(g, 373, y, -1, 7); }
    const ph = cyc(t, 4);
    for (let y = 80; y <= 320; y += 40) { arr(g, 200, y, 360, y, C.signal, 2.4); dot(g, 200 + 160 * ph, y, C.signal, 3); }
    tx(g, "E = σ/ε₀", 235, 370, { size: 18, weight: 700, fam: "mono", color: C.signal });
    tx(g, "E = 0", 70, 210, { size: 18, weight: 700, fam: "mono" }); tx(g, "E = 0", 430, 210, { size: 18, weight: 700, fam: "mono" });
    tx(g, "+σ", 175, 42, { size: 15, weight: 700 }); tx(g, "−σ", 362, 42, { size: 15, weight: 700 });
  };

  A.el_shell = (g, t, C) => {
    panel(g, C);
    const cx = 160, cy = 200, R = 80;
    flines(g, [[cx, cy, 1]], "rgba(90,130,210,.5)", { n: 16, box: [24, 24, 300, 376] });
    g.fillStyle = C.surface; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; chg(g, cx + R * Math.cos(a), cy + R * Math.sin(a), 1, 6); }
    const r = 30 + 110 * (0.5 + 0.5 * Math.sin(t * 0.7));
    g.strokeStyle = C.signal; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); g.setLineDash([]);
    tx(g, r < R ? "E = 0" : "E = kq/r²", cx - 30, cy + 5, { size: 15, weight: 700, color: C.signal });
    /* E(r) grafigi */
    const ox = 330, oy = 340, gw = 190, gh = 200; axes(g, C, ox, oy, gw, gh, "r", "E");
    const Rx = ox + 50; line(g, [[ox, oy], [Rx, oy]], C.accent, 2.6);
    const pts = []; for (let i = 0; i <= 50; i++) { const rr = 1 + i / 50 * 2.8; pts.push([Rx + (rr - 1) / 2.8 * (gw - 50), oy - gh * 0.9 / (rr * rr)]); }
    line(g, pts, C.accent, 2.6); line(g, [[Rx, oy], [Rx, oy - gh * 0.9]], C.muted, 1, [3, 3]); tx(g, "R", Rx, oy + 18, { size: 14, weight: 700, align: "center" });
    const rr = r / R, px = rr < 1 ? ox + rr * 50 : Rx + (rr - 1) / 2.8 * (gw - 50), py = rr < 1 ? oy : oy - gh * 0.9 / (rr * rr);
    dot(g, px, py, C.signal, 5);
  };

  A.el_ball = (g, t, C) => {
    panel(g, C);
    const cx = 160, cy = 200, R = 90;
    const gr = g.createRadialGradient(cx, cy, 10, cx, cy, R); gr.addColorStop(0, "rgba(216,69,59,.45)"); gr.addColorStop(1, "rgba(216,69,59,.25)");
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill();
    for (let k = 0; k < 30; k++) { const a = k * 2.4, rr = R * Math.sqrt((k + 0.5) / 30) * 0.92; chg(g, cx + rr * Math.cos(a), cy + rr * Math.sin(a), 1, 5); }
    const r = 20 + 140 * (0.5 + 0.5 * Math.sin(t * 0.7));
    g.strokeStyle = C.signal; g.lineWidth = 2; g.setLineDash([6, 4]); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); g.setLineDash([]);
    const ox = 330, oy = 340, gw = 190, gh = 200; axes(g, C, ox, oy, gw, gh, "r", "E");
    const Rx = ox + 60; line(g, [[ox, oy], [Rx, oy - gh * 0.9]], C.accent, 2.6);
    const pts = []; for (let i = 0; i <= 50; i++) { const rr = 1 + i / 50 * 2.2; pts.push([Rx + (rr - 1) / 2.2 * (gw - 60), oy - gh * 0.9 / (rr * rr)]); }
    line(g, pts, C.accent, 2.6); tx(g, "R", Rx, oy + 18, { size: 14, weight: 700, align: "center" });
    const rr = r / R, px = rr < 1 ? ox + rr * 60 : Rx + (rr - 1) / 2.2 * (gw - 60), py = rr < 1 ? oy - gh * 0.9 * rr : oy - gh * 0.9 / (rr * rr);
    dot(g, px, py, C.signal, 5);
    tx(g, "E = ρr/(3ε₀)", 330, 105, { size: 15, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_cyl = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(216,69,59,.25)"; g.fillRect(266, 30, 28, 360);
    for (let y = 45; y <= 380; y += 30) chg(g, 280, y, 1, 6);
    for (let y = 60; y <= 360; y += 50) { arr(g, 300, y, 380, y, C.accent, 1.8); arr(g, 260, y, 180, y, C.accent, 1.8); }
    const r = 60 + 60 * (0.5 + 0.5 * Math.sin(t * 0.8));
    g.strokeStyle = C.signal; g.lineWidth = 2.2; g.setLineDash([6, 4]);
    g.beginPath(); g.ellipse(280, 120, r, r * 0.25, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(280, 300, r, r * 0.25, 0, 0, TAU); g.stroke();
    line(g, [[280 - r, 120], [280 - r, 300]], C.signal, 2.2, [6, 4]); line(g, [[280 + r, 120], [280 + r, 300]], C.signal, 2.2, [6, 4]); g.setLineDash([]);
    tx(g, "h", 280 + r + 8, 215, { size: 15, weight: 700 }); tx(g, "r", 280 + r / 2, 115, { size: 15, weight: 700 });
    tx(g, "E·2πrh = λh/ε₀", 40, 395, { size: 16, weight: 700, fam: "mono" });
    tx(g, "E = λ/(2πε₀r)", 330, 395, { size: 18, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_jump = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(216,69,59,.18)"; g.beginPath(); g.moveTo(60, 230); g.quadraticCurveTo(280, 150, 500, 230); g.lineTo(500, 245); g.quadraticCurveTo(280, 165, 60, 245); g.closePath(); g.fill();
    for (let k = 0; k < 9; k++) { const x = 90 + k * 50, u = (x - 60) / 440; chg(g, x, 238 - 160 * u * (1 - u), 1, 6); }
    const x0 = 280, y0 = 198;
    arr(g, x0, y0 + 60, x0 + 30, y0 + 10, C.accent, 2.6); tx(g, "E₁", x0 + 34, y0 + 18, { size: 15, weight: 700, color: C.accent });
    arr(g, x0, y0 - 10, x0 + 30, y0 - 100 - 20 * Math.sin(t), C.signal, 2.6); tx(g, "E₂", x0 + 36, y0 - 104, { size: 15, weight: 700, color: C.signal });
    g.strokeStyle = C.ink; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.strokeRect(x0 - 30, y0 - 18, 60, 36); g.setLineDash([]);
    tx(g, "E₂ₙ − E₁ₙ = σ/ε₀", 60, 360, { size: 18, weight: 700, fam: "mono", color: C.signal });
    tx(g, "E₂τ = E₁τ", 340, 360, { size: 18, weight: 700, fam: "mono" });
  };

  A.el_coax = (g, t, C) => {
    panel(g, C);
    const cx = 160, cy = 210, a = 40, b = 120;
    g.fillStyle = "rgba(216,69,59,.3)"; g.beginPath(); g.arc(cx, cy, a, 0, TAU); g.fill();
    g.strokeStyle = "rgba(47,111,214,.7)"; g.lineWidth = 10; g.beginPath(); g.arc(cx, cy, b, 0, TAU); g.stroke();
    for (let k = 0; k < 8; k++) { const q = k / 8 * TAU; arr(g, cx + (a + 6) * Math.cos(q), cy + (a + 6) * Math.sin(q), cx + (b - 10) * Math.cos(q), cy + (b - 10) * Math.sin(q), C.accent, 1.8); }
    tx(g, "+λ", cx - 12, cy + 5, { size: 15, weight: 700 }); tx(g, "−λ", cx - b - 6, cy - b + 14, { size: 15, weight: 700 });
    const ox = 330, oy = 340, gw = 190, gh = 200; axes(g, C, ox, oy, gw, gh, "r", "E");
    const ax = ox + 40, bx = ox + 150;
    const pts = []; for (let i = 0; i <= 40; i++) { const r = 1 + i / 40 * 2; pts.push([ax + (r - 1) / 2 * (bx - ax), oy - gh * 0.9 / r]); }
    line(g, [[ox, oy], [ax, oy]], C.accent, 2.4); line(g, pts, C.accent, 2.4); line(g, [[bx, oy], [ox + gw, oy]], C.accent, 2.4);
    tx(g, "a", ax, oy + 18, { size: 14, weight: 700, align: "center" }); tx(g, "b", bx, oy + 18, { size: 14, weight: 700, align: "center" });
    const r = 1 + 2 * (0.5 + 0.5 * Math.sin(t)); dot(g, ax + (r - 1) / 2 * (bx - ax), oy - gh * 0.9 / r, C.signal, 5);
  };

  /* =============== 3-ma'ruza =============== */
  E.lec("L03", ["Kuchlanganlik vektori oqimi. Gauss teoremasi", "Flux of the field. Gauss's theorem", "Поток вектора напряжённости. Теорема Гаусса"], [
    s({ t: ["Kuchlanganlik vektorining oqimi", "Flux of the field strength vector", "Поток вектора напряжённости"],
      p: [["Kichik yuza vektori dS = n dS", "Elementar oqim dΦ = E·dS = E dS cos α", "Oqim yuzani kesib o‘tuvchi kuch chiziqlari soniga proporsional"],
          ["Small area vector dS = n dS", "Elementary flux dΦ = E·dS = E dS cos α", "Flux is proportional to the number of field lines crossing the area"],
          ["Вектор малой площадки dS = n dS", "Элементарный поток dΦ = E·dS = E dS cos α", "Поток пропорционален числу силовых линий, пересекающих площадку"]],
      n: ["Gauss teoremasiga o‘tishdan oldin oqim tushunchasini kiritamiz. Kichik dS yuzachaga normal birlik vektor n o‘tkazamiz va yuza vektorini dS = n·dS deb belgilaymiz. Kuchlanganlik vektorining shu yuza orqali oqimi deb dΦ = E·dS = E·dS·cos α skalyar ko‘paytmaga aytiladi, bu yerda α — E va normal orasidagi burchak. Agar yuza maydonga tik bo‘lsa, oqim eng katta, E·dS ga teng; agar yuza maydonga parallel bo‘lsa, oqim nolga teng — kuch chiziqlari yuzani kesmaydi. Rasmda bir jinsli maydonda burilayotgan plastinka ko‘rsatilgan: burchak oshgan sari oqim cos α bo‘yicha kamayadi. Kuch chiziqlari zichligi E ga proporsional qilib chizilgani uchun oqim yuzani kesib o‘tuvchi chiziqlar soniga proporsional. Chekli sirt orqali oqim integral bilan topiladi: Φ = ∫E·dS. Uning birligi V·m.",
          "Before Gauss's theorem we introduce the idea of flux. Draw the unit normal n to a small area dS and define the area vector dS = n·dS. The flux of the field strength through this area is the scalar product dΦ = E·dS = E·dS·cos α, where α is the angle between E and the normal. If the area is perpendicular to the field the flux is largest and equals E·dS; if the area is parallel to the field the flux is zero because the field lines do not cross it. The picture shows a plate turning in a uniform field: as the angle grows the flux falls as cos α. Since the density of field lines is drawn proportional to E, the flux is proportional to the number of lines crossing the area. The flux through a finite surface is found by integration: Φ = ∫E·dS. Its unit is the V·m.",
          "Прежде чем перейти к теореме Гаусса, введём понятие потока. Проведём к малой площадке dS единичную нормаль n и определим вектор площадки dS = n·dS. Потоком вектора напряжённости через эту площадку называют скалярное произведение dΦ = E·dS = E·dS·cos α, где α — угол между E и нормалью. Если площадка перпендикулярна полю, поток максимален и равен E·dS; если параллельна — поток равен нулю, силовые линии её не пересекают. На рисунке пластинка поворачивается в однородном поле: с ростом угла поток уменьшается по закону cos α. Так как густоту силовых линий рисуют пропорциональной E, поток пропорционален числу линий, пересекающих площадку. Поток через конечную поверхность находят интегрированием: Φ = ∫E·dS. Его единица — В·м."],
      d: [["def", "Kuchlanganlik vektorining oqimi — E ning yuza vektoriga skalyar ko‘paytmasi: dΦ = E·dS = E dS cos α.", "The flux of the field strength is the scalar product of E with the area vector: dΦ = E·dS = E dS cos α.", "Поток вектора напряжённости — скалярное произведение E на вектор площадки: dΦ = E·dS = E dS cos α."]],
      e: [["d\\vec S=\\vec n\\,dS", "yuza vektori", "area vector", "вектор площадки"],
          ["d\\Phi=\\vec E\\cdot d\\vec S=E\\,dS\\cos\\alpha=E_n\\,dS", "elementar oqim", "elementary flux", "элементарный поток"],
          ["\\Phi=\\int_S\\vec E\\cdot d\\vec S", "sirt orqali oqim, V·m", "flux through a surface, V·m", "поток через поверхность, В·м"]],
      a: "el_flux" }),
    s({ t: ["Yopiq sirt orqali oqim", "Flux through a closed surface", "Поток через замкнутую поверхность"],
      p: [["Normal tashqariga yo‘naltiriladi", "Chiquvchi chiziqlar musbat, kiruvchilar manfiy oqim beradi", "Ichida zaryad bo‘lmasa, kiruvchi va chiquvchi chiziqlar teng"],
          ["The normal is taken outward", "Lines leaving give positive flux, lines entering give negative flux", "If there is no charge inside, as many lines enter as leave"],
          ["Нормаль направляют наружу", "Выходящие линии дают положительный поток, входящие — отрицательный", "Если внутри нет заряда, входящих и выходящих линий поровну"]],
      n: ["Yopiq sirt uchun normalni har doim tashqariga yo‘naltirish kelishilgan. U holda sirtdan chiqayotgan kuch chiziqlari musbat oqim, sirtga kirayotganlari esa manfiy oqim beradi. Yopiq sirt orqali to‘la oqim ∮E·dS bilan belgilanadi. Endi oddiy mulohaza yuritaylik: elektrostatik maydon kuch chiziqlari faqat zaryadlarda boshlanadi va tugaydi. Agar sirt ichida zaryad bo‘lmasa, unga kirgan har bir chiziq qayerdadir albatta chiqadi, demak to‘la oqim nolga teng. Agar ichida musbat zaryad bo‘lsa, undan chiqqan chiziqlar sirtni kesib tashqariga ketadi va oqim musbat bo‘ladi. Rasmda zaryad sirt ichida va tashqarisida bo‘lgan ikki hol navbatma-navbat ko‘rsatilgan. Oqim faqat ichki zaryadga bog‘liq ekani Gauss teoremasining mohiyatidir — endi buni aniq isbotlaymiz.",
          "For a closed surface the normal is by convention always taken outward. Then field lines leaving the surface give positive flux and lines entering it give negative flux. The total flux through a closed surface is written ∮E·dS. Now a simple argument: the field lines of an electrostatic field start and end only on charges. If there is no charge inside the surface, every line that enters must leave somewhere, so the total flux is zero. If there is a positive charge inside, the lines leaving it cross the surface outward and the flux is positive. The picture alternates between the charge inside and outside the surface. That the flux depends only on the charge inside is the essence of Gauss's theorem, which we now prove exactly.",
          "Для замкнутой поверхности нормаль условились всегда направлять наружу. Тогда выходящие из поверхности силовые линии дают положительный поток, а входящие — отрицательный. Полный поток через замкнутую поверхность обозначают ∮E·dS. Простое рассуждение: силовые линии электростатического поля начинаются и кончаются только на зарядах. Если внутри поверхности заряда нет, каждая вошедшая линия где-то обязательно выйдет, значит, полный поток равен нулю. Если внутри есть положительный заряд, выходящие из него линии пересекают поверхность наружу, и поток положителен. На рисунке поочерёдно показаны случаи заряда внутри и снаружи поверхности. То, что поток зависит только от заряда внутри, и есть суть теоремы Гаусса — сейчас докажем это строго."],
      d: [["rule", "Yopiq sirt uchun normal tashqariga yo‘naltiriladi: chiquvchi oqim musbat, kiruvchi oqim manfiy.", "For a closed surface the normal points outward: outgoing flux is positive, incoming flux negative.", "Для замкнутой поверхности нормаль направлена наружу: выходящий поток положителен, входящий отрицателен."]],
      e: [["\\Phi=\\oint_S\\vec E\\cdot d\\vec S", "yopiq sirt orqali to‘la oqim", "total flux through a closed surface", "полный поток через замкнутую поверхность"],
          ["q_{in}=0\\ \\Rightarrow\\ \\Phi=0", "ichida zaryad yo‘q", "no charge inside", "внутри нет заряда"]],
      a: "el_closedflux" }),
    s({ t: ["Nuqtaviy zaryad: sfera orqali oqim", "A point charge: flux through a sphere", "Точечный заряд: поток через сферу"],
      p: [["Sfera sirtida E = kq/R², E ∥ n", "Φ = E·4πR² = q/ε₀", "Oqim radiusga bog‘liq emas — sababi 1/r² qonuni"],
          ["On the sphere E = kq/R², E ∥ n", "Φ = E·4πR² = q/ε₀", "The flux does not depend on the radius, thanks to the 1/r² law"],
          ["На сфере E = kq/R², E ∥ n", "Φ = E·4πR² = q/ε₀", "Поток не зависит от радиуса — благодаря закону 1/r²"]],
      n: ["Eng oddiy holdan boshlaymiz: nuqtaviy q zaryad markazida joylashgan R radiusli sfera. Sfera sirtining hamma nuqtasida maydon bir xil, E = q/(4πε₀R²), va normal bo‘ylab yo‘nalgan, shuning uchun cos α = 1. To‘la oqim kuchlanganlikni sfera yuzasi 4πR² ga ko‘paytirishga teng: Φ = q/(4πε₀R²)·4πR² = q/ε₀. Natija ajoyib: R qisqarib ketdi, oqim sfera radiusiga bog‘liq emas. Rasmda sfera kattalashib-kichrayadi, lekin uni kesib o‘tuvchi kuch chiziqlari soni o‘zgarmaydi. Bu Kulon qonunidagi masofa kvadrati bilan sfera yuzasidagi radius kvadrati bir-birini aniq kompensatsiyalagani uchun yuz beradi. Agar kuch 1/r² dan sal farq qilsa, masalan 1/r^(2+δ), oqim radiusga bog‘liq bo‘lib qolardi. Zaryadlangan o‘tkazgich ichida maydon yo‘qligini tekshirish orqali δ < 10⁻¹⁶ ekani aniqlangan.",
          "We start with the simplest case: a sphere of radius R with a point charge q at its centre. At every point of the sphere the field is the same, E = q/(4πε₀R²), and directed along the normal, so cos α = 1. The total flux equals the field times the area of the sphere, 4πR²: Φ = q/(4πε₀R²)·4πR² = q/ε₀. The result is remarkable: R has cancelled, and the flux does not depend on the radius of the sphere. In the picture the sphere grows and shrinks, but the number of field lines crossing it does not change. This happens because the square of the distance in Coulomb's law exactly cancels the square of the radius in the sphere's area. If the force differed slightly from 1/r², say 1/r^(2+δ), the flux would depend on the radius. Checking that there is no field inside a charged conductor has shown that δ < 10⁻¹⁶.",
          "Начнём с простейшего случая: сфера радиуса R с точечным зарядом q в центре. Во всех точках сферы поле одинаково, E = q/(4πε₀R²), и направлено по нормали, поэтому cos α = 1. Полный поток равен напряжённости, умноженной на площадь сферы 4πR²: Φ = q/(4πε₀R²)·4πR² = q/ε₀. Результат замечателен: R сократился, поток не зависит от радиуса сферы. На рисунке сфера расширяется и сжимается, но число пересекающих её силовых линий не меняется. Так происходит потому, что квадрат расстояния в законе Кулона точно компенсирует квадрат радиуса в площади сферы. Если бы сила немного отличалась от 1/r², например 1/r^(2+δ), поток зависел бы от радиуса. Проверка отсутствия поля внутри заряженного проводника показала, что δ < 10⁻¹⁶."],
      d: [["rule", "Nuqtaviy zaryad atrofidagi har qanday markazdosh sfera orqali oqim bir xil va q/ε₀ ga teng.", "The flux through any sphere centred on a point charge is the same and equals q/ε₀.", "Поток через любую сферу с центром в точечном заряде одинаков и равен q/ε₀."]],
      e: [["E=\\dfrac{q}{4\\pi\\varepsilon_0R^{2}},\\quad \\vec E\\parallel\\vec n", "sfera sirtida", "on the sphere", "на сфере"],
          ["\\Phi=E\\cdot4\\pi R^{2}=\\dfrac{q}{4\\pi\\varepsilon_0R^{2}}\\cdot4\\pi R^{2}=\\dfrac{q}{\\varepsilon_0}", "R qisqaradi", "R cancels", "R сокращается"],
          ["F\\propto r^{-(2+\\delta)}:\\ \\ |\\delta|<10^{-16}", "1/r² qonunining tajribaviy aniqligi", "experimental accuracy of the 1/r² law", "экспериментальная точность закона 1/r²"]],
      a: "el_sphereflux" }),
    s({ t: ["Ixtiyoriy sirt: fazoviy burchak", "An arbitrary surface: solid angle", "Произвольная поверхность: телесный угол"],
      p: [["dΦ = (q/4πε₀)·dΩ, dΩ = dS cos α/r²", "Zaryad ichida: ∮dΩ = 4π, Φ = q/ε₀", "Zaryad tashqarida: kiruvchi va chiquvchi oqimlar tenglashadi, Φ = 0"],
          ["dΦ = (q/4πε₀)·dΩ, dΩ = dS cos α/r²", "Charge inside: ∮dΩ = 4π, Φ = q/ε₀", "Charge outside: incoming and outgoing fluxes cancel, Φ = 0"],
          ["dΦ = (q/4πε₀)·dΩ, dΩ = dS cos α/r²", "Заряд внутри: ∮dΩ = 4π, Φ = q/ε₀", "Заряд снаружи: входящий и выходящий потоки равны, Φ = 0"]],
      n: ["Endi sirt ixtiyoriy shaklda bo‘lsin. Uning dS elementi orqali oqim dΦ = E dS cos α = q dS cos α/(4πε₀r²). Bu yerda dS cos α/r² — zaryad turgan nuqtadan dS yuzacha ko‘rinadigan fazoviy burchak dΩ. Fazoviy burchak — yassi burchakning uch o‘lchovli o‘xshashi: birlik sferadan konus kesib olgan yuza. Demak, dΦ = q dΩ/(4πε₀) — elementar oqim yuzachaning shakliga emas, faqat u ko‘rinadigan fazoviy burchakka bog‘liq. Agar zaryad sirt ichida bo‘lsa, barcha yo‘nalishlar bo‘yicha fazoviy burchaklar yig‘indisi to‘liq sfera, ya’ni 4π, va Φ = q/ε₀. Agar zaryad tashqarida bo‘lsa, har bir konus sirtni ikki marta kesadi: bir marta kirib, bir marta chiqib, bunda fazoviy burchaklar teng, oqimlar esa ishora bilan qarama-qarshi. Natijada to‘la oqim nolga teng bo‘ladi.",
          "Now let the surface have any shape. The flux through its element dS is dΦ = E dS cos α = q dS cos α/(4πε₀r²). Here dS cos α/r² is the solid angle dΩ subtended by the area dS at the charge. A solid angle is the three-dimensional analogue of a plane angle: the area that a cone cuts from a unit sphere. Hence dΦ = q dΩ/(4πε₀): the elementary flux does not depend on the shape of the area, only on the solid angle it subtends. If the charge is inside the surface, the solid angles in all directions add up to the full sphere, 4π, and Φ = q/ε₀. If the charge is outside, each cone crosses the surface twice, once entering and once leaving; the solid angles are equal and the fluxes are opposite in sign. As a result the total flux is zero.",
          "Пусть теперь поверхность имеет произвольную форму. Поток через её элемент dS равен dΦ = E dS cos α = q dS cos α/(4πε₀r²). Здесь dS cos α/r² — телесный угол dΩ, под которым площадка dS видна из точки, где находится заряд. Телесный угол — трёхмерный аналог плоского угла: площадь, которую конус вырезает из единичной сферы. Значит, dΦ = q dΩ/(4πε₀) — элементарный поток зависит не от формы площадки, а лишь от телесного угла, под которым она видна. Если заряд внутри поверхности, телесные углы по всем направлениям в сумме дают полную сферу, то есть 4π, и Φ = q/ε₀. Если заряд снаружи, каждый конус пересекает поверхность дважды — входя и выходя, телесные углы равны, а потоки противоположны по знаку. В итоге полный поток равен нулю."],
      d: [["def", "Fazoviy burchak dΩ = dS cos α/r² — yuzachaning nuqtadan ko‘rinish burchagi; to‘liq fazoviy burchak 4π steradian.", "The solid angle dΩ = dS cos α/r² is the angle an area subtends at a point; the full solid angle is 4π steradians.", "Телесный угол dΩ = dS cos α/r² — угол, под которым площадка видна из точки; полный телесный угол равен 4π стерадиан."]],
      e: [["d\\Phi=\\dfrac{q}{4\\pi\\varepsilon_0}\\,\\dfrac{dS\\cos\\alpha}{r^{2}}=\\dfrac{q}{4\\pi\\varepsilon_0}\\,d\\Omega", "elementar oqim", "elementary flux", "элементарный поток"],
          ["\\oint d\\Omega=4\\pi\\ \\Rightarrow\\ \\Phi=\\dfrac{q}{\\varepsilon_0}", "zaryad ichida", "charge inside", "заряд внутри"],
          ["d\\Omega_{1}=-d\\Omega_{2}\\ \\Rightarrow\\ \\Phi=0", "zaryad tashqarida", "charge outside", "заряд снаружи"]],
      a: "el_solidangle" }),
    s({ t: ["Gauss teoremasi", "Gauss's theorem", "Теорема Гаусса"],
      p: [["Superpozitsiya: oqimlar qo‘shiladi", "Faqat sirt ichidagi zaryadlar hisobga olinadi", "∮E·dS = Σq_ichki/ε₀"],
          ["Superposition: fluxes add", "Only the charges inside the surface count", "∮E·dS = Σq_inside/ε₀"],
          ["Суперпозиция: потоки складываются", "Учитываются лишь заряды внутри поверхности", "∮E·dS = Σq_внутр/ε₀"]],
      n: ["Endi bir nechta zaryad holiga o‘tamiz. Superpozitsiya prinsipiga ko‘ra natijaviy maydon E = ΣEᵢ, demak oqim ham alohida oqimlar yig‘indisiga teng. Ichkaridagi har bir zaryad qᵢ/ε₀ oqim beradi, tashqaridagilar esa nol. Shunday qilib, Gauss teoremasi kelib chiqadi: vakuumdagi elektrostatik maydon kuchlanganligining ixtiyoriy yopiq sirt orqali oqimi shu sirt ichidagi zaryadlar algebraik yig‘indisining ε₀ ga nisbatiga teng. Uzluksiz taqsimotda yig‘indi ichki hajm bo‘yicha ρdV integraliga almashadi. E’tibor bering: sirtdagi maydonga tashqaridagi zaryadlar ham hissa qo‘shadi, lekin ularning to‘la oqimga hissasi nolga teng. Rasmdagi to‘rt zaryaddan uchtasi sirt ichida, shuning uchun oqim (q₁ + q₂ + q₃)/ε₀. Teorema Kulon qonuni va superpozitsiyaning to‘g‘ridan-to‘g‘ri natijasi, lekin u o‘zgaruvchan maydonlar uchun ham to‘g‘ri bo‘lib, Maksvellning birinchi tenglamasiga aylanadi.",
          "Now take several charges. By superposition the resulting field is E = ΣEᵢ, so the flux is also the sum of the separate fluxes. Each charge inside gives qᵢ/ε₀ and each charge outside gives zero. This gives Gauss's theorem: the flux of the electrostatic field in vacuum through any closed surface equals the algebraic sum of the charges inside that surface divided by ε₀. For a continuous distribution the sum is replaced by the integral of ρdV over the enclosed volume. Note that charges outside also contribute to the field on the surface, but their contribution to the total flux is zero. Of the four charges in the picture three are inside, so the flux is (q₁ + q₂ + q₃)/ε₀. The theorem follows directly from Coulomb's law and superposition, but it also holds for changing fields and becomes the first of Maxwell's equations.",
          "Перейдём к нескольким зарядам. По принципу суперпозиции результирующее поле E = ΣEᵢ, значит, и поток равен сумме отдельных потоков. Каждый заряд внутри даёт qᵢ/ε₀, а каждый снаружи — нуль. Так получается теорема Гаусса: поток напряжённости электростатического поля в вакууме через произвольную замкнутую поверхность равен алгебраической сумме зарядов внутри этой поверхности, делённой на ε₀. При непрерывном распределении сумма заменяется интегралом от ρdV по охватываемому объёму. Заметим: внешние заряды тоже вносят вклад в поле на поверхности, но их вклад в полный поток равен нулю. Из четырёх зарядов на рисунке три находятся внутри, поэтому поток равен (q₁ + q₂ + q₃)/ε₀. Теорема — прямое следствие закона Кулона и суперпозиции, но она верна и для переменных полей и становится первым уравнением Максвелла."],
      d: [["law", "Gauss teoremasi: vakuumda E vektorining ixtiyoriy yopiq sirt orqali oqimi sirt ichidagi zaryadlar yig‘indisining ε₀ ga nisbatiga teng.", "Gauss's theorem: in vacuum the flux of E through any closed surface equals the total charge inside divided by ε₀.", "Теорема Гаусса: в вакууме поток E через любую замкнутую поверхность равен суммарному заряду внутри, делённому на ε₀."],
          ["note", "Sirtdagi maydon barcha zaryadlarga bog‘liq, ammo to‘la oqim faqat ichki zaryadlarga bog‘liq.", "The field on the surface depends on all charges, but the total flux depends only on the charges inside.", "Поле на поверхности зависит от всех зарядов, а полный поток — только от зарядов внутри."]],
      e: [["\\oint_S\\vec E\\cdot d\\vec S=\\sum_i\\oint_S\\vec E_i\\cdot d\\vec S", "superpozitsiya", "superposition", "суперпозиция"],
          ["\\oint_S\\vec E\\cdot d\\vec S=\\dfrac{1}{\\varepsilon_0}\\sum_{in}q_i", "Gauss teoremasi", "Gauss's theorem", "теорема Гаусса"],
          ["\\oint_S\\vec E\\cdot d\\vec S=\\dfrac{1}{\\varepsilon_0}\\int_V\\rho\\,dV", "uzluksiz taqsimot", "continuous distribution", "непрерывное распределение"]],
      a: "el_gauss" }),
    s({ t: ["Masala: kub markazidagi zaryad", "Problem: a charge at the centre of a cube", "Задача: заряд в центре куба"],
      p: [["Kub markazida q zaryad: bitta yoq orqali oqim?", "Simmetriya: oltita yoq teng", "Φ₁ = q/(6ε₀) — integral hisoblamasdan"],
          ["A charge q at the centre of a cube: flux through one face?", "Symmetry: all six faces are equal", "Φ₁ = q/(6ε₀), without computing an integral"],
          ["Заряд q в центре куба: поток через одну грань?", "Симметрия: все шесть граней равноправны", "Φ₁ = q/(6ε₀) — без вычисления интеграла"]],
      n: ["Gauss teoremasining kuchi shundaki, u ba’zan murakkab integralni hisoblamasdan javob beradi. Kub markazida q nuqtaviy zaryad bor. Kubning bitta yog‘i orqali oqim qancha? Bevosita hisoblash uchun kvadrat yoq bo‘yicha E·dS ni integrallash kerak — bu ancha qiyin. Gauss teoremasiga ko‘ra kubning olti yog‘i orqali to‘la oqim q/ε₀. Zaryad markazda bo‘lgani uchun oltita yoq mutlaqo bir xil sharoitda, demak har biridan teng oqim o‘tadi: Φ₁ = q/(6ε₀). Shunga o‘xshash, agar zaryad kubning uchida bo‘lsa, uni sakkizta bir xil kub o‘rab oladi va bizning kubga to‘la oqimning sakkizdan biri to‘g‘ri keladi; zaryadga tegib turgan uchta yoq orqali oqim nol, chunki maydon ularga parallel. Bunday simmetriya mulohazalari masalalarni yechishda juda foydali.",
          "The strength of Gauss's theorem is that it sometimes gives the answer without a difficult integral. A point charge q sits at the centre of a cube. What is the flux through one face? A direct calculation means integrating E·dS over a square face, which is quite hard. By Gauss's theorem the total flux through the six faces is q/ε₀. Since the charge is at the centre, all six faces are in exactly the same situation, so equal flux passes through each: Φ₁ = q/(6ε₀). Similarly, if the charge is at a corner of the cube, eight identical cubes surround it and our cube receives one eighth of the total flux; the flux through the three faces touching the charge is zero because the field is parallel to them. Symmetry arguments like this are very useful in solving problems.",
          "Сила теоремы Гаусса в том, что иногда она даёт ответ без вычисления сложного интеграла. В центре куба находится точечный заряд q. Каков поток через одну грань? Прямой расчёт требует интегрирования E·dS по квадратной грани — это довольно трудно. По теореме Гаусса полный поток через шесть граней равен q/ε₀. Так как заряд в центре, все шесть граней находятся в совершенно одинаковых условиях, и через каждую проходит одинаковый поток: Φ₁ = q/(6ε₀). Аналогично, если заряд в вершине куба, его окружают восемь одинаковых кубов, и на наш куб приходится восьмая часть полного потока; поток через три грани, касающиеся заряда, равен нулю, так как поле им параллельно. Такие соображения симметрии очень полезны при решении задач."],
      d: [["rule", "Agar sirtning bir nechta qismi simmetriya tufayli teng sharoitda bo‘lsa, to‘la oqim ular orasida teng bo‘linadi.", "If several parts of a surface are equivalent by symmetry, the total flux is shared equally among them.", "Если несколько частей поверхности равноправны по симметрии, полный поток делится между ними поровну."]],
      e: [["\\Phi_{6}=\\dfrac{q}{\\varepsilon_0}\\ \\Rightarrow\\ \\Phi_1=\\dfrac{q}{6\\varepsilon_0}", "markazdagi zaryad", "charge at the centre", "заряд в центре"],
          ["\\Phi'=\\dfrac{q}{8\\varepsilon_0}", "kub uchidagi zaryad", "charge at a corner", "заряд в вершине"]],
      a: "el_cube" }),
    s({ t: ["Gauss teoremasining differensial shakli", "The differential form of Gauss's theorem", "Дифференциальная форма теоремы Гаусса"],
      p: [["Kichik hajmdan chiquvchi oqim: dΦ = div E·dV", "Ostrogradskiy–Gauss teoremasi: ∮E·dS = ∫div E dV", "div E = ρ/ε₀ — Maksvellning birinchi tenglamasi"],
          ["Flux out of a small volume: dΦ = div E·dV", "Divergence theorem: ∮E·dS = ∫div E dV", "div E = ρ/ε₀ is Maxwell's first equation"],
          ["Поток из малого объёма: dΦ = div E·dV", "Теорема Остроградского–Гаусса: ∮E·dS = ∫div E dV", "div E = ρ/ε₀ — первое уравнение Максвелла"]],
      n: ["Gauss teoremasi integral shaklda sirt bo‘yicha ma’lumot beradi. Uni har bir nuqtaga tegishli qilib yozish uchun kichik dx·dy·dz parallelepipedni qaraymiz. x o‘qiga tik ikki yoq orqali oqimlar ayirmasi [Eₓ(x + dx) − Eₓ(x)]dy dz = (∂Eₓ/∂x)dV ga teng. Uchta yo‘nalish bo‘yicha qo‘shsak, kichik hajmdan chiquvchi to‘la oqim (∂Eₓ/∂x + ∂E_y/∂y + ∂E_z/∂z)dV bo‘ladi. Qavs ichidagi ifoda E vektorining divergensiyasi deyiladi va maydonning shu nuqtadagi «manbaligini» ko‘rsatadi. Ostrogradskiy–Gauss matematik teoremasiga ko‘ra yopiq sirt orqali oqim hajm bo‘yicha divergensiya integraliga teng. Uni Gauss teoremasiga qo‘ysak va bu tenglik ixtiyoriy hajm uchun bajarilishini hisobga olsak, div E = ρ/ε₀ kelib chiqadi. Demak, zaryad yo‘q joyda maydon divergensiyasi nol: kuch chiziqlari u yerda boshlanmaydi va tugamaydi.",
          "In integral form Gauss's theorem gives information about a surface. To state it at each point, consider a small box dx·dy·dz. The difference of the fluxes through the two faces perpendicular to x is [Eₓ(x + dx) − Eₓ(x)]dy dz = (∂Eₓ/∂x)dV. Adding the three directions, the total flux out of the small volume is (∂Eₓ/∂x + ∂E_y/∂y + ∂E_z/∂z)dV. The expression in brackets is called the divergence of E and shows how much the field is “sourced” at that point. By the mathematical divergence theorem of Ostrogradsky and Gauss, the flux through a closed surface equals the volume integral of the divergence. Putting this into Gauss's theorem and noting that the equality holds for any volume gives div E = ρ/ε₀. So where there is no charge the divergence of the field is zero: field lines neither start nor end there.",
          "В интегральной форме теорема Гаусса даёт сведения о поверхности. Чтобы записать её для каждой точки, рассмотрим малый параллелепипед dx·dy·dz. Разность потоков через две грани, перпендикулярные оси x, равна [Eₓ(x + dx) − Eₓ(x)]dy dz = (∂Eₓ/∂x)dV. Складывая три направления, получаем полный поток из малого объёма (∂Eₓ/∂x + ∂E_y/∂y + ∂E_z/∂z)dV. Выражение в скобках называют дивергенцией вектора E; оно показывает «источниковость» поля в данной точке. По математической теореме Остроградского–Гаусса поток через замкнутую поверхность равен объёмному интегралу дивергенции. Подставив это в теорему Гаусса и учтя, что равенство верно для любого объёма, получаем div E = ρ/ε₀. Значит, там, где нет заряда, дивергенция поля равна нулю: силовые линии там не начинаются и не кончаются."],
      d: [["def", "Divergensiya div E = ∂Eₓ/∂x + ∂E_y/∂y + ∂E_z/∂z — birlik hajmdan chiquvchi oqim; maydon manbalarining zichligini ko‘rsatadi.", "The divergence div E = ∂Eₓ/∂x + ∂E_y/∂y + ∂E_z/∂z is the flux out of unit volume; it shows the density of field sources.", "Дивергенция div E = ∂Eₓ/∂x + ∂E_y/∂y + ∂E_z/∂z — поток из единичного объёма; показывает плотность источников поля."],
          ["law", "Gauss teoremasining differensial shakli: div E = ρ/ε₀.", "Differential form of Gauss's theorem: div E = ρ/ε₀.", "Дифференциальная форма теоремы Гаусса: div E = ρ/ε₀."]],
      e: [["d\\Phi_x=\\left[E_x(x+dx)-E_x(x)\\right]dy\\,dz=\\dfrac{\\partial E_x}{\\partial x}\\,dV", "ikki qarama-qarshi yoq", "two opposite faces", "две противоположные грани"],
          ["\\oint_S\\vec E\\cdot d\\vec S=\\int_V\\nabla\\cdot\\vec E\\,dV", "Ostrogradskiy–Gauss teoremasi", "divergence theorem", "теорема Остроградского–Гаусса"],
          ["\\int_V\\nabla\\cdot\\vec E\\,dV=\\dfrac{1}{\\varepsilon_0}\\int_V\\rho\\,dV\\ \\Rightarrow\\ \\nabla\\cdot\\vec E=\\dfrac{\\rho}{\\varepsilon_0}", "ixtiyoriy V uchun", "for any V", "для любого V"]],
      a: "el_div" }),
    s({ t: ["Teoremaning fizik ma’nosi", "Physical meaning of the theorem", "Физический смысл теоремы"],
      p: [["Kuch chiziqlari faqat zaryadlarda boshlanadi va tugaydi", "Gauss teoremasi ⇔ 1/r² qonuni", "Simmetrik masalalarda maydonni topishning qulay usuli"],
          ["Field lines start and end only on charges", "Gauss's theorem ⇔ the 1/r² law", "A convenient way to find fields in symmetric problems"],
          ["Силовые линии начинаются и кончаются лишь на зарядах", "Теорема Гаусса ⇔ закон 1/r²", "Удобный способ найти поле в симметричных задачах"]],
      n: ["Gauss teoremasining fizik mazmunini yana bir bor ta’kidlaymiz. Birinchidan, u zaryadlar elektr maydonning manbalari ekanini aytadi: kuch chiziqlari musbat zaryaddan chiqadi, manfiyga kiradi va bo‘sh fazoda uzilmaydi. Ikkinchidan, teorema Kulon qonunidagi aynan ikkinchi daraja bilan chambarchas bog‘liq — boshqa daraja uchun oqim sirtning o‘lchamiga bog‘liq bo‘lib qolardi. Uchinchidan, teorema yolg‘iz o‘zi maydonni topishga yetmaydi: u faqat bitta skalyar tenglama, maydon esa vektor. Lekin zaryad taqsimoti yuqori simmetriyaga ega bo‘lsa — sferik, silindrik yoki tekis — maydon yo‘nalishi va qaysi sirtlarda u o‘zgarmasligi oldindan ma’lum bo‘ladi. Shunda E ni integral ostidan chiqarib, maydonni bir qatorda topamiz. Keyingi ma’ruzada bu usulni muhim misollarda qo‘llaymiz.",
          "Let us stress once more the physical content of Gauss's theorem. First, it says that charges are the sources of the electric field: field lines leave positive charges, enter negative ones and do not break off in empty space. Second, the theorem is tied precisely to the second power in Coulomb's law; for any other power the flux would depend on the size of the surface. Third, the theorem alone is not enough to find the field: it is a single scalar equation, while the field is a vector. But if the charge distribution has high symmetry, spherical, cylindrical or planar, we know in advance the direction of the field and on which surfaces it is constant. Then E can be taken outside the integral and the field found in one line. In the next lecture we apply this method to important examples.",
          "Ещё раз подчеркнём физическое содержание теоремы Гаусса. Во-первых, она утверждает, что заряды — источники электрического поля: силовые линии выходят из положительных зарядов, входят в отрицательные и не обрываются в пустом пространстве. Во-вторых, теорема тесно связана именно со второй степенью в законе Кулона: при другой степени поток зависел бы от размеров поверхности. В-третьих, одной теоремы недостаточно для нахождения поля: это одно скалярное уравнение, а поле — вектор. Но если распределение заряда обладает высокой симметрией — сферической, цилиндрической или плоской, — направление поля и поверхности, на которых оно постоянно, известны заранее. Тогда E выносится из-под интеграла, и поле находится в одну строку. На следующей лекции применим этот метод к важным примерам."],
      d: [["note", "Gauss teoremasi Kulon qonunining 1/r² ko‘rinishiga ekvivalent; boshqa daraja uchun u bajarilmaydi.", "Gauss's theorem is equivalent to the 1/r² form of Coulomb's law; it fails for any other power.", "Теорема Гаусса эквивалентна виду 1/r² закона Кулона; при другой степени она не выполняется."]],
      e: [["\\nabla\\cdot\\vec E=0\\quad (\\rho=0)", "zaryadsiz sohada manba yo‘q", "no sources where there is no charge", "в области без зарядов источников нет"],
          ["\\oint E\\,dS=E\\oint dS\\quad (E\\big|_{S}=\\text{const})", "simmetriyada E integraldan chiqadi", "with symmetry E comes out of the integral", "при симметрии E выносится из-под интеграла"]],
      a: "el_gauss" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["Oqim: Φ = ∫E·dS", "Gauss teoremasi: ∮E·dS = q_ichki/ε₀", "Differensial shakl: div E = ρ/ε₀"],
          ["Flux: Φ = ∫E·dS", "Gauss's theorem: ∮E·dS = q_inside/ε₀", "Differential form: div E = ρ/ε₀"],
          ["Поток: Φ = ∫E·dS", "Теорема Гаусса: ∮E·dS = q_внутр/ε₀", "Дифференциальная форма: div E = ρ/ε₀"]],
      n: ["Xulosa qilamiz. Kuchlanganlik vektorining oqimi yuzani kesib o‘tuvchi kuch chiziqlari sonini tavsiflaydi. Nuqtaviy zaryad uchun yopiq sirt orqali oqim sirt shakliga bog‘liq emas: zaryad ichkarida bo‘lsa q/ε₀, tashqarida bo‘lsa nol. Superpozitsiya yordamida Gauss teoremasini oldik: yopiq sirt orqali oqim ichki zaryadlar yig‘indisining ε₀ ga nisbatiga teng. Kichik hajm uchun yozib, differensial shakl div E = ρ/ε₀ ni topdik — bu Maksvellning birinchi tenglamasi. Teorema Kulon qonunidagi 1/r² ko‘rinish bilan teng kuchli. Nazorat savollari: zaryad kubning uchida tursa, kub orqali oqim qancha? Nima uchun sirtdagi maydon tashqi zaryadlarga bog‘liq bo‘lsa ham, oqim bog‘liq emas? Agar Kulon qonuni 1/r³ bo‘lganida nima o‘zgarardi? Keyingi ma’ruzada Gauss teoremasi yordamida tekislik, sfera va silindr maydonlarini topamiz.",
          "To sum up. The flux of the field strength describes the number of field lines crossing an area. For a point charge the flux through a closed surface does not depend on the shape of the surface: it is q/ε₀ if the charge is inside and zero if it is outside. Using superposition we obtained Gauss's theorem: the flux through a closed surface equals the total charge inside divided by ε₀. Writing it for a small volume we found the differential form div E = ρ/ε₀, Maxwell's first equation. The theorem is equivalent to the 1/r² form of Coulomb's law. Review questions: if a charge sits at a corner of a cube, what is the flux through the cube? Why does the flux not depend on outside charges even though the field on the surface does? What would change if Coulomb's law were 1/r³? In the next lecture we use Gauss's theorem to find the fields of a plane, a sphere and a cylinder.",
          "Подведём итоги. Поток вектора напряжённости характеризует число силовых линий, пересекающих площадку. Для точечного заряда поток через замкнутую поверхность не зависит от её формы: он равен q/ε₀, если заряд внутри, и нулю, если снаружи. С помощью суперпозиции мы получили теорему Гаусса: поток через замкнутую поверхность равен суммарному заряду внутри, делённому на ε₀. Записав её для малого объёма, нашли дифференциальную форму div E = ρ/ε₀ — первое уравнение Максвелла. Теорема равносильна закону Кулона в форме 1/r². Контрольные вопросы: каков поток через куб, если заряд находится в его вершине? Почему поток не зависит от внешних зарядов, хотя поле на поверхности от них зависит? Что изменилось бы, если бы закон Кулона имел вид 1/r³? На следующей лекции с помощью теоремы Гаусса найдём поля плоскости, сферы и цилиндра."],
      d: [["note", "Asosiy formulalar: dΦ = E·dS; ∮E·dS = Σq/ε₀ = (1/ε₀)∫ρdV; ∇·E = ρ/ε₀.", "Key formulas: dΦ = E·dS; ∮E·dS = Σq/ε₀ = (1/ε₀)∫ρdV; ∇·E = ρ/ε₀.", "Основные формулы: dΦ = E·dS; ∮E·dS = Σq/ε₀ = (1/ε₀)∫ρdV; ∇·E = ρ/ε₀."]],
      e: [["\\oint_S\\vec E\\cdot d\\vec S=\\dfrac{q_{in}}{\\varepsilon_0}", "integral shakl", "integral form", "интегральная форма"],
          ["\\nabla\\cdot\\vec E=\\dfrac{\\rho}{\\varepsilon_0}", "differensial shakl", "differential form", "дифференциальная форма"]],
      a: "el_closedflux" }),
  ]);

  /* =============== 4-ma'ruza =============== */
  E.lec("L04", ["Gauss teoremasining tatbiqlari", "Applications of Gauss's theorem", "Применения теоремы Гаусса"], [
    s({ t: ["Gauss sirtini tanlash usuli", "Choosing a Gaussian surface", "Выбор гауссовой поверхности"],
      p: [["1) Simmetriyadan E yo‘nalishini aniqlash", "2) Sirt qismlarida E = const yoki E ⊥ n bo‘lsin", "3) Oqimni hisoblab, ichki zaryadga tenglash"],
          ["1) Use symmetry to find the direction of E", "2) On each part of the surface E = const or E ⊥ n", "3) Compute the flux and set it equal to the charge inside"],
          ["1) Из симметрии определить направление E", "2) На частях поверхности E = const или E ⊥ n", "3) Вычислить поток и приравнять внутреннему заряду"]],
      n: ["Gauss teoremasi bilan maydonni topish bir xil reja asosida olib boriladi. Avval zaryad taqsimotining simmetriyasidan maydon yo‘nalishini aniqlaymiz: sferik simmetriyada maydon radial, silindrikda o‘qqa tik, tekislikda esa tekislikka tik bo‘ladi. So‘ng shunday yopiq sirt — Gauss sirti — tanlaymizki, uning har bir qismida yo maydon normal bo‘ylab va kattaligi o‘zgarmas, yo maydon sirtga urinma bo‘lsin. Birinchi turdagi qismlarda oqim E·S, ikkinchilarida nol. Shundan keyin oqimni sirt ichidagi zaryadning ε₀ ga nisbatiga tenglaymiz va E ni topamiz. Bu usul faqat yuqori simmetriyali masalalarda ishlaydi, lekin aynan shunday masalalar amalda eng ko‘p uchraydi: kondensatorlar, kabellar, zaryadlangan sharlar. Rasmda tekislik uchun silindrik Gauss sirti tanlangan.",
          "Finding a field with Gauss's theorem always follows the same plan. First we use the symmetry of the charge distribution to find the direction of the field: with spherical symmetry the field is radial, with cylindrical symmetry it is perpendicular to the axis, and for a plane it is perpendicular to the plane. Then we choose a closed surface, the Gaussian surface, such that on each of its parts either the field is along the normal and constant in size, or the field is tangent to the surface. On parts of the first kind the flux is E·S, on the second kind zero. Then we set the flux equal to the enclosed charge divided by ε₀ and solve for E. The method works only for highly symmetric problems, but these are exactly the ones met most often in practice: capacitors, cables, charged spheres. In the picture a cylindrical Gaussian surface is chosen for a plane.",
          "Нахождение поля по теореме Гаусса всегда идёт по одному плану. Сначала по симметрии распределения заряда определяют направление поля: при сферической симметрии поле радиально, при цилиндрической перпендикулярно оси, у плоскости — перпендикулярно плоскости. Затем выбирают замкнутую поверхность — гауссову поверхность — так, чтобы на каждой её части либо поле было направлено по нормали и постоянно по величине, либо касалось поверхности. На частях первого типа поток равен E·S, на частях второго — нулю. После этого приравнивают поток охватываемому заряду, делённому на ε₀, и находят E. Метод работает лишь в задачах с высокой симметрией, но именно они чаще всего встречаются на практике: конденсаторы, кабели, заряженные шары. На рисунке для плоскости выбрана цилиндрическая гауссова поверхность."],
      d: [["def", "Gauss sirti — maydonni Gauss teoremasi yordamida hisoblash uchun tanlangan xayoliy yopiq sirt.", "A Gaussian surface is an imaginary closed surface chosen to compute a field with Gauss's theorem.", "Гауссова поверхность — воображаемая замкнутая поверхность, выбранная для расчёта поля по теореме Гаусса."],
          ["rule", "Gauss sirtining har bir qismida yo E ∥ n va E = const, yo E ⊥ n bo‘lishi kerak.", "On each part of the Gaussian surface either E ∥ n with E constant, or E ⊥ n.", "На каждой части гауссовой поверхности либо E ∥ n и E = const, либо E ⊥ n."]],
      e: [["\\oint\\vec E\\cdot d\\vec S=\\sum_k E_kS_k=\\dfrac{q_{in}}{\\varepsilon_0}", "usulning umumiy ko‘rinishi", "general form of the method", "общий вид метода"]],
      a: "el_plane" }),
    s({ t: ["Cheksiz zaryadlangan tekislik", "An infinite charged plane", "Бесконечная заряженная плоскость"],
      p: [["Maydon tekislikka tik, ikki tomonda simmetrik", "Gauss sirti — tekislikni kesuvchi silindr", "E = σ/(2ε₀) — masofaga bog‘liq emas"],
          ["The field is perpendicular to the plane and symmetric on both sides", "Gaussian surface: a cylinder through the plane", "E = σ/(2ε₀), independent of distance"],
          ["Поле перпендикулярно плоскости и симметрично с обеих сторон", "Гауссова поверхность — цилиндр, пересекающий плоскость", "E = σ/(2ε₀) — не зависит от расстояния"]],
      n: ["Sirt zichligi σ bo‘lgan cheksiz tekislik maydonini topamiz. Simmetriyadan maydon tekislikka tik va tekislikdan bir xil masofadagi nuqtalarda bir xil, ikki tomonda esa qarama-qarshi yo‘nalgan. Gauss sirti sifatida o‘qi tekislikka tik bo‘lgan, asoslari S yuzali silindr olamiz. Yon sirtda maydon sirtga urinma, oqim nol. Ikki asosda maydon normal bo‘ylab tashqariga yo‘nalgan va har biridan E·S oqim chiqadi, jami 2ES. Silindr ichidagi zaryad σS. Gauss teoremasidan 2ES = σS/ε₀, ya’ni E = σ/(2ε₀). Natija masofaga bog‘liq emas: tekislik maydoni bir jinsli. Rasmda silindr uzunligi o‘zgarsa ham, oqim va maydon o‘zgarmasligi ko‘rinadi. Albatta, real plastinka chekli, ammo uning o‘lchamlariga nisbatan yaqin nuqtalarda bu formula yaxshi bajariladi.",
          "Let us find the field of an infinite plane with surface charge density σ. By symmetry the field is perpendicular to the plane, the same at points equally far from it, and opposite on the two sides. As the Gaussian surface take a cylinder with its axis perpendicular to the plane and end faces of area S. On the side surface the field is tangent, so the flux is zero. At the two ends the field points outward along the normal and each gives a flux E·S, 2ES in total. The charge inside the cylinder is σS. Gauss's theorem gives 2ES = σS/ε₀, that is E = σ/(2ε₀). The result does not depend on distance: the field of a plane is uniform. The picture shows that changing the length of the cylinder changes neither the flux nor the field. A real plate is finite, of course, but at points close to it compared with its size the formula holds well.",
          "Найдём поле бесконечной плоскости с поверхностной плотностью заряда σ. По симметрии поле перпендикулярно плоскости, одинаково в точках, равноудалённых от неё, и противоположно направлено по разные стороны. В качестве гауссовой поверхности возьмём цилиндр с осью, перпендикулярной плоскости, и основаниями площадью S. На боковой поверхности поле касательно, поток равен нулю. На двух основаниях поле направлено наружу по нормали, и каждое даёт поток E·S, всего 2ES. Заряд внутри цилиндра σS. Теорема Гаусса даёт 2ES = σS/ε₀, то есть E = σ/(2ε₀). Результат не зависит от расстояния: поле плоскости однородно. На рисунке видно, что при изменении длины цилиндра ни поток, ни поле не меняются. Реальная пластина, конечно, ограничена, но в точках, близких к ней по сравнению с её размерами, формула хорошо выполняется."],
      d: [["law", "Cheksiz tekis zaryadlangan tekislik maydoni bir jinsli: E = σ/(2ε₀), tekislikka tik yo‘nalgan.", "The field of an infinite uniformly charged plane is uniform: E = σ/(2ε₀), perpendicular to the plane.", "Поле бесконечной равномерно заряженной плоскости однородно: E = σ/(2ε₀), перпендикулярно плоскости."]],
      e: [["\\Phi_{1}=0,\\quad \\Phi_{2}=2ES", "yon sirt (1) va asoslar (2) orqali oqim", "flux through the side (1) and the ends (2)", "поток через боковую поверхность (1) и основания (2)"],
          ["2ES=\\dfrac{\\sigma S}{\\varepsilon_0}", "Gauss teoremasi", "Gauss's theorem", "теорема Гаусса"],
          ["E=\\dfrac{\\sigma}{2\\varepsilon_0}", "tekislik maydoni", "field of a plane", "поле плоскости"]],
      a: "el_plane" }),
    s({ t: ["Ikki parallel tekislik", "Two parallel planes", "Две параллельные плоскости"],
      p: [["+σ va −σ zaryadlangan tekisliklar", "Ichkarida maydonlar qo‘shiladi: E = σ/ε₀", "Tashqarida yo‘qoladi: E = 0 — yassi kondensator modeli"],
          ["Planes charged +σ and −σ", "Between them the fields add: E = σ/ε₀", "Outside they cancel: E = 0, a model of a parallel-plate capacitor"],
          ["Плоскости с зарядами +σ и −σ", "Между ними поля складываются: E = σ/ε₀", "Снаружи взаимно уничтожаются: E = 0 — модель плоского конденсатора"]],
      n: ["Endi bir-biriga parallel, +σ va −σ zaryadlangan ikki tekislikni olaylik. Har biri σ/(2ε₀) kattalikdagi bir jinsli maydon hosil qiladi; musbat tekislik maydoni undan chiqib ketadi, manfiyniki unga kiradi. Superpozitsiya bo‘yicha tekisliklar orasida ikkala maydon bir tomonga yo‘nalgan va qo‘shiladi: E = σ/ε₀. Tashqi sohalarda esa maydonlar qarama-qarshi va bir-birini yo‘qotadi: E = 0. Shunday qilib, butun maydon tekisliklar orasida to‘plangan va bir jinsli — bu yassi kondensatorning ideal modeli. Rasmda kuch chiziqlari musbat plastinkadan manfiyga parallel o‘tadi. Real kondensatorda plastinkalar chetida maydon bir jinsli emas va biroz tashqariga chiqadi, lekin agar plastinkalar orasidagi masofa ularning o‘lchamlaridan ancha kichik bo‘lsa, bu chet effektlarini hisobga olmasa bo‘ladi.",
          "Now take two parallel planes charged +σ and −σ. Each creates a uniform field of size σ/(2ε₀); the field of the positive plane points away from it and that of the negative plane points towards it. By superposition, between the planes both fields point the same way and add: E = σ/ε₀. In the outer regions the fields are opposite and cancel: E = 0. So the whole field is concentrated between the planes and is uniform; this is the ideal model of a parallel-plate capacitor. In the picture the field lines run parallel from the positive plate to the negative one. In a real capacitor the field near the edges is not uniform and leaks out a little, but if the gap is much smaller than the size of the plates, these edge effects can be ignored.",
          "Возьмём теперь две параллельные плоскости с зарядами +σ и −σ. Каждая создаёт однородное поле величиной σ/(2ε₀); поле положительной плоскости направлено от неё, отрицательной — к ней. По суперпозиции между плоскостями оба поля направлены в одну сторону и складываются: E = σ/ε₀. Во внешних областях поля противоположны и уничтожаются: E = 0. Таким образом, всё поле сосредоточено между плоскостями и однородно — это идеальная модель плоского конденсатора. На рисунке силовые линии идут параллельно от положительной пластины к отрицательной. В реальном конденсаторе у краёв пластин поле неоднородно и немного выходит наружу, но если зазор много меньше размеров пластин, этими краевыми эффектами можно пренебречь."],
      d: [["rule", "Qarama-qarshi zaryadlangan ikki parallel tekislik orasida maydon E = σ/ε₀, tashqarida nolga teng.", "Between two oppositely charged parallel planes the field is E = σ/ε₀; outside it is zero.", "Между двумя разноимённо заряженными параллельными плоскостями поле E = σ/ε₀, снаружи оно равно нулю."]],
      e: [["E_{in}=\\dfrac{\\sigma}{2\\varepsilon_0}+\\dfrac{\\sigma}{2\\varepsilon_0}=\\dfrac{\\sigma}{\\varepsilon_0}", "orada maydonlar qo‘shiladi", "between the planes the fields add", "между плоскостями поля складываются"],
          ["E_{out}=\\dfrac{\\sigma}{2\\varepsilon_0}-\\dfrac{\\sigma}{2\\varepsilon_0}=0", "tashqarida yo‘qoladi", "outside they cancel", "снаружи уничтожаются"]],
      a: "el_twoplanes" }),
    s({ t: ["Zaryadlangan sferik sirt", "A charged spherical shell", "Заряженная сферическая поверхность"],
      p: [["Ichkarida (r < R) zaryad yo‘q: E = 0", "Tashqarida (r > R): E = q/(4πε₀r²)", "Sirtda maydon sakraydi: σ/ε₀ ga"],
          ["Inside (r < R) there is no charge: E = 0", "Outside (r > R): E = q/(4πε₀r²)", "At the surface the field jumps by σ/ε₀"],
          ["Внутри (r < R) заряда нет: E = 0", "Снаружи (r > R): E = q/(4πε₀r²)", "На поверхности поле скачком меняется на σ/ε₀"]],
      n: ["R radiusli sfera sirtida q zaryad tekis taqsimlangan. Simmetriya bo‘yicha maydon radial va faqat markazgacha bo‘lgan masofaga bog‘liq. Gauss sirti sifatida radiusi r bo‘lgan markazdosh sfera olamiz; unda maydon o‘zgarmas va normal bo‘ylab, shuning uchun oqim E·4πr². Agar r > R bo‘lsa, ichki zaryad q va E = q/(4πε₀r²) — tashqi maydon xuddi butun zaryad markazga to‘plangandek. Agar r < R bo‘lsa, Gauss sirti ichida zaryad yo‘q va E = 0: zaryadlangan sfera ichida maydon umuman bo‘lmaydi. Bu natija juda muhim: sferaning har bir nuqtasidan ichkaridagi nuqtaga keladigan maydonlar aniq kompensatsiyalanadi, chunki yaqin qismning zaryadi kichik, uzoqniki katta, va bu 1/r² qonuni bilan aynan tenglashadi. Grafikda sirtda maydon noldan σ/ε₀ gacha sakraydi.",
          "A charge q is spread uniformly over the surface of a sphere of radius R. By symmetry the field is radial and depends only on the distance from the centre. As the Gaussian surface take a concentric sphere of radius r; on it the field is constant and along the normal, so the flux is E·4πr². If r > R, the enclosed charge is q and E = q/(4πε₀r²): the outside field is as if the whole charge were at the centre. If r < R, there is no charge inside the Gaussian surface and E = 0: there is no field at all inside a charged sphere. This result is very important: the fields reaching an inside point from different parts of the sphere cancel exactly, because the nearer part has less charge and the farther part more, and this balances exactly thanks to the 1/r² law. In the graph the field jumps from zero to σ/ε₀ at the surface.",
          "Заряд q равномерно распределён по поверхности сферы радиуса R. По симметрии поле радиально и зависит только от расстояния до центра. В качестве гауссовой поверхности возьмём концентрическую сферу радиуса r; на ней поле постоянно и направлено по нормали, поэтому поток равен E·4πr². Если r > R, внутри заряд q и E = q/(4πε₀r²) — внешнее поле такое, как если бы весь заряд находился в центре. Если r < R, внутри гауссовой поверхности заряда нет и E = 0: внутри заряженной сферы поля нет вовсе. Этот результат очень важен: поля, приходящие во внутреннюю точку от разных частей сферы, точно компенсируются, потому что у ближней части заряд меньше, у дальней больше, и это в точности уравновешивается законом 1/r². На графике поле на поверхности скачком возрастает от нуля до σ/ε₀."],
      d: [["law", "Tekis zaryadlangan sferik sirt ichida maydon yo‘q, tashqarida esa maydon butun zaryad markazda to‘plangandagidek.", "Inside a uniformly charged spherical shell there is no field; outside, the field is as if the whole charge were at the centre.", "Внутри равномерно заряженной сферической поверхности поля нет, снаружи поле такое, как если бы весь заряд был в центре."]],
      e: [["E\\cdot4\\pi r^{2}=\\dfrac{q_{in}}{\\varepsilon_0}", "Gauss teoremasi", "Gauss's theorem", "теорема Гаусса"],
          ["r<R:\\ E=0;\\qquad r>R:\\ E=\\dfrac{q}{4\\pi\\varepsilon_0r^{2}}", "ichki va tashqi maydon", "field inside and outside", "поле внутри и снаружи"],
          ["E(R+0)=\\dfrac{q}{4\\pi\\varepsilon_0R^{2}}=\\dfrac{\\sigma}{\\varepsilon_0}", "sirt yonidagi maydon", "field just outside the surface", "поле у самой поверхности"]],
      a: "el_shell" }),
    s({ t: ["Hajmiy zaryadlangan shar", "A uniformly charged ball", "Равномерно заряженный шар"],
      p: [["Zaryad hajm bo‘yicha tekis: ρ = 3q/(4πR³)", "Ichkarida E = ρr/(3ε₀) — chiziqli o‘sadi", "Tashqarida E = q/(4πε₀r²); sirtda uzluksiz"],
          ["Charge spread evenly through the volume: ρ = 3q/(4πR³)", "Inside E = ρr/(3ε₀), growing linearly", "Outside E = q/(4πε₀r²); continuous at the surface"],
          ["Заряд равномерно распределён по объёму: ρ = 3q/(4πR³)", "Внутри E = ρr/(3ε₀) — растёт линейно", "Снаружи E = q/(4πε₀r²); на поверхности непрерывно"]],
      n: ["Endi zaryad shar hajmi bo‘yicha tekis taqsimlangan bo‘lsin, hajmiy zichlik ρ = 3q/(4πR³). Shar tashqarisida natija avvalgidek: E = q/(4πε₀r²). Shar ichida esa radiusi r bo‘lgan Gauss sferasi faqat zaryadning bir qismini o‘rab oladi: q_ichki = ρ·(4/3)πr³ = q·r³/R³. Gauss teoremasidan E·4πr² = ρ·(4/3)πr³/ε₀, bundan E = ρr/(3ε₀). Demak, shar ichida maydon markazdan masofaga chiziqli proporsional o‘sadi, markazda esa nolga teng. Shar sirtida ikkala formula bir xil qiymat q/(4πε₀R²) beradi, shuning uchun maydon uzluksiz, sferik sirtdagidek sakramaydi. Grafikdagi chiziqli o‘sish va keyingi 1/r² kamayish yaqqol ko‘rinadi. Xuddi shunday bog‘lanish gravitatsiyada bor: bir jinsli sayyora ichida erkin tushish tezlanishi markazgacha masofaga proporsional.",
          "Now let the charge be spread evenly through the volume of the ball, with volume density ρ = 3q/(4πR³). Outside the ball the result is as before: E = q/(4πε₀r²). Inside, a Gaussian sphere of radius r encloses only part of the charge: q_inside = ρ·(4/3)πr³ = q·r³/R³. Gauss's theorem gives E·4πr² = ρ·(4/3)πr³/ε₀, so E = ρr/(3ε₀). So inside the ball the field grows linearly with distance from the centre and is zero at the centre. At the surface both formulas give the same value q/(4πε₀R²), so the field is continuous and does not jump as it does for a shell. The graph clearly shows the linear rise and the following 1/r² fall. Gravity has the same dependence: inside a uniform planet the acceleration of free fall is proportional to the distance from the centre.",
          "Пусть теперь заряд равномерно распределён по объёму шара с объёмной плотностью ρ = 3q/(4πR³). Вне шара результат прежний: E = q/(4πε₀r²). Внутри гауссова сфера радиуса r охватывает лишь часть заряда: q_внутр = ρ·(4/3)πr³ = q·r³/R³. Теорема Гаусса даёт E·4πr² = ρ·(4/3)πr³/ε₀, откуда E = ρr/(3ε₀). Значит, внутри шара поле растёт линейно с расстоянием от центра, а в центре равно нулю. На поверхности обе формулы дают одно значение q/(4πε₀R²), поэтому поле непрерывно и не испытывает скачка, как у сферической поверхности. На графике хорошо видны линейный рост и последующее убывание как 1/r². Такая же зависимость есть в гравитации: внутри однородной планеты ускорение свободного падения пропорционально расстоянию от центра."],
      d: [["rule", "Hajmiy zaryadlangan shar ichida maydon markazdan masofaga proporsional: E = ρr/(3ε₀).", "Inside a uniformly charged ball the field is proportional to the distance from the centre: E = ρr/(3ε₀).", "Внутри равномерно заряженного шара поле пропорционально расстоянию от центра: E = ρr/(3ε₀)."]],
      e: [["q_{in}=\\rho\\,\\dfrac{4}{3}\\pi r^{3}=q\\,\\dfrac{r^{3}}{R^{3}}", "ichki zaryad", "enclosed charge", "заряд внутри"],
          ["E\\cdot4\\pi r^{2}=\\dfrac{\\rho}{\\varepsilon_0}\\,\\dfrac{4}{3}\\pi r^{3}\\ \\Rightarrow\\ E=\\dfrac{\\rho r}{3\\varepsilon_0}", "ichkaridagi maydon", "field inside", "поле внутри"],
          ["E(R)=\\dfrac{\\rho R}{3\\varepsilon_0}=\\dfrac{q}{4\\pi\\varepsilon_0R^{2}}", "sirtda uzluksiz", "continuous at the surface", "непрерывно на поверхности"]],
      a: "el_ball" }),
    s({ t: ["Zaryadlangan ip va silindr", "A charged line and cylinder", "Заряженная нить и цилиндр"],
      p: [["Gauss sirti — o‘qdosh silindr", "Asoslardan oqim nol, yon sirtdan E·2πrh", "E = λ/(2πε₀r); silindr ichida (sirt zaryadi) E = 0"],
          ["Gaussian surface: a coaxial cylinder", "No flux through the ends; E·2πrh through the side", "E = λ/(2πε₀r); inside a cylinder with surface charge E = 0"],
          ["Гауссова поверхность — соосный цилиндр", "Через основания поток нулевой, через боковую поверхность E·2πrh", "E = λ/(2πε₀r); внутри цилиндра с поверхностным зарядом E = 0"]],
      n: ["Cheksiz ip uchun avvalgi ma’ruzada integrallash bilan olgan natijani endi Gauss teoremasi yordamida bir qatorda topamiz. Silindrik simmetriyadan maydon radial, ya’ni ipga tik va faqat r ga bog‘liq. Gauss sirti — radiusi r, balandligi h bo‘lgan o‘qdosh silindr. Asoslarda maydon sirtga urinma, oqim nol. Yon sirtda maydon normal bo‘ylab va o‘zgarmas, oqim E·2πrh. Ichkaridagi zaryad λh. Tenglab, E = λ/(2πε₀r) ni olamiz — integral hisoblamasdan. Agar zaryad radiusi R bo‘lgan silindr sirtida taqsimlangan bo‘lsa, tashqarida ham xuddi shu formula, ichkarida esa maydon nolga teng. Hajmiy zaryadlangan silindr ichida E = ρr/(2ε₀) — chiziqli o‘sish. Bu natijalar elektr kabellari, Geyger hisoblagichlari va elektron nurli asboblar uchun asosiy hisoblanadi.",
          "For an infinite line we now get in one line, with Gauss's theorem, the result that the previous lecture obtained by integration. By cylindrical symmetry the field is radial, perpendicular to the line, and depends only on r. The Gaussian surface is a coaxial cylinder of radius r and height h. On the end faces the field is tangent and the flux is zero. On the side surface the field is along the normal and constant, giving a flux E·2πrh. The enclosed charge is λh. Equating gives E = λ/(2πε₀r), with no integral. If the charge is spread over the surface of a cylinder of radius R, the same formula holds outside and the field inside is zero. Inside a cylinder charged through its volume, E = ρr/(2ε₀), a linear rise. These results are basic for electric cables, Geiger counters and electron-beam devices.",
          "Для бесконечной нити результат, полученный на прошлой лекции интегрированием, теперь найдём в одну строку с помощью теоремы Гаусса. По цилиндрической симметрии поле радиально, перпендикулярно нити, и зависит лишь от r. Гауссова поверхность — соосный цилиндр радиуса r и высоты h. На основаниях поле касательно, поток равен нулю. На боковой поверхности поле направлено по нормали и постоянно, поток E·2πrh. Заряд внутри λh. Приравнивая, получаем E = λ/(2πε₀r) — без интегрирования. Если заряд распределён по поверхности цилиндра радиуса R, снаружи справедлива та же формула, а внутри поле равно нулю. Внутри цилиндра, заряженного по объёму, E = ρr/(2ε₀) — линейный рост. Эти результаты являются основными для электрических кабелей, счётчиков Гейгера и электронно-лучевых приборов."],
      d: [["law", "Cheksiz zaryadlangan ip yoki silindr tashqarisidagi maydon E = λ/(2πε₀r), radial yo‘nalgan.", "The field outside an infinite charged line or cylinder is E = λ/(2πε₀r), directed radially.", "Поле вне бесконечной заряженной нити или цилиндра E = λ/(2πε₀r), направлено радиально."]],
      e: [["\\Phi=E\\cdot2\\pi rh=\\dfrac{\\lambda h}{\\varepsilon_0}", "oqim faqat yon sirtdan", "flux only through the side", "поток только через боковую поверхность"],
          ["E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}", "ip maydoni", "field of a line", "поле нити"],
          ["\\rho=\\text{const}:\\ E=\\dfrac{\\rho r}{2\\varepsilon_0}\\ (r<R)", "hajmiy zaryadlangan silindr ichida", "inside a volume-charged cylinder", "внутри цилиндра, заряженного по объёму"]],
      a: "el_cyl" }),
    s({ t: ["Zaryadlangan sirtdagi chegaraviy shartlar", "Boundary conditions at a charged surface", "Граничные условия на заряженной поверхности"],
      p: [["Normal tashkil etuvchi σ/ε₀ ga sakraydi", "Urinma tashkil etuvchi uzluksiz", "Kichik «tabletka» va kichik kontur usuli"],
          ["The normal component jumps by σ/ε₀", "The tangential component is continuous", "Method of a small “pillbox” and a small loop"],
          ["Нормальная составляющая скачком меняется на σ/ε₀", "Касательная составляющая непрерывна", "Метод малой «таблетки» и малого контура"]],
      n: ["Yuqoridagi misollarda zaryadlangan sirtdan o‘tishda maydon sakrab o‘zgarishini ko‘rdik. Buni umumiy holda isbotlaymiz. Sirtning kichik qismi atrofida asoslari sirtga parallel bo‘lgan juda yassi silindr — «tabletka» olamiz. Balandligi nolga intilganda yon sirtdan oqim yo‘qoladi va faqat asoslardagi oqimlar qoladi: (E₂ₙ − E₁ₙ)S = σS/ε₀. Demak, maydonning normal tashkil etuvchisi sirt zaryadi zichligiga proporsional sakraydi: E₂ₙ − E₁ₙ = σ/ε₀. Urinma tashkil etuvchi uchun Gauss teoremasi emas, balki elektrostatik maydon potensialligi — yopiq kontur bo‘yicha E sirkulyatsiyasi nolga tengligi kerak; buni keyingi ma’ruzada isbotlaymiz. Undan kelib chiqadiki, urinma tashkil etuvchi uzluksiz: E₂τ = E₁τ. Shunday qilib, kuch chiziqlari zaryadlangan sirtdan o‘tishda singadi. Bu shartlar dielektriklar chegarasida ham qo‘llaniladi.",
          "In the examples above we saw the field change abruptly across a charged surface. Let us prove this in general. Around a small piece of the surface take a very flat cylinder with its faces parallel to the surface, a “pillbox”. As its height tends to zero the flux through the side vanishes and only the fluxes through the faces remain: (E₂ₙ − E₁ₙ)S = σS/ε₀. So the normal component of the field jumps in proportion to the surface charge density: E₂ₙ − E₁ₙ = σ/ε₀. For the tangential component we need not Gauss's theorem but the potential nature of the electrostatic field, the vanishing of the circulation of E around a closed loop, which we prove in the next lecture. It follows that the tangential component is continuous: E₂τ = E₁τ. So field lines are refracted when they cross a charged surface. These conditions are also used at the boundary between dielectrics.",
          "В примерах выше мы видели, что при переходе через заряженную поверхность поле меняется скачком. Докажем это в общем виде. Вокруг малого участка поверхности возьмём очень плоский цилиндр с основаниями, параллельными поверхности, — «таблетку». При стремлении высоты к нулю поток через боковую поверхность исчезает и остаются лишь потоки через основания: (E₂ₙ − E₁ₙ)S = σS/ε₀. Значит, нормальная составляющая поля испытывает скачок, пропорциональный поверхностной плотности заряда: E₂ₙ − E₁ₙ = σ/ε₀. Для касательной составляющей нужна не теорема Гаусса, а потенциальность электростатического поля — равенство нулю циркуляции E по замкнутому контуру, что мы докажем на следующей лекции. Из неё следует, что касательная составляющая непрерывна: E₂τ = E₁τ. Таким образом, силовые линии преломляются при переходе через заряженную поверхность. Эти условия применяются и на границе диэлектриков."],
      d: [["law", "Zaryadlangan sirtda maydonning normal tashkil etuvchisi σ/ε₀ ga sakraydi, urinma tashkil etuvchisi uzluksiz.", "At a charged surface the normal component of the field jumps by σ/ε₀ and the tangential component is continuous.", "На заряженной поверхности нормальная составляющая поля испытывает скачок σ/ε₀, касательная непрерывна."]],
      e: [["(E_{2n}-E_{1n})\\,S=\\dfrac{\\sigma S}{\\varepsilon_0}", "«tabletka» uchun Gauss teoremasi", "Gauss's theorem for the pillbox", "теорема Гаусса для «таблетки»"],
          ["E_{2n}-E_{1n}=\\dfrac{\\sigma}{\\varepsilon_0},\\qquad E_{2\\tau}=E_{1\\tau}", "chegaraviy shartlar", "boundary conditions", "граничные условия"]],
      a: "el_jump" }),
    s({ t: ["Masala: koaksial kabel", "Problem: a coaxial cable", "Задача: коаксиальный кабель"],
      p: [["Ichki sim +λ, tashqi qobiq −λ", "a < r < b: E = λ/(2πε₀r); boshqa joyda E = 0", "Maydon faqat sim va qobiq orasida — tashqi muhitga ta’sir qilmaydi"],
          ["Inner wire +λ, outer sheath −λ", "a < r < b: E = λ/(2πε₀r); elsewhere E = 0", "The field exists only between wire and sheath and does not reach outside"],
          ["Внутренняя жила +λ, внешняя оболочка −λ", "a < r < b: E = λ/(2πε₀r); в остальных местах E = 0", "Поле есть только между жилой и оболочкой и наружу не выходит"]],
      n: ["Gauss teoremasini amaliy qurilmaga qo‘llaymiz. Koaksial kabel radiusi a bo‘lgan ichki sim va radiusi b bo‘lgan o‘qdosh silindrik qobiqdan iborat. Simda uzunlik birligiga +λ, qobiqda esa −λ zaryad bor. Radiusi r bo‘lgan Gauss silindrlarini qaraymiz. Agar r < a bo‘lsa, ichida zaryad yo‘q (o‘tkazgich ichida zaryad faqat sirtda), E = 0. Agar a < r < b bo‘lsa, ichki zaryad λh va E = λ/(2πε₀r). Agar r > b bo‘lsa, ichki zaryad λh − λh = 0, demak E = 0. Shunday qilib, kabel maydoni butunlay sim va qobiq orasida qamalgan va tashqi muhitga chiqmaydi — shuning uchun koaksial kabellar televizor va radio signallarini tashqi xalaqitsiz uzatadi. Grafikda maydon sim sirtida eng katta va qobiqqa qarab 1/r bo‘yicha kamayadi.",
          "Let us apply Gauss's theorem to a practical device. A coaxial cable consists of an inner wire of radius a and a coaxial cylindrical sheath of radius b. The wire carries +λ per unit length and the sheath −λ. Consider Gaussian cylinders of radius r. If r < a there is no charge inside (in a conductor charge sits only on the surface), so E = 0. If a < r < b the enclosed charge is λh and E = λ/(2πε₀r). If r > b the enclosed charge is λh − λh = 0, so E = 0. So the field of the cable is completely enclosed between the wire and the sheath and does not reach the surroundings; that is why coaxial cables carry television and radio signals free of outside interference. In the graph the field is largest at the surface of the wire and falls as 1/r towards the sheath.",
          "Применим теорему Гаусса к практическому устройству. Коаксиальный кабель состоит из внутренней жилы радиуса a и соосной цилиндрической оболочки радиуса b. На жиле на единицу длины заряд +λ, на оболочке −λ. Рассмотрим гауссовы цилиндры радиуса r. Если r < a, внутри заряда нет (в проводнике заряд лишь на поверхности), E = 0. Если a < r < b, внутри заряд λh и E = λ/(2πε₀r). Если r > b, внутри заряд λh − λh = 0, значит, E = 0. Итак, поле кабеля полностью заключено между жилой и оболочкой и не выходит в окружающую среду — поэтому коаксиальные кабели передают телевизионные и радиосигналы без внешних помех. На графике поле максимально у поверхности жилы и убывает как 1/r к оболочке."],
      d: [["rule", "Teng va qarama-qarshi zaryadli o‘qdosh silindrlar maydoni faqat ular orasida mavjud.", "The field of coaxial cylinders with equal and opposite charges exists only between them.", "Поле соосных цилиндров с равными разноимёнными зарядами существует только между ними."]],
      e: [["r<a:\\ E=0;\\quad a<r<b:\\ E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r};\\quad r>b:\\ E=0", "uch soha", "three regions", "три области"],
          ["E_{max}=E(a)=\\dfrac{\\lambda}{2\\pi\\varepsilon_0a}", "eng katta maydon sim sirtida", "largest field at the wire's surface", "наибольшее поле у поверхности жилы"]],
      a: "el_coax" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["Tekislik: σ/(2ε₀); ikki tekislik: σ/ε₀", "Sfera: ichida 0, tashqarida q/(4πε₀r²); shar ichida ρr/(3ε₀)", "Ip: λ/(2πε₀r); chegarada E₂ₙ − E₁ₙ = σ/ε₀"],
          ["Plane: σ/(2ε₀); two planes: σ/ε₀", "Shell: 0 inside, q/(4πε₀r²) outside; inside a ball ρr/(3ε₀)", "Line: λ/(2πε₀r); at a boundary E₂ₙ − E₁ₙ = σ/ε₀"],
          ["Плоскость: σ/(2ε₀); две плоскости: σ/ε₀", "Сфера: внутри 0, снаружи q/(4πε₀r²); внутри шара ρr/(3ε₀)", "Нить: λ/(2πε₀r); на границе E₂ₙ − E₁ₙ = σ/ε₀"]],
      n: ["Xulosa qilamiz. Simmetriyali masalalarda Gauss teoremasi maydonni integralsiz topishga imkon beradi: avval simmetriyadan maydon yo‘nalishi, so‘ng mos Gauss sirti, keyin oqimni ichki zaryadga tenglash. Natijada uchta asosiy holni oldik: tekislik maydoni bir jinsli va σ/(2ε₀), sferik taqsimot maydoni tashqarida nuqtaviy zaryadnikidek, silindrik taqsimotniki esa 1/r ga proporsional. Sferik sirt ichida maydon yo‘q, hajmiy zaryadlangan shar ichida esa u markazdan masofaga proporsional. Zaryadlangan sirtda maydonning normal tashkil etuvchisi σ/ε₀ ga sakraydi. Nazorat savollari: nima uchun chekli plastinka uchun Gauss teoremasi bilan maydonni aniq topib bo‘lmaydi? Bir jinsli zaryadlangan shar ichida maydon qanday o‘zgaradi? Koaksial kabel tashqarisida nega maydon yo‘q? Keyingi ma’ruzada elektr maydon ishi va potensial tushunchasini kiritamiz.",
          "To sum up. In symmetric problems Gauss's theorem lets us find the field without integration: first the field direction from symmetry, then a suitable Gaussian surface, then setting the flux equal to the enclosed charge. This gave three basic cases: the field of a plane is uniform and equal to σ/(2ε₀), the field of a spherical distribution outside is that of a point charge, and that of a cylindrical distribution is proportional to 1/r. Inside a spherical shell there is no field, and inside a uniformly charged ball the field is proportional to the distance from the centre. At a charged surface the normal component of the field jumps by σ/ε₀. Review questions: why can't Gauss's theorem give the exact field of a finite plate? How does the field vary inside a uniformly charged ball? Why is there no field outside a coaxial cable? In the next lecture we introduce the work of the electric field and the potential.",
          "Подведём итоги. В симметричных задачах теорема Гаусса позволяет найти поле без интегрирования: сначала направление поля из симметрии, затем подходящая гауссова поверхность, затем приравнивание потока охватываемому заряду. Так мы получили три основных случая: поле плоскости однородно и равно σ/(2ε₀), поле сферического распределения снаружи такое же, как у точечного заряда, а цилиндрического пропорционально 1/r. Внутри сферической поверхности поля нет, а внутри равномерно заряженного шара оно пропорционально расстоянию от центра. На заряженной поверхности нормальная составляющая поля испытывает скачок σ/ε₀. Контрольные вопросы: почему теорема Гаусса не даёт точного поля конечной пластины? Как меняется поле внутри равномерно заряженного шара? Почему вне коаксиального кабеля нет поля? На следующей лекции введём работу электрического поля и потенциал."],
      d: [["note", "Maydonning masofa bo‘yicha kamayishi simmetriya o‘lchamiga bog‘liq: tekislik r⁰, silindr r⁻¹, sfera r⁻².", "How the field falls with distance depends on the symmetry: plane r⁰, cylinder r⁻¹, sphere r⁻².", "Убывание поля с расстоянием зависит от симметрии: плоскость r⁰, цилиндр r⁻¹, сфера r⁻²."]],
      e: [["E=\\dfrac{\\sigma}{2\\varepsilon_0},\\quad E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r},\\quad E=\\dfrac{q}{4\\pi\\varepsilon_0r^{2}}", "tekislik, ip, sfera", "plane, line, sphere", "плоскость, нить, сфера"],
          ["E_{2n}-E_{1n}=\\dfrac{\\sigma}{\\varepsilon_0}", "chegaraviy shart", "boundary condition", "граничное условие"]],
      a: "el_shell" }),
  ]);
})(window.ELM);
