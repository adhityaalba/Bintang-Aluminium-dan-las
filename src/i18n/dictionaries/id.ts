export type ServiceKey =
  | "lemari"
  | "kusen"
  | "etalase"
  | "pagar"
  | "kanopi"
  | "teralis"
  | "custom";

export type FinishKey = "silver" | "cokelat" | "hitam" | "putih" | "kayu";

export type DrawingKind =
  | "cabinet"
  | "window"
  | "display"
  | "fence"
  | "canopy"
  | "railing"
  | "bracket";

const id = {
  meta: {
    title: "Bintang Aluminium dan Las — Lemari, Kusen, Etalase & Las Besi di Kediri",
    description:
      "Bengkel aluminium dan las di Gampengrejo, Kediri. Lemari, kusen, pintu, etalase, pagar dan kanopi dibuat custom. Survei, antar dan pasang di lokasi. Tanya estimasi lewat WhatsApp.",
    ogAlt: "Bintang Aluminium dan Las, Gampengrejo, Kediri",
  },
  a11y: {
    skip: "Langsung ke isi",
    home: "Bintang Aluminium dan Las, ke awal halaman",
    menuOpen: "Buka menu",
    menuClose: "Tutup menu",
    language: "Pilih bahasa",
    newTab: "(membuka tab baru)",
  },
  nav: {
    services: "Layanan",
    finish: "Warna",
    process: "Cara kerja",
    reviews: "Ulasan",
    location: "Lokasi",
    cta: "Minta estimasi",
  },
  hero: {
    eyebrow: "Bengkel aluminium & las · Gampengrejo, Kediri",
    titleA: "Dibuat presisi,",
    titleB: "sesuai selera Anda.",
    lead: "Lemari, kusen, etalase, pagar sampai kanopi. Kami ukur di lokasi, kerjakan di bengkel sendiri, lalu antar dan pasang sampai rapi.",
    primary: "Kirim ukuran, dapat estimasi",
    secondary: "Lihat layanan",
    sheet: {
      title: "Lemari aluminium 2 pintu kaca",
      sheetNo: "Gbr. 01",
      scale: "Skala 1:20",
      unit: "Satuan mm",
      front: "Tampak depan",
      side: "Tampak samping",
      note: "Ilustrasi gambar kerja. Ukuran menyesuaikan ruangan Anda.",
    },
  },
  proof: {
    label: "Sekilas",
    items: [
      { value: "4,9 / 5", label: "dari 47 ulasan Google" },
      { value: "Sen–Sab", label: "buka 08.00–17.00 WIB" },
      { value: "Survei · Antar · Pasang", label: "langsung ke lokasi Anda" },
      { value: "Estimasi online", label: "cukup lewat WhatsApp" },
    ],
  },
  services: {
    kicker: "01 — Layanan",
    title: "Aluminium, kaca dan besi, dikerjakan di satu bengkel.",
    lead: "Semua dibuat sesuai ukuran ruangan dan selera Anda: model, warna dan bahan bisa dipilih.",
    ask: "Tanya estimasi",
    groups: [
      {
        code: "A",
        title: "Aluminium & Kaca",
        items: [
          {
            key: "lemari" as ServiceKey,
            drawing: "cabinet" as DrawingKind,
            name: "Lemari & kabinet",
            desc: "Lemari pakaian dengan pintu kaca atau cermin, rak piring dan kabinet penyimpanan. Juga kitchen set aluminium dan ACP yang mudah dibersihkan.",
            tags: ["Anti rayap", "Tahan air", "Kitchen set"],
          },
          {
            key: "kusen" as ServiceKey,
            drawing: "window" as DrawingKind,
            name: "Kusen, pintu & jendela",
            desc: "Pintu swing, geser, lipat, pintu kaca dan pintu kamar mandi. Jendela casement, jendela geser dan kaca mati.",
            tags: ["Silver", "Cokelat", "Hitam", "Putih", "Serat kayu"],
          },
          {
            key: "etalase" as ServiceKey,
            drawing: "display" as DrawingKind,
            name: "Etalase & partisi",
            desc: "Etalase kaca untuk toko, konter, warung makan dan apotek. Partisi kaca dan aluminium untuk sekat kantor atau ruko.",
            tags: ["Toko & UMKM", "Kantor", "Ruko"],
          },
        ],
      },
      {
        code: "B",
        title: "Las Besi & Konstruksi Ringan",
        items: [
          {
            key: "pagar" as ServiceKey,
            drawing: "fence" as DrawingKind,
            name: "Pagar & pintu gerbang",
            desc: "Pagar minimalis besi hollow, pagar lipat dan gerbang dorong untuk rumah maupun tempat usaha.",
            tags: ["Hollow", "Lipat", "Gerbang dorong"],
          },
          {
            key: "kanopi" as ServiceKey,
            drawing: "canopy" as DrawingKind,
            name: "Kanopi",
            desc: "Rangka besi hollow atau baja ringan dengan atap spandek, alderon/UPVC, polikarbonat atau solarflat.",
            tags: ["Spandek", "Alderon", "Polikarbonat", "Solarflat"],
          },
          {
            key: "teralis" as ServiceKey,
            drawing: "railing" as DrawingKind,
            name: "Teralis & railing",
            desc: "Teralis jendela, pintu pengaman besi atau kawat nyamuk, railing tangga dan pagar balkon.",
            tags: ["Teralis", "Railing", "Balkon"],
          },
          {
            key: "custom" as ServiceKey,
            drawing: "bracket" as DrawingKind,
            name: "Konstruksi custom & perbaikan",
            desc: "Rak dan meja besi, tangga besi, menara tandon air, serta las perbaikan pagar, engsel dan rangka.",
            tags: ["Menara tandon", "Tangga", "Las perbaikan"],
          },
        ],
      },
    ],
  },
  finish: {
    kicker: "02 — Warna profil",
    title: "Pilih warnanya, kami sesuaikan.",
    lead: "Kusen, pintu dan lemari aluminium tersedia dalam beberapa warna profil. Coba di gambar ini, lalu sebutkan pilihan Anda saat konsultasi.",
    legend: "Warna profil aluminium",
    preview: "Pratinjau warna pada kusen jendela",
    options: [
      { key: "silver" as FinishKey, name: "Silver", note: "Netral dan bersih, serasi dengan kaca bening." },
      { key: "cokelat" as FinishKey, name: "Cokelat", note: "Hangat, cocok untuk rumah dengan nuansa kayu." },
      { key: "hitam" as FinishKey, name: "Hitam", note: "Tegas dan modern untuk fasad minimalis." },
      { key: "putih" as FinishKey, name: "Putih", note: "Ringan, membuat ruangan terasa lapang." },
      { key: "kayu" as FinishKey, name: "Serat kayu", note: "Tampilan kayu tanpa khawatir rayap." },
    ],
    cta: "Tanyakan warna {color}",
    disclaimer: "Warna di layar hanya gambaran. Pastikan pilihan akhir saat konsultasi.",
  },
  process: {
    kicker: "03 — Cara kerja",
    title: "Dari ukuran kasar sampai terpasang.",
    orderLabel: "Order kerja",
    steps: [
      { title: "Konsultasi & estimasi", desc: "Kirim jenis pekerjaan, ukuran kira-kira atau contoh model lewat WhatsApp. Kami beri estimasi awal." },
      { title: "Survei & ukur", desc: "Tim datang ke lokasi untuk mengukur dengan presisi dan membahas bahan serta warna." },
      { title: "Sepakat harga & jadwal", desc: "Rincian biaya, desain akhir dan perkiraan waktu pengerjaan dikonfirmasi bersama." },
      { title: "Produksi di bengkel", desc: "Pemotongan, perakitan, pengelasan dan finishing dikerjakan di bengkel kami." },
      { title: "Antar & pasang", desc: "Dikirim dengan armada sendiri lalu dipasang di lokasi sampai rapi dan siap dipakai." },
    ],
  },
  work: {
    kicker: "04 — Hasil kerja",
    title: "800+ unggahan hasil kerja ada di Instagram.",
    lead: "Lemari, etalase, kusen, pagar sampai kanopi. Lihat contoh nyata sebelum menentukan model Anda.",
    cta: "Buka Instagram",
    tileCta: "Lihat contoh",
    tiles: [
      { drawing: "cabinet" as DrawingKind, name: "Lemari aluminium" },
      { drawing: "display" as DrawingKind, name: "Etalase kaca" },
      { drawing: "window" as DrawingKind, name: "Kusen & jendela" },
      { drawing: "fence" as DrawingKind, name: "Pagar besi" },
      { drawing: "canopy" as DrawingKind, name: "Kanopi" },
      { drawing: "railing" as DrawingKind, name: "Railing & teralis" },
    ],
  },
  reviews: {
    kicker: "05 — Kata pelanggan",
    title: "Rating 4,9 dari 47 ulasan Google.",
    source: "Baca semua ulasan di Google Maps",
    original: "",
    items: [
      { quote: "Mantap sekali pelayanan nya barang nya berkualitan bangget dan harga nya murah", translation: "", author: "Maz Rohman", when: "3 tahun lalu" },
      { quote: "Pelayananya bagus harga terjangkau kualitas bahan sangat bagussss trimakasih", translation: "", author: "He Ru", when: "5 tahun lalu" },
      { quote: "Hasil pekerjaannya epick dah. Gak rugi aku pernah pesan di sini", translation: "", author: "Tumes kates", when: "8 tahun lalu" },
    ],
    note: "Kutipan ulasan ditulis apa adanya.",
  },
  faq: {
    kicker: "06 — Pertanyaan",
    title: "Yang sering ditanyakan.",
    items: [
      { q: "Bisa pesan model dan ukuran sesuai keinginan sendiri?", a: "Bisa. Semua pekerjaan dibuat custom sesuai selera. Kirim saja contoh gambar atau ceritakan kebutuhan ruangan Anda." },
      { q: "Bagaimana cara tahu perkiraan harganya?", a: "Konsultasi gratis lewat WhatsApp di 0857-4902-5294. Sertakan jenis pekerjaan dan ukuran kasarnya." },
      { q: "Apakah harga sudah termasuk antar dan pasang?", a: "Kami melayani dari produksi, pengiriman dengan armada sendiri, sampai pemasangan di lokasi. Rincian biayanya dijelaskan terbuka saat konsultasi." },
      { q: "Di mana bisa melihat hasil pengerjaan sebelumnya?", a: "Lebih dari 800 unggahan dokumentasi hasil kerja kami ada di Instagram @bintang_almunium_dan_las." },
      { q: "Kapan bengkel buka?", a: "Senin sampai Sabtu pukul 08.00–17.00 WIB. Minggu tutup." },
    ],
  },
  location: {
    kicker: "07 — Lokasi",
    title: "Mampir ke bengkel kami di Gampengrejo.",
    addressLabel: "Alamat",
    hoursLabel: "Jam buka",
    areaLabel: "Area layanan",
    area: "Seluruh Kabupaten Kediri, Kota Kediri dan sekitarnya di Jawa Timur.",
    days: [
      { day: "Senin – Sabtu", time: "08.00 – 17.00 WIB" },
      { day: "Minggu", time: "Tutup" },
    ],
    directions: "Petunjuk arah",
    call: "Telepon",
    mapLoad: "Tampilkan peta",
    mapTitle: "Peta lokasi Bintang Aluminium dan Las",
  },
  estimate: {
    kicker: "Minta estimasi",
    title: "Ceritakan kebutuhan Anda, pesan WhatsApp‑nya kami siapkan.",
    lead: "Isi seperlunya. Semua kolom boleh dikosongkan dan pesannya tetap bisa Anda ubah sebelum dikirim.",
    serviceLabel: "Jenis pekerjaan",
    sizeLabel: "Ukuran kira-kira",
    sizePlaceholder: "mis. 120 × 60 × 100 cm",
    locationLabel: "Lokasi pemasangan",
    locationPlaceholder: "mis. Gampengrejo, Kediri",
    previewLabel: "Pratinjau pesan",
    send: "Kirim lewat WhatsApp",
    help: "Tombol ini membuka WhatsApp. Pesan baru terkirim setelah Anda menekan kirim di sana.",
    services: {
      lemari: "Lemari / kabinet",
      kusen: "Kusen, pintu, jendela",
      etalase: "Etalase / partisi",
      pagar: "Pagar / gerbang",
      kanopi: "Kanopi",
      teralis: "Teralis / railing",
      custom: "Lainnya / perbaikan",
    } as Record<ServiceKey, string>,
  },
  wa: {
    general: "Halo Bintang Aluminium dan Las, saya ingin konsultasi dan minta estimasi harga.",
    service: "Halo Bintang Aluminium dan Las, saya ingin tanya estimasi untuk {service}.",
    finish: "Halo Bintang Aluminium dan Las, saya tertarik dengan kusen/lemari aluminium warna {color}. Boleh minta estimasinya?",
    builderIntro: "Halo Bintang Aluminium dan Las, saya ingin minta estimasi.",
    builderService: "Pekerjaan: {value}",
    builderSize: "Ukuran kira-kira: {value}",
    builderLocation: "Lokasi: {value}",
    builderOutro: "Terima kasih.",
    sticky: "Minta estimasi via WhatsApp",
  },
  footer: {
    tagline: "Mengutamakan kepuasan konsumen, kualitas dan mutu terjamin. Melayani sesuai selera.",
    contact: "Kontak",
    follow: "Instagram",
    rights: "Bintang Aluminium dan Las · Gampengrejo, Kediri",
  },
};

export type Dictionary = typeof id;
export default id;
