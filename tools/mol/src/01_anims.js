/* Molekulyar fizika — slayd animatsiyalari */
(function (M) {
  const A = window.ANIMS = window.ANIMS || {};
  const { W, H, PI, TAU, tx, line, arr, cyc, panel, axes, rnd, gasPos, L } = M.draw;
  const maxw = (u) => 4 / Math.sqrt(PI) * u * u * Math.exp(-u * u); // u = v/v_eh

  /* bosh sahifa: qutidagi gaz va tezliklar gistogrammasi */
  A.molHero = (g, t, C) => {
    panel(g, C);
    const x0 = 40, y0 = 50, w = 250, h = 300, N = 70;
    g.strokeStyle = C.ink; g.lineWidth = 2.4; g.strokeRect(x0 - 6, y0 - 6, w + 12, h + 12);
    const bins = new Array(12).fill(0);
    for (let k = 0; k < N; k++) {
      const [x, y, vx, vy] = gasPos(k, t, x0, y0, w, h, 120);
      const sp = Math.hypot(vx, vy) * (0.6 + 0.8 * rnd(k + 9));
      bins[Math.min(11, Math.floor(sp / 18))]++;
      APP.draw.ball(g, x, y, 5, sp > 110 ? C.bad : sp > 60 ? C.signal : C.accent);
    }
    const ox = 330, oy = 350, gw = 190, gh = 210;
    axes(g, C, ox, oy, gw, gh, "v", "f(v)");
    const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60 * 3; pts.push([ox + u / 3 * gw, oy - maxw(u) / 0.84 * gh * 0.95]); }
    line(g, pts, C.accent, 2.6);
    tx(g, "f(v) ∝ v²·e^(−mv²/2kT)", 312, 46, { size: 14, weight: 700, fam: "mono" });
    tx(g, "pV = νRT", 330, 74, { size: 16, weight: 700, fam: "mono", color: C.signal });
  };

  /* gaz bosimi: porshenli silindrda zarbalar */
  A.mol_pressure = (g, t, C) => {
    panel(g, C);
    const x0 = 50, y0 = 70, w = 300, h = 280, N = 50;
    g.strokeStyle = C.ink; g.lineWidth = 3; line(g, [[x0, y0 - 10], [x0, y0 + h], [x0 + w + 40, y0 + h], [x0 + w + 40, y0 - 10]], C.ink, 3);
    const px = x0 + w + 6; g.fillStyle = C.metal; g.fillRect(px, y0 - 10, 26, h + 10); g.fillRect(px + 26, y0 + h / 2 - 8, 120, 16);
    let hits = 0;
    for (let k = 0; k < N; k++) { const [x, y, vx] = gasPos(k, t, x0 + 6, y0 + 6, w - 12, h - 12, 140); if (x > x0 + w - 12 && vx > 0) hits++; APP.draw.ball(g, x, y, 5, C.accent); }
    for (let k = 0; k < 5; k++) arr(g, px - 2, y0 + 30 + k * 55, px + 26, y0 + 30 + k * 55, C.signal, 1.6);
    tx(g, "p = F/S", 410, 290, { size: 18, weight: 700, fam: "mono" });
    tx(g, "p = ⅓·n·m₀·⟨v²⟩", 400, 322, { size: 15, weight: 700, fam: "mono", color: C.signal });
    tx(g, "p = n k T", 410, 352, { size: 16, weight: 700, fam: "mono", color: C.accent });
  };

  /* Broun harakati */
  A.mol_brown = (g, t, C) => {
    panel(g, C);
    const pts = []; let x = 280, y = 210;
    const n = Math.floor(cyc(t, 20) * 400) + 2;
    for (let k = 0; k < n; k++) { pts.push([x, y]); x += (rnd(k) - 0.5) * 34; y += (rnd(k + 900) - 0.5) * 34; x = Math.max(40, Math.min(520, x)); y = Math.max(40, Math.min(380, y)); }
    line(g, pts, C.muted, 1.2);
    for (let k = 0; k < 120; k++) { const [px, py] = gasPos(k, t, 24, 24, 512, 372, 160); g.fillStyle = "rgba(90,140,220,.35)"; g.beginPath(); g.arc(px, py, 2.2, 0, TAU); g.fill(); }
    const p = pts[pts.length - 1]; APP.draw.ball(g, p[0], p[1], 11, C.signal);
    tx(g, "⟨x²⟩ = 2Dt", 40, 390, { size: 16, weight: 700, fam: "mono" });
  };

  /* p–V diagramma: izojarayonlar */
  A.mol_iso = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 360, gw = 420, gh = 290;
    axes(g, C, ox, oy, gw, gh, "V", "p");
    const X = (V) => ox + V / 5 * gw, Y = (p) => oy - p / 5 * gh;
    [2, 4, 7].forEach((c, i) => { const pts = []; for (let V = 0.45; V <= 5; V += 0.05) pts.push([X(V), Y(Math.min(5, c / V))]); line(g, pts, C.grid, 1.4, [4, 4]); tx(g, "T" + (i + 1), X(4.8) - 6, Y(c / 4.8) - 6, { size: 12, color: C.muted }); });
    const ph = Math.floor(t / 4) % 4, q = cyc(t, 4);
    const lab = [{ uz: "izoterma: T = const, pV = const", en: "isotherm: T = const, pV = const", ru: "изотерма: T = const, pV = const" }, { uz: "izobara: p = const, V/T = const", en: "isobar: p = const, V/T = const", ru: "изобара: p = const, V/T = const" }, { uz: "izoxora: V = const, p/T = const", en: "isochore: V = const, p/T = const", ru: "изохора: V = const, p/T = const" }, { uz: "adiabata: pV^γ = const", en: "adiabat: pV^γ = const", ru: "адиабата: pV^γ = const" }][ph];
    let pts = [], P;
    if (ph === 0) { for (let V = 1; V <= 1 + 3 * q; V += 0.03) pts.push([X(V), Y(4 / V)]); }
    else if (ph === 1) { pts = [[X(1), Y(2.5)], [X(1 + 3 * q), Y(2.5)]]; }
    else if (ph === 2) { pts = [[X(2.5), Y(0.8)], [X(2.5), Y(0.8 + 3.4 * q)]]; }
    else { for (let V = 1; V <= 1 + 3 * q; V += 0.03) pts.push([X(V), Y(4 / Math.pow(V, 1.4))]); }
    line(g, pts, C.signal, 3); P = pts[pts.length - 1]; if (P) APP.draw.ball(g, P[0], P[1], 6, C.signal);
    tx(g, L(lab), 110, 60, { size: 15, weight: 700 });
  };

  /* Maksvell taqsimoti: ikki harorat va xarakterli tezliklar */
  A.mol_maxwell = (g, t, C) => {
    panel(g, C);
    const ox = 60, oy = 350, gw = 450, gh = 270, vmax = 1600;
    axes(g, C, ox, oy, gw, gh, "v, m/s", "f(v)");
    const T2 = 300 + 400 * (0.5 - 0.5 * Math.cos(TAU * cyc(t, 8)));
    const vp = (T) => Math.sqrt(2 * 8.314 * T / 0.028);
    const ref = maxw(1) / vp(300), F = (v, v0) => maxw(v / v0) / v0 / ref * gh * 0.9;
    const curve = (T, col) => { const v0 = vp(T), pts = []; for (let i = 0; i <= 160; i++) { const v = i / 160 * vmax; pts.push([ox + v / vmax * gw, oy - F(v, v0)]); } line(g, pts, col, 2.6); return v0; };
    const v1 = curve(300, C.accent), v2 = curve(T2, C.bad);
    [[v1, C.accent], [v2, C.bad]].forEach(([v0, col]) => { [1, 1.128, 1.2247].forEach((k) => { const v = k * v0, x = ox + v / vmax * gw; line(g, [[x, oy], [x, oy - F(v, v0)]], col, 1, [3, 3]); }); });
    for (let v = 0; v <= vmax; v += 400) tx(g, String(v), ox + v / vmax * gw, oy + 18, { size: 11, align: "center", fam: "mono", color: C.muted });
    tx(g, "N₂: T₁ = 300 K", 320, 70, { size: 14, weight: 700, color: C.accent });
    tx(g, "T₂ = " + Math.round(T2) + " K", 320, 94, { size: 14, weight: 700, color: C.bad });
    tx(g, "v_eh : ⟨v⟩ : v_kv = 1 : 1,13 : 1,22", 260, 124, { size: 13, fam: "mono", color: C.muted });
  };

  /* Shtern tajribasi */
  A.mol_stern = (g, t, C) => {
    panel(g, C);
    const cx = 240, cy = 210, R = 150, r0 = 30, w = 1.2;
    const a = t * w;
    g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r0, 0, TAU); g.stroke();
    g.fillStyle = C.bad; g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill();
    // tirqish aylanadi
    const sx = cx + r0 * Math.cos(a), sy = cy + r0 * Math.sin(a); g.fillStyle = C.surface; g.beginPath(); g.arc(sx, sy, 5, 0, TAU); g.fill();
    for (let k = 0; k < 6; k++) { const q = cyc(t + k * 0.13, 0.8); const aa = a - k * 0.25; const r = r0 + q * (R - r0); APP.draw.ball(g, cx + r * Math.cos(aa), cy + r * Math.sin(aa), 3.5, C.signal, false); }
    // cho‘kma: yoy bo‘ylab taqsimot
    for (let k = 0; k < 80; k++) { const d = 0.2 + 0.6 * maxw(0.4 + k / 40) ; const aa = a - 0.3 - k * 0.012; g.fillStyle = `rgba(200,150,30,${Math.min(1, d)})`; g.beginPath(); g.arc(cx + (R - 4) * Math.cos(aa), cy + (R - 4) * Math.sin(aa), 3, 0, TAU); g.fill(); }
    tx(g, "Δs = ω R (R − r) / v", 360, 90, { size: 15, weight: 700, fam: "mono" });
    tx(g, "Ag, T ≈ 1500 K", 400, 120, { size: 13, color: C.muted });
  };

  /* Bolsman taqsimoti: og‘irlik maydonida zarralar */
  A.mol_baro = (g, t, C) => {
    panel(g, C);
    const x0 = 50, y0 = 40, w = 240, h = 330;
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
    for (let k = 0; k < 160; k++) {
      const hh = -Math.log(1 - rnd(k) * 0.98) / 2.2; // eksponensial
      const y = y0 + h - 6 - Math.min(0.98, hh) * (h - 12) + 4 * Math.sin(t * 3 + k);
      const x = x0 + 6 + ((rnd(k + 7) * (w - 12) + t * 40 * (rnd(k + 3) - 0.5)) % (w - 12) + (w - 12)) % (w - 12);
      g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill();
    }
    const ox = 340, oy = 370, gw = 180, gh = 330;
    arr(g, ox, oy, ox + gw, oy, C.ink, 1.4); arr(g, ox, oy, ox, oy - gh, C.ink, 1.4);
    tx(g, "n", ox + gw - 8, oy + 18, { weight: 700 }); tx(g, "h", ox - 18, oy - gh + 10, { weight: 700 });
    const pts = []; for (let i = 0; i <= 60; i++) { const hh = i / 60; pts.push([ox + Math.exp(-2.2 * hh) * (gw - 20), oy - hh * (gh - 20)]); } line(g, pts, C.signal, 2.6);
    tx(g, "n = n₀e^(−m₀gh/kT)", 50, 396, { size: 14, weight: 700, fam: "mono" });
  };

  /* erkinlik darajalari: ikki atomli molekula */
  A.mol_dof = (g, t, C) => {
    panel(g, C);
    const ph = Math.floor(t / 4) % 3;
    const cx = 200 + (ph === 0 ? 80 * Math.sin(t * 1.4) : 0), cy = 210 + (ph === 0 ? 40 * Math.cos(t * 1.1) : 0);
    const a = ph === 1 ? t * 2 : 0.3, d = 60 + (ph === 2 ? 14 * Math.sin(t * 10) : 0);
    const x1 = cx - d / 2 * Math.cos(a), y1 = cy - d / 2 * Math.sin(a), x2 = cx + d / 2 * Math.cos(a), y2 = cy + d / 2 * Math.sin(a);
    if (ph === 2) APP.draw.spring(g, x1, y1, x2, y2, 6, 6, C.ink, 1.6); else line(g, [[x1, y1], [x2, y2]], C.ink, 3);
    APP.draw.ball(g, x1, y1, 20, C.accent); APP.draw.ball(g, x2, y2, 20, C.bad);
    const lab = [{ uz: "ilgarilanma: 3 ta", en: "translational: 3", ru: "поступательные: 3" }, { uz: "aylanma: 2 ta", en: "rotational: 2", ru: "вращательные: 2" }, { uz: "tebranma: 1 ta (2 marta hisoblanadi, yuqori T da)", en: "vibrational: 1 (counted twice, at high T)", ru: "колебательная: 1 (считается дважды, при высоких T)" }][ph];
    tx(g, L(lab), 40, 60, { size: 16, weight: 700 });
    tx(g, "⟨ε⟩ = (i/2) kT", 360, 330, { size: 17, weight: 700, fam: "mono" });
    tx(g, "i = 3 · 5 · 6", 360, 360, { size: 15, fam: "mono", color: C.muted });
  };

  /* vodorod issiqlik sig‘imining haroratga bog‘liqligi */
  A.mol_cv = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 350, gw = 440, gh = 260;
    axes(g, C, ox, oy, gw, gh, "lg T", "C_V/R");
    const X = (lt) => ox + (lt - 1) / 3 * gw, Y = (c) => oy - c / 4 * gh;
    const s = (x, x0, w) => 1 / (1 + Math.exp(-(x - x0) / w));
    const cv = (lt) => 1.5 + s(lt, Math.log10(85), 0.12) + s(lt, Math.log10(6000), 0.12);
    const pts = []; for (let i = 0; i <= 200; i++) { const lt = 1 + 3 * i / 200; pts.push([X(lt), Y(cv(lt))]); } line(g, pts, C.accent, 2.8);
    [1.5, 2.5, 3.5].forEach((c) => { line(g, [[ox, Y(c)], [ox + gw, Y(c)]], C.grid, 1, [4, 4]); tx(g, String(c).replace(".", ","), ox - 30, Y(c) + 4, { size: 12, fam: "mono" }); });
    ["10", "10²", "10³", "10⁴"].forEach((s, k) => tx(g, s, X(k + 1) - 8, oy + 18, { size: 12, fam: "mono", color: C.muted }));
    const lt = 1 + 3 * cyc(t, 8); APP.draw.ball(g, X(lt), Y(cv(lt)), 6, C.signal);
    tx(g, "H₂", 90, 60, { size: 18, weight: 700 });
    tx(g, "T = " + Math.round(Math.pow(10, lt)) + " K", 150, 60, { size: 15, fam: "mono", color: C.signal, weight: 700 });
  };

  /* erkin yugurish yo‘li */
  A.mol_free = (g, t, C) => {
    panel(g, C);
    const obs = []; for (let k = 0; k < 40; k++) obs.push([40 + rnd(k) * 480, 40 + rnd(k + 300) * 340]);
    obs.forEach(([x, y]) => { g.fillStyle = C.dark ? "#3a4560" : "#d4dbe8"; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); });
    // zigzag trayektoriya
    const pts = [[280, 210]]; let x = 280, y = 210;
    for (let k = 0; k < 14; k++) { const a = rnd(k + 77) * TAU, l = 30 + 60 * rnd(k + 33); x = Math.max(30, Math.min(530, x + l * Math.cos(a))); y = Math.max(30, Math.min(390, y + l * Math.sin(a))); pts.push([x, y]); }
    const q = cyc(t, 10) * (pts.length - 1), i = Math.floor(q), f = q - i;
    const shown = pts.slice(0, i + 1); const P = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; shown.push(P);
    line(g, shown, C.signal, 2); shown.slice(1, -1).forEach(([a, b]) => { g.strokeStyle = C.bad; g.lineWidth = 1.5; g.beginPath(); g.arc(a, b, 6, 0, TAU); g.stroke(); });
    APP.draw.ball(g, P[0], P[1], 8, C.signal);
    tx(g, "λ = 1 / (√2 π d² n)", 300, 400, { size: 16, weight: 700, fam: "mono", bg: C.surface });
  };

  /* diffuziya: ikki gazning aralashishi */
  A.mol_diff = (g, t, C) => {
    panel(g, C);
    const x0 = 40, y0 = 80, w = 480, h = 200, q = cyc(t, 12);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
    if (q < 0.08) line(g, [[x0 + w / 2, y0], [x0 + w / 2, y0 + h]], C.ink, 3);
    for (let k = 0; k < 120; k++) {
      const left = k < 60, spread = Math.sqrt(q) * 1.0;
      const base = left ? rnd(k) * 0.5 : 0.5 + rnd(k) * 0.5;
      let xr = base + (rnd(k + 400) - 0.5) * 2 * spread; xr = Math.abs(xr); xr = xr > 1 ? 2 - xr : xr; xr = Math.max(0.01, Math.min(0.99, xr));
      const y = y0 + 6 + rnd(k + 800) * (h - 12) + 3 * Math.sin(t * 5 + k);
      g.fillStyle = left ? C.accent : C.bad; g.beginPath(); g.arc(x0 + xr * w, y, 3.5, 0, TAU); g.fill();
    }
    const oy = 380, gh = 70; line(g, [[x0, oy], [x0 + w, oy]], C.ink, 1.2);
    const pts = []; for (let i = 0; i <= 80; i++) { const xx = i / 80; const z = (xx - 0.5) / Math.max(0.02, 0.35 * Math.sqrt(q)); const n = 0.5 * (1 - Math.tanh(1.2 * z)); pts.push([x0 + xx * w, oy - n * gh]); } line(g, pts, C.accent, 2.4);
    tx(g, "j = −D·dn/dx", 360, 60, { size: 16, weight: 700, fam: "mono" });
  };

  /* uch ko‘chish hodisasi: gradiyent va oqim */
  A.mol_transport = (g, t, C) => {
    panel(g, C);
    const rows = [["Fick", "j = −D · dn/dx", C.accent, { uz: "massa (diffuziya)", en: "mass (diffusion)", ru: "масса (диффузия)" }], ["Fourier", "q = −κ · dT/dx", C.bad, { uz: "energiya (issiqlik o‘tkazuvchanlik)", en: "energy (thermal conduction)", ru: "энергия (теплопроводность)" }], ["Newton", "F/S = −η · du/dz", C.signal, { uz: "impuls (qovushqoqlik)", en: "momentum (viscosity)", ru: "импульс (вязкость)" }]];
    rows.forEach(([nm, f, col, lab], i) => {
      const y = 70 + i * 115;
      const grd = g.createLinearGradient(40, 0, 300, 0); grd.addColorStop(0, col); grd.addColorStop(1, "rgba(255,255,255,0.05)");
      g.fillStyle = grd; g.globalAlpha = 0.35; g.fillRect(40, y, 260, 60); g.globalAlpha = 1;
      for (let k = 0; k < 4; k++) { const xx = 50 + ((t * 60 + k * 65) % 240); arr(g, xx, y + 30, xx + 20, y + 30, col, 2); }
      tx(g, nm, 320, y + 18, { size: 15, weight: 700, color: col }); tx(g, f, 320, y + 42, { size: 15, weight: 700, fam: "mono" }); tx(g, L(lab), 320, y + 64, { size: 12.5, color: C.muted });
    });
    tx(g, "D = ⅓⟨v⟩λ,  κ = ⅓ρ⟨v⟩λc_V,  η = ⅓ρ⟨v⟩λ", 40, 400, { size: 13.5, weight: 700, fam: "mono" });
  };

  /* Karno sikli */
  A.mol_carnot = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 360, gw = 430, gh = 290, gam = 1.4;
    axes(g, C, ox, oy, gw, gh, "V", "p");
    const X = (V) => ox + V / 7 * gw, Y = (p) => oy - p / 5 * gh;
    const V1 = 1, V2 = 2.2, T1 = 4.5, T2 = 3;
    const V3 = V2 * Math.pow(T1 / T2, 1 / (gam - 1)), V4 = V1 * Math.pow(T1 / T2, 1 / (gam - 1));
    const seg = [];
    const iso = (a, b, T) => { const r = []; for (let i = 0; i <= 40; i++) { const V = a + (b - a) * i / 40; r.push([X(V), Y(T / V)]); } return r; };
    const adi = (a, b, Ta) => { const K = Ta * Math.pow(a, gam - 1); const r = []; for (let i = 0; i <= 40; i++) { const V = a + (b - a) * i / 40; r.push([X(V), Y(K / Math.pow(V, gam))]); } return r; };
    const s1 = iso(V1, V2, T1), s2 = adi(V2, V3, T1), s3 = iso(V3, V4, T2), s4 = adi(V4, V1, T2);
    g.fillStyle = "rgba(35,72,208,.10)"; g.beginPath(); [...s1, ...s2, ...s3, ...s4].forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill();
    line(g, s1, C.bad, 2.6); line(g, s2, C.ink, 2); line(g, s3, C.accent, 2.6); line(g, s4, C.ink, 2);
    const all = [...s1, ...s2, ...s3, ...s4], P = all[Math.floor(cyc(t, 8) * all.length)];
    APP.draw.ball(g, P[0], P[1], 7, C.signal);
    tx(g, "T₁, Q₁", X(1.4), Y(T1 / 1.4) - 10, { size: 13, weight: 700, color: C.bad });
    tx(g, "T₂, Q₂", X(4.2), Y(T2 / 4.2) + 22, { size: 13, weight: 700, color: C.accent });
    tx(g, "η = 1 − T₂/T₁ ≈ 33 %", 290, 70, { size: 16, weight: 700, fam: "mono" });
  };

  /* erkin kengayish va entropiya */
  A.mol_entropy = (g, t, C) => {
    panel(g, C);
    const x0 = 40, y0 = 80, w = 480, h = 200, q = Math.min(1, cyc(t, 9) * 1.6);
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
    if (q < 0.05) line(g, [[x0 + w / 2, y0], [x0 + w / 2, y0 + h]], C.ink, 3); else line(g, [[x0 + w / 2, y0], [x0 + w / 2, y0 + 20]], C.ink, 3);
    let right = 0;
    for (let k = 0; k < 40; k++) { const wl = w / 2 + q * w / 2; const [x, y] = gasPos(k, t, x0 + 6, y0 + 6, wl - 12, h - 12, 110); if (x > x0 + w / 2) right++; APP.draw.ball(g, x, y, 5, C.accent); }
    tx(g, "S = k ln W", 60, 330, { size: 18, weight: 700, fam: "mono" });
    tx(g, "ΔS = νR ln(V₂/V₁) > 0", 60, 362, { size: 16, weight: 700, fam: "mono", color: C.signal });
    tx(g, L({ uz: "o‘ngda: ", en: "right half: ", ru: "справа: " }) + right + " / 40", 360, 330, { size: 15, fam: "mono" });
  };

  /* molekulalararo potensial */
  A.mol_lj = (g, t, C) => {
    panel(g, C);
    const ox = 60, oy = 200, gw = 450, gh = 150;
    arr(g, ox, oy, ox + gw + 10, oy, C.ink, 1.4); arr(g, ox, 380, ox, 40, C.ink, 1.4);
    tx(g, "r", ox + gw + 4, oy + 20, { weight: 700 }); tx(g, "E_p(r)", ox + 8, 50, { weight: 700 });
    const r0 = 1, U = (r) => 4 * (Math.pow(r0 / r, 12) - Math.pow(r0 / r, 6));
    const X = (r) => ox + (r - 0.8) / 2.2 * gw, Y = (u) => oy - u * gh;
    const pts = []; for (let i = 0; i <= 200; i++) { const r = 0.9 + 2.1 * i / 200; pts.push([X(r), Y(Math.max(-1.2, Math.min(1.2, U(r))))]); } line(g, pts, C.accent, 2.6);
    const rm = Math.pow(2, 1 / 6); line(g, [[X(rm), oy], [X(rm), Y(-1)]], C.muted, 1, [3, 3]); tx(g, "r₀", X(rm) - 6, oy + 18, { size: 13, weight: 700 });
    // tebranuvchi juftlik
    const E = -0.6, rA = 1.07, rB = 1.45, r = (rA + rB) / 2 + (rB - rA) / 2 * Math.sin(t * 3);
    line(g, [[X(rA), Y(E)], [X(rB), Y(E)]], C.signal, 1.6, [4, 3]); APP.draw.ball(g, X(r), Y(U(r)), 6, C.signal);
    APP.draw.ball(g, 360, 330, 14, C.accent); APP.draw.ball(g, 360 + (r - 0.8) * 70, 330, 14, C.bad);
    tx(g, L({ uz: "itarilish", en: "repulsion", ru: "отталкивание" }), X(1.0) + 14, 100, { size: 12.5, color: C.bad, weight: 700 });
    tx(g, L({ uz: "tortishish", en: "attraction", ru: "притяжение" }), X(2.1), oy - 14, { size: 12.5, color: C.accent, weight: 700 });
  };

  /* Van-der-Vaals izotermalari */
  A.mol_vdw = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 370, gw = 430, gh = 310;
    axes(g, C, ox, oy, gw, gh, "V", "p");
    const P = (v, tt) => 8 * tt / (3 * v - 1) - 3 / (v * v); // keltirilgan
    const X = (v) => ox + (v - 0.35) / 3.2 * gw, Y = (p) => oy - p / 2.2 * gh;
    [0.85, 0.9, 0.95, 1.0, 1.1].forEach((tt) => {
      const pts = []; for (let i = 0; i <= 200; i++) { const v = 0.45 + 3.1 * i / 200; const p = P(v, tt); if (p > -0.2 && p < 2.2) pts.push([X(v), Y(Math.max(0, p))]); }
      line(g, pts, tt === 1 ? C.bad : C.accent, tt === 1 ? 2.6 : 1.6);
    });
    APP.draw.ball(g, X(1), Y(1), 6, C.bad); tx(g, "K", X(1) + 8, Y(1) - 8, { size: 15, weight: 700, color: C.bad });
    // ikki fazali soha (taxminiy)
    const tt = 0.9, ps = 0.647; line(g, [[X(0.6), Y(ps)], [X(2.35), Y(ps)]], C.signal, 2.4, [6, 4]);
    tx(g, "(p + a/V²)(V − b) = RT", 230, 60, { size: 15, weight: 700, fam: "mono" });
    const q = cyc(t, 6); const v = 0.6 + q * 1.75; APP.draw.ball(g, X(v), Y(ps), 6, C.signal);
    tx(g, L({ uz: "suyuqlik + bug‘", en: "liquid + vapour", ru: "жидкость + пар" }), X(1.0), Y(ps) + 22, { size: 12.5, color: C.signal, weight: 700 });
  };

  /* fazaviy diagramma */
  A.mol_phase = (g, t, C) => {
    panel(g, C);
    const ox = 70, oy = 370, gw = 430, gh = 310;
    axes(g, C, ox, oy, gw, gh, "T", "p");
    const Tt = [ox + 150, oy - 90], Kp = [ox + 390, oy - 270];
    const sub = [], vap = [], mel = [];
    for (let i = 0; i <= 30; i++) { const s = i / 30; sub.push([ox + 20 + s * (Tt[0] - ox - 20), oy - 5 - s * s * 85]); vap.push([Tt[0] + s * (Kp[0] - Tt[0]), Tt[1] - Math.pow(s, 1.6) * (Tt[1] - Kp[1])]); mel.push([Tt[0] - 8 * s, Tt[1] - s * 230]); }
    line(g, sub, C.ink, 2.4); line(g, vap, C.accent, 2.4); line(g, mel, C.ink, 2.4);
    APP.draw.ball(g, Tt[0], Tt[1], 6, C.signal); APP.draw.ball(g, Kp[0], Kp[1], 6, C.bad);
    tx(g, L({ uz: "uchlanma nuqta", en: "triple point", ru: "тройная точка" }), Tt[0] + 10, Tt[1] + 20, { size: 12.5, weight: 700, color: C.signal });
    tx(g, L({ uz: "kritik nuqta", en: "critical point", ru: "критическая точка" }), Kp[0] - 70, Kp[1] - 12, { size: 12.5, weight: 700, color: C.bad });
    tx(g, L({ uz: "qattiq", en: "solid", ru: "твёрдое" }), ox + 40, oy - 200, { size: 15, weight: 700 });
    tx(g, L({ uz: "suyuq", en: "liquid", ru: "жидкость" }), ox + 210, oy - 220, { size: 15, weight: 700 });
    tx(g, L({ uz: "bug‘ (gaz)", en: "vapour (gas)", ru: "пар (газ)" }), ox + 260, oy - 40, { size: 15, weight: 700 });
    const q = cyc(t, 8); const px = ox + 60 + q * 340, py = oy - 150; APP.draw.ball(g, px, py, 6, C.signal);
    tx(g, "dp/dT = r / (T(v₂ − v₁))", 290, 60, { size: 14, weight: 700, fam: "mono" });
  };

  /* kapillyarlik */
  A.mol_capil = (g, t, C) => {
    panel(g, C);
    const lvl = 330; g.fillStyle = "rgba(90,150,230,.35)"; g.fillRect(40, lvl, 480, 50); line(g, [[40, lvl], [520, lvl]], C.accent, 2);
    const rs = [26, 16, 9, 5];
    rs.forEach((r, i) => {
      const x = 90 + i * 85, hh = Math.min(230, 2400 / r) * (0.85 + 0.15 * Math.sin(t * 1.5 + i));
      const yt = lvl - hh; g.fillStyle = "rgba(90,150,230,.55)"; g.beginPath(); g.moveTo(x - r, yt); g.quadraticCurveTo(x, yt + 1.3 * r, x + r, yt); g.lineTo(x + r, lvl + 40); g.lineTo(x - r, lvl + 40); g.closePath(); g.fill();
      g.strokeStyle = C.ink; g.lineWidth = 2; line(g, [[x - r - 2, lvl + 40], [x - r - 2, 80]], C.ink, 2); line(g, [[x + r + 2, lvl + 40], [x + r + 2, 80]], C.ink, 2);
      g.strokeStyle = C.accent; g.beginPath(); g.moveTo(x - r, yt); g.quadraticCurveTo(x, yt + 1.3 * r, x + r, yt); g.stroke();
    });
    // simob
    const x = 450, r = 14, ym = lvl + 12; g.fillStyle = "#9aa3ad"; g.beginPath(); g.moveTo(x - r, ym); g.quadraticCurveTo(x, ym - 1.3 * r, x + r, ym); g.lineTo(x + r, lvl + 40); g.lineTo(x - r, lvl + 40); g.closePath(); g.fill(); line(g, [[x - r - 2, lvl + 40], [x - r - 2, 120]], C.ink, 2); line(g, [[x + r + 2, lvl + 40], [x + r + 2, 120]], C.ink, 2);
    tx(g, "Hg", x - 8, 110, { size: 13, weight: 700 });
    tx(g, "h = 2σ cosθ / (ρ g r)", 160, 50, { size: 15, weight: 700, fam: "mono" });
  };

  /* kristall panjara: tebranuvchi atomlar */
  A.mol_lattice = (g, t, C) => {
    panel(g, C);
    const T = 0.5 + 0.5 * Math.sin(t * 0.5), a = 46;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) {
      const x0 = 70 + i * a + (j % 2) * 0, y0 = 70 + j * a;
      const dx = 8 * T * Math.sin(t * 7 + i * 1.7 + j * 2.3), dy = 8 * T * Math.cos(t * 6.3 + i * 2.1 + j * 1.1);
      if (i < 8) line(g, [[x0, y0], [x0 + a, y0]], C.grid, 1); if (j < 6) line(g, [[x0, y0], [x0, y0 + a]], C.grid, 1);
      APP.draw.ball(g, x0 + dx, y0 + dy, 9, C.accent);
    }
    tx(g, L({ uz: "harorat ortsa tebranish amplitudasi ortadi", en: "higher temperature → larger vibration amplitude", ru: "с ростом температуры амплитуда колебаний растёт" }), 40, 395, { size: 14, weight: 700 });
    tx(g, "T: " + Math.round(100 + 900 * T) + " K", 450, 40, { size: 13, fam: "mono", color: C.muted });
  };

  /* chiziqli issiqlik kengayishi */
  A.mol_expand = (g, t, C) => {
    panel(g, C);
    const q = 0.5 - 0.5 * Math.cos(TAU * cyc(t, 6));
    const x0 = 60, L0 = 360, dl = 40 * q;
    const col = `rgb(${150 + 100 * q},${110 - 60 * q},${90 - 50 * q})`;
    g.fillStyle = col; g.fillRect(x0, 150, L0 + dl, 40); g.strokeStyle = C.ink; g.strokeRect(x0, 150, L0 + dl, 40);
    g.fillStyle = C.muted; g.fillRect(x0 - 14, 120, 14, 100);
    line(g, [[x0, 240], [x0 + L0, 240]], C.muted, 1.4); tx(g, "l₀", x0 + L0 / 2, 262, { size: 15, align: "center", weight: 700 });
    if (dl > 3) { line(g, [[x0 + L0, 240], [x0 + L0 + dl, 240]], C.bad, 3); tx(g, "Δl", x0 + L0 + dl / 2, 262, { size: 14, align: "center", weight: 700, color: C.bad }); }
    for (let k = 0; k < 5; k++) { const y = 340 - ((t * 30 + k * 12) % 40); g.strokeStyle = `rgba(230,90,30,${0.3 + 0.6 * q})`; g.beginPath(); g.moveTo(140 + k * 60, 330); g.quadraticCurveTo(150 + k * 60, y - 10, 140 + k * 60, y - 30); g.stroke(); }
    tx(g, "Δl = α l₀ ΔT", 330, 70, { size: 17, weight: 700, fam: "mono" });
    tx(g, "ΔV = β V₀ ΔT,  β ≈ 3α", 330, 100, { size: 15, weight: 700, fam: "mono", color: C.signal });
  };
})(window.MOL);
