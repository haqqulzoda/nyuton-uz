/* Mexanika ma'ruzalari uchun yordamchi: slaydlarga ta'rif/qonun bloklari (defs) va formulalar zanjiri (eqs) qo'shadi.
   O'zbekcha ma'ruza matni (narration) o'zgarmaydi — u muallif ovozi bilan mos. */
(function () {
  const T3 = (a) => ({ uz: a[0], en: a[1], ru: a[2] });
  window.MECHDEEP = (k, arr) => {
    const L = window.LECTURES && window.LECTURES[k]; if (!L) { console.warn("MECHDEEP: " + k); return; }
    L.slides.forEach((s, i) => {
      const d = arr[i]; if (!d) return;
      if (d.d) s.defs = d.d.map((x) => ({ k: x[0], t: T3(x.slice(1)) }));
      if (d.e) { s.eqs = d.e.map((x) => ({ tex: x[0], note: x[1] ? T3(x.slice(1)) : null })); }
    });
  };
})();
