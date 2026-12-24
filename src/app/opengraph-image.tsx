import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { resolveImage } from "@/lib/assets";

export const alt = `${profile.fullName} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Text stays in the left column; the right 45% is reserved for the portrait. */
const TEXT_WIDTH = 600;
const CITY = profile.location.split(",")[0];

const STATS = [
  ["67%", "projected AI cost reduction"],
  ["Zero", "users disrupted by an upgrade"],
  ["100+", "agentic AI engineering playbooks"],
];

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
      {portrait && (
        // Keeps the text column readable whatever the photo's left side holds.
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 820,
            height: "100%",
            backgroundImage:
              "linear-gradient(90deg, #0a0b10 0%, #0a0b10 62%, rgba(10,11,16,0) 100%)",
          }}
        />
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: TEXT_WIDTH + 80,
          height: "100%",
          padding: "64px 0 64px 80px",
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
                fontSize: 92,
                fontWeight: 700,
                letterSpacing: -4,
                lineHeight: 1.05,
              }}
            >
              {word}
            </div>
          ))}
          <div
            style={{
              color: "rgba(246,242,234,0.68)",
              fontSize: 26,
              lineHeight: 1.35,
              marginTop: 20,
            }}
          >
            {profile.roleLong}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(246,242,234,0.12)",
            paddingTop: 28,
          }}
        >
          {STATS.map(([value, label]) => (
            <div
              key={label}
              style={{ display: "flex", flexDirection: "column", width: 180 }}
            >
              <div style={{ color: "#e7bd6f", fontSize: 36 }}>{value}</div>
              <div
                style={{
                  color: "rgba(246,242,234,0.68)",
                  fontSize: 19,
                  lineHeight: 1.3,
                  marginTop: 6,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
