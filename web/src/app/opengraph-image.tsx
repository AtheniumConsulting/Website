import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Athenium Consulting";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(
    join(process.cwd(), "public/brand/full-white-horizontal.svg"),
  );
  const lato = await readFile(join(process.cwd(), "src/fonts/Lato-Light.ttf"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#2D363F",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          fontFamily: "Lato",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={560} height={200} alt="" />
        <div
          style={{
            width: 96,
            height: 6,
            background: "#FBA91A",
            marginTop: 48,
            marginBottom: 40,
          }}
        />
        <div style={{ color: "#FFFFFF", fontSize: 48, fontWeight: 300 }}>
          Connected technologies meet industry expertise.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Lato", data: lato, style: "normal", weight: 300 }],
    },
  );
}
