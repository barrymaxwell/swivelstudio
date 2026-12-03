import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Swivel Studio. Branding and visual design, Seattle.";

const eyebrow = "SWIVEL STUDIO · SEATTLE";
const headline = "Branding & visual design";
const byline = "Robin Maxwell · swivelstudio.com";

// The card has to use the site's own typefaces. ImageResponse can't read the
// WOFF2 files next/font serves, so it asks Google Fonts for a TTF subset of
// just these characters. next/font already depends on Google at build time.
async function font(family: string, weight: number, text: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error(`No TTF for ${family} ${weight}`);
  return fetch(url).then((r) => r.arrayBuffer());
}

// Mark path from components/logo.tsx.
const mark =
  "M66.4323 78.528C70.2723 78.528 74.1123 76.992 76.8003 74.304C79.4883 71.616 81.0243 67.776 81.0243 63.936C81.0243 55.872 74.4963 49.344 66.4323 49.344H49.9203H31.4883C21.5043 49.344 13.2483 41.088 13.2483 31.104C13.2483 21.12 21.5043 12.864 31.4883 12.864H34.5603C37.4403 12.864 39.7443 10.56 39.7443 7.67997C39.7443 4.79997 37.4403 2.49597 34.5603 2.49597H31.4883C15.7443 2.49597 3.07227 15.36 3.07227 30.912C3.07227 46.656 15.7443 59.52 31.4883 59.52H48.5763H66.2403C68.7363 59.52 70.6563 61.44 70.6563 63.936C70.6563 65.088 70.2723 66.24 69.3123 67.008C68.5443 67.776 67.3923 68.352 66.2403 68.352H57.2163V63.552L45.8883 73.536L57.2163 83.52V78.528H66.4323ZM95.2323 63.936C95.2323 48.192 82.5603 35.52 66.8163 35.52H49.7283H32.0643C29.5683 35.52 27.6483 33.6 27.6483 31.104C27.6483 29.952 28.0323 28.8 28.9923 28.032C29.7603 27.264 30.9123 26.688 32.0643 26.688H41.0883V31.488L52.4163 21.504L41.0883 11.52V16.512H32.0643C28.2243 16.512 24.3843 18.048 21.6963 20.736C18.8163 23.424 17.2803 27.072 17.2803 30.912C17.2803 38.976 23.8083 45.504 31.8723 45.504H48.3843H66.8163C76.8003 45.504 85.0563 53.76 85.0563 63.744C85.0563 73.728 76.8003 81.984 66.8163 81.984H63.7443C60.8643 81.984 58.5603 84.288 58.5603 87.168C58.5603 90.048 60.8643 92.352 63.7443 92.352H66.8163C82.3683 92.352 95.2323 79.488 95.2323 63.936Z";

export default async function OG() {
  const [display, sans] = await Promise.all([
    font("Fraunces", 300, headline),
    font("Nunito+Sans", 400, eyebrow + byline),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", background: "#fcfcfb", padding: 72,
          fontFamily: "Nunito Sans", borderTop: "12px solid #24aae3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <svg width="112" height="112" viewBox="0 0 96 96" fill="#24aae3">
            <path d={mark} />
          </svg>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: 4, color: "#626c74" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", fontFamily: "Fraunces", fontSize: 92, lineHeight: 1.06, letterSpacing: -2, color: "#14181b" }}>
          {headline}
        </div>
        <div style={{ display: "flex", fontSize: 38, color: "#136e95" }}>{byline}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: display, weight: 300, style: "normal" },
        { name: "Nunito Sans", data: sans, weight: 400, style: "normal" },
      ],
    }
  );
}
