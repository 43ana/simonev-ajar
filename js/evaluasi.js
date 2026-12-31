/* EPBM, bukti dukung AMI, serta pemetaan dan capaian CPL. Memakai komponen dari app.js dan rumus dari hitung.js. */
'use strict';

/* ============================================================ EPBM */

/** Pertanyaan contoh untuk periode pertama. Admin menyesuaikannya dengan instrumen resmi prodi. */
const TANYA_AWAL = [
  ['q-rencana', 'skala', 'Rencana pembelajaran dan penilaian disampaikan dengan jelas pada awal perkuliahan.', 'Rencana jelas'],
  ['q-rps', 'skala', 'Materi yang diajarkan sesuai dengan RPS.', 'Sesuai RPS'],
  ['q-contoh', 'skala', 'Dosen memberi contoh yang relevan dengan situasi di lapangan.', 'Contoh lapangan'],
  ['q-nilai', 'skala', 'Penilaian dilakukan secara terbuka dan sesuai kriteria.', 'Penilaian terbuka'],
  ['q-umpan', 'skala', 'Dosen memberi umpan balik yang membantu saya memperbaiki hasil belajar.', 'Umpan balik'],
  ['q-saran', 'terbuka', 'Saran perbaikan untuk perkuliahan dan praktik lapangan.', 'Saran']
].map(([id, jenis, teks, label]) => ({ id, jenis, teks, label }));
const SKALA = ['Sangat tidak setuju', 'Tidak setuju', 'Cukup', 'Setuju', 'Sangat setuju'];
const W_EPBM = { 'Belum dibuka': '', Dibuka: 'hijau', Ditutup: 'biru' }, W_TL = { Direncanakan: 'kuning', Berjalan: 'biru', Selesai: 'hijau' };

/** Data EPBM. Tetap aman bila data di perangkat berasal dari versi lama. */
const dataEpbm = (D) => D.epbm || (D.epbm = { periode: [], isi: [], sudah: [], rekap: {}, tl: [] });
const labelTanya = (q) => q.label || q.teks;
const batangEpbm = (P, kelas) => batang(H.skalaEpbm(P).map((q) => ({ l: labelTanya(q), n: H.rataTanya(S.D, P, q.id, kelas) })).filter((x) => x.n !== null).map((x) => ({ l: x.l, n: H.bulat(x.n, 1) })), { maks: 5 });
/** Lebar batang dan teks untuk "8 dari 12". */
const batangIsi = (n, dari) => h`<div class="rt"><div class="kecil angka">${n} dari ${dari}</div><div class="jl" style="margin-top:4px"><i style="width:${dari ? Math.min(100, n / dari * 100) : 0}%"></i></div></div>`;
/** Pasangan rata-rata tengah dan akhir semester. */
function kartuPasangan(kelas) {
  const D = S.D, T = H.periodeEpbm(D).find((p) => p.jenis === 'tengah'), A2 = H.periodeEpbm(D).find((p) => p.jenis === 'akhir'), id = {};
  [T, A2].forEach((P) => P && H.skalaEpbm(P).forEach((q) => { id[q.id] = labelTanya(q); }));
  const b = Object.keys(id).map((q) => ({ l: id[q], t: T ? H.rataTanya(D, T, q, kelas) : null, a: A2 ? H.rataTanya(D, A2, q, kelas) : null })).filter((x) => x.t !== null || x.a !== null), s = (x) => x === null ? '\u2014' : H.ang(H.bulat(x, 1));
  return h`<div class="kartu"><div class="kj"><h2>EPBM tengah dan akhir semester</h2>${b.length ? h`<div class="legenda"><span><i class="titik" style="background:#D98793"></i>Tengah</span><span><i class="titik" style="background:var(--utama)"></i>Akhir</span></div>` : ''}</div>${b.length ? b.map((x) => h`<div class="bt"><div class="l1"><span title="${x.l}">${x.l}</span><b class="angka">${s(x.t)} / ${s(x.a)}</b></div><div class="jl"><i class="muda" style="width:${(x.t || 0) / 5 * 100}%"></i></div><div class="jl"><i style="width:${(x.a || 0) / 5 * 100}%"></i></div></div>`) : h`<p class="redup">Rekap muncul setelah periode ditutup dan paling sedikit ${H.MIN_PENGISI} mahasiswa mengisi satu kelas.</p>`}</div>`;
}

/* --- Admin: periode dan pertanyaan --- */
function halEpbm() {
  const D = S.D, P0 = H.periodeEpbm(D), buka = P0.find((p) => H.statusEpbm(D, p) === 'Dibuka') || P0[P0.length - 1], tab = ['tengah', 'akhir'].includes(S.hal.tab) ? S.hal.tab : buka ? buka.jenis : 'tengah', P = P0.find((p) => p.jenis === tab);
  const nama = tab === 'tengah' ? 'tengah semester' : 'akhir semester', T = tabs([['tengah', 'Tengah semester'], ['akhir', 'Akhir semester']], tab);
  if (!P) return [kepala('EPBM', 'Evaluasi proses belajar mengajar, diisi mahasiswa tanpa nama.'), T, h`<div class="kartu">${kosong('clipboard-pen', 'Periode ' + nama + ' belum dibuat.', bisa() ? tb('periodeForm', 'Buat periode', 'plus', 1, { j: tab }) : '')}</div>`];
  const st = H.statusEpbm(D, P), K = D.kelas.filter((k) => H.peserta(D, k.id).length), n = K.reduce((a, k) => a + H.pengisiEpbm(D, P.id, k.id), 0), kunci = n > 0, ubah = bisa() && !kunci;
  const contoh = P.tanya.length === TANYA_AWAL.length && P.tanya.every((q, i) => q.teks === TANYA_AWAL[i].teks);
  return [kepala('EPBM', 'Evaluasi proses belajar mengajar, diisi mahasiswa tanpa nama.', bisa() ? [tb('periodeForm', 'Ubah periode', 'pencil', 0, { j: tab }), n ? '' : tb('hapusPeriode', 'Hapus', 'trash-2', 0, { id: P.id })] : ''), T,
    h`<div class="info">${ic('calendar-days')}<div>Periode ${nama}: <b>${H.rentang(P.buka, P.tutup)}</b> ${lencana(st, W_EPBM[st])}<div class="kecil">${{ 'Belum dibuka': 'Mahasiswa bisa mengisi mulai tanggal buka.', Dibuka: 'Rekap baru muncul setelah periode ditutup, supaya pengisi tetap tanpa nama.', Ditutup: 'Rekap tampil untuk kelas dengan paling sedikit ' + H.MIN_PENGISI + ' pengisi.' }[st]}</div></div></div>`,
    contoh && ubah ? h`<div class="info kuning">${ic('triangle-alert')}<div>Pertanyaan ini masih contoh. Sesuaikan dengan instrumen EPBM yang berlaku di prodi sebelum periode dibuka.</div></div>` : '',
    h`<div class="grid g2">${kartuPasangan(D.kelas)}<div class="kartu"><div class="kj"><h2>Daftar pertanyaan</h2>${ubah ? tb('tanyaForm', 'Tambah', 'plus', 0, { p: P.id }) : ''}</div>${kunci && bisa() ? h`<p class="kecil redup" style="margin-bottom:8px">Pertanyaan dikunci karena sudah ada yang mengisi.</p>` : ''}${P.tanya.map((q, i) => h`<div class="ag"><div style="min-width:0"><span class="redup">${i + 1}.</span> ${q.teks}<div style="margin-top:4px">${lencana(q.jenis === 'skala' ? 'Skala 1\u20135' : 'Terbuka', q.jenis === 'skala' ? '' : 'biru')}</div></div>${ubah ? h`<div class="aksi" style="flex:none;flex-wrap:nowrap;gap:4px">${i ? tik('tanyaNaik', 'Naikkan pertanyaan ' + (i + 1), 'arrow-up', { p: P.id, i }) : ''}${tik('tanyaForm', 'Ubah pertanyaan ' + (i + 1), 'pencil', { p: P.id, i })}${tik('tanyaHapus', 'Hapus pertanyaan ' + (i + 1), 'trash-2', { p: P.id, i })}</div>` : ''}</div>`)}</div></div>`,
    h`<div class="kj kj-luar"><h2>Pengisian per kelas</h2><div class="aksi">${tb('excel', 'Unduh Excel', 'download', 0, { j: 'epbm' })}${tb('pdf', 'Unduh PDF', 'file-down', 0, { j: 'epbm' })}</div></div>`,
    tabelPengisi(P, K)];
}
function tabelPengisi(P, K) {
  const D = S.D, tl = (k) => H.tindakEpbm(D, P.id, k.id), ket = (k) => H.rekapEpbm(D, P.id, k.id) ? 'Rekap tersedia' : H.statusEpbm(D, P) === 'Ditutup' ? 'Pengisi kurang' : 'Menunggu';
  return tabel('epbm', { baris: K, cari: 'Mata kuliah atau dosen', teks: (k) => H.label(D, k) + ' ' + H.namaDosen(D, k), kosong: kosong('users', 'Belum ada kelas yang memiliki peserta.'), saring: [{ k: 'r', l: 'Semua status', opsi: ['Rekap tersedia', 'Pengisi kurang', 'Menunggu'], dari: ket }],
    kolom: [{ l: 'Kelas', v: (k) => dua(H.mk(D, k.mk).nama, k.mk + ' ' + k.nama) }, { l: 'Dosen', v: (k) => H.namaDosen(D, k) || lencana('Belum ada', 'merah') }, { l: 'Sudah mengisi', v: (k) => batangIsi(H.pengisiEpbm(D, P.id, k.id), H.peserta(D, k.id).length) }, { l: 'Rata-rata', v: (k) => { const x = H.rataEpbm(D, P, [k]); return x === null ? '\u2014' : h`<b class="angka">${H.ang(H.bulat(x, 2))}</b>`; } }]
      .concat(P.jenis === 'tengah' ? [{ l: 'Tindak lanjut', v: (k) => tl(k) ? lencana(tl(k).status, W_TL[tl(k).status]) : H.rekapEpbm(D, P.id, k.id) ? lencana('Belum ditulis', 'kuning') : '\u2014' }] : [], [{ l: '', v: (k) => tombolKe({ n: 'kelas', id: k.id, tab: 'epbm' }, 'Lihat') }]) });
}
/** Semua perubahan periode lewat satu pintu supaya pemeriksaan bentrok di server selalu mendapat isi sebelumnya. */
function kirimPeriode(rec, pesan) {
  const lama = H.periodeEpbm(S.D).find((p) => p.id === rec.id), dasar = lama ? salin(lama) : null;
  kirim('simpanPeriode', { rec: salin(rec), dasar }, pesan, (D) => { const E = dataEpbm(D); E.periode = E.periode.filter((p) => p.id !== rec.id).concat(rec).sort((a, b) => a.buka < b.buka ? -1 : 1); });
  gambarIsi(true);
}

/* --- Tab EPBM di dalam kelas: Dosen, Kaprodi, Admin --- */
function drafTindak(K, P) {
  const id = K.id + '|tl', t = H.tindakEpbm(S.D, P.id, K.id) || { rencana: '', status: '' };
  return S.draf[id] || (S.draf[id] = { dasar: { rencana: t.rencana, status: t.status }, rencana: t.rencana, status: t.status || 'Direncanakan', kotor: false });
}
function tabEpbm(K) {
  const D = S.D, P0 = H.periodeEpbm(D), jp = H.peserta(D, K.id).length;
  if (!P0.length) return h`<div class="kartu">${kosong('clipboard-pen', 'Admin belum membuat periode EPBM untuk semester ini.')}</div>`;
  const kartu = P0.map((P) => {
    const r = H.rekapEpbm(D, P.id, K.id), st = H.statusEpbm(D, P), nm = P.jenis === 'tengah' ? 'tengah semester' : 'akhir semester', n = H.pengisiEpbm(D, P.id, K.id);
    if (r) return h`<div class="kartu"><h2>Rekap ${nm}</h2><p class="kecil redup" style="margin:4px 0 14px">${r.n} dari ${jp} mahasiswa mengisi. Skala 1 sampai 5. Rata-rata ${H.ang(H.bulat(H.rataEpbm(D, P, [K]), 2))}.</p>${batangEpbm(P, [K])}${P.tanya.filter((q) => q.jenis === 'terbuka' && (r.t[q.id] || []).length).map((q) => h`<details style="margin-top:12px"><summary class="tebal">${q.teks} (${r.t[q.id].length})</summary><div style="margin-top:10px">${r.t[q.id].map((x) => h`<p class="kutip">${x}</p>`)}</div></details>`)}</div>`;
    return h`<div class="kartu"><div class="kj"><h2>${P.jenis === 'tengah' ? 'Tengah' : 'Akhir'} semester ${{ Dibuka: 'masih dibuka', Ditutup: 'sudah ditutup', 'Belum dibuka': 'belum dibuka' }[st]}</h2>${lencana(st === 'Dibuka' ? 'Berlangsung' : st, W_EPBM[st])}</div><p class="kecil redup" style="margin-bottom:12px">${H.rentang(P.buka, P.tutup)}</p>${st === 'Belum dibuka' ? '' : batangIsi(n, jp)}<div class="info" style="margin:14px 0 0">${ic('shield-check')}<div>${st === 'Ditutup' ? 'Rekap tidak ditampilkan karena pengisi kurang dari ' + H.MIN_PENGISI + ', supaya jawaban tetap tanpa nama.' : 'Rekap muncul setelah periode ditutup, jika ada minimal ' + H.MIN_PENGISI + ' pengisi.'}</div></div></div>`;
  });
  const T = P0.find((p) => p.jenis === 'tengah'), t = T && H.tindakEpbm(D, T.id, K.id), tulis = T && H.statusEpbm(D, T) === 'Ditutup' && D.peran === 'Dosen' && bisa(), d = tulis && drafTindak(K, T);
  return [h`<div class="grid g2">${kartu}</div>`, tulis ? h`<div class="kartu"><h2>Tindak lanjut tengah semester</h2><p class="kecil redup" style="margin:4px 0 14px">Dapat dibaca mahasiswa kelas ini dan Kaprodi.</p>
      <div class="isian" id="w-tl"><label class="l" for="tl-r">Rencana perbaikan</label><textarea class="k" id="tl-r" data-i="tindak" data-k="rencana" rows="4" maxlength="2000" placeholder="Misalnya umpan balik tugas praktik diberikan paling lambat 3 hari setelah pertemuan.">${d.rencana}</textarea><span class="pesan-salah">Rencana perbaikan wajib diisi.</span></div>
      <div class="isian"><span class="l" id="l-tl">Status</span><div class="tiga" role="group" aria-labelledby="l-tl">${Object.keys(W_TL).map((s) => h`<button type="button" data-a="statusTindak" data-s="${s}" aria-pressed="${d.status === s ? 'true' : 'false'}">${s}</button>`)}</div></div>
      <div class="aksi" style="justify-content:flex-end">${tb('simpanTindak', 'Simpan tindak lanjut', '', 1, { p: T.id })}</div></div>`
    : t ? kartuTindak(t) : T && D.peran !== 'Dosen' && H.rekapEpbm(D, T.id, K.id) ? h`<div class="kartu">${kosong('message-square-text', 'Dosen belum menulis tindak lanjut tengah semester.')}</div>` : ''];
}
const kartuTindak = (t) => h`<div class="kartu"><div class="kj"><h2>Tindak lanjut dosen</h2>${lencana(t.status, W_TL[t.status])}</div><p style="white-space:pre-line">${t.rencana}</p><p class="kecil redup" style="margin-top:8px">Dari hasil EPBM tengah semester.</p></div>`;

/* --- Mahasiswa --- */
function kartuTindakMhs(K) {
  const D = S.D, T = H.periodeEpbm(D).find((p) => p.jenis === 'tengah'), t = T && H.tindakEpbm(D, T.id, K.id);
  return t ? kartuTindak(t) : '';
}
const sudahIsi = (p, k) => (dataEpbm(S.D).sudah || []).includes(p + '|' + k);
/** Periode yang sedang dibuka beserta kelas yang belum diisi. Hanya di semester aktif. */
const belumIsi = () => S.D.peran !== 'Mahasiswa' || !bisa() ? [] : H.periodeEpbm(S.D).filter((P) => H.statusEpbm(S.D, P) === 'Dibuka').map((P) => ({ P, kelas: S.D.kelas.filter((K) => !sudahIsi(P.id, K.id)) })).filter((x) => x.kelas.length);
const infoEpbmMhs = () => belumIsi().map(({ P, kelas }) => h`<div class="info kuning" style="align-items:center;flex-wrap:wrap;margin-top:16px">${ic('clipboard-pen')}<div style="flex:1 1 220px"><b>EPBM belum diisi untuk ${kelas.length} kelas</b><div class="kecil">${H.NAMA_EPBM[P.jenis]} dibuka sampai ${H.tgl(P.tutup)}. Jawaban disimpan tanpa nama.</div></div>${tombolKe({ n: 'epbm' }, 'Isi EPBM', '', 1)}</div>`);
function isiEpbm() {
  const D = S.D, x = S.hal, P0 = H.periodeEpbm(D).filter((P) => H.statusEpbm(D, P) === 'Dibuka'), P = P0.find((p) => p.id === x.p), K = x.id && H.ix(D).kelas[x.id];
  if (x.selesai && K) return h`<div class="kolom-isi"><div class="kartu selesai-besar"><span>${ic('check')}</span><h2>Terima kasih. Jawaban Anda terkirim tanpa nama.</h2><p class="redup" style="margin:8px 0 20px">${H.mk(D, K.mk).nama}, ${K.mk} ${K.nama}</p>${tombolKe({ n: 'epbm' }, 'Kembali ke daftar kelas', '', 1)}</div></div>`;
  if (P && K && bisa() && !sudahIsi(P.id, K.id)) return tanyaEpbm(P, K);
  const rahasia = h`<div class="info">${ic('shield-check')}<div>Jawaban disimpan tanpa nama. Aplikasi hanya mencatat bahwa Anda sudah mengisi.</div></div>`;
  if (!P0.length || !bisa()) {
    const nanti = H.periodeEpbm(D).find((q) => H.statusEpbm(D, q) === 'Belum dibuka');
    return [kepala('Isi EPBM', 'Evaluasi proses belajar mengajar.'), h`<div class="kartu">${kosong('clipboard-pen', nanti && bisa() ? H.NAMA_EPBM[nanti.jenis] + ' dibuka mulai ' + H.tgl(nanti.buka) + '.' : 'Tidak ada periode EPBM yang sedang dibuka.')}</div>`];
  }
  return P0.map((q, i) => [i ? h`<div style="height:12px"></div>` : '', kepala(i ? H.NAMA_EPBM[q.jenis] : 'Isi EPBM', H.NAMA_EPBM[q.jenis] + ' dibuka sampai ' + H.tgl(q.tutup) + '.'), i ? '' : rahasia,
    D.kelas.length ? h`<div class="grid g3">${D.kelas.map((k) => { const s = sudahIsi(q.id, k.id), isi = [h`<div class="aksi" style="justify-content:space-between;flex-wrap:nowrap"><div style="min-width:0"><span class="kecil redup">${k.mk} ${k.nama}</span><h2>${H.mk(D, k.mk).nama}</h2><p class="kecil redup">${H.namaDosen(D, k) || 'Dosen belum ditetapkan'}</p></div>${lencana(s ? 'Sudah diisi' : 'Belum diisi', s ? 'hijau' : 'kuning')}</div>`]; return s ? h`<div class="kartu">${isi}</div>` : h`<button class="kartu kk" data-a="keHal" data-hal="${JSON.stringify({ n: 'epbm', p: q.id, id: k.id, no: 0 })}">${isi}</button>`; })}</div>` : h`<div class="kartu">${kosong('book-open', 'Anda belum terdaftar di kelas mana pun.')}</div>`]);
}
const drafEpbm = () => { const id = S.hal.id + '|epbm|' + S.hal.p; return S.draf[id] || (S.draf[id] = { j: {}, t: {}, kotor: false }); };
function tanyaEpbm(P, K) {
  const D = S.D, n = Math.min(S.hal.no || 0, P.tanya.length - 1), q = P.tanya[n], d = drafEpbm(), m = P.tanya.length, akhir = n === m - 1, siap = q.jenis !== 'skala' || d.j[q.id];
  return h`<div class="kolom-isi"><button class="tautan" data-a="ke" data-n="epbm">${ic('arrow-left')} ${H.mk(D, K.mk).nama}</button>
    <div class="aksi" style="justify-content:space-between;margin:14px 0 6px"><b style="color:var(--pada-muda)">Pertanyaan ${n + 1} dari ${m}</b><span class="redup angka">${Math.round((n + 1) / m * 100)}%</span></div><div class="jl" style="margin-bottom:16px" aria-hidden="true"><i style="width:${(n + 1) / m * 100}%"></i></div>
    <div class="kartu"><p class="tanya-besar" id="tanya">${q.teks}</p>${q.jenis === 'skala' ? h`<div class="lima" role="group" aria-labelledby="tanya">${SKALA.map((t, i) => h`<button type="button" data-a="jawab" data-q="${q.id}" data-v="${i + 1}" aria-pressed="${d.j[q.id] === i + 1 ? 'true' : 'false'}"><b>${i + 1}</b>${t}</button>`)}</div>` : h`<textarea class="k" data-i="jawabTeks" data-q="${q.id}" rows="5" maxlength="1000" aria-labelledby="tanya" placeholder="Boleh dikosongkan. Jangan menulis nama atau NIM.">${d.t[q.id] || ''}</textarea>`}<p class="kecil redup" style="margin-top:14px;display:flex;gap:6px;align-items:center">${ic('shield-check')} Jawaban disimpan tanpa nama.</p></div>
    <div class="dua" style="gap:10px;display:grid;grid-template-columns:1fr 1fr"><button class="t" data-a="pindahTanya" data-d="-1" ${n ? '' : mentah('disabled')}>Sebelumnya</button><button class="t u" id="lanjut-epbm" data-a="${akhir ? 'kirimEpbm' : 'pindahTanya'}" data-d="1" ${siap ? '' : mentah('disabled')}>${akhir ? 'Kirim jawaban' : 'Berikutnya'}</button></div></div>`;
}
function pemberitahuanEpbm() {
  const D = S.D, a = belumIsi().map(({ P, kelas }) => ({ i: 'clipboard-pen', t: 'EPBM belum diisi untuk ' + kelas.length + ' kelas', s: H.NAMA_EPBM[P.jenis] + ' sampai ' + H.tgl(P.tutup), hal: { n: 'epbm' }, baru: 1 }));
  if (D.peran === 'Dosen' && bisa()) { const T = H.periodeEpbm(D).find((p) => p.jenis === 'tengah'); if (T) D.kelas.forEach((K) => { if (H.rekapEpbm(D, T.id, K.id) && !H.tindakEpbm(D, T.id, K.id)) a.push({ i: 'message-square-text', t: 'Tindak lanjut EPBM belum ditulis', s: H.label(D, K), hal: { n: 'kelas', id: K.id, tab: 'epbm' }, baru: 1 }); }); }
  return a;
}

/* ============================================================ BUKTI AMI */

const lencanaLengkap = (p) => lencana(H.ang(H.bulat(p, 0)) + '%', p >= 100 ? 'hijau' : p >= 50 ? 'kuning' : 'merah');
function tabAmi(K) {
  const D = S.D, b = H.bukti(D, K.id), ubah = bisa() && D.peran !== 'Kaprodi';
  return [h`<div class="kartu"><div class="kj"><h2>Kelengkapan ${H.ang(H.bulat(b.pct, 0))}%</h2><span class="kecil redup">${b.ada} dari ${b.dari} dokumen tersedia</span></div><div class="jl"><i style="width:${b.pct}%"></i></div></div>`,
    h`<div class="kartu"><table class="tb"><thead><tr><th>Bukti</th><th>Sumber</th><th>Status</th><th><span class="sr">Aksi</span></th></tr></thead><tbody>${b.isi.map((x) => h`<tr><td class="pokok">${dua(x.l, x.ket)}</td><td data-l="Sumber">${x.oto ? 'Otomatis dari aplikasi' : 'Unggahan dosen'}</td><td data-l="Status">${lencana(x.ada ? 'Ada' : 'Belum ada', x.ada ? 'hijau' : 'kuning')}</td><td class="aksi-td">${x.ref ? tombolBerkas(x.ref, 'Buka') : ''}${ubah && !x.oto ? [tb('buktiForm', x.tgl ? 'Ganti berkas' : 'Unggah', x.tgl ? '' : 'cloud-upload', 0, { k: K.id, j: x.j }), x.tgl ? tik('hapusBukti', 'Lepas ' + x.l, 'trash-2', { k: K.id, j: x.j }) : ''] : ''}</td></tr>`)}</tbody></table><p class="kecil redup" style="margin-top:12px">Berkas paling besar 10 MB. Untuk video, isi tautan. Mahasiswa tidak bisa melihat bukti ini.</p></div>`];
}
function halAmi() {
  const D = S.D, sel = (j) => ({ l: { rps: 'RPS', jurnal: 'Jurnal', presensi: 'Presensi', uts: 'Soal UTS', uas: 'Soal UAS', rubrik: 'Rubrik', nilai: 'Nilai', epbm: 'EPBM' }[j[0]], v: (K) => { const x = H.bukti(D, K.id).isi.find((y) => y.j === j[0]); return x.ada ? h`<span class="ya-kecil" title="${x.ket}">${ic('circle-check')}<span class="sr">Ada</span></span>` : h`<span class="redup" title="${x.ket}">\u2014<span class="sr">Belum ada</span></span>`; } });
  const r = H.rataBukti(D, D.kelas), penuh = D.kelas.filter((K) => H.bukti(D, K.id).pct >= 100).length;
  return [kepala('Bukti AMI', 'Kelengkapan ' + H.BUKTI.length + ' dokumen audit mutu internal per kelas.', [pilihSemester(), tb('excel', 'Unduh Excel', 'download', 0, { j: 'ami' }), tb('pdf', 'Unduh daftar kekurangan', 'file-down', 1, { j: 'ami' })]),
    angkaKartu([['folder-check', 'Rata-rata kelengkapan', pct(r), D.sem.nama], ['circle-check', 'Kelas lengkap', penuh + '/' + D.kelas.length, 'Semua dokumen ada'], ['circle-alert', 'Perlu dilengkapi', D.kelas.length - penuh, 'Kelas']]), h`<div style="height:16px"></div>`,
    tabel('ami', { baris: D.kelas.slice().sort((a, b) => H.bukti(D, a.id).pct - H.bukti(D, b.id).pct), cari: 'Mata kuliah atau dosen', teks: (K) => H.label(D, K) + ' ' + H.namaDosen(D, K), kosong: kosong('folder-check', 'Belum ada kelas untuk semester ini.'),
      saring: [{ k: 'l', l: 'Semua kelengkapan', opsi: ['Lengkap', 'Belum lengkap'], dari: (K) => H.bukti(D, K.id).pct >= 100 ? 'Lengkap' : 'Belum lengkap' }, { k: 'b', l: 'Semua kekurangan', opsi: H.BUKTI.map((x) => [x[1], 'Kurang ' + x[1]]), dari: (K) => H.bukti(D, K.id).kurang }, { k: 'dsn', l: 'Semua dosen', opsi: D.dosen.map((d) => [d.id, d.nama]), dari: (K) => K.dosen }],
      kolom: [{ l: 'Kelas', v: (K) => h`<button class="tautan" data-a="keHal" data-hal="${JSON.stringify({ n: 'kelas', id: K.id, tab: 'ami' })}">${kelasPendek(K)}</button><div class="kecil redup">${H.namaDosen(D, K) || 'Dosen belum ditetapkan'}</div>` }].concat(H.BUKTI.map(sel), [{ l: 'Kelengkapan', v: (K) => lencanaLengkap(H.bukti(D, K.id).pct) }]) })];
}

/* ============================================================ PEMETAAN DAN CAPAIAN CPL */

const dataPeta = (D) => D.peta || (D.peta = []);
const urutKode = (a, b) => a.localeCompare(b, 'id', { numeric: true });
const teksCpl = (id) => { const c = S.D.cpl.find((x) => x.id === id); return c ? c.id + ' ' + c.deskripsi : id; };
function selPeta(c) {
  const p = dataPeta(S.D).filter((x) => x.cpmk === c.id).sort((a, b) => urutKode(a.cpl, b.cpl));
  return h`<div class="aksi" style="gap:6px">${p.length ? p.map((x) => lencana(x.cpl + ' (' + x.lv + ')', 'marun')) : lencana('Belum Dipetakan', 'kuning')}${S.D.cpl.length ? h`<button class="tautan" type="button" data-a="petaForm" data-id="${c.id}">Petakan</button>` : ''}</div>`;
}
function infoPeta() {
  const D = S.D; if (!D.cpmk.length) return '';
  const n = D.mk.filter((m) => H.cplMk(D, m.kode).length).length;
  return h`<div class="info" style="align-items:center;flex-wrap:wrap">${ic('target')}<div style="flex:1 1 260px"><b>${n} dari ${D.mk.length} mata kuliah sudah dipetakan ke CPL.</b><div class="kecil">Tingkat pemetaan: I diperkenalkan, P dilatih, D dikuasai.</div></div>${tb('impor', 'Tempel pemetaan', 'clipboard-paste', 0, { j: 'peta' })}</div>`;
}
const batangCpl = () => { const D = S.D, a = D.cpl.map((c) => ({ c, n: H.capaianCpl(D, c.id), ada: dataPeta(D).some((p) => p.cpl === c.id) })).sort((x, y) => urutKode(x.c.id, y.c.id)); return a.map((x) => h`<div class="bt"><div class="l1"><span title="${teksCpl(x.c.id)}"><b>${x.c.id}</b> ${x.c.deskripsi}</span>${x.n === null ? lencana(x.ada ? 'Belum ada nilai' : 'Belum Dipetakan', 'kuning') : h`<b class="angka">${H.ang(H.bulat(x.n, 1))}</b>`}</div>${x.n === null ? '' : h`<div class="jl"><i style="width:${x.n}%"></i></div>`}</div>`); };
const kartuCpl = () => h`<div class="kartu"><div class="kj"><h2>Capaian CPL</h2><button class="tautan" data-a="ke" data-n="cpl">Lihat rincian</button></div>${S.D.cpl.length ? batangCpl() : h`<p class="redup">Admin belum mengisi CPL di Data Induk.</p>`}</div>`;
function halCpl() {
  const D = S.D, ada = D.mk.filter((m) => H.cpmkMk(D, m.kode).length), kode = ada.some((m) => m.kode === S.hal.mk) ? S.hal.mk : (ada.find((m) => H.cplMk(D, m.kode).length) || ada[0] || {}).kode, peta = D.mk.filter((m) => H.cplMk(D, m.kode).length).length;
  if (!D.cpl.length && !D.cpmk.length) return [kepala('Capaian CPL', 'Dihitung dari komponen nilai yang tertaut ke CPMK, lalu CPMK ke CPL.'), h`<div class="kartu">${kosong('target', 'CPL dan CPMK belum diisi. Admin mengisinya di menu Data Induk, tab CPL & CPMK.')}</div>`];
  return [kepala('Capaian CPL', 'Dihitung dari komponen nilai yang tertaut ke CPMK, lalu CPMK ke CPL.', [pilihSemester(), tb('excel', 'Unduh Excel', 'download', 0, { j: 'capaian' }), tb('pdf', 'Unduh PDF', 'file-down', 1, { j: 'capaian' })]),
    h`<div class="grid g2"><div class="kartu"><div class="kj"><h2>Capaian CPL</h2></div>${batangCpl()}</div><div class="kartu"><div class="kj"><h2>Capaian CPMK</h2>${ada.length ? h`<select class="k" style="width:auto;max-width:100%" data-i="cplMk" aria-label="Mata kuliah">${ada.map((m) => h`<option value="${m.kode}" ${m.kode === kode ? mentah('selected') : ''}>${m.kode} ${m.nama}</option>`)}</select>` : ''}</div>${kode ? H.cpmkMk(D, kode).slice().sort((a, b) => urutKode(a.kode, b.kode)).map((c) => { const n = H.capaianCpmk(D, c.id); return h`<div class="bt"><div class="l1"><span title="${c.deskripsi}"><b>${c.kode}</b> ${c.deskripsi}</span>${n === null ? lencana('Belum ada nilai', 'kuning') : h`<b class="angka">${H.ang(H.bulat(n, 1))}</b>`}</div>${n === null ? '' : h`<div class="jl"><i style="width:${n}%"></i></div>`}</div>`; }) : h`<p class="redup">Belum ada CPMK.</p>`}<p class="kecil redup" style="margin-top:12px">"Belum ada nilai" berarti belum ada komponen nilai yang ditautkan dosen ke CPMK itu, atau nilainya masih kosong.</p></div></div>`,
    h`<div class="kartu" style="margin-top:16px"><div class="kj"><h2>Pemetaan mata kuliah</h2><span class="kecil tebal" style="color:var(--pada-muda)">${peta} dari ${D.mk.length} mata kuliah dipetakan</span></div><div class="jl"><i style="width:${D.mk.length ? peta / D.mk.length * 100 : 0}%"></i></div></div>`,
    tabel('cpl', { baris: D.mk.slice().sort((a, b) => (H.cplMk(D, b.kode).length ? 1 : 0) - (H.cplMk(D, a.kode).length ? 1 : 0)), cari: 'Kode atau nama mata kuliah', teks: (m) => m.kode + ' ' + m.nama, saring: [{ k: 's', l: 'Semua status', opsi: ['Dipetakan', 'Belum Dipetakan'], dari: (m) => H.cplMk(D, m.kode).length ? 'Dipetakan' : 'Belum Dipetakan' }, { k: 'c', l: 'Semua CPL', opsi: D.cpl.map((c) => c.id).sort(urutKode), dari: (m) => H.cplMk(D, m.kode) }],
      kolom: [{ l: 'Mata kuliah', v: (m) => dua(m.nama, m.kode) }, { l: 'CPL terkait', v: (m) => H.cplMk(D, m.kode).slice().sort(urutKode).join(', ') || '\u2014' }, { l: 'Status', v: (m) => H.cplMk(D, m.kode).length ? lencana('Dipetakan', 'hijau') : lencana('Belum Dipetakan', 'kuning') }] })];
}
/** Mengirim perubahan pemetaan. lv kosong berarti pemetaan dilepas. */
function kirimPeta(ubah, pesan) {
  kirim('simpanPeta', { ubah }, pesan, (D) => { const P = dataPeta(D), kena = {}; ubah.forEach((u) => { kena[u.cpmk + '|' + u.cpl] = 1; }); D.peta = P.filter((p) => !kena[p.cpmk + '|' + p.cpl]).concat(ubah.filter((u) => u.lv)); });
}
IMPOR.peta = () => {
  const D = S.D, cari = {}, cpl = {}; D.cpmk.forEach((c) => { cari[norma(c.mk + c.kode)] = c.id; }); D.cpl.forEach((c) => { cpl[norma(c.id)] = c.id; });
  const ada = {}; dataPeta(D).forEach((p) => { ada[p.cpmk + '|' + p.cpl] = p.lv; });
  return { judul: 'Tempel pemetaan CPMK ke CPL', ket: 'Satu baris untuk satu pasangan. Tingkat: I diperkenalkan, P dilatih, D dikuasai. Isi CPL dan CPMK lebih dulu.', kolom: [{ k: 'mk', l: 'Kode MK' }, { k: 'kode', l: 'Kode CPMK', alias: ['Kode CPMK', 'CPMK'] }, { k: 'cpl', l: 'Kode CPL', alias: ['Kode CPL', 'CPL'] }, { k: 'lv', l: 'Tingkat', alias: ['Tingkat', 'Level'] }],
    rapi: (r) => Object.assign(r, { cpmk: cari[norma(r.mk + r.kode)] || '', idCpl: cpl[norma(r.cpl)] || '', lv: r.lv.trim().toUpperCase().slice(0, 1) }), kunci: (r) => r.cpmk + '|' + r.idCpl,
    cek: (r) => !r.cpmk ? 'CPMK tidak dikenal' : !r.idCpl ? 'CPL tidak dikenal' : !H.LEVEL[r.lv] ? 'Tingkat harus I, P, atau D' : ada[r.cpmk + '|' + r.idCpl] === r.lv ? 'Sudah dipetakan' : '',
    simpan: (b) => kirimPeta(b.map((r) => ({ cpmk: r.cpmk, cpl: r.idCpl, lv: r.lv })), b.length + ' pemetaan tersimpan.') };
};

/* ============================================================ AKSI */

const cariPeriode = (id) => H.periodeEpbm(S.D).find((p) => p.id === id);
Object.assign(A, {
  periodeForm: (d) => {
    const D = S.D, P = H.periodeEpbm(D).find((p) => p.jenis === d.j), lain = H.periodeEpbm(D).find((p) => p.jenis !== d.j);
    formulir((P ? 'Ubah periode ' : 'Buat periode ') + (d.j === 'tengah' ? 'tengah semester' : 'akhir semester'), [{ k: 'buka', l: 'Tanggal buka', t: 'tanggal', wajib: 1 }, { k: 'tutup', l: 'Tanggal tutup', t: 'tanggal', wajib: 1, ket: 'Mahasiswa masih bisa mengisi pada tanggal ini.' }], P || { buka: tglKini(), tutup: H.tambahHari(tglKini(), 13) }, (v) => {
      if (v.tutup < v.buka) return { k: 'tutup', pesan: 'Tidak boleh sebelum tanggal buka.' };
      kirimPeriode(P ? Object.assign({}, P, v) : { id: uuid(), jenis: d.j, buka: v.buka, tutup: v.tutup, tanya: salin(lain ? lain.tanya : TANYA_AWAL) }, 'Periode EPBM tersimpan.');
    });
  },
  hapusPeriode: (d) => tanya('Hapus periode ini?', 'Tanggal dan daftar pertanyaannya ikut terhapus. Belum ada mahasiswa yang mengisi.', 'Hapus', async (v, el) => { const r = await tunggu(el, () => panggil('hapusPeriode', { id: d.id })); if (!r) return false; const E = dataEpbm(S.D); E.periode = E.periode.filter((p) => p.id !== d.id); berubah(); gambarIsi(true); toast('Periode dihapus.', 'sukses'); }, 1),
  tanyaForm: (d) => {
    const P = cariPeriode(d.p), q = d.i === undefined ? null : P.tanya[d.i];
    formulir(q ? 'Ubah pertanyaan' : 'Tambah pertanyaan', [{ k: 'teks', l: 'Pertanyaan', t: 'area', wajib: 1 }, { k: 'jenis', l: 'Jenis jawaban', t: 'pilih', opsi: [['skala', 'Skala 1 sampai 5'], ['terbuka', 'Jawaban terbuka']] }, { k: 'label', l: 'Judul singkat', contoh: 'Umpan balik', ket: 'Dipakai di grafik.' }], q || { jenis: 'skala' }, (v) => {
      if (v.teks.length > 300) return { k: 'teks', pesan: 'Paling panjang 300 huruf.' }; if (v.label.length > 40) return { k: 'label', pesan: 'Paling panjang 40 huruf.' };
      const x = { id: q ? q.id : uuid(), jenis: v.jenis, teks: v.teks, label: v.label }, baru = q ? P.tanya.map((y) => y.id === q.id ? x : y) : P.tanya.concat(x);
      if (!baru.some((y) => y.jenis === 'skala')) return { k: 'jenis', pesan: 'Paling sedikit satu pertanyaan memakai skala.' };
      if (baru.length > 30) return { k: 'teks', pesan: 'Paling banyak 30 pertanyaan.' };
      kirimPeriode(Object.assign({}, P, { tanya: baru }), 'Pertanyaan tersimpan.');
    });
  },
  tanyaNaik: (d) => { const P = cariPeriode(d.p), t = P.tanya.slice(), i = Number(d.i); t.splice(i - 1, 0, t.splice(i, 1)[0]); kirimPeriode(Object.assign({}, P, { tanya: t }), ''); },
  tanyaHapus: (d) => { const P = cariPeriode(d.p), t = P.tanya.filter((x, i) => i !== Number(d.i)); if (!t.some((x) => x.jenis === 'skala')) return toast('Paling sedikit satu pertanyaan memakai skala.', 'galat'); tanya('Hapus pertanyaan ini?', P.tanya[d.i].teks, 'Hapus', () => { kirimPeriode(Object.assign({}, P, { tanya: t }), 'Pertanyaan dihapus.'); }, 1); },

  jawab: (d) => { const x = drafEpbm(); x.j[d.q] = Number(d.v); x.kotor = true; $$('.lima button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === d.v ? 'true' : 'false')); $('#lanjut-epbm').disabled = false; },
  pindahTanya: (d) => { S.hal = Object.assign({}, S.hal, { no: Math.max(0, (S.hal.no || 0) + Number(d.d)) }); try { history.replaceState({ hal: S.hal }, ''); } catch (e) { /* abaikan */ } gambarIsi(); window.scrollTo(0, 0); },
  kirimEpbm: () => {
    const P = cariPeriode(S.hal.p), k = S.hal.id, d = drafEpbm(), bolong = P.tanya.findIndex((q) => q.jenis === 'skala' && !d.j[q.id]);
    if (bolong > -1) { S.hal = Object.assign({}, S.hal, { no: bolong }); gambarIsi(); return toast('Masih ada pertanyaan yang belum dijawab.', 'galat'); }
    kirim('kirimEpbm', { p: P.id, k, j: d.j, t: d.t }, '', (D) => { dataEpbm(D).sudah.push(P.id + '|' + k); });
    delete S.draf[k + '|epbm|' + P.id];
    S.hal = { n: 'epbm', id: k, selesai: 1 }; try { history.replaceState({ hal: S.hal }, ''); } catch (e) { /* abaikan */ }
    gambarIsi(); window.scrollTo(0, 0);
  },
  statusTindak: (d) => { const x = S.draf[S.hal.id + '|tl']; x.status = d.s; x.kotor = true; $$('[data-a="statusTindak"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === d.s ? 'true' : 'false')); },
  simpanTindak: (d) => {
    const k = S.hal.id, x = S.draf[k + '|tl'], r = x.rencana.trim(); $('#w-tl').classList.toggle('salah', !r); if (!r) return $('#tl-r').focus();
    if (!x.kotor) return toast('Belum ada perubahan.', 'sukses');
    kirim('simpanTindakLanjut', { p: d.p, k, rencana: r, status: x.status, dasar: x.dasar }, 'Tindak lanjut tersimpan.', (D) => { const E = dataEpbm(D); E.tl = E.tl.filter((t) => !(t.p === d.p && t.k === k)).concat({ p: d.p, k, rencana: r, status: x.status }); });
    delete S.draf[k + '|tl']; gambarIsi(true);
  },

  buktiForm: (d) => {
    const x = H.bukti(S.D, d.k).isi.find((b) => b.j === d.j), lama = x.tgl ? x.ref : '';
    formulir((lama ? 'Ganti ' : 'Unggah ') + x.l, [{ k: 'berkas', l: 'Berkas atau tautan', t: 'berkas', wajib: 1 }], { berkas: lama }, (v) => { if (v.berkas !== lama) kirimBukti(d.k, d.j, v.berkas, lama, x.l + ' tersimpan.'); }, { tujuan: 'AMI', k: d.k });
  },
  hapusBukti: (d) => { const x = H.bukti(S.D, d.k).isi.find((b) => b.j === d.j); tanya('Lepas ' + x.l + '?', 'Bukti ini dilepas dari kelas. Berkas aslinya tetap ada di Google Drive.', 'Lepas', () => { kirimBukti(d.k, d.j, '', x.ref, 'Bukti dilepas.'); }, 1); },

  petaForm: (d) => {
    const D = S.D, c = D.cpmk.find((x) => x.id === d.id), ada = {}; dataPeta(D).forEach((p) => { if (p.cpmk === c.id) ada[p.cpl] = p.lv; });
    const isi = D.cpl.slice().sort((a, b) => urutKode(a.id, b.id)).map((x, i) => ({ k: 'c' + i, id: x.id, l: x.id + ' ' + x.deskripsi, t: 'pilih', kosong: 'Tidak dipetakan', opsi: Object.keys(H.LEVEL).map((v) => [v, v + ' - ' + H.LEVEL[v]]) })), nilai = {}; isi.forEach((f) => { nilai[f.k] = ada[f.id] || ''; });
    formulir('Petakan ' + c.kode, isi, nilai, (v) => { const u = isi.filter((f) => v[f.k] !== nilai[f.k]).map((f) => ({ cpmk: c.id, cpl: f.id, lv: v[f.k] })); if (u.length) { kirimPeta(u, 'Pemetaan tersimpan.'); gambarIsi(true); } }, { lebar: 1, atas: h`<p class="redup" style="margin-bottom:14px">${c.mk} ${H.mk(D, c.mk).nama}. ${c.deskripsi}</p>` });
  }
});
function kirimBukti(k, jenis, berkas, lama, pesan) {
  kirim('simpanBukti', { k, jenis, berkas, lama }, pesan, (D) => { D.ami = (D.ami || []).filter((b) => !(b.k === k && b.jenis === jenis)).concat(berkas ? { k, jenis, berkas, oleh: D.saya.nama, tgl: D.hariIni } : []); });
  gambarIsi(true);
}
Object.assign(I, {
  jawabTeks: (el) => { const d = drafEpbm(); d.t[el.dataset.q] = el.value; d.kotor = true; },
  tindak: (el) => { const d = S.draf[S.hal.id + '|tl']; d[el.dataset.k] = el.value; d.kotor = true; $('#w-tl').classList.remove('salah'); },
  cplMk: (el) => { S.hal = Object.assign({}, S.hal, { mk: el.value }); gambarIsi(true); }
});
Object.assign(HANYA_CHANGE, { cplMk: 1 });
