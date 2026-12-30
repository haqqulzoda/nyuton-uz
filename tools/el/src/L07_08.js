/* Elektr va magnetizm — 7–8-ma'ruzalar: o'tkazgichlar, sig'im va kondensatorlar */
(function (E) {
  const s = E.s;
  const A = window.ANIMS = window.ANIMS || {};
  const { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, chg, field, flines, equip, dot, wire, capacitor, battery } = E.draw;

  /* ---------- 7-ma'ruza chizmalari ---------- */
  A.el_condIn = (g, t, C) => {
    panel(g, C);
    const f = Math.min(1, cyc(t, 6) * 1.6);
    for (let y = 60; y <= 360; y += 50) { arr(g, 30, y, 140, y, C.accent, 1.8); arr(g, 420, y, 530, y, C.accent, 1.8); }
    tx(g, "E₀", 40, 48, { size: 15, weight: 700, color: C.accent });
    g.fillStyle = C.metal; g.globalAlpha = 0.35; g.fillRect(150, 70, 260, 280); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(150, 70, 260, 280);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
      const x0 = 175 + i * 42, y0 = 95 + j * 56, xe = 160 + (j % 2) * 8;
      dot(g, x0, y0, "rgba(216,69,59,.55)", 4);
      const x = x0 + (xe - x0) * f; chg(g, x, y0 + 10, -1, 6);
    }
    for (let j = 0; j < 5; j++) chg(g, 400, 105 + j * 56, 1, 6);
    if (f > 0.3) for (let y = 110; y <= 320; y += 70) arr(g, 390, y, 390 - 220 * f, y, C.signal, 2);
    tx(g, "E′", 280, 380, { size: 15, weight: 700, color: C.signal });
    tx(g, f >= 1 ? "ichkarida E = E₀ + E′ = 0" : "elektronlar siljiydi…", 140, 398, { size: 15, weight: 700 });
  };

  A.el_condSurf = (g, t, C) => {
    panel(g, C);
    const blob = (a) => 1 + 0.25 * Math.sin(2 * a) + 0.12 * Math.cos(3 * a);
    const cx = 260, cy = 210, R = 110;
    g.fillStyle = C.metal; g.globalAlpha = 0.4; g.beginPath();
    for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, r = R * blob(a); i ? g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)) : g.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
    g.closePath(); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    for (let k = 0; k < 24; k++) {
      const a = k / 24 * TAU, r = R * blob(a), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      const da = 0.01, r2 = R * blob(a + da), tx_ = cx + r2 * Math.cos(a + da) - x, ty = cy + r2 * Math.sin(a + da) - y, tl = Math.hypot(tx_, ty);
      const nx = ty / tl, ny = -tx_ / tl, L = 26 + 22 * (blob(a) - 0.8);
      chg(g, x, y, 1, 5); arr(g, x + nx * 6, y + ny * 6, x + nx * (6 + L), y + ny * (6 + L), C.accent, 1.6);
    }
    tx(g, "φ = const", cx - 40, cy - 6, { size: 17, weight: 700, fam: "mono" });
    tx(g, "E = 0, ρ = 0", cx - 50, cy + 20, { size: 15, weight: 700, fam: "mono", color: C.signal });
    const p = cyc(t, 5), a = p * TAU; dot(g, cx + 50 * Math.cos(a), cy + 40 * Math.sin(a) + 60, C.signal, 4);
  };

  A.el_condNear = (g, t, C) => {
    panel(g, C);
    g.fillStyle = C.metal; g.globalAlpha = 0.4; g.fillRect(40, 250, 480, 130); g.globalAlpha = 1; line(g, [[40, 250], [520, 250]], C.ink, 2);
    for (let x = 60; x <= 500; x += 30) chg(g, x, 250, 1, 6);
    for (let x = 75; x <= 500; x += 60) arr(g, x, 244, x, 120, C.accent, 2);
    const h = 18 + 8 * Math.sin(t);
    g.strokeStyle = C.signal; g.lineWidth = 2.2; g.setLineDash([6, 4]); g.strokeRect(225, 250 - h - 20, 110, 2 * h + 20); g.setLineDash([]);
    tx(g, "S", 342, 228, { size: 15, weight: 700, color: C.signal });
    tx(g, "E·S = σS/ε₀", 60, 80, { size: 18, weight: 700, fam: "mono" });
    tx(g, "E = σ/ε₀", 330, 80, { size: 20, weight: 700, fam: "mono", color: C.signal });
    tx(g, "E = 0", 260, 340, { size: 17, weight: 700, fam: "mono" });
  };

  A.el_tip = (g, t, C) => {
    panel(g, C);
    const R1 = 90, R2 = 30, c1 = [150, 220], c2 = [420, 220];
    line(g, [[c1[0] + R1, c1[1]], [c2[0] - R2, c2[1]]], C.ink, 3);
    [[c1, R1], [c2, R2]].forEach(([c, R]) => { g.fillStyle = C.metal; g.globalAlpha = 0.45; g.beginPath(); g.arc(c[0], c[1], R, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke(); });
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; chg(g, c1[0] + R1 * Math.cos(a), c1[1] + R1 * Math.sin(a), 1, 5); }
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; chg(g, c2[0] + R2 * Math.cos(a), c2[1] + R2 * Math.sin(a), 1, 5); }
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, L = 40 + 12 * Math.sin(t * 3 + k); arr(g, c2[0] + (R2 + 8) * Math.cos(a), c2[1] + (R2 + 8) * Math.sin(a), c2[0] + (R2 + 8 + L) * Math.cos(a), c2[1] + (R2 + 8 + L) * Math.sin(a), C.signal, 1.8); }
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; arr(g, c1[0] + (R1 + 8) * Math.cos(a), c1[1] + (R1 + 8) * Math.sin(a), c1[0] + (R1 + 22) * Math.cos(a), c1[1] + (R1 + 22) * Math.sin(a), C.accent, 1.6); }
    tx(g, "φ₁ = φ₂ ⇒ σ₁R₁ = σ₂R₂", 120, 380, { size: 17, weight: 700, fam: "mono", color: C.signal });
    tx(g, "σ ∝ 1/R", 380, 60, { size: 16, weight: 700, fam: "mono" });
  };

  A.el_cage = (g, t, C) => {
    panel(g, C);
    const qs = [[60, 210, 1], [500, 210, -1]];
    for (let y = 40; y <= 380; y += 34) { if (y > 120 && y < 300) { arr(g, 40, y, 170, y, C.accent, 1.6); arr(g, 390, y, 520, y, C.accent, 1.6); } else arr(g, 40, y, 520, y, C.accent, 1.6); }
    g.strokeStyle = C.ink; g.lineWidth = 2; for (let x = 180; x <= 380; x += 20) line(g, [[x, 120], [x, 300]], C.ink, 1.6); for (let y = 120; y <= 300; y += 20) line(g, [[180, y], [380, y]], C.ink, 1.6);
    g.fillStyle = C.surface; g.globalAlpha = 0.85; g.fillRect(200, 140, 160, 140); g.globalAlpha = 1;
    for (let y = 130; y <= 290; y += 30) { chg(g, 180, y, -1, 6); chg(g, 380, y, 1, 6); }
    tx(g, "E = 0", 250, 200, { size: 22, weight: 700, fam: "mono", color: C.signal });
    const k = 0.5 + 0.5 * Math.sin(t * 2); tx(g, "⚡", 250, 250 + 4 * k, { size: 24 });
    tx(g, "Faradey qafasi", 210, 330, { size: 15, weight: 700 });
  };

  A.el_induced = (g, t, C) => {
    panel(g, C);
    const cx = 280, cy = 210, R = 80, E0 = 1;
    /* bir jinsli maydondagi o‘tkazuvchi shar: φ = −E0 x (1 − R³/r³) */
    const Ef = (x, y) => { const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy, r = Math.sqrt(r2), r5 = r2 * r2 * r; if (r < R) return [0, 0]; const k = R * R * R; return [E0 * (1 + k * (2 * dx * dx - dy * dy) / r5), E0 * (3 * k * dx * dy / r5)]; };
    for (let y0 = 40; y0 <= 380; y0 += 26) {
      let x = 30, y = y0; const pts = [[x, y]];
      for (let i = 0; i < 400; i++) { const e = Ef(x, y), m = Math.hypot(e[0], e[1]); if (m < 1e-6) break; x += 3 * e[0] / m; y += 3 * e[1] / m; pts.push([x, y]); if (x > 530 || Math.hypot(x - cx, y - cy) < R) break; }
      line(g, pts, "rgba(90,130,210,.7)", 1.5);
      x = 530; y = y0; const qq = [[x, y]];
      for (let i = 0; i < 400; i++) { const e = Ef(x, y), m = Math.hypot(e[0], e[1]); if (m < 1e-6) break; x -= 3 * e[0] / m; y -= 3 * e[1] / m; qq.push([x, y]); if (x < 30 || Math.hypot(x - cx, y - cy) < R) break; }
      line(g, qq, "rgba(90,130,210,.7)", 1.5);
    }
    g.fillStyle = C.metal; g.globalAlpha = 0.5; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, c = Math.cos(a); if (Math.abs(c) < 0.2) continue; chg(g, cx + R * Math.cos(a), cy + R * Math.sin(a), c > 0 ? 1 : -1, 4 + 3 * Math.abs(c)); }
    tx(g, "σ = 3ε₀E₀ cos θ", 330, 395, { size: 16, weight: 700, fam: "mono", color: C.signal });
    tx(g, "E₀", 40, 30, { size: 15, weight: 700 });
  };

  A.el_image = (g, t, C) => {
    panel(g, C);
    const a = 90 + 20 * Math.sin(t * 0.7), q = [280, 210 - a], qi = [280, 210 + a];
    const qs = [[q[0], q[1], 1], [qi[0], qi[1], -1]];
    flines(g, qs, "rgba(90,130,210,.65)", { n: 14, box: [24, 24, 536, 210] });
    g.fillStyle = C.metal; g.globalAlpha = 0.45; g.fillRect(24, 210, 512, 186); g.globalAlpha = 1; line(g, [[24, 210], [536, 210]], C.ink, 2.4);
    chg(g, q[0], q[1], 1, 14, "q");
    g.globalAlpha = 0.35; chg(g, qi[0], qi[1], -1, 14); g.globalAlpha = 1; tx(g, "−q (tasvir)", qi[0] + 20, qi[1] + 5, { size: 14, weight: 700 });
    line(g, [q, qi], C.muted, 1.2, [4, 4]); tx(g, "a", q[0] + 8, (q[1] + 210) / 2, { size: 15, weight: 700 });
    arr(g, q[0] - 30, q[1], q[0] - 30, q[1] + 40, C.signal, 2.6);
    tx(g, "F = kq²/(2a)²", 360, 60, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_vdg = (g, t, C) => {
    panel(g, C);
    const cx = 280, cy = 110, R = 80;
    g.fillStyle = C.metal; g.globalAlpha = 0.5; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    g.fillStyle = C.surface; g.fillRect(260, 150, 40, 230); g.strokeRect(260, 150, 40, 230);
    /* tasma */
    line(g, [[268, 90], [268, 360]], C.ink, 2); line(g, [[292, 90], [292, 360]], C.ink, 2);
    g.beginPath(); g.arc(280, 90, 12, 0, TAU); g.stroke(); g.beginPath(); g.arc(280, 360, 12, 0, TAU); g.stroke();
    const off = (t * 50) % 40; for (let y = 360 - off; y > 95; y -= 40) chg(g, 292, y, 1, 5);
    const n = 6 + Math.floor(cyc(t, 10) * 18);
    for (let k = 0; k < n; k++) { const a = PI + 0.2 + (k / 24) * (PI - 0.4) * 2; chg(g, cx + R * Math.cos(a), cy + R * Math.sin(a), 1, 5); }
    tx(g, "zaryad tashqi sirtga o‘tadi", 330, 230, { size: 14, weight: 700 });
    tx(g, "U ~ 10⁶ V", 340, 260, { size: 16, weight: 700, fam: "mono", color: C.signal });
    tx(g, "Van-de-Graaf", 330, 290, { size: 14, weight: 700 });
  };

  /* ---------- 8-ma'ruza chizmalari ---------- */
  A.el_capSphere = (g, t, C) => {
    panel(g, C);
    const q = 0.5 + 0.5 * Math.sin(t * 0.8), cx = 170, cy = 210, R = 70;
    g.fillStyle = C.metal; g.globalAlpha = 0.5; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 2; g.stroke();
    const n = Math.round(4 + 12 * q); for (let k = 0; k < n; k++) { const a = k / n * TAU; chg(g, cx + R * Math.cos(a), cy + R * Math.sin(a), 1, 5); }
    const ox = 320, oy = 340, gw = 190, gh = 230; axes(g, C, ox, oy, gw, gh, "q", "φ");
    line(g, [[ox, oy], [ox + gw, oy - gh * 0.9]], C.accent, 2.6); dot(g, ox + gw * q, oy - gh * 0.9 * q, C.signal, 5);
    tx(g, "C = q/φ = 4πε₀R", 300, 70, { size: 16, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_capIdea = (g, t, C) => {
    panel(g, C);
    const ch = 0.5 + 0.5 * Math.sin(t * 0.8);
    g.fillStyle = "rgba(216,69,59,.4)"; g.fillRect(200, 80, 14, 220); g.fillStyle = "rgba(47,111,214,.4)"; g.fillRect(346, 80, 14, 220);
    const n = Math.round(2 + 6 * ch); for (let k = 0; k < n; k++) { const y = 95 + k * (190 / Math.max(1, n - 1)); chg(g, 207, y, 1, 6); chg(g, 353, y, -1, 6); }
    for (let y = 100; y <= 280; y += 36) { g.globalAlpha = ch; arr(g, 218, y, 342, y, C.accent, 1.8); g.globalAlpha = 1; }
    wire(g, [[207, 80], [207, 40], [120, 40], [120, 340], [230, 340]], C); wire(g, [[353, 80], [353, 40], [440, 40], [440, 340], [330, 340]], C);
    battery(g, 230, 340, 330, 340, C, "U");
    tx(g, "+q", 186, 72, { size: 14, weight: 700 }); tx(g, "−q", 358, 72, { size: 14, weight: 700 });
    tx(g, "C = q/U", 240, 395, { size: 18, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_flatcap = (g, t, C) => {
    panel(g, C);
    const d = 90 + 50 * Math.sin(t * 0.6);
    const x1 = 280 - d / 2, x2 = 280 + d / 2;
    g.fillStyle = "rgba(216,69,59,.4)"; g.beginPath(); g.moveTo(x1 - 40, 120); g.lineTo(x1 + 0, 80); g.lineTo(x1, 300); g.lineTo(x1 - 40, 340); g.closePath(); g.fill();
    g.fillStyle = "rgba(47,111,214,.4)"; g.beginPath(); g.moveTo(x2 - 40, 120); g.lineTo(x2, 80); g.lineTo(x2, 300); g.lineTo(x2 - 40, 340); g.closePath(); g.fill();
    for (let y = 120; y <= 300; y += 36) arr(g, x1 - 14, y, x2 - 26, y, C.accent, 1.6);
    line(g, [[x1 - 20, 360], [x2 - 20, 360]], C.ink, 1.2); tx(g, "d", 270, 380, { size: 15, weight: 700 });
    tx(g, "S", x1 - 30, 70, { size: 15, weight: 700 });
    const Cv = 1 / (d / 90); tx(g, "C = ε₀εS/d", 60, 395, { size: 18, weight: 700, fam: "mono", color: C.signal });
    tx(g, "C/C₀ = " + Cv.toFixed(2), 380, 395, { size: 16, weight: 700, fam: "mono" });
  };

  A.el_sphcap = (g, t, C) => {
    panel(g, C);
    const cx = 165, cy = 210, R1 = 55, R2 = 130;
    g.strokeStyle = "rgba(47,111,214,.8)"; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R2, 0, TAU); g.stroke();
    g.fillStyle = "rgba(216,69,59,.35)"; g.beginPath(); g.arc(cx, cy, R1, 0, TAU); g.fill();
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + t * 0.1; arr(g, cx + (R1 + 4) * Math.cos(a), cy + (R1 + 4) * Math.sin(a), cx + (R2 - 8) * Math.cos(a), cy + (R2 - 8) * Math.sin(a), C.accent, 1.6); }
    tx(g, "R₁", cx - 8, cy + 5, { size: 15, weight: 700 }); tx(g, "R₂", cx + R2 - 30, cy - R2 + 18, { size: 15, weight: 700 });
    tx(g, "C = 4πε₀ R₁R₂/(R₂ − R₁)", 312, 150, { size: 14, weight: 700, fam: "mono", color: C.signal });
    tx(g, "R₂ → ∞: C = 4πε₀R₁", 312, 200, { size: 14, weight: 700, fam: "mono" });
    tx(g, "R₂ − R₁ ≪ R: C ≈ ε₀S/d", 312, 250, { size: 14, weight: 700, fam: "mono" });
  };

  A.el_cylcap = (g, t, C) => {
    panel(g, C);
    const cy = 210;
    g.fillStyle = "rgba(47,111,214,.25)"; g.fillRect(80, cy - 90, 400, 180); g.strokeStyle = "rgba(47,111,214,.8)"; g.lineWidth = 4; g.strokeRect(80, cy - 90, 400, 180);
    g.fillStyle = "rgba(216,69,59,.5)"; g.fillRect(80, cy - 25, 400, 50);
    for (let x = 110; x <= 450; x += 48) { arr(g, x, cy - 28, x, cy - 84, C.accent, 1.6); arr(g, x + 20, cy + 28, x + 20, cy + 84, C.accent, 1.6); }
    tx(g, "l", 470, cy + 110, { size: 15, weight: 700 }); tx(g, "R₁", 60, cy + 5, { size: 14, weight: 700 }); tx(g, "R₂", 60, cy - 85, { size: 14, weight: 700 });
    tx(g, "C = 2πε₀εl / ln(R₂/R₁)", 140, 370, { size: 17, weight: 700, fam: "mono", color: C.signal });
    const k = cyc(t, 3); dot(g, 80 + 400 * k, cy, "#fff", 3);
  };

  const capRow = (g, C, xs, y, labs) => xs.forEach((x, i) => capacitor(g, x - 30, y, x + 30, y, C, labs[i]));
  A.el_par = (g, t, C) => {
    panel(g, C);
    const ys = [110, 200, 290];
    ys.forEach((y, i) => { capacitor(g, 230, y, 330, y, C, "C" + "₁₂₃"[i]); });
    wire(g, [[230, 110], [180, 110], [180, 290], [230, 290]], C); wire(g, [[230, 200], [180, 200]], C);
    wire(g, [[330, 110], [380, 110], [380, 290], [330, 290]], C); wire(g, [[330, 200], [380, 200]], C);
    wire(g, [[180, 200], [100, 200], [100, 360], [240, 360]], C); wire(g, [[380, 200], [460, 200], [460, 360], [320, 360]], C);
    battery(g, 240, 360, 320, 360, C, "U");
    const k = 0.5 + 0.5 * Math.sin(t * 2); ys.forEach((y) => { g.globalAlpha = k; chg(g, 274, y - 26, 1, 5); chg(g, 286, y - 26, -1, 5); g.globalAlpha = 1; });
    tx(g, "U — bir xil", 400, 70, { size: 14, weight: 700 });
    tx(g, "C = C₁ + C₂ + C₃", 30, 60, { size: 18, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_ser = (g, t, C) => {
    panel(g, C);
    capRow(g, C, [160, 280, 400], 170, ["C₁", "C₂", "C₃"]);
    wire(g, [[190, 170], [250, 170]], C); wire(g, [[310, 170], [370, 170]], C);
    wire(g, [[130, 170], [80, 170], [80, 320], [240, 320]], C); wire(g, [[430, 170], [480, 170], [480, 320], [320, 320]], C);
    battery(g, 240, 320, 320, 320, C, "U");
    const k = 0.5 + 0.5 * Math.sin(t * 2);
    [160, 280, 400].forEach((x) => { g.globalAlpha = k; chg(g, x - 6, 140, 1, 5); chg(g, x + 6, 140, -1, 5); g.globalAlpha = 1; });
    tx(g, "q — bir xil", 230, 110, { size: 14, weight: 700 });
    tx(g, "1/C = 1/C₁ + 1/C₂ + 1/C₃", 60, 395, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_captypes = (g, t, C) => {
    panel(g, C);
    /* dielektrik kiritilganda sig‘im ortadi */
    const ins = Math.min(1, Math.max(0, Math.sin(t * 0.6) * 1.2 + 0.2));
    g.fillStyle = "rgba(216,69,59,.4)"; g.fillRect(150, 80, 12, 220); g.fillStyle = "rgba(47,111,214,.4)"; g.fillRect(300, 80, 12, 220);
    g.fillStyle = "rgba(240,200,90,.55)"; g.fillRect(168, 300 - 214 * ins, 126, 214 * ins);
    for (let y = 100; y <= 280; y += 30) arr(g, 166, y, 296, y, C.accent, y > 300 - 214 * ins ? 1 : 2);
    tx(g, "ε", 225, 300 - 107 * ins, { size: 20, weight: 700 });
    tx(g, "C = εC₀", 360, 120, { size: 20, weight: 700, fam: "mono", color: C.signal });
    tx(g, "U(teshilish)", 360, 180, { size: 14, weight: 700 });
    tx(g, "qog‘oz, slyuda, keramika,", 340, 240, { size: 13 }); tx(g, "elektrolitik, havo", 340, 260, { size: 13 });
    tx(g, "pF … F", 360, 300, { size: 16, weight: 700, fam: "mono" });
  };

  A.el_mix = (g, t, C) => {
    panel(g, C);
    capacitor(g, 120, 210, 200, 210, C, "2 μF");
    capacitor(g, 280, 130, 360, 130, C, "3 μF"); capacitor(g, 280, 290, 360, 290, C, "6 μF");
    wire(g, [[200, 210], [240, 210], [240, 130], [280, 130]], C); wire(g, [[240, 210], [240, 290], [280, 290]], C);
    wire(g, [[360, 130], [400, 130], [400, 290], [360, 290]], C); wire(g, [[400, 210], [460, 210]], C); wire(g, [[60, 210], [120, 210]], C);
    dot(g, 60, 210, C.ink, 5); dot(g, 460, 210, C.ink, 5); tx(g, "A", 48, 200, { size: 15, weight: 700 }); tx(g, "B", 466, 200, { size: 15, weight: 700 });
    const step = Math.floor(t / 2.5) % 3;
    const msg = ["C₂₃ = 3 + 6 = 9 μF", "1/C = 1/2 + 1/9", "C = 18/11 ≈ 1,64 μF"];
    tx(g, msg[step], 140, 380, { size: 18, weight: 700, fam: "mono", color: C.signal });
  };

  /* =============== 7-ma'ruza =============== */
  E.lec("L07", ["Elektr maydondagi o‘tkazgichlar", "Conductors in an electric field", "Проводники в электрическом поле"], [
    s({ t: ["O‘tkazgichdagi elektrostatik muvozanat", "Electrostatic equilibrium in a conductor", "Электростатическое равновесие в проводнике"],
      p: [["O‘tkazgichda erkin zaryadlar (metallda elektronlar) bor", "Tashqi maydon ularni siljitadi, ichki maydon paydo bo‘ladi", "Muvozanatda o‘tkazgich ichida E = 0"],
          ["A conductor contains free charges (electrons in a metal)", "An external field moves them and an internal field appears", "At equilibrium E = 0 inside the conductor"],
          ["В проводнике есть свободные заряды (в металле — электроны)", "Внешнее поле их смещает, возникает внутреннее поле", "В равновесии внутри проводника E = 0"]],
      n: ["O‘tkazgich deb tarkibida maydon ta’sirida butun hajm bo‘ylab ko‘cha oladigan erkin zaryadlar bo‘lgan jismga aytiladi. Metallarda bular kristall panjaradan ajralgan valent elektronlar, elektrolitlarda ionlar. O‘tkazgichni tashqi E₀ maydonga joylashtirsak, elektronlar maydonga qarshi siljiydi: bir tomonda manfiy, ikkinchi tomonda musbat zaryad to‘planadi. Bu induksiyalangan zaryadlar o‘z maydoni E′ ni hosil qiladi va u o‘tkazgich ichida tashqi maydonga qarama-qarshi yo‘nalgan. Zaryadlar ichki maydon tashqisini to‘liq kompensatsiyalamaguncha siljiydi. Bu jarayon metallda juda tez, taxminan 10⁻¹⁹ sekund ichida tugaydi. Natijada elektrostatik muvozanat qaror topadi: o‘tkazgich ichida maydon nolga teng. Aks holda erkin zaryadlar harakatlanishda davom etar, ya’ni tok oqar edi. Bu asosiy shartdan o‘tkazgichlarning barcha elektrostatik xossalari kelib chiqadi.",
          "A conductor is a body containing free charges that can move through its whole volume under a field. In metals these are valence electrons detached from the crystal lattice; in electrolytes they are ions. If we place a conductor in an external field E₀, the electrons shift against the field: negative charge collects on one side and positive charge on the other. These induced charges create their own field E′, which inside the conductor is opposite to the external field. The charges keep moving until the internal field cancels the external one completely. In a metal this happens extremely fast, in about 10⁻¹⁹ seconds. As a result electrostatic equilibrium is reached: the field inside the conductor is zero. Otherwise the free charges would keep moving, that is, a current would flow. All the electrostatic properties of conductors follow from this basic condition.",
          "Проводником называют тело, содержащее свободные заряды, способные перемещаться под действием поля по всему его объёму. В металлах это валентные электроны, отделившиеся от кристаллической решётки, в электролитах — ионы. Если поместить проводник во внешнее поле E₀, электроны сместятся против поля: на одной стороне скопится отрицательный заряд, на другой — положительный. Эти индуцированные заряды создают своё поле E′, которое внутри проводника направлено против внешнего. Заряды смещаются до тех пор, пока внутреннее поле полностью не скомпенсирует внешнее. В металле это происходит чрезвычайно быстро, примерно за 10⁻¹⁹ секунды. В результате устанавливается электростатическое равновесие: поле внутри проводника равно нулю. Иначе свободные заряды продолжали бы двигаться, то есть тёк бы ток. Из этого основного условия вытекают все электростатические свойства проводников."],
      d: [["def", "O‘tkazgich — tarkibida maydon ta’sirida hajm bo‘ylab erkin ko‘cha oladigan zaryadlar bo‘lgan modda.", "A conductor is a substance containing charges that can move freely through its volume under a field.", "Проводник — вещество, содержащее заряды, способные свободно перемещаться по объёму под действием поля."],
          ["law", "Elektrostatik muvozanat sharti: o‘tkazgich ichida maydon kuchlanganligi nolga teng.", "Condition of electrostatic equilibrium: the field strength inside a conductor is zero.", "Условие электростатического равновесия: напряжённость поля внутри проводника равна нулю."]],
      e: [["\\vec E_{in}=\\vec E_0+\\vec E'=0", "muvozanatda", "at equilibrium", "в равновесии"],
          ["\\tau\\sim\\dfrac{\\varepsilon_0}{\\sigma_{e}}\\sim10^{-19}\\ \\text{s}", "metallda muvozanat o‘rnatilish vaqti (σₑ — solishtirma o‘tkazuvchanlik)", "time to reach equilibrium in a metal (σₑ is the conductivity)", "время установления равновесия в металле (σₑ — удельная проводимость)"]],
      a: "el_condIn" }),
    s({ t: ["Muvozanatdagi o‘tkazgich xossalari", "Properties of a conductor at equilibrium", "Свойства проводника в равновесии"],
      p: [["Butun hajm ekvipotensial: φ = const", "Sirtda maydon sirtga tik", "Ortiqcha zaryad faqat sirtda joylashadi, ichida ρ = 0"],
          ["The whole volume is equipotential: φ = const", "At the surface the field is perpendicular to it", "Any excess charge sits only on the surface; inside ρ = 0"],
          ["Весь объём эквипотенциален: φ = const", "У поверхности поле перпендикулярно ей", "Избыточный заряд находится только на поверхности, внутри ρ = 0"]],
      n: ["Ichkarida E = 0 shartidan uchta muhim natija chiqadi. Birinchidan, E = −∇φ = 0 bo‘lgani uchun o‘tkazgichning barcha nuqtalarida potensial bir xil: o‘tkazgich hajmi va sirti ekvipotensial. Ikkinchidan, sirt ekvipotensial bo‘lgani uchun sirtdan tashqaridagi maydon unga tik yo‘nalgan; aks holda maydonning urinma tashkil etuvchisi zaryadlarni sirt bo‘ylab harakatlantirar edi. Uchinchidan, o‘tkazgich ichida istalgan yopiq sirt olsak, unda maydon nol, demak Gauss teoremasiga ko‘ra ichida zaryad yo‘q: ρ = div E·ε₀ = 0. Shunday qilib, o‘tkazgichga berilgan ortiqcha zaryad faqat uning sirtida, juda yupqa, atomlararo masofa tartibidagi qatlamda joylashadi. Rasmda ixtiyoriy shakldagi o‘tkazgich ko‘rsatilgan: zaryadlar sirtda, maydon chiziqlari sirtga tik chiqadi, ichkarida esa maydon yo‘q.",
          "Three important results follow from E = 0 inside. First, since E = −∇φ = 0, the potential is the same at all points of the conductor: its volume and surface are equipotential. Second, since the surface is equipotential, the field just outside is perpendicular to it; otherwise a tangential component of the field would drive charges along the surface. Third, if we take any closed surface inside the conductor, the field on it is zero, so by Gauss's theorem there is no charge inside: ρ = ε₀ div E = 0. So any excess charge given to a conductor resides only on its surface, in a very thin layer about one interatomic distance thick. The picture shows a conductor of arbitrary shape: the charges are on the surface, the field lines leave the surface perpendicularly, and there is no field inside.",
          "Из условия E = 0 внутри вытекают три важных следствия. Во-первых, так как E = −∇φ = 0, потенциал во всех точках проводника одинаков: объём и поверхность проводника эквипотенциальны. Во-вторых, раз поверхность эквипотенциальна, поле снаружи у поверхности перпендикулярно ей; иначе касательная составляющая поля двигала бы заряды вдоль поверхности. В-третьих, если взять внутри проводника любую замкнутую поверхность, поле на ней равно нулю, значит, по теореме Гаусса заряда внутри нет: ρ = ε₀ div E = 0. Таким образом, избыточный заряд, сообщённый проводнику, располагается только на его поверхности, в очень тонком слое порядка межатомного расстояния. На рисунке показан проводник произвольной формы: заряды на поверхности, силовые линии выходят из поверхности перпендикулярно, а внутри поля нет."],
      d: [["rule", "Muvozanatdagi o‘tkazgich ekvipotensial, uning sirtidagi maydon sirtga tik, ortiqcha zaryad faqat sirtda joylashadi.", "A conductor at equilibrium is equipotential, the field at its surface is perpendicular to it, and excess charge lies only on the surface.", "Проводник в равновесии эквипотенциален, поле у его поверхности перпендикулярно ей, избыточный заряд находится только на поверхности."]],
      e: [["\\vec E=-\\nabla\\varphi=0\\ \\Rightarrow\\ \\varphi=\\text{const}", "ekvipotensiallik", "equipotentiality", "эквипотенциальность"],
          ["\\rho=\\varepsilon_0\\nabla\\cdot\\vec E=0", "ichida zaryad yo‘q", "no charge inside", "внутри заряда нет"],
          ["E_{\\tau}=0\\ \\Rightarrow\\ \\vec E\\perp S", "sirtda maydon tik", "field perpendicular at the surface", "поле у поверхности перпендикулярно"]],
      a: "el_condSurf" }),
    s({ t: ["O‘tkazgich sirti yonidagi maydon", "Field near the surface of a conductor", "Поле у поверхности проводника"],
      p: [["Gauss «tabletkasi»: ichki asos orqali oqim nol", "E·S = σS/ε₀ ⇒ E = σ/ε₀", "Sirt zaryadiga bosim: p = σ²/(2ε₀)"],
          ["Gaussian pillbox: no flux through the inner face", "E·S = σS/ε₀ ⇒ E = σ/ε₀", "Pressure on the surface charge: p = σ²/(2ε₀)"],
          ["Гауссова «таблетка»: поток через внутреннее основание равен нулю", "E·S = σS/ε₀ ⇒ E = σ/ε₀", "Давление на поверхностный заряд: p = σ²/(2ε₀)"]],
      n: ["O‘tkazgich sirti yaqinidagi maydon kattaligini topamiz. Sirtning kichik bo‘lagini o‘rab olgan yassi silindr — Gauss «tabletkasi»ni olamiz: bir asosi o‘tkazgich ichida, ikkinchisi tashqarida. Ichki asos orqali oqim nol, chunki u yerda maydon yo‘q; yon sirt orqali ham nol, chunki maydon sirtga tik; faqat tashqi asos orqali E·S oqim o‘tadi. Ichkaridagi zaryad σS. Gauss teoremasidan E = σ/ε₀. E’tibor bering: bu cheksiz zaryadlangan tekislik maydonidan ikki marta katta, chunki o‘tkazgichda barcha kuch chiziqlari faqat bir tomonga — tashqariga chiqadi. Sirt zaryadlariga ham maydon ta’sir qiladi, lekin faqat boshqa zaryadlar hosil qilgan qism, ya’ni o‘rtacha maydon E/2. Shuning uchun birlik yuzaga ta’sir kuchi p = σE/2 = σ²/(2ε₀) — u doim tashqariga yo‘nalgan va zaryadlangan sovun pufagini kengaytiradi.",
          "Let us find the size of the field near the surface of a conductor. Take a flat cylinder, a Gaussian “pillbox”, enclosing a small piece of the surface, with one face inside the conductor and the other outside. The flux through the inner face is zero because there is no field there; through the side it is also zero because the field is perpendicular to the surface; only the outer face carries flux E·S. The enclosed charge is σS. Gauss's theorem gives E = σ/ε₀. Note that this is twice the field of an infinite charged plane, because for a conductor all the field lines leave on one side only, outward. The field also acts on the surface charges themselves, but only the part produced by other charges, the average field E/2. So the force per unit area is p = σE/2 = σ²/(2ε₀); it always points outward and makes a charged soap bubble expand.",
          "Найдём величину поля у поверхности проводника. Возьмём плоский цилиндр — гауссову «таблетку», охватывающую малый участок поверхности: одно основание внутри проводника, другое снаружи. Поток через внутреннее основание равен нулю, так как там нет поля; через боковую поверхность тоже ноль, так как поле перпендикулярно поверхности; лишь через внешнее основание проходит поток E·S. Заряд внутри σS. Теорема Гаусса даёт E = σ/ε₀. Заметим: это вдвое больше поля бесконечной заряженной плоскости, потому что у проводника все силовые линии выходят лишь в одну сторону — наружу. Поле действует и на сами поверхностные заряды, но только та его часть, что создана другими зарядами, то есть среднее поле E/2. Поэтому сила на единицу площади p = σE/2 = σ²/(2ε₀); она всегда направлена наружу и раздувает заряженный мыльный пузырь."],
      d: [["law", "O‘tkazgich sirti yonidagi maydon sirt zaryad zichligiga proporsional: E = σ/ε₀.", "The field just outside a conductor is proportional to the surface charge density: E = σ/ε₀.", "Поле у поверхности проводника пропорционально поверхностной плотности заряда: E = σ/ε₀."]],
      e: [["\\oint\\vec E\\cdot d\\vec S=ES=\\dfrac{\\sigma S}{\\varepsilon_0}\\ \\Rightarrow\\ E=\\dfrac{\\sigma}{\\varepsilon_0}", "Gauss teoremasi", "Gauss's theorem", "теорема Гаусса"],
          ["p=\\sigma\\,\\dfrac{E}{2}=\\dfrac{\\sigma^{2}}{2\\varepsilon_0}=\\dfrac{\\varepsilon_0E^{2}}{2}", "sirtga bosim", "pressure on the surface", "давление на поверхность"]],
      a: "el_condNear" }),
    s({ t: ["Zaryadning sirt bo‘yicha taqsimlanishi", "Distribution of charge over the surface", "Распределение заряда по поверхности"],
      p: [["Ikki sim bilan ulangan shar: φ₁ = φ₂", "σ₁R₁ = σ₂R₂ — egrilik katta joyda σ katta", "Uchlarda maydon kuchli: toj razryadi, yashin qaytargich"],
          ["Two balls joined by a wire: φ₁ = φ₂", "σ₁R₁ = σ₂R₂: σ is large where the curvature is large", "The field is strong at points: corona discharge, lightning rods"],
          ["Два шара, соединённых проволокой: φ₁ = φ₂", "σ₁R₁ = σ₂R₂ — σ велика там, где велика кривизна", "У остриёв поле сильное: коронный разряд, молниеотвод"]],
      n: ["Zaryad o‘tkazgich sirtida bir tekis taqsimlanmaydi. Buni oddiy model bilan ko‘ramiz: radiuslari R₁ va R₂ bo‘lgan ikki o‘tkazuvchi shar uzoq ingichka sim bilan ulangan. Ular bitta o‘tkazgichni tashkil qilgani uchun potensiallari teng: kq₁/R₁ = kq₂/R₂. Zaryadlar q = 4πR²σ bo‘lgani uchun σ₁R₁ = σ₂R₂, ya’ni sirt zichligi radiusga teskari proporsional: kichik shar sirtida zichlik va demak maydon kattaroq. Ixtiyoriy shakldagi o‘tkazgich uchun ham xuddi shunday: egrilik katta bo‘lgan joylarda, ayniqsa o‘tkir uchlarda, zaryad zichligi va maydon eng katta. Uchlarda maydon shunchalik kuchli bo‘lishi mumkinki, havo ionlanadi va zaryad oqib ketadi — bu toj razryadi. Yashin qaytargich shu hodisaga asoslangan: o‘tkir uch bulutdagi zaryadni asta neytrallaydi va zarba sodir bo‘lsa uni Yerga yo‘naltiradi. Yuqori kuchlanishli qurilmalarda esa, aksincha, o‘tkir qirralardan qochiladi.",
          "Charge is not spread evenly over the surface of a conductor. A simple model shows this: two conducting balls of radii R₁ and R₂ joined by a long thin wire. They form one conductor, so their potentials are equal: kq₁/R₁ = kq₂/R₂. Since q = 4πR²σ, we get σ₁R₁ = σ₂R₂, so the surface density is inversely proportional to the radius: on the small ball the density, and hence the field, is larger. The same holds for a conductor of any shape: where the curvature is large, especially at sharp points, the charge density and the field are greatest. At points the field can be so strong that the air is ionised and the charge leaks away; this is corona discharge. The lightning rod is based on this: a sharp point slowly neutralises the charge of a cloud and, if a strike does occur, guides it to earth. In high-voltage equipment, on the contrary, sharp edges are avoided.",
          "Заряд распределяется по поверхности проводника неравномерно. Покажем это на простой модели: два проводящих шара радиусами R₁ и R₂ соединены длинной тонкой проволокой. Они образуют один проводник, поэтому их потенциалы равны: kq₁/R₁ = kq₂/R₂. Так как q = 4πR²σ, получаем σ₁R₁ = σ₂R₂, то есть поверхностная плотность обратно пропорциональна радиусу: на малом шаре плотность, а значит и поле, больше. Так же и для проводника любой формы: там, где кривизна велика, особенно на остриях, плотность заряда и поле максимальны. У остриёв поле может быть настолько сильным, что воздух ионизуется и заряд стекает — это коронный разряд. На этом основан молниеотвод: острие постепенно нейтрализует заряд облака и, если удар всё же происходит, направляет его в землю. В высоковольтной аппаратуре, наоборот, острых кромок избегают."],
      d: [["rule", "O‘tkazgich sirtida zaryad zichligi egrilik katta bo‘lgan joylarda, ayniqsa uchlarda, eng katta.", "On a conductor the charge density is greatest where the curvature is large, especially at points.", "На поверхности проводника плотность заряда наибольшая там, где велика кривизна, особенно на остриях."],
          ["def", "Toj razryadi — o‘tkir uch atrofidagi kuchli maydonda gazning ionlanishi va zaryadning oqib ketishi.", "Corona discharge is the ionisation of gas and leakage of charge in the strong field around a sharp point.", "Коронный разряд — ионизация газа и стекание заряда в сильном поле вблизи острия."]],
      e: [["\\dfrac{kq_1}{R_1}=\\dfrac{kq_2}{R_2},\\quad q=4\\pi R^{2}\\sigma", "potensiallar teng", "equal potentials", "равенство потенциалов"],
          ["\\sigma_1R_1=\\sigma_2R_2\\ \\Rightarrow\\ \\dfrac{E_1}{E_2}=\\dfrac{\\sigma_1}{\\sigma_2}=\\dfrac{R_2}{R_1}", "zichlik radiusga teskari", "density inversely proportional to radius", "плотность обратно пропорциональна радиусу"]],
      a: "el_tip" }),
    s({ t: ["Elektrostatik himoya", "Electrostatic shielding", "Электростатическая защита"],
      p: [["Berk o‘tkazuvchi qobiq ichida tashqi maydon yo‘q", "Induksiyalangan zaryadlar tashqi maydonni ichkarida kompensatsiyalaydi", "Faradey qafasi: to‘r ham himoya qiladi"],
          ["Inside a closed conducting shell there is no external field", "Induced charges cancel the external field inside", "The Faraday cage: even a mesh shields"],
          ["Внутри замкнутой проводящей оболочки внешнего поля нет", "Индуцированные заряды компенсируют внешнее поле внутри", "Клетка Фарадея: экранирует даже сетка"]],
      n: ["Agar o‘tkazgich ichida bo‘shliq bo‘lsa va unda zaryad bo‘lmasa, bo‘shliqda ham maydon nolga teng. Haqiqatan, bo‘shliq devori ekvipotensial va ichida zaryad yo‘q, Laplas tenglamasi yechimining yagonaligiga ko‘ra bo‘shliqda potensial o‘zgarmas, demak maydon yo‘q. Tashqi maydon qanchalik kuchli bo‘lmasin, qobiqning tashqi sirtida induksiyalangan zaryadlar uni ichkarida aniq kompensatsiyalaydi. Bu elektrostatik himoya deyiladi. Faradey o‘zi katta metall qafas ichiga kirib, tashqarisida kuchli uchqunlar chaqnab turganda ham sezgir elektroskop hech narsa ko‘rsatmasligini namoyish qilgan. Amalda yaxlit qobiq o‘rniga metall to‘r ham yetarli, agar to‘r ko‘zlari himoya qilinayotgan sohaga nisbatan kichik bo‘lsa. Sezgir o‘lchov asboblari metall g‘ilofga joylanadi, kabellar ekranlanadi; yashin urganda avtomobil yoki samolyot ichidagi odamlar xavfsiz bo‘lishi ham shu bilan tushuntiriladi.",
          "If a conductor has a cavity with no charge in it, the field in the cavity is also zero. Indeed, the wall of the cavity is equipotential and there is no charge inside, so by the uniqueness of the solution of Laplace's equation the potential in the cavity is constant and there is no field. However strong the external field, the charges induced on the outer surface of the shell cancel it exactly inside. This is called electrostatic shielding. Faraday himself went into a large metal cage and showed that a sensitive electroscope registered nothing even while strong sparks flashed outside. In practice a metal mesh is enough instead of a solid shell, if its holes are small compared with the region being shielded. Sensitive instruments are placed in metal cases and cables are screened; this also explains why people inside a car or an aircraft are safe when lightning strikes it.",
          "Если в проводнике есть полость без зарядов, поле в полости тоже равно нулю. Действительно, стенка полости эквипотенциальна, а зарядов внутри нет, поэтому по единственности решения уравнения Лапласа потенциал в полости постоянен и поля нет. Как бы сильно ни было внешнее поле, заряды, индуцированные на внешней поверхности оболочки, точно компенсируют его внутри. Это называют электростатической защитой. Сам Фарадей забирался в большую металлическую клетку и показывал, что чувствительный электроскоп ничего не регистрирует, даже когда снаружи сверкают сильные искры. На практике вместо сплошной оболочки достаточно металлической сетки, если её ячейки малы по сравнению с защищаемой областью. Чувствительные приборы помещают в металлические корпуса, кабели экранируют; этим же объясняется, почему люди в автомобиле или самолёте в безопасности при ударе молнии."],
      d: [["law", "Berk o‘tkazuvchi qobiq ichidagi zaryadsiz bo‘shliqda tashqi zaryadlar maydoni nolga teng (elektrostatik himoya).", "In a charge-free cavity inside a closed conducting shell the field of external charges is zero (electrostatic shielding).", "В полости без зарядов внутри замкнутой проводящей оболочки поле внешних зарядов равно нулю (электростатическая защита)."]],
      e: [["\\nabla^{2}\\varphi=0,\\ \\ \\varphi\\big|_{S}=\\text{const}\\ \\Rightarrow\\ \\varphi=\\text{const},\\ \\vec E=0", "bo‘shliqda Laplas tenglamasi yechimi", "solution of Laplace's equation in the cavity", "решение уравнения Лапласа в полости"]],
      a: "el_cage" }),
    s({ t: ["Bir jinsli maydondagi o‘tkazuvchi shar", "A conducting sphere in a uniform field", "Проводящий шар в однородном поле"],
      p: [["Induksiyalangan zaryad σ = 3ε₀E₀ cos θ", "Tashqi maydon = E₀ + induksiyalangan dipol maydoni", "Kuch chiziqlari sharga tik kiradi va chiqadi"],
          ["Induced charge σ = 3ε₀E₀ cos θ", "Outside field = E₀ plus the field of an induced dipole", "Field lines enter and leave the sphere perpendicularly"],
          ["Индуцированный заряд σ = 3ε₀E₀ cos θ", "Внешнее поле = E₀ + поле индуцированного диполя", "Силовые линии входят в шар и выходят из него перпендикулярно"]],
      n: ["Neytral o‘tkazuvchi sharni bir jinsli E₀ maydonga joylashtiraylik. Elektronlar maydonga qarshi siljiydi: shar bir yarmida manfiy, ikkinchisida musbat zaryad paydo bo‘ladi. Laplas tenglamasini sferik koordinatalarda yechish shuni ko‘rsatadiki, induksiyalangan zaryad zichligi σ = 3ε₀E₀ cos θ, bu yerda θ — maydon yo‘nalishidan hisoblangan burchak. Bu zaryadlar sharning ichida tashqi maydonni aniq kompensatsiyalovchi bir jinsli maydon, tashqarida esa dipol momenti p = 4πε₀R³E₀ bo‘lgan dipol maydonini hosil qiladi. Natijada tashqi maydon E₀ va dipol maydoni yig‘indisi bo‘lib, kuch chiziqlari sharga yaqinlashganda egiladi va sirtga tik kiradi. Shar «tortib olingan» kuch chiziqlari sababli uning oldi va orqasida maydon kuchayadi: qutblarda E = 3E₀. Bu natija metall zarralar maydonni qanday buzishini va o‘tkazuvchi zarralar dielektrikka qo‘shilganda nima bo‘lishini tushunishga yordam beradi.",
          "Let us place a neutral conducting sphere in a uniform field E₀. The electrons shift against the field: negative charge appears on one half of the sphere and positive charge on the other. Solving Laplace's equation in spherical coordinates shows that the induced charge density is σ = 3ε₀E₀ cos θ, where θ is measured from the field direction. Inside the sphere these charges create a uniform field that exactly cancels the external one, and outside they create the field of a dipole with moment p = 4πε₀R³E₀. So the outside field is the sum of E₀ and the dipole field: the field lines bend as they approach the sphere and enter its surface perpendicularly. Because the sphere draws the field lines in, the field is enhanced in front of and behind it: at the poles E = 3E₀. This result helps to understand how metal particles distort a field and what happens when conducting particles are added to a dielectric.",
          "Поместим нейтральный проводящий шар в однородное поле E₀. Электроны сместятся против поля: на одной половине шара появится отрицательный заряд, на другой — положительный. Решение уравнения Лапласа в сферических координатах показывает, что плотность индуцированного заряда σ = 3ε₀E₀ cos θ, где θ отсчитывается от направления поля. Внутри шара эти заряды создают однородное поле, точно компенсирующее внешнее, а снаружи — поле диполя с моментом p = 4πε₀R³E₀. Поэтому поле снаружи — сумма E₀ и поля диполя: силовые линии изгибаются, подходя к шару, и входят в его поверхность перпендикулярно. Так как шар «стягивает» силовые линии, поле перед ним и за ним усиливается: на полюсах E = 3E₀. Этот результат помогает понять, как металлические частицы искажают поле и что происходит при введении проводящих частиц в диэлектрик."],
      d: [["rule", "Tashqi maydondagi neytral o‘tkazgich induksiyalangan dipolga aylanadi; shar uchun p = 4πε₀R³E₀.", "A neutral conductor in an external field becomes an induced dipole; for a sphere p = 4πε₀R³E₀.", "Нейтральный проводник во внешнем поле становится индуцированным диполем; для шара p = 4πε₀R³E₀."]],
      e: [["\\sigma(\\theta)=3\\varepsilon_0E_0\\cos\\theta", "induksiyalangan zaryad", "induced charge", "индуцированный заряд"],
          ["\\varphi=-E_0r\\cos\\theta\\left(1-\\dfrac{R^{3}}{r^{3}}\\right)", "shar tashqarisidagi potensial", "potential outside the sphere", "потенциал вне шара"],
          ["\\vec p=4\\pi\\varepsilon_0R^{3}\\vec E_0,\\qquad E(\\theta=0)=3E_0", "dipol momenti va qutbdagi maydon", "dipole moment and field at the pole", "дипольный момент и поле на полюсе"]],
      a: "el_induced" }),
    s({ t: ["Tasvirlar usuli", "The method of images", "Метод изображений"],
      p: [["Zaryad va Yerga ulangan o‘tkazuvchi tekislik", "Tekislikni −q «tasvir» zaryad bilan almashtiramiz", "Tortishish kuchi F = kq²/(2a)²"],
          ["A charge near an earthed conducting plane", "Replace the plane with an “image” charge −q", "Attractive force F = kq²/(2a)²"],
          ["Заряд и заземлённая проводящая плоскость", "Плоскость заменяем зарядом-«изображением» −q", "Сила притяжения F = kq²/(2a)²"]],
      n: ["O‘tkazgichlar bilan bog‘liq masalalarda sirtdagi induksiyalangan zaryad taqsimoti noma’lum, shuning uchun maydonni to‘g‘ridan-to‘g‘ri hisoblash qiyin. Ba’zi hollarda tasvirlar usuli yordam beradi. Yerga ulangan cheksiz o‘tkazuvchi tekislikdan a masofada q zaryad turgan bo‘lsin. Tekislik potensiali nol. Endi tekislikni olib tashlab, uning o‘rniga ko‘zgudagi tasvir kabi simmetrik nuqtada −q zaryad qo‘yamiz. Ikki zaryad hosil qilgan maydon simmetriya tekisligida nol potensialga ega — ya’ni chegaraviy shart bajariladi. Yagonalik teoremasiga ko‘ra tekislikning yuqori tomonidagi maydon aynan shu ikki zaryad maydoniga teng. Demak, zaryadga ta’sir kuchi tasvir zaryadi bilan Kulon tortishishiga teng: F = kq²/(2a)². Induksiyalangan zaryad zichligi σ = −qa/(2πr³), uning yig‘indisi −q. Shu usul elektronning metalldan chiqish ishi va maydon emissiyasini tushuntirishda ishlatiladi.",
          "In problems with conductors the distribution of induced charge on the surface is unknown, so calculating the field directly is hard. In some cases the method of images helps. Let a charge q sit a distance a from an infinite earthed conducting plane. The potential of the plane is zero. Now remove the plane and put a charge −q at the mirror-image point instead. The field of the two charges has zero potential on the plane of symmetry, so the boundary condition is satisfied. By the uniqueness theorem the field above the plane is exactly the field of these two charges. So the force on the charge is the Coulomb attraction to the image charge: F = kq²/(2a)². The induced charge density is σ = −qa/(2πr³), with total −q. This method is used to explain the work function of electrons leaving a metal and field emission.",
          "В задачах с проводниками распределение индуцированного заряда на поверхности неизвестно, поэтому рассчитать поле напрямую трудно. В ряде случаев помогает метод изображений. Пусть заряд q находится на расстоянии a от бесконечной заземлённой проводящей плоскости. Потенциал плоскости равен нулю. Уберём плоскость и поместим вместо неё в зеркально-симметричную точку заряд −q. Поле двух зарядов имеет нулевой потенциал на плоскости симметрии — граничное условие выполнено. По теореме единственности поле над плоскостью в точности равно полю этих двух зарядов. Значит, сила, действующая на заряд, — это кулоновское притяжение к заряду-изображению: F = kq²/(2a)². Плотность индуцированного заряда σ = −qa/(2πr³), в сумме −q. Метод используется для объяснения работы выхода электрона из металла и автоэлектронной эмиссии."],
      d: [["def", "Tasvirlar usuli — o‘tkazgich sirtini chegaraviy shartni qanoatlantiradigan xayoliy (tasvir) zaryadlar bilan almashtirib maydonni topish usuli.", "The method of images finds a field by replacing a conducting surface with fictitious image charges that satisfy the boundary condition.", "Метод изображений — нахождение поля заменой проводящей поверхности фиктивными зарядами-изображениями, удовлетворяющими граничному условию."]],
      e: [["\\varphi=kq\\left(\\dfrac{1}{r_1}-\\dfrac{1}{r_2}\\right),\\quad \\varphi\\big|_{z=0}=0", "ikki zaryad potensiali", "potential of the two charges", "потенциал двух зарядов"],
          ["F=\\dfrac{kq^{2}}{(2a)^{2}}", "tekislikka tortilish kuchi", "force of attraction to the plane", "сила притяжения к плоскости"],
          ["\\sigma(r)=-\\dfrac{qa}{2\\pi r^{3}},\\quad \\int\\sigma\\,dS=-q", "induksiyalangan zaryad", "induced charge", "индуцированный заряд"]],
      a: "el_image" }),
    s({ t: ["O‘tkazgich ichidagi zaryad. Van-de-Graaf generatori", "Charge inside a conductor. The Van de Graaff generator", "Заряд внутри проводника. Генератор Ван-де-Граафа"],
      p: [["Bo‘shliqqa kiritilgan zaryad tashqi sirtda teng zaryad induksiyalaydi", "Ichki devorga tekkizilsa, zaryad to‘liq tashqi sirtga o‘tadi", "Shu prinsipda millionlab voltli generator ishlaydi"],
          ["A charge put in a cavity induces an equal charge on the outer surface", "Touching the inner wall transfers the whole charge to the outer surface", "A generator of millions of volts works on this principle"],
          ["Заряд, внесённый в полость, индуцирует такой же заряд на внешней поверхности", "При касании внутренней стенки весь заряд переходит на внешнюю поверхность", "На этом принципе работает генератор на миллионы вольт"]],
      n: ["Agar berk o‘tkazgich bo‘shlig‘iga q zaryad kiritsak, bo‘shliq devorida −q, tashqi sirtda esa +q zaryad induksiyalanadi — buni o‘tkazgich ichidan o‘tgan Gauss sirti yordamida isbotlash oson. Zaryadli jism ichki devorga tekkizilsa, uning zaryadi devordagi −q bilan neytrallanadi va o‘tkazgichning tashqi sirtida +q qoladi. Ajoyib tomoni shundaki, bu o‘tkazgich potensiali qanchalik yuqori bo‘lmasin, to‘liq sodir bo‘ladi, chunki ichkarida maydon yo‘q va zaryad o‘tishiga hech narsa qarshilik qilmaydi. Faradey chelagi deb ataluvchi bu tajriba Van-de-Graaf generatorining asosidir. Unda harakatlanuvchi izolyatsion tasma pastdan zaryad olib, yuqoridagi katta metall sferaning ichiga olib kiradi, u yerda zaryad cho‘tka orqali sferaga o‘tadi va darhol tashqi sirtga tarqaladi. Shu yo‘l bilan bir necha million voltgacha potensial olinadi va zaryadli zarralarni tezlatishda foydalaniladi.",
          "If a charge q is put into the cavity of a closed conductor, a charge −q is induced on the wall of the cavity and +q on the outer surface; this is easy to prove with a Gaussian surface passing through the conductor. If the charged body touches the inner wall, its charge is neutralised by the −q on the wall and +q remains on the outer surface of the conductor. The remarkable thing is that this happens completely however high the conductor's potential, because there is no field inside and nothing opposes the transfer. This experiment, known as Faraday's ice-pail, is the basis of the Van de Graaff generator. In it a moving insulating belt picks up charge at the bottom and carries it inside a large metal sphere at the top, where the charge passes through a brush to the sphere and at once spreads over its outer surface. In this way potentials of several million volts are reached and used to accelerate charged particles.",
          "Если внести заряд q в полость замкнутого проводника, на стенке полости индуцируется −q, а на внешней поверхности +q; это легко доказать с помощью гауссовой поверхности, проходящей внутри проводника. Если заряженное тело коснётся внутренней стенки, его заряд нейтрализуется зарядом −q на стенке, и на внешней поверхности проводника останется +q. Замечательно, что это происходит полностью, как бы ни был велик потенциал проводника, потому что внутри поля нет и переходу заряда ничто не препятствует. Этот опыт, называемый ведёрком Фарадея, лежит в основе генератора Ван-де-Граафа. В нём движущаяся изолирующая лента забирает заряд внизу и вносит его внутрь большой металлической сферы наверху, где заряд через щётку переходит на сферу и сразу распределяется по её внешней поверхности. Так получают потенциалы до нескольких миллионов вольт и используют их для ускорения заряженных частиц."],
      d: [["rule", "O‘tkazgich bo‘shlig‘idagi q zaryad devorda −q, tashqi sirtda +q zaryad induksiyalaydi.", "A charge q in the cavity of a conductor induces −q on the wall and +q on the outer surface.", "Заряд q в полости проводника индуцирует −q на стенке полости и +q на внешней поверхности."]],
      e: [["\\oint_{S'}\\vec E\\cdot d\\vec S=0\\ \\Rightarrow\\ q+q_{w}=0,\\ q_{w}=-q", "o‘tkazgich ichidagi Gauss sirti (q_w — devor zaryadi)", "Gaussian surface inside the conductor (q_w is the wall charge)", "гауссова поверхность в проводнике (q_w — заряд стенки)"],
          ["\\varphi=\\dfrac{kQ}{R}\\sim10^{6}\\ \\text{V}", "generator potensiali", "potential of the generator", "потенциал генератора"]],
      a: "el_vdg" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["Muvozanatda o‘tkazgich ichida E = 0, φ = const", "Zaryad sirtda; sirt yonida E = σ/ε₀; uchlarda σ katta", "Elektrostatik himoya, tasvirlar usuli, Faradey chelagi"],
          ["At equilibrium E = 0 and φ = const inside a conductor", "Charge on the surface; near it E = σ/ε₀; σ large at points", "Electrostatic shielding, method of images, Faraday's ice-pail"],
          ["В равновесии внутри проводника E = 0, φ = const", "Заряд на поверхности; у неё E = σ/ε₀; на остриях σ велика", "Электростатическая защита, метод изображений, ведёрко Фарадея"]],
      n: ["Xulosa qilamiz. Erkin zaryadlar tufayli o‘tkazgich ichida muvozanatda maydon nolga teng; shundan o‘tkazgichning ekvipotensialligi, sirtdagi maydonning sirtga tikligi va ortiqcha zaryadning faqat sirtda joylashishi kelib chiqadi. Sirt yonidagi maydon σ/ε₀, sirtga bosim σ²/(2ε₀). Zaryad egrilik katta joyda zichroq, shuning uchun uchlarda toj razryadi yuz beradi. Berk qobiq ichida tashqi maydon yo‘q — bu elektrostatik himoya. Tashqi maydonda o‘tkazgich induksiyalangan dipolga aylanadi; tasvirlar usuli ba’zi masalalarni oson yechadi; bo‘shliqdagi zaryad to‘liq tashqi sirtga o‘tadi. Nazorat savollari: nima uchun o‘tkazgich ichida maydon bo‘lsa, muvozanat bo‘lmaydi? Ikki shar sim bilan ulanganda kichigida maydon nega kattaroq? Zaryad tekislikdan a masofada bo‘lsa, tasvir zaryad qayerda? Keyingi ma’ruzada elektr sig‘imi va kondensatorlarni o‘rganamiz.",
          "To sum up. Because of its free charges, the field inside a conductor at equilibrium is zero; from this follow the equipotentiality of the conductor, the perpendicularity of the field at its surface and the location of excess charge on the surface only. The field near the surface is σ/ε₀ and the pressure on it σ²/(2ε₀). Charge is denser where the curvature is large, so corona discharge occurs at points. Inside a closed shell there is no external field: this is electrostatic shielding. In an external field a conductor becomes an induced dipole; the method of images solves some problems easily; a charge in a cavity passes completely to the outer surface. Review questions: why is there no equilibrium if there is a field inside a conductor? When two balls are joined by a wire, why is the field larger at the smaller one? If a charge is a distance a from a plane, where is its image? In the next lecture we study capacitance and capacitors.",
          "Подведём итоги. Благодаря свободным зарядам поле внутри проводника в равновесии равно нулю; отсюда следуют эквипотенциальность проводника, перпендикулярность поля к его поверхности и расположение избыточного заряда только на поверхности. Поле у поверхности равно σ/ε₀, давление на неё σ²/(2ε₀). Заряд гуще там, где велика кривизна, поэтому на остриях возникает коронный разряд. Внутри замкнутой оболочки внешнего поля нет — это электростатическая защита. Во внешнем поле проводник становится индуцированным диполем; метод изображений легко решает некоторые задачи; заряд из полости полностью переходит на внешнюю поверхность. Контрольные вопросы: почему при наличии поля внутри проводника нет равновесия? Почему у двух шаров, соединённых проволокой, поле больше у меньшего? Где находится изображение заряда, удалённого на a от плоскости? На следующей лекции изучим электроёмкость и конденсаторы."],
      d: [["note", "Asosiy natijalar: E_in = 0; φ = const; E = σ/ε₀; p = σ²/(2ε₀); σ₁R₁ = σ₂R₂.", "Key results: E_in = 0; φ = const; E = σ/ε₀; p = σ²/(2ε₀); σ₁R₁ = σ₂R₂.", "Основные результаты: E_in = 0; φ = const; E = σ/ε₀; p = σ²/(2ε₀); σ₁R₁ = σ₂R₂."]],
      e: [["E_{in}=0,\\quad E_{S}=\\dfrac{\\sigma}{\\varepsilon_0},\\quad \\varphi=\\text{const}", "o‘tkazgich elektrostatikasi", "electrostatics of conductors", "электростатика проводников"]],
      a: "el_condSurf" }),
  ]);

  /* =============== 8-ma'ruza =============== */
  E.lec("L08", ["Elektr sig‘im. Kondensatorlar", "Capacitance. Capacitors", "Электроёмкость. Конденсаторы"], [
    s({ t: ["Yakkalangan o‘tkazgich sig‘imi", "Capacitance of an isolated conductor", "Ёмкость уединённого проводника"],
      p: [["O‘tkazgich potensiali zaryadiga proporsional: φ = q/C", "Sig‘im C = q/φ shakl, o‘lcham va muhitga bog‘liq", "Shar: C = 4πε₀εR; birligi farad"],
          ["A conductor's potential is proportional to its charge: φ = q/C", "Capacitance C = q/φ depends on shape, size and medium", "Sphere: C = 4πε₀εR; unit: the farad"],
          ["Потенциал проводника пропорционален его заряду: φ = q/C", "Ёмкость C = q/φ зависит от формы, размеров и среды", "Шар: C = 4πε₀εR; единица — фарад"]],
      n: ["Boshqa jismlardan uzoqda joylashgan yakkalangan o‘tkazgichga zaryad bersak, uning potensiali o‘zgaradi. Superpozitsiya prinsipi tufayli zaryad n marta ortsa, sirtdagi taqsimot shakli saqlanadi va potensial ham n marta ortadi: φ ∝ q. Proporsionallik koeffitsiyenti C = q/φ o‘tkazgichning elektr sig‘imi deyiladi. Sig‘im zaryad va potensialga bog‘liq emas, faqat o‘tkazgichning shakli, o‘lchamlari va atrofdagi muhitga bog‘liq. Sig‘im birligi farad: 1 F = 1 C/V. Sharning potensiali φ = q/(4πε₀εR), shuning uchun C = 4πε₀εR. Bu juda katta birlik: sig‘imi 1 F bo‘lgan shar radiusi 9·10⁹ m — Quyosh radiusidan 13 marta katta bo‘lardi! Hatto butun Yer sharining sig‘imi atigi taxminan 700 μF. Shuning uchun amalda mikrofarad, nanofarad va pikofarad ishlatiladi. Grafikda sig‘im φ(q) to‘g‘ri chiziq qiyaligiga teskari kattalik ekani ko‘rinadi.",
          "If we give charge to an isolated conductor far from other bodies, its potential changes. By superposition, if the charge increases n times, the shape of its distribution over the surface is kept and the potential also increases n times: φ ∝ q. The constant of proportionality C = q/φ is called the capacitance of the conductor. Capacitance does not depend on the charge or the potential, only on the shape and size of the conductor and on the surrounding medium. The unit of capacitance is the farad: 1 F = 1 C/V. The potential of a sphere is φ = q/(4πε₀εR), so C = 4πε₀εR. This is a huge unit: a sphere with a capacitance of 1 F would have a radius of 9·10⁹ m, thirteen times the radius of the Sun! Even the whole Earth has a capacitance of only about 700 μF. So in practice microfarads, nanofarads and picofarads are used. The graph shows that the capacitance is the inverse of the slope of the straight line φ(q).",
          "Если сообщить заряд уединённому проводнику, находящемуся вдали от других тел, его потенциал изменится. По принципу суперпозиции при увеличении заряда в n раз форма его распределения по поверхности сохраняется, и потенциал тоже растёт в n раз: φ ∝ q. Коэффициент пропорциональности C = q/φ называют электроёмкостью проводника. Ёмкость не зависит от заряда и потенциала, а только от формы и размеров проводника и окружающей среды. Единица ёмкости — фарад: 1 Ф = 1 Кл/В. Потенциал шара φ = q/(4πε₀εR), поэтому C = 4πε₀εR. Это огромная единица: шар ёмкостью 1 Ф имел бы радиус 9·10⁹ м — в 13 раз больше радиуса Солнца! Даже ёмкость всего земного шара лишь около 700 мкФ. Поэтому на практике используют микрофарады, нанофарады и пикофарады. На графике видно, что ёмкость — величина, обратная наклону прямой φ(q)."],
      d: [["def", "Elektr sig‘im C = q/φ — o‘tkazgich zaryadining uning potensialiga nisbati; birligi farad (1 F = 1 C/V).", "Capacitance C = q/φ is the ratio of a conductor's charge to its potential; its unit is the farad (1 F = 1 C/V).", "Электроёмкость C = q/φ — отношение заряда проводника к его потенциалу; единица — фарад (1 Ф = 1 Кл/В)."]],
      e: [["C=\\dfrac{q}{\\varphi}", "ta’rif", "definition", "определение"],
          ["\\varphi=\\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon R}\\ \\Rightarrow\\ C=4\\pi\\varepsilon_0\\varepsilon R", "shar sig‘imi", "capacitance of a sphere", "ёмкость шара"],
          ["C_{\\oplus}=\\dfrac{6{,}4\\cdot10^{6}}{9\\cdot10^{9}}\\approx7\\cdot10^{-4}\\ \\text{F}", "Yer sig‘imi", "capacitance of the Earth", "ёмкость Земли"]],
      a: "el_capSphere" }),
    s({ t: ["Kondensator", "The capacitor", "Конденсатор"],
      p: [["Ikki o‘tkazgich (qoplama) va ular orasidagi dielektrik", "Qoplamalarda +q va −q; maydon ular orasida to‘plangan", "Sig‘im C = q/U, U — qoplamalar orasidagi kuchlanish"],
          ["Two conductors (plates) with a dielectric between them", "Plates carry +q and −q; the field is concentrated between them", "Capacitance C = q/U, U being the voltage between the plates"],
          ["Два проводника (обкладки) и диэлектрик между ними", "На обкладках +q и −q; поле сосредоточено между ними", "Ёмкость C = q/U, U — напряжение между обкладками"]],
      n: ["Yakkalangan o‘tkazgichlarning sig‘imi kichik va atrofdagi jismlarga bog‘liq. Katta va barqaror sig‘im olish uchun kondensator ishlatiladi. Kondensator — yupqa dielektrik qatlam bilan ajratilgan ikki o‘tkazgich, ularni qoplamalar deyiladi. Kondensatorni zaryadlash uchun qoplamalarni tok manbaiga ulaymiz: manba bir qoplamadan ikkinchisiga elektronlarni ko‘chiradi, natijada ularda kattaligi teng, ishorasi qarama-qarshi +q va −q zaryadlar paydo bo‘ladi. Qoplamalar shakli shunday tanlanadiki, maydon deyarli butunlay ular orasida to‘plansin, shunda tashqi jismlar sig‘imga ta’sir qilmaydi. Kondensator sig‘imi qoplamalardan biridagi zaryadning qoplamalar orasidagi potensiallar farqiga nisbati: C = q/U. Kondensatorlar elektronikaning eng keng tarqalgan elementlari: ular energiyani to‘playdi, signallarni filtrlaydi, tebranish konturlarida chastotani belgilaydi. Rasmda kondensator batareyaga ulanib, zaryadlanmoqda.",
          "Isolated conductors have small capacitances that depend on nearby bodies. To obtain a large and stable capacitance a capacitor is used. A capacitor is two conductors, called plates, separated by a thin layer of dielectric. To charge it we connect the plates to a source: the source moves electrons from one plate to the other, so equal and opposite charges +q and −q appear on them. The shape of the plates is chosen so that the field is almost entirely between them; then outside bodies do not affect the capacitance. The capacitance of a capacitor is the charge on one plate divided by the potential difference between the plates: C = q/U. Capacitors are among the most common elements of electronics: they store energy, filter signals and set the frequency in oscillating circuits. In the picture a capacitor connected to a battery is charging.",
          "Ёмкость уединённых проводников мала и зависит от окружающих тел. Чтобы получить большую и стабильную ёмкость, используют конденсатор. Конденсатор — два проводника, называемые обкладками, разделённые тонким слоем диэлектрика. Чтобы зарядить конденсатор, обкладки подключают к источнику: источник переносит электроны с одной обкладки на другую, и на них появляются равные по модулю противоположные заряды +q и −q. Форму обкладок выбирают так, чтобы поле почти целиком было сосредоточено между ними; тогда внешние тела не влияют на ёмкость. Ёмкость конденсатора — отношение заряда одной из обкладок к разности потенциалов между ними: C = q/U. Конденсаторы — одни из самых распространённых элементов электроники: они накапливают энергию, фильтруют сигналы, задают частоту в колебательных контурах. На рисунке конденсатор, подключённый к батарее, заряжается."],
      d: [["def", "Kondensator — dielektrik bilan ajratilgan, teng va qarama-qarshi zaryadlangan ikki o‘tkazgichdan (qoplamadan) iborat sistema.", "A capacitor is a system of two conductors (plates) separated by a dielectric and carrying equal and opposite charges.", "Конденсатор — система двух проводников (обкладок), разделённых диэлектриком и несущих равные противоположные заряды."],
          ["def", "Kondensator sig‘imi C = q/U — qoplama zaryadining qoplamalar orasidagi kuchlanishga nisbati.", "The capacitance of a capacitor C = q/U is the charge on a plate divided by the voltage between the plates.", "Ёмкость конденсатора C = q/U — отношение заряда обкладки к напряжению между обкладками."]],
      e: [["C=\\dfrac{q}{\\varphi_1-\\varphi_2}=\\dfrac{q}{U}", "kondensator sig‘imi", "capacitance of a capacitor", "ёмкость конденсатора"],
          ["1\\ \\mu\\text{F}=10^{-6}\\ \\text{F},\\ 1\\ \\text{nF}=10^{-9}\\ \\text{F},\\ 1\\ \\text{pF}=10^{-12}\\ \\text{F}", "amaliy birliklar", "practical units", "практические единицы"]],
      a: "el_capIdea" }),
    s({ t: ["Yassi kondensator", "The parallel-plate capacitor", "Плоский конденсатор"],
      p: [["Qoplamalar orasida E = σ/(ε₀ε) = q/(ε₀εS)", "U = Ed = qd/(ε₀εS)", "C = ε₀εS/d — yuzaga to‘g‘ri, oraliqqa teskari"],
          ["Between the plates E = σ/(ε₀ε) = q/(ε₀εS)", "U = Ed = qd/(ε₀εS)", "C = ε₀εS/d: proportional to area, inverse to the gap"],
          ["Между обкладками E = σ/(ε₀ε) = q/(ε₀εS)", "U = Ed = qd/(ε₀εS)", "C = ε₀εS/d — пропорциональна площади, обратно пропорциональна зазору"]],
      n: ["Eng oddiy kondensator — yuzasi S bo‘lgan, bir-biridan d masofada joylashgan ikki parallel plastinka. Agar d plastinka o‘lchamlaridan ancha kichik bo‘lsa, chet effektlarini hisobga olmaymiz va 4-ma’ruzadagi natijadan foydalanamiz: plastinkalar orasidagi maydon bir jinsli va E = σ/ε₀. Agar oraliq dielektrik singdiruvchanligi ε bo‘lgan modda bilan to‘ldirilsa, maydon ε marta kamayadi: E = σ/(ε₀ε). Sirt zichligi σ = q/S. Plastinkalar orasidagi kuchlanish U = Ed = qd/(ε₀εS). Ta’rifga ko‘ra C = q/U = ε₀εS/d. Demak, sig‘imni oshirish uchun plastinkalar yuzasini kattalashtirish, oralig‘ini kamaytirish va katta ε li dielektrik ishlatish kerak. Rasmda plastinkalar orasidagi masofa o‘zgarganda sig‘im qanday o‘zgarishi ko‘rsatilgan. Masalan, S = 100 cm², d = 1 mm, havo bo‘lsa, C = 8,85·10⁻¹²·0,01/0,001 ≈ 89 pF.",
          "The simplest capacitor is two parallel plates of area S a distance d apart. If d is much smaller than the size of the plates, we ignore edge effects and use the result of lecture 4: the field between the plates is uniform and E = σ/ε₀. If the gap is filled with a substance of relative permittivity ε, the field is reduced ε times: E = σ/(ε₀ε). The surface density is σ = q/S. The voltage between the plates is U = Ed = qd/(ε₀εS). By definition C = q/U = ε₀εS/d. So to increase the capacitance we must enlarge the plate area, reduce the gap and use a dielectric with a large ε. The picture shows how the capacitance changes as the distance between the plates changes. For example, with S = 100 cm², d = 1 mm and air, C = 8.85·10⁻¹²·0.01/0.001 ≈ 89 pF.",
          "Простейший конденсатор — две параллельные пластины площадью S на расстоянии d друг от друга. Если d много меньше размеров пластин, краевыми эффектами пренебрегаем и пользуемся результатом лекции 4: поле между пластинами однородно и E = σ/ε₀. Если зазор заполнен веществом с диэлектрической проницаемостью ε, поле уменьшается в ε раз: E = σ/(ε₀ε). Поверхностная плотность σ = q/S. Напряжение между пластинами U = Ed = qd/(ε₀εS). По определению C = q/U = ε₀εS/d. Значит, чтобы увеличить ёмкость, нужно увеличить площадь пластин, уменьшить зазор и использовать диэлектрик с большой ε. На рисунке показано, как меняется ёмкость при изменении расстояния между пластинами. Например, при S = 100 см², d = 1 мм и воздухе C = 8,85·10⁻¹²·0,01/0,001 ≈ 89 пФ."],
      d: [["law", "Yassi kondensator sig‘imi C = ε₀εS/d.", "The capacitance of a parallel-plate capacitor is C = ε₀εS/d.", "Ёмкость плоского конденсатора C = ε₀εS/d."]],
      e: [["E=\\dfrac{\\sigma}{\\varepsilon_0\\varepsilon}=\\dfrac{q}{\\varepsilon_0\\varepsilon S}", "qoplamalar orasidagi maydon", "field between the plates", "поле между обкладками"],
          ["U=Ed=\\dfrac{qd}{\\varepsilon_0\\varepsilon S}\\ \\Rightarrow\\ C=\\dfrac{q}{U}=\\dfrac{\\varepsilon_0\\varepsilon S}{d}", "sig‘im", "capacitance", "ёмкость"],
          ["C=\\dfrac{8{,}85\\cdot10^{-12}\\cdot0{,}01}{10^{-3}}\\approx89\\ \\text{pF}", "misol", "example", "пример"]],
      a: "el_flatcap" }),
    s({ t: ["Sferik kondensator", "The spherical capacitor", "Сферический конденсатор"],
      p: [["Ikki markazdosh sfera, radiuslari R₁ < R₂", "Orada E = kq/r², U = kq(1/R₁ − 1/R₂)", "C = 4πε₀εR₁R₂/(R₂ − R₁)"],
          ["Two concentric spheres, radii R₁ < R₂", "Between them E = kq/r², U = kq(1/R₁ − 1/R₂)", "C = 4πε₀εR₁R₂/(R₂ − R₁)"],
          ["Две концентрические сферы радиусами R₁ < R₂", "Между ними E = kq/r², U = kq(1/R₁ − 1/R₂)", "C = 4πε₀εR₁R₂/(R₂ − R₁)"]],
      n: ["Sferik kondensator ikki markazdosh o‘tkazuvchi sferadan iborat. Ichki sferada +q, tashqisida −q zaryad. Gauss teoremasiga ko‘ra sferalar orasida maydon faqat ichki zaryad bilan aniqlanadi: E = q/(4πε₀εr²), tashqi sferadan tashqarida esa nol. Qoplamalar orasidagi kuchlanishni maydonni integrallab topamiz: U = ∫E dr = (q/4πε₀ε)(1/R₁ − 1/R₂). Sig‘im C = q/U = 4πε₀εR₁R₂/(R₂ − R₁). Bu formuladan ikki chegaraviy hol chiqadi. Agar R₂ cheksiz katta bo‘lsa, C = 4πε₀εR₁ — yakkalangan shar sig‘imi: demak, yakkalangan o‘tkazgichni ikkinchi qoplamasi cheksizlikda bo‘lgan kondensator deb qarash mumkin. Agar qoplamalar oralig‘i d = R₂ − R₁ radiuslardan ancha kichik bo‘lsa, R₁R₂ ≈ R² va 4πR² = S, unda C ≈ ε₀εS/d — yassi kondensator formulasi. Bu natijalar formulalarning o‘zaro mosligini tasdiqlaydi.",
          "A spherical capacitor consists of two concentric conducting spheres. The inner sphere carries +q and the outer −q. By Gauss's theorem the field between the spheres is fixed by the inner charge alone: E = q/(4πε₀εr²), and outside the outer sphere it is zero. We find the voltage between the plates by integrating the field: U = ∫E dr = (q/4πε₀ε)(1/R₁ − 1/R₂). The capacitance is C = q/U = 4πε₀εR₁R₂/(R₂ − R₁). Two limiting cases follow. If R₂ is infinitely large, C = 4πε₀εR₁, the capacitance of an isolated sphere: so an isolated conductor can be regarded as a capacitor whose second plate is at infinity. If the gap d = R₂ − R₁ is much smaller than the radii, R₁R₂ ≈ R² and 4πR² = S, so C ≈ ε₀εS/d, the parallel-plate formula. These results confirm that the formulas agree with each other.",
          "Сферический конденсатор состоит из двух концентрических проводящих сфер. На внутренней сфере заряд +q, на внешней −q. По теореме Гаусса поле между сферами определяется только внутренним зарядом: E = q/(4πε₀εr²), а вне внешней сферы равно нулю. Напряжение между обкладками найдём интегрированием поля: U = ∫E dr = (q/4πε₀ε)(1/R₁ − 1/R₂). Ёмкость C = q/U = 4πε₀εR₁R₂/(R₂ − R₁). Из формулы следуют два предельных случая. Если R₂ бесконечно велико, C = 4πε₀εR₁ — ёмкость уединённого шара: значит, уединённый проводник можно рассматривать как конденсатор, вторая обкладка которого на бесконечности. Если зазор d = R₂ − R₁ много меньше радиусов, R₁R₂ ≈ R² и 4πR² = S, тогда C ≈ ε₀εS/d — формула плоского конденсатора. Эти результаты подтверждают согласованность формул."],
      d: [["law", "Sferik kondensator sig‘imi C = 4πε₀εR₁R₂/(R₂ − R₁).", "The capacitance of a spherical capacitor is C = 4πε₀εR₁R₂/(R₂ − R₁).", "Ёмкость сферического конденсатора C = 4πε₀εR₁R₂/(R₂ − R₁)."]],
      e: [["U=\\int_{R_1}^{R_2}\\dfrac{q\\,dr}{4\\pi\\varepsilon_0\\varepsilon r^{2}}=\\dfrac{q}{4\\pi\\varepsilon_0\\varepsilon}\\left(\\dfrac{1}{R_1}-\\dfrac{1}{R_2}\\right)", "kuchlanish", "voltage", "напряжение"],
          ["C=\\dfrac{4\\pi\\varepsilon_0\\varepsilon R_1R_2}{R_2-R_1}", "sferik kondensator", "spherical capacitor", "сферический конденсатор"],
          ["R_2\\to\\infty:\\ C=4\\pi\\varepsilon_0\\varepsilon R_1;\\qquad d\\ll R:\\ C\\approx\\dfrac{\\varepsilon_0\\varepsilon S}{d}", "chegaraviy hollar", "limiting cases", "предельные случаи"]],
      a: "el_sphcap" }),
    s({ t: ["Silindrik kondensator", "The cylindrical capacitor", "Цилиндрический конденсатор"],
      p: [["Ikki o‘qdosh silindr, uzunligi l", "Orada E = λ/(2πε₀εr), U = (λ/2πε₀ε) ln(R₂/R₁)", "C = 2πε₀εl/ln(R₂/R₁) — koaksial kabel"],
          ["Two coaxial cylinders of length l", "Between them E = λ/(2πε₀εr), U = (λ/2πε₀ε) ln(R₂/R₁)", "C = 2πε₀εl/ln(R₂/R₁): a coaxial cable"],
          ["Два соосных цилиндра длиной l", "Между ними E = λ/(2πε₀εr), U = (λ/2πε₀ε) ln(R₂/R₁)", "C = 2πε₀εl/ln(R₂/R₁) — коаксиальный кабель"]],
      n: ["Silindrik kondensator radiuslari R₁ va R₂ bo‘lgan ikki o‘qdosh silindrdan iborat, uzunligi l radiuslardan ancha katta. Ichki silindrda q = λl zaryad. Gauss teoremasi bo‘yicha qoplamalar orasida maydon E = λ/(2πε₀εr). Kuchlanish U = ∫E dr = (λ/2πε₀ε) ln(R₂/R₁). Sig‘im C = q/U = 2πε₀εl/ln(R₂/R₁). Sig‘im uzunlikka proporsional, radiuslar nisbatiga esa logarifmik bog‘liq — juda sust. Koaksial kabel aynan shunday kondensator: masalan, televizion kabelda polietilen (ε ≈ 2,3) va R₂/R₁ ≈ 3,6 bo‘lsa, uzunlik birligiga sig‘im taxminan 100 pF/m chiqadi. Bu sig‘im yuqori chastotali signallar uzatilishiga ta’sir qiladi va kabelning to‘lqin qarshiligini belgilaydi. Shu sxema bo‘yicha yasalgan o‘zgaruvchan sig‘imli datchiklar suyuqlik sathini o‘lchashda ishlatiladi.",
          "A cylindrical capacitor consists of two coaxial cylinders of radii R₁ and R₂ whose length l is much greater than the radii. The inner cylinder carries charge q = λl. By Gauss's theorem the field between the plates is E = λ/(2πε₀εr). The voltage is U = ∫E dr = (λ/2πε₀ε) ln(R₂/R₁). The capacitance is C = q/U = 2πε₀εl/ln(R₂/R₁). It is proportional to the length and depends only logarithmically, very weakly, on the ratio of the radii. A coaxial cable is exactly such a capacitor: for instance, with polyethylene (ε ≈ 2.3) and R₂/R₁ ≈ 3.6 a television cable has about 100 pF per metre. This capacitance affects the transmission of high-frequency signals and sets the cable's characteristic impedance. Variable-capacitance sensors built on this design are used to measure liquid levels.",
          "Цилиндрический конденсатор состоит из двух соосных цилиндров радиусами R₁ и R₂, длина l которых много больше радиусов. На внутреннем цилиндре заряд q = λl. По теореме Гаусса поле между обкладками E = λ/(2πε₀εr). Напряжение U = ∫E dr = (λ/2πε₀ε) ln(R₂/R₁). Ёмкость C = q/U = 2πε₀εl/ln(R₂/R₁). Она пропорциональна длине и лишь логарифмически, очень слабо, зависит от отношения радиусов. Коаксиальный кабель — именно такой конденсатор: например, при полиэтилене (ε ≈ 2,3) и R₂/R₁ ≈ 3,6 погонная ёмкость телевизионного кабеля около 100 пФ/м. Эта ёмкость влияет на передачу высокочастотных сигналов и определяет волновое сопротивление кабеля. Датчики переменной ёмкости такой конструкции применяют для измерения уровня жидкости."],
      d: [["law", "Silindrik kondensator sig‘imi C = 2πε₀εl/ln(R₂/R₁).", "The capacitance of a cylindrical capacitor is C = 2πε₀εl/ln(R₂/R₁).", "Ёмкость цилиндрического конденсатора C = 2πε₀εl/ln(R₂/R₁)."]],
      e: [["U=\\int_{R_1}^{R_2}\\dfrac{\\lambda\\,dr}{2\\pi\\varepsilon_0\\varepsilon r}=\\dfrac{\\lambda}{2\\pi\\varepsilon_0\\varepsilon}\\ln\\dfrac{R_2}{R_1}", "kuchlanish", "voltage", "напряжение"],
          ["C=\\dfrac{\\lambda l}{U}=\\dfrac{2\\pi\\varepsilon_0\\varepsilon l}{\\ln(R_2/R_1)}", "silindrik kondensator", "cylindrical capacitor", "цилиндрический конденсатор"],
          ["\\dfrac{C}{l}=\\dfrac{2\\pi\\cdot8{,}85\\cdot10^{-12}\\cdot2{,}3}{\\ln3{,}6}\\approx100\\ \\text{pF/m}", "koaksial kabel", "coaxial cable", "коаксиальный кабель"]],
      a: "el_cylcap" }),
    s({ t: ["Kondensatorlarni parallel ulash", "Capacitors in parallel", "Параллельное соединение конденсаторов"],
      p: [["Barcha kondensatorlarda kuchlanish bir xil", "Zaryadlar qo‘shiladi: q = q₁ + q₂ + …", "C = C₁ + C₂ + … — sig‘im ortadi"],
          ["All capacitors have the same voltage", "The charges add: q = q₁ + q₂ + …", "C = C₁ + C₂ + …: the capacitance increases"],
          ["Напряжение на всех конденсаторах одинаково", "Заряды складываются: q = q₁ + q₂ + …", "C = C₁ + C₂ + … — ёмкость увеличивается"]],
      n: ["Amalda kerakli sig‘im olish uchun kondensatorlar batareyaga ulanadi. Parallel ulashda barcha kondensatorlarning bir qoplamalari bitta tugunga, ikkinchilari boshqa tugunga ulanadi. Shuning uchun ularning hammasida kuchlanish bir xil va manba kuchlanishi U ga teng. Har bir kondensatordagi zaryad qᵢ = CᵢU. Batareyaning umumiy zaryadi zaryadlar yig‘indisi: q = q₁ + q₂ + q₃ = (C₁ + C₂ + C₃)U. Demak, batareya sig‘imi C = q/U = C₁ + C₂ + C₃. Parallel ulashda sig‘imlar qo‘shiladi va umumiy sig‘im eng katta kondensatornikidan ham katta bo‘ladi. Bu tushunarli: parallel ulash qoplamalar yuzasini oshirishga teng kuchli. Ammo har bir kondensatorga to‘liq kuchlanish tushadi, shuning uchun batareyaning ruxsat etilgan kuchlanishi eng zaif kondensatornikidan oshmasligi kerak.",
          "In practice capacitors are connected in banks to obtain the required capacitance. In a parallel connection one plate of every capacitor is joined to one node and the other plates to another node. So all of them have the same voltage, equal to the source voltage U. The charge on each capacitor is qᵢ = CᵢU. The total charge of the bank is the sum of the charges: q = q₁ + q₂ + q₃ = (C₁ + C₂ + C₃)U. So the capacitance of the bank is C = q/U = C₁ + C₂ + C₃. In parallel the capacitances add and the total exceeds even the largest single capacitance. This makes sense: connecting in parallel is equivalent to enlarging the plate area. But each capacitor bears the full voltage, so the permitted voltage of the bank must not exceed that of the weakest capacitor.",
          "На практике для получения нужной ёмкости конденсаторы соединяют в батареи. При параллельном соединении одни обкладки всех конденсаторов подключены к одному узлу, другие — к другому. Поэтому напряжение на всех одинаково и равно напряжению источника U. Заряд каждого конденсатора qᵢ = CᵢU. Общий заряд батареи равен сумме зарядов: q = q₁ + q₂ + q₃ = (C₁ + C₂ + C₃)U. Значит, ёмкость батареи C = q/U = C₁ + C₂ + C₃. При параллельном соединении ёмкости складываются, и общая ёмкость больше даже наибольшей из них. Это понятно: параллельное соединение равносильно увеличению площади обкладок. Но на каждый конденсатор подаётся полное напряжение, поэтому допустимое напряжение батареи не должно превышать допустимого напряжения самого слабого конденсатора."],
      d: [["rule", "Parallel ulashda kuchlanishlar teng, zaryadlar va sig‘imlar qo‘shiladi: C = ΣCᵢ.", "In parallel the voltages are equal and the charges and capacitances add: C = ΣCᵢ.", "При параллельном соединении напряжения равны, заряды и ёмкости складываются: C = ΣCᵢ."]],
      e: [["U_1=U_2=U_3=U", "kuchlanishlar teng", "equal voltages", "напряжения равны"],
          ["q=\\sum_i q_i=\\left(\\sum_i C_i\\right)U\\ \\Rightarrow\\ C=\\sum_i C_i", "parallel ulash", "parallel connection", "параллельное соединение"]],
      a: "el_par" }),
    s({ t: ["Kondensatorlarni ketma-ket ulash", "Capacitors in series", "Последовательное соединение конденсаторов"],
      p: [["Barcha kondensatorlarda zaryad bir xil (induksiya tufayli)", "Kuchlanishlar qo‘shiladi: U = U₁ + U₂ + …", "1/C = 1/C₁ + 1/C₂ + … — sig‘im kamayadi"],
          ["All capacitors carry the same charge (by induction)", "The voltages add: U = U₁ + U₂ + …", "1/C = 1/C₁ + 1/C₂ + …: the capacitance decreases"],
          ["На всех конденсаторах одинаковый заряд (из-за индукции)", "Напряжения складываются: U = U₁ + U₂ + …", "1/C = 1/C₁ + 1/C₂ + … — ёмкость уменьшается"]],
      n: ["Ketma-ket ulashda birinchi kondensatorning ikkinchi qoplamasi keyingisining birinchi qoplamasiga ulanadi va hokazo. Manba faqat chetki qoplamalarga zaryad beradi: biriga +q, oxirgisiga −q. Ichki qoplamalar juft-juft bo‘lib alohida izolyatsiyalangan o‘tkazgichlarni hosil qiladi; ular neytral bo‘lib qoladi, lekin induksiya tufayli ularda +q va −q zaryadlar ajraladi. Shunday qilib, barcha kondensatorlarda zaryad bir xil, q. Umumiy kuchlanish alohida kuchlanishlar yig‘indisi: U = q/C₁ + q/C₂ + q/C₃. Demak, 1/C = 1/C₁ + 1/C₂ + 1/C₃. Ketma-ket ulashda teskari sig‘imlar qo‘shiladi va umumiy sig‘im eng kichik kondensatornikidan ham kichik bo‘ladi. Buning afzalligi: umumiy kuchlanish kondensatorlar orasida taqsimlanadi, shuning uchun batareya yuqoriroq kuchlanishga chidaydi. Ikki kondensator uchun qulay formula C = C₁C₂/(C₁ + C₂).",
          "In a series connection the second plate of the first capacitor is joined to the first plate of the next, and so on. The source gives charge only to the end plates: +q to one and −q to the last. The inner plates form pairs of isolated conductors; they stay neutral, but by induction charges +q and −q separate on them. So all the capacitors carry the same charge q. The total voltage is the sum of the separate voltages: U = q/C₁ + q/C₂ + q/C₃. So 1/C = 1/C₁ + 1/C₂ + 1/C₃. In series the reciprocal capacitances add and the total is smaller than even the smallest single capacitance. The advantage is that the total voltage is shared among the capacitors, so the bank withstands a higher voltage. For two capacitors there is a handy formula C = C₁C₂/(C₁ + C₂).",
          "При последовательном соединении вторая обкладка первого конденсатора соединяется с первой обкладкой следующего и т. д. Источник сообщает заряд только крайним обкладкам: одной +q, последней −q. Внутренние обкладки попарно образуют изолированные проводники; они остаются нейтральными, но на них из-за индукции разделяются заряды +q и −q. Таким образом, на всех конденсаторах одинаковый заряд q. Общее напряжение равно сумме отдельных: U = q/C₁ + q/C₂ + q/C₃. Значит, 1/C = 1/C₁ + 1/C₂ + 1/C₃. При последовательном соединении складываются обратные ёмкости, и общая ёмкость меньше даже наименьшей из них. Преимущество в том, что общее напряжение делится между конденсаторами, поэтому батарея выдерживает большее напряжение. Для двух конденсаторов удобна формула C = C₁C₂/(C₁ + C₂)."],
      d: [["rule", "Ketma-ket ulashda zaryadlar teng, kuchlanishlar va teskari sig‘imlar qo‘shiladi: 1/C = Σ1/Cᵢ.", "In series the charges are equal and the voltages and reciprocal capacitances add: 1/C = Σ1/Cᵢ.", "При последовательном соединении заряды равны, напряжения и обратные ёмкости складываются: 1/C = Σ1/Cᵢ."]],
      e: [["q_1=q_2=q_3=q", "zaryadlar teng", "equal charges", "заряды равны"],
          ["U=\\sum_i\\dfrac{q}{C_i}\\ \\Rightarrow\\ \\dfrac{1}{C}=\\sum_i\\dfrac{1}{C_i}", "ketma-ket ulash", "series connection", "последовательное соединение"],
          ["C=\\dfrac{C_1C_2}{C_1+C_2}", "ikki kondensator", "two capacitors", "два конденсатора"]],
      a: "el_ser" }),
    s({ t: ["Kondensator turlari. Teshilish kuchlanishi", "Types of capacitors. Breakdown voltage", "Типы конденсаторов. Пробивное напряжение"],
      p: [["Dielektrik kiritilsa sig‘im ε marta ortadi", "Har bir kondensator uchun ruxsat etilgan kuchlanish bor", "Turlari: havo, qog‘oz, slyuda, keramik, elektrolitik, superkondensator"],
          ["A dielectric increases the capacitance ε times", "Each capacitor has a rated maximum voltage", "Types: air, paper, mica, ceramic, electrolytic, supercapacitor"],
          ["Диэлектрик увеличивает ёмкость в ε раз", "Для каждого конденсатора есть допустимое напряжение", "Типы: воздушные, бумажные, слюдяные, керамические, электролитические, суперконденсаторы"]],
      n: ["Agar kondensator qoplamalari orasiga dielektrik kiritilsa, bir xil zaryadda maydon va kuchlanish ε marta kamayadi, demak sig‘im ε marta ortadi: C = εC₀. Faradey birinchi bo‘lib shu tajriba orqali dielektrik singdiruvchanlikni o‘lchagan. Dielektrikning ikkinchi vazifasi — mexanik tayanch va izolyatsiya. Har qanday dielektrik ma’lum maydon kuchlanganligidan oshganda teshiladi: unda o‘tkazuvchan kanal hosil bo‘ladi va kondensator ishdan chiqadi. Shuning uchun har bir kondensatorda sig‘imdan tashqari maksimal ishchi kuchlanish ham ko‘rsatiladi. Kondensatorlar dielektrik turiga ko‘ra farqlanadi: havo va vakuumli — radio sozlash uchun o‘zgaruvchan sig‘imli; slyuda va keramika — barqaror, kichik sig‘imli; qog‘oz va plyonka — o‘rta sig‘imli; elektrolitik kondensatorlarda dielektrik — juda yupqa oksid qatlami, shuning uchun sig‘im minglab mikrofaradga yetadi. Superkondensatorlarda qo‘sh elektr qatlam hisobiga bir necha farad sig‘im olinadi.",
          "If a dielectric is put between the plates of a capacitor, for the same charge the field and the voltage are reduced ε times, so the capacitance increases ε times: C = εC₀. Faraday first measured permittivity with exactly this experiment. The second role of the dielectric is mechanical support and insulation. Any dielectric breaks down above a certain field strength: a conducting channel forms in it and the capacitor fails. So besides the capacitance every capacitor is marked with its maximum working voltage. Capacitors differ by their dielectric: air and vacuum types are used as variable capacitors for radio tuning; mica and ceramic ones are stable and small; paper and film ones are medium-sized; in electrolytic capacitors the dielectric is a very thin oxide layer, so the capacitance reaches thousands of microfarads. Supercapacitors reach several farads thanks to the electric double layer.",
          "Если между обкладками конденсатора ввести диэлектрик, при том же заряде поле и напряжение уменьшаются в ε раз, значит, ёмкость увеличивается в ε раз: C = εC₀. Именно таким опытом Фарадей впервые измерил диэлектрическую проницаемость. Вторая роль диэлектрика — механическая опора и изоляция. Любой диэлектрик выше определённой напряжённости поля пробивается: в нём образуется проводящий канал, и конденсатор выходит из строя. Поэтому помимо ёмкости на каждом конденсаторе указывают максимальное рабочее напряжение. Конденсаторы различают по диэлектрику: воздушные и вакуумные — переменные, для настройки радио; слюдяные и керамические — стабильные, малой ёмкости; бумажные и плёночные — средней ёмкости; в электролитических диэлектриком служит очень тонкий оксидный слой, поэтому ёмкость достигает тысяч микрофарад. Суперконденсаторы за счёт двойного электрического слоя имеют ёмкость в несколько фарад."],
      d: [["rule", "Dielektrik bilan to‘ldirilgan kondensator sig‘imi vakuumdagidan ε marta katta: C = εC₀.", "A capacitor filled with a dielectric has ε times the capacitance it has in vacuum: C = εC₀.", "Ёмкость конденсатора с диэлектриком в ε раз больше, чем в вакууме: C = εC₀."],
          ["def", "Teshilish — maydon kritik qiymatdan oshganda dielektrikning izolyatsion xossasini yo‘qotishi.", "Breakdown is the loss of a dielectric's insulating property when the field exceeds a critical value.", "Пробой — потеря диэлектриком изолирующих свойств при превышении полем критического значения."]],
      e: [["C=\\varepsilon C_0", "dielektrik ta’siri", "effect of a dielectric", "влияние диэлектрика"],
          ["U_{max}=E_{br}\\,d", "teshilish kuchlanishi (E_br — elektr mustahkamlik)", "breakdown voltage (E_br is the dielectric strength)", "пробивное напряжение (E_br — электрическая прочность)"]],
      a: "el_captypes" }),
    s({ t: ["Masala: aralash ulash", "Problem: a mixed connection", "Задача: смешанное соединение"],
      p: [["2 μF kondensator 3 μF va 6 μF parallel guruhga ketma-ket ulangan", "C₂₃ = 9 μF, C = 2·9/(2 + 9) = 18/11 μF", "U = 110 V bo‘lsa: q = 180 μC, U₁ = 90 V, U₂₃ = 20 V"],
          ["A 2 μF capacitor in series with a parallel group of 3 μF and 6 μF", "C₂₃ = 9 μF, C = 2·9/(2 + 9) = 18/11 μF", "With U = 110 V: q = 180 μC, U₁ = 90 V, U₂₃ = 20 V"],
          ["Конденсатор 2 мкФ последовательно с параллельной группой 3 мкФ и 6 мкФ", "C₂₃ = 9 мкФ, C = 2·9/(2 + 9) = 18/11 мкФ", "При U = 110 В: q = 180 мкКл, U₁ = 90 В, U₂₃ = 20 В"]],
      n: ["Aralash ulangan zanjirni bosqichma-bosqich soddalashtiramiz. Sxemada 3 μF va 6 μF kondensatorlar parallel ulangan, ular birgalikda 2 μF kondensator bilan ketma-ket. Birinchi qadam: parallel guruh sig‘imi C₂₃ = 3 + 6 = 9 μF. Ikkinchi qadam: ketma-ket ulangan 2 va 9 μF uchun C = 2·9/(2 + 9) = 18/11 ≈ 1,64 μF. Endi A va B uchlariga U = 110 V berilgan deb hisoblaymiz. Umumiy zaryad q = CU = (18/11)·110 = 180 μC. Ketma-ket ulangan qismlarda zaryad bir xil, shuning uchun 2 μF kondensatordagi kuchlanish U₁ = 180/2 = 90 V, parallel guruhdagi kuchlanish U₂₃ = 180/9 = 20 V. Tekshiruv: 90 + 20 = 110 V. Parallel guruhda zaryadlar sig‘imlarga proporsional taqsimlanadi: 3 μF da 60 μC, 6 μF da 120 μC. E’tibor bering, eng katta kuchlanish eng kichik sig‘imli kondensatorga tushadi.",
          "We simplify a mixed circuit step by step. In the diagram the 3 μF and 6 μF capacitors are in parallel, and together they are in series with a 2 μF capacitor. Step one: the capacitance of the parallel group is C₂₃ = 3 + 6 = 9 μF. Step two: for 2 and 9 μF in series, C = 2·9/(2 + 9) = 18/11 ≈ 1.64 μF. Now let U = 110 V be applied across A and B. The total charge is q = CU = (18/11)·110 = 180 μC. Parts in series carry the same charge, so the voltage on the 2 μF capacitor is U₁ = 180/2 = 90 V and on the parallel group U₂₃ = 180/9 = 20 V. Check: 90 + 20 = 110 V. In the parallel group the charge divides in proportion to the capacitances: 60 μC on the 3 μF and 120 μC on the 6 μF. Note that the largest voltage falls on the smallest capacitor.",
          "Упростим смешанную цепь по шагам. На схеме конденсаторы 3 мкФ и 6 мкФ соединены параллельно, а вместе — последовательно с конденсатором 2 мкФ. Шаг первый: ёмкость параллельной группы C₂₃ = 3 + 6 = 9 мкФ. Шаг второй: для последовательно соединённых 2 и 9 мкФ C = 2·9/(2 + 9) = 18/11 ≈ 1,64 мкФ. Пусть к точкам A и B приложено U = 110 В. Общий заряд q = CU = (18/11)·110 = 180 мкКл. На последовательных участках заряд одинаков, поэтому напряжение на конденсаторе 2 мкФ U₁ = 180/2 = 90 В, на параллельной группе U₂₃ = 180/9 = 20 В. Проверка: 90 + 20 = 110 В. В параллельной группе заряды распределяются пропорционально ёмкостям: на 3 мкФ — 60 мкКл, на 6 мкФ — 120 мкКл. Заметим, что наибольшее напряжение приходится на конденсатор наименьшей ёмкости."],
      d: [["rule", "Aralash zanjirni ichki parallel va ketma-ket guruhlardan boshlab bosqichma-bosqich soddalashtiring.", "Simplify a mixed circuit step by step, starting from the innermost parallel and series groups.", "Упрощайте смешанную цепь по шагам, начиная с внутренних параллельных и последовательных групп."]],
      e: [["C_{23}=3+6=9\\ \\mu\\text{F},\\quad C=\\dfrac{2\\cdot9}{2+9}=\\dfrac{18}{11}\\ \\mu\\text{F}", "ekvivalent sig‘im", "equivalent capacitance", "эквивалентная ёмкость"],
          ["q=CU=180\\ \\mu\\text{C},\\quad U_1=\\dfrac{q}{C_1}=90\\ \\text{V},\\quad U_{23}=\\dfrac{q}{C_{23}}=20\\ \\text{V}", "zaryad va kuchlanishlar", "charge and voltages", "заряд и напряжения"]],
      a: "el_mix" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["C = q/φ, C = q/U; shar 4πε₀εR", "Yassi ε₀εS/d; sferik 4πε₀εR₁R₂/(R₂ − R₁); silindrik 2πε₀εl/ln(R₂/R₁)", "Parallel C = ΣCᵢ; ketma-ket 1/C = Σ1/Cᵢ"],
          ["C = q/φ, C = q/U; sphere 4πε₀εR", "Parallel-plate ε₀εS/d; spherical 4πε₀εR₁R₂/(R₂ − R₁); cylindrical 2πε₀εl/ln(R₂/R₁)", "Parallel C = ΣCᵢ; series 1/C = Σ1/Cᵢ"],
          ["C = q/φ, C = q/U; шар 4πε₀εR", "Плоский ε₀εS/d; сферический 4πε₀εR₁R₂/(R₂ − R₁); цилиндрический 2πε₀εl/ln(R₂/R₁)", "Параллельно C = ΣCᵢ; последовательно 1/C = Σ1/Cᵢ"]],
      n: ["Xulosa qilamiz. O‘tkazgich potensiali uning zaryadiga proporsional; proporsionallik koeffitsiyentining teskarisi sig‘im deyiladi va u faqat geometriya va muhitga bog‘liq. Katta va barqaror sig‘im uchun kondensatorlar ishlatiladi; ularning sig‘imi qoplama zaryadining qoplamalar orasidagi kuchlanishga nisbati. Yassi, sferik va silindrik kondensatorlar sig‘imini Gauss teoremasi va maydonni integrallash orqali topdik; chegaraviy hollarda formulalar bir-biriga mos keladi. Dielektrik sig‘imni ε marta oshiradi, lekin teshilish kuchlanishi chegara qo‘yadi. Parallel ulashda sig‘imlar, ketma-ket ulashda teskari sig‘imlar qo‘shiladi. Nazorat savollari: nima uchun Yerning sig‘imi atigi 700 μF? Yassi kondensator plastinkalari orasini ikki marta oshirsak, sig‘im qanday o‘zgaradi? Ketma-ket ulangan kondensatorlarda nega zaryadlar teng? Keyingi ma’ruzada dielektriklarning qutblanishini batafsil o‘rganamiz.",
          "To sum up. A conductor's potential is proportional to its charge; the reciprocal of the constant of proportionality is called the capacitance and depends only on geometry and medium. Capacitors are used for large and stable capacitance; their capacitance is the plate charge divided by the voltage between the plates. We found the capacitance of parallel-plate, spherical and cylindrical capacitors with Gauss's theorem and by integrating the field; in limiting cases the formulas agree. A dielectric increases the capacitance ε times, but the breakdown voltage sets a limit. In parallel the capacitances add, in series the reciprocal capacitances. Review questions: why is the Earth's capacitance only 700 μF? How does the capacitance of a parallel-plate capacitor change if the gap is doubled? Why are the charges equal on capacitors in series? In the next lecture we study the polarisation of dielectrics in detail.",
          "Подведём итоги. Потенциал проводника пропорционален его заряду; величина, обратная коэффициенту пропорциональности, называется ёмкостью и зависит лишь от геометрии и среды. Для большой и стабильной ёмкости используют конденсаторы; их ёмкость — отношение заряда обкладки к напряжению между обкладками. Ёмкости плоского, сферического и цилиндрического конденсаторов мы нашли с помощью теоремы Гаусса и интегрирования поля; в предельных случаях формулы согласуются. Диэлектрик увеличивает ёмкость в ε раз, но пробивное напряжение ставит предел. При параллельном соединении складываются ёмкости, при последовательном — обратные ёмкости. Контрольные вопросы: почему ёмкость Земли лишь 700 мкФ? Как изменится ёмкость плоского конденсатора при удвоении зазора? Почему на последовательно соединённых конденсаторах заряды одинаковы? На следующей лекции подробно изучим поляризацию диэлектриков."],
      d: [["note", "Asosiy formulalar: C = q/U; C = ε₀εS/d; C = 4πε₀εR₁R₂/(R₂ − R₁); C = 2πε₀εl/ln(R₂/R₁); C∥ = ΣCᵢ; 1/C = Σ1/Cᵢ.", "Key formulas: C = q/U; C = ε₀εS/d; C = 4πε₀εR₁R₂/(R₂ − R₁); C = 2πε₀εl/ln(R₂/R₁); C∥ = ΣCᵢ; 1/C = Σ1/Cᵢ.", "Основные формулы: C = q/U; C = ε₀εS/d; C = 4πε₀εR₁R₂/(R₂ − R₁); C = 2πε₀εl/ln(R₂/R₁); C∥ = ΣCᵢ; 1/C = Σ1/Cᵢ."]],
      e: [["C=\\dfrac{\\varepsilon_0\\varepsilon S}{d}", "yassi kondensator", "parallel-plate capacitor", "плоский конденсатор"],
          ["C_{\\parallel}=\\sum C_i,\\qquad \\dfrac{1}{C_{s}}=\\sum\\dfrac{1}{C_i}", "ulash usullari", "connections", "соединения"]],
      a: "el_par" }),
  ]);
})(window.ELM);
