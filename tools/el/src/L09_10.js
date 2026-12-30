/* Elektr va magnetizm — 9–10-ma'ruzalar: dielektriklar, qutblanish, D vektori, chegaraviy shartlar, segnetoelektriklar */
(function (E) {
  const s = E.s;
  const A = window.ANIMS = window.ANIMS || {};
  const { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, rnd, chg, dot } = E.draw;

  /* kichik dipol (molekula) */
  const mol = (g, x, y, ang, len, C) => {
    const dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2;
    g.fillStyle = "rgba(47,111,214,.85)"; g.beginPath(); g.arc(x - dx, y - dy, 5, 0, TAU); g.fill();
    g.fillStyle = "rgba(216,69,59,.85)"; g.beginPath(); g.arc(x + dx, y + dy, 5, 0, TAU); g.fill();
    line(g, [[x - dx, y - dy], [x + dx, y + dy]], C.ink, 1.4);
  };
  const field3 = (g, C, a) => { for (let y = 50; y <= 370; y += 40) arr(g, 30, y, 530, y, "rgba(90,130,210," + (a || 0.35) + ")", 1.4); };

  /* ---------- 9-ma'ruza chizmalari ---------- */
  A.el_molecules = (g, t, C) => {
    panel(g, C);
    tx(g, "qutbsiz (H₂, N₂, CO₂)", 50, 60, { size: 14, weight: 700 });
    tx(g, "qutbli (H₂O, HCl, NH₃)", 320, 60, { size: 14, weight: 700 });
    line(g, [[280, 70], [280, 380]], C.line, 1);
    for (let k = 0; k < 6; k++) { const x = 80 + (k % 3) * 70, y = 140 + Math.floor(k / 3) * 110; g.fillStyle = "rgba(47,111,214,.25)"; g.beginPath(); g.arc(x, y, 26, 0, TAU); g.fill(); dot(g, x, y, "#d8453b", 6); }
    tx(g, "p = 0", 110, 360, { size: 16, weight: 700, fam: "mono", color: C.signal });
    for (let k = 0; k < 9; k++) { const x = 330 + (k % 3) * 70, y = 120 + Math.floor(k / 3) * 80; mol(g, x, y, rnd(k) * TAU + t * (0.5 + rnd(k + 3)), 30, C); }
    tx(g, "p₀ ≠ 0, ⟨p⟩ = 0", 340, 360, { size: 16, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_elpol = (g, t, C) => {
    panel(g, C);
    const Ef = 0.5 + 0.5 * Math.sin(t * 0.8);
    for (let y = 60; y <= 360; y += 40) { g.globalAlpha = 0.2 + 0.6 * Ef; arr(g, 30, y, 530, y, "rgb(90,130,210)", 1.4); g.globalAlpha = 1; }
    const cx = 280, cy = 210, sh = 40 * Ef;
    g.fillStyle = "rgba(47,111,214,.25)"; g.beginPath(); g.ellipse(cx - sh, cy, 90 + sh * 0.3, 90 - sh * 0.15, 0, 0, TAU); g.fill();
    g.strokeStyle = "rgba(47,111,214,.6)"; g.lineWidth = 2; g.stroke();
    chg(g, cx, cy, 1, 14, "+Ze"); dot(g, cx - sh, cy, "#2f6fd6", 5);
    if (Ef > 0.1) { arr(g, cx - sh, cy + 120, cx, cy + 120, C.signal, 2.4); tx(g, "p = αε₀E", cx - 60, cy + 150, { size: 17, weight: 700, fam: "mono", color: C.signal }); }
    tx(g, "E", 510, 50, { size: 16, weight: 700 });
  };

  A.el_orient = (g, t, C) => {
    panel(g, C);
    const Ef = 0.5 + 0.5 * Math.sin(t * 0.5);
    for (let y = 50; y <= 330; y += 40) { g.globalAlpha = 0.15 + 0.6 * Ef; arr(g, 30, y, 530, y, "rgb(90,130,210)", 1.4); g.globalAlpha = 1; }
    let sx = 0;
    for (let k = 0; k < 24; k++) {
      const x = 70 + (k % 6) * 84, y = 70 + Math.floor(k / 6) * 70;
      const a0 = rnd(k) * TAU, jit = 0.9 * Math.sin(t * (2 + rnd(k + 9) * 3) + k);
      const ang = Math.atan2(Math.sin(a0) * (1 - Ef * 0.8), Math.cos(a0) * (1 - Ef * 0.8) + Ef * 1.2) + jit * (1 - 0.5 * Ef);
      mol(g, x, y, ang, 32, C); sx += Math.cos(ang);
    }
    tx(g, "⟨p⟩ = p₀²E/(3kT)", 60, 380, { size: 17, weight: 700, fam: "mono", color: C.signal });
    tx(g, "⟨cos θ⟩ = " + (sx / 24).toFixed(2), 350, 380, { size: 16, weight: 700, fam: "mono" });
  };

  A.el_P = (g, t, C) => {
    panel(g, C);
    field3(g, C);
    g.fillStyle = "rgba(240,200,90,.35)"; g.fillRect(140, 70, 280, 280); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.strokeRect(140, 70, 280, 280);
    const al = 0.6 + 0.3 * Math.sin(t);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) mol(g, 170 + i * 44, 95 + j * 46, (rnd(i * 7 + j) - 0.5) * (1 - al) * 2, 28, C);
    g.strokeStyle = C.signal; g.lineWidth = 2; g.setLineDash([5, 4]); g.strokeRect(240, 150, 88, 92); g.setLineDash([]);
    tx(g, "ΔV", 334, 160, { size: 15, weight: 700, color: C.signal });
    tx(g, "P = Σpᵢ/ΔV = χε₀E", 150, 390, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_bound = (g, t, C) => {
    panel(g, C);
    field3(g, C);
    g.fillStyle = "rgba(240,200,90,.35)"; g.fillRect(150, 70, 260, 280);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) mol(g, 172 + i * 44, 95 + j * 46, 0, 28, C);
    for (let j = 0; j < 7; j++) { chg(g, 150, 82 + j * 44, -1, 7); chg(g, 410, 82 + j * 44, 1, 7); }
    tx(g, "−σ′", 118, 60, { size: 16, weight: 700, color: "#2f6fd6" }); tx(g, "+σ′", 414, 60, { size: 16, weight: 700, color: "#d8453b" });
    const k = 0.5 + 0.5 * Math.sin(t * 2); g.globalAlpha = k; arr(g, 400, 380, 160, 380, C.signal, 2.4); g.globalAlpha = 1;
    tx(g, "E′", 270, 372, { size: 15, weight: 700, color: C.signal });
    tx(g, "σ′ = Pₙ", 440, 220, { size: 17, weight: 700, fam: "mono" });
  };

  A.el_Einside = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(216,69,59,.4)"; g.fillRect(70, 60, 14, 300); g.fillStyle = "rgba(47,111,214,.4)"; g.fillRect(476, 60, 14, 300);
    for (let j = 0; j < 8; j++) { chg(g, 77, 75 + j * 38, 1, 6); chg(g, 483, 75 + j * 38, -1, 6); }
    const ins = Math.min(1, Math.max(0, 1.3 * Math.sin(t * 0.5) + 0.3));
    const x0 = 180, x1 = 380;
    g.fillStyle = "rgba(240,200,90," + (0.45 * ins) + ")"; g.fillRect(x0, 60, x1 - x0, 300);
    if (ins > 0.1) for (let j = 0; j < 7; j++) { g.globalAlpha = ins; chg(g, x0, 80 + j * 42, -1, 6); chg(g, x1, 80 + j * 42, 1, 6); g.globalAlpha = 1; }
    for (let y = 90; y <= 330; y += 60) {
      arr(g, 92, y, x0 - 10, y, C.accent, 2.2); arr(g, x1 + 10, y, 468, y, C.accent, 2.2);
      const Lin = (x1 - x0 - 20) * (1 - 0.6 * ins); arr(g, x0 + 10, y, x0 + 10 + Lin, y, C.signal, 2.2);
    }
    tx(g, "E₀", 120, 50, { size: 15, weight: 700, color: C.accent }); tx(g, "E = E₀/ε", 240, 50, { size: 15, weight: 700, color: C.signal });
    tx(g, "ε = 1 + χ", 230, 392, { size: 18, weight: 700, fam: "mono" });
  };

  A.el_D = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(240,200,90,.4)"; g.fillRect(200, 40, 160, 340);
    for (let y = 70; y <= 350; y += 56) { arr(g, 40, y, 520, y, C.accent, 2.4); }
    for (let y = 98; y <= 350; y += 56) { arr(g, 40, y, 195, y, C.signal, 2); arr(g, 205, y, 205 + 60, y, C.signal, 2); arr(g, 365, y, 520, y, C.signal, 2); }
    tx(g, "D — uzluksiz", 40, 30, { size: 15, weight: 700, color: C.accent });
    tx(g, "E — dielektrikda kamayadi", 300, 30, { size: 15, weight: 700, color: C.signal });
    tx(g, "D = ε₀E + P = ε₀εE", 150, 395, { size: 17, weight: 700, fam: "mono" });
    tx(g, "ε", 272, 220, { size: 22, weight: 700 });
    const k = cyc(t, 4); dot(g, 40 + 480 * k, 70, C.accent, 4);
  };

  A.el_partfill = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(216,69,59,.4)"; g.fillRect(150, 60, 14, 300); g.fillStyle = "rgba(47,111,214,.4)"; g.fillRect(400, 60, 14, 300);
    g.fillStyle = "rgba(240,200,90,.45)"; g.fillRect(164, 60, 118, 300);
    for (let y = 85; y <= 340; y += 50) { arr(g, 166, y, 280, y, C.signal, 1.6); arr(g, 284, y, 398, y, C.accent, 2.6); }
    tx(g, "ε, d₁", 200, 50, { size: 15, weight: 700 }); tx(g, "1, d₂", 320, 50, { size: 15, weight: 700 });
    tx(g, "C = ε₀S/(d₁/ε + d₂)", 140, 395, { size: 17, weight: 700, fam: "mono", color: C.signal });
    const k = 0.5 + 0.5 * Math.sin(t * 2); g.globalAlpha = k; for (let j = 0; j < 6; j++) chg(g, 282, 85 + j * 50, 1, 5); g.globalAlpha = 1;
  };

  /* ---------- 10-ma'ruza chizmalari ---------- */
  A.el_bc = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(240,200,90,.15)"; g.fillRect(24, 24, 512, 186); g.fillStyle = "rgba(240,200,90,.5)"; g.fillRect(24, 210, 512, 186);
    line(g, [[24, 210], [536, 210]], C.ink, 2);
    tx(g, "ε₁", 40, 50, { size: 18, weight: 700 }); tx(g, "ε₂ > ε₁", 40, 380, { size: 18, weight: 700 });
    const a = 0.5 + 0.2 * Math.sin(t * 0.6);
    g.strokeStyle = C.ink; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.strokeRect(220, 180, 120, 60); g.setLineDash([]);
    tx(g, "D₁ₙ = D₂ₙ", 360, 170, { size: 17, weight: 700, fam: "mono", color: C.accent });
    tx(g, "E₁τ = E₂τ", 360, 270, { size: 17, weight: 700, fam: "mono", color: C.signal });
    arr(g, 280 - 100 * Math.sin(a), 210 - 100 * Math.cos(a), 280, 210, C.signal, 2.6);
    tx(g, "E₁", 280 - 100 * Math.sin(a) - 24, 210 - 100 * Math.cos(a), { size: 15, weight: 700, color: C.signal });
  };

  A.el_refract = (g, t, C) => {
    panel(g, C);
    const e1 = 1, e2 = 2 + 1.5 * (0.5 + 0.5 * Math.sin(t * 0.5));
    g.fillStyle = "rgba(240,200,90," + (0.15 + 0.1 * e2) + ")"; g.fillRect(24, 210, 512, 186);
    line(g, [[24, 210], [536, 210]], C.ink, 2); line(g, [[280, 40], [280, 380]], C.muted, 1, [4, 4]);
    const a1 = 0.6, a2 = Math.atan(Math.tan(a1) * e2 / e1);
    g.save(); g.beginPath(); g.rect(24, 24, 512, 372); g.clip();
    for (let k = -2; k <= 2; k++) {
      const x0 = 280 + k * 70;
      line(g, [[x0 - 170 * Math.tan(a1), 40], [x0, 210]], C.accent, 2); line(g, [[x0, 210], [x0 + 170 * Math.tan(a2), 380]], C.accent, 2);
    }
    g.restore();
    arr(g, 280 - 60 * Math.tan(a1), 150, 280 - 30 * Math.tan(a1), 180, C.accent, 2.4);
    tx(g, "α₁", 255, 120, { size: 15, weight: 700 }); tx(g, "α₂", 300, 300, { size: 15, weight: 700 });
    tx(g, "ε₂ = " + e2.toFixed(1), 40, 380, { size: 16, weight: 700 });
    tx(g, "tg α₁/tg α₂ = ε₁/ε₂", 330, 60, { size: 16, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_dielsphere = (g, t, C) => {
    panel(g, C);
    const cx = 280, cy = 210, R = 85, eps = 4, E0 = 1;
    const Ein = 3 * E0 / (eps + 2), k = (eps - 1) / (eps + 2);
    const Ef = (x, y) => { const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy; if (r2 < R * R) return [Ein, 0]; const r = Math.sqrt(r2), r5 = r2 * r2 * r, K = k * R * R * R; return [E0 + K * (2 * dx * dx - dy * dy) / r5, 3 * K * dx * dy / r5]; };
    g.fillStyle = "rgba(240,200,90,.45)"; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    for (let y0 = 46; y0 <= 380; y0 += 24) {
      let x = 30, y = y0; const pts = [[x, y]];
      for (let i = 0; i < 300; i++) { const e = Ef(x, y), m = Math.hypot(e[0], e[1]); x += 3 * e[0] / m; y += 3 * e[1] / m; pts.push([x, y]); if (x > 530) break; }
      line(g, pts, "rgba(90,130,210,.75)", 1.5);
    }
    tx(g, "E(ichki) = 3E₀/(ε + 2)", 330, 395, { size: 15, weight: 700, fam: "mono", color: C.signal });
    tx(g, "ε = 4", cx - 18, cy + 5, { size: 15, weight: 700 });
    const p = cyc(t, 5); dot(g, 30 + 500 * p, 210, C.signal, 4);
  };

  A.el_cm = (g, t, C) => {
    panel(g, C);
    const ox = 80, oy = 350, gw = 420, gh = 280; axes(g, C, ox, oy, gw, gh, "Nα/3", "ε");
    const pts = []; for (let i = 0; i <= 90; i++) { const x = i / 100; pts.push([ox + x * gw, oy - Math.min(gh, (1 + 2 * x) / (1 - x) / 20 * gh)]); }
    line(g, pts, C.accent, 2.6);
    const pts2 = []; for (let i = 0; i <= 90; i++) { const x = i / 100; pts2.push([ox + x * gw, oy - (1 + 3 * x) / 20 * gh]); }
    line(g, pts2, C.muted, 2, [5, 4]);
    tx(g, "(ε − 1)/(ε + 2) = Nα/3", 150, 60, { size: 17, weight: 700, fam: "mono", color: C.signal });
    tx(g, "gaz: ε ≈ 1 + Nα", 300, 300, { size: 14, weight: 700, color: C.muted });
    const x = 0.85 * cyc(t, 6); dot(g, ox + x * gw, oy - Math.min(gh, (1 + 2 * x) / (1 - x) / 20 * gh), C.signal, 5);
  };

  A.el_ferro = (g, t, C) => {
    panel(g, C);
    const ox = 280, oy = 210, sx = 200, sy = 150;
    line(g, [[ox - sx - 20, oy], [ox + sx + 20, oy]], C.ink, 1.3); line(g, [[ox, oy + sy + 20], [ox, oy - sy - 20]], C.ink, 1.3);
    tx(g, "E", ox + sx + 14, oy + 18, { size: 15, weight: 700 }); tx(g, "P", ox - 18, oy - sy - 14, { size: 15, weight: 700 });
    const up = [], dn = [];
    for (let i = 0; i <= 80; i++) { const e = -1 + 2 * i / 80; up.push([ox + e * sx, oy - Math.tanh(4 * (e - 0.3)) * sy * 0.8]); dn.push([ox + e * sx, oy - Math.tanh(4 * (e + 0.3)) * sy * 0.8]); }
    line(g, up, C.accent, 2.6); line(g, dn, C.accent, 2.6);
    const ph = t * 0.6, e = Math.sin(ph), rising = Math.cos(ph) > 0;
    const yv = oy - Math.tanh(4 * (e + (rising ? -0.3 : 0.3))) * sy * 0.8; dot(g, ox + e * sx, yv, C.signal, 6);
    tx(g, "Pᵣ", ox + 6, oy - Math.tanh(4 * 0.3) * sy * 0.8 - 6, { size: 14, weight: 700 });
    tx(g, "Eₖ", ox + 0.3 * sx - 10, oy + 20, { size: 14, weight: 700 });
    tx(g, "gisterezis halqasi", 60, 390, { size: 15, weight: 700, color: C.signal });
    tx(g, "BaTiO₃, segnet tuzi", 330, 390, { size: 14, weight: 700 });
  };

  A.el_curie = (g, t, C) => {
    panel(g, C);
    const ox = 80, oy = 350, gw = 420, gh = 280; axes(g, C, ox, oy, gw, gh, "T", "ε");
    const Tc = 0.45;
    const pts = []; for (let i = 0; i <= 120; i++) { const T = i / 120; const v = T < Tc ? 0.15 + 0.6 * Math.exp((T - Tc) * 12) : 0.06 / (T - Tc + 0.06); pts.push([ox + T * gw, oy - Math.min(gh, v * gh)]); }
    line(g, pts, C.accent, 2.6);
    line(g, [[ox + Tc * gw, oy], [ox + Tc * gw, oy - gh]], C.muted, 1.2, [4, 4]); tx(g, "T(K)", ox + Tc * gw - 10, oy + 20, { size: 14, weight: 700 });
    tx(g, "ε = C/(T − T(K))", 300, 120, { size: 18, weight: 700, fam: "mono", color: C.signal });
    tx(g, "segnetoelektrik", ox + 20, oy - 40, { size: 14, weight: 700 }); tx(g, "paraelektrik", ox + Tc * gw + 60, oy - 40, { size: 14, weight: 700 });
    const T = cyc(t, 8); const v = T < Tc ? 0.15 + 0.6 * Math.exp((T - Tc) * 12) : 0.06 / (T - Tc + 0.06); dot(g, ox + T * gw, oy - Math.min(gh, v * gh), C.signal, 5);
  };

  A.el_piezo = (g, t, C) => {
    panel(g, C);
    const sq = 18 * (0.5 + 0.5 * Math.sin(t * 2));
    g.fillStyle = "rgba(180,200,230,.7)"; g.fillRect(170, 140 + sq, 220, 140 - 2 * sq); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(170, 140 + sq, 220, 140 - 2 * sq);
    arr(g, 280, 70, 280, 132 + sq, C.ink, 3); arr(g, 280, 350, 280, 288 - sq, C.ink, 3); tx(g, "F", 290, 90, { size: 16, weight: 700 });
    const n = Math.round(sq / 3);
    for (let k = 0; k < n; k++) { chg(g, 185 + k * 30, 140 + sq + 8, 1, 6); chg(g, 185 + k * 30, 280 - sq - 8, -1, 6); }
    line(g, [[390, 160], [460, 160], [460, 260], [390, 260]], C.ink, 2); g.strokeStyle = C.ink; g.beginPath(); g.arc(460, 210, 22, 0, TAU); g.fillStyle = C.surface; g.fill(); g.stroke();
    tx(g, "V", 453, 216, { size: 16, weight: 700 });
    tx(g, "U = " + (sq / 18).toFixed(2) + " ·U₀", 420, 300, { size: 14, weight: 700, fam: "mono", color: C.signal });
    tx(g, "kvars: deformatsiya ↔ zaryad", 120, 395, { size: 15, weight: 700 });
  };

  A.el_electret = (g, t, C) => {
    panel(g, C);
    g.fillStyle = "rgba(240,200,90,.45)"; g.fillRect(140, 110, 280, 200);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) mol(g, 165 + i * 46, 135 + j * 50, 0, 26, C);
    for (let j = 0; j < 5; j++) { chg(g, 140, 120 + j * 45, -1, 6); chg(g, 420, 120 + j * 45, 1, 6); }
    for (let y = 130; y <= 290; y += 40) { arr(g, 430, y, 520, y, C.accent, 1.6); arr(g, 40, y, 130, y, C.accent, 1.6); }
    const k = 0.5 + 0.5 * Math.sin(t); tx(g, "doimiy P (muzlatilgan)", 180, 90, { size: 15, weight: 700, color: C.signal });
    tx(g, "mikrofonlar, filtrlar", 200, 350, { size: 14, weight: 700 });
    g.globalAlpha = k; tx(g, "elektret", 250, 215, { size: 16, weight: 700 }); g.globalAlpha = 1;
  };

  /* =============== 9-ma'ruza =============== */
  E.lec("L09", ["Dielektriklar. Qutblanish. Elektr siljish vektori", "Dielectrics. Polarisation. The electric displacement", "Диэлектрики. Поляризация. Вектор электрического смещения"], [
    s({ t: ["Dielektriklar va ularning molekulalari", "Dielectrics and their molecules", "Диэлектрики и их молекулы"],
      p: [["Dielektrikda erkin zaryad yo‘q, zaryadlar bog‘langan", "Qutbsiz molekulalarda tashqi maydonsiz p = 0", "Qutbli molekulalar doimiy dipol momenti p₀ ga ega"],
          ["A dielectric has no free charges; its charges are bound", "Non-polar molecules have p = 0 without a field", "Polar molecules have a permanent dipole moment p₀"],
          ["В диэлектрике нет свободных зарядов, заряды связаны", "У неполярных молекул без поля p = 0", "Полярные молекулы имеют постоянный дипольный момент p₀"]],
      n: ["Dielektriklar yoki izolyatorlar shunday moddalarki, ularda oddiy sharoitda erkin zaryad tashuvchilar deyarli yo‘q. Ularning elektronlari o‘z atom va molekulalariga mahkam bog‘langan va faqat ular ichida kichik masofaga siljishi mumkin. Shunga qaramay, dielektriklar elektr maydon bilan faol ta’sirlashadi. Molekulalar ikki turga bo‘linadi. Qutbsiz molekulalarda, masalan H₂, N₂, CO₂ va inert gaz atomlarida, tashqi maydon bo‘lmaganda musbat va manfiy zaryadlar markazlari ustma-ust tushadi va dipol momenti nol. Qutbli molekulalarda, masalan H₂O, HCl, NH₃, zaryad markazlari mos kelmaydi, shuning uchun ular doimiy dipol momentiga ega; suv molekulasi uchun p₀ ≈ 6,2·10⁻³⁰ C·m. Ammo issiqlik harakati tufayli ularning yo‘nalishlari tartibsiz va jami dipol momenti nolga teng. Rasmda ikki turdagi molekulalar ko‘rsatilgan.",
          "Dielectrics, or insulators, are substances that under ordinary conditions have practically no free charge carriers. Their electrons are bound tightly to their atoms and molecules and can shift only a small distance within them. Even so, dielectrics interact actively with an electric field. Molecules fall into two kinds. In non-polar molecules, such as H₂, N₂, CO₂ and noble-gas atoms, the centres of positive and negative charge coincide when there is no external field, and the dipole moment is zero. In polar molecules, such as H₂O, HCl and NH₃, the centres of charge do not coincide, so they have a permanent dipole moment; for a water molecule p₀ ≈ 6.2·10⁻³⁰ C·m. But because of thermal motion their orientations are random and the total dipole moment is zero. The picture shows molecules of the two kinds.",
          "Диэлектрики, или изоляторы, — вещества, в которых при обычных условиях практически нет свободных носителей заряда. Их электроны прочно связаны со своими атомами и молекулами и могут смещаться лишь на малые расстояния внутри них. Тем не менее диэлектрики активно взаимодействуют с электрическим полем. Молекулы делятся на два вида. У неполярных молекул, например H₂, N₂, CO₂ и атомов инертных газов, без внешнего поля центры положительного и отрицательного зарядов совпадают, и дипольный момент равен нулю. У полярных молекул, например H₂O, HCl, NH₃, центры зарядов не совпадают, поэтому они имеют постоянный дипольный момент; для молекулы воды p₀ ≈ 6,2·10⁻³⁰ Кл·м. Но из-за теплового движения их ориентации хаотичны, и суммарный дипольный момент равен нулю. На рисунке показаны молекулы обоих видов."],
      d: [["def", "Dielektrik — erkin zaryad tashuvchilari deyarli bo‘lmagan, zaryadlari molekula ichida bog‘langan modda.", "A dielectric is a substance with practically no free charge carriers, whose charges are bound within molecules.", "Диэлектрик — вещество, практически не имеющее свободных носителей заряда; его заряды связаны внутри молекул."],
          ["def", "Qutbli molekula — tashqi maydonsiz ham doimiy dipol momentiga ega bo‘lgan molekula.", "A polar molecule has a permanent dipole moment even without an external field.", "Полярная молекула — молекула, имеющая постоянный дипольный момент и без внешнего поля."]],
      e: [["\\vec p=0\\ \\ (\\text{H}_2,\\ \\text{N}_2,\\ \\text{CO}_2);\\qquad p_0\\ne0\\ \\ (\\text{H}_2\\text{O},\\ \\text{HCl})", "ikki tur molekula", "two kinds of molecule", "два вида молекул"],
          ["p_0(\\text{H}_2\\text{O})\\approx6{,}2\\cdot10^{-30}\\ \\text{C}\\cdot\\text{m}", "suv molekulasining dipol momenti", "dipole moment of a water molecule", "дипольный момент молекулы воды"]],
      a: "el_molecules" }),
    s({ t: ["Elektron (deformatsion) qutblanish", "Electronic (deformation) polarisation", "Электронная (деформационная) поляризация"],
      p: [["Maydon elektron bulutini yadroga nisbatan siljitadi", "Induksiyalangan dipol momenti p = αε₀E", "α — qutblanuvchanlik, hajm o‘lchamiga ega (~ atom hajmi)"],
          ["The field shifts the electron cloud relative to the nucleus", "Induced dipole moment p = αε₀E", "α is the polarisability; it has the dimension of volume (~ atomic volume)"],
          ["Поле смещает электронное облако относительно ядра", "Индуцированный дипольный момент p = αε₀E", "α — поляризуемость, имеет размерность объёма (~ объём атома)"]],
      n: ["Qutbsiz molekulani tashqi maydonga joylashtirsak, maydon yadroni bir tomonga, elektron bulutini qarama-qarshi tomonga tortadi. Zaryadlar markazlari kichik masofaga ajraladi va molekula induksiyalangan dipolga aylanadi. Elektronni qaytaruvchi kuch siljishga taxminan proporsional, xuddi prujina kabi, shuning uchun dipol momenti maydonga proporsional: p = αε₀E. Bu yerda α — molekulaning qutblanuvchanligi; SI da u hajm o‘lchamiga ega va kattaligi atom hajmi tartibida, taxminan 10⁻³⁰ m³. Oddiy model: radiusi R bo‘lgan bir tekis zaryadlangan elektron buluti ichida yadro siljiganda qaytaruvchi kuch Ze²x/(4πε₀R³), bundan α = 4πR³. Elektron qutblanish barcha moddalarda bor, u juda tez, 10⁻¹⁵ s tartibida o‘rnatiladi va haroratga deyarli bog‘liq emas. Rasmda maydon kuchayganda elektron buluti siljishi ko‘rsatilgan.",
          "If we place a non-polar molecule in an external field, the field pulls the nucleus one way and the electron cloud the other. The centres of charge separate by a small distance and the molecule becomes an induced dipole. The force restoring the electron is roughly proportional to the displacement, like a spring, so the dipole moment is proportional to the field: p = αε₀E. Here α is the polarisability of the molecule; in SI it has the dimension of volume and its size is of the order of the atomic volume, about 10⁻³⁰ m³. A simple model: when the nucleus shifts inside a uniformly charged electron cloud of radius R, the restoring force is Ze²x/(4πε₀R³), which gives α = 4πR³. Electronic polarisation exists in all substances; it is set up very quickly, in about 10⁻¹⁵ s, and hardly depends on temperature. The picture shows the electron cloud shifting as the field grows.",
          "Если поместить неполярную молекулу во внешнее поле, поле тянет ядро в одну сторону, а электронное облако — в другую. Центры зарядов расходятся на малое расстояние, и молекула становится индуцированным диполем. Сила, возвращающая электрон, приблизительно пропорциональна смещению, как у пружины, поэтому дипольный момент пропорционален полю: p = αε₀E. Здесь α — поляризуемость молекулы; в СИ она имеет размерность объёма и по величине порядка объёма атома, около 10⁻³⁰ м³. Простая модель: при смещении ядра внутри равномерно заряженного электронного облака радиуса R возвращающая сила равна Ze²x/(4πε₀R³), откуда α = 4πR³. Электронная поляризация есть во всех веществах, устанавливается очень быстро, примерно за 10⁻¹⁵ с, и почти не зависит от температуры. На рисунке показано смещение электронного облака при росте поля."],
      d: [["def", "Qutblanuvchanlik α — molekula induksiyalangan dipol momentining ε₀E ga nisbati: p = αε₀E.", "Polarisability α is the induced dipole moment of a molecule divided by ε₀E: p = αε₀E.", "Поляризуемость α — отношение индуцированного дипольного момента молекулы к ε₀E: p = αε₀E."]],
      e: [["ZeE=\\dfrac{Ze\\cdot Ze\\,x}{4\\pi\\varepsilon_0R^{3}}\\ \\Rightarrow\\ x=\\dfrac{4\\pi\\varepsilon_0R^{3}E}{Ze}", "kuchlar muvozanati", "balance of forces", "равновесие сил"],
          ["p=Ze\\,x=4\\pi\\varepsilon_0R^{3}E=\\alpha\\varepsilon_0E,\\quad \\alpha=4\\pi R^{3}", "induksiyalangan dipol", "induced dipole", "индуцированный диполь"]],
      a: "el_elpol" }),
    s({ t: ["Orientatsion qutblanish", "Orientational polarisation", "Ориентационная поляризация"],
      p: [["Maydon qutbli molekulalarni o‘z yo‘nalishiga burishga intiladi", "Issiqlik harakati tartibni buzadi", "Langeven: ⟨p⟩ = p₀²E/(3kT) — haroratga teskari"],
          ["The field tends to turn polar molecules along it", "Thermal motion destroys the order", "Langevin: ⟨p⟩ = p₀²E/(3kT), inversely proportional to temperature"],
          ["Поле стремится повернуть полярные молекулы по своему направлению", "Тепловое движение нарушает порядок", "Ланжевен: ⟨p⟩ = p₀²E/(3kT) — обратно пропорционально температуре"]],
      n: ["Qutbli molekulalardan iborat moddada maydon har bir dipolga M = p₀ × E moment bilan ta’sir qilib, uni maydon bo‘ylab burishga intiladi. Issiqlik harakati esa molekulalar yo‘nalishini doimo tartibsizlantiradi. Natijada qisman tartiblanish qaror topadi: ko‘proq molekulalar maydon bo‘ylab yo‘nalgan, lekin hammasi emas. Bolsman taqsimotiga ko‘ra θ burchakli yo‘nalish ehtimoli exp(p₀E cos θ/kT) ga proporsional. Odatdagi maydonlarda p₀E ≪ kT, va o‘rtachalash Langeven natijasini beradi: maydon bo‘ylab o‘rtacha dipol momenti ⟨p⟩ = p₀²E/(3kT). Shunday qilib, orientatsion qutblanish ham maydonga proporsional, ammo haroratga teskari proporsional — harorat ortgan sari tartiblanish susayadi. U nisbatan sekin o‘rnatiladi, shuning uchun yuqori chastotalarda yo‘qoladi; suvning dielektrik singdiruvchanligi statik maydonda 81, optik chastotalarda esa atigi 1,77.",
          "In a substance made of polar molecules the field acts on each dipole with a torque M = p₀ × E, tending to turn it along the field. Thermal motion constantly scrambles the orientations. The result is partial order: more molecules point along the field, but not all. By the Boltzmann distribution the probability of an orientation at angle θ is proportional to exp(p₀E cos θ/kT). In ordinary fields p₀E ≪ kT, and averaging gives Langevin's result: the mean dipole moment along the field is ⟨p⟩ = p₀²E/(3kT). So orientational polarisation is also proportional to the field, but inversely proportional to temperature: as temperature rises the order weakens. It is set up relatively slowly, so it disappears at high frequencies; the permittivity of water is 81 in a static field but only 1.77 at optical frequencies.",
          "В веществе из полярных молекул поле действует на каждый диполь моментом M = p₀ × E, стремясь повернуть его вдоль поля. Тепловое движение постоянно разупорядочивает ориентации. В итоге устанавливается частичная упорядоченность: больше молекул ориентировано вдоль поля, но не все. По распределению Больцмана вероятность ориентации под углом θ пропорциональна exp(p₀E cos θ/kT). В обычных полях p₀E ≪ kT, и усреднение даёт результат Ланжевена: средний дипольный момент вдоль поля ⟨p⟩ = p₀²E/(3kT). Таким образом, ориентационная поляризация тоже пропорциональна полю, но обратно пропорциональна температуре: с ростом температуры упорядоченность ослабевает. Она устанавливается сравнительно медленно и поэтому исчезает на высоких частотах; диэлектрическая проницаемость воды в статическом поле 81, а на оптических частотах лишь 1,77."],
      d: [["law", "Langeven formulasi: kuchsiz maydonda qutbli molekulaning o‘rtacha dipol momenti ⟨p⟩ = p₀²E/(3kT).", "Langevin's formula: in a weak field the mean dipole moment of a polar molecule is ⟨p⟩ = p₀²E/(3kT).", "Формула Ланжевена: в слабом поле средний дипольный момент полярной молекулы ⟨p⟩ = p₀²E/(3kT)."]],
      e: [["w(\\theta)\\propto\\exp\\!\\left(\\dfrac{p_0E\\cos\\theta}{kT}\\right)", "Bolsman taqsimoti", "Boltzmann distribution", "распределение Больцмана"],
          ["\\langle\\cos\\theta\\rangle\\approx\\dfrac{p_0E}{3kT}\\quad (p_0E\\ll kT)", "o‘rtachalash", "averaging", "усреднение"],
          ["\\langle p\\rangle=p_0\\langle\\cos\\theta\\rangle=\\dfrac{p_0^{2}E}{3kT}", "Langeven natijasi", "Langevin's result", "результат Ланжевена"]],
      a: "el_orient" }),
    s({ t: ["Qutblanganlik vektori", "The polarisation vector", "Вектор поляризации"],
      p: [["P — birlik hajmdagi dipol momenti", "Izotrop dielektrikda P = χε₀E", "χ — dielektrik qabul qiluvchanlik (o‘lchamsiz)"],
          ["P is the dipole moment per unit volume", "In an isotropic dielectric P = χε₀E", "χ is the electric susceptibility (dimensionless)"],
          ["P — дипольный момент единицы объёма", "В изотропном диэлектрике P = χε₀E", "χ — диэлектрическая восприимчивость (безразмерна)"]],
      n: ["Dielektrikning qutblanish darajasini miqdoriy tavsiflash uchun qutblanganlik vektori kiritiladi. Kichik ΔV hajmdagi barcha molekulalar dipol momentlari yig‘indisini shu hajmga bo‘lamiz: P = Σpᵢ/ΔV. Agar birlik hajmda n ta molekula bo‘lib, har birining o‘rtacha dipol momenti ⟨p⟩ bo‘lsa, P = n⟨p⟩. Qutblanganlik birligi C/m², ya’ni sirt zaryad zichligi birligi bilan bir xil — bu tasodif emas, buni keyingi slaydda ko‘ramiz. Ko‘pchilik izotrop dielektriklarda kuchsiz maydonlarda P maydonga proporsional: P = χε₀E, bu yerda χ — dielektrik qabul qiluvchanlik. Elektron qutblanishda χ = nα, orientatsion qutblanishda χ = np₀²/(3ε₀kT). Gazlarda χ kichik, 10⁻³ tartibida, suyuq va qattiq dielektriklarda esa birdan bir necha o‘ngacha. Anizotrop kristallarda P va E yo‘nalishi mos kelmasligi mumkin va χ tenzor bo‘ladi.",
          "To describe the degree of polarisation quantitatively, the polarisation vector is introduced. We add up the dipole moments of all the molecules in a small volume ΔV and divide by that volume: P = Σpᵢ/ΔV. If there are n molecules per unit volume, each with mean dipole moment ⟨p⟩, then P = n⟨p⟩. The unit of polarisation is C/m², the same as that of surface charge density; this is no accident, as we shall see on the next slide. In most isotropic dielectrics, in weak fields, P is proportional to the field: P = χε₀E, where χ is the electric susceptibility. For electronic polarisation χ = nα, for orientational polarisation χ = np₀²/(3ε₀kT). In gases χ is small, of order 10⁻³, while in liquid and solid dielectrics it ranges from one to several tens. In anisotropic crystals P and E need not be parallel, and χ becomes a tensor.",
          "Для количественного описания степени поляризации диэлектрика вводят вектор поляризации. Сложим дипольные моменты всех молекул в малом объёме ΔV и разделим на этот объём: P = Σpᵢ/ΔV. Если в единице объёма n молекул со средним дипольным моментом ⟨p⟩, то P = n⟨p⟩. Единица поляризации — Кл/м², такая же, как у поверхностной плотности заряда; это не случайно, что мы увидим на следующем слайде. В большинстве изотропных диэлектриков в слабых полях P пропорциональна полю: P = χε₀E, где χ — диэлектрическая восприимчивость. Для электронной поляризации χ = nα, для ориентационной χ = np₀²/(3ε₀kT). В газах χ мала, порядка 10⁻³, а в жидких и твёрдых диэлектриках составляет от единицы до нескольких десятков. В анизотропных кристаллах P и E могут быть не параллельны, и χ становится тензором."],
      d: [["def", "Qutblanganlik P — dielektrik birlik hajmining dipol momenti: P = Σpᵢ/ΔV, birligi C/m².", "Polarisation P is the dipole moment per unit volume of a dielectric: P = Σpᵢ/ΔV, unit C/m².", "Поляризованность P — дипольный момент единицы объёма диэлектрика: P = Σpᵢ/ΔV, единица Кл/м²."],
          ["def", "Dielektrik qabul qiluvchanlik χ — izotrop dielektrikda P = χε₀E bog‘lanishdagi o‘lchamsiz koeffitsiyent.", "Electric susceptibility χ is the dimensionless coefficient in P = χε₀E for an isotropic dielectric.", "Диэлектрическая восприимчивость χ — безразмерный коэффициент в соотношении P = χε₀E для изотропного диэлектрика."]],
      e: [["\\vec P=\\dfrac{1}{\\Delta V}\\sum_i\\vec p_i=n\\langle\\vec p\\rangle", "ta’rif", "definition", "определение"],
          ["\\vec P=\\chi\\varepsilon_0\\vec E", "izotrop dielektrik", "isotropic dielectric", "изотропный диэлектрик"],
          ["\\chi_{e}=n\\alpha,\\qquad \\chi_{or}=\\dfrac{np_0^{2}}{3\\varepsilon_0kT}", "elektron va orientatsion hissalar", "electronic and orientational contributions", "электронный и ориентационный вклады"]],
      a: "el_P" }),
    s({ t: ["Bog‘langan zaryadlar", "Bound charges", "Связанные заряды"],
      p: [["Qutblangan dielektrik sirtida bog‘langan zaryad paydo bo‘ladi", "Sirt zichligi σ′ = Pₙ", "Notekis qutblanishda hajmiy zaryad ρ′ = −div P"],
          ["Bound charge appears on the surface of a polarised dielectric", "Surface density σ′ = Pₙ", "With non-uniform polarisation there is volume charge ρ′ = −div P"],
          ["На поверхности поляризованного диэлектрика появляются связанные заряды", "Поверхностная плотность σ′ = Pₙ", "При неоднородной поляризации есть объёмный заряд ρ′ = −div P"]],
      n: ["Bir jinsli qutblangan dielektrik plastinkani qaraylik. Uning ichida qo‘shni dipollarning musbat va manfiy uchlari bir-birini kompensatsiyalaydi, hajm neytral bo‘lib qoladi. Ammo sirtlarda kompensatsiyalanmagan zaryadlar qoladi: maydon chiqadigan sirtda musbat, maydon kiradigan sirtda manfiy. Bular bog‘langan yoki qutblanish zaryadlari deyiladi — ularni dielektrikdan ajratib olib bo‘lmaydi. Ularning sirt zichligini topamiz: S yuzali va l qalinlikdagi plastinkaning dipol momenti P·S·l, u esa sirtdagi σ′S zaryadlarning l masofadagi dipoli σ′S·l ga teng. Demak σ′ = P, umumiy holda σ′ = Pₙ = P cos α. Agar qutblanish notekis bo‘lsa, hajmda ham bog‘langan zaryad qoladi: ρ′ = −div P. Bog‘langan zaryadlar o‘z maydoni E′ ni hosil qiladi va u dielektrik ichida tashqi maydonga qarama-qarshi yo‘nalgan — rasmda shu ko‘rsatilgan.",
          "Consider a uniformly polarised dielectric slab. Inside it the positive and negative ends of neighbouring dipoles cancel and the volume stays neutral. But uncompensated charges remain on the surfaces: positive where the field leaves and negative where it enters. These are called bound or polarisation charges, because they cannot be removed from the dielectric. Let us find their surface density: the dipole moment of a slab of area S and thickness l is P·S·l, and it equals the dipole formed by the surface charges σ′S a distance l apart, σ′S·l. So σ′ = P, and in general σ′ = Pₙ = P cos α. If the polarisation is non-uniform, bound charge also remains in the volume: ρ′ = −div P. The bound charges create their own field E′, which inside the dielectric is opposite to the external field, as the picture shows.",
          "Рассмотрим однородно поляризованную диэлектрическую пластину. Внутри неё положительные и отрицательные концы соседних диполей компенсируют друг друга, и объём остаётся нейтральным. Но на поверхностях остаются нескомпенсированные заряды: положительные там, где поле выходит, и отрицательные там, где входит. Их называют связанными или поляризационными зарядами — их нельзя отделить от диэлектрика. Найдём их поверхностную плотность: дипольный момент пластины площадью S и толщиной l равен P·S·l, и он совпадает с дипольным моментом поверхностных зарядов σ′S на расстоянии l, то есть σ′S·l. Значит, σ′ = P, а в общем случае σ′ = Pₙ = P cos α. Если поляризация неоднородна, связанный заряд остаётся и в объёме: ρ′ = −div P. Связанные заряды создают своё поле E′, которое внутри диэлектрика направлено против внешнего поля, — это и показано на рисунке."],
      d: [["def", "Bog‘langan (qutblanish) zaryadlari — dielektrik qutblanganda paydo bo‘ladigan, molekulalardan ajratib bo‘lmaydigan zaryadlar.", "Bound (polarisation) charges are charges that appear when a dielectric is polarised and cannot be separated from its molecules.", "Связанные (поляризационные) заряды — заряды, появляющиеся при поляризации диэлектрика и неотделимые от его молекул."],
          ["law", "Bog‘langan zaryadlar zichligi: sirtda σ′ = Pₙ, hajmda ρ′ = −div P.", "Bound charge density: σ′ = Pₙ on the surface, ρ′ = −div P in the volume.", "Плотность связанных зарядов: на поверхности σ′ = Pₙ, в объёме ρ′ = −div P."]],
      e: [["P\\,S\\,l=\\sigma'S\\,l\\ \\Rightarrow\\ \\sigma'=P_n", "sirt zichligi", "surface density", "поверхностная плотность"],
          ["\\rho'=-\\nabla\\cdot\\vec P,\\qquad \\oint\\vec P\\cdot d\\vec S=-q'", "hajmiy zichlik va integral shakl", "volume density and integral form", "объёмная плотность и интегральная форма"]],
      a: "el_bound" }),
    s({ t: ["Dielektrik ichidagi maydon", "The field inside a dielectric", "Поле внутри диэлектрика"],
      p: [["Bog‘langan zaryadlar maydoni tashqi maydonni susaytiradi", "E = E₀ − σ′/ε₀ = E₀ − χE ⇒ E = E₀/(1 + χ)", "ε = 1 + χ — dielektrik singdiruvchanlik"],
          ["The field of the bound charges weakens the external field", "E = E₀ − σ′/ε₀ = E₀ − χE ⇒ E = E₀/(1 + χ)", "ε = 1 + χ is the relative permittivity"],
          ["Поле связанных зарядов ослабляет внешнее поле", "E = E₀ − σ′/ε₀ = E₀ − χE ⇒ E = E₀/(1 + χ)", "ε = 1 + χ — диэлектрическая проницаемость"]],
      n: ["Yassi kondensator plastinkalari orasiga dielektrik plastinka kiritaylik. Plastinkalardagi erkin zaryadlar E₀ = σ/ε₀ maydon hosil qiladi. Dielektrik qutblanadi va uning sirtlarida ±σ′ bog‘langan zaryadlar paydo bo‘ladi; ular dielektrik ichida qarama-qarshi yo‘nalgan E′ = σ′/ε₀ maydon beradi. Natijaviy maydon E = E₀ − σ′/ε₀. Ammo σ′ = P = χε₀E, shuning uchun E = E₀ − χE, bundan E = E₀/(1 + χ). Belgilash kiritamiz: ε = 1 + χ — muhitning nisbiy dielektrik singdiruvchanligi. Shunday qilib, dielektrik ichidagi maydon vakuumdagidan ε marta kichik: E = E₀/ε. Aynan shu sababli dielektrikdagi zaryadlar o‘zaro ta’siri ham ε marta susayadi va kondensator sig‘imi ε marta ortadi. Ba’zi moddalar uchun ε: havo 1,0006, parafin 2, shisha 5–10, suv 81, bariy titanat ~ 1000 va undan ortiq.",
          "Let us put a dielectric slab between the plates of a parallel-plate capacitor. The free charges on the plates create a field E₀ = σ/ε₀. The dielectric becomes polarised and bound charges ±σ′ appear on its surfaces; inside the dielectric they create an opposite field E′ = σ′/ε₀. The resulting field is E = E₀ − σ′/ε₀. But σ′ = P = χε₀E, so E = E₀ − χE, which gives E = E₀/(1 + χ). We introduce the notation ε = 1 + χ, the relative permittivity of the medium. So the field inside a dielectric is ε times smaller than in vacuum: E = E₀/ε. For exactly this reason the interaction of charges in a dielectric is weakened ε times and the capacitance of a capacitor increases ε times. Values of ε for some substances: air 1.0006, paraffin 2, glass 5–10, water 81, barium titanate about 1000 or more.",
          "Внесём диэлектрическую пластину между обкладками плоского конденсатора. Свободные заряды на обкладках создают поле E₀ = σ/ε₀. Диэлектрик поляризуется, и на его поверхностях появляются связанные заряды ±σ′; внутри диэлектрика они создают противоположное поле E′ = σ′/ε₀. Результирующее поле E = E₀ − σ′/ε₀. Но σ′ = P = χε₀E, поэтому E = E₀ − χE, откуда E = E₀/(1 + χ). Введём обозначение ε = 1 + χ — относительная диэлектрическая проницаемость среды. Итак, поле внутри диэлектрика в ε раз меньше, чем в вакууме: E = E₀/ε. Именно поэтому взаимодействие зарядов в диэлектрике ослабляется в ε раз, а ёмкость конденсатора увеличивается в ε раз. Значения ε для некоторых веществ: воздух 1,0006, парафин 2, стекло 5–10, вода 81, титанат бария около 1000 и более."],
      d: [["law", "Bir jinsli izotrop dielektrik bilan to‘ldirilgan sohada maydon vakuumdagidan ε marta kichik: E = E₀/ε.", "In a region filled with a uniform isotropic dielectric the field is ε times smaller than in vacuum: E = E₀/ε.", "В области, заполненной однородным изотропным диэлектриком, поле в ε раз меньше, чем в вакууме: E = E₀/ε."],
          ["def", "Nisbiy dielektrik singdiruvchanlik ε = 1 + χ.", "Relative permittivity ε = 1 + χ.", "Относительная диэлектрическая проницаемость ε = 1 + χ."]],
      e: [["E=E_0-\\dfrac{\\sigma'}{\\varepsilon_0}=E_0-\\chi E", "maydonlar superpozitsiyasi", "superposition of fields", "суперпозиция полей"],
          ["E=\\dfrac{E_0}{1+\\chi}=\\dfrac{E_0}{\\varepsilon},\\qquad \\varepsilon=1+\\chi", "natija", "result", "результат"]],
      a: "el_Einside" }),
    s({ t: ["Elektr siljish vektori D", "The electric displacement D", "Вектор электрического смещения D"],
      p: [["Dielektrikda Gauss teoremasi bog‘langan zaryadlarni ham o‘z ichiga oladi", "D = ε₀E + P = ε₀εE", "∮D·dS = q_erkin — faqat erkin zaryadlar"],
          ["In a dielectric Gauss's theorem also includes the bound charges", "D = ε₀E + P = ε₀εE", "∮D·dS = q_free: only the free charges"],
          ["В диэлектрике теорема Гаусса учитывает и связанные заряды", "D = ε₀E + P = ε₀εE", "∮D·dS = q_своб — только свободные заряды"]],
      n: ["Dielektrik bor bo‘lganda Gauss teoremasi E uchun to‘g‘ri, lekin unda erkin zaryadlardan tashqari bog‘langan zaryadlar ham qatnashadi: ε₀∮E·dS = q + q′. Bog‘langan zaryadlar oldindan noma’lum, chunki ular maydonning o‘ziga bog‘liq. Bu qiyinchilikni bartaraf etish uchun ∮P·dS = −q′ ekanidan foydalanamiz va ikki tenglikni qo‘shamiz: ∮(ε₀E + P)·dS = q. Qavs ichidagi vektor elektr siljish yoki elektr induksiya vektori deyiladi: D = ε₀E + P. Uning uchun Gauss teoremasi faqat erkin zaryadlarni o‘z ichiga oladi: ∮D·dS = q, differensial shaklda div D = ρ. Izotrop dielektrikda P = χε₀E, shuning uchun D = ε₀(1 + χ)E = ε₀εE. D ning manbalari faqat erkin zaryadlar: rasmda D chiziqlari dielektrikdan uzluksiz o‘tadi, E chiziqlari esa uning sirtidagi bog‘langan zaryadlarda boshlanadi va tugaydi, shuning uchun ichkarida siyraklashadi.",
          "With a dielectric present Gauss's theorem holds for E, but it then includes the bound charges as well as the free ones: ε₀∮E·dS = q + q′. The bound charges are not known in advance, since they depend on the field itself. To get round this difficulty we use ∮P·dS = −q′ and add the two equations: ∮(ε₀E + P)·dS = q. The vector in brackets is called the electric displacement, or electric induction: D = ε₀E + P. For it Gauss's theorem includes only the free charges: ∮D·dS = q, and in differential form div D = ρ. In an isotropic dielectric P = χε₀E, so D = ε₀(1 + χ)E = ε₀εE. The sources of D are only the free charges: in the picture the D lines pass through the dielectric without a break, while the E lines start and end on the bound charges at its surfaces and so become sparser inside.",
          "При наличии диэлектрика теорема Гаусса для E справедлива, но в неё входят наряду со свободными и связанные заряды: ε₀∮E·dS = q + q′. Связанные заряды заранее неизвестны, так как зависят от самого поля. Чтобы обойти эту трудность, используем ∮P·dS = −q′ и сложим два равенства: ∮(ε₀E + P)·dS = q. Вектор в скобках называют вектором электрического смещения, или электрической индукции: D = ε₀E + P. Для него теорема Гаусса содержит только свободные заряды: ∮D·dS = q, в дифференциальной форме div D = ρ. В изотропном диэлектрике P = χε₀E, поэтому D = ε₀(1 + χ)E = ε₀εE. Источниками D служат лишь свободные заряды: на рисунке линии D проходят через диэлектрик без разрыва, а линии E начинаются и кончаются на связанных зарядах на его поверхностях и потому внутри редеют."],
      d: [["def", "Elektr siljish (induksiya) vektori D = ε₀E + P; izotrop muhitda D = ε₀εE, birligi C/m².", "The electric displacement (induction) is D = ε₀E + P; in an isotropic medium D = ε₀εE, unit C/m².", "Вектор электрического смещения (индукции) D = ε₀E + P; в изотропной среде D = ε₀εE, единица Кл/м²."],
          ["law", "Dielektrikdagi Gauss teoremasi: D vektorining yopiq sirt orqali oqimi sirt ichidagi erkin zaryadlar yig‘indisiga teng.", "Gauss's theorem in a dielectric: the flux of D through a closed surface equals the total free charge inside.", "Теорема Гаусса в диэлектрике: поток D через замкнутую поверхность равен суммарному свободному заряду внутри."]],
      e: [["\\varepsilon_0\\oint\\vec E\\cdot d\\vec S=q+q',\\qquad \\oint\\vec P\\cdot d\\vec S=-q'", "ikki tenglik", "two equations", "два равенства"],
          ["\\oint(\\varepsilon_0\\vec E+\\vec P)\\cdot d\\vec S=q\\ \\Rightarrow\\ \\oint\\vec D\\cdot d\\vec S=q", "D uchun Gauss teoremasi", "Gauss's theorem for D", "теорема Гаусса для D"],
          ["\\nabla\\cdot\\vec D=\\rho,\\qquad \\vec D=\\varepsilon_0\\varepsilon\\vec E", "differensial shakl va moddiy tenglama", "differential form and constitutive relation", "дифференциальная форма и материальное уравнение"]],
      a: "el_D" }),
    s({ t: ["Masala: qisman to‘ldirilgan kondensator", "Problem: a partly filled capacitor", "Задача: частично заполненный конденсатор"],
      p: [["Qoplamalar orasida d₁ qalinlikdagi ε dielektrik va d₂ havo", "D bir xil: E₁ = D/(ε₀ε), E₂ = D/ε₀", "C = ε₀S/(d₁/ε + d₂); σ′ = σ(ε − 1)/ε"],
          ["Between the plates a dielectric ε of thickness d₁ and air of thickness d₂", "D is the same: E₁ = D/(ε₀ε), E₂ = D/ε₀", "C = ε₀S/(d₁/ε + d₂); σ′ = σ(ε − 1)/ε"],
          ["Между обкладками диэлектрик ε толщиной d₁ и воздух толщиной d₂", "D одинаково: E₁ = D/(ε₀ε), E₂ = D/ε₀", "C = ε₀S/(d₁/ε + d₂); σ′ = σ(ε − 1)/ε"]],
      n: ["D vektorining afzalligini masalada ko‘ramiz. Yassi kondensator oralig‘ining bir qismi d₁ qalinlikdagi dielektrik bilan, qolgan d₂ qismi havo bilan to‘ldirilgan. Plastinkalarda ±σ erkin zaryad. Qoplamani o‘rab olgan Gauss sirti uchun D·S = σS, demak ikkala qatlamda ham D = σ — bog‘langan zaryadlar haqida o‘ylash shart emas. Maydonlar: dielektrikda E₁ = σ/(ε₀ε), havoda E₂ = σ/ε₀. Kuchlanish U = E₁d₁ + E₂d₂ = (σ/ε₀)(d₁/ε + d₂). Sig‘im C = σS/U = ε₀S/(d₁/ε + d₂). Bu ikki kondensatorning ketma-ket ulanishiga mos keladi. Dielektrik sirtidagi bog‘langan zaryad zichligi σ′ = P = D − ε₀E₁ = σ(1 − 1/ε) = σ(ε − 1)/ε. Masalan, ε = 5, d₁ = d₂ = 1 mm, S = 100 cm² bo‘lsa, C = 8,85·10⁻¹²·0,01/(0,0002 + 0,001) ≈ 74 pF, to‘liq havo bilan 44 pF edi.",
          "Let us see the advantage of D in a problem. Part of the gap of a parallel-plate capacitor, of thickness d₁, is filled with a dielectric and the rest, of thickness d₂, with air. The plates carry free charge ±σ. For a Gaussian surface around a plate D·S = σS, so D = σ in both layers; we need not think about the bound charges at all. The fields are E₁ = σ/(ε₀ε) in the dielectric and E₂ = σ/ε₀ in air. The voltage is U = E₁d₁ + E₂d₂ = (σ/ε₀)(d₁/ε + d₂). The capacitance is C = σS/U = ε₀S/(d₁/ε + d₂). This corresponds to two capacitors in series. The bound charge density on the dielectric surface is σ′ = P = D − ε₀E₁ = σ(1 − 1/ε) = σ(ε − 1)/ε. For example, with ε = 5, d₁ = d₂ = 1 mm and S = 100 cm², C = 8.85·10⁻¹²·0.01/(0.0002 + 0.001) ≈ 74 pF, compared with 44 pF for air only.",
          "Покажем преимущество вектора D на задаче. Часть зазора плоского конденсатора толщиной d₁ заполнена диэлектриком, остальная часть толщиной d₂ — воздухом. На обкладках свободный заряд ±σ. Для гауссовой поверхности вокруг обкладки D·S = σS, значит, в обоих слоях D = σ — о связанных зарядах думать не нужно. Поля: в диэлектрике E₁ = σ/(ε₀ε), в воздухе E₂ = σ/ε₀. Напряжение U = E₁d₁ + E₂d₂ = (σ/ε₀)(d₁/ε + d₂). Ёмкость C = σS/U = ε₀S/(d₁/ε + d₂). Это соответствует последовательному соединению двух конденсаторов. Плотность связанного заряда на поверхности диэлектрика σ′ = P = D − ε₀E₁ = σ(1 − 1/ε) = σ(ε − 1)/ε. Например, при ε = 5, d₁ = d₂ = 1 мм, S = 100 см² C = 8,85·10⁻¹²·0,01/(0,0002 + 0,001) ≈ 74 пФ, тогда как с одним воздухом было 44 пФ."],
      d: [["rule", "Erkin zaryadlar berilgan masalalarda avval D ni Gauss teoremasidan topib, so‘ng E = D/(ε₀ε) ni hisoblash qulay.", "When free charges are given, first find D from Gauss's theorem and then E = D/(ε₀ε).", "Когда заданы свободные заряды, удобно сначала найти D по теореме Гаусса, а затем E = D/(ε₀ε)."]],
      e: [["D=\\sigma,\\quad E_1=\\dfrac{\\sigma}{\\varepsilon_0\\varepsilon},\\quad E_2=\\dfrac{\\sigma}{\\varepsilon_0}", "qatlamlardagi maydonlar", "fields in the layers", "поля в слоях"],
          ["C=\\dfrac{\\varepsilon_0S}{d_1/\\varepsilon+d_2}", "sig‘im", "capacitance", "ёмкость"],
          ["\\sigma'=D-\\varepsilon_0E_1=\\sigma\\,\\dfrac{\\varepsilon-1}{\\varepsilon}", "bog‘langan zaryad", "bound charge", "связанный заряд"]],
      a: "el_partfill" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["Qutblanish: elektron (p = αε₀E) va orientatsion (⟨p⟩ = p₀²E/3kT)", "P = χε₀E; σ′ = Pₙ; ρ′ = −div P; E = E₀/ε, ε = 1 + χ", "D = ε₀E + P = ε₀εE; ∮D·dS = q_erkin"],
          ["Polarisation: electronic (p = αε₀E) and orientational (⟨p⟩ = p₀²E/3kT)", "P = χε₀E; σ′ = Pₙ; ρ′ = −div P; E = E₀/ε, ε = 1 + χ", "D = ε₀E + P = ε₀εE; ∮D·dS = q_free"],
          ["Поляризация: электронная (p = αε₀E) и ориентационная (⟨p⟩ = p₀²E/3kT)", "P = χε₀E; σ′ = Pₙ; ρ′ = −div P; E = E₀/ε, ε = 1 + χ", "D = ε₀E + P = ε₀εE; ∮D·dS = q_своб"]],
      n: ["Xulosa qilamiz. Dielektrik molekulalari tashqi maydonda dipol momentiga ega bo‘ladi: qutbsiz molekulalarda elektron qutblanish, qutbli molekulalarda esa qo‘shimcha ravishda orientatsion qutblanish yuz beradi, ikkinchisi haroratga teskari proporsional. Qutblanish darajasini qutblanganlik vektori P tavsiflaydi, u izotrop dielektrikda maydonga proporsional. Qutblanish natijasida sirt va hajmda bog‘langan zaryadlar paydo bo‘ladi, ularning maydoni tashqi maydonni ε marta susaytiradi. Bog‘langan zaryadlarni hisobga olmaslik uchun D = ε₀E + P vektori kiritildi: uning oqimi faqat erkin zaryadlar bilan aniqlanadi. Nazorat savollari: nima uchun qutbli dielektrikning singdiruvchanligi harorat ortishi bilan kamayadi? Qutblanganlik birligi nega sirt zaryad zichligi birligi bilan bir xil? D va E chiziqlari dielektrik chegarasida qanday farq qiladi? Keyingi ma’ruzada chegaraviy shartlar va maxsus dielektriklarni o‘rganamiz.",
          "To sum up. In an external field dielectric molecules acquire dipole moments: non-polar molecules undergo electronic polarisation, while polar molecules in addition undergo orientational polarisation, which is inversely proportional to temperature. The degree of polarisation is described by the polarisation vector P, proportional to the field in an isotropic dielectric. Polarisation produces bound charges on the surface and in the volume, whose field weakens the external field ε times. To avoid dealing with bound charges, the vector D = ε₀E + P was introduced: its flux is fixed by the free charges alone. Review questions: why does the permittivity of a polar dielectric fall as temperature rises? Why is the unit of polarisation the same as that of surface charge density? How do the D and E lines differ at the boundary of a dielectric? In the next lecture we study boundary conditions and special dielectrics.",
          "Подведём итоги. Во внешнем поле молекулы диэлектрика приобретают дипольные моменты: у неполярных молекул происходит электронная поляризация, у полярных дополнительно ориентационная, обратно пропорциональная температуре. Степень поляризации характеризует вектор поляризации P, в изотропном диэлектрике пропорциональный полю. В результате поляризации на поверхности и в объёме появляются связанные заряды, поле которых ослабляет внешнее поле в ε раз. Чтобы не учитывать связанные заряды, ввели вектор D = ε₀E + P: его поток определяется только свободными зарядами. Контрольные вопросы: почему проницаемость полярного диэлектрика уменьшается с ростом температуры? Почему единица поляризованности совпадает с единицей поверхностной плотности заряда? Чем отличаются линии D и E на границе диэлектрика? На следующей лекции изучим граничные условия и особые диэлектрики."],
      d: [["note", "Asosiy formulalar: p = αε₀E; ⟨p⟩ = p₀²E/(3kT); P = χε₀E; σ′ = Pₙ; ε = 1 + χ; D = ε₀εE; ∮D·dS = q.", "Key formulas: p = αε₀E; ⟨p⟩ = p₀²E/(3kT); P = χε₀E; σ′ = Pₙ; ε = 1 + χ; D = ε₀εE; ∮D·dS = q.", "Основные формулы: p = αε₀E; ⟨p⟩ = p₀²E/(3kT); P = χε₀E; σ′ = Pₙ; ε = 1 + χ; D = ε₀εE; ∮D·dS = q."]],
      e: [["\\vec D=\\varepsilon_0\\vec E+\\vec P=\\varepsilon_0\\varepsilon\\vec E", "siljish vektori", "displacement", "смещение"],
          ["\\oint\\vec D\\cdot d\\vec S=q,\\qquad \\nabla\\cdot\\vec D=\\rho", "dielektrikdagi Gauss teoremasi", "Gauss's theorem in a dielectric", "теорема Гаусса в диэлектрике"]],
      a: "el_D" }),
  ]);

  /* =============== 10-ma'ruza =============== */
  E.lec("L10", ["Dielektriklar chegarasidagi shartlar. Segnetoelektriklar va pyezoelektriklar", "Boundary conditions in dielectrics. Ferroelectrics and piezoelectrics", "Граничные условия для диэлектриков. Сегнетоэлектрики и пьезоэлектрики"], [
    s({ t: ["Ikki dielektrik chegarasidagi shartlar", "Conditions at the boundary of two dielectrics", "Условия на границе двух диэлектриков"],
      p: [["Erkin zaryad bo‘lmasa: D₁ₙ = D₂ₙ", "Har doim: E₁τ = E₂τ", "Demak E normal tashkil etuvchisi sakraydi: ε₁E₁ₙ = ε₂E₂ₙ"],
          ["With no free charge: D₁ₙ = D₂ₙ", "Always: E₁τ = E₂τ", "So the normal component of E jumps: ε₁E₁ₙ = ε₂E₂ₙ"],
          ["Если нет свободных зарядов: D₁ₙ = D₂ₙ", "Всегда: E₁τ = E₂τ", "Значит, нормальная составляющая E испытывает скачок: ε₁E₁ₙ = ε₂E₂ₙ"]],
      n: ["Ikki dielektrik chegarasida maydon qanday o‘zgarishini topamiz. Chegarada yupqa Gauss «tabletkasi» olamiz va D uchun Gauss teoremasini qo‘llaymiz. Agar chegarada erkin zaryad bo‘lmasa, (D₂ₙ − D₁ₙ)S = 0, demak D ning normal tashkil etuvchisi uzluksiz: D₁ₙ = D₂ₙ. Erkin zaryad σ bo‘lsa, D₂ₙ − D₁ₙ = σ. Urinma tashkil etuvchi uchun chegarani kesib o‘tuvchi kichik to‘g‘ri to‘rtburchak kontur olamiz va E sirkulyatsiyasi nolga tengligidan foydalanamiz: uzun tomonlarda E₁τl − E₂τl = 0, demak E₁τ = E₂τ. Bu shart dielektrik bor-yo‘qligidan qat’i nazar bajariladi. D = ε₀εE bo‘lgani uchun E ning normal tashkil etuvchisi ε nisbatida sakraydi: ε₁E₁ₙ = ε₂E₂ₙ, D ning urinma tashkil etuvchisi esa D₁τ/ε₁ = D₂τ/ε₂. Rasmdagi punktir kontur va tabletka shu shartlarni keltirib chiqarishga xizmat qiladi.",
          "Let us find how the field changes at the boundary between two dielectrics. Take a thin Gaussian “pillbox” at the boundary and apply Gauss's theorem for D. If there is no free charge on the boundary, (D₂ₙ − D₁ₙ)S = 0, so the normal component of D is continuous: D₁ₙ = D₂ₙ. With free charge σ, D₂ₙ − D₁ₙ = σ. For the tangential component take a small rectangular loop crossing the boundary and use the fact that the circulation of E is zero: on the long sides E₁τl − E₂τl = 0, so E₁τ = E₂τ. This condition holds whether or not a dielectric is present. Since D = ε₀εE, the normal component of E jumps in the ratio of the ε's: ε₁E₁ₙ = ε₂E₂ₙ, while the tangential component of D satisfies D₁τ/ε₁ = D₂τ/ε₂. The dashed loop and pillbox in the picture serve to derive these conditions.",
          "Найдём, как меняется поле на границе двух диэлектриков. Возьмём на границе тонкую гауссову «таблетку» и применим теорему Гаусса для D. Если на границе нет свободного заряда, (D₂ₙ − D₁ₙ)S = 0, значит, нормальная составляющая D непрерывна: D₁ₙ = D₂ₙ. При свободном заряде σ: D₂ₙ − D₁ₙ = σ. Для касательной составляющей возьмём малый прямоугольный контур, пересекающий границу, и воспользуемся равенством нулю циркуляции E: на длинных сторонах E₁τl − E₂τl = 0, значит, E₁τ = E₂τ. Это условие выполняется независимо от наличия диэлектрика. Так как D = ε₀εE, нормальная составляющая E испытывает скачок в отношении проницаемостей: ε₁E₁ₙ = ε₂E₂ₙ, а касательная составляющая D удовлетворяет D₁τ/ε₁ = D₂τ/ε₂. Штриховой контур и таблетка на рисунке служат для вывода этих условий."],
      d: [["law", "Ikki dielektrik chegarasida (erkin zaryad yo‘q): D₁ₙ = D₂ₙ va E₁τ = E₂τ.", "At the boundary of two dielectrics (no free charge): D₁ₙ = D₂ₙ and E₁τ = E₂τ.", "На границе двух диэлектриков (без свободных зарядов): D₁ₙ = D₂ₙ и E₁τ = E₂τ."]],
      e: [["\\oint\\vec D\\cdot d\\vec S=0\\ \\Rightarrow\\ D_{1n}=D_{2n}", "tabletka", "pillbox", "таблетка"],
          ["\\oint\\vec E\\cdot d\\vec l=0\\ \\Rightarrow\\ E_{1\\tau}=E_{2\\tau}", "kontur", "loop", "контур"],
          ["\\varepsilon_1E_{1n}=\\varepsilon_2E_{2n},\\qquad \\dfrac{D_{1\\tau}}{\\varepsilon_1}=\\dfrac{D_{2\\tau}}{\\varepsilon_2}", "natijalar", "consequences", "следствия"]],
      a: "el_bc" }),
    s({ t: ["Kuch chiziqlarining sinishi", "Refraction of field lines", "Преломление силовых линий"],
      p: [["Chegarada chiziqlar yo‘nalishi o‘zgaradi", "tg α₁/tg α₂ = ε₁/ε₂", "Katta ε li muhitda chiziqlar normaldan uzoqlashadi"],
          ["At the boundary the lines change direction", "tan α₁/tan α₂ = ε₁/ε₂", "In the medium with larger ε the lines bend away from the normal"],
          ["На границе линии меняют направление", "tg α₁/tg α₂ = ε₁/ε₂", "В среде с большей ε линии отклоняются от нормали"]],
      n: ["Chegaraviy shartlardan kuch chiziqlarining sinish qonuni kelib chiqadi. α₁ va α₂ — maydon vektorlarining ikki muhitda chegara normali bilan hosil qilgan burchaklari. tg α = E_τ/E_n bo‘lgani uchun tg α₁/tg α₂ = (E₁τ/E₁ₙ)/(E₂τ/E₂ₙ) = E₂ₙ/E₁ₙ = ε₁/ε₂. Demak, dielektrik singdiruvchanligi katta bo‘lgan muhitga o‘tishda kuch chiziqlari normaldan uzoqlashib, chegaraga yaqinlashadi. Rasmda ε₂ ortib borganda pastki muhitdagi chiziqlar yotiqroq bo‘lib boradi. Bu optikadagi Snellius qonuniga o‘xshaydi, lekin unda sinuslar emas, tangenslar nisbati qatnashadi. Muhim xulosa: katta ε li dielektrik o‘ziga kuch chiziqlarini «tortib oladi» va ular uning ichida chegaraga parallelroq yo‘naladi. Bu xossa elektr maydonini kerakli sohaga yo‘naltirish va kabel izolyatsiyasida maydonni tekislash uchun ishlatiladi.",
          "The boundary conditions give the law of refraction of field lines. Let α₁ and α₂ be the angles between the field vectors and the normal to the boundary in the two media. Since tan α = E_τ/E_n, tan α₁/tan α₂ = (E₁τ/E₁ₙ)/(E₂τ/E₂ₙ) = E₂ₙ/E₁ₙ = ε₁/ε₂. So on entering a medium of greater permittivity the field lines bend away from the normal, closer to the boundary. In the picture, as ε₂ increases the lines in the lower medium become flatter. This resembles Snell's law in optics, but with the ratio of tangents instead of sines. An important conclusion: a dielectric of large ε “pulls in” field lines, which run more nearly parallel to the boundary inside it. This property is used to direct an electric field into a desired region and to even out the field in cable insulation.",
          "Из граничных условий следует закон преломления силовых линий. Пусть α₁ и α₂ — углы между векторами поля и нормалью к границе в двух средах. Так как tg α = E_τ/E_n, то tg α₁/tg α₂ = (E₁τ/E₁ₙ)/(E₂τ/E₂ₙ) = E₂ₙ/E₁ₙ = ε₁/ε₂. Значит, при переходе в среду с большей диэлектрической проницаемостью силовые линии отклоняются от нормали, приближаясь к границе. На рисунке с ростом ε₂ линии в нижней среде становятся более пологими. Это похоже на закон Снеллиуса в оптике, но вместо отношения синусов здесь отношение тангенсов. Важный вывод: диэлектрик с большой ε «втягивает» силовые линии, и внутри него они идут ближе к параллельным границе. Это свойство используют, чтобы направлять поле в нужную область и выравнивать поле в изоляции кабелей."],
      d: [["law", "Kuch chiziqlarining sinish qonuni: tg α₁/tg α₂ = ε₁/ε₂.", "Law of refraction of field lines: tan α₁/tan α₂ = ε₁/ε₂.", "Закон преломления силовых линий: tg α₁/tg α₂ = ε₁/ε₂."]],
      e: [["\\mathrm{tg}\\,\\alpha=\\dfrac{E_\\tau}{E_n}", "burchak ta’rifi", "definition of the angle", "определение угла"],
          ["\\dfrac{\\mathrm{tg}\\,\\alpha_1}{\\mathrm{tg}\\,\\alpha_2}=\\dfrac{E_{2n}}{E_{1n}}=\\dfrac{\\varepsilon_1}{\\varepsilon_2}", "sinish qonuni", "law of refraction", "закон преломления"]],
      a: "el_refract" }),
    s({ t: ["Bir jinsli maydondagi dielektrik shar", "A dielectric sphere in a uniform field", "Диэлектрический шар в однородном поле"],
      p: [["Shar ichida maydon bir jinsli: E = 3E₀/(ε + 2)", "Ichki maydon tashqidan kichik, lekin nol emas", "Tashqarida — E₀ + induksiyalangan dipol maydoni"],
          ["The field inside the sphere is uniform: E = 3E₀/(ε + 2)", "The inside field is smaller than outside, but not zero", "Outside: E₀ plus the field of an induced dipole"],
          ["Поле внутри шара однородно: E = 3E₀/(ε + 2)", "Внутреннее поле меньше внешнего, но не равно нулю", "Снаружи — E₀ плюс поле индуцированного диполя"]],
      n: ["Bir jinsli E₀ maydonga dielektrik singdiruvchanligi ε bo‘lgan shar joylashtiraylik. Laplas tenglamasini shar ichida va tashqarisida yechib, sirtda chegaraviy shartlarni qo‘llasak, ajoyib natija olamiz: shar bir tekis qutblanadi va uning ichida maydon bir jinsli, E = 3E₀/(ε + 2). Qutblanganlik P = 3ε₀(ε − 1)E₀/(ε + 2), shar sirtidagi bog‘langan zaryad esa σ′ = P cos θ. Shar tashqarisida maydon tashqi maydon va dipol momenti p = 4πε₀R³(ε − 1)E₀/(ε + 2) bo‘lgan dipol maydoni yig‘indisi. ε → ∞ bo‘lganda bu natija o‘tkazuvchi shar uchun olingan natijaga o‘tadi: ichida maydon nol, p = 4πε₀R³E₀. Rasmda E chiziqlari shar atrofida egilib, ichkarida esa to‘g‘ri va siyrakroq bo‘lishi ko‘rsatilgan — ichki maydon tashqisidan kichik. Bu natija keyingi slayddagi Klauzius–Mossotti formulasini chiqarishda kerak bo‘ladi.",
          "Let us place a sphere of permittivity ε in a uniform field E₀. Solving Laplace's equation inside and outside the sphere and applying the boundary conditions at its surface gives a remarkable result: the sphere is polarised uniformly and the field inside it is uniform, E = 3E₀/(ε + 2). The polarisation is P = 3ε₀(ε − 1)E₀/(ε + 2), and the bound charge on the surface is σ′ = P cos θ. Outside the sphere the field is the sum of the external field and the field of a dipole with moment p = 4πε₀R³(ε − 1)E₀/(ε + 2). As ε → ∞ this result goes over to the one for a conducting sphere: no field inside and p = 4πε₀R³E₀. The picture shows the E lines bending around the sphere and running straight and sparser inside: the inside field is weaker. This result is needed for deriving the Clausius–Mossotti formula on the next slide.",
          "Поместим шар с диэлектрической проницаемостью ε в однородное поле E₀. Решив уравнение Лапласа внутри и вне шара и применив граничные условия на его поверхности, получим замечательный результат: шар поляризуется однородно, и поле внутри него однородно, E = 3E₀/(ε + 2). Поляризованность P = 3ε₀(ε − 1)E₀/(ε + 2), а связанный заряд на поверхности σ′ = P cos θ. Вне шара поле равно сумме внешнего поля и поля диполя с моментом p = 4πε₀R³(ε − 1)E₀/(ε + 2). При ε → ∞ этот результат переходит в результат для проводящего шара: внутри поля нет, p = 4πε₀R³E₀. На рисунке линии E огибают шар, а внутри идут прямо и реже: поле внутри слабее. Этот результат понадобится для вывода формулы Клаузиуса–Моссотти на следующем слайде."],
      d: [["rule", "Bir jinsli maydondagi dielektrik shar bir tekis qutblanadi va ichidagi maydon E = 3E₀/(ε + 2) — bir jinsli.", "A dielectric sphere in a uniform field is uniformly polarised and the field inside is uniform: E = 3E₀/(ε + 2).", "Диэлектрический шар в однородном поле поляризуется однородно, и поле внутри однородно: E = 3E₀/(ε + 2)."]],
      e: [["E_{in}=\\dfrac{3E_0}{\\varepsilon+2},\\qquad P=3\\varepsilon_0\\,\\dfrac{\\varepsilon-1}{\\varepsilon+2}\\,E_0", "ichki maydon va qutblanganlik", "inside field and polarisation", "поле внутри и поляризованность"],
          ["\\vec p=4\\pi\\varepsilon_0R^{3}\\,\\dfrac{\\varepsilon-1}{\\varepsilon+2}\\,\\vec E_0", "ekvivalent dipol", "equivalent dipole", "эквивалентный диполь"],
          ["\\varepsilon\\to\\infty:\\ E_{in}\\to0", "o‘tkazgich chegarasi", "conductor limit", "предел проводника"]],
      a: "el_dielsphere" }),
    s({ t: ["Lokal maydon. Klauzius–Mossotti formulasi", "Local field. The Clausius–Mossotti formula", "Локальное поле. Формула Клаузиуса–Моссотти"],
      p: [["Molekulaga ta’sir qiluvchi maydon o‘rtacha maydondan katta", "Lorens: E_lok = E + P/(3ε₀)", "(ε − 1)/(ε + 2) = nα/3 — makro va mikro bog‘lanishi"],
          ["The field acting on a molecule is larger than the average field", "Lorentz: E_loc = E + P/(3ε₀)", "(ε − 1)/(ε + 2) = nα/3 links macro and micro"],
          ["Поле, действующее на молекулу, больше среднего поля", "Лоренц: E_лок = E + P/(3ε₀)", "(ε − 1)/(ε + 2) = nα/3 связывает макро- и микровеличины"]],
      n: ["Zich muhitda, masalan suyuqlik yoki kristallda, har bir molekula faqat o‘rtacha makroskopik maydon E ni emas, balki qo‘shni qutblangan molekulalar maydonini ham sezadi. Lorens hisobladiki, kubik simmetriyali muhitda molekulaga ta’sir qiluvchi lokal maydon E_lok = E + P/(3ε₀). Bu qo‘shimcha had molekula atrofidagi xayoliy sferik bo‘shliq sirtidagi bog‘langan zaryadlardan keladi. Molekula dipol momenti p = αε₀E_lok, qutblanganlik P = np. Bu tenglamalarni birlashtirib, P ni E orqali ifodalaymiz va ε = 1 + P/(ε₀E) ekanidan Klauzius–Mossotti formulasini olamiz: (ε − 1)/(ε + 2) = nα/3. U makroskopik kattalik ε ni mikroskopik qutblanuvchanlik α bilan bog‘laydi. Siyrak gazda nα ≪ 1 va formula oddiy ε ≈ 1 + nα ko‘rinishga keladi. Grafikda zich muhitda ε nα ga nisbatan tezroq o‘sishi ko‘rinadi; nα/3 → 1 bo‘lganda u cheksizlikka intiladi — bu segnetoelektrik holatga o‘tishning oddiy modeli.",
          "In a dense medium, such as a liquid or a crystal, each molecule feels not only the average macroscopic field E but also the field of its polarised neighbours. Lorentz calculated that in a medium of cubic symmetry the local field acting on a molecule is E_loc = E + P/(3ε₀). The extra term comes from the bound charges on the surface of an imaginary spherical cavity around the molecule. The dipole moment of a molecule is p = αε₀E_loc and the polarisation is P = np. Combining these equations, we express P in terms of E and, using ε = 1 + P/(ε₀E), obtain the Clausius–Mossotti formula: (ε − 1)/(ε + 2) = nα/3. It links the macroscopic quantity ε with the microscopic polarisability α. In a dilute gas nα ≪ 1 and the formula reduces to simply ε ≈ 1 + nα. The graph shows that in a dense medium ε grows faster with nα; as nα/3 → 1 it tends to infinity, a simple model of the transition to the ferroelectric state.",
          "В плотной среде, например в жидкости или кристалле, каждая молекула чувствует не только среднее макроскопическое поле E, но и поле поляризованных соседей. Лоренц вычислил, что в среде с кубической симметрией локальное поле, действующее на молекулу, E_лок = E + P/(3ε₀). Добавочный член обусловлен связанными зарядами на поверхности воображаемой сферической полости вокруг молекулы. Дипольный момент молекулы p = αε₀E_лок, поляризованность P = np. Объединив эти уравнения, выразим P через E и, используя ε = 1 + P/(ε₀E), получим формулу Клаузиуса–Моссотти: (ε − 1)/(ε + 2) = nα/3. Она связывает макроскопическую величину ε с микроскопической поляризуемостью α. В разреженном газе nα ≪ 1, и формула переходит в простое ε ≈ 1 + nα. График показывает, что в плотной среде ε растёт с nα быстрее; при nα/3 → 1 она стремится к бесконечности — простая модель перехода в сегнетоэлектрическое состояние."],
      d: [["law", "Klauzius–Mossotti formulasi: (ε − 1)/(ε + 2) = nα/3.", "Clausius–Mossotti formula: (ε − 1)/(ε + 2) = nα/3.", "Формула Клаузиуса–Моссотти: (ε − 1)/(ε + 2) = nα/3."],
          ["def", "Lokal (ta’sir qiluvchi) maydon — alohida molekula turgan joydagi, qo‘shni molekulalar hissasini ham o‘z ichiga olgan maydon.", "The local (acting) field is the field at the position of a single molecule, including the contribution of its neighbours.", "Локальное (действующее) поле — поле в месте нахождения отдельной молекулы с учётом вклада соседних молекул."]],
      e: [["\\vec E_{loc}=\\vec E+\\dfrac{\\vec P}{3\\varepsilon_0}", "Lorens maydoni", "Lorentz field", "поле Лоренца"],
          ["\\vec P=n\\alpha\\varepsilon_0\\vec E_{loc}\\ \\Rightarrow\\ \\vec P=\\dfrac{n\\alpha\\varepsilon_0}{1-n\\alpha/3}\\,\\vec E", "qutblanganlik", "polarisation", "поляризованность"],
          ["\\dfrac{\\varepsilon-1}{\\varepsilon+2}=\\dfrac{n\\alpha}{3}", "Klauzius–Mossotti", "Clausius–Mossotti", "Клаузиус–Моссотти"]],
      a: "el_cm" }),
    s({ t: ["Segnetoelektriklar", "Ferroelectrics", "Сегнетоэлектрики"],
      p: [["Tashqi maydonsiz ham o‘z-o‘zidan qutblangan sohalar — domenlar", "P(E) bog‘lanish chiziqli emas: gisterezis halqasi", "ε juda katta (10³–10⁴); Pᵣ — qoldiq qutblanish, E_k — koersitiv maydon"],
          ["Spontaneously polarised regions, domains, exist even without a field", "P(E) is non-linear: a hysteresis loop", "ε is very large (10³–10⁴); Pᵣ is the remanent polarisation, E_c the coercive field"],
          ["Самопроизвольно поляризованные области — домены — есть и без поля", "Зависимость P(E) нелинейна: петля гистерезиса", "ε очень велика (10³–10⁴); Pᵣ — остаточная поляризация, E_c — коэрцитивное поле"]],
      n: ["Ba’zi kristallarda — segnet tuzi, bariy titanati BaTiO₃, kaliy digidrofosfat va boshqalarda — ma’lum harorat oralig‘ida tashqi maydonsiz ham o‘z-o‘zidan qutblanish mavjud. Bunday moddalar segnetoelektriklar deyiladi; nomi birinchi o‘rganilgan segnet tuzidan olingan. Kristall o‘z-o‘zidan qutblangan sohalarga — domenlarga bo‘linadi, ularning qutblanish yo‘nalishlari har xil va butun namuna neytral. Tashqi maydon qo‘yilganda maydon bo‘ylab qutblangan domenlar o‘sadi va P keskin ortadi, so‘ng to‘yinadi. Maydon kamaytirilganda P avvalgi yo‘l bilan qaytmaydi: E = 0 da qoldiq qutblanish Pᵣ qoladi va uni yo‘qotish uchun teskari koersitiv maydon E_k kerak. Natijada P(E) bog‘lanish gisterezis halqasini hosil qiladi. Segnetoelektriklarning ε si juda katta, shuning uchun ular kichik o‘lchamli katta sig‘imli kondensatorlarda, shuningdek ikki holatli xotira elementlarida ishlatiladi.",
          "In some crystals, such as Rochelle salt, barium titanate BaTiO₃ and potassium dihydrogen phosphate, there is spontaneous polarisation in a certain temperature range even without an external field. Such substances are called ferroelectrics; the Russian name comes from Rochelle (Seignette) salt, the first one studied. The crystal splits into spontaneously polarised regions, domains, with different directions of polarisation, so the whole sample is neutral. When an external field is applied, the domains polarised along it grow and P rises sharply, then saturates. When the field is reduced P does not retrace its path: at E = 0 a remanent polarisation Pᵣ remains, and a reverse coercive field E_c is needed to remove it. So the P(E) dependence forms a hysteresis loop. Ferroelectrics have very large ε, so they are used in small capacitors of large capacitance, and also in two-state memory elements.",
          "В некоторых кристаллах — сегнетовой соли, титанате бария BaTiO₃, дигидрофосфате калия и других — в определённом интервале температур существует самопроизвольная поляризация и без внешнего поля. Такие вещества называют сегнетоэлектриками, по названию впервые изученной сегнетовой соли. Кристалл разбивается на самопроизвольно поляризованные области — домены — с разными направлениями поляризации, и образец в целом нейтрален. При наложении внешнего поля растут домены, поляризованные вдоль поля, и P резко возрастает, затем насыщается. При уменьшении поля P не возвращается по прежнему пути: при E = 0 остаётся остаточная поляризация Pᵣ, и для её снятия нужно обратное коэрцитивное поле E_c. В результате зависимость P(E) образует петлю гистерезиса. У сегнетоэлектриков очень большая ε, поэтому их используют в малогабаритных конденсаторах большой ёмкости, а также в двухуровневых элементах памяти."],
      d: [["def", "Segnetoelektrik — ma’lum harorat oralig‘ida o‘z-o‘zidan (spontan) qutblanishga ega bo‘lgan va domenlarga bo‘lingan dielektrik.", "A ferroelectric is a dielectric that has spontaneous polarisation in a certain temperature range and is divided into domains.", "Сегнетоэлектрик — диэлектрик, обладающий в определённом интервале температур спонтанной поляризацией и разбитый на домены."],
          ["def", "Dielektrik gisterezis — qutblanganlikning maydonga bog‘liqligi oldingi holatga ham bog‘liq bo‘lishi; P(E) yopiq halqa hosil qiladi.", "Dielectric hysteresis is the dependence of polarisation on the field's history; P(E) forms a closed loop.", "Диэлектрический гистерезис — зависимость поляризации от предыстории поля; P(E) образует замкнутую петлю."]],
      e: [["\\varepsilon\\sim10^{3}\\text{–}10^{4}\\quad (\\text{BaTiO}_3)", "juda katta singdiruvchanlik", "very large permittivity", "очень большая проницаемость"],
          ["E=0:\\ P=P_r;\\qquad P=0:\\ E=-E_c", "qoldiq qutblanish va koersitiv maydon", "remanent polarisation and coercive field", "остаточная поляризация и коэрцитивное поле"]],
      a: "el_ferro" }),
    s({ t: ["Kyuri nuqtasi. Kyuri–Veys qonuni", "The Curie point. The Curie–Weiss law", "Точка Кюри. Закон Кюри–Вейсса"],
      p: [["T > T_K da segnetoelektrik xossalar yo‘qoladi", "Kyuri nuqtasi yaqinida ε keskin ortadi", "ε = C/(T − T_K) — paraelektrik fazada"],
          ["Above T_C ferroelectric properties disappear", "Near the Curie point ε rises sharply", "ε = C/(T − T_C) in the paraelectric phase"],
          ["При T > T_К сегнетоэлектрические свойства исчезают", "Вблизи точки Кюри ε резко возрастает", "ε = C/(T − T_К) — в параэлектрической фазе"]],
      n: ["Segnetoelektrik xossalar faqat ma’lum harorat — Kyuri nuqtasidan pastda kuzatiladi. Harorat Kyuri nuqtasidan oshganda kristall panjara simmetriyasi o‘zgaradi, o‘z-o‘zidan qutblanish va domenlar yo‘qoladi, modda oddiy, paraelektrik holatga o‘tadi. Bu ikkinchi tur fazaviy o‘tish misoli. Bariy titanat uchun Kyuri nuqtasi taxminan 120 °C, segnet tuzi uchun esa ikki nuqta bor: −18 va +24 °C. Kyuri nuqtasi yaqinida dielektrik singdiruvchanlik keskin, o‘nlab ming martagacha ortadi. Paraelektrik fazada uning haroratga bog‘liqligi Kyuri–Veys qonuniga bo‘ysunadi: ε = C/(T − T_K), bu yerda C — Kyuri doimiysi. Bu qonun Klauzius–Mossotti formulasining nα/3 → 1 holiga mos keladi. Grafikda Kyuri nuqtasida ε ning cho‘qqisi ko‘rinadi. Bu hodisa haroratga sezgir datchiklar, termistor turidagi elementlar va infraqizil detektorlarda qo‘llaniladi.",
          "Ferroelectric properties are observed only below a certain temperature, the Curie point. When the temperature rises above it, the symmetry of the crystal lattice changes, the spontaneous polarisation and the domains disappear, and the substance passes into the ordinary, paraelectric state. This is an example of a second-order phase transition. For barium titanate the Curie point is about 120 °C, while Rochelle salt has two points, −18 and +24 °C. Near the Curie point the permittivity rises sharply, up to tens of thousands. In the paraelectric phase its temperature dependence obeys the Curie–Weiss law: ε = C/(T − T_C), where C is the Curie constant. This law corresponds to the case nα/3 → 1 of the Clausius–Mossotti formula. The graph shows the peak of ε at the Curie point. The effect is used in temperature-sensitive sensors, thermistor-type elements and infrared detectors.",
          "Сегнетоэлектрические свойства наблюдаются лишь ниже определённой температуры — точки Кюри. При повышении температуры выше неё меняется симметрия кристаллической решётки, исчезают спонтанная поляризация и домены, вещество переходит в обычное, параэлектрическое состояние. Это пример фазового перехода второго рода. Для титаната бария точка Кюри около 120 °C, у сегнетовой соли две точки: −18 и +24 °C. Вблизи точки Кюри диэлектрическая проницаемость резко возрастает, до десятков тысяч. В параэлектрической фазе её температурная зависимость подчиняется закону Кюри–Вейсса: ε = C/(T − T_К), где C — постоянная Кюри. Этот закон соответствует случаю nα/3 → 1 формулы Клаузиуса–Моссотти. На графике виден пик ε в точке Кюри. Явление используют в термочувствительных датчиках, элементах типа термисторов и инфракрасных детекторах."],
      d: [["def", "Kyuri nuqtasi T_K — segnetoelektrik paraelektrik holatga o‘tadigan harorat.", "The Curie point T_C is the temperature at which a ferroelectric passes into the paraelectric state.", "Точка Кюри T_К — температура, при которой сегнетоэлектрик переходит в параэлектрическое состояние."],
          ["law", "Kyuri–Veys qonuni: T > T_K da ε = C/(T − T_K).", "Curie–Weiss law: for T > T_C, ε = C/(T − T_C).", "Закон Кюри–Вейсса: при T > T_К ε = C/(T − T_К)."]],
      e: [["\\varepsilon=\\dfrac{C}{T-T_K}\\quad (T>T_K)", "Kyuri–Veys qonuni", "Curie–Weiss law", "закон Кюри–Вейсса"],
          ["T_K(\\text{BaTiO}_3)\\approx393\\ \\text{K}", "bariy titanat", "barium titanate", "титанат бария"]],
      a: "el_curie" }),
    s({ t: ["Pyezoelektrik effekt", "The piezoelectric effect", "Пьезоэлектрический эффект"],
      p: [["To‘g‘ri effekt: deformatsiya → kristall sirtida zaryad", "Teskari effekt: maydon → kristall deformatsiyasi", "Kvars rezonatorlari, ultratovush, pyezo-o‘tkazgichlar"],
          ["Direct effect: deformation → charge on the crystal faces", "Converse effect: field → deformation of the crystal", "Quartz resonators, ultrasound, piezo transducers"],
          ["Прямой эффект: деформация → заряд на гранях кристалла", "Обратный эффект: поле → деформация кристалла", "Кварцевые резонаторы, ультразвук, пьезопреобразователи"]],
      n: ["1880 yilda aka-uka Kyurilar kvars kristallini siqqanda uning qarama-qarshi yoqlarida teng va qarama-qarshi zaryadlar paydo bo‘lishini kashf etdi. Bu to‘g‘ri pyezoelektrik effekt: mexanik kuchlanish kristallni qutblaydi, P deformatsiyaga proporsional. Effekt faqat simmetriya markaziga ega bo‘lmagan kristallarda — kvars, turmalin, segnet tuzi, pyezokeramikada — kuzatiladi, chunki faqat ularda deformatsiya musbat va manfiy ionlar markazlarini turlicha siljitadi. Teskari effekt ham mavjud: kristallga elektr maydon qo‘yilsa, u deformatsiyalanadi. Ikki effekt birgalikda pyezoelementni elektr va mexanik tebranishlar o‘zgartirgichiga aylantiradi. Kvars plastinka o‘zining xususiy mexanik chastotasida juda turg‘un tebranadi — shuning uchun kvars rezonatorlari soat va kompyuterlarda chastota etaloni bo‘lib xizmat qiladi. Pyezoelementlar ultratovush generatorlari, mikrofonlar, gaz zajigalkalari va aniq siljituvchi qurilmalarda ham ishlatiladi.",
          "In 1880 the Curie brothers discovered that when a quartz crystal is squeezed, equal and opposite charges appear on its opposite faces. This is the direct piezoelectric effect: mechanical stress polarises the crystal, with P proportional to the deformation. The effect is found only in crystals without a centre of symmetry, such as quartz, tourmaline, Rochelle salt and piezoceramics, because only in them does deformation shift the centres of positive and negative ions differently. There is also a converse effect: if an electric field is applied to the crystal, it deforms. Together the two effects turn a piezo element into a converter between electrical and mechanical oscillations. A quartz plate vibrates very stably at its natural mechanical frequency, which is why quartz resonators serve as frequency standards in watches and computers. Piezo elements are also used in ultrasound generators, microphones, gas lighters and precision positioning devices.",
          "В 1880 году братья Кюри открыли, что при сжатии кристалла кварца на его противоположных гранях появляются равные и противоположные заряды. Это прямой пьезоэлектрический эффект: механическое напряжение поляризует кристалл, P пропорциональна деформации. Эффект наблюдается лишь в кристаллах без центра симметрии — кварце, турмалине, сегнетовой соли, пьезокерамике, — так как только в них деформация по-разному смещает центры положительных и отрицательных ионов. Существует и обратный эффект: если к кристаллу приложить электрическое поле, он деформируется. Вместе два эффекта превращают пьезоэлемент в преобразователь электрических и механических колебаний. Кварцевая пластинка очень стабильно колеблется на своей собственной механической частоте — поэтому кварцевые резонаторы служат эталонами частоты в часах и компьютерах. Пьезоэлементы применяют также в генераторах ультразвука, микрофонах, газовых зажигалках и устройствах точного позиционирования."],
      d: [["def", "Pyezoelektrik effekt — ba’zi kristallarda mexanik deformatsiya natijasida qutblanish paydo bo‘lishi (to‘g‘ri) va elektr maydonda deformatsiya (teskari).", "The piezoelectric effect is the appearance of polarisation in some crystals under mechanical deformation (direct) and their deformation in an electric field (converse).", "Пьезоэлектрический эффект — появление поляризации в некоторых кристаллах при механической деформации (прямой) и их деформация в электрическом поле (обратный)."]],
      e: [["P=d\\,\\sigma_{m}", "to‘g‘ri effekt (d — pyezomodul, σₘ — mexanik kuchlanish)", "direct effect (d is the piezoelectric modulus, σₘ the stress)", "прямой эффект (d — пьезомодуль, σₘ — механическое напряжение)"],
          ["\\dfrac{\\Delta l}{l}=d\\,E", "teskari effekt", "converse effect", "обратный эффект"],
          ["d(\\text{SiO}_2)\\approx2\\cdot10^{-12}\\ \\text{C/N}", "kvars pyezomoduli", "piezoelectric modulus of quartz", "пьезомодуль кварца"]],
      a: "el_piezo" }),
    s({ t: ["Elektretlar va piroelektriklar", "Electrets and pyroelectrics", "Электреты и пироэлектрики"],
      p: [["Elektret — uzoq vaqt qutblangan holda qoluvchi dielektrik", "Kuchli maydonda qizdirib, so‘ng sovitib olinadi", "Piroelektrik — qizdirilganda qutblanishi o‘zgaradigan kristall"],
          ["An electret is a dielectric that stays polarised for a long time", "Made by heating in a strong field and then cooling", "A pyroelectric is a crystal whose polarisation changes on heating"],
          ["Электрет — диэлектрик, долго сохраняющий поляризацию", "Получают нагреванием в сильном поле и последующим охлаждением", "Пироэлектрик — кристалл, поляризация которого меняется при нагреве"]],
      n: ["Ba’zi dielektriklar, masalan smola, mum va ftoroplastlar, qizdirilgan holda kuchli elektr maydonga qo‘yilib, maydonni olib tashlamay sovitilsa, ularning molekulalari tartiblangan holatda «muzlab» qoladi. Bunday dielektrik maydon olingandan keyin ham yillar davomida qutblangan bo‘lib qoladi va o‘z atrofida elektr maydon hosil qiladi — u elektret deyiladi. Elektret doimiy magnitning elektr o‘xshashi. Elektretli mikrofonlar tashqi kuchlanish manbaisiz ishlaydi va zamonaviy telefonlarda keng tarqalgan; elektret filtrlar havodagi chang zarralarini tutadi. Piroelektriklar — turmalin, litiy tantalati kabi kristallar — doimo o‘z-o‘zidan qutblangan, lekin bu qutblanish odatda sirtga yopishgan ionlar bilan kompensatsiyalanadi. Harorat o‘zgarganda qutblanish o‘zgaradi va sirtda zaryad paydo bo‘ladi. Bu xossa harakat va olov datchiklari hamda tungi ko‘rish asboblaridagi infraqizil detektorlarda ishlatiladi.",
          "If certain dielectrics, such as resins, waxes and fluoroplastics, are heated, placed in a strong electric field and cooled without removing the field, their molecules are “frozen” in the ordered state. Such a dielectric stays polarised for years after the field is removed and creates an electric field around it; it is called an electret. An electret is the electrical analogue of a permanent magnet. Electret microphones work without an external voltage source and are common in modern phones; electret filters trap dust particles from the air. Pyroelectrics, crystals such as tourmaline and lithium tantalate, are always spontaneously polarised, but this polarisation is usually compensated by ions stuck to the surface. When the temperature changes, the polarisation changes and charge appears on the surface. This property is used in motion and fire sensors and in infrared detectors of night-vision devices.",
          "Если некоторые диэлектрики — смолы, воски, фторопласты — нагреть, поместить в сильное электрическое поле и охладить, не снимая поля, их молекулы «замораживаются» в упорядоченном состоянии. Такой диэлектрик годами остаётся поляризованным после снятия поля и создаёт вокруг себя электрическое поле; его называют электретом. Электрет — электрический аналог постоянного магнита. Электретные микрофоны работают без внешнего источника напряжения и широко распространены в современных телефонах; электретные фильтры улавливают пыль из воздуха. Пироэлектрики — кристаллы вроде турмалина и танталата лития — всегда спонтанно поляризованы, но эта поляризация обычно скомпенсирована ионами, осевшими на поверхность. При изменении температуры поляризация меняется, и на поверхности появляется заряд. Это свойство используют в датчиках движения и огня и в инфракрасных детекторах приборов ночного видения."],
      d: [["def", "Elektret — tashqi maydon olingandan keyin ham uzoq vaqt qutblangan holda qoladigan dielektrik.", "An electret is a dielectric that stays polarised for a long time after the external field is removed.", "Электрет — диэлектрик, длительно сохраняющий поляризацию после снятия внешнего поля."],
          ["def", "Piroelektrik effekt — harorat o‘zgarganda kristallning o‘z-o‘zidan qutblanishi o‘zgarishi va sirtda zaryad paydo bo‘lishi.", "The pyroelectric effect is the change of a crystal's spontaneous polarisation, and appearance of surface charge, when its temperature changes.", "Пироэлектрический эффект — изменение спонтанной поляризации кристалла и появление поверхностного заряда при изменении температуры."]],
      e: [["\\Delta P=\\gamma_{p}\\,\\Delta T", "piroelektrik effekt (γₚ — piroelektrik koeffitsiyent)", "pyroelectric effect (γₚ is the pyroelectric coefficient)", "пироэлектрический эффект (γₚ — пироэлектрический коэффициент)"],
          ["\\vec P_{e}\\ne0\\ \\ (\\vec E_0=0)", "elektretda tashqi maydonsiz qutblanish", "polarisation of an electret without an external field", "поляризация электрета без внешнего поля"]],
      a: "el_electret" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["Chegarada: D₁ₙ = D₂ₙ, E₁τ = E₂τ; tg α₁/tg α₂ = ε₁/ε₂", "Dielektrik shar: E = 3E₀/(ε + 2); Klauzius–Mossotti: (ε − 1)/(ε + 2) = nα/3", "Segnetoelektriklar (gisterezis, Kyuri nuqtasi), pyezoeffekt, elektretlar"],
          ["At a boundary: D₁ₙ = D₂ₙ, E₁τ = E₂τ; tan α₁/tan α₂ = ε₁/ε₂", "Dielectric sphere: E = 3E₀/(ε + 2); Clausius–Mossotti: (ε − 1)/(ε + 2) = nα/3", "Ferroelectrics (hysteresis, Curie point), piezoelectricity, electrets"],
          ["На границе: D₁ₙ = D₂ₙ, E₁τ = E₂τ; tg α₁/tg α₂ = ε₁/ε₂", "Диэлектрический шар: E = 3E₀/(ε + 2); Клаузиус–Моссотти: (ε − 1)/(ε + 2) = nα/3", "Сегнетоэлектрики (гистерезис, точка Кюри), пьезоэффект, электреты"]],
      n: ["Xulosa qilamiz. Ikki dielektrik chegarasida D ning normal va E ning urinma tashkil etuvchilari uzluksiz, shuning uchun kuch chiziqlari tangenslar qonuni bo‘yicha sinadi. Bir jinsli maydondagi dielektrik shar bir tekis qutblanadi; lokal maydon tushunchasi orqali makroskopik ε va mikroskopik α ni bog‘lovchi Klauzius–Mossotti formulasini oldik. Segnetoelektriklar domenlarga bo‘lingan, o‘z-o‘zidan qutblangan, gisterezisga va juda katta ε ga ega; Kyuri nuqtasidan yuqorida ular paraelektrikka aylanadi va Kyuri–Veys qonuniga bo‘ysunadi. Pyezoelektrik kristallar mexanik va elektr energiyani o‘zaro o‘zgartiradi, elektretlar esa doimiy qutblanishni saqlaydi. Nazorat savollari: kuch chiziqlari katta ε li muhitga o‘tganda qanday sinadi? Nima uchun pyezoeffekt simmetriya markazi bor kristallarda bo‘lmaydi? Kyuri nuqtasida ε ga nima bo‘ladi? Keyingi ma’ruzada elektr maydon energiyasini o‘rganamiz.",
          "To sum up. At the boundary of two dielectrics the normal component of D and the tangential component of E are continuous, so field lines are refracted by the law of tangents. A dielectric sphere in a uniform field is polarised uniformly; using the idea of the local field we obtained the Clausius–Mossotti formula linking the macroscopic ε with the microscopic α. Ferroelectrics are divided into domains, spontaneously polarised, and have hysteresis and very large ε; above the Curie point they become paraelectric and obey the Curie–Weiss law. Piezoelectric crystals convert mechanical and electrical energy into each other, while electrets keep a permanent polarisation. Review questions: how are field lines refracted on entering a medium of larger ε? Why is there no piezoelectric effect in crystals with a centre of symmetry? What happens to ε at the Curie point? In the next lecture we study the energy of the electric field.",
          "Подведём итоги. На границе двух диэлектриков непрерывны нормальная составляющая D и касательная составляющая E, поэтому силовые линии преломляются по закону тангенсов. Диэлектрический шар в однородном поле поляризуется однородно; через понятие локального поля мы получили формулу Клаузиуса–Моссотти, связывающую макроскопическую ε и микроскопическую α. Сегнетоэлектрики разбиты на домены, спонтанно поляризованы, обладают гистерезисом и очень большой ε; выше точки Кюри они становятся параэлектриками и подчиняются закону Кюри–Вейсса. Пьезоэлектрические кристаллы взаимно преобразуют механическую и электрическую энергию, а электреты сохраняют постоянную поляризацию. Контрольные вопросы: как преломляются силовые линии при переходе в среду с большей ε? Почему пьезоэффекта нет в кристаллах с центром симметрии? Что происходит с ε в точке Кюри? На следующей лекции изучим энергию электрического поля."],
      d: [["note", "Asosiy formulalar: D₁ₙ = D₂ₙ; E₁τ = E₂τ; tg α₁/tg α₂ = ε₁/ε₂; (ε − 1)/(ε + 2) = nα/3; ε = C/(T − T_K).", "Key formulas: D₁ₙ = D₂ₙ; E₁τ = E₂τ; tan α₁/tan α₂ = ε₁/ε₂; (ε − 1)/(ε + 2) = nα/3; ε = C/(T − T_C).", "Основные формулы: D₁ₙ = D₂ₙ; E₁τ = E₂τ; tg α₁/tg α₂ = ε₁/ε₂; (ε − 1)/(ε + 2) = nα/3; ε = C/(T − T_К)."]],
      e: [["D_{1n}=D_{2n},\\quad E_{1\\tau}=E_{2\\tau}", "chegaraviy shartlar", "boundary conditions", "граничные условия"],
          ["\\dfrac{\\varepsilon-1}{\\varepsilon+2}=\\dfrac{n\\alpha}{3},\\qquad \\varepsilon=\\dfrac{C}{T-T_K}", "Klauzius–Mossotti va Kyuri–Veys", "Clausius–Mossotti and Curie–Weiss", "Клаузиус–Моссотти и Кюри–Вейсс"]],
      a: "el_ferro" }),
  ]);
})(window.ELM);
