# Status proyek: Bintang Aluminium dan Las

## Identitas dan scope
- Nama tampilan: **Bintang Aluminium dan Las** (Maps menulis "Bintang Aluminium dan las"; IG: "Bintang Aluminium Dan Las").
- Slug/folder: `ClientFromMaps/bintang-aluminium-dan-las/`.
- Kategori: fabrikasi aluminium & kaca (lemari, kusen, etalase, partisi) + las besi/konstruksi ringan (pagar, kanopi, teralis, railing). Maps: "Pengrajin Lemari".
- Target: pemilik rumah di Kab./Kota Kediri; UMKM (warung, toko, apotek, konter) yang butuh etalase/partisi.
- Scope: one-page bilingual `/id` (default) & `/en`.
- Hook: "Kirim ukuran, dapat estimasi" — pembentuk pesan WA (jenis pekerjaan + ukuran kasar + lokasi).

## Materi dan fakta
Sumber (diakses 2026-12-12):
- Google Maps https://maps.app.goo.gl/1Xnh26Asr7SutxY86 — rating 4,9 (47 ulasan); Senin–Sabtu 08.00–17.00, Minggu tutup; telp 0857-4902-5294; opsi layanan "Estimasi online", "Layanan di tempat"; alamat Jl. Jenon, Sambirejo, Gampeng, Kec. Gampengrejo, Kab. Kediri, Jawa Timur 64182; Plus Code 629M+FQ; koordinat −7.7813095, 112.0344724.
- Instagram https://www.instagram.com/bintang_almunium_dan_las/ (tampilan tanpa login) — bio "mengutamakan kepuasan konsumen, kualitas dan mutu terjamin… melayani sesuai selera"; 99 pengikut; logo bintang merah + "BA" biru.
- Materi profil teks dari user (daftar layanan, alur kerja, FAQ, area layanan) — dipakai sebagai fakta dari user.
- Ulasan Google asli yang dikutip (singkat, dengan atribusi): Maz Rohman (3 th lalu), He Ru (5 th lalu), Tumes kates (8 th lalu).

Asumsi yang disetujui via "Lanjut + Git OK" (ringkasan asumsi a–d):
- (a) 0857-4902-5294 = WhatsApp (materi user menyebut "Nomor Telepon / WhatsApp") → `6285749025294`.
- (b) Tidak memakai angka "813 unggahan" (tidak terverifikasi) → "ratusan dokumentasi".
- (c) Boleh mengutip ulasan Google asli dengan atribusi.
- (d) Foto belum dikirim → placeholder bertanda jelas.

Belum diketahui: foto hasil kerja resolusi tinggi, logo vektor/hi-res, harga (tidak ditampilkan), domain produksi.

## Persetujuan build
- 2026-12-12: user membalas "Lanjut + Git OK" atas ringkasan intake (konsep "Lembar Ukur Bengkel", one-page ID/EN, CTA WA).
- Git (sesi 2026-12-12): disetujui — remote `git@github.com:adhityaalba/Bintang-Aluminium-dan-las.git`, `main` = branch produksi Vercel (auto-deploy saat push), semua pengembangan lokal di `develop`. Izin Git tidak berlaku otomatis untuk sesi baru; push/merge ke `main` = live, selalu minta izin.

## Desain dan implementasi
- Konsep: "Lembar Ukur Bengkel" — gambar kerja teknis: garis dimensi, label mono, swatch finishing, strip order kerja.
- Palet dari logo: navy `#16267A`, merah bintang `#D3262D` (aksen/CTA saja), aluminium `#C9CFD6`/`#E8EBEE`, putih hangat `#F7F7F4`, tinta `#0E1525`. Hijau/emas avatar IG = dekorasi Idul Fitri, tidak dipakai.
- Font (maks 2 keluarga): Archivo (variable, axis wdth — display expanded, body normal) + IBM Plex Mono (label ukuran). Diganti dari usulan IBM Plex Sans agar patuh aturan maks dua keluarga.
- Stack: Next.js 16.5.1 App Router, React 19.3.1, TypeScript, CSS Modules + token CSS, npm.
- (Detail file & motion map diisi setelah build.)

## Referensi inspirasi yang disetujui
- Superdesign "High Contrast Landing Page" (https://superdesign.dev/library?category=style) — tipografi besar rapat, blok kontras → heading layanan navy.
- Superdesign "Deep Red Style" (https://superdesign.dev/library?selected=deep-red-style-5b01cb&category=style) — hanya prinsip merah sebagai aksen.
- Pinterest "metal fabrication website design" (https://id.pinterest.com/search/pins/?q=metal%20fabrication%20website%20design) — grid terlihat, pin detail terhalang login; pola: foto material close-up, label teknis, katalog.
- Motionsite tidak diperiksa.

## Aset dan kredit
- Manifest: `docs/asset-manifest.json`; ledger: `docs/higgsfield-ledger.json`.
- Higgsfield: spent 0, reserved 0, sisa cap 15 (server perlu otorisasi; tidak dipakai).
- Cleanup Downloads: tidak ada generate.

## Verifikasi dan preview
(diisi setelah QA)

## Handoff sesi berikut
Status: building.
