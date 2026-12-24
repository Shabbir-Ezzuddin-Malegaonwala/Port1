import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { resolveImage } from "@/lib/assets";

export const alt = `${profile.fullName} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Safe areas. Square previews (WhatsApp, some chat apps) keep only the centre
 * 630 x 630, x 285-915, so the name and the face live there. The left band is
 * a landscape-only bonus: losing it in a square crop loses nothing essential.
 */
const SAFE_LEFT = 285;
const NAME_LEFT = SAFE_LEFT + 28;
const NAME_WIDTH = 330;
const CITY = profile.location.split(",")[0];
const HOST = new URL(profile.siteUrl).host;

const STATS = [
  ["67%", "projected AI cost reduction"],
  ["Zero", "users disrupted by an upgrade"],
  ["100+", "agentic AI engineering playbooks"],
];

const MUTED = "rgba(246,242,234,0.68)";

async function portraitDataUrl(): Promise<string | null> {
  const photo = resolveImage("share-card");
  if (!photo.ready) return null;
  const bytes = await readFile(join(process.cwd(), "public", photo.src));
  return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

export default async function OpengraphImage() {
  const portrait = await portraitDataUrl();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#0a0b10",
        fontFamily: "sans-serif",
      }}
    >
      {portrait && (
        // eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only
        <img
          src={portrait}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", inset: 0, objectFit: "cover" }}
        />
      )}
      {/* Solid behind the stats and the name, fading out before the face. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 680,
          height: "100%",
          backgroundImage:
            "linear-gradient(90deg, #0a0b10 0%, #0a0b10 62%, rgba(10,11,16,0) 100%)",
        }}
      />

      {/* Landscape-only band: the stats. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: SAFE_LEFT,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 30,
          padding: "0 32px 0 64px",
          borderRight: "1px solid rgba(246,242,234,0.12)",
        }}
      >
        {STATS.map(([value, label]) => (
          <div key={label} style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#e7bd6f", fontSize: 34 }}>{value}</div>
            <div
              style={{
                color: MUTED,
                fontSize: 17,
                lineHeight: 1.3,
                marginTop: 4,
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Square-safe column: who, what, where. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: NAME_LEFT,
          width: NAME_WIDTH,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 0 60px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: 999,
              background: "#6f8f6a",
            }}
          />
          <div
            style={{
              color: MUTED,
              fontSize: 16,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            {`Open for projects · ${CITY}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {[
            ["Shabbir", "#f6f2ea"],
            ["Ezzuddin", "#e7bd6f"],
          ].map(([word, color]) => (
            <div
              key={word}
              style={{
                color,
                fontSize: 70,
                fontWeight: 700,
                letterSpacing: -2.5,
                lineHeight: 1.04,
              }}
            >
              {word}
            </div>
          ))}
          <div
            style={{
              color: "#f6f2ea",
              fontSize: 25,
              lineHeight: 1.3,
              marginTop: 22,
            }}
          >
            {profile.role}
          </div>
          <div style={{ color: MUTED, fontSize: 19, marginTop: 10 }}>
            Agentic AI · Generative AI · Automation
          </div>
        </div>

        <div style={{ color: MUTED, fontSize: 17, letterSpacing: 1 }}>
          {HOST}
        </div>
      </div>
    </div>,
    size,
  );
}
