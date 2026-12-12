import { ImageResponse } from "next/og";
import { hasLocale, locales } from "@/i18n/config";
import { A_PATH, B_PATH, STAR_PATH } from "@/components/ui/BrandLogo";

export const alt = "Bintang Aluminium dan Las, Gampengrejo, Kediri";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const copy = {
  id: { line: "Dibuat presisi, sesuai selera Anda.", sub: "Lemari · Kusen · Etalase · Pagar · Kanopi — Gampengrejo, Kediri" },
  en: { line: "Built to measure, made to your taste.", sub: "Cabinets · Frames · Display cases · Fences · Canopies — Kediri" },
};

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = copy[hasLocale(lang) ? lang : "id"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f7f7f4",
          backgroundImage:
            "linear-gradient(rgba(22,38,122,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(22,38,122,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          color: "#0e1525",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="96" height="92" viewBox="0 0 100 96">
            <path d={STAR_PATH} fill="#d3262d" />
            <path d={B_PATH} fill="#1b3fb5" fillRule="evenodd" />
            <path d={A_PATH} fill="#1b3fb5" fillRule="evenodd" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#d3262d", letterSpacing: 1 }}>BINTANG ALUMINIUM DAN LAS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, color: "#111e66", lineHeight: 1.05, maxWidth: 980 }}>{c.line}</div>
          <div style={{ fontSize: 30, color: "#3b4456" }}>{c.sub}</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 260, background: "#d3262d" }} />
      </div>
    ),
    size,
  );
}
