/**
 * Verified business facts (Google Maps + Instagram, accessed 2026-12-12)
 * and owner-supplied profile material. Language-neutral data only;
 * localized copy lives in src/i18n/dictionaries.
 */
export const business = {
  name: "Bintang Aluminium dan Las",
  /** WhatsApp in international digits. Owner material lists 0857-4902-5294 as phone/WhatsApp. */
  whatsapp: "6285749025294",
  phoneDisplay: "0857-4902-5294",
  phoneHref: "tel:+6285749025294",
  instagram: {
    handle: "@bintang_almunium_dan_las",
    url: "https://www.instagram.com/bintang_almunium_dan_las/",
  },
  address: {
    street: "Jl. Jenon, Sambirejo, Gampeng",
    district: "Kec. Gampengrejo",
    regency: "Kabupaten Kediri",
    province: "Jawa Timur",
    postalCode: "64182",
    plusCode: "629M+FQ Gampeng",
  },
  geo: { lat: -7.7813095, lng: 112.0344724 },
  mapsUrl: "https://maps.app.goo.gl/1Xnh26Asr7SutxY86",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Bintang+Aluminium+dan+las,-7.7813095,112.0344724&z=16&output=embed",
  rating: { value: "4,9", valueEn: "4.9", count: 47 },
  /** Mon–Sat 08:00–17:00, Sunday closed. */
  hours: { open: "08.00", close: "17.00", openDays: 6 },
} as const;
