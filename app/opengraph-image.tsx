import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const alt = "Dra. Clara Vidal Millet · Perito médico en Valencia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph card composed at build time.
 *
 * Layout: left half = portrait photo (cover-cropped), right half = name + tagline
 * on cream paper background, matching the site's visual system.
 *
 * The portrait is read from the public folder at build time and inlined as a
 * data URI. If the file is missing the OG card still renders, falling back to
 * a tinted block where the photo would be.
 */
function loadPortrait(): string | null {
  try {
    const filePath = path.join(process.cwd(), "public", "clara-portrait.jpg");
    const buf = fs.readFileSync(filePath);
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image() {
  const portrait = loadPortrait();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FAF8F4",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Left: portrait or placeholder */}
        <div
          style={{
            width: 500,
            height: "100%",
            display: "flex",
            background: "#E9E3D5",
          }}
        >
          {portrait ? (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img
              src={portrait}
              width={500}
              height={630}
              style={{
                objectFit: "cover",
                objectPosition: "center 20%",
                width: 500,
                height: 630,
              }}
            />
          ) : (
            <div
              style={{
                width: 500,
                height: 630,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: 24,
                fontFamily: "monospace",
                fontSize: 11,
                letterSpacing: "0.12em",
                color: "#8A4A34",
                background: "#E9E3D5",
              }}
            >
              RETRATO PROFESIONAL · PENDIENTE
            </div>
          )}
        </div>

        {/* Right: text */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 60px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 14,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#5B6778",
              marginBottom: 28,
            }}
          >
            Perito médico · Valencia
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: "#13233A",
              marginBottom: 28,
            }}
          >
            <span>Dra. Clara</span>
            <span style={{ fontStyle: "italic", color: "#8A4A34" }}>
              Vidal Millet
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              color: "#5B6778",
              lineHeight: 1.4,
              marginBottom: 28,
            }}
          >
            Valoración pericial del daño corporal con visión clínica completa.
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 13,
              letterSpacing: "0.08em",
              color: "#8A93A1",
            }}
          >
            COLEGIADA Nº 462875302 · ICOM VALENCIA
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
