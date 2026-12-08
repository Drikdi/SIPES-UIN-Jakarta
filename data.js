/**
 * Dataset Portofolio Situs & Sistem Informasi UIN Syarif Hidayatullah Jakarta
 * Mencakup 23 data awal dari dokumen referensi + hasil verifikasi langsung & penemuan situs aktif.
 * Terstruktur mengikuti 6 kategori tugas & 4 Domain Arsitektur Enterprise (TOGAF ADM).
 */

window.UIN_EA_DATA = {
  categories: [
    {
      id: "akademik",
      name: "Sistem Akademik",
      shortName: "Akademik",
      code: "CAT-01",
      color: "#0F5132",
      bg: "#E8F5EE",
      description:
        "Menangani proses inti perkuliahan, administrasi akademik mahasiswa, pembelajaran daring (LMS), penjaminan mutu, dan referensi pustaka."
    },
    {
      id: "keuangan",
      name: "Sistem Keuangan",
      shortName: "Keuangan",
      code: "CAT-02",
      color: "#B45309",
      bg: "#FEF3C7",
      description:
        "Mengelola tagihan UKT, pembayaran Host-to-Host bank mitra, penyesuaian UKT, beasiswa, remunerasi, dan keuangan satker BLU."
    },
    {
      id: "pmb",
      name: "Sistem Mahasiswa Baru",
      shortName: "Mahasiswa Baru",
      code: "CAT-03",
      color: "#1D4ED8",
      bg: "#DBEAFE",
      description:
        "Menangani seluruh rangkaian seleksi penerimaan mahasiswa baru (jalur nasional maupun mandiri), informasi admisi, hingga daftar ulang."
    },
    {
      id: "sdm",
      name: "Sistem Kepegawaian / Akademik",
      shortName: "Kepegawaian / SDM",
      code: "CAT-04",
      color: "#6D28D9",
      bg: "#EDE9FE",
      description:
        "Pengelolaan sumber daya manusia (dosen & tendik), kinerja harian, presensi ASN, pelaporan BKD/tridharma, dan layanan kepegawaian."
    },
    {
      id: "portal",
      name: "Sistem Portal",
      shortName: "Portal & Layanan",
      code: "CAT-05",
      color: "#0E7490",
      bg: "#CFFAFE",
      description:
        "Gerbang utama informasi publik, ekosistem SSO & portal terintegrasi, portal fakultas, layanan TI, karier, alumni, dan komunikasi kampus."
    },
    {
      id: "lppm",
      name: "Sistem Penelitian dan Pengabdian Masyarakat",
      shortName: "Penelitian & PkM",
      code: "CAT-06",
      color: "#BE123C",
      bg: "#FFE4E6",
      description:
        "Ekosistem riset di bawah LP2M, pengelolaan KKN, publikasi jurnal ilmiah (OJS), repositori institusi, hibah PTKIN, dan indeksasi nasional."
    }
  ],

  initialSites: [
    // =========================================================
    // 1. SISTEM AKADEMIK
    // =========================================================
    {
      id: "sys-001",
      name: "AIS (Academic Information System)",
      category: "akademik",
      url: "https://akademik.uinjkt.ac.id",
      legacyUrl: "ais.uinjkt.ac.id",
      fungsi:
        "Sistem akademik inti untuk pengisian KRS, cetak KHS, jadwal kuliah, transkrip nilai, fitur Virtual Class, pendaftaran wisuda, dan validasi perwalian.",
      pengguna: "Mahasiswa, Dosen, Admin Akademik",
      status: "aktif",
      authType: "sso",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200; langsung mengarah ke Keycloak SSO UIN Jakarta (sso.uinjkt.ac.id, realm SSOUIN, client_id=eAkademik-portal). Subdomain lama ais.uinjkt.ac.id timeout.",
      ea: {
        bisnis: "Registrasi semester, penyusunan KRS, perkuliahan, penilaian akhir, dan yudisium/wisuda.",
        data: "System of Record untuk biodata mahasiswa, NIM, status aktif, kurikulum, kelas, nilai, dan transkrip.",
        aplikasi: "Core System (Dipertahankan & diperluas integrasi API-nya ke LMS dan Perpustakaan).",
        teknologi: "Web App (PHP) terintegrasi OpenID Connect Keycloak (sso.uinjkt.ac.id)."
      }
    },
    {
      id: "sys-002",
      name: "LMS Universitas (Moodle Pusat)",
      category: "akademik",
      url: "https://lms.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Learning Management System resmi tingkat universitas untuk pembelajaran daring, distribusi materi, kuis, dan mata kuliah umum tertentu (seperti Bahasa Inggris).",
      pengguna: "Mahasiswa, Dosen",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (/login/index.php). Masih menggunakan halaman login Moodle mandiri (belum otomatis SSO OIDC seperti AIS).",
      ea: {
        bisnis: "Penyelenggaraan perkuliahan daring dan evaluasi pembelajaran berbasis kelas virtual.",
        data: "Data enrolmen kelas daring, materi ajar, presensi daring, dan nilai tugas (belum sinkron otomatis ke AIS).",
        aplikasi: "Dipertahankan — kandidat utama konsolidasi LMS tunggal universitas.",
        teknologi: "Moodle LMS; direkomendasikan integrasi OIDC ke sso.uinjkt.ac.id & LTI/REST API ke AIS."
      }
    },
    {
      id: "sys-003",
      name: "LMS Alternatif / Prodi (FST / TI)",
      category: "akademik",
      url: "https://lms.uinjakarta.id",
      legacyUrl: "",
      fungsi:
        "Platform e-learning alternatif yang aktif digunakan dosen di lingkungan program studi tertentu (khususnya Teknik Informatika / FST) untuk distribusi materi dan pengumpulan tugas.",
      pengguna: "Mahasiswa, Dosen",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (/login/index.php). Menggunakan domain terpisah (uinjakarta.id) dengan autentikasi terpisah — contoh nyata fragmentasi aplikasi (data silo).",
      ea: {
        bisnis: "Distribusi modul praktikum, pengumpulan tugas, dan kuis perkuliahan tingkat prodi.",
        data: "Duplikasi data kelas, akun mahasiswa, dan nilai tugas terpisah dari LMS Universitas & AIS.",
        aplikasi: "Kandidat Konsolidasi — idealnya dimigrasi atau disatukan dengan LMS Universitas agar tidak terjadi duplikasi.",
        teknologi: "Moodle LMS independen pada domain terpisah uinjakarta.id."
      }
    },
    {
      id: "sys-004",
      name: "Portal Pusat Perpustakaan UIN Jakarta",
      category: "akademik",
      url: "https://perpus.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal layanan Pusat Perpustakaan untuk informasi keanggotaan, jam layanan, e-resources/jurnal berlangganan, administrasi bebas pustaka, dan panduan literasi.",
      pengguna: "Mahasiswa, Dosen, Pustakawan, Publik",
      status: "aktif",
      authType: "publik",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (redirect ke /id). Layanan pencarian koleksi buku (OPAC) dipisahkan ke subdomain tulis.uinjkt.ac.id.",
      ea: {
        bisnis: "Layanan informasi perpustakaan, administrasi bebas pustaka (syarat wisuda), dan akses basis data ilmiah.",
        data: "Informasi layanan pustaka & tautan status keanggotaan yang bergantung pada status aktif mahasiswa di AIS.",
        aplikasi: "Dipertahankan; perlu sinkronisasi status bebas pustaka otomatis ke modul wisuda AIS.",
        teknologi: "Web CMS Portal kampus terhubung dengan katalog OPAC TULIS."
      }
    },
    {
      id: "sys-005",
      name: "TULIS — OPAC Katalog Perpustakaan",
      category: "akademik",
      url: "https://tulis.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Online Public Access Catalog (OPAC) resmi Pusat Perpustakaan UIN Jakarta untuk penelusuran ketersediaan koleksi buku fisik, referensi, skripsi, dan peminjaman.",
      pengguna: "Mahasiswa, Dosen, Pustakawan, Peneliti",
      status: "aktif",
      authType: "terpisah",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Merupakan sistem OPAC aktual UIN Jakarta (subdomain opac.uinjkt.ac.id tidak aktif).",
      ea: {
        bisnis: "Pencarian katalog buku, sirkulasi peminjaman/pengembalian, dan pengecekan denda/bebas pustaka.",
        data: "Katalog bibliografi (System of Record koleksi fisik) & data peminjaman anggota.",
        aplikasi: "Dipertahankan — perlu integrasi API status aktif mahasiswa dari AIS.",
        teknologi: "Aplikasi katalog perpustakaan berbasis web."
      }
    },
    {
      id: "sys-006",
      name: "e-SPMI (Sistem Penjaminan Mutu Internal)",
      category: "akademik",
      url: "https://e-spmi.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Sistem digital pengelolaan dokumen standar mutu akademik, Audit Mutu Internal (AMI), evaluasi pembelajaran, dan kesiapan akreditasi program studi.",
      pengguna: "Pimpinan Prodi/Fakultas, Auditor AMI, Tim LPM",
      status: "aktif",
      authType: "terpisah",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Mendukung tata kelola mutu akademik di bawah LPM UIN Jakarta.",
      ea: {
        bisnis: "Siklus PPEPP (Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan) mutu akademik.",
        data: "Dokumen standar SPMI, instrumen AMI, dan bukti dukung akreditasi prodi.",
        aplikasi: "Dipertahankan — perlu penarikan data indikator akademik otomatis dari AIS & LP2M.",
        teknologi: "Aplikasi Web internal LPM UIN Jakarta."
      }
    },
    {
      id: "sys-007",
      name: "PDDIKTI (Pangkalan Data Pendidikan Tinggi)",
      category: "akademik",
      url: "https://pddikti.kemdiktisaintek.go.id",
      legacyUrl: "pddikti.kemdikbud.go.id",
      fungsi:
        "Pangkalan data nasional tempat pelaporan resmi aktivitas perkuliahan, status mahasiswa, dosen, dan verifikasi ijazah UIN Jakarta secara nasional.",
      pengguna: "Operator Feeder PUSTIPANDA, Mahasiswa, Publik",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200) pada domain baru Kemdiktisaintek. Menjadi target sinkronisasi pelaporan semester dari AIS.",
      ea: {
        bisnis: "Pelaporan kepatuhan akademik nasional setiap semester & verifikasi legalitas studi.",
        data: "Data nasional PT, prodi, mahasiswa, dosen, dan riwayat studi (sinkron dari AIS via Neo Feeder).",
        aplikasi: "Eksternal Nasional — wajib sinkronisasi terjadwal dari AIS.",
        teknologi: "Platform Nasional Kemdiktisaintek + sinkronisasi Neo Feeder API."
      }
    },

    // =========================================================
    // 2. SISTEM KEUANGAN
    // =========================================================
    {
      id: "sys-008",
      name: "Layanan Pembayaran UKT (AIS Keuangan & Bank Mitra)",
      category: "keuangan",
      url: "https://akademik.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Modul keuangan terintegrasi di dalam AIS untuk menampilkan rincian tagihan UKT, nomor virtual account, dan status pembayaran Host-to-Host dengan bank mitra (Mandiri, BSI, BRI, BNI).",
      pengguna: "Mahasiswa, Bagian Keuangan (Biro PK)",
      status: "aktif",
      authType: "sso",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi aktif di dalam portal AIS (akademik.uinjkt.ac.id via SSO). Integrasi pembayaran berjalan Host-to-Host (H2H) dengan perbankan mitra.",
      ea: {
        bisnis: "Penagihan UKT per semester, verifikasi pembayaran, dan pembukaan akses pengisian KRS otomatis.",
        data: "System of Record status tagihan & riwayat pelunasan UKT mahasiswa.",
        aplikasi: "Dipertahankan — contoh integrasi antar-sistem yang sudah berjalan baik (H2H Bank ↔ AIS).",
        teknologi: "Modul Web AIS + Integrasi Host-to-Host (H2H) API perbankan mitra."
      }
    },
    {
      id: "sys-009",
      name: "Portal Penyesuaian / Banding UKT",
      category: "keuangan",
      url: "https://ukt.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Layanan pengajuan peninjauan ulang, penurunan, cicilan, atau keringanan golongan UKT mahasiswa beserta unggah berkas verifikasi ekonomi.",
      pengguna: "Mahasiswa, Tim Verifikator Keuangan",
      status: "internal",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Dari data docx; saat diverifikasi DNS ukt.uinjkt.ac.id tidak aktif secara publik (kemungkinan hanya dibuka musiman/periode banding atau dialihkan ke portal Admisi/AIS).",
      ea: {
        bisnis: "Pengajuan, verifikasi dokumen ekonomi, dan penetapan perubahan kelompok UKT mahasiswa.",
        data: "Data berkas banding & SK perubahan golongan UKT (harus tersinkron ke modul tagihan AIS).",
        aplikasi: "Perlu Integrasi — idealnya menjadi modul permanen di dalam AIS/E-Semesta berbasis SSO.",
        teknologi: "Layanan musiman/internal; disarankan konsolidasi di bawah SSO & API Keuangan."
      }
    },
    {
      id: "sys-010",
      name: "Sistem Remunerasi & Keuangan Internal",
      category: "keuangan",
      url: "https://remun.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Pengelolaan data capaian kinerja, poin remunerasi, dan perhitungan tunjangan kinerja pegawai/dosen di lingkungan Badan Layanan Umum (BLU) UIN Jakarta.",
      pengguna: "Dosen, Tenaga Kependidikan, Bagian Keuangan",
      status: "internal",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Dari data docx; DNS remun.uinjkt.ac.id tidak resolvable secara publik (akses internal/intranet atau terhubung dengan aplikasi aktif e-kinerja.uinjkt.ac.id).",
      ea: {
        bisnis: "Evaluasi capaian kinerja individu dan kalkulasi pembayaran remunerasi pegawai BLU.",
        data: "System of Record komponen remunerasi; membutuhkan input data dari AIS, SISTER, e-Kinerja, dan Presensi.",
        aplikasi: "Perlu Integrasi Data — menghindari input ulang bukti kinerja dosen/tendik di banyak sistem.",
        teknologi: "Aplikasi internal keuangan BLU; memerlukan middleware data dari e-Kinerja & SDM."
      }
    },
    {
      id: "sys-011",
      name: "e-Beasiswa UIN Jakarta",
      category: "keuangan",
      url: "https://e-beasiswa.uinjkt.ac.id",
      legacyUrl: "beasiswa.uinjkt.ac.id",
      fungsi:
        "Sistem pengelolaan pendaftaran, seleksi, verifikasi berkas, dan pemantauan penerima beasiswa mahasiswa (KIP-Kuliah, BLU, mitra swasta, dan yayasan).",
      pengguna: "Mahasiswa, Tim Kemahasiswaan & Keuangan",
      status: "aktif",
      authType: "terpisah",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Catatan: subdomain lama beasiswa.uinjkt.ac.id mengalami masalah sertifikat SSL, sedangkan e-beasiswa.uinjkt.ac.id aktif normal.",
      ea: {
        bisnis: "Pendaftaran, seleksi penerima bantuan pendidikan, dan pemotongan/penyaluran dana UKT beasiswa.",
        data: "Data penerima beasiswa & status kelayakan IPK/UKT (membutuhkan verifikasi dari AIS).",
        aplikasi: "Dipertahankan — perlu integrasi SSO & sinkronisasi otomatis status penerima ke tagihan UKT AIS.",
        teknologi: "Aplikasi Web Layanan Mahasiswa UIN Jakarta."
      }
    },
    {
      id: "sys-012",
      name: "SAKTI Kemenkeu (Keuangan Satker BLU)",
      category: "keuangan",
      url: "https://sakti.kemenkeu.go.id",
      legacyUrl: "",
      fungsi:
        "Sistem Aplikasi Keuangan Tingkat Instansi milik Kementerian Keuangan yang digunakan Biro Perencanaan & Keuangan UIN Jakarta untuk penganggaran, bendahara, aset BMN, dan pelaporan keuangan negara.",
      pengguna: "Biro Perencanaan & Keuangan, PPK, Bendahara BLU",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Wajib digunakan oleh seluruh satuan kerja PTKIN/BLU di bawah Kemenag.",
      ea: {
        bisnis: "Perencanaan anggaran DIPA, realisasi belanja, pengelolaan PNBP/BLU, dan akuntansi pemerintah.",
        data: "System of Record laporan keuangan resmi negara, realisasi anggaran, dan aset BMN.",
        aplikasi: "Eksternal Pemerintah (Mandatory) — integrasi rekonsiliasi dengan laporan penerimaan UKT internal.",
        teknologi: "Platform Web Nasional Kementerian Keuangan RI."
      }
    },

    // =========================================================
    // 3. SISTEM MAHASISWA BARU
    // =========================================================
    {
      id: "sys-013",
      name: "Portal SPMB Mandiri UIN Jakarta",
      category: "pmb",
      url: "https://spmb.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Sistem pendaftaran ujian masuk jalur mandiri (SPMB Mandiri Reguler, Non-Reguler/Prestasi, Pascasarjana), cetak kartu ujian, pengumuman kelulusan, dan registrasi ulang.",
      pengguna: "Calon Mahasiswa Baru, Panitia PMB",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200. Merupakan sistem transaksional utama seleksi jalur mandiri UIN Jakarta.",
      ea: {
        bisnis: "Pendaftaran calon mahasiswa mandiri, verifikasi pembayaran formulir, seleksi ujian, hingga penetapan kelulusan.",
        data: "Data pendaftar, nilai seleksi, dan berkas daftar ulang (harus ditransfer otomatis ke AIS saat menjadi NIM).",
        aplikasi: "Dipertahankan — perlu pipeline API otomatis untuk migrasi calon mahasiswa lulus ke AIS tanpa impor CSV manual.",
        teknologi: "Aplikasi Web PMB terhubung pembayaran formulir bank mitra."
      }
    },
    {
      id: "sys-014",
      name: "Portal Admisi UIN Jakarta",
      category: "pmb",
      url: "https://admisi.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Pusat informasi dan layanan admisi seluruh jalur masuk (SNBP, SNBT, SPAN-PTKIN, UM-PTKIN, SPMB Mandiri), jadwal seleksi, daya tampung prodi, serta unggah berkas daftar ulang/UKT.",
      pengguna: "Publik, Calon Mahasiswa Baru, Panitia Admisi",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200. Berfungsi bersama penerimaan.uinjkt.ac.id dan spmb.uinjkt.ac.id dalam ekosistem PMB.",
      ea: {
        bisnis: "Informasi admisi lintas jalur dan verifikasi berkas daftar ulang serta penentuan kelompok UKT awal.",
        data: "Data profil ekonomi calon mahasiswa baru & kelengkapan daftar ulang.",
        aplikasi: "Dipertahankan — perlu penegasan batas peran dengan spmb.uinjkt.ac.id & penerimaan.uinjkt.ac.id agar tidak membingungkan pendaftar.",
        teknologi: "Portal Web Admisi berbasis cloud/server kampus."
      }
    },
    {
      id: "sys-015",
      name: "Portal Informasi Penerimaan (penerimaan.uinjkt.ac.id)",
      category: "pmb",
      url: "https://penerimaan.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal informasi resmi penerimaan mahasiswa baru UIN Jakarta berisi brosur, profil program studi, persyaratan jalur masuk, pengumuman resmi, dan tautan pendaftaran.",
      pengguna: "Publik, Calon Mahasiswa Baru, Sekolah/Orang Tua",
      status: "aktif",
      authType: "publik",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200, redirect ke /id). Memperlihatkan adanya 3 subdomain PMB berbeda (spmb, admisi, penerimaan).",
      ea: {
        bisnis: "Diseminasi informasi promosi penerimaan mahasiswa baru dan panduan jalur masuk.",
        data: "Konten publik informasi prodi, kuota, kalender PMB, dan FAQ pendaftaran.",
        aplikasi: "Kandidat Konsolidasi Portal — dapat disatukan navigasinya dengan admisi.uinjkt.ac.id.",
        teknologi: "Web CMS Publik UIN Jakarta."
      }
    },
    {
      id: "sys-016",
      name: "Portal Nasional SNPMB (SNBP & SNBT)",
      category: "pmb",
      url: "https://snpmb.id",
      legacyUrl: "",
      fungsi:
        "Portal seleksi nasional masuk perguruan tinggi negeri untuk program studi umum di UIN Jakarta melalui jalur SNBP (prestasi) dan UTBK-SNBT (tes).",
      pengguna: "Calon Mahasiswa Baru, Operator Sekolah, Panitia Nasional",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Data peserta lulus ditarik panitia PMB UIN Jakarta untuk proses daftar ulang di Admisi & AIS.",
      ea: {
        bisnis: "Seleksi masuk nasional program studi umum Kemdiktisaintek.",
        data: "Data kelulusan peserta SNBP/SNBT (sumber hulu sebelum masuk ke Admisi & AIS).",
        aplikasi: "Eksternal Nasional — integrasi impor data kelulusan ke sistem daftar ulang kampus.",
        teknologi: "Platform Seleksi Nasional SNPMB."
      }
    },
    {
      id: "sys-017",
      name: "SPAN-PTKIN Nasional",
      category: "pmb",
      url: "https://span.ptkin.ac.id",
      legacyUrl: "",
      fungsi:
        "Seleksi Prestasi Akademik Nasional Perguruan Tinggi Keagamaan Islam Negeri berbasis nilai rapor tanpa ujian tulis untuk prodi keagamaan UIN Jakarta.",
      pengguna: "Siswa MA/SMA/SMK, Operator Sekolah, Panitia PTKIN",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Merupakan jalur seleksi nasional resmi di bawah Kementerian Agama RI.",
      ea: {
        bisnis: "Seleksi prestasi nasional program studi keagamaan PTKIN.",
        data: "Data peserta lulus SPAN-PTKIN yang diteruskan ke proses registrasi ulang UIN Jakarta.",
        aplikasi: "Eksternal Kemenag — integrasi transfer data kelulusan ke Admisi/AIS.",
        teknologi: "Portal Nasional Panitia PTKIN Kemenag."
      }
    },
    {
      id: "sys-018",
      name: "UM-PTKIN Nasional",
      category: "pmb",
      url: "https://um.ptkin.ac.id",
      legacyUrl: "",
      fungsi:
        "Ujian Masuk Perguruan Tinggi Keagamaan Islam Negeri secara nasional berbasis Sistem Seleksi Elektronik (SSE) untuk prodi keagamaan UIN Jakarta.",
      pengguna: "Calon Mahasiswa Baru, Panitia Lokal/Nasional PTKIN",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Hasil kelulusan ditindaklanjuti dengan daftar ulang pada portal Admisi UIN Jakarta.",
      ea: {
        bisnis: "Seleksi ujian masuk nasional SSE prodi keagamaan.",
        data: "Data kelulusan UM-PTKIN sebagai input daftar ulang & penerbitan NIM di AIS.",
        aplikasi: "Eksternal Kemenag — integrasi pasca-seleksi ke portal daftar ulang.",
        teknologi: "Portal SSE Nasional PTKIN Kemenag."
      }
    },

    // =========================================================
    // 4. SISTEM KEPEGAWAIAN / AKADEMIK (SDM)
    // =========================================================
    {
      id: "sys-019",
      name: "SIMPEL SDM UIN Jakarta (Portal SDM & Kepegawaian)",
      category: "sdm",
      url: "https://sdmuinjakarta.id",
      legacyUrl: "sdm.uinjkt.ac.id",
      fungsi:
        "Simplifikasi Pelayanan SDM di bawah Biro AUK untuk layanan kenaikan pangkat/jabatan fungsional, cuti pegawai, KGB, Taspen, LHKPN/SPT, serta kebijakan kepegawaian.",
      pengguna: "Dosen, Tenaga Kependidikan, Biro AUK",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Hasil verifikasi langsung: subdomain lama sdm.uinjkt.ac.id (di docx) tidak aktif; portal layanan SDM resmi yang aktif saat ini adalah sdmuinjakarta.id (HTTP 200).",
      ea: {
        bisnis: "Layanan administrasi kepegawaian, usulan kenaikan pangkat/jabatan fungsional, cuti, dan pensiun.",
        data: "Data layanan administrasi pegawai internal Biro AUK.",
        aplikasi: "Dipertahankan — disarankan migrasi domain ke *.uinjkt.ac.id dan integrasi SSO.",
        teknologi: "Web App mandiri pada domain eksternal sdmuinjakarta.id."
      }
    },
    {
      id: "sys-020",
      name: "SISTER Cloud (Portofolio & BKD Dosen)",
      category: "sdm",
      url: "https://sister.kemdiktisaintek.go.id",
      legacyUrl: "sister.uinjkt.ac.id",
      fungsi:
        "Sistem Informasi Sumberdaya Terintegrasi nasional untuk pengelolaan portofolio tridharma dosen, pelaporan Beban Kerja Dosen (BKD), sertifikasi dosen, dan kenaikan jabatan akademik.",
      pengguna: "Dosen, Asesor BKD, Admin Kepegawaian PT",
      status: "aktif",
      authType: "eksternal",
      source: "docx-verified",
      verificationNote:
        "Hasil verifikasi: subdomain lokal sister.uinjkt.ac.id (di docx) tidak aktif lagi sejak migrasi nasional ke SISTER Cloud (sister.kemdiktisaintek.go.id, HTTP 200).",
      ea: {
        bisnis: "Pelaporan BKD per semester, sertifikasi dosen, dan rekam jejak tridharma nasional.",
        data: "System of Record portofolio karir & BKD dosen tingkat nasional.",
        aplikasi: "Eksternal Nasional — perlu sinkronisasi data pengajaran (AIS) dan penelitian (LP2M/SINTA).",
        teknologi: "Cloud Platform Nasional Kemdiktisaintek."
      }
    },
    {
      id: "sys-021",
      name: "AIS Modul Dosen (Pengajaran & Perwalian)",
      category: "sdm",
      url: "https://akademik.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Modul khusus dosen di dalam AIS untuk persetujuan KRS mahasiswa bimbingan (Dosen PA), monitoring jadwal mengajar, berita acara perkuliahan, dan penginputan nilai akhir.",
      pengguna: "Dosen, Ketua Program Studi",
      status: "aktif",
      authType: "sso",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 melalui SSO UIN Jakarta (sso.uinjkt.ac.id). Dosen saat ini masih perlu menyalin nilai dari LMS secara manual ke AIS.",
      ea: {
        bisnis: "Perwalian akademik, pelaksanaan pengajaran, dan pengesahan nilai akhir mahasiswa.",
        data: "Data beban mengajar dosen & nilai resmi mahasiswa (sumber untuk BKD dan remunerasi).",
        aplikasi: "Core System — perlu sinkronisasi dua arah dengan LMS agar dosen tidak input nilai 2 kali.",
        teknologi: "Modul Web AIS terautentikasi Keycloak SSO."
      }
    },
    {
      id: "sys-022",
      name: "e-Kinerja Pegawai UIN Jakarta",
      category: "sdm",
      url: "https://e-kinerja.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Sistem pelaporan Sasaran Kinerja Pegawai (SKP), log aktivitas kinerja harian/bulanan pegawai, dan penilaian kinerja di lingkungan UIN Syarif Hidayatullah Jakarta.",
      pengguna: "Dosen, Tenaga Kependidikan, Pejabat Penilai",
      status: "aktif",
      authType: "terpisah",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Berperan penting menjembatani data kepegawaian dengan perhitungan remunerasi BLU.",
      ea: {
        bisnis: "Penyusunan SKP, pencatatan capaian kinerja berkala, dan verifikasi atasan langsung.",
        data: "Data capaian kinerja pegawai (input utama bagi sistem remunerasi).",
        aplikasi: "Dipertahankan — perlu integrasi SSO & API ke Sistem Remunerasi serta SIMPEG.",
        teknologi: "Aplikasi Web internal UIN Jakarta."
      }
    },
    {
      id: "sys-023",
      name: "SIMPEG 5 Kementerian Agama",
      category: "sdm",
      url: "https://simpeg5.kemenag.go.id",
      legacyUrl: "",
      fungsi:
        "Sistem Informasi Manajemen Kepegawaian terpusat Kementerian Agama RI untuk pendataan induk ASN/PNS/PPPK, riwayat golongan, mutasi, dan arsip kepegawaian digital.",
      pengguna: "Dosen ASN, Tendik ASN, Operator Kepegawaian Kemenag",
      status: "aktif",
      authType: "eksternal",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200. Merupakan induk data kepegawaian ASN di bawah Kementerian Agama RI.",
      ea: {
        bisnis: "Pengelolaan data induk ASN Kemenag, mutasi, kepangkatan, dan sinkronisasi BKN.",
        data: "System of Record kepegawaian ASN (NIP, pangkat, golongan, jabatan).",
        aplikasi: "Eksternal Kemenag — idealnya data profil pegawai disinkronkan otomatis ke direktori SDM kampus.",
        teknologi: "Platform Web Nasional Biro Kepegawaian Kemenag RI."
      }
    },
    {
      id: "sys-024",
      name: "Superapps Pusaka Kemenag (Presensi & Layanan ASN)",
      category: "sdm",
      url: "https://pusaka-v3.kemenag.go.id",
      legacyUrl: "",
      fungsi:
        "Aplikasi layanan terpadu Kementerian Agama yang digunakan pegawai ASN UIN Jakarta untuk presensi kehadiran berbasis lokasi, pengajuan cuti/izin, serta rekap kehadiran harian.",
      pengguna: "Dosen ASN, Tenaga Kependidikan ASN",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Dalam docx sebelumnya digabung bersama SIMPEG; dipisahkan agar pemetaan aplikasinya akurat.",
      ea: {
        bisnis: "Pencatatan kehadiran harian pegawai ASN dan validasi kedisiplinan kerja.",
        data: "System of Record presensi harian ASN (dibutuhkan untuk potongan/perhitungan tunjangan kinerja).",
        aplikasi: "Eksternal Kemenag — perlu mekanisme tarik rekap otomatis ke e-Kinerja/Remunerasi.",
        teknologi: "Superapps Web & Mobile (Android/iOS) Kementerian Agama RI."
      }
    },
    {
      id: "sys-025",
      name: "SRIKANDI — Kearsipan & Persuratan Dinamis",
      category: "sdm",
      url: "https://srikandi.arsip.go.id",
      legacyUrl: "",
      fungsi:
        "Sistem Informasi Kearsipan Dinamis Terintegrasi nasional yang digunakan untuk tata naskah dinas elektronik, disposisi surat resmi, dan tanda tangan elektronik pejabat kampus.",
      pengguna: "Pimpinan Universitas/Fakultas, Staf Tata Usaha, ASN",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Standar SPBE nasional untuk tata persuratan dinas instansi pemerintah/PTKIN.",
      ea: {
        bisnis: "Korespondensi resmi, disposisi pimpinan, penerbitan SK elektronik, dan pengarsipan dinamis.",
        data: "Arsip surat masuk/keluar dan naskah dinas bertanda tangan elektronik (BSrE).",
        aplikasi: "Eksternal Nasional (ANRI/SPBE) — melengkapi administrasi perkantoran digital kampus.",
        teknologi: "Platform SPBE Nasional terintegrasi Sertifikat Elektronik BSrE."
      }
    },

    // =========================================================
    // 5. SISTEM PORTAL
    // =========================================================
    {
      id: "sys-026",
      name: "Website Resmi UIN Syarif Hidayatullah Jakarta",
      category: "portal",
      url: "https://uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal utama institusi berisi profil universitas, berita resmi, pengumuman, direktori fakultas & lembaga, agenda kampus, serta tautan seluruh layanan digital.",
      pengguna: "Publik, Calon Mahasiswa, Sivitas Akademika, Mitra",
      status: "aktif",
      authType: "publik",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (redirect ke /id). Gerbang informasi publik utama kampus.",
      ea: {
        bisnis: "Komunikasi publik, branding institusi, keterbukaan informasi (PPID), dan direktori layanan.",
        data: "Konten profil institusi, berita, pengumuman resmi, dan indeks layanan digital.",
        aplikasi: "Dipertahankan sebagai front-door informasi publik universitas.",
        teknologi: "Web Portal CMS terpusat."
      }
    },
    {
      id: "sys-027",
      name: "E-Semesta (Portal Ekosistem Digital Terintegrasi)",
      category: "portal",
      url: "https://e-semesta.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal ekosistem layanan digital terintegrasi (dashboard launcher) bagi sivitas akademika UIN Jakarta untuk mengakses aplikasi akademik, layanan mahasiswa, dan perangkat internal secara terpusat.",
      pengguna: "Mahasiswa, Dosen, Tenaga Kependidikan",
      status: "aktif",
      authType: "sso",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200). Merupakan inisiatif strategis UIN Jakarta menuju portal satu pintu (single entry point).",
      ea: {
        bisnis: "Akses terpadu lintas layanan kampus bagi seluruh sivitas akademika.",
        data: "Agregasi profil sesi pengguna dan pemetaan hak akses aplikasi sesuai peran (RBAC).",
        aplikasi: "Strategis (Kembangkan) — jadikan hub utama seluruh aplikasi di 6 kategori.",
        teknologi: "Portal Integrasi Web terhubung dengan Identity Provider SSO UIN Jakarta."
      }
    },
    {
      id: "sys-028",
      name: "SSO UIN Jakarta (Identity Provider — Keycloak)",
      category: "portal",
      url: "https://sso.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Identity Provider (IdP) terpusat berbasis Keycloak (realm SSOUIN) yang menyediakan autentikasi Single Sign-On protokol OpenID Connect (OIDC) untuk aplikasi kampus seperti AIS dan e-Alumni.",
      pengguna: "Mahasiswa, Dosen, Tendik, Alumni, Tim Developer TI",
      status: "aktif",
      authType: "sso",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi teknis langsung (HTTP 200): terkonfirmasi menangani login OIDC untuk akademik.uinjkt.ac.id (client_id=eAkademik-portal) & e-alumni.uinjkt.ac.id (client_id=eAlumni).",
      ea: {
        bisnis: "Manajemen identitas dan akses terpadu (IAM) untuk menghilangkan keluhan banyak akun/password.",
        data: "System of Record kredensial identitas tunggal & otorisasi peran sivitas akademika.",
        aplikasi: "Fondasi Arsitektur (Prioritas Fase 1) — perlu diperluas integrasinya ke LMS, TULIS, e-Beasiswa, dan e-Kinerja.",
        teknologi: "Keycloak Identity & Access Management (OpenID Connect / OAuth 2.0)."
      }
    },
    {
      id: "sys-029",
      name: "Portal Fakultas (Contoh: FST UIN Jakarta)",
      category: "portal",
      url: "https://fst.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal informasi tingkat fakultas (seperti Fakultas Sains dan Teknologi) yang memuat profil prodi, kurikulum, pengumuman seminar/skripsi, berita fakultas, dan layanan administrasi surat.",
      pengguna: "Mahasiswa Fakultas, Dosen, Publik",
      status: "aktif",
      authType: "publik",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (redirect ke /en). Mewakili 12 fakultas + Sekolah Pascasarjana dengan pola subdomain serupa (fitk, fsh, feb, fdk, fk, fikes, dll.).",
      ea: {
        bisnis: "Layanan informasi akademik spesifik fakultas, administrasi surat mahasiswa, dan publikasi prodi.",
        data: "Informasi kurikulum prodi, jadwal sidang, dan dokumen layanan tingkat fakultas.",
        aplikasi: "Dipertahankan dengan standar template & integrasi data dosen/kurikulum terpusat.",
        teknologi: "Multisite Web CMS Universitas."
      }
    },
    {
      id: "sys-030",
      name: "Portal PUSTIPANDA (Pusat TI & Pangkalan Data)",
      category: "portal",
      url: "https://pustipanda.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Pusat layanan teknologi informasi kampus: bantuan aktivasi akun email & SSO, layanan jaringan internet/eduroam, hosting subdomain, helpdesk TI, serta pengelolaan pangkalan data universitas.",
      pengguna: "Sivitas Akademika, Admin Unit/Fakultas",
      status: "aktif",
      authType: "publik",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (redirect ke /id). Unit pengelola utama infrastruktur Teknologi dan Arsitektur Aplikasi UIN Jakarta.",
      ea: {
        bisnis: "Tata kelola TI (IT Governance), dukungan teknis (helpdesk), dan operasional infrastruktur digital.",
        data: "Tiket layanan TI, dokumentasi SOP sistem, dan inventaris aset domain/server.",
        aplikasi: "Dipertahankan — pengampu utama API Gateway, SSO, dan Data Warehouse kampus.",
        teknologi: "Portal Web Layanan & Helpdesk PUSTIPANDA."
      }
    },
    {
      id: "sys-031",
      name: "Portal Pusat Karier UIN Jakarta",
      category: "portal",
      url: "https://karier.uinjkt.ac.id",
      legacyUrl: "kemahasiswaan.uinjkt.ac.id",
      fungsi:
        "Pusat layanan pengembangan karier mahasiswa dan lulusan, informasi lowongan kerja, magang, bursa kerja (job fair), serta dukungan kegiatan kemahasiswaan & alumni.",
      pengguna: "Mahasiswa, Alumni, Perusahaan Mitra",
      status: "aktif",
      authType: "publik",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200, redirect ke /id). Catatan: subdomain lama kemahasiswaan.uinjkt.ac.id (di docx) tidak resolvable di DNS publik.",
      ea: {
        bisnis: "Penyiapan transisi lulusan ke dunia kerja, kemitraan industri, dan layanan pengembangan karier.",
        data: "Informasi lowongan, rekam kemitraan industri, dan profil pencari kerja lulusan.",
        aplikasi: "Dipertahankan — sinergikan dengan portal e-Alumni untuk pelaporan IKU keterserapan kerja.",
        teknologi: "Portal Web Pusat Karier UIN Jakarta."
      }
    },
    {
      id: "sys-032",
      name: "Portal e-Alumni & Tracer Study",
      category: "portal",
      url: "https://e-alumni.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Sistem pelacakan jejak alumni (tracer study), pendataan lulusan, legalisir/layanan alumni, dan umpan balik pengguna lulusan untuk evaluasi kurikulum dan akreditasi.",
      pengguna: "Alumni, Pusat Karier, LPM, Pimpinan Prodi",
      status: "aktif",
      authType: "sso",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200) — langsung terhubung ke Keycloak SSO UIN Jakarta (sso.uinjkt.ac.id, client_id=eAlumni)!",
      ea: {
        bisnis: "Survei tracer study lulusan, pemetaan masa tunggu kerja, dan pelaporan IKU perguruan tinggi.",
        data: "System of Record data alumni & hasil tracer study (diturunkan dari data lulusan AIS).",
        aplikasi: "Dipertahankan — sudah baik terintegrasi SSO; perlu integrasi laporan ke e-SPMI/LPM.",
        teknologi: "Web App terintegrasi OpenID Connect Keycloak (sso.uinjkt.ac.id)."
      }
    },
    {
      id: "sys-033",
      name: "Portal LPM (Lembaga Penjaminan Mutu)",
      category: "portal",
      url: "https://lpm.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal resmi Lembaga Penjaminan Mutu berisi informasi akreditasi institusi & prodi, dokumen kebijakan mutu, survei kepuasan layanan, serta koordinasi sertifikasi mutu.",
      pengguna: "Pimpinan Unit, Dosen, Mahasiswa, Asesor Eksternal",
      status: "aktif",
      authType: "publik",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif (HTTP 200, redirect ke /id). Berpasangan dengan aplikasi operasional e-spmi.uinjkt.ac.id.",
      ea: {
        bisnis: "Tata kelola mutu institusi, publikasi status akreditasi, dan evaluasi kepuasan pemangku kepentingan.",
        data: "Repositori publik sertifikat akreditasi dan dokumen kebijakan SPMI.",
        aplikasi: "Dipertahankan sebagai portal informasi mutu universitas.",
        teknologi: "Web CMS Portal Lembaga UIN Jakarta."
      }
    },
    {
      id: "sys-034",
      name: "Layanan Email Resmi Kampus (Google Workspace)",
      category: "portal",
      url: "https://mail.google.com",
      legacyUrl: "mail.uinjkt.ac.id",
      fungsi:
        "Layanan surel resmi institusi (@mhs.uinjkt.ac.id untuk mahasiswa dan @uinjkt.ac.id untuk dosen/tendik) berbasis Google Workspace for Education untuk komunikasi resmi, Drive, dan autentikasi layanan.",
      pengguna: "Mahasiswa, Dosen, Tenaga Kependidikan",
      status: "aktif",
      authType: "eksternal",
      source: "docx-verified",
      verificationNote:
        "Hasil verifikasi: subdomain shortcut mail.uinjkt.ac.id (di docx) tidak aktif di DNS; sivitas mengakses email resmi domain @uinjkt.ac.id langsung via Google Workspace (mail.google.com).",
      ea: {
        bisnis: "Komunikasi resmi elektronik, kolaborasi dokumen daring, dan identitas email institusional.",
        data: "Direktori akun email sivitas & penyimpanan kolaborasi cloud.",
        aplikasi: "Dipertahankan (SaaS) — federasi identitas antara Keycloak SSO & Google Workspace.",
        teknologi: "Google Workspace for Education (Cloud SaaS)."
      }
    },
    {
      id: "sys-035",
      name: "Portal Kemahasiswaan (Subdomain Legacy)",
      category: "portal",
      url: "https://kemahasiswaan.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Tercatat pada referensi awal sebagai portal informasi beasiswa, organisasi mahasiswa (ORMAWA), prestasi mahasiswa, dan layanan kemahasiswaan.",
      pengguna: "Mahasiswa, ORMAWA, Bagian Kemahasiswaan",
      status: "internal",
      authType: "publik",
      source: "docx-verified",
      verificationNote:
        "Dari data docx; hasil verifikasi DNS menunjukkan subdomain kemahasiswaan.uinjkt.ac.id tidak aktif. Fungsinya kini tersebar di uinjkt.ac.id, e-beasiswa.uinjkt.ac.id, karier.uinjkt.ac.id, dan e-alumni.uinjkt.ac.id.",
      ea: {
        bisnis: "Pembinaan kemahasiswaan, pencatatan prestasi/SKPI, dan layanan organisasi mahasiswa.",
        data: "Data prestasi & aktivitas ORMAWA (sebaiknya terhubung ke Surat Keterangan Pendamping Ijazah / SKPI di AIS).",
        aplikasi: "Pensiun / Terpecah — disarankan konsolidasi layanan kemahasiswaan di bawah E-Semesta.",
        teknologi: "Subdomain tidak aktif; layanan dipindahkan ke beberapa portal terpisah."
      }
    },

    // =========================================================
    // 6. SISTEM PENELITIAN DAN PENGABDIAN MASYARAKAT
    // =========================================================
    {
      id: "sys-036",
      name: "Portal LP2M UIN Jakarta",
      category: "lppm",
      url: "https://lp2m.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Portal resmi Lembaga Penelitian dan Pengabdian kepada Masyarakat berisi informasi program riset (PUSLITPEN), pengabdian (PPM), Pusat Rumah Jurnal, jadwal hibah, HAKI, dan izin/rekomendasi penelitian.",
      pengguna: "Dosen, Mahasiswa, Peneliti, Publik",
      status: "aktif",
      authType: "publik",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200 (redirect ke /id). Menjadi pusat informasi seluruh kegiatan penelitian dan pengabdian kampus.",
      ea: {
        bisnis: "Koordinasi kebijakan penelitian, pengabdian masyarakat, HAKI, dan publikasi ilmiah universitas.",
        data: "Informasi panduan hibah, luaran penelitian, dan direktori pusat studi.",
        aplikasi: "Dipertahankan sebagai portal induk ekosistem riset & PkM.",
        teknologi: "Web CMS Portal Lembaga UIN Jakarta."
      }
    },
    {
      id: "sys-037",
      name: "e-KKN (Sistem Informasi Kuliah Kerja Nyata)",
      category: "lppm",
      url: "https://e-kkn.uinjkt.ac.id",
      legacyUrl: "kkn.uinjkt.ac.id",
      fungsi:
        "Sistem manajemen Kuliah Kerja Nyata (KKN Reguler, Tematik, In-Campus) untuk pendaftaran peserta, pembagian kelompok/lokasi, bimbingan DPL, dan unggah laporan kegiatan.",
      pengguna: "Mahasiswa, Dosen Pembimbing Lapangan (DPL), Panitia PPM-LP2M",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Hasil verifikasi langsung: subdomain lama kkn.uinjkt.ac.id (di docx) tidak aktif; sistem KKN yang aktif saat ini adalah e-kkn.uinjkt.ac.id (HTTP 200).",
      ea: {
        bisnis: "Pendaftaran KKN, penempatan kelompok pengabdian, monitoring DPL, dan penetapan nilai KKN.",
        data: "Data kepesertaan KKN & nilai akhir (perlu integrasi otomatis pengecekan syarat SKS dan kirim nilai ke AIS).",
        aplikasi: "Dipertahankan — kandidat integrasi SSO & API validasi syarat SKS dari AIS.",
        teknologi: "Aplikasi Web Manajemen KKN UIN Jakarta."
      }
    },
    {
      id: "sys-038",
      name: "Portal Jurnal Ilmiah (OJS UIN Jakarta)",
      category: "lppm",
      url: "https://journal.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Platform Open Journal Systems (OJS) yang mengelola submission naskah, peer-review, penyuntingan, dan penerbitan jurnal ilmiah terakreditasi milik prodi/fakultas di UIN Jakarta.",
      pengguna: "Dosen, Mahasiswa, Editor, Reviewer, Peneliti Umum",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200. Dikelola oleh Pusat Rumah Jurnal (PRJ) LP2M dengan puluhan jurnal terindeks SINTA & bereputasi internasional.",
      ea: {
        bisnis: "Penerbitan berkala ilmiah elektronik dan peningkatan visibilitas riset kampus.",
        data: "System of Record artikel jurnal terbitan UIN Jakarta (metadata OAI-PMH untuk indeksasi Garuda/SINTA/DOAJ).",
        aplikasi: "Dipertahankan — integrasikan metadata publikasi dosen ke dashboard kinerja riset & SISTER.",
        teknologi: "Open Journal Systems (PKP OJS) dengan protokol OAI-PMH & DOI Crossref."
      }
    },
    {
      id: "sys-039",
      name: "Institutional Repository UIN Jakarta",
      category: "lppm",
      url: "https://repository.uinjkt.ac.id",
      legacyUrl: "",
      fungsi:
        "Gudang arsip digital terbuka (open access) untuk menyimpan dan memublikasikan skripsi, tesis, disertasi, laporan penelitian, dan karya ilmiah sivitas akademika UIN Jakarta.",
      pengguna: "Publik, Mahasiswa, Dosen, Pustakawan",
      status: "aktif",
      authType: "terpisah",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200. Salah satu kontributor utama pemeringkatan keterbukaan ilmiah (Webometrics) UIN Jakarta.",
      ea: {
        bisnis: "Deposit wajib karya akhir mahasiswa (syarat bebas pustaka/wisuda) & preservasi karya ilmiah institusi.",
        data: "System of Record repositori tugas akhir & dokumen ilmiah terbuka UIN Jakarta.",
        aplikasi: "Dipertahankan — hubungkan status validasi unggah skripsi ke bebas pustaka Perpus & wisuda AIS.",
        teknologi: "EPrints / Institutional Repository dengan protokol OAI-PMH."
      }
    },
    {
      id: "sys-040",
      name: "LITAPDIMAS Kementerian Agama",
      category: "lppm",
      url: "https://litapdimas.kemenag.go.id",
      legacyUrl: "",
      fungsi:
        "Sistem manajemen penelitian, publikasi ilmiah, dan pengabdian kepada masyarakat PTKIN di bawah Kemenag untuk pengajuan proposal, seleksi, monitoring, dan pelaporan hibah.",
      pengguna: "Dosen, Peneliti PTKIN, Reviewer Nasional",
      status: "aktif",
      authType: "eksternal",
      source: "docx-verified",
      verificationNote:
        "Terverifikasi HTTP 200. Portal nasional utama pendanaan riset & pengabdian dosen PTKIN.",
      ea: {
        bisnis: "Pengajuan proposal hibah BOPTN/LITAPDIMAS, seleksi reviewer, dan pelaporan luaran riset.",
        data: "Data hibah penelitian & pengabdian dosen PTKIN (referensi untuk BKD SISTER & kinerja LP2M).",
        aplikasi: "Eksternal Kemenag — disarankan agregasi ringkasan luaran riset ke portal data LP2M.",
        teknologi: "Platform Web Nasional Diktis Kementerian Agama RI."
      }
    },
    {
      id: "sys-041",
      name: "SINTA (Science and Technology Index)",
      category: "lppm",
      url: "https://sinta.kemdiktisaintek.go.id",
      legacyUrl: "sinta.kemdikbud.go.id",
      fungsi:
        "Portal pemeringkatan dan pengukuran kinerja ilmu pengetahuan & teknologi nasional yang mencatat skor publikasi, sitasi, buku, HAKI, dan peringkat jurnal/afiliasi UIN Jakarta.",
      pengguna: "Dosen, LP2M, Pimpinan Universitas, Publik",
      status: "aktif",
      authType: "eksternal",
      source: "new-verified",
      verificationNote:
        "Temuan verifikasi aktif pada domain baru Kemdiktisaintek (HTTP 403 pada HEAD bot-check, aktif normal di browser). UIN Jakarta rutin menempati klaster atas PTKIN.",
      ea: {
        bisnis: "Pemantauan produktivitas publikasi, sitasi, akreditasi jurnal, dan pemeringkatan riset nasional.",
        data: "Agregasi metrik publikasi (Scopus, WoS, Google Scholar, Garuda) dan HAKI dosen UIN Jakarta.",
        aplikasi: "Eksternal Nasional — sumber KPI kinerja riset untuk dashboard eksekutif rektorat.",
        teknologi: "Platform Indeksasi Nasional Kemdiktisaintek (sinkron dengan OJS & SISTER)."
      }
    }
  ],

  eaFramework: {
    materialTitle: "Domain Arsitektur Enterprise · Skenario Kampus (TOGAF ADM)",
    materialUrl: "https://andrewfiade.blogspot.com/2026/11/domain-arsitektur-enterprise.html",
    domains: [
      {
        id: "bisnis",
        phase: "Fase B — TOGAF ADM",
        title: "Arsitektur Bisnis",
        question: "Apa yang dilakukan UIN Jakarta dan proses mana yang terdampak fragmentasi?",
        color: "#0F5132",
        summary:
          "Proses bisnis inti UIN Jakarta mencakup 6 klaster layanan. Meski AIS dan H2H pembayaran UKT sudah matang, masih terdapat gesekan operasional pada pembelajaran lintas LMS, alur KKN/wisuda, dan pelaporan kinerja dosen.",
        findings: [
          {
            title: "Perkuliahan & Penilaian Daring Terpecah",
            detail:
              "Terdapat 3 titik aktivitas perkuliahan daring: fitur Virtual Class di AIS, LMS Universitas (lms.uinjkt.ac.id), dan LMS Prodi (lms.uinjakarta.id). Dosen harus menginput nilai dua kali antara LMS dan AIS."
          },
          {
            title: "Registrasi Lintas Jalur PMB ke Akademik",
            detail:
              "Pendaftaran tersebar pada 3 portal internal (spmb, admisi, penerimaan) plus 3 portal nasional (SNPMB, SPAN-PTKIN, UM-PTKIN), sehingga membutuhkan konsolidasi data sebelum penerbitan NIM di AIS."
          },
          {
            title: "Pelaporan Kinerja & Remunerasi Multi-Sistem",
            detail:
              "Dosen dan tendik mengakses AIS, SISTER Cloud, e-Kinerja, SIMPEG 5, Pusaka Kemenag, dan SIMPEL SDM (sdmuinjakarta.id) secara terpisah tanpa sinkronisasi otomatis."
          }
        ],
        capabilities: [
          "Tata Kelola Data Terpadu (Data Governance) di bawah koordinasi PUSTIPANDA & LPM",
          "Manajemen Identitas Terpadu (Single Identity) memperluas cakupan Keycloak SSOUIN ke seluruh aplikasi"
        ]
      },
      {
        id: "data",
        phase: "Fase C — TOGAF ADM",
        title: "Arsitektur Data",
        question: "Data apa yang dimiliki, siapa System of Record-nya, dan di mana Data Gap terjadi?",
        color: "#1D4ED8",
        summary:
          "Penetapan System of Record (sumber data otoritatif) wajib dilakukan agar tidak ada duplikasi master data mahasiswa, pegawai, maupun pembayaran lintas 6 kategori sistem.",
        systemOfRecord: [
          {
            entity: "Mahasiswa (Biodata, NIM, Status Aktif)",
            sor: "AIS (akademik.uinjkt.ac.id)",
            reason: "Sumber otoritatif status registrasi akademik & sinkronisasi PDDIKTI"
          },
          {
            entity: "Nilai, Mata Kuliah & Transkrip",
            sor: "AIS (akademik.uinjkt.ac.id)",
            reason: "Dokumen akademik resmi untuk KHS, transkrip, dan ijazah"
          },
          {
            entity: "Tagihan & Pembayaran UKT",
            sor: "Modul Keuangan AIS + H2H Bank Mitra",
            reason: "Transaksi finansial otoritatif pemicu aktifasi KRS"
          },
          {
            entity: "Koleksi & Peminjaman Pustaka",
            sor: "TULIS (tulis.uinjkt.ac.id)",
            reason: "Otoritatif sirkulasi fisik & syarat bebas pustaka (diturunkan dari status aktif AIS)"
          },
          {
            entity: "Data Induk ASN & Presensi",
            sor: "SIMPEG 5 & Pusaka Kemenag",
            reason: "Sumber otoritatif status ASN Kemenag untuk e-Kinerja & Remunerasi"
          },
          {
            entity: "Portofolio Tridharma & Riset",
            sor: "SISTER Cloud, OJS & Repository",
            reason: "Bukti sah BKD, publikasi jurnal, dan arsip karya ilmiah terbuka"
          },
          {
            entity: "Identitas & Kredensial Sivitas",
            sor: "SSO UIN Jakarta (sso.uinjkt.ac.id)",
            reason: "Identity Provider tunggal berbasis Keycloak (realm SSOUIN)"
          }
        ],
        dataGaps: [
          {
            type: "Data tidak berada di tempat yang dibutuhkan",
            example:
              "Nilai tugas/kuis berada di lms.uinjkt.ac.id dan lms.uinjakarta.id, tetapi dibutuhkan di AIS untuk nilai akhir; data penerima e-Beasiswa dibutuhkan untuk penyesuaian tagihan UKT."
          },
          {
            type: "Data tidak tersedia secara real-time saat dibutuhkan",
            example:
              "Status aktif mahasiswa/syarat SKS untuk e-KKN, keanggotaan TULIS/Perpus, dan deposit Repository sering masih memerlukan verifikasi manual berkala."
          }
        ]
      },
      {
        id: "aplikasi",
        phase: "Fase C — TOGAF ADM",
        title: "Arsitektur Aplikasi",
        question: "Bagaimana portofolio aplikasi saat ini dan perubahan apa yang realistis?",
        color: "#6D28D9",
        summary:
          "Dari 41 catatan situs yang diaudit (23 dari referensi + temuan verifikasi langsung), UIN Jakarta sudah memiliki fondasi bagus (AIS, SSO Keycloak, E-Semesta), namun masih mengalami duplikasi domain (LMS ganda, 3 portal PMB, serta domain non-uinjkt.ac.id seperti lms.uinjakarta.id & sdmuinjakarta.id).",
        proposals: [
          {
            title: "1. Perluasan SSO (SSOUIN) & Konsolidasi LMS",
            detail:
              "Menghubungkan lms.uinjkt.ac.id, e-kkn, e-beasiswa, e-kinerja, dan tulis.uinjkt.ac.id ke Keycloak sso.uinjkt.ac.id (seperti yang sudah berhasil pada AIS dan e-Alumni), sekaligus mengonsolidasikan lms.uinjakarta.id agar enrolmen kelas otomatis dari AIS."
          },
          {
            title: "2. Integrasi API/Middleware Lintas Domain",
            detail:
              "Menghubungkan SPMB/Admisi → AIS (otomatisasi NIM tanpa CSV), AIS ↔ LMS (sinkronisasi kelas & nilai), AIS ↔ TULIS/Repository (bebas pustaka wisuda otomatis), serta AIS/e-Kinerja → Remunerasi."
          },
          {
            title: "3. Standardisasi Domain & Pensiun Subdomain Lama",
            detail:
              "Menertibkan redirect permanen (HTTP 301) untuk subdomain yang tidak aktif (sdm, kkn, ukt, mail, kemahasiswaan) menuju layanan aktif di bawah E-Semesta agar pengguna tidak bingung."
          }
        ]
      },
      {
        id: "teknologi",
        phase: "Fase D — TOGAF ADM",
        title: "Arsitektur Teknologi",
        question: "Komponen infrastruktur apa yang sudah berjalan dan apa yang perlu ditambahkan?",
        color: "#0E7490",
        summary:
          "Hasil verifikasi langsung membuktikan UIN Jakarta sudah mengoperasikan Keycloak Identity Provider (sso.uinjkt.ac.id) dengan protokol OpenID Connect, integrasi H2H perbankan, serta Google Workspace for Education.",
        components: [
          {
            name: "Identity Provider (IdP) — Keycloak SSOUIN (Eksisting, Perluas)",
            detail:
              "Sudah aktif di sso.uinjkt.ac.id (OpenID Connect / OAuth 2.0). Tinggal memperluas client registration untuk seluruh aplikasi internal kampus dan federasi Google Workspace."
          },
          {
            name: "API Gateway & Integration Middleware (Usulan Utama)",
            detail:
              "Lapisan pertukaran data terpusat (REST/Event Queue) antara AIS, LMS, Admisi/SPMB, TULIS, e-Beasiswa, e-KKN, dan e-Kinerja tanpa perlu merombak kode inti aplikasi eksisting."
          },
          {
            name: "DNS Governance, SSL Automation & Data Warehouse Ringan",
            detail:
              "Audit sertifikat SSL (memperbaiki error SSL seperti pada beasiswa.uinjkt.ac.id), redirect DNS subdomain lama, serta Data Warehouse pelaporan eksekutif untuk Rektorat & LPM."
          }
        ]
      }
    ],
    roadmap: [
      {
        phase: "Fase 1",
        timeline: "0 – 6 Bulan",
        focus: "Perluasan SSO (SSOUIN) + Konsolidasi LMS + Penertiban DNS/SSL",
        domains: "Aplikasi · Teknologi · Data",
        impact:
          "Dampak tercepat bagi mahasiswa & dosen: 1 akun untuk AIS, LMS, e-KKN, e-Beasiswa, TULIS, dan e-Alumni; menghilangkan login ganda & tautan mati."
      },
      {
        phase: "Fase 2",
        timeline: "6 – 12 Bulan",
        focus: "API Gateway & Sinkronisasi Otomatis (PMB ↔ AIS ↔ LMS ↔ Perpus/Repo)",
        domains: "Aplikasi · Data · Teknologi",
        impact:
          "Menghilangkan input nilai 2 kali, otomatisasi data mahasiswa baru dari Admisi/SPMB ke AIS, serta validasi bebas pustaka & syarat SKS KKN secara real-time."
      },
      {
        phase: "Fase 3",
        timeline: "12 – 18 Bulan",
        focus: "Integrasi Kinerja-Remunerasi & Executive Data Warehouse (Rektorat & LPM)",
        domains: "Data · Bisnis · Teknologi",
        impact:
          "Menyajikan dashboard terpadu bagi pimpinan (akademik vs keuangan vs riset SINTA vs tracer study alumni) serta mempercepat akreditasi e-SPMI."
      }
    ]
  }
};
