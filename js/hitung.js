/* Rumus kehadiran, nilai, dan laporan. Isinya sama dengan backend/Hitung.gs. Jangan ubah salah satu saja. */
const H = (function hitung_() {
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const HURUF = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E'];
  const bulat = function (x, d) { const p = Math.pow(10, d); return Math.round((x + 1e-9) * p) / p; };

  /** Indeks per kelas, dibuat sekali lalu dibuang saat data berubah. */
  function ix(D) {
    if (D._ix) return D._ix;
    const kel = function (a) { const o = {}; (a || []).forEach(function (r) { (o[r.k] = o[r.k] || []).push(r); }); return o; };
    const per = function (a, k) { const o = {}; (a || []).forEach(function (r) { (o[r[k]] = o[r[k]] || []).push(r); }); return o; };
    const peta = function (a, k) { const o = {}; (a || []).forEach(function (r) { o[r[k]] = r; }); return o; };
    const I = { psr: kel(D.psr), rps: kel(D.rps), jurnal: kel(D.jurnal), komponen: kel(D.komponen), kelas: peta(D.kelas, 'id'), mk: peta(D.mk, 'kode'), mhs: peta(D.mhs, 'nim'), dosen: peta(D.dosen, 'id'), ami: kel(D.ami), cpmk: per(D.cpmk, 'mk'), peta: per(D.peta, 'cpmk'), memo: {} };
    Object.defineProperty(D, '_ix', { value: I, enumerable: false, configurable: true, writable: true });
    return I;
  }
  function memo(D, kunci, fn) { const m = ix(D).memo; return kunci in m ? m[kunci] : (m[kunci] = fn()); }

  const mk = function (D, kode) { return ix(D).mk[kode] || { kode: kode, nama: kode }; };
  const mhs = function (D, nim) { return ix(D).mhs[nim] || { nim: nim, nama: nim }; };
  const peserta = function (D, k) {
    return memo(D, 'ps' + k, function () { return (ix(D).psr[k] || []).slice().sort(function (a, b) { return mhs(D, a.nim).nama.localeCompare(mhs(D, b.nim).nama); }); });
  };
  const komponen = function (D, k) { return ix(D).komponen[k] || []; };

  /* --- tanggal --- */
  const tgl = function (s) { if (!s) return ''; const b = s.split('-'); return Number(b[2]) + ' ' + BULAN[b[1] - 1] + ' ' + b[0]; };
  const rentang = function (a, b) {
    if (!b || a === b) return tgl(a);
    if (a.slice(0, 7) === b.slice(0, 7)) return Number(a.slice(8)) + '\u2013' + tgl(b);
    return tgl(a) + ' \u2013 ' + tgl(b);
  };
  const tambahHari = function (s, n) { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const namaHari = function (s) { return HARI[new Date(s + 'T00:00:00Z').getUTCDay()]; };
  const ang = function (x, d) { return x === null || x === undefined || x === '' || isNaN(x) ? '\u2014' : String(bulat(x, d === undefined ? 2 : d)).replace('.', ','); };

  /** Perkiraan tanggal tiap pertemuan dari hari kuliah dan awal semester, melewati hari libur di kalender. */
  function tanggalRencana(D, k) {
    return memo(D, 'tr' + k, function () {
      const K = ix(D).kelas[k], hari = (K.hari || '').split(/\s*,\s*/), hasil = [];
      if (!D.sem || !D.sem.mulai || !hari[0]) return hasil;
      const libur = (D.agenda || []).filter(function (a) { return a.jenis === 'Libur'; });
      const perHari = K.n === 32 && hari.length === 1 ? 2 : 1;
      for (let i = 0, t = D.sem.mulai; i < 300 && hasil.length < K.n; i++, t = tambahHari(t, 1)) {
        if (hari.indexOf(namaHari(t)) < 0 || libur.some(function (a) { return t >= a.mulai && t <= a.selesai; })) continue;
        for (let j = 0; j < perHari && hasil.length < K.n; j++) hasil.push(t);
      }
      return hasil;
    });
  }

  /* --- presensi --- */
  /** Nomor pertemuan yang presensinya sudah tersimpan. */
  function terlaksana(D, k) {
    return memo(D, 'tl' + k, function () {
      const K = ix(D).kelas[k];
      if (K.tl) return K.tl.slice().sort(function (a, b) { return a - b; });
      const ada = [];
      (ix(D).psr[k] || []).forEach(function (r) { r.p.forEach(function (s, i) { if (s) ada[i] = true; }); });
      const h = [];
      for (let i = 0; i < K.n; i++) if (ada[i]) h.push(i + 1);
      return h;
    });
  }
  function hadir(D, k, r) {
    const tl = terlaksana(D, k), h = { M: 0, TM: 0, D: 0, S: 0, kosong: 0, total: tl.length, pct: null };
    tl.forEach(function (ke) {
      const s = r.p[ke - 1];
      if (s === 'M') h.M++; else if (s === 'TM') h.TM++; else if (s === 'TM.D') h.D++; else if (s === 'TM.S') h.S++; else h.kosong++;
    });
    if (h.total) h.pct = (h.M + (D.atur.tmd ? h.D : 0) + (D.atur.tms ? h.S : 0)) / h.total * 100;
    return h;
  }
  function statusHadir(D, pct) {
    if (pct === null) return { t: 'Belum ada', w: 'netral' };
    const b = D.atur.hadir, p = bulat(pct, 6);
    if (p > b.lolos) return { t: 'Lolos', w: 'hijau' };
    if (p > b.peringatan) return { t: 'Peringatan', w: 'kuning' };
    if (p > b.pertimbangan) return { t: 'Pertimbangan', w: 'kuning' };
    return { t: 'Belum Lolos', w: 'merah' };
  }
  const selesai = function (D, k) { return terlaksana(D, k).length >= ix(D).kelas[k].n; };
  /** Jumlah tiap status untuk sekumpulan kelas. */
  function sebaranHadir(D, daftar) {
    const s = { M: 0, TM: 0, D: 0, S: 0 };
    daftar.forEach(function (K) { (ix(D).psr[K.id] || []).forEach(function (r) { const h = hadir(D, K.id, r); s.M += h.M; s.TM += h.TM; s.D += h.D; s.S += h.S; }); });
    s.total = s.M + s.TM + s.D + s.S;
    return s;
  }
  function rataHadir(D, daftar) {
    let j = 0, n = 0;
    daftar.forEach(function (K) { (ix(D).psr[K.id] || []).forEach(function (r) { const p = hadir(D, K.id, r).pct; if (p !== null) { j += p; n++; } }); });
    return n ? j / n : null;
  }

  /* --- RPS --- */
  /** Pertemuan Sesuai dibagi pertemuan yang direncanakan sampai hari ini. */
  function hitungSesuai(D, k) {
    const K = ix(D).kelas[k], rps = (ix(D).rps[k] || []).length;
    if (!rps) return { sesuai: 0, dari: 0 };
    const tr = tanggalRencana(D, k), lewat = tr.filter(function (t) { return t <= D.hariIni; }).length;
    const dari = Math.min(K.n, Math.max(lewat, terlaksana(D, k).length));
    return { sesuai: (ix(D).jurnal[k] || []).filter(function (j) { return j.sesuai === 'Sesuai'; }).length, dari: dari };
  }
  function kesesuaian(D, daftar) {
    let s = 0, d = 0;
    daftar.forEach(function (K) { const h = hitungSesuai(D, K.id); s += h.sesuai; d += h.dari; });
    return d ? Math.min(100, s / d * 100) : null;
  }

  /* --- nilai --- */
  const totalBobot = function (D, k) { return bulat(komponen(D, k).reduce(function (a, c) { return a + c.bobot; }, 0), 2); };
  function huruf(D, n) {
    for (let i = 0; i < HURUF.length - 1; i++) if (n >= D.atur.huruf[HURUF[i]]) return HURUF[i];
    return 'E';
  }
  /** akhir = nilai hitungan, hitung = huruf hitungan, huruf = huruf yang berlaku. Sel kosong tidak pernah dianggap nol. */
  function nilai(D, k, r) {
    const km = komponen(D, k), a = r.a || {}, K = ix(D).kelas[k];
    const isi = km.filter(function (c) { return typeof r.v[c.id] === 'number'; });
    const h = { lengkap: km.length > 0 && isi.length === km.length, akhir: null, hitung: '', huruf: '', ubah: !!a.h };
    if (K && K.terbit && a.hh) { h.akhir = a.n; h.hitung = a.hh; }
    else if (h.lengkap && totalBobot(D, k) === 100) {
      h.akhir = bulat(km.reduce(function (j, c) { return j + r.v[c.id] * c.bobot; }, 0) / 100, 2);
      h.hitung = huruf(D, h.akhir);
    }
    h.huruf = a.h || h.hitung;
    return h;
  }

  /** Status kelas: Dikelola bila peserta, bobot, dan presensi pertama sudah terisi. */
  function kurang(D, k) {
    const h = [];
    if (!(ix(D).psr[k] || []).length) h.push('Peserta');
    if (totalBobot(D, k) !== 100) h.push('Bobot');
    if (!terlaksana(D, k).length) h.push('Presensi pertama');
    return h;
  }

  /* --- dispensasi --- */
  const dispenPada = function (D, nim, t) { return (D.dispen || []).find(function (d) { return d.nim === nim && t >= d.mulai && t <= d.selesai; }); };
  /** Pertemuan yang sudah tersimpan tetapi belum sesuai catatan dispensasi. */
  function usulanDispen(D, k) {
    const h = [];
    (ix(D).jurnal[k] || []).forEach(function (j) {
      (ix(D).psr[k] || []).forEach(function (r) {
        const s = r.p[j.ke - 1], d = s && s !== 'TM.D' && dispenPada(D, r.nim, j.tgl);
        if (d) h.push({ ke: j.ke, tgl: j.tgl, nim: r.nim, l: s, d: d });
      });
    });
    return h;
  }
  /** Satu baris per dispensasi per kelas, ditambah TM.D yang belum memiliki catatan. */
  function rekapDispen(D, daftar) {
    const h = [];
    daftar.forEach(function (K) {
      const tglKe = {};
      (ix(D).jurnal[K.id] || []).forEach(function (j) { tglKe[j.ke] = j.tgl; });
      (ix(D).psr[K.id] || []).forEach(function (r) {
        const per = {};
        r.p.forEach(function (s, i) {
          if (s !== 'TM.D') return;
          const d = tglKe[i + 1] && dispenPada(D, r.nim, tglKe[i + 1]), id = d ? d.id : '';
          (per[id] = per[id] || { d: d || null, k: K, nim: r.nim, n: 0 }).n++;
        });
        (D.dispen || []).forEach(function (d) { if (d.nim === r.nim && !per[d.id]) per[d.id] = { d: d, k: K, nim: r.nim, n: 0 }; });
        Object.keys(per).forEach(function (id) { h.push(per[id]); });
      });
    });
    return h;
  }

  /* --- EPBM --- */
  const NAMA_EPBM = { tengah: 'EPBM tengah semester', akhir: 'EPBM akhir semester' };
  const MIN_PENGISI = 5;
  const periodeEpbm = function (D) { return ((D.epbm || {}).periode || []); };
  /** Tanggal tutup masih termasuk hari pengisian. */
  function statusEpbm(D, P) { return D.hariIni < P.buka ? 'Belum dibuka' : D.hariIni <= P.tutup ? 'Dibuka' : 'Ditutup'; }
  const rekapEpbm = function (D, p, k) { return ((D.epbm || {}).rekap || {})[p + '|' + k] || null; };
  function pengisiEpbm(D, p, k) { const r = ((D.epbm || {}).isi || []).find(function (x) { return x[0] === p && x[1] === k; }); return r ? r[2] : 0; }
  const tindakEpbm = function (D, p, k) { return ((D.epbm || {}).tl || []).find(function (t) { return t.p === p && t.k === k; }) || null; };
  const skalaEpbm = function (P) { return P.tanya.filter(function (q) { return q.jenis === 'skala'; }); };
  /** Rata-rata satu pertanyaan untuk sekumpulan kelas, ditimbang jumlah pengisi. */
  function rataTanya(D, P, id, daftar) {
    let j = 0, n = 0;
    daftar.forEach(function (K) { const r = rekapEpbm(D, P.id, K.id); if (r && typeof r.q[id] === 'number') { j += r.q[id] * r.n; n += r.n; } });
    return n ? j / n : null;
  }
  function rataEpbm(D, P, daftar) {
    let j = 0, n = 0;
    skalaEpbm(P).forEach(function (q) { const x = rataTanya(D, P, q.id, daftar); if (x !== null) { j += x; n++; } });
    return n ? j / n : null;
  }

  /* --- Bukti AMI --- */
  const BUKTI = [['rps', 'RPS'], ['jurnal', 'Jurnal mengajar', 1], ['presensi', 'Presensi', 1], ['uts', 'Soal UTS'], ['uas', 'Soal UAS'], ['rubrik', 'Rubrik penilaian'], ['nilai', 'Rekap nilai', 1], ['epbm', 'Rekap EPBM', 1]];
  function bukti(D, k) {
    return memo(D, 'ami' + k, function () {
      const K = ix(D).kelas[k], tl = terlaksana(D, k), unggah = {}, isiJ = {};
      (ix(D).ami[k] || []).forEach(function (b) { unggah[b.jenis] = b; });
      (ix(D).jurnal[k] || []).forEach(function (j) { if (j.materi) isiJ[j.ke] = 1; });
      const bolong = tl.filter(function (n) { return !isiJ[n]; }).length, ps = (ix(D).psr[k] || []).length;
      const ada = periodeEpbm(D).filter(function (P) { return rekapEpbm(D, P.id, k); });
      const isi = BUKTI.map(function (b) {
        const u = unggah[b[0]], x = { j: b[0], l: b[1], oto: !!b[2], ada: false, ket: '', ref: '', oleh: '', tgl: '' };
        if (b[0] === 'jurnal') { x.ada = tl.length > 0 && !bolong; x.ket = !tl.length ? 'Belum ada pertemuan tersimpan' : bolong ? bolong + ' pertemuan belum diisi jurnalnya' : tl.length + ' dari ' + K.n + ' pertemuan'; }
        else if (b[0] === 'presensi') { x.ada = tl.length > 0; x.ket = tl.length + ' dari ' + K.n + ' pertemuan'; }
        else if (b[0] === 'nilai') { x.ada = !!K.terbit; x.ket = K.terbit ? 'Terbit ' + tgl(K.terbit) : 'Nilai belum terbit'; }
        else if (b[0] === 'epbm') { x.ada = ada.length > 0; x.ket = ada.length ? ada.map(function (P) { return P.jenis === 'tengah' ? 'Tengah semester' : 'Akhir semester'; }).join(', ') : ps ? 'Muncul setelah periode ditutup, minimal ' + MIN_PENGISI + ' pengisi' : 'Belum ada peserta'; }
        else if (u) { x.ada = true; x.ref = u.berkas; x.oleh = u.oleh; x.tgl = u.tgl; x.ket = 'Diunggah ' + tgl(u.tgl) + ' oleh ' + u.oleh; }
        else if (b[0] === 'rps' && mk(D, K.mk).link_rps) { x.ada = true; x.ref = mk(D, K.mk).link_rps; x.ket = 'Dari Data Induk mata kuliah'; }
        else x.ket = 'Belum diunggah dosen';
        return x;
      });
      const n = isi.filter(function (x) { return x.ada; }).length;
      return { isi: isi, ada: n, dari: BUKTI.length, pct: n / BUKTI.length * 100, kurang: isi.filter(function (x) { return !x.ada; }).map(function (x) { return x.l; }) };
    });
  }
  function rataBukti(D, daftar) { return daftar.length ? daftar.reduce(function (a, K) { return a + bukti(D, K.id).pct; }, 0) / daftar.length : null; }

  /* --- Capaian CPMK dan CPL --- */
  const LEVEL = { I: 'Diperkenalkan', P: 'Dilatih', D: 'Dikuasai' };
  /** Rata-rata tertimbang nilai komponen yang tertaut. Sel kosong tidak dihitung. null berarti belum ada nilai. */
  function capaianCpmk(D, id, daftar) {
    return memo(D, 'cc' + id + '|' + (daftar ? daftar.map(function (K) { return K.id; }).join() : ''), function () {
      const taut = memo(D, 'taut', function () { const o = {}; (D.komponen || []).forEach(function (c) { if (c.cpmk && c.bobot > 0) { const a = o[c.cpmk] = o[c.cpmk] || {}; (a[c.k] = a[c.k] || []).push(c); } }); return o; })[id] || {};
      let j = 0, n = 0;
      Object.keys(taut).forEach(function (k) {
        if (daftar && !daftar.some(function (K) { return K.id === k; })) return;
        (ix(D).psr[k] || []).forEach(function (r) {
          let a = 0, b = 0;
          taut[k].forEach(function (c) { const v = r.v[c.id]; if (typeof v === 'number') { a += v * c.bobot; b += c.bobot; } });
          if (b) { j += a / b; n++; }
        });
      });
      return n ? j / n : null;
    });
  }
  function capaianCpl(D, id, daftar) {
    const a = (D.peta || []).filter(function (p) { return p.cpl === id; }).map(function (p) { return capaianCpmk(D, p.cpmk, daftar); }).filter(function (x) { return x !== null; });
    return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null;
  }
  const cpmkMk = function (D, kode) { return ix(D).cpmk[kode] || []; };
  const cplCpmk = function (D, id) { return (ix(D).peta[id] || []).map(function (p) { return p.cpl; }); };
  /** CPL yang terkait satu mata kuliah. Kosong berarti Belum Dipetakan. */
  function cplMk(D, kode) { return memo(D, 'cm' + kode, function () { const o = {}; cpmkMk(D, kode).forEach(function (c) { cplCpmk(D, c.id).forEach(function (x) { o[x] = 1; }); }); return Object.keys(o).sort(); }); }

  /* --- laporan --- */
  const label = function (D, K) { return K.mk + ' ' + mk(D, K.mk).nama + ' (' + K.nama + ')'; };
  const namaDosen = function (D, K) { return K.dosen.map(function (id) { return (ix(D).dosen[id] || {}).nama; }).filter(Boolean).join('; '); };
  const saringKelas = function (D, s) {
    return D.kelas.filter(function (K) { return (!s.mk || K.mk === s.mk) && (!s.kelas || K.id === s.kelas) && (!s.dosen || K.dosen.indexOf(s.dosen) > -1); });
  };
  function saringPrestasi(D, s) {
    return D.prestasi.filter(function (p) {
      return (!s.status || p.status === s.status) && (!s.tingkat || p.tingkat === s.tingkat) && (!s.tahun || p.tanggal.slice(0, 4) === s.tahun) &&
        (!s.angkatan || mhs(D, p.nim).angkatan === s.angkatan) && (!s.cabang || p.cabang.toLowerCase() === s.cabang.toLowerCase());
    });
  }
  function bagianCpl(D, daftar) {
    return { judul: 'Capaian CPL', lembar: 'Capaian CPL', ket: 'Rata-rata capaian CPMK yang dipetakan ke setiap CPL.', kolom: ['CPL', 'Aspek', 'Deskripsi', 'CPMK terpetakan', 'Capaian'], baris: D.cpl.map(function (c) {
      const p = (D.peta || []).filter(function (x) { return x.cpl === c.id; }), n = capaianCpl(D, c.id, daftar);
      return [c.id, c.aspek, c.deskripsi, p.length, !p.length ? 'Belum Dipetakan' : n === null ? 'Belum ada nilai tertaut' : bulat(n, 2)];
    }) };
  }
  /** Laporan prodi untuk AMI dan LAMDIK. Hanya Admin dan Kaprodi. */
  function laporanProdi(D, kelas) {
    const L = { judul: 'Laporan prodi untuk AMI dan LAMDIK', berkas: 'Laporan prodi AMI dan LAMDIK', bagian: [] };
    if ((D.peran !== 'Admin' && D.peran !== 'Kaprodi') || !kelas.length) return L;
    const pc = function (x) { return x === null ? 'Belum ada data' : ang(x, 1) + '%'; }, nMk = D.mk.filter(function (m) { return cplMk(D, m.kode).length; }).length, V = D.prestasi.filter(function (p) { return p.status === 'Terverifikasi'; });
    const dikelola = kelas.filter(function (K) { return !kurang(D, K.id).length; }).length, terbit = kelas.filter(function (K) { return K.terbit; }).length;
    L.bagian.push({ judul: 'Ringkasan', lembar: 'Ringkasan', ket: 'Dihitung dari data aplikasi pada tanggal cetak.', kolom: ['Indikator', 'Hasil', 'Keterangan'], baris: [
      ['Kelas dikelola', dikelola + ' dari ' + kelas.length, 'Peserta, bobot, dan presensi pertama sudah terisi'], ['Nilai sudah terbit', terbit + ' dari ' + kelas.length, 'Kelas'], ['Rata-rata kehadiran mahasiswa', pc(rataHadir(D, kelas)), ''],
      ['Kesesuaian pelaksanaan dengan RPS', pc(kesesuaian(D, kelas)), 'Pertemuan Sesuai dibagi pertemuan yang direncanakan sampai tanggal cetak'], ['Kelengkapan bukti AMI', pc(rataBukti(D, kelas)), BUKTI.length + ' dokumen per kelas']].concat(
      periodeEpbm(D).map(function (P) { const x = rataEpbm(D, P, kelas); return ['Rata-rata ' + NAMA_EPBM[P.jenis], x === null ? 'Belum ada rekap' : ang(x) + ' dari 5', kelas.filter(function (K) { return rekapEpbm(D, P.id, K.id); }).length + ' kelas memiliki rekap']; }),
      [['Mata kuliah dipetakan ke CPL', nMk + ' dari ' + D.mk.length, ''], ['Prestasi mahasiswa terverifikasi', V.length, 'Lokal ' + V.filter(function (p) { return p.tingkat === 'Lokal'; }).length + ', Nasional ' + V.filter(function (p) { return p.tingkat === 'Nasional'; }).length + ', Internasional ' + V.filter(function (p) { return p.tingkat === 'Internasional'; }).length]]) });
    L.bagian.push({ judul: 'Pelaksanaan per kelas', lembar: 'Per kelas', ket: '', kolom: ['Kelas', 'Dosen', 'Peserta', 'Pertemuan', 'Kehadiran', 'Kesesuaian RPS', 'Nilai', 'Bukti AMI', 'Bukti yang belum ada'], baris: kelas.map(function (K) {
      const b = bukti(D, K.id);
      return [label(D, K), namaDosen(D, K) || 'Belum ada', (ix(D).psr[K.id] || []).length, terlaksana(D, K.id).length + ' dari ' + K.n, pc(rataHadir(D, [K])), pc(kesesuaian(D, [K])), K.terbit ? 'Terbit' : 'Belum terbit', ang(b.pct, 1) + '%', b.kurang.join(', ')];
    }) });
    if (D.cpl.length) L.bagian.push(bagianCpl(D));
    const e = [];
    periodeEpbm(D).forEach(function (P) { kelas.forEach(function (K) { const r = rekapEpbm(D, P.id, K.id), t = tindakEpbm(D, P.id, K.id); if (r) e.push([NAMA_EPBM[P.jenis], label(D, K), r.n, bulat(rataEpbm(D, P, [K]), 2), t ? t.rencana : P.jenis === 'tengah' ? 'Belum diisi dosen' : '']); }); });
    if (e.length) L.bagian.push({ judul: 'Umpan balik mahasiswa dan tindak lanjut', lembar: 'EPBM', ket: 'Skala 1 sampai 5, jawaban tanpa nama.', kolom: ['Periode', 'Kelas', 'Pengisi', 'Rata-rata', 'Tindak lanjut'], baris: e });
    if (V.length) L.bagian.push({ judul: 'Prestasi mahasiswa terverifikasi', lembar: 'Prestasi', ket: '', kolom: ['Tingkat', 'Nama', 'Kegiatan', 'Capaian', 'Tanggal'], baris: ['Internasional', 'Nasional', 'Lokal'].reduce(function (a, t) { return a.concat(V.filter(function (p) { return p.tingkat === t; }).map(function (p) { return [t, mhs(D, p.nim).nama, p.kegiatan, p.capaian, tgl(p.tanggal)]; })); }, []) });
    return L;
  }
  function laporan(D, jenis, s) {
    const kelas = saringKelas(D, s), ket = function (K) { return K.hari + ' ' + K.jam + (K.ruang ? ', ' + K.ruang : '') + '. Dosen: ' + (namaDosen(D, K) || 'belum ditetapkan').replace(/\.$/, '') + '.'; };
    if (jenis === 'rekap') return {
      judul: 'Rekap presensi dan nilai', berkas: 'Rekap presensi dan nilai',
      bagian: kelas.filter(function (K) { return peserta(D, K.id).length; }).map(function (K) {
        const km = komponen(D, K.id), tl = terlaksana(D, K.id);
        return {
          judul: label(D, K), lembar: K.mk + ' ' + K.nama,
          ket: ket(K) + ' Terlaksana ' + tl.length + ' dari ' + K.n + ' pertemuan.' + (selesai(D, K.id) ? '' : ' Status kehadiran bersifat Sementara.') + (K.terbit ? '' : ' Nilai belum terbit.'),
          kolom: ['No', 'NIM', 'Nama'].concat(tl.map(function (n) { return 'P' + n; }), ['Hadir', 'TM', 'TM.D', 'TM.S', 'Kehadiran (%)', 'Status'], km.map(function (c) { return c.nama + ' ' + ang(c.bobot) + '%'; }), ['Nilai akhir', 'Huruf', 'Keterangan']),
          baris: peserta(D, K.id).map(function (r, i) {
            const h = hadir(D, K.id, r), n = nilai(D, K.id, r);
            return [i + 1, r.nim, mhs(D, r.nim).nama].concat(tl.map(function (x) { return r.p[x - 1] || ''; }), [h.M, h.TM, h.D, h.S, h.pct === null ? '' : bulat(h.pct, 2), statusHadir(D, h.pct).t],
              km.map(function (c) { return typeof r.v[c.id] === 'number' ? r.v[c.id] : ''; }), [n.akhir === null ? '' : n.akhir, n.huruf, n.ubah ? 'Huruf ditetapkan dosen: ' + r.a.alasan : n.huruf ? '' : 'Belum Lengkap']);
          })
        };
      })
    };
    if (jenis === 'jurnal') return {
      judul: 'Jurnal mengajar dan kesesuaian RPS', berkas: 'Jurnal mengajar',
      bagian: kelas.filter(function (K) { return (ix(D).rps[K.id] || []).length || (ix(D).jurnal[K.id] || []).length; }).map(function (K) {
        const R = {}, J = {}, tr = tanggalRencana(D, K.id), b = [], ks = kesesuaian(D, [K]);
        (ix(D).rps[K.id] || []).forEach(function (r) { R[r.ke] = r; }); (ix(D).jurnal[K.id] || []).forEach(function (j) { J[j.ke] = j; });
        for (let i = 1; i <= K.n; i++) {
          const r = R[i] || {}, j = J[i];
          if (r.materi || j) b.push([i, j ? tgl(j.tgl) : '', r.materi || '', r.metode || '', r.cpmk || '', j ? j.materi : '', j ? j.metode : '', j ? j.sesuai || 'Belum diisi' : tr[i - 1] && tr[i - 1] <= D.hariIni ? 'Belum diisi' : '', j ? j.catatan : '']);
        }
        return { judul: label(D, K), lembar: K.mk + ' ' + K.nama, ket: ket(K) + ' Kesesuaian RPS: ' + (ks === null ? 'rencana belum diisi' : ang(ks, 1) + '%') + '.', kolom: ['Pertemuan', 'Tanggal', 'Rencana materi', 'Rencana metode', 'CPMK', 'Materi terlaksana', 'Metode terlaksana', 'Kesesuaian', 'Catatan'], baris: b };
      })
    };
    if (jenis === 'dispensasi') {
      const b = rekapDispen(D, kelas).map(function (x) {
        const m = mhs(D, x.nim), p = x.d && x.d.prestasi && D.prestasi.find(function (q) { return q.id === x.d.prestasi; });
        return [m.nama, x.nim, mk(D, x.k.mk).nama + ' (' + x.k.nama + ')', x.n, x.d ? x.d.alasan : 'Belum dicatat', x.d ? x.d.kegiatan : '', x.d ? rentang(x.d.mulai, x.d.selesai) : '', x.d && x.d.surat ? 'Lengkap' : 'Belum Ada Surat', p ? p.capaian + ' (' + p.status + ')' : ''];
      });
      return { judul: 'Mahasiswa dispensasi', berkas: 'Mahasiswa dispensasi', bagian: b.length ? [{ judul: 'Rekap dispensasi', lembar: 'Dispensasi', ket: '', kolom: ['Nama', 'NIM', 'Mata kuliah', 'Jumlah TM.D', 'Alasan', 'Kegiatan', 'Tanggal', 'Surat', 'Prestasi terkait'], baris: b }] : [] };
    }
    if (jenis === 'prestasi') {
      const boleh = {};
      kelas.forEach(function (K) { (ix(D).psr[K.id] || []).forEach(function (r) { boleh[r.nim] = 1; }); });
      const dari = saringPrestasi(D, Object.assign({}, s, { status: 'Terverifikasi' })).filter(function (p) { return !(s.mk || s.kelas || s.dosen) || boleh[p.nim]; });
      const bag = ['Internasional', 'Nasional', 'Lokal'].map(function (t) {
        return { judul: 'Tingkat ' + t, lembar: t, ket: '', kolom: ['Nama', 'NIM', 'Angkatan', 'Kegiatan', 'Cabang olahraga', 'Capaian', 'Penyelenggara', 'Tanggal'], baris: dari.filter(function (p) { return p.tingkat === t; }).map(function (p) { const m = mhs(D, p.nim); return [m.nama, p.nim, m.angkatan || '', p.kegiatan, p.cabang, p.capaian, p.penyelenggara, tgl(p.tanggal)]; }) };
      }).filter(function (b) { return b.baris.length; });
      return { judul: 'Prestasi mahasiswa menurut tingkat', berkas: 'Prestasi mahasiswa', bagian: bag };
    }
    if (jenis === 'epbm') {
      const R = [], rinci = [];
      periodeEpbm(D).forEach(function (P) {
        kelas.forEach(function (K) {
          const r = rekapEpbm(D, P.id, K.id), t = tindakEpbm(D, P.id, K.id), n = r ? r.n : pengisiEpbm(D, P.id, K.id), ps = (ix(D).psr[K.id] || []).length, jd = NAMA_EPBM[P.jenis];
          if (!ps && !n) return;
          R.push([jd, label(D, K), namaDosen(D, K), n + ' dari ' + ps, r ? bulat(rataEpbm(D, P, [K]), 2) : '', r ? '' : statusEpbm(D, P) === 'Ditutup' ? 'Pengisi kurang dari ' + MIN_PENGISI : statusEpbm(D, P), t ? t.rencana : '', t ? t.status : '']);
          if (!r) return;
          const b = P.tanya.reduce(function (a, q, i) {
            if (q.jenis === 'skala') a.push([i + 1, q.teks, r.q[q.id] === undefined ? '' : bulat(r.q[q.id], 2)]);
            else (r.t[q.id] || []).forEach(function (x, y) { a.push([y ? '' : i + 1, y ? '' : q.teks, x]); });
            return a;
          }, []);
          if (t) b.push(['', 'Tindak lanjut dosen (' + t.status + ')', t.rencana]);
          rinci.push({ judul: label(D, K) + ', ' + jd, lembar: K.mk + ' ' + K.nama + ' ' + P.jenis, ket: r.n + ' dari ' + ps + ' mahasiswa mengisi. Skala 1 sampai 5. Jawaban tanpa nama. Dosen: ' + (namaDosen(D, K) || 'belum ditetapkan').replace(/\.$/, '') + '.', kolom: ['No', 'Pertanyaan', 'Rata-rata atau jawaban'], baris: b });
        });
      });
      return { judul: 'Rekap EPBM dan tindak lanjut', berkas: 'Rekap EPBM', bagian: rinci.length ? [{ judul: 'Ringkasan semua kelas', lembar: 'Ringkasan', ket: 'Rekap hanya muncul setelah periode ditutup dan paling sedikit ' + MIN_PENGISI + ' mahasiswa mengisi.', kolom: ['Periode', 'Kelas', 'Dosen', 'Pengisi', 'Rata-rata', 'Keterangan', 'Tindak lanjut', 'Status tindak lanjut'], baris: R }].concat(rinci) : [] };
    }
    if (jenis === 'ami') return {
      judul: 'Kelengkapan bukti AMI', berkas: 'Kelengkapan bukti AMI',
      bagian: kelas.length ? [{ judul: 'Kelengkapan ' + BUKTI.length + ' dokumen per kelas', lembar: 'Bukti AMI', ket: 'Rata-rata kelengkapan ' + ang(rataBukti(D, kelas), 1) + '%.', kolom: ['Kelas', 'Dosen'].concat(BUKTI.map(function (b) { return b[1]; }), ['Kelengkapan (%)', 'Yang belum ada']),
        baris: kelas.map(function (K) { const b = bukti(D, K.id); return [label(D, K), namaDosen(D, K)].concat(b.isi.map(function (x) { return x.ada ? 'Ada' : 'Belum'; }), [bulat(b.pct, 1), b.kurang.join(', ')]); }) }] : []
    };
    if (jenis === 'capaian') {
      const semua = !(s.mk || s.kelas || s.dosen), saring = semua ? undefined : kelas, b = [];
      if (!(D.cpmk || []).length) return { judul: 'Capaian CPL dan CPMK', berkas: 'Capaian CPL dan CPMK', bagian: [] };
      if ((D.cpl || []).length) b.push(bagianCpl(D, saring));
      const baris = [];
      kelas.forEach(function (K) {
        const c = cpmkMk(D, K.mk);
        if (!cplMk(D, K.mk).length && !komponen(D, K.id).some(function (x) { return x.cpmk; })) { baris.push([K.mk + ' ' + mk(D, K.mk).nama, K.nama, '', '', '', 'Belum Dipetakan']); return; }
        c.forEach(function (x) { const n = capaianCpmk(D, x.id, [K]); baris.push([K.mk + ' ' + mk(D, K.mk).nama, K.nama, x.kode, x.deskripsi, cplCpmk(D, x.id).join(', ') || 'Belum Dipetakan', n === null ? 'Belum ada nilai tertaut' : bulat(n, 2)]); });
      });
      if (baris.length) b.push({ judul: 'Capaian CPMK per kelas', lembar: 'Capaian CPMK', ket: 'Rata-rata tertimbang nilai komponen yang tertaut ke CPMK.', kolom: ['Mata kuliah', 'Kelas', 'CPMK', 'Deskripsi', 'CPL terkait', 'Capaian'], baris: baris });
      return { judul: 'Capaian CPL dan CPMK', berkas: 'Capaian CPL dan CPMK', bagian: b };
    }
    if (jenis === 'prodi') return laporanProdi(D, kelas);
    return { judul: '', berkas: 'laporan', bagian: [] };
  }

  return { HURUF: HURUF, HARI: HARI, BULAN: BULAN, ix: ix, memo: memo, mk: mk, mhs: mhs, peserta: peserta, komponen: komponen, tgl: tgl, rentang: rentang, tambahHari: tambahHari, namaHari: namaHari, ang: ang, bulat: bulat, tanggalRencana: tanggalRencana, terlaksana: terlaksana, hadir: hadir, statusHadir: statusHadir, selesai: selesai, sebaranHadir: sebaranHadir, rataHadir: rataHadir, hitungSesuai: hitungSesuai, kesesuaian: kesesuaian, totalBobot: totalBobot, huruf: huruf, nilai: nilai, kurang: kurang, dispenPada: dispenPada, usulanDispen: usulanDispen, rekapDispen: rekapDispen, label: label, namaDosen: namaDosen, saringPrestasi: saringPrestasi, laporan: laporan,
    NAMA_EPBM: NAMA_EPBM, MIN_PENGISI: MIN_PENGISI, periodeEpbm: periodeEpbm, statusEpbm: statusEpbm, rekapEpbm: rekapEpbm, pengisiEpbm: pengisiEpbm, tindakEpbm: tindakEpbm, skalaEpbm: skalaEpbm, rataTanya: rataTanya, rataEpbm: rataEpbm,
    BUKTI: BUKTI, bukti: bukti, rataBukti: rataBukti, LEVEL: LEVEL, capaianCpmk: capaianCpmk, capaianCpl: capaianCpl, cpmkMk: cpmkMk, cplCpmk: cplCpmk, cplMk: cplMk };
})();
