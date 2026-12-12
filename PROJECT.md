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
- Screenshot profil IG dari user (2026-12-12, login): **813 posts**, 99 followers, bio "Hub:085749025294" → nomor sama dengan Maps, dipakai sebagai WA. Copy memakai "800+ unggahan".
- Logo: avatar IG 150px (bingkai Idul Fitri) disimpan di `assets/source/logo-ig-avatar-idulfitri-150.png` (sha256 4740acfd…20d8); digambar ulang sebagai SVG di `src/components/ui/BrandLogo.tsx` (bintang merah + "BA" biru), dipakai di header, footer, favicon `src/app/icon.svg`, OG image. Logo vektor asli dari pemilik tetap disarankan.
- Ulasan Google asli yang dikutip (singkat, dengan atribusi): Maz Rohman (3 th lalu), He Ru (5 th lalu), Tumes kates (8 th lalu).

Asumsi yang disetujui via "Lanjut + Git OK" (ringkasan asumsi a–d):
- (a) 0857-4902-5294 = WhatsApp (materi user menyebut "Nomor Telepon / WhatsApp") → `6285749025294`.
- (b) Awalnya "ratusan dokumentasi"; setelah screenshot user memperlihatkan 813 posts → "800+ unggahan".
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
- Routing: `src/app/[lang]/` (root layout per locale, `generateStaticParams` id/en), `/` → `/id` via redirect di `next.config.ts`. Dictionary: `src/i18n/dictionaries/{id,en}.ts` (EN bertipe `Dictionary` dari ID). Fakta usaha: `src/content/business.ts`. WA: `src/lib/whatsapp.ts` (normalize, buildWhatsappUrl, composeEstimateMessage).
- Section: Header (menu mobile, switch ID/EN pertahankan hash) → Hero (lembar gambar kerja lemari + garis dimensi) → ProofStrip → Services (A Aluminium & Kaca, B Las Besi; baris katalog + gambar teknis + CTA WA per layanan) → FinishPicker (swatch warna mengubah kusen) → Process (5 tiket order kerja) → Work (6 tile → Instagram) → Reviews (3 kutipan Google asli, EN + terjemahan) → FAQ → Location (peta click-to-load) → Estimate (pembentuk pesan WA) → Footer + sticky WA mobile. JSON-LD HomeAndConstructionBusiness tanpa rating.
- Token: `src/app/globals.css` (warna, skala fluid hero/h2/h3/lead/body/label, spacing, motion).
- Motion map: hero = keyframes CSS (judul rise mask, sheet masuk, garis gambar ter-draw berurutan, label dimensi fade) tanpa ketergantungan JS; section = satu IntersectionObserver (`RevealObserver`) menambah `is-in` → fade-up stagger 80ms & stroke draw-in; hover baris/tile/tiket; swatch transisi warna 900ms. Reduced motion: kelas `motion` tidak dipasang, semua transisi dimatikan, konten tampil statis. Safety net `reveal-all` 3,5 s bila observer gagal. Tanpa GSAP/Lenis (tidak perlu).
- Responsif: menu burger <960px, proses 1/2/5 kolom, baris layanan bertumpuk <768px, sticky WA <768px.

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
- 2026-12-12: `npx tsc --noEmit` lulus; `npm run lint` 0 error/0 warning; `npm run build` lulus (Next 16.5.1, /id & /en static, OG image per locale).
- Preview produksi: `npm --prefix bintang-aluminium-dan-las run start -- -p 3107` (config `ClientFromMaps/.claude/launch.json`, nama `bintang-prod`) → http://localhost:3107/id.
- Browser (pane built-in): desktop 1440×900 & 1280×800, tablet 768×1024, mobile 375×812; ID & EN. Tidak ada overflow horizontal (overflow footer 2px di 768 sudah diperbaiki), menu mobile buka/tutup, switch ID↔EN menjaga `#faq`, `lang`/title/canonical/hreflang benar per locale, console tanpa error.
- WA: href diverifikasi tanpa mengirim — `https://wa.me/6285749025294?text=…` dengan encoding benar; pembentuk estimasi menambah baris pekerjaan/ukuran/lokasi.
- Belum terukur: Lighthouse (chrome-devtools lighthouse_audit hang 30 menit), zoom 200%, landscape, reduced-motion di browser (emulasi dihentikan user). Catatan: animasi hero di pane built-in tertunda karena pane tidak merender frame saat tidak aktif; perlu dicek di browser nyata.
- Canonical/hreflang memakai `VERCEL_PROJECT_PRODUCTION_URL` di Vercel; lokal fallback localhost:3000.

## Handoff sesi berikut
Status: review (di branch develop, belum di-merge ke main).
- Berikut: foto hasil kerja asli untuk mengganti tile gambar teknis di section Hasil kerja; logo vektor asli; ukur Lighthouse di browser nyata; merge develop → main (= live di Vercel) hanya atas izin user.
