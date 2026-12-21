import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Preview card shown when a page is shared on social media or in chat apps. */
export function renderOgImage({ title, detail }: { title: string; detail: string }) {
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
          background: "#0f0f0f",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#34d399" }}>{detail}</div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 70 ? 60 : 76,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, color: "#a3a3a3" }}>
          <span>Roshan Lal Yogi</span>
          <span>roshanlalyogi.dev</span>
        </div>
      </div>
    ),
    ogSize
  );
}
