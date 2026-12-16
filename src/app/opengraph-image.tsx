import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.fullName} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0b10",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            background: "#6f8f6a",
          }}
        />
        <div
          style={{
            color: "rgba(246,242,234,0.68)",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          {`Open for projects · ${profile.location}`}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            color: "#f6f2ea",
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1.05,
          }}
        >
          Shabbir Ezzuddin
        </div>
        <div
          style={{
            color: "#e7bd6f",
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: -4,
            lineHeight: 1.05,
          }}
        >
          Malegaonwala
        </div>
        <div
          style={{
            color: "rgba(246,242,234,0.68)",
            fontSize: 30,
            marginTop: 28,
          }}
        >
          AI Engineer · AI Products · Automation
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 56,
          borderTop: "1px solid rgba(246,242,234,0.12)",
          paddingTop: 32,
        }}
      >
        {[
          ["67%", "lower AI operating cost"],
          ["Zero", "users disrupted by an upgrade"],
          ["100+", "production AI capabilities"],
        ].map(([value, label]) => (
          <div key={label} style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#e7bd6f", fontSize: 38 }}>{value}</div>
            <div
              style={{
                color: "rgba(246,242,234,0.68)",
                fontSize: 20,
                marginTop: 6,
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
