/* Elektr va magnetizm — 1–2-ma'ruzalar: zaryad, Kulon qonuni, elektr maydon */
(function (E) {
  const s = E.s;
  const A = window.ANIMS = window.ANIMS || {};
  const { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, rnd, chg, field, flines, equip, dot } = E.draw;

  /* ---------- 1-ma'ruza chizmalari ---------- */
  A.el_rub = (g, t, C) => {
    panel(g, C);
    const ph = cyc(t, 6), sh = Math.sin(t * 6) * 18 * (ph < 0.45 ? 1 : 0);
    /* ebonit tayoqcha va mo‘yna */
    g.fillStyle = "#3a3a44"; APP.draw.rrect(g, 70, 120, 240, 26, 13); g.fill();
    g.fillStyle = "#b98b55"; APP.draw.rrect(g, 150 + sh, 104, 90, 58, 18); g.fill();
    tx(g, "ebonit", 80, 112, { size: 13, weight: 700 }); tx(g, "mo‘yna", 170 + sh, 98, { size: 13, weight: 700 });
    const n = Math.min(10, Math.floor(ph / 0.45 * 10));
    for (let k = 0; k < n; k++) chg(g, 84 + k * 22, 133, -1, 7);
    /* shisha tayoqcha va ipak */
    g.fillStyle = "rgba(150,200,230,.8)"; APP.draw.rrect(g, 70, 250, 240, 26, 13); g.fill();
    g.fillStyle = "#e8e0f0"; APP.draw.rrect(g, 150 - sh, 234, 90, 58, 18); g.fill();
    tx(g, "shisha", 80, 242, { size: 13, weight: 700 }); tx(g, "ipak", 180 - sh, 228, { size: 13, weight: 700 });
    for (let k = 0; k < n; k++) chg(g, 84 + k * 22, 263, 1, 7);
    /* ikki tayoqcha o‘zaro ta’siri */
    if (ph > 0.5) {
      const d = 18 * Math.min(1, (ph - 0.5) / 0.3);
      chg(g, 430, 200 - d, -1, 16); chg(g, 430, 240 + d, 1, 16);
      arr(g, 430, 222, 430, 214 - d, C.signal, 2); arr(g, 430, 218, 430, 226 + d, C.signal, 2);
      tx(g, "tortishadi", 460, 224, { size: 14, weight: 700, color: C.signal });
    }
    tx(g, "q₁ + q₂ = 0", 330, 360, { size: 18, weight: 700, fam: "mono", color: C.accent });
  };

  A.el_millikan = (g, t, C) => {
    panel(g, C);
    /* plastinkalar */
    g.fillStyle = C.metal; g.fillRect(90, 80, 300, 10); g.fillRect(90, 330, 300, 10);
    tx(g, "+", 100, 74, { size: 18, weight: 700, color: "#d8453b" }); tx(g, "−", 100, 360, { size: 18, weight: 700, color: "#2f6fd6" });
    for (let x = 110; x < 380; x += 40) arr(g, x, 100, x, 320, "rgba(120,140,180,.35)", 1.2);
    const y = 205 + 70 * Math.sin(t * 0.9);
    dot(g, 240, y, "#e0a020", 9);
    arr(g, 240, y - 10, 240, y - 60, C.signal, 2.4); tx(g, "qE", 250, y - 48, { size: 15, weight: 700, color: C.signal });
    arr(g, 240, y + 10, 240, y + 60, C.accent, 2.4); tx(g, "mg", 250, y + 56, { size: 15, weight: 700, color: C.accent });
    tx(g, "q = n·e", 420, 150, { size: 20, weight: 700, fam: "mono" });
    tx(g, "e = 1,602·10⁻¹⁹ C", 410, 190, { size: 14, weight: 700, fam: "mono", color: C.accent });
    /* zaryadlar «zinapoyasi» */
    for (let n = 1; n <= 5; n++) { g.fillStyle = C.accentSoft || "rgba(60,120,220,.25)"; g.fillRect(420 + (n - 1) * 22, 340 - n * 22, 18, n * 22); }
    tx(g, "1e … 5e", 430, 362, { size: 13, weight: 700 });
  };

  A.el_conserve = (g, t, C) => {
    panel(g, C);
    const ph = cyc(t, 5);
    /* ikki shar: elektronlar biridan ikkinchisiga o‘tadi */
    g.strokeStyle = C.ink; g.lineWidth = 2; g.fillStyle = C.surface;
    [[160, 200], [400, 200]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 70, 0, TAU); g.fill(); g.stroke(); });
    const moved = Math.floor(Math.min(1, ph / 0.7) * 6);
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * TAU, inA = k >= moved;
      if (inA) chg(g, 160 + 40 * Math.cos(a), 200 + 40 * Math.sin(a), -1, 9);
      else chg(g, 400 + 40 * Math.cos(a), 200 + 40 * Math.sin(a), -1, 9);
    }
    for (let k = 0; k < moved; k++) chg(g, 160 + 40 * Math.cos(k / 6 * TAU + 0.5), 200 + 40 * Math.sin(k / 6 * TAU + 0.5), 1, 9);
    if (ph < 0.7) { const s = (ph / 0.7 * 6) % 1; dot(g, 230 + s * 100, 200, "#2f6fd6", 5); }
    tx(g, "q(A) = +" + moved + "e", 110, 310, { size: 16, weight: 700, fam: "mono" });
    tx(g, "q(B) = −" + moved + "e", 350, 310, { size: 16, weight: 700, fam: "mono" });
    tx(g, "Σq = const", 210, 360, { size: 22, weight: 700, fam: "mono", color: C.accent });
  };

  A.el_electroscope = (g, t, C) => {
    panel(g, C);
    const ph = cyc(t, 6), near = ph < 0.5 ? ph / 0.5 : 1 - (ph - 0.5) / 0.5, ang = 0.08 + 0.45 * near;
    /* idish */
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(190, 170, 180, 190);
    line(g, [[280, 110], [280, 250]], C.ink, 3); g.fillStyle = C.metal; g.beginPath(); g.arc(280, 100, 16, 0, TAU); g.fill();
    /* barglar */
    g.save(); g.translate(280, 250); g.fillStyle = "#e0b040";
    [-1, 1].forEach((s) => { g.save(); g.rotate(s * ang); g.fillRect(-3, 0, 6, 80); g.restore(); }); g.restore();
    /* zaryadlangan tayoqcha yaqinlashadi */
    const rx = 420 - 220 * near; g.fillStyle = "#3a3a44"; APP.draw.rrect(g, rx, 40, 150, 20, 10); g.fill();
    for (let k = 0; k < 5; k++) chg(g, rx + 14 + k * 28, 50, -1, 7);
    /* induksiyalangan zaryadlar */
    if (near > 0.2) { chg(g, 270, 92, 1, 6); chg(g, 290, 92, 1, 6); chg(g, 262, 318, -1, 6); chg(g, 298, 318, -1, 6); }
    tx(g, "ta’sir orqali elektrlanish", 170, 390, { size: 14, weight: 700 });
  };

  A.el_coulomb = (g, t, C) => {
    panel(g, C);
    const r = 120 + 80 * Math.sin(t * 0.7), x1 = 280 - r / 2 - 40, x2 = 280 + r / 2 + 40, y = 170;
    chg(g, x1, y, 1, 18, "q₁"); chg(g, x2, y, 1, 18, "q₂");
    const F = 2.2e6 / ((x2 - x1) * (x2 - x1)), L = Math.min(110, F);
    arr(g, x1 - 20, y, x1 - 20 - L, y, C.signal, 3); arr(g, x2 + 20, y, x2 + 20 + L, y, C.signal, 3);
    line(g, [[x1, y + 34], [x2, y + 34]], C.muted, 1.2, [5, 4]); tx(g, "r", (x1 + x2) / 2, y + 52, { size: 16, weight: 700, align: "center" });
    /* F(r) grafigi */
    const ox = 90, oy = 380, gw = 380, gh = 120; axes(g, C, ox, oy, gw, gh, "r", "F");
    const pts = []; for (let i = 0; i <= 80; i++) { const rr = 0.25 + i / 80 * 2.75; pts.push([ox + (rr - 0.25) / 2.75 * gw, oy - Math.min(gh, gh * 0.12 / (rr * rr))]); }
    line(g, pts, C.accent, 2.4);
    const rr = (x2 - x1 - 80) / 160 * 1.2 + 0.4; dot(g, ox + (rr - 0.25) / 2.75 * gw, oy - Math.min(gh, gh * 0.12 / (rr * rr)), C.signal, 5);
    tx(g, "F ∝ 1/r²", 380, 290, { size: 18, weight: 700, fam: "mono", color: C.accent });
  };

  A.el_torsion = (g, t, C) => {
    panel(g, C);
    const ang = 0.35 * Math.sin(t * 0.8) * Math.exp(-0.05 * (t % 20)) + 0.25;
    line(g, [[280, 40], [280, 190]], C.ink, 1.4); tx(g, "ip", 288, 70, { size: 13, weight: 700 });
    g.strokeStyle = C.muted; g.lineWidth = 1; g.beginPath(); g.ellipse(280, 200, 170, 60, 0, 0, TAU); g.stroke();
    const ex = Math.cos(ang) * 150, ey = Math.sin(ang) * 50;
    line(g, [[280 - ex, 200 - ey], [280 + ex, 200 + ey]], C.ink, 3);
    chg(g, 280 + ex, 200 + ey, 1, 12); g.fillStyle = C.metal; g.beginPath(); g.arc(280 - ex, 200 - ey, 10, 0, TAU); g.fill();
    chg(g, 280 + 150 * Math.cos(0.05), 200 + 50 * Math.sin(0.05) + 0, 1, 12);
    tx(g, "qo‘zg‘almas shar", 330, 260, { size: 13, weight: 700 });
    tx(g, "M = Dφ = F·l", 60, 330, { size: 18, weight: 700, fam: "mono", color: C.accent });
    tx(g, "φ ∝ 1/r²", 60, 365, { size: 18, weight: 700, fam: "mono", color: C.signal });
    tx(g, "Kulon, 1785", 400, 360, { size: 15, weight: 700 });
  };

  A.el_compare = (g, t, C) => {
    panel(g, C);
    chg(g, 140, 140, 1, 16, "p"); chg(g, 420, 140, 1, 16, "p");
    const p = 0.5 + 0.5 * Math.sin(t * 2);
    arr(g, 160, 140, 160 + 90 + 20 * p, 140, C.signal, 3); arr(g, 400, 140, 400 - 90 - 20 * p, 140, C.signal, 3);
    tx(g, "F(e)", 250, 128, { size: 15, weight: 700, color: C.signal });
    /* logarifmik shkala */
    const ox = 80, oy = 330; line(g, [[ox, oy], [500, oy]], C.ink, 1.6);
    for (let k = 0; k <= 40; k += 5) { const x = ox + k / 40 * 420; line(g, [[x, oy - 6], [x, oy + 6]], C.ink, 1.4); tx(g, "10^" + k, x, oy + 24, { size: 11, align: "center" }); }
    g.fillStyle = C.signal; g.fillRect(ox, oy - 40, 420 * 36 / 40, 16); g.fillStyle = C.accent; g.fillRect(ox, oy - 18, 3, 12);
    tx(g, "F(e) / F(g) ≈ 1,2·10³⁶", 180, 260, { size: 18, weight: 700, fam: "mono" });
  };

  A.el_superpos = (g, t, C) => {
    panel(g, C);
    const qs = [[150, 300, 1], [410, 300, -1], [280, 90 + 20 * Math.sin(t)]];
    const q0 = [280, 220];
    chg(g, 150, 300, 1, 16, "q₁"); chg(g, 410, 300, -1, 16, "q₂"); chg(g, qs[2][0], qs[2][1], 1, 16, "q₃");
    let fx = 0, fy = 0; const sc = 1.1e6;
    [[150, 300, 1], [410, 300, -1], [qs[2][0], qs[2][1], 1]].forEach((c, i) => {
      const dx = q0[0] - c[0], dy = q0[1] - c[1], r = Math.hypot(dx, dy), f = Math.max(-110, Math.min(110, c[2] * sc / (r * r))), ux = dx / r * f, uy = dy / r * f;
      arr(g, q0[0], q0[1], q0[0] + ux, q0[1] + uy, C.muted, 2); fx += ux; fy += uy;
      tx(g, "F" + "₁₂₃"[i], q0[0] + ux + 6, q0[1] + uy, { size: 13, weight: 700, color: C.muted });
    });
    arr(g, q0[0], q0[1], q0[0] + fx, q0[1] + fy, C.signal, 3.2);
    tx(g, "F = ΣFᵢ", q0[0] + fx + 8, q0[1] + fy + 16, { size: 16, weight: 700, color: C.signal });
    chg(g, q0[0], q0[1], 1, 10, "q₀");
  };

  A.el_equil = (g, t, C) => {
    panel(g, C);
    const ox = 80, L = 400, y = 200, x3 = ox + L / 3;
    chg(g, ox, y, 1, 16, "q"); chg(g, ox + L, y, 1, 16, "4q");
    const wob = 14 * Math.sin(t * 2) * Math.exp(-((t % 8) * 0.4));
    chg(g, x3 + wob, y, -1, 11, "q₃");
    line(g, [[ox, y + 40], [x3, y + 40]], C.muted, 1.2, [4, 4]); line(g, [[x3, y + 40], [ox + L, y + 40]], C.muted, 1.2, [4, 4]);
    tx(g, "x = L/3", (ox + x3) / 2, y + 60, { size: 14, weight: 700, align: "center" }); tx(g, "2L/3", (x3 + ox + L) / 2, y + 60, { size: 14, weight: 700, align: "center" });
    arr(g, x3 + wob, y - 24, x3 + wob - 50, y - 24, C.signal, 2.4); arr(g, x3 + wob, y - 24, x3 + wob + 50, y - 24, C.signal, 2.4);
    tx(g, "kq/x² = 4kq/(L−x)²", 140, 320, { size: 17, weight: 700, fam: "mono", color: C.accent });
  };

  /* ---------- 2-ma'ruza chizmalari ---------- */
  A.el_fieldidea = (g, t, C) => {
    panel(g, C);
    const qs = [[160, 210, 1]];
    flines(g, qs, C.accent, { n: 16 }); chg(g, 160, 210, 1, 20, "q");
    const a = t * 0.5, px = 160 + 190 * Math.cos(a), py = 210 + 140 * Math.sin(a);
    const f = field(qs, px, py), m = Math.hypot(f[0], f[1]);
    arr(g, px, py, px + f[0] / m * 60, py + f[1] / m * 60, C.signal, 2.6); chg(g, px, py, 1, 8);
    tx(g, "E = F/q₀", 390, 60, { size: 20, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_pointE = (g, t, C) => {
    panel(g, C);
    const q = Math.sin(t * 0.6) > 0 ? 1 : -1, qs = [[280, 210, q]];
    for (let x = 50; x <= 510; x += 46) for (let y = 50; y <= 380; y += 46) {
      const dx = x - 280, dy = y - 210, r = Math.hypot(dx, dy); if (r < 40) continue;
      const L = Math.min(34, 2.4e5 / (r * r)); arr(g, x, y, x + q * dx / r * L, y + q * dy / r * L, C.accent, 1.6);
    }
    chg(g, 280, 210, q, 20, q > 0 ? "+q" : "−q");
    tx(g, "E = kq/r²", 400, 395, { size: 17, weight: 700, fam: "mono", color: C.signal });
  };

  A.el_lines = (g, t, C) => {
    panel(g, C);
    flines(g, [[150, 210, 1]], C.accent, { n: 12, box: [24, 24, 276, 396] });
    flines(g, [[410, 210, -1]], C.accent, { n: 12, box: [284, 24, 536, 396], fromNeg: true });
    line(g, [[280, 30], [280, 390]], C.line, 1);
    chg(g, 150, 210, 1, 18, "+q"); chg(g, 410, 210, -1, 18, "−q");
    const k = Math.floor(t * 2) % 12, a = (k + 0.5) / 12 * TAU, s = cyc(t, 0.5);
    dot(g, 150 + (30 + 90 * s) * Math.cos(a), 210 + (30 + 90 * s) * Math.sin(a), C.signal, 5);
  };

  A.el_twoq = (g, t, C) => {
    panel(g, C);
    const same = Math.floor(t / 6) % 2 === 0, qs = [[190, 210, 1], [370, 210, same ? 1 : -1]];
    flines(g, qs, C.accent, { n: 14 });
    chg(g, 190, 210, 1, 18); chg(g, 370, 210, qs[1][2], 18);
    tx(g, same ? "bir xil ishorali" : "har xil ishorali", 200, 50, { size: 16, weight: 700, color: C.signal });
    tx(g, "E = E₁ + E₂", 380, 395, { size: 16, weight: 700, fam: "mono" });
  };

  A.el_dipole = (g, t, C) => {
    panel(g, C);
    const qs = [[250, 210, 1], [310, 210, -1]];
    flines(g, qs, C.accent, { n: 16 });
    chg(g, 250, 210, 1, 14); chg(g, 310, 210, -1, 14);
    arr(g, 305, 240, 255, 240, C.signal, 2.4); tx(g, "p = ql", 262, 262, { size: 14, weight: 700, color: C.signal });
    const x = 420 + 60 * Math.sin(t * 0.8), f = field(qs, x, 210), m = Math.hypot(f[0], f[1]);
    dot(g, x, 210, C.signal, 5); arr(g, x, 210, x + f[0] / m * 40, 210, C.signal, 2.4);
    tx(g, "E∥ = 2kp/r³", 380, 380, { size: 16, weight: 700, fam: "mono", color: C.accent });
    tx(g, "E⊥ = kp/r³", 380, 404, { size: 16, weight: 700, fam: "mono", color: C.accent });
  };

  A.el_dipoleTorque = (g, t, C) => {
    panel(g, C);
    for (let y = 50; y <= 370; y += 40) arr(g, 40, y, 520, y, "rgba(110,140,200,.45)", 1.4);
    tx(g, "E", 500, 40, { size: 16, weight: 700 });
    const th = 1.2 * Math.cos(t * 1.1) * Math.exp(-0.08 * (t % 25)), l = 80;
    const px = 280 + l * Math.cos(th), py = 210 - l * Math.sin(th), nx = 280 - l * Math.cos(th), ny = 210 + l * Math.sin(th);
    line(g, [[nx, ny], [px, py]], C.ink, 3); chg(g, px, py, 1, 14); chg(g, nx, ny, -1, 14);
    arr(g, px, py, px + 60, py, C.signal, 2.4); arr(g, nx, ny, nx - 60, ny, C.signal, 2.4);
    tx(g, "M = p×E", 60, 395, { size: 17, weight: 700, fam: "mono", color: C.accent });
    tx(g, "W = −pE cos θ", 300, 395, { size: 17, weight: 700, fam: "mono", color: C.accent });
  };

  A.el_ring = (g, t, C) => {
    panel(g, C);
    g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.ellipse(140, 210, 30, 110, 0, 0, TAU); g.stroke();
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; chg(g, 140 + 30 * Math.cos(a), 210 + 110 * Math.sin(a), 1, 6); }
    line(g, [[60, 210], [520, 210]], C.muted, 1.2, [5, 4]);
    const x = 260 + 160 * cyc(t, 6), a = t * 1.3, ry = 210 + 110 * Math.sin(a), rx = 140 + 30 * Math.cos(a);
    line(g, [[rx, ry], [x, 210]], C.muted, 1.2); dot(g, rx, ry, C.signal, 4);
    const ex = x - 140, Ex = 9e5 * ex / Math.pow(ex * ex + 110 * 110, 1.5);
    arr(g, x, 210, x + Ex * 2.5, 210, C.signal, 3); dot(g, x, 210, C.signal, 5);
    /* E(x) grafigi */
    const ox = 260, oy = 380, gw = 240, gh = 110; axes(g, C, ox, oy, gw, gh, "x", "E");
    const pts = []; for (let i = 0; i <= 60; i++) { const xx = i / 60 * 400; pts.push([ox + i / 60 * gw, oy - gh * 2.6 * 110 * 110 * xx / Math.pow(xx * xx + 110 * 110, 1.5)]); }
    line(g, pts, C.accent, 2.2);
    tx(g, "x(max) = R/√2", 360, 268, { size: 14, weight: 700, fam: "mono" });
  };

  A.el_rod = (g, t, C) => {
    panel(g, C);
    line(g, [[280, 30], [280, 390]], C.ink, 4);
    for (let y = 40; y <= 380; y += 24) chg(g, 280, y, 1, 6);
    const P = [440, 210]; dot(g, P[0], P[1], C.signal, 6); tx(g, "P", P[0] + 8, P[1] - 8, { size: 15, weight: 700 });
    const y0 = 210 + 160 * Math.sin(t * 0.8);
    line(g, [[280, y0], P], C.muted, 1.2, [4, 4]);
    const dx = P[0] - 280, dy = P[1] - y0, r = Math.hypot(dx, dy);
    arr(g, P[0], P[1], P[0] + dx / r * 50, P[1] + dy / r * 50, C.accent, 2);
    arr(g, P[0], P[1], P[0] + 80, P[1], C.signal, 3);
    tx(g, "dE", P[0] + dx / r * 50 + 6, P[1] + dy / r * 50, { size: 13, weight: 700, color: C.accent });
    tx(g, "E = 2kλ/r", 360, 380, { size: 18, weight: 700, fam: "mono", color: C.signal });
    line(g, [[280, 240], [440, 240]], C.muted, 1, [3, 3]); tx(g, "r", 360, 258, { size: 15, weight: 700 });
  };

  /* =============== 1-ma'ruza =============== */
  E.lec("L01", ["Elektr zaryadi. Kulon qonuni", "Electric charge. Coulomb's law", "Электрический заряд. Закон Кулона"], [
    s({ t: ["Elektromagnit o‘zaro ta’sir", "The electromagnetic interaction", "Электромагнитное взаимодействие"],
      p: [["To‘rt fundamental o‘zaro ta’sirdan biri", "Atom, molekula, qattiq jism tuzilishini belgilaydi", "Ishqalanish, elastiklik, kimyoviy bog‘lanish — elektr tabiatli"],
          ["One of the four fundamental interactions", "Determines the structure of atoms, molecules and solids", "Friction, elasticity and chemical bonding are electrical in nature"],
          ["Одно из четырёх фундаментальных взаимодействий", "Определяет строение атомов, молекул и твёрдых тел", "Трение, упругость, химическая связь имеют электрическую природу"]],
      n: ["Tabiatda to‘rtta fundamental o‘zaro ta’sir bor: gravitatsion, elektromagnit, kuchli va kuchsiz. Kundalik hayotda biz uchratadigan kuchlarning deyarli hammasi, gravitatsiyadan tashqari, elektromagnit tabiatga ega. Ishqalanish, elastiklik kuchi, ipning taranglik kuchi, kimyoviy bog‘lanish va hatto qo‘limizni stolga qo‘yganimizda sezadigan tayanch reaksiyasi ham atom va molekulalar elektron qobiqlarining o‘zaro itarishishidan kelib chiqadi. «Elektr va magnetizm» fani shu o‘zaro ta’sirni o‘rganadi: avval qo‘zg‘almas zaryadlar — elektrostatika, so‘ng toklar va magnit maydon, oxirida esa o‘zgaruvchan maydonlar va elektromagnit to‘lqinlar.",
          "Nature has four fundamental interactions: gravitational, electromagnetic, strong and weak. Almost all the forces we meet in daily life, apart from gravity, are electromagnetic. Friction, elastic forces, the tension in a string, chemical bonds and even the support force we feel when we rest a hand on a table come from the mutual repulsion of the electron shells of atoms and molecules. The course “Electricity and magnetism” studies this interaction: first charges at rest, which is electrostatics, then currents and the magnetic field, and finally changing fields and electromagnetic waves.",
          "В природе четыре фундаментальных взаимодействия: гравитационное, электромагнитное, сильное и слабое. Почти все силы, которые мы встречаем в повседневной жизни, кроме тяготения, имеют электромагнитную природу. Трение, сила упругости, натяжение нити, химическая связь и даже сила реакции опоры, которую мы чувствуем, положив руку на стол, возникают из-за взаимного отталкивания электронных оболочек атомов и молекул. Курс «Электричество и магнетизм» изучает это взаимодействие: сначала неподвижные заряды — электростатику, затем токи и магнитное поле, а в конце переменные поля и электромагнитные волны."],
      d: [["def", "Elektrostatika — qo‘zg‘almas elektr zaryadlarining o‘zaro ta’sirini va ular hosil qiladigan maydonni o‘rganadigan bo‘lim.", "Electrostatics is the branch that studies the interaction of charges at rest and the field they create.", "Электростатика — раздел, изучающий взаимодействие неподвижных зарядов и создаваемое ими поле."]],
      e: [["F_{e}\\gg F_{g}", "atom ichida elektr kuchi gravitatsion kuchdan juda katta", "inside an atom the electric force far exceeds gravity", "в атоме электрическая сила намного больше гравитационной"]],
      a: "el_rub" }),
    s({ t: ["Elektr zaryadi va uning xossalari", "Electric charge and its properties", "Электрический заряд и его свойства"],
      p: [["Ikki xil zaryad: musbat va manfiy", "Bir xil ishoralilar itarishadi, har xillar tortishadi", "Zaryad diskret: q = ne, e = 1,602·10⁻¹⁹ C"],
          ["Two kinds of charge: positive and negative", "Like charges repel, unlike charges attract", "Charge is discrete: q = ne, e = 1.602·10⁻¹⁹ C"],
          ["Два вида зарядов: положительные и отрицательные", "Одноимённые отталкиваются, разноимённые притягиваются", "Заряд дискретен: q = ne, e = 1,602·10⁻¹⁹ Кл"]],
      n: ["Elektr zaryadi — jismning elektromagnit o‘zaro ta’sirda qatnashish qobiliyatini tavsiflovchi fizik kattalik. Tajriba zaryadning ikki turi borligini ko‘rsatadi: shoyiga ishqalangan shishada hosil bo‘ladigani musbat, mo‘ynaga ishqalangan ebonitdagisi esa manfiy deb kelishilgan. Bir xil ishorali zaryadlar itarishadi, har xil ishoralilar tortishadi. Milliken moy tomchilari tajribasida tomchilar zaryadi har doim bir eng kichik qiymatning butun karralisi bo‘lishini aniqladi. Bu elementar zaryad e = 1,602·10⁻¹⁹ kulon bo‘lib, elektronning zaryadi −e, protonniki +e ga teng. Demak, zaryad uzluksiz emas, diskret, ya’ni kvantlangan kattalik. Makroskopik jismlarda e juda kichik bo‘lgani uchun zaryadni amalda uzluksiz deb hisoblash mumkin.",
          "Electric charge is the physical quantity that describes a body's ability to take part in the electromagnetic interaction. Experiment shows two kinds of charge: by convention the charge on glass rubbed with silk is positive and the charge on ebonite rubbed with fur is negative. Like charges repel and unlike charges attract. In his oil-drop experiment Millikan found that the charge of a drop is always a whole multiple of one smallest value. This elementary charge is e = 1.602·10⁻¹⁹ coulomb; the electron carries −e and the proton +e. So charge is not continuous but discrete, or quantised. In macroscopic bodies e is so small that charge can be treated as continuous in practice.",
          "Электрический заряд — физическая величина, характеризующая способность тела участвовать в электромагнитном взаимодействии. Опыт показывает, что зарядов два вида: заряд стекла, потёртого о шёлк, условились считать положительным, а эбонита, потёртого о мех, — отрицательным. Одноимённые заряды отталкиваются, разноимённые притягиваются. В опыте с каплями масла Милликен установил, что заряд капли всегда кратен одному наименьшему значению. Этот элементарный заряд e = 1,602·10⁻¹⁹ кулона; электрон несёт заряд −e, протон +e. Значит, заряд не непрерывен, а дискретен, то есть квантуется. В макроскопических телах e так мал, что заряд практически можно считать непрерывным."],
      d: [["def", "Elektr zaryadi q — jismning elektromagnit o‘zaro ta’sirda qatnashish qobiliyatini tavsiflovchi skalyar kattalik; SI birligi — kulon (C).", "Electric charge q is the scalar quantity describing a body's ability to take part in the electromagnetic interaction; its SI unit is the coulomb (C).", "Электрический заряд q — скалярная величина, характеризующая способность тела участвовать в электромагнитном взаимодействии; единица СИ — кулон (Кл)."],
          ["law", "Zaryadning diskretligi: har qanday jismning zaryadi elementar zaryadning butun karralisiga teng.", "Quantisation of charge: the charge of any body is a whole multiple of the elementary charge.", "Дискретность заряда: заряд любого тела кратен элементарному заряду."]],
      e: [["q=n\\,e,\\quad n\\in\\mathbb{Z}", "zaryadning kvantlanishi", "quantisation of charge", "квантование заряда"],
          ["e=1{,}602\\cdot10^{-19}\\ \\text{C}", "elementar zaryad", "elementary charge", "элементарный заряд"],
          ["1\\ \\text{C}=1\\ \\text{A}\\cdot\\text{s}", "kulon — 1 A tokda 1 s da o‘tgan zaryad", "a coulomb is the charge carried by 1 A in 1 s", "кулон — заряд, прошедший при токе 1 А за 1 с"]],
      a: "el_millikan" }),
    s({ t: ["Zaryadning saqlanish qonuni", "Conservation of charge", "Закон сохранения заряда"],
      p: [["Yopiq sistemada zaryadlar algebraik yig‘indisi o‘zgarmaydi", "Elektrlanishda zaryad yaratilmaydi, qayta taqsimlanadi", "Zaryad relyativistik invariant: harakat tezligiga bog‘liq emas"],
          ["In a closed system the algebraic sum of charges is constant", "Electrification does not create charge, it redistributes it", "Charge is relativistically invariant: it does not depend on speed"],
          ["В замкнутой системе алгебраическая сумма зарядов постоянна", "При электризации заряд не создаётся, а перераспределяется", "Заряд релятивистски инвариантен: не зависит от скорости"]],
      n: ["Zaryadning saqlanish qonuni fizikaning eng aniq tekshirilgan qonunlaridan biri. Elektr jihatdan yopiq sistemada, ya’ni chegarasidan zaryadli zarralar o‘tmaydigan sistemada, barcha zaryadlarning algebraik yig‘indisi vaqt o‘tishi bilan o‘zgarmaydi. Ikki jismni ishqalaganimizda elektronlar biridan ikkinchisiga o‘tadi: birida elektron ortiqcha, ikkinchisida yetishmaydi, ammo yig‘indi nol bo‘lib qoladi. Hatto elementar zarralar tug‘ilganda ham, masalan gamma-kvantdan elektron va pozitron juftligi paydo bo‘lganda, ular zaryadi −e va +e bo‘lib, yig‘indisi nolga teng. Zaryadning yana bir muhim xossasi — invariantlik: zaryad turli inersial sanoq sistemalarida bir xil qiymatga ega va zarra tezligiga bog‘liq emas, massadan farqli o‘laroq.",
          "Conservation of charge is one of the most precisely tested laws of physics. In an electrically closed system, one whose boundary no charged particles cross, the algebraic sum of all charges does not change with time. When we rub two bodies, electrons pass from one to the other: one has extra electrons and the other lacks them, but the sum stays zero. Even when elementary particles are created, for example when a gamma photon produces an electron–positron pair, their charges are −e and +e and add up to zero. Another important property of charge is invariance: it has the same value in all inertial frames and does not depend on a particle's speed, unlike mass.",
          "Закон сохранения заряда — один из самых точно проверенных законов физики. В электрически замкнутой системе, то есть такой, через границу которой не проходят заряженные частицы, алгебраическая сумма всех зарядов не меняется со временем. При трении двух тел электроны переходят с одного на другое: у одного их избыток, у другого недостаток, но сумма остаётся равной нулю. Даже при рождении элементарных частиц, например когда гамма-квант порождает пару электрон–позитрон, их заряды −e и +e в сумме дают нуль. Ещё одно важное свойство заряда — инвариантность: он одинаков во всех инерциальных системах отсчёта и не зависит от скорости частицы, в отличие от массы."],
      d: [["law", "Zaryadning saqlanish qonuni: elektr jihatdan yopiq sistemada zaryadlarning algebraik yig‘indisi o‘zgarmaydi.", "Law of conservation of charge: in an electrically closed system the algebraic sum of charges stays constant.", "Закон сохранения заряда: в электрически замкнутой системе алгебраическая сумма зарядов остаётся постоянной."],
          ["note", "Zaryad relyativistik invariant: u barcha inersial sanoq sistemalarida bir xil.", "Charge is a relativistic invariant: it is the same in all inertial frames.", "Заряд — релятивистский инвариант: он одинаков во всех инерциальных системах отсчёта."]],
      e: [["\\sum_{i}q_i=\\text{const}", "yopiq sistema", "closed system", "замкнутая система"],
          ["\\gamma\\to e^{-}+e^{+}:\\quad 0=(-e)+(+e)", "juft hosil bo‘lishida ham zaryad saqlanadi", "charge is conserved even in pair production", "заряд сохраняется и при рождении пары"]],
      a: "el_conserve" }),
    s({ t: ["Jismlarni elektrlash usullari", "Ways of charging bodies", "Способы электризации тел"],
      p: [["Ishqalanish orqali: elektronlar bir jismdan boshqasiga o‘tadi", "Tegish orqali: zaryad o‘tkazgichlar orasida taqsimlanadi", "Ta’sir (induksiya) orqali: zaryadlar jism ichida siljiydi"],
          ["By friction: electrons pass from one body to another", "By contact: charge is shared between conductors", "By influence (induction): charges shift inside a body"],
          ["Трением: электроны переходят с одного тела на другое", "Соприкосновением: заряд распределяется между проводниками", "Через влияние (индукцию): заряды смещаются внутри тела"]],
      n: ["Jismni elektrlash uch asosiy usulda amalga oshiriladi. Ishqalanishda ikki turli moddaning sirtlari yaqin tegadi va elektronlar bog‘lanish energiyasi kichik bo‘lgan moddadan kattasiga o‘tadi. Tegish orqali zaryadlangan o‘tkazgich zaryadsiz o‘tkazgichga tekkizilsa, zaryad ular orasida taqsimlanadi. Uchinchi usul — ta’sir orqali elektrlash: zaryadlangan jism o‘tkazgichga yaqinlashtirilganda o‘tkazgichdagi erkin elektronlar siljiydi, yaqin uchida qarama-qarshi, uzoq uchida esa bir xil ishorali zaryad paydo bo‘ladi. Elektroskop shu hodisaga asoslangan: zaryadlangan tayoqcha sharchaga yaqinlashtirilganda barglar bir xil zaryadlanib, bir-biridan itariladi. Barglar og‘ish burchagi zaryad miqdorini baholashga imkon beradi.",
          "Bodies are charged in three main ways. In friction the surfaces of two different materials come into close contact and electrons move from the material that binds them weakly to the one that binds them strongly. In charging by contact, a charged conductor touching an uncharged one shares its charge with it. The third way is charging by influence: when a charged body is brought near a conductor, the free electrons in the conductor shift, so the near end gets an opposite charge and the far end a like charge. The electroscope is based on this: when a charged rod approaches its knob, the leaves acquire charges of the same sign and repel each other. The angle between the leaves lets us estimate the amount of charge.",
          "Тела электризуют тремя основными способами. При трении поверхности двух разных веществ тесно соприкасаются, и электроны переходят с вещества, где они слабее связаны, на то, где связь сильнее. При соприкосновении заряженный проводник, коснувшийся незаряженного, делит с ним свой заряд. Третий способ — электризация через влияние: когда к проводнику подносят заряженное тело, свободные электроны в проводнике смещаются, на ближнем конце появляется разноимённый заряд, на дальнем — одноимённый. На этом основан электроскоп: при поднесении заряженной палочки к шарику листочки заряжаются одноимённо и отталкиваются. По углу между листочками можно оценить величину заряда."],
      d: [["def", "Elektrostatik induksiya — tashqi elektr maydon ta’sirida o‘tkazgichdagi zaryadlarning qayta taqsimlanishi.", "Electrostatic induction is the redistribution of charges in a conductor under an external electric field.", "Электростатическая индукция — перераспределение зарядов в проводнике под действием внешнего электрического поля."],
          ["rule", "O‘tkazgichda erkin zaryadlar (elektronlar) bor, dielektrikda zaryadlar faqat atom yoki molekula ichida siljiy oladi.", "A conductor has free charges (electrons); in a dielectric charges can only shift within an atom or molecule.", "В проводнике есть свободные заряды (электроны); в диэлектрике заряды могут смещаться лишь внутри атома или молекулы."]],
      e: [["q_1+q_2=q_1'+q_2'", "tegishda zaryad taqsimlanadi", "charge is shared on contact", "при соприкосновении заряд распределяется"],
          ["q_1'=q_2'=\\dfrac{q_1+q_2}{2}", "bir xil sharlar uchun", "for identical spheres", "для одинаковых шаров"]],
      a: "el_electroscope" }),
    s({ t: ["Kulon qonuni", "Coulomb's law", "Закон Кулона"],
      p: [["Ikki nuqtaviy zaryad orasidagi kuch zaryadlar ko‘paytmasiga proporsional", "Masofa kvadratiga teskari proporsional", "Kuch zaryadlarni tutashtiruvchi to‘g‘ri chiziq bo‘ylab yo‘nalgan"],
          ["The force between two point charges is proportional to the product of the charges", "It is inversely proportional to the square of the distance", "The force acts along the line joining the charges"],
          ["Сила между двумя точечными зарядами пропорциональна произведению зарядов", "Обратно пропорциональна квадрату расстояния", "Направлена вдоль прямой, соединяющей заряды"]],
      n: ["1785 yilda Sharl Kulon qo‘zg‘almas nuqtaviy zaryadlarning o‘zaro ta’sir qonunini aniqladi. Nuqtaviy zaryad deb o‘lchamlari ular orasidagi masofaga nisbatan hisobga olmasa bo‘ladigan darajada kichik zaryadlangan jismga aytiladi. Vakuumdagi ikki nuqtaviy zaryad orasidagi o‘zaro ta’sir kuchi zaryadlar modullarining ko‘paytmasiga to‘g‘ri, ular orasidagi masofa kvadratiga teskari proporsional va zaryadlarni tutashtiruvchi to‘g‘ri chiziq bo‘ylab yo‘nalgan. Vektor ko‘rinishda F₁₂ = k q₁q₂ r₁₂ / r³ yoziladi: agar zaryadlar ko‘paytmasi musbat bo‘lsa, kuch itaruvchi, manfiy bo‘lsa tortuvchi. Nyutonning uchinchi qonuniga muvofiq F₂₁ = −F₁₂. Masofa ikki marta ortsa, kuch to‘rt marta kamayadi — grafikda bu teskari kvadratik bog‘lanish yaqqol ko‘rinadi.",
          "In 1785 Charles Coulomb established the law of interaction of point charges at rest. A point charge is a charged body whose size is negligible compared with the distance to other charges. The force between two point charges in vacuum is directly proportional to the product of their magnitudes, inversely proportional to the square of the distance between them, and directed along the line joining them. In vector form F₁₂ = k q₁q₂ r₁₂ / r³: if the product of the charges is positive the force is repulsive, if negative it is attractive. By Newton's third law F₂₁ = −F₁₂. If the distance doubles the force falls fourfold, and the graph shows this inverse-square dependence clearly.",
          "В 1785 году Шарль Кулон установил закон взаимодействия неподвижных точечных зарядов. Точечным зарядом называют заряженное тело, размеры которого пренебрежимо малы по сравнению с расстоянием до других зарядов. Сила взаимодействия двух точечных зарядов в вакууме прямо пропорциональна произведению их модулей, обратно пропорциональна квадрату расстояния между ними и направлена вдоль соединяющей их прямой. В векторной форме F₁₂ = k q₁q₂ r₁₂ / r³: если произведение зарядов положительно, сила отталкивающая, если отрицательно — притягивающая. По третьему закону Ньютона F₂₁ = −F₁₂. При увеличении расстояния вдвое сила уменьшается в четыре раза — график наглядно показывает эту обратно-квадратичную зависимость."],
      d: [["def", "Nuqtaviy zaryad — o‘lchamlari boshqa zaryadlargacha bo‘lgan masofaga nisbatan hisobga olinmaydigan zaryadlangan jism.", "A point charge is a charged body whose size is negligible compared with the distance to other charges.", "Точечный заряд — заряженное тело, размеры которого пренебрежимо малы по сравнению с расстоянием до других зарядов."],
          ["law", "Kulon qonuni: vakuumdagi ikki nuqtaviy zaryad orasidagi kuch F = k|q₁q₂|/r², zaryadlarni tutashtiruvchi chiziq bo‘ylab yo‘nalgan.", "Coulomb's law: the force between two point charges in vacuum is F = k|q₁q₂|/r², directed along the line joining them.", "Закон Кулона: сила между двумя точечными зарядами в вакууме F = k|q₁q₂|/r², направлена вдоль соединяющей их прямой."]],
      e: [["F=k\\,\\dfrac{|q_1q_2|}{r^{2}}", "kuch moduli", "magnitude of the force", "модуль силы"],
          ["\\vec F_{12}=k\\,\\dfrac{q_1q_2}{r^{3}}\\,\\vec r_{12}", "vektor ko‘rinish: q₁q₂ > 0 — itarish", "vector form: q₁q₂ > 0 means repulsion", "векторная форма: q₁q₂ > 0 — отталкивание"],
          ["\\vec F_{21}=-\\vec F_{12}", "Nyutonning III qonuni", "Newton's third law", "третий закон Ньютона"]],
      a: "el_coulomb" }),
    s({ t: ["Kulon tajribasi: buralma tarozi", "Coulomb's experiment: the torsion balance", "Опыт Кулона: крутильные весы"],
      p: [["Yengil koromislo ingichka ipga osilgan", "Zaryadlar itarishganda ip buraladi", "Burilish burchagi kuchga proporsional: M = Dφ"],
          ["A light beam hangs on a thin fibre", "When the charges repel, the fibre twists", "The angle of twist is proportional to the force: M = Dφ"],
          ["Лёгкое коромысло подвешено на тонкой нити", "При отталкивании зарядов нить закручивается", "Угол закручивания пропорционален силе: M = Dφ"]],
      n: ["Kulon o‘z qonunini buralma tarozi yordamida o‘rnatdi. Ingichka kumush ipga yengil izolyatsion koromislo osilgan, uning bir uchida kichik o‘tkazuvchi shar, ikkinchisida muvozanatlovchi yuk bor. Yoniga zaryadlangan qo‘zg‘almas shar keltiriladi va sharchalar tegib, zaryadni teng bo‘lishadi. Shundan so‘ng ular itarishadi va koromislo ipni burab buriladi. Ipning qaytaruvchi momenti burilish burchagiga proporsional, M = Dφ, bu yerda D — buralish moduli. Muvozanatda elektr kuch momenti ip momentiga teng bo‘ladi. Masofani o‘zgartirib Kulon burchak masofa kvadratiga teskari proporsional o‘zgarishini, sharlardan birining zaryadini ikki marta kamaytirib esa kuch ham ikki marta kamayishini topdi. Bu usul juda kichik kuchlarni o‘lchashga imkon beradi; xuddi shunday tarozi bilan Kavendish gravitatsion doimiyni o‘lchagan.",
          "Coulomb established his law with a torsion balance. A light insulating beam hangs on a thin silver fibre; one end carries a small conducting ball and the other a counterweight. A fixed charged ball is brought next to it, the balls touch and share the charge equally. They then repel, and the beam turns, twisting the fibre. The restoring torque of the fibre is proportional to the angle of twist, M = Dφ, where D is the torsion modulus. At equilibrium the torque of the electric force equals the torque of the fibre. By changing the distance Coulomb found that the angle varies inversely with the square of the distance, and by halving the charge of one ball he found that the force halves too. The method can measure very small forces; Cavendish used a similar balance to measure the gravitational constant.",
          "Кулон установил свой закон с помощью крутильных весов. На тонкой серебряной нити подвешено лёгкое изолирующее коромысло; на одном его конце маленький проводящий шарик, на другом противовес. К нему подносят закреплённый заряженный шар, шарики соприкасаются и делят заряд поровну. Затем они отталкиваются, и коромысло поворачивается, закручивая нить. Возвращающий момент нити пропорционален углу закручивания, M = Dφ, где D — модуль кручения. В равновесии момент электрической силы равен моменту нити. Меняя расстояние, Кулон нашёл, что угол меняется обратно пропорционально квадрату расстояния, а уменьшая вдвое заряд одного шарика — что и сила уменьшается вдвое. Метод позволяет измерять очень малые силы; подобными весами Кавендиш измерил гравитационную постоянную."],
      d: [["rule", "Muvozanatda elektr kuch momenti ipning qaytaruvchi momentiga teng: F·l = Dφ.", "At equilibrium the torque of the electric force equals the fibre's restoring torque: F·l = Dφ.", "В равновесии момент электрической силы равен возвращающему моменту нити: F·l = Dφ."]],
      e: [["M=D\\varphi", "ipning qaytaruvchi momenti", "restoring torque of the fibre", "возвращающий момент нити"],
          ["F\\,l=D\\varphi\\ \\Rightarrow\\ F=\\dfrac{D\\varphi}{l}", "muvozanat sharti", "equilibrium condition", "условие равновесия"],
          ["\\dfrac{\\varphi_1}{\\varphi_2}=\\dfrac{r_2^{2}}{r_1^{2}}", "tajriba natijasi: teskari kvadrat", "experimental result: inverse square", "результат опыта: обратный квадрат"]],
      a: "el_torsion" }),
    s({ t: ["Birliklar. Elektr doimiysi", "Units. The electric constant", "Единицы. Электрическая постоянная"],
      p: [["SI da k = 1/(4πε₀) ≈ 9·10⁹ N·m²/C²", "ε₀ = 8,854·10⁻¹² F/m — elektr doimiysi", "Muhitda kuch ε marta kamayadi"],
          ["In SI k = 1/(4πε₀) ≈ 9·10⁹ N·m²/C²", "ε₀ = 8.854·10⁻¹² F/m is the electric constant", "In a medium the force is reduced ε times"],
          ["В СИ k = 1/(4πε₀) ≈ 9·10⁹ Н·м²/Кл²", "ε₀ = 8,854·10⁻¹² Ф/м — электрическая постоянная", "В среде сила уменьшается в ε раз"]],
      n: ["Xalqaro birliklar sistemasida zaryad birligi kulon tok kuchi birligi amper orqali aniqlanadi, shuning uchun Kulon qonunidagi koeffitsiyent birga teng emas: k = 1/(4πε₀) ≈ 8,99·10⁹ N·m²/C². Bu yerda ε₀ = 8,854·10⁻¹² F/m — elektr doimiysi. Qonunni 4π ko‘paytuvchi bilan yozish keyinchalik Gauss teoremasi va Maksvell tenglamalarini soddalashtiradi; bunday yozuv ratsionallashtirilgan deyiladi. Gauss birliklar sistemasida esa k = 1 deb olinadi va zaryad birligi — SGSE birligi shu qonundan aniqlanadi. Agar zaryadlar bir jinsli izotrop dielektrikda bo‘lsa, ular orasidagi kuch vakuumdagidan ε marta kichik bo‘ladi; ε — muhitning dielektrik singdiruvchanligi. Masalan, suv uchun ε ≈ 81, shuning uchun suvda ionlar orasidagi tortishish keskin susayadi va tuzlar oson eriydi.",
          "In the International System of Units the coulomb is defined through the ampere, the unit of current, so the coefficient in Coulomb's law is not one: k = 1/(4πε₀) ≈ 8.99·10⁹ N·m²/C². Here ε₀ = 8.854·10⁻¹² F/m is the electric constant. Writing the law with the factor 4π later simplifies Gauss's theorem and Maxwell's equations; this form is called rationalised. In Gaussian units k = 1 and the unit of charge, the statcoulomb, is defined by the law itself. If the charges are in a uniform isotropic dielectric, the force between them is ε times smaller than in vacuum, where ε is the relative permittivity of the medium. For water ε ≈ 81, so the attraction between ions in water is greatly weakened and salts dissolve easily.",
          "В Международной системе единиц кулон определяется через ампер, единицу силы тока, поэтому коэффициент в законе Кулона не равен единице: k = 1/(4πε₀) ≈ 8,99·10⁹ Н·м²/Кл². Здесь ε₀ = 8,854·10⁻¹² Ф/м — электрическая постоянная. Запись закона с множителем 4π упрощает затем теорему Гаусса и уравнения Максвелла; такая форма называется рационализованной. В гауссовой системе принимают k = 1, и единица заряда — единица СГСЭ — определяется самим законом. Если заряды находятся в однородном изотропном диэлектрике, сила между ними в ε раз меньше, чем в вакууме; ε — диэлектрическая проницаемость среды. Для воды ε ≈ 81, поэтому притяжение ионов в воде сильно ослаблено и соли легко растворяются."],
      d: [["def", "Elektr doimiysi ε₀ = 8,854·10⁻¹² F/m — SI dagi Kulon qonuni koeffitsiyentini belgilovchi fundamental doimiy.", "The electric constant ε₀ = 8.854·10⁻¹² F/m is the fundamental constant that sets the coefficient of Coulomb's law in SI.", "Электрическая постоянная ε₀ = 8,854·10⁻¹² Ф/м — фундаментальная постоянная, задающая коэффициент закона Кулона в СИ."],
          ["def", "Dielektrik singdiruvchanlik ε — muhitda zaryadlar o‘zaro ta’sir kuchi vakuumdagidan necha marta kichikligini ko‘rsatuvchi o‘lchamsiz kattalik.", "Relative permittivity ε is the dimensionless number showing how many times the force between charges in a medium is smaller than in vacuum.", "Диэлектрическая проницаемость ε — безразмерная величина, показывающая, во сколько раз сила взаимодействия зарядов в среде меньше, чем в вакууме."]],
      e: [["k=\\dfrac{1}{4\\pi\\varepsilon_0}\\approx8{,}99\\cdot10^{9}\\ \\dfrac{\\text{N}\\cdot\\text{m}^2}{\\text{C}^2}", "SI dagi koeffitsiyent", "coefficient in SI", "коэффициент в СИ"],
          ["F=\\dfrac{1}{4\\pi\\varepsilon_0\\varepsilon}\\,\\dfrac{|q_1q_2|}{r^{2}}", "dielektrik muhitda", "in a dielectric medium", "в диэлектрической среде"],
          ["1\\ \\text{C}=3\\cdot10^{9}\\ \\text{SGSE}_q", "SI va Gauss birliklari", "SI and Gaussian units", "единицы СИ и Гаусса"]],
      a: "el_compare" }),
    s({ t: ["Elektr va gravitatsion kuchlarni taqqoslash", "Comparing electric and gravitational forces", "Сравнение электрической и гравитационной сил"],
      p: [["Ikkalasi ham 1/r² qonuniga bo‘ysunadi", "Ikki proton uchun F_e/F_g ≈ 1,2·10³⁶", "Katta jismlar neytral, shuning uchun kosmosda gravitatsiya ustun"],
          ["Both follow the 1/r² law", "For two protons F_e/F_g ≈ 1.2·10³⁶", "Large bodies are neutral, so gravity dominates in space"],
          ["Обе подчиняются закону 1/r²", "Для двух протонов F_e/F_g ≈ 1,2·10³⁶", "Большие тела нейтральны, поэтому в космосе преобладает тяготение"]],
      n: ["Kulon qonuni va butun olam tortishish qonuni bir xil ko‘rinishga ega: ikkalasida ham kuch masofa kvadratiga teskari proporsional. Ammo kuchlarning qiymati beqiyos farq qiladi. Ikki proton orasidagi elektr itarish kuchining gravitatsion tortishish kuchiga nisbati masofaga bog‘liq emas va taxminan 1,2·10³⁶ ga teng. Elektron va proton uchun bu nisbat yanada katta, taxminan 2·10³⁹. Unda nega sayyoralar harakatini gravitatsiya boshqaradi? Chunki elektr zaryadlari ikki xil ishorali va katta jismlarda musbat va manfiy zaryadlar deyarli aniq kompensatsiyalanadi, gravitatsiya esa faqat tortadi va massalar qo‘shiladi. Atom va molekulalar ichida, aksincha, elektr kuchlar hal qiluvchi, gravitatsiyani esa butunlay hisobga olmasa bo‘ladi.",
          "Coulomb's law and the law of universal gravitation have the same form: in both the force is inversely proportional to the square of the distance. But the sizes of the forces are incomparably different. The ratio of the electric repulsion to the gravitational attraction between two protons does not depend on distance and is about 1.2·10³⁶. For an electron and a proton the ratio is even larger, about 2·10³⁹. Why then does gravity govern the motion of planets? Because electric charges come in two signs and in large bodies positive and negative charges cancel almost exactly, while gravity only attracts and masses add up. Inside atoms and molecules, on the contrary, electric forces are decisive and gravity can be ignored completely.",
          "Закон Кулона и закон всемирного тяготения имеют одинаковый вид: в обоих сила обратно пропорциональна квадрату расстояния. Но величины сил несопоставимо различны. Отношение электрического отталкивания к гравитационному притяжению двух протонов не зависит от расстояния и составляет около 1,2·10³⁶. Для электрона и протона это отношение ещё больше, около 2·10³⁹. Почему же движением планет управляет тяготение? Потому что электрические заряды бывают двух знаков, и в больших телах положительные и отрицательные заряды почти точно компенсируются, а тяготение только притягивает, и массы складываются. Внутри атомов и молекул, наоборот, решающими являются электрические силы, а тяготением можно полностью пренебречь."],
      d: [["rule", "Elektr va gravitatsion kuchlar nisbati masofaga bog‘liq emas, chunki ikkalasi ham 1/r² ga proporsional.", "The ratio of electric to gravitational force does not depend on distance, since both are proportional to 1/r².", "Отношение электрической и гравитационной сил не зависит от расстояния, так как обе пропорциональны 1/r²."]],
      e: [["\\dfrac{F_e}{F_g}=\\dfrac{e^{2}}{4\\pi\\varepsilon_0\\,G\\,m_p^{2}}", "ikki proton uchun", "for two protons", "для двух протонов"],
          ["\\dfrac{F_e}{F_g}=\\dfrac{(1{,}6\\cdot10^{-19})^{2}\\cdot9\\cdot10^{9}}{6{,}67\\cdot10^{-11}\\cdot(1{,}67\\cdot10^{-27})^{2}}\\approx1{,}2\\cdot10^{36}", "son qiymati", "numerical value", "численное значение"]],
      a: "el_compare" }),
    s({ t: ["Superpozitsiya prinsipi", "The superposition principle", "Принцип суперпозиции"],
      p: [["Har juft zaryad o‘zaro ta’siri boshqalarga bog‘liq emas", "Natijaviy kuch — alohida kuchlarning vektor yig‘indisi", "Uzluksiz taqsimotda yig‘indi integralga aylanadi"],
          ["Each pair of charges interacts independently of the others", "The net force is the vector sum of the separate forces", "For a continuous distribution the sum becomes an integral"],
          ["Взаимодействие каждой пары зарядов не зависит от остальных", "Результирующая сила — векторная сумма отдельных сил", "При непрерывном распределении сумма переходит в интеграл"]],
      n: ["Agar q₀ zaryadga bir nechta zaryadlar ta’sir qilsa, tajriba shuni ko‘rsatadiki, har bir juft zaryadning o‘zaro ta’siri qolganlar borligiga bog‘liq emas. Shuning uchun natijaviy kuch har bir zaryad alohida ta’sir qilgandagi Kulon kuchlarining vektor yig‘indisiga teng. Bu superpozitsiya prinsipi deyiladi va u elektrostatika tenglamalarining chiziqli ekanligini aks ettiradi. Agar zaryad jismda uzluksiz taqsimlangan bo‘lsa, uni kichik dq bo‘laklarga ajratib, har biridan keladigan kuchlarni integrallaymiz. Bunda zaryad zichliklari kiritiladi: chiziqli zichlik λ = dq/dl, sirt zichligi σ = dq/dS va hajmiy zichlik ρ = dq/dV. Rasmda uchta zaryadning q₀ ga ta’sir kuchlari va ularning vektor yig‘indisi ko‘rsatilgan.",
          "If several charges act on a charge q₀, experiment shows that the interaction of each pair of charges does not depend on the presence of the others. So the net force equals the vector sum of the Coulomb forces each charge would exert alone. This is called the superposition principle, and it reflects the linearity of the equations of electrostatics. If charge is spread continuously over a body, we divide it into small pieces dq and integrate the forces from each. For this we introduce charge densities: linear density λ = dq/dl, surface density σ = dq/dS and volume density ρ = dq/dV. The picture shows the forces of three charges on q₀ and their vector sum.",
          "Если на заряд q₀ действуют несколько зарядов, опыт показывает, что взаимодействие каждой пары зарядов не зависит от присутствия остальных. Поэтому результирующая сила равна векторной сумме кулоновских сил, с которыми действовал бы каждый заряд в отдельности. Это называется принципом суперпозиции и отражает линейность уравнений электростатики. Если заряд распределён по телу непрерывно, его разбивают на малые части dq и интегрируют силы от каждой. Для этого вводят плотности заряда: линейную λ = dq/dl, поверхностную σ = dq/dS и объёмную ρ = dq/dV. На рисунке показаны силы действия трёх зарядов на q₀ и их векторная сумма."],
      d: [["law", "Superpozitsiya prinsipi: bir nechta zaryadning q₀ ga ta’sir kuchi har bir zaryad alohida ta’sir kuchlarining vektor yig‘indisiga teng.", "Superposition principle: the force of several charges on q₀ equals the vector sum of the forces from each charge alone.", "Принцип суперпозиции: сила действия нескольких зарядов на q₀ равна векторной сумме сил от каждого заряда в отдельности."],
          ["def", "Zaryad zichliklari: chiziqli λ = dq/dl (C/m), sirt σ = dq/dS (C/m²), hajmiy ρ = dq/dV (C/m³).", "Charge densities: linear λ = dq/dl (C/m), surface σ = dq/dS (C/m²), volume ρ = dq/dV (C/m³).", "Плотности заряда: линейная λ = dq/dl (Кл/м), поверхностная σ = dq/dS (Кл/м²), объёмная ρ = dq/dV (Кл/м³)."]],
      e: [["\\vec F=\\sum_{i}\\vec F_i=\\dfrac{q_0}{4\\pi\\varepsilon_0}\\sum_{i}\\dfrac{q_i\\,\\vec r_i}{r_i^{3}}", "nuqtaviy zaryadlar", "point charges", "точечные заряды"],
          ["\\vec F=\\dfrac{q_0}{4\\pi\\varepsilon_0}\\int\\dfrac{\\vec r\\,dq}{r^{3}},\\quad dq=\\lambda\\,dl,\\ \\sigma\\,dS,\\ \\rho\\,dV", "uzluksiz taqsimot", "continuous distribution", "непрерывное распределение"]],
      a: "el_superpos" }),
    s({ t: ["Masala: uchinchi zaryadning muvozanati", "Problem: equilibrium of a third charge", "Задача: равновесие третьего заряда"],
      p: [["q va 4q zaryadlar orasidagi masofa L", "Uchinchi zaryad qayerda muvozanatda bo‘ladi?", "Javob: q dan L/3 masofada, ishorasiga bog‘liq emas"],
          ["Charges q and 4q are a distance L apart", "Where is a third charge in equilibrium?", "Answer: at L/3 from q, whatever its sign"],
          ["Заряды q и 4q находятся на расстоянии L", "Где третий заряд будет в равновесии?", "Ответ: на расстоянии L/3 от q, независимо от знака"]],
      n: ["Superpozitsiya prinsipini oddiy masalada qo‘llaymiz. Bir-biridan L masofada q va 4q musbat zaryadlar mahkamlangan. Uchinchi q₃ zaryadni qayerga qo‘ysak, unga ta’sir qiluvchi natijaviy kuch nolga teng bo‘ladi? Kuchlar qarama-qarshi yo‘nalishi uchun nuqta zaryadlar orasida yotishi kerak. q dan x masofada muvozanat sharti: kq·q₃/x² = k·4q·q₃/(L − x)². q₃ qisqaradi, demak javob uning ishorasi va kattaligiga bog‘liq emas. Ildiz olsak, L − x = 2x, ya’ni x = L/3. E’tibor bering: bu muvozanat bo‘ylama yo‘nalishda musbat q₃ uchun turg‘un, ko‘ndalang yo‘nalishda esa noturg‘un. Irnshou teoremasiga ko‘ra, faqat elektrostatik kuchlar ta’sirida zaryadlar sistemasi turg‘un muvozanatda bo‘la olmaydi.",
          "Let us apply superposition to a simple problem. Positive charges q and 4q are fixed a distance L apart. Where should a third charge q₃ be placed so that the net force on it is zero? For the forces to be opposite, the point must lie between the charges. At a distance x from q the equilibrium condition is kq·q₃/x² = k·4q·q₃/(L − x)². q₃ cancels, so the answer does not depend on its sign or size. Taking the square root, L − x = 2x, that is x = L/3. Note that for a positive q₃ this equilibrium is stable along the line but unstable across it. By Earnshaw's theorem, a system of charges cannot be in stable equilibrium under electrostatic forces alone.",
          "Применим суперпозицию к простой задаче. Положительные заряды q и 4q закреплены на расстоянии L друг от друга. Куда поместить третий заряд q₃, чтобы результирующая сила на него была равна нулю? Чтобы силы были противоположны, точка должна лежать между зарядами. На расстоянии x от q условие равновесия: kq·q₃/x² = k·4q·q₃/(L − x)². q₃ сокращается, значит, ответ не зависит от его знака и величины. Извлекая корень, L − x = 2x, то есть x = L/3. Заметим: для положительного q₃ это равновесие устойчиво вдоль прямой, но неустойчиво поперёк неё. По теореме Ирншоу система зарядов не может находиться в устойчивом равновесии под действием одних лишь электростатических сил."],
      d: [["th", "Irnshou teoremasi: faqat elektrostatik kuchlar ta’sirida bo‘lgan zaryadlar sistemasi turg‘un muvozanatda bo‘la olmaydi.", "Earnshaw's theorem: a system of charges acted on only by electrostatic forces cannot be in stable equilibrium.", "Теорема Ирншоу: система зарядов, на которую действуют лишь электростатические силы, не может находиться в устойчивом равновесии."]],
      e: [["\\dfrac{kq\\,q_3}{x^{2}}=\\dfrac{k\\cdot4q\\,q_3}{(L-x)^{2}}", "muvozanat sharti", "equilibrium condition", "условие равновесия"],
          ["L-x=2x\\ \\Rightarrow\\ x=\\dfrac{L}{3}", "javob", "answer", "ответ"]],
      a: "el_equil" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["Zaryad diskret, saqlanadi va invariant", "Kulon qonuni: F = q₁q₂/(4πε₀r²)", "Superpozitsiya: kuchlar vektor qo‘shiladi"],
          ["Charge is discrete, conserved and invariant", "Coulomb's law: F = q₁q₂/(4πε₀r²)", "Superposition: forces add as vectors"],
          ["Заряд дискретен, сохраняется и инвариантен", "Закон Кулона: F = q₁q₂/(4πε₀r²)", "Суперпозиция: силы складываются векторно"]],
      n: ["Xulosa qilamiz. Elektr zaryadi ikki xil bo‘ladi, u diskret — elementar zaryad e ning butun karralisi, yopiq sistemada saqlanadi va barcha inersial sanoq sistemalarida bir xil. Qo‘zg‘almas nuqtaviy zaryadlar Kulon qonuni bo‘yicha ta’sirlashadi: kuch zaryadlar ko‘paytmasiga to‘g‘ri, masofa kvadratiga teskari proporsional va ularni tutashtiruvchi chiziq bo‘ylab yo‘nalgan. SI da koeffitsiyent 1/(4πε₀), dielektrik muhitda kuch ε marta kamayadi. Bir nechta zaryad ta’sirida kuchlar vektor ravishda qo‘shiladi; uzluksiz taqsimotda yig‘indi integralga aylanadi. Nazorat savollari: nima uchun elektr kuchi gravitatsiyadan 10³⁶ marta kuchli bo‘lsa ham, sayyoralar harakatini gravitatsiya boshqaradi? Muvozanat masalasida javob nega uchinchi zaryadning ishorasiga bog‘liq emas? Keyingi ma’ruzada kuch tushunchasidan maydon tushunchasiga o‘tamiz.",
          "To sum up. Electric charge comes in two kinds; it is discrete, a whole multiple of the elementary charge e, it is conserved in a closed system and it is the same in all inertial frames. Point charges at rest interact by Coulomb's law: the force is proportional to the product of the charges, inversely proportional to the square of the distance and directed along the line joining them. In SI the coefficient is 1/(4πε₀), and in a dielectric the force is reduced ε times. Under several charges the forces add as vectors; for a continuous distribution the sum becomes an integral. Review questions: why does gravity govern planetary motion even though the electric force is 10³⁶ times stronger? In the equilibrium problem, why does the answer not depend on the sign of the third charge? In the next lecture we move from the idea of force to the idea of field.",
          "Подведём итоги. Электрический заряд бывает двух видов; он дискретен — кратен элементарному заряду e, сохраняется в замкнутой системе и одинаков во всех инерциальных системах отсчёта. Неподвижные точечные заряды взаимодействуют по закону Кулона: сила пропорциональна произведению зарядов, обратно пропорциональна квадрату расстояния и направлена вдоль соединяющей их прямой. В СИ коэффициент равен 1/(4πε₀), в диэлектрике сила уменьшается в ε раз. При действии нескольких зарядов силы складываются векторно; при непрерывном распределении сумма переходит в интеграл. Контрольные вопросы: почему движением планет управляет тяготение, хотя электрическая сила в 10³⁶ раз сильнее? Почему в задаче о равновесии ответ не зависит от знака третьего заряда? На следующей лекции мы перейдём от понятия силы к понятию поля."],
      d: [["note", "Asosiy natijalar: q = ne; Σq = const; F = q₁q₂/(4πε₀εr²); F = ΣFᵢ.", "Key results: q = ne; Σq = const; F = q₁q₂/(4πε₀εr²); F = ΣFᵢ.", "Основные результаты: q = ne; Σq = const; F = q₁q₂/(4πε₀εr²); F = ΣFᵢ."]],
      e: [["\\vec F_{12}=\\dfrac{1}{4\\pi\\varepsilon_0\\varepsilon}\\,\\dfrac{q_1q_2}{r^{3}}\\,\\vec r_{12}", "Kulon qonuni", "Coulomb's law", "закон Кулона"],
          ["\\vec F=\\sum_i\\vec F_i", "superpozitsiya", "superposition", "суперпозиция"]],
      a: "el_superpos" }),
  ]);

  /* =============== 2-ma'ruza =============== */
  E.lec("L02", ["Elektr maydon. Kuchlanganlik. Elektr dipol", "The electric field. Field strength. The electric dipole", "Электрическое поле. Напряжённость. Электрический диполь"], [
    s({ t: ["Maydon tushunchasi", "The idea of a field", "Понятие поля"],
      p: [["Zaryad atrofidagi fazoda elektr maydon hosil bo‘ladi", "Maydon boshqa zaryadlarga kuch bilan ta’sir qiladi", "Maydon — materiyaning alohida turi, energiyaga ega"],
          ["A charge creates an electric field in the space around it", "The field acts with a force on other charges", "The field is a form of matter and carries energy"],
          ["Заряд создаёт вокруг себя электрическое поле", "Поле действует с силой на другие заряды", "Поле — особый вид материи, обладает энергией"]],
      n: ["Kulon qonuni bir zaryadning ikkinchisiga qanday kuch bilan ta’sir qilishini aytadi, lekin bu ta’sir qanday uzatilishini tushuntirmaydi. Uzoqdan ta’sir g‘oyasiga ko‘ra kuch bo‘shliq orqali bir zumda uzatiladi. Faradey va Maksvell rivojlantirgan yaqindan ta’sir g‘oyasiga ko‘ra esa har bir zaryad o‘z atrofidagi fazoni o‘zgartiradi — elektr maydon hosil qiladi, va aynan shu maydon boshqa zaryadga ta’sir etadi. Zaryad joyi o‘zgarsa, maydondagi o‘zgarish chekli tezlik bilan, yorug‘lik tezligida tarqaladi. Elektromagnit to‘lqinlar mavjudligi maydonning reallikini isbotlaydi: maydon zaryadlardan ajralib, energiya va impulsni ko‘chira oladi. Shuning uchun maydon materiyaning alohida turi hisoblanadi. Qo‘zg‘almas zaryadlar maydoni elektrostatik maydon deyiladi.",
          "Coulomb's law tells us what force one charge exerts on another, but not how this action is transmitted. According to the idea of action at a distance, the force passes instantly through empty space. According to the idea of short-range action, developed by Faraday and Maxwell, each charge changes the space around it by creating an electric field, and it is this field that acts on another charge. If a charge moves, the change in the field spreads at a finite speed, the speed of light. The existence of electromagnetic waves proves that the field is real: it can detach from charges and carry energy and momentum. That is why the field is regarded as a distinct form of matter. The field of charges at rest is called the electrostatic field.",
          "Закон Кулона говорит, с какой силой один заряд действует на другой, но не объясняет, как это действие передаётся. По идее дальнодействия сила передаётся через пустоту мгновенно. По идее близкодействия, развитой Фарадеем и Максвеллом, каждый заряд изменяет окружающее пространство — создаёт электрическое поле, и именно это поле действует на другой заряд. Если заряд сместится, изменение поля распространяется с конечной скоростью — скоростью света. Существование электромагнитных волн доказывает реальность поля: оно может отрываться от зарядов и переносить энергию и импульс. Поэтому поле считают особым видом материи. Поле неподвижных зарядов называют электростатическим."],
      d: [["def", "Elektr maydon — elektr zaryadlari atrofida mavjud bo‘lgan va boshqa zaryadlarga kuch bilan ta’sir qiluvchi materiya turi.", "The electric field is the form of matter that surrounds electric charges and acts with a force on other charges.", "Электрическое поле — вид материи, существующий вокруг электрических зарядов и действующий с силой на другие заряды."],
          ["def", "Elektrostatik maydon — qo‘zg‘almas zaryadlar hosil qiladigan va vaqt bo‘yicha o‘zgarmaydigan elektr maydon.", "The electrostatic field is the time-independent electric field created by charges at rest.", "Электростатическое поле — не зависящее от времени электрическое поле неподвижных зарядов."]],
      e: [["q\\ \\to\\ \\vec E(\\vec r)\\ \\to\\ \\vec F=q_0\\vec E", "zaryad → maydon → kuch", "charge → field → force", "заряд → поле → сила"],
          ["v=c\\approx3\\cdot10^{8}\\ \\text{m/s}", "maydon o‘zgarishining tarqalish tezligi", "speed at which changes in the field spread", "скорость распространения изменений поля"]],
      a: "el_fieldidea" }),
    s({ t: ["Elektr maydon kuchlanganligi", "Electric field strength", "Напряжённость электрического поля"],
      p: [["E = F/q₀ — sinov zaryadiga ta’sir kuchi", "Birligi: N/C = V/m", "Nuqtaviy zaryad maydoni: E = kq/r²"],
          ["E = F/q₀ is the force on a test charge", "Unit: N/C = V/m", "Field of a point charge: E = kq/r²"],
          ["E = F/q₀ — сила, действующая на пробный заряд", "Единица: Н/Кл = В/м", "Поле точечного заряда: E = kq/r²"]],
      n: ["Maydonni miqdoriy tavsiflash uchun sinov zaryadi q₀ dan foydalanamiz. Sinov zaryadi musbat va shunchalik kichik bo‘lishi kerakki, u o‘rganilayotgan maydonni hosil qilgan zaryadlarni siljitmasin. Tajriba shuni ko‘rsatadiki, maydonning berilgan nuqtasida F/q₀ nisbati sinov zaryadiga bog‘liq emas. Shu nisbat elektr maydon kuchlanganligi deyiladi: E = F/q₀. Demak, kuchlanganlik — maydonning berilgan nuqtasida birlik musbat zaryadga ta’sir etuvchi kuchga son jihatdan teng vektor kattalik. Uning birligi nyuton bo‘lingan kulon, yoki volt bo‘lingan metr. Kulon qonunidan nuqtaviy zaryad maydoni kelib chiqadi: E = kq/r², musbat zaryaddan radial yo‘nalishda tashqariga, manfiydan esa ichkariga yo‘nalgan. Rasmda maydon vektorlarining uzunligi masofa kvadratiga teskari kamayishi ko‘rinadi.",
          "To describe the field quantitatively we use a test charge q₀. It must be positive and so small that it does not move the charges creating the field under study. Experiment shows that at a given point the ratio F/q₀ does not depend on the test charge. This ratio is called the electric field strength: E = F/q₀. So the field strength is the vector quantity numerically equal to the force on a unit positive charge at the given point. Its unit is the newton per coulomb, or the volt per metre. Coulomb's law gives the field of a point charge: E = kq/r², directed radially outward from a positive charge and inward towards a negative one. The picture shows how the length of the field vectors falls as the inverse square of the distance.",
          "Для количественного описания поля используют пробный заряд q₀. Он должен быть положительным и настолько малым, чтобы не смещать заряды, создающие изучаемое поле. Опыт показывает, что в данной точке поля отношение F/q₀ не зависит от пробного заряда. Это отношение называют напряжённостью электрического поля: E = F/q₀. Итак, напряжённость — векторная величина, численно равная силе, действующей на единичный положительный заряд в данной точке. Её единица — ньютон на кулон, или вольт на метр. Из закона Кулона следует поле точечного заряда: E = kq/r², направленное радиально от положительного заряда и к отрицательному. На рисунке видно, как длина векторов поля убывает обратно пропорционально квадрату расстояния."],
      d: [["def", "Elektr maydon kuchlanganligi E — maydonning berilgan nuqtasida musbat sinov zaryadiga ta’sir etuvchi kuchning shu zaryadga nisbati: E = F/q₀.", "Electric field strength E is the force on a positive test charge at a given point divided by that charge: E = F/q₀.", "Напряжённость электрического поля E — отношение силы, действующей на положительный пробный заряд в данной точке, к этому заряду: E = F/q₀."],
          ["rule", "Musbat zaryadga kuch E yo‘nalishida, manfiy zaryadga esa E ga qarama-qarshi ta’sir qiladi.", "The force on a positive charge is along E, and on a negative charge opposite to E.", "Сила на положительный заряд направлена по E, на отрицательный — против E."]],
      e: [["\\vec E=\\dfrac{\\vec F}{q_0}", "ta’rif", "definition", "определение"],
          ["\\vec E=\\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{q}{r^{3}}\\,\\vec r", "nuqtaviy zaryad maydoni", "field of a point charge", "поле точечного заряда"],
          ["[E]=\\dfrac{\\text{N}}{\\text{C}}=\\dfrac{\\text{V}}{\\text{m}}", "birligi", "unit", "единица"]],
      a: "el_pointE" }),
    s({ t: ["Kuch chiziqlari", "Field lines", "Силовые линии"],
      p: [["Urinmasi har nuqtada E yo‘nalishi bilan mos", "Musbat zaryaddan chiqib, manfiyga kiradi", "Zichligi E ga proporsional; chiziqlar kesishmaydi"],
          ["The tangent at each point gives the direction of E", "They start on positive and end on negative charges", "Their density is proportional to E; lines never cross"],
          ["Касательная в каждой точке совпадает с направлением E", "Начинаются на положительных и кончаются на отрицательных зарядах", "Густота пропорциональна E; линии не пересекаются"]],
      n: ["Faradey maydonni ko‘rgazmali tasvirlash uchun kuch chiziqlarini kiritdi. Kuch chizig‘i shunday chiziqki, uning har bir nuqtasidagi urinmasi shu nuqtadagi kuchlanganlik vektori yo‘nalishi bilan mos keladi. Chiziqlarga yo‘nalish beriladi: ular musbat zaryadlardan boshlanib, manfiy zaryadlarda tugaydi yoki cheksizlikka ketadi. Maydon kuchli bo‘lgan joyda chiziqlar zichroq chiziladi: kuch chiziqlariga perpendikulyar birlik yuzani kesib o‘tuvchi chiziqlar soni E ga proporsional qilib olinadi. Kuch chiziqlari hech qachon kesishmaydi, chunki har bir nuqtada maydon yagona yo‘nalishga ega. Elektrostatik maydon kuch chiziqlari yopiq bo‘lmaydi — bu maydonning potensialligi bilan bog‘liq, buni keyinroq isbotlaymiz. Rasmda yakka musbat va manfiy zaryadlar maydoni ko‘rsatilgan.",
          "To picture the field, Faraday introduced field lines. A field line is a line whose tangent at each point coincides with the direction of the field vector at that point. The lines are given a direction: they start on positive charges and end on negative charges or go off to infinity. Where the field is strong the lines are drawn more densely: the number of lines crossing a unit area perpendicular to them is taken proportional to E. Field lines never cross, because at each point the field has a single direction. Field lines of an electrostatic field are never closed; this is linked to the field being potential, which we shall prove later. The picture shows the fields of a single positive and a single negative charge.",
          "Для наглядного изображения поля Фарадей ввёл силовые линии. Силовая линия — это линия, касательная к которой в каждой точке совпадает с направлением вектора напряжённости в этой точке. Линиям приписывают направление: они начинаются на положительных зарядах и кончаются на отрицательных или уходят в бесконечность. Где поле сильнее, линии рисуют гуще: число линий, пересекающих единичную площадку, перпендикулярную им, берут пропорциональным E. Силовые линии никогда не пересекаются, так как в каждой точке поле имеет единственное направление. Силовые линии электростатического поля не бывают замкнутыми — это связано с потенциальностью поля, что мы докажем позже. На рисунке показаны поля одиночных положительного и отрицательного зарядов."],
      d: [["def", "Kuch chizig‘i — har bir nuqtasidagi urinmasi kuchlanganlik vektori yo‘nalishi bilan mos keladigan chiziq.", "A field line is a line whose tangent at each point gives the direction of the field strength vector.", "Силовая линия — линия, касательная к которой в каждой точке совпадает с направлением вектора напряжённости."],
          ["rule", "Elektrostatik maydon kuch chiziqlari musbat zaryadlarda boshlanadi, manfiylarda tugaydi, kesishmaydi va yopiq bo‘lmaydi.", "Electrostatic field lines start on positive charges, end on negative ones, never cross and are never closed.", "Силовые линии электростатического поля начинаются на положительных зарядах, кончаются на отрицательных, не пересекаются и не замкнуты."]],
      e: [["\\dfrac{dN}{dS_{\\perp}}\\propto E", "chiziqlar zichligi maydon kuchiga proporsional", "line density is proportional to the field", "густота линий пропорциональна полю"],
          ["d\\vec l\\parallel\\vec E:\\quad \\dfrac{dx}{E_x}=\\dfrac{dy}{E_y}=\\dfrac{dz}{E_z}", "kuch chizig‘i tenglamasi", "equation of a field line", "уравнение силовой линии"]],
      a: "el_lines" }),
    s({ t: ["Maydonlar superpozitsiyasi", "Superposition of fields", "Суперпозиция полей"],
      p: [["Bir nechta zaryad maydoni: E = ΣEᵢ", "Bir xil zaryadlar orasida E = 0 nuqta bor", "Har xil zaryadlarda chiziqlar biridan ikkinchisiga o‘tadi"],
          ["Field of several charges: E = ΣEᵢ", "Between like charges there is a point where E = 0", "For unlike charges the lines run from one to the other"],
          ["Поле нескольких зарядов: E = ΣEᵢ", "Между одноимёнными зарядами есть точка, где E = 0", "У разноимённых зарядов линии идут от одного к другому"]],
      n: ["Kuchlar superpozitsiyasidan maydonlar superpozitsiyasi kelib chiqadi: bir nechta zaryad hosil qilgan maydon kuchlanganligi har bir zaryad alohida hosil qilgan kuchlanganliklarning vektor yig‘indisiga teng. Ikki bir xil musbat zaryad uchun ular o‘rtasida maydon nolga teng bo‘lgan nuqta bor — u yerda chiziqlar bir-birini itaradi va zichlik nol bo‘ladi. Uzoq masofada esa sistema yig‘indi zaryadi 2q bo‘lgan bitta nuqtaviy zaryad kabi ko‘rinadi. Ikki har xil ishorali zaryad uchun kuch chiziqlari musbatdan chiqib, manfiyga kiradi va ular orasidagi sohada maydon ayniqsa kuchli. Superpozitsiya prinsipi har qanday murakkab zaryadlar sistemasi maydonini topish usulini beradi: zaryadlarni bo‘laklarga ajratamiz va ularning maydonlarini qo‘shamiz yoki integrallaymiz.",
          "Superposition of forces implies superposition of fields: the field of several charges equals the vector sum of the fields each charge would create alone. For two like positive charges there is a point between them where the field is zero; there the lines push each other apart and their density is zero. Far away the system looks like a single point charge of total charge 2q. For two charges of opposite sign the field lines leave the positive charge and enter the negative one, and the field is especially strong in the region between them. The superposition principle gives a method for finding the field of any complicated system of charges: we divide the charges into pieces and add or integrate their fields.",
          "Из суперпозиции сил следует суперпозиция полей: напряжённость поля нескольких зарядов равна векторной сумме напряжённостей, создаваемых каждым зарядом в отдельности. У двух одноимённых положительных зарядов между ними есть точка, где поле равно нулю: там линии расталкивают друг друга, и их густота равна нулю. Издалека же система выглядит как один точечный заряд 2q. У двух разноимённых зарядов силовые линии выходят из положительного и входят в отрицательный, а в области между ними поле особенно сильное. Принцип суперпозиции даёт метод нахождения поля любой сложной системы зарядов: заряды разбивают на части и складывают или интегрируют их поля."],
      d: [["law", "Maydonlar superpozitsiyasi: zaryadlar sistemasi maydoni har bir zaryad maydonlarining vektor yig‘indisiga teng.", "Superposition of fields: the field of a system of charges is the vector sum of the fields of the individual charges.", "Суперпозиция полей: поле системы зарядов равно векторной сумме полей отдельных зарядов."]],
      e: [["\\vec E=\\sum_i\\vec E_i=\\dfrac{1}{4\\pi\\varepsilon_0}\\sum_i\\dfrac{q_i\\,\\vec r_i}{r_i^{3}}", "diskret zaryadlar", "discrete charges", "дискретные заряды"],
          ["\\vec E=\\dfrac{1}{4\\pi\\varepsilon_0}\\int\\dfrac{\\vec r\\,dq}{r^{3}}", "uzluksiz taqsimot", "continuous distribution", "непрерывное распределение"],
          ["r\\gg l:\\ \\vec E\\approx\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q\\,\\vec r}{r^{3}},\\ Q=\\sum q_i", "uzoqda — nuqtaviy zaryad kabi", "far away it looks like a point charge", "вдали — как точечный заряд"]],
      a: "el_twoq" }),
    s({ t: ["Elektr dipol", "The electric dipole", "Электрический диполь"],
      p: [["Kattaligi teng, ishorasi qarama-qarshi ikki zaryad", "Dipol momenti p = ql, −q dan +q ga yo‘nalgan", "O‘qda E = 2kp/r³, maydon r³ ga teskari kamayadi"],
          ["Two charges equal in size and opposite in sign", "Dipole moment p = ql, pointing from −q to +q", "On the axis E = 2kp/r³; the field falls as 1/r³"],
          ["Два равных по модулю разноимённых заряда", "Дипольный момент p = ql, направлен от −q к +q", "На оси E = 2kp/r³; поле убывает как 1/r³"]],
      n: ["Elektr dipol — bir-biridan kichik l masofada joylashgan, kattaligi teng va ishorasi qarama-qarshi ikki nuqtaviy zaryad sistemasi. Uni tavsiflovchi asosiy kattalik — dipol momenti p = ql, manfiy zaryaddan musbat zaryadga yo‘nalgan vektor. Dipollar fizikada juda keng tarqalgan: suv molekulasi doimiy dipol momentiga ega, tashqi maydonda esa har qanday atom induksiyalangan dipolga aylanadi. Dipol o‘qida, markazdan r ≫ l masofada ikki zaryad maydonlari ayirmasini hisoblaymiz: E = kq[1/(r − l/2)² − 1/(r + l/2)²] ≈ 2kql/r³. Demak, dipol maydoni nuqtaviy zaryadnikiga qaraganda tezroq, masofa kubiga teskari kamayadi, chunki uzoqdan qaraganda ikki zaryad bir-birini deyarli kompensatsiyalaydi. Maydon dipol momenti bilan to‘liq aniqlanadi — alohida q va l emas.",
          "An electric dipole is a system of two point charges, equal in size and opposite in sign, a small distance l apart. The main quantity describing it is the dipole moment p = ql, a vector pointing from the negative charge to the positive one. Dipoles are very common in physics: the water molecule has a permanent dipole moment, and in an external field any atom becomes an induced dipole. On the dipole axis, at a distance r ≫ l from the centre, we compute the difference of the two charges' fields: E = kq[1/(r − l/2)² − 1/(r + l/2)²] ≈ 2kql/r³. So the dipole field falls faster than that of a point charge, as the inverse cube of the distance, because from far away the two charges almost cancel. The field is fixed entirely by the dipole moment, not by q and l separately.",
          "Электрический диполь — система двух равных по модулю разноимённых точечных зарядов, находящихся на малом расстоянии l друг от друга. Основная характеристика — дипольный момент p = ql, вектор, направленный от отрицательного заряда к положительному. Диполи очень распространены в физике: молекула воды обладает постоянным дипольным моментом, а во внешнем поле любой атом становится индуцированным диполем. На оси диполя на расстоянии r ≫ l от центра вычислим разность полей двух зарядов: E = kq[1/(r − l/2)² − 1/(r + l/2)²] ≈ 2kql/r³. Итак, поле диполя убывает быстрее, чем поле точечного заряда, — обратно пропорционально кубу расстояния, потому что издалека два заряда почти компенсируют друг друга. Поле полностью определяется дипольным моментом, а не q и l по отдельности."],
      d: [["def", "Elektr dipol — o‘zaro kichik l masofada joylashgan +q va −q zaryadlar sistemasi; dipol momenti p = ql, −q dan +q ga yo‘nalgan.", "An electric dipole is a pair of charges +q and −q a small distance l apart; its dipole moment p = ql points from −q to +q.", "Электрический диполь — система зарядов +q и −q на малом расстоянии l; дипольный момент p = ql направлен от −q к +q."]],
      e: [["\\vec p=q\\,\\vec l", "dipol momenti, C·m", "dipole moment, C·m", "дипольный момент, Кл·м"],
          ["E_{\\parallel}=kq\\left[\\dfrac{1}{(r-\\frac{l}{2})^{2}}-\\dfrac{1}{(r+\\frac{l}{2})^{2}}\\right]=\\dfrac{2kq\\,r\\,l}{(r^{2}-\\frac{l^{2}}{4})^{2}}", "o‘qdagi maydon, aniq", "field on the axis, exact", "поле на оси, точно"],
          ["r\\gg l:\\quad E_{\\parallel}\\approx\\dfrac{2kp}{r^{3}}", "uzoqda", "far away", "вдали"]],
      a: "el_dipole" }),
    s({ t: ["Dipol maydoni: umumiy formula", "The dipole field: the general formula", "Поле диполя: общая формула"],
      p: [["Perpendikulyar o‘qda E = kp/r³, p ga qarama-qarshi", "Ixtiyoriy nuqtada E = (kp/r³)√(1 + 3cos²θ)", "Vektor shakl: E = k[3(p·r)r/r⁵ − p/r³]"],
          ["On the perpendicular bisector E = kp/r³, opposite to p", "At any point E = (kp/r³)√(1 + 3cos²θ)", "Vector form: E = k[3(p·r)r/r⁵ − p/r³]"],
          ["На перпендикуляре E = kp/r³, против p", "В произвольной точке E = (kp/r³)√(1 + 3cos²θ)", "Векторная форма: E = k[3(p·r)r/r⁵ − p/r³]"]],
      n: ["Dipol o‘qiga perpendikulyar va uning markazidan o‘tgan tekislikda har ikki zaryaddan masofa bir xil. Ikki maydon vektorining tik tashkil etuvchilari bir-birini yo‘qotadi, o‘qqa parallel tashkil etuvchilari esa qo‘shiladi va natija E = kp/r³, dipol momentiga qarama-qarshi yo‘nalgan. Bu o‘qdagi maydondan ikki marta kichik. Ixtiyoriy nuqtada dipol momentini ikki tashkil etuvchiga — r bo‘ylab p cos θ va unga tik p sin θ ga ajratib, har biri uchun yuqoridagi natijalardan foydalanamiz. Radial tashkil etuvchi E_r = 2kp cos θ/r³, ko‘ndalangi E_θ = kp sin θ/r³ bo‘ladi va kuchlanganlik moduli E = (kp/r³)√(1 + 3cos²θ). Vektor shaklda E = k[3(p·r)r/r⁵ − p/r³]. Bu formula molekulalar o‘zaro ta’siri, dielektriklarni qutblash va antennalar nazariyasida qo‘llaniladi.",
          "In the plane perpendicular to the dipole axis through its centre, both charges are at the same distance. The components of the two field vectors perpendicular to the axis cancel, while those parallel to it add, giving E = kp/r³, directed opposite to the dipole moment. This is half the field on the axis. At an arbitrary point we split the dipole moment into two components, p cos θ along r and p sin θ perpendicular to it, and use the results above for each. The radial component is E_r = 2kp cos θ/r³, the transverse one E_θ = kp sin θ/r³, and the magnitude is E = (kp/r³)√(1 + 3cos²θ). In vector form E = k[3(p·r)r/r⁵ − p/r³]. This formula is used in the theory of molecular interactions, the polarisation of dielectrics and antennas.",
          "В плоскости, перпендикулярной оси диполя и проходящей через его центр, оба заряда находятся на одинаковом расстоянии. Составляющие двух векторов поля, перпендикулярные оси, взаимно уничтожаются, а параллельные оси складываются, и получается E = kp/r³, направленное против дипольного момента. Это вдвое меньше поля на оси. В произвольной точке разложим дипольный момент на две составляющие — p cos θ вдоль r и p sin θ перпендикулярно — и используем для каждой полученные результаты. Радиальная составляющая E_r = 2kp cos θ/r³, поперечная E_θ = kp sin θ/r³, а модуль E = (kp/r³)√(1 + 3cos²θ). В векторной форме E = k[3(p·r)r/r⁵ − p/r³]. Эта формула применяется в теории межмолекулярного взаимодействия, поляризации диэлектриков и антенн."],
      d: [["rule", "Dipol maydoni r³ ga teskari kamayadi; o‘qdagi maydon perpendikulyar o‘qdagidan ikki marta katta.", "The dipole field falls as 1/r³; the field on the axis is twice that on the perpendicular bisector.", "Поле диполя убывает как 1/r³; поле на оси вдвое больше поля на перпендикуляре."]],
      e: [["E_{\\perp}=2kq\\,\\dfrac{l/2}{(r^{2}+l^{2}/4)^{3/2}}\\approx\\dfrac{kp}{r^{3}}", "perpendikulyar o‘qda", "on the perpendicular bisector", "на перпендикуляре"],
          ["E_r=\\dfrac{2kp\\cos\\theta}{r^{3}},\\quad E_{\\theta}=\\dfrac{kp\\sin\\theta}{r^{3}}", "tashkil etuvchilar", "components", "составляющие"],
          ["E=\\dfrac{kp}{r^{3}}\\sqrt{1+3\\cos^{2}\\theta}", "modul", "magnitude", "модуль"],
          ["\\vec E=\\dfrac{1}{4\\pi\\varepsilon_0}\\left[\\dfrac{3(\\vec p\\cdot\\vec r)\\vec r}{r^{5}}-\\dfrac{\\vec p}{r^{3}}\\right]", "vektor shakl", "vector form", "векторная форма"]],
      a: "el_dipole" }),
    s({ t: ["Dipol tashqi maydonda", "A dipole in an external field", "Диполь во внешнем поле"],
      p: [["Bir jinsli maydonda kuchlar jufti: M = p × E", "Potensial energiya W = −p·E", "Bir jinsli bo‘lmagan maydonda dipol kuchli maydon tomon tortiladi"],
          ["In a uniform field a couple acts: M = p × E", "Potential energy W = −p·E", "In a non-uniform field the dipole is pulled towards stronger field"],
          ["В однородном поле действует пара сил: M = p × E", "Потенциальная энергия W = −p·E", "В неоднородном поле диполь втягивается в область сильного поля"]],
      n: ["Bir jinsli tashqi maydonga joylashtirilgan dipolning zaryadlariga qE va −qE kuchlar ta’sir qiladi. Ularning yig‘indisi nol, lekin ular kuchlar juftini hosil qiladi va aylantiruvchi moment M = p × E, moduli pE sin θ. Bu moment dipolni maydon bo‘ylab burishga intiladi: θ = 0 da muvozanat turg‘un, θ = π da esa noturg‘un. Dipolni burishda bajarilgan ishdan uning potensial energiyasi W = −pE cos θ = −p·E kelib chiqadi; maydon bo‘ylab joylashganda energiya eng kichik. Rasmda maydondagi dipol muvozanat holati atrofida tebranadi. Agar maydon bir jinsli bo‘lmasa, zaryadlarga ta’sir kuchlari teng bo‘lmaydi va natijaviy kuch F = (p·∇)E paydo bo‘ladi. Maydon bo‘ylab joylashgan dipol kuchli maydon sohasiga tortiladi — shuning uchun zaryadlangan taroq qog‘oz bo‘laklarini tortadi.",
          "When a dipole is placed in a uniform external field, forces qE and −qE act on its charges. Their sum is zero, but they form a couple with torque M = p × E, of magnitude pE sin θ. This torque tends to turn the dipole along the field: at θ = 0 the equilibrium is stable, at θ = π unstable. The work done in turning the dipole gives its potential energy W = −pE cos θ = −p·E; the energy is lowest when the dipole lies along the field. In the picture the dipole oscillates about its equilibrium position. If the field is not uniform, the forces on the charges are unequal and a net force F = (p·∇)E appears. A dipole aligned with the field is pulled into the region of stronger field; that is why a charged comb attracts bits of paper.",
          "На заряды диполя, помещённого в однородное внешнее поле, действуют силы qE и −qE. Их сумма равна нулю, но они образуют пару сил с вращающим моментом M = p × E, по модулю pE sin θ. Этот момент стремится повернуть диполь вдоль поля: при θ = 0 равновесие устойчиво, при θ = π неустойчиво. Из работы по повороту диполя следует его потенциальная энергия W = −pE cos θ = −p·E; энергия минимальна, когда диполь расположен вдоль поля. На рисунке диполь в поле колеблется около положения равновесия. Если поле неоднородно, силы на заряды не равны и возникает результирующая сила F = (p·∇)E. Диполь, ориентированный по полю, втягивается в область более сильного поля — поэтому заряженная расчёска притягивает кусочки бумаги."],
      d: [["law", "Bir jinsli maydonda dipolga aylantiruvchi moment M = p × E ta’sir qiladi; natijaviy kuch nolga teng.", "In a uniform field a dipole feels a torque M = p × E; the net force is zero.", "В однородном поле на диполь действует вращающий момент M = p × E; результирующая сила равна нулю."],
          ["rule", "Dipol energiyasi W = −p·E maydon bo‘ylab joylashganda eng kichik — bu turg‘un muvozanat holati.", "The dipole energy W = −p·E is lowest when it lies along the field: this is the stable equilibrium.", "Энергия диполя W = −p·E минимальна при ориентации вдоль поля — это устойчивое равновесие."]],
      e: [["\\vec M=\\vec p\\times\\vec E,\\quad M=pE\\sin\\theta", "aylantiruvchi moment", "torque", "вращающий момент"],
          ["W=\\int_{\\pi/2}^{\\theta}pE\\sin\\theta'\\,d\\theta'=-pE\\cos\\theta=-\\vec p\\cdot\\vec E", "potensial energiya", "potential energy", "потенциальная энергия"],
          ["\\vec F=(\\vec p\\cdot\\nabla)\\vec E,\\quad F_x=p\\,\\dfrac{\\partial E}{\\partial x}", "notekis maydonda kuch", "force in a non-uniform field", "сила в неоднородном поле"]],
      a: "el_dipoleTorque" }),
    s({ t: ["Zaryadlangan halqa o‘qidagi maydon", "Field on the axis of a charged ring", "Поле на оси заряженного кольца"],
      p: [["Halqani dq bo‘laklarga ajratamiz", "Ko‘ndalang tashkil etuvchilar simmetriya tufayli yo‘qoladi", "E = kqx/(x² + R²)^(3/2), maksimum x = R/√2 da"],
          ["We divide the ring into pieces dq", "Transverse components cancel by symmetry", "E = kqx/(x² + R²)^(3/2), maximum at x = R/√2"],
          ["Разбиваем кольцо на части dq", "Поперечные составляющие компенсируются по симметрии", "E = kqx/(x² + R²)^(3/2), максимум при x = R/√2"]],
      n: ["Uzluksiz taqsimlangan zaryad maydonini hisoblashning birinchi misoli — radiusi R bo‘lgan, q zaryad bir tekis taqsimlangan yupqa halqa. Halqa o‘qida markazdan x masofadagi nuqtani olamiz. Halqani kichik dq bo‘laklarga ajratamiz; har biri dE = k dq/(x² + R²) maydon beradi. Simmetriya tufayli o‘qqa tik tashkil etuvchilar juft-juft bo‘lib yo‘qoladi, o‘q bo‘ylab tashkil etuvchilar esa qo‘shiladi va har biri dE·cos α = dE·x/√(x² + R²). Barcha bo‘laklar bo‘yicha yig‘ib, E = kqx/(x² + R²)^(3/2) ni olamiz. Halqa markazida maydon nolga teng, uzoqda x ≫ R da esa E ≈ kq/x² — nuqtaviy zaryad maydoni. Oraliqda maydon maksimumga ega: hosilani nolga tenglab, x = R/√2 topiladi. Grafikda shu maksimum ko‘rinadi.",
          "Our first example of the field of a continuous charge is a thin ring of radius R carrying a uniformly spread charge q. Take a point on the axis at a distance x from the centre. Divide the ring into small pieces dq; each gives a field dE = k dq/(x² + R²). By symmetry the components perpendicular to the axis cancel in pairs, while those along the axis add, each equal to dE·cos α = dE·x/√(x² + R²). Summing over all pieces gives E = kqx/(x² + R²)^(3/2). At the centre of the ring the field is zero, and far away, for x ≫ R, E ≈ kq/x², the field of a point charge. In between the field has a maximum: setting the derivative to zero gives x = R/√2. The graph shows this maximum.",
          "Первый пример расчёта поля непрерывно распределённого заряда — тонкое кольцо радиуса R с равномерно распределённым зарядом q. Возьмём точку на оси на расстоянии x от центра. Разобьём кольцо на малые части dq; каждая создаёт поле dE = k dq/(x² + R²). По симметрии составляющие, перпендикулярные оси, попарно уничтожаются, а составляющие вдоль оси складываются, каждая равна dE·cos α = dE·x/√(x² + R²). Суммируя по всем частям, получаем E = kqx/(x² + R²)^(3/2). В центре кольца поле равно нулю, а вдали, при x ≫ R, E ≈ kq/x² — поле точечного заряда. Между ними поле имеет максимум: приравнивая производную нулю, находим x = R/√2. График показывает этот максимум."],
      d: [["rule", "Simmetrik zaryad taqsimotida maydonning simmetriyaga ko‘ra yo‘qoladigan tashkil etuvchilarini oldindan tashlab yuborish hisobni soddalashtiradi.", "For a symmetric charge distribution, dropping the field components that cancel by symmetry simplifies the calculation.", "Для симметричного распределения заряда расчёт упрощается, если сразу отбросить компоненты поля, исчезающие по симметрии."]],
      e: [["dE_x=\\dfrac{k\\,dq}{x^{2}+R^{2}}\\cdot\\dfrac{x}{\\sqrt{x^{2}+R^{2}}}", "o‘q bo‘ylab tashkil etuvchi", "component along the axis", "составляющая вдоль оси"],
          ["E=\\int dE_x=\\dfrac{kqx}{(x^{2}+R^{2})^{3/2}}", "halqa o‘qidagi maydon", "field on the ring's axis", "поле на оси кольца"],
          ["\\dfrac{dE}{dx}=0\\ \\Rightarrow\\ x_{m}=\\dfrac{R}{\\sqrt2}", "maksimum", "maximum", "максимум"]],
      a: "el_ring" }),
    s({ t: ["Cheksiz zaryadlangan ip maydoni", "Field of an infinite charged line", "Поле бесконечной заряженной нити"],
      p: [["Chiziqli zichlik λ, ipdan r masofadagi nuqta", "Bo‘ylama tashkil etuvchilar simmetriya tufayli yo‘qoladi", "E = 2kλ/r = λ/(2πε₀r)"],
          ["Linear density λ, point at distance r from the line", "Components along the line cancel by symmetry", "E = 2kλ/r = λ/(2πε₀r)"],
          ["Линейная плотность λ, точка на расстоянии r от нити", "Продольные составляющие компенсируются по симметрии", "E = 2kλ/r = λ/(2πε₀r)"]],
      n: ["Ikkinchi misol — chiziqli zichligi λ bo‘lgan cheksiz uzun to‘g‘ri ip. Ipdan r masofadagi P nuqtani olamiz va ipning dy uzunlikdagi elementini qaraymiz. Uning zaryadi λdy, maydoni dE = kλdy/(r² + y²). Ip P nuqtaga nisbatan simmetrik bo‘lgani uchun ip bo‘ylab tashkil etuvchilar yuqori va pastki elementlardan bir-birini yo‘qotadi, ipga tik tashkil etuvchilar esa qo‘shiladi. Integrallashni α burchak orqali qulay bajaramiz: y = r tg α, dy = r dα/cos²α, va dE_⊥ = (kλ/r) cos α dα. α ni −π/2 dan π/2 gacha integrallab, E = 2kλ/r = λ/(2πε₀r) ni olamiz. Demak, ip maydoni nuqtaviy zaryadnikidan sekinroq, masofaga teskari proporsional kamayadi. Keyingi ma’ruzalarda xuddi shu natijani Gauss teoremasi yordamida bir qatorda olamiz.",
          "The second example is an infinitely long straight line with linear charge density λ. Take a point P at a distance r from the line and consider an element of the line of length dy. Its charge is λdy and its field is dE = kλdy/(r² + y²). Since the line is symmetric about P, the components along the line from elements above and below cancel, while the components perpendicular to the line add. The integration is easiest in terms of the angle α: y = r tan α, dy = r dα/cos²α, and dE_⊥ = (kλ/r) cos α dα. Integrating α from −π/2 to π/2 gives E = 2kλ/r = λ/(2πε₀r). So the field of a line falls more slowly than that of a point charge, inversely with the distance. In the next lectures we shall obtain the same result in one line using Gauss's theorem.",
          "Второй пример — бесконечно длинная прямая нить с линейной плотностью заряда λ. Возьмём точку P на расстоянии r от нити и рассмотрим элемент нити длиной dy. Его заряд λdy, поле dE = kλdy/(r² + y²). Так как нить симметрична относительно P, продольные составляющие от верхних и нижних элементов взаимно уничтожаются, а перпендикулярные нити складываются. Интегрировать удобно по углу α: y = r tg α, dy = r dα/cos²α, и dE_⊥ = (kλ/r) cos α dα. Интегрируя α от −π/2 до π/2, получаем E = 2kλ/r = λ/(2πε₀r). Итак, поле нити убывает медленнее, чем поле точечного заряда, — обратно пропорционально расстоянию. На следующих лекциях тот же результат мы получим в одну строку с помощью теоремы Гаусса."],
      d: [["note", "Turli taqsimotlarda maydon har xil kamayadi: nuqtaviy zaryad 1/r², ip 1/r, cheksiz tekislik — masofaga bog‘liq emas, dipol 1/r³.", "Different distributions give different fall-off: point charge 1/r², line 1/r, infinite plane independent of distance, dipole 1/r³.", "Разные распределения дают разное убывание: точечный заряд 1/r², нить 1/r, бесконечная плоскость — не зависит от расстояния, диполь 1/r³."]],
      e: [["dE_{\\perp}=\\dfrac{k\\lambda\\,dy}{r^{2}+y^{2}}\\cos\\alpha", "element maydoni", "field of an element", "поле элемента"],
          ["y=r\\,\\mathrm{tg}\\,\\alpha\\ \\Rightarrow\\ dE_{\\perp}=\\dfrac{k\\lambda}{r}\\cos\\alpha\\,d\\alpha", "o‘zgaruvchini almashtirish", "change of variable", "замена переменной"],
          ["E=\\dfrac{k\\lambda}{r}\\int_{-\\pi/2}^{\\pi/2}\\cos\\alpha\\,d\\alpha=\\dfrac{2k\\lambda}{r}=\\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}", "natija", "result", "результат"]],
      a: "el_rod" }),
    s({ t: ["Xulosa", "Summary", "Итоги"],
      p: [["E = F/q₀; nuqtaviy zaryad: E = kq/r²", "Superpozitsiya: E = ΣEᵢ yoki ∫dE", "Dipol: p = ql, E ∝ 1/r³, M = p×E, W = −p·E"],
          ["E = F/q₀; point charge: E = kq/r²", "Superposition: E = ΣEᵢ or ∫dE", "Dipole: p = ql, E ∝ 1/r³, M = p×E, W = −p·E"],
          ["E = F/q₀; точечный заряд: E = kq/r²", "Суперпозиция: E = ΣEᵢ или ∫dE", "Диполь: p = ql, E ∝ 1/r³, M = p×E, W = −p·E"]],
      n: ["Xulosa qilamiz. Zaryad atrofida elektr maydon mavjud bo‘lib, uni kuchlanganlik vektori E = F/q₀ tavsiflaydi. Nuqtaviy zaryad maydoni kq/r², zaryadlar sistemasi maydoni esa superpozitsiya prinsipi bo‘yicha yig‘indi yoki integral orqali topiladi. Maydonni kuch chiziqlari bilan tasvirlaymiz: ular musbat zaryadlardan chiqib, manfiylarga kiradi, kesishmaydi va zichligi E ga proporsional. Elektr dipol dipol momenti p = ql bilan tavsiflanadi; uning maydoni r³ ga teskari kamayadi. Tashqi maydonda dipolga M = p × E moment ta’sir qiladi, energiyasi W = −p·E, notekis maydonda esa u kuchli maydon tomon tortiladi. Halqa va ip misollarida integrallash usulini ko‘rdik. Nazorat savollari: nima uchun kuch chiziqlari kesishmaydi? Dipol o‘qidagi va perpendikulyaridagi maydonlar nisbati qancha? Keyingi ma’ruzada maydon oqimi va Gauss teoremasini o‘rganamiz.",
          "To sum up. An electric field exists around a charge and is described by the field strength vector E = F/q₀. The field of a point charge is kq/r², and the field of a system of charges is found by the superposition principle as a sum or integral. We picture the field with field lines: they leave positive charges and enter negative ones, never cross, and their density is proportional to E. An electric dipole is described by its dipole moment p = ql; its field falls as 1/r³. In an external field a dipole feels a torque M = p × E, its energy is W = −p·E, and in a non-uniform field it is pulled towards stronger field. With the ring and the line we saw the integration method. Review questions: why do field lines never cross? What is the ratio of the dipole field on the axis to that on the perpendicular bisector? In the next lecture we study the flux of the field and Gauss's theorem.",
          "Подведём итоги. Вокруг заряда существует электрическое поле, которое характеризуется вектором напряжённости E = F/q₀. Поле точечного заряда равно kq/r², а поле системы зарядов находится по принципу суперпозиции как сумма или интеграл. Поле изображают силовыми линиями: они выходят из положительных зарядов и входят в отрицательные, не пересекаются, а их густота пропорциональна E. Электрический диполь характеризуется дипольным моментом p = ql; его поле убывает как 1/r³. Во внешнем поле на диполь действует момент M = p × E, его энергия W = −p·E, а в неоднородном поле он втягивается в область сильного поля. На примерах кольца и нити мы освоили метод интегрирования. Контрольные вопросы: почему силовые линии не пересекаются? Каково отношение поля диполя на оси к полю на перпендикуляре? На следующей лекции изучим поток поля и теорему Гаусса."],
      d: [["note", "Asosiy natijalar: E = kq/r²; halqa E = kqx/(x² + R²)^(3/2); ip E = λ/(2πε₀r); dipol E∥ = 2kp/r³, E⊥ = kp/r³.", "Key results: E = kq/r²; ring E = kqx/(x² + R²)^(3/2); line E = λ/(2πε₀r); dipole E∥ = 2kp/r³, E⊥ = kp/r³.", "Основные результаты: E = kq/r²; кольцо E = kqx/(x² + R²)^(3/2); нить E = λ/(2πε₀r); диполь E∥ = 2kp/r³, E⊥ = kp/r³."]],
      e: [["\\vec E=\\dfrac{\\vec F}{q_0}=\\sum_i\\dfrac{q_i\\,\\vec r_i}{4\\pi\\varepsilon_0 r_i^{3}}", "kuchlanganlik va superpozitsiya", "field strength and superposition", "напряжённость и суперпозиция"],
          ["\\vec M=\\vec p\\times\\vec E,\\quad W=-\\vec p\\cdot\\vec E", "dipol tashqi maydonda", "dipole in an external field", "диполь во внешнем поле"]],
      a: "el_twoq" }),
  ]);
})(window.ELM);
