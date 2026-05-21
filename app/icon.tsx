import { ImageResponse } from "next/og";

// Route segment config — runs at build time for static generation.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 48,
          background: "#13233A", // --ink
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FAF8F4", // paper
          fontFamily: "Georgia, serif",
          fontWeight: 500,
          letterSpacing: "-0.04em",
          paddingBottom: 4,
        }}
      >
        C
      </div>
    ),
    {
      ...size,
    }
  );
}
