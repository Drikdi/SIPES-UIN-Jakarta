# SIPES UIN Jakarta — Sistem Pencatatan Situs & Pemetaan Arsitektur Enterprise

Aplikasi web interaktif untuk tugas **Arsitektur Integrasi Enterprise** (mengacu pada materi *Domain Arsitektur Enterprise · Skenario Kampus*). Aplikasi ini digunakan untuk mencatat, memverifikasi, mengelompokkan, dan menganalisis portofolio situs serta layanan digital di lingkungan **UIN Syarif Hidayatullah Jakarta** ke dalam **6 kategori sistem**.

## Fitur Utama

1. **Dashboard Portofolio Interaktif**
   - Ringkasan KPI (Total Situs, Terverifikasi Aktif, Terhubung SSO Keycloak `SSOUIN`, dan Login Terpisah/Silo).
   - Grafik distribusi 6 kategori sistem yang dapat diklik untuk langsung menyaring katalog.
   - Profil mekanisme autentikasi lintas layanan.
2. **Katalog & Sistem Pencatatan Situs (CRUD Lengkap)**
   - Memuat **41 situs terverifikasi** (mencakup seluruh 23 data referensi awal dari file `.docx` yang sudah diverifikasi status DNS/HTTP-nya + 18 temuan situs aktif UIN Jakarta, Kemenag, dan Kemdiktisaintek).
   - Tambah situs baru, Edit, Hapus, pencarian real-time, filter multi-kriteria (Kategori, Status Verifikasi, Autentikasi, Sumber Data), serta pilihan tampilan **Kartu** atau **Tabel**.
   - Penyimpanan otomatis di `localStorage` browser (tidak hilang saat refresh).
3. **Pemetaan 4 Domain Arsitektur Enterprise (TOGAF ADM)**
   - Diagram SVG interaksi ekosistem aplikasi UIN Jakarta (`sso.uinjkt.ac.id`, `e-semesta.uinjkt.ac.id`, `AIS`, dan celah integrasi).
   - Analisis terstruktur: **Arsitektur Bisnis**, **Arsitektur Data (System of Record & Data Gap)**, **Arsitektur Aplikasi**, **Arsitektur Teknologi**, dan **Roadmap Transisi 3 Fase**.
4. **Pusat Ekspor & Laporan Siap Kumpul**
   - Edit identitas mahasiswa (Nama, NIM, Kelas/Prodi, Mata Kuliah) agar jawaban bersifat personal.
   - **Cetak / Simpan PDF** dengan tata letak laporan akademik khusus (`@media print`).
   - Ekspor **CSV** (Excel/Google Sheets), **Markdown (`.md`)**, dan **Backup/Impor JSON**.

## Cara Menjalankan

Aplikasi ini tidak memerlukan instalasi dependensi apa pun:

- **Cara 1 (Langsung):** Klik dua kali file `index.html` untuk membukanya langsung di browser (Chrome, Edge, Firefox).
- **Cara 2 (Server Lokal):** Jalankan perintah berikut di folder proyek, lalu buka `http://localhost:8080`:
  ```powershell
  python -m http.server 8080
  ```

## Struktur File

- `index.html` — Struktur utama aplikasi web (SPA) dan template laporan cetak.
- `styles.css` — Desain antarmuka responsif, Mode Terang/Gelap, serta stylesheet cetak PDF.
- `data.js` — Dataset 41 situs UIN Jakarta terverifikasi & sintesis 4 Domain Arsitektur Enterprise.
- `app.js` — Logika interaktif, CRUD, filter, diagram SVG, `localStorage`, dan modul ekspor/impor.
