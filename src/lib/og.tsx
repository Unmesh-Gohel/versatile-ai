import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared social card (Open Graph / X) in the brand colors. */
export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#121212",
          color: "#FAF7F2",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 100 100">
            <path d="M16 50 L40 76 L72 32" fill="none" stroke="#FAF7F2" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="84" cy="17" r="9" fill="#FF5A1F" />
          </svg>
          <div style={{ fontSize: 36, fontWeight: 700 }}>Versatile AI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 28, color: "#FF5A1F", fontWeight: 600 }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 56 : 68, fontWeight: 800, lineHeight: 1.1 }}>{title}</div>
        </div>
        <div style={{ fontSize: 26, color: "#BDB8AE" }}>{footer}</div>
      </div>
    ),
    OG_SIZE,
  );
}
