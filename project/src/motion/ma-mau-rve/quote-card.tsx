"use client";

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
export function QuoteCard({
  noiDung
}: any) {
  const frame = useCurrentFrame();
  const {
    width,
    height
  }: any = useVideoConfig();
  const doc = height > width;
  const quoteMarkOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const textOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const attributionOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const attributionX = interpolate(frame, [30, 45], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  return /* @__PURE__ */<div style={{
    width: "100%",
    height: "100%",
    backgroundColor: "#111827",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    overflow: "hidden"
  }}> /* @__PURE__ */<span style={{
      color: "#3b82f6",
      fontSize: "96px",
      fontWeight: 600,
      lineHeight: 1,
      opacity: quoteMarkOpacity,
      fontFamily: "Georgia, serif",
      marginBottom: "16px"
    }}>“</span> /* @__PURE__ */<p style={{
      color: "white",
      fontSize: doc ? 44 : 30,
      fontWeight: 600,
      lineHeight: 1.6,
      textAlign: "center",
      maxWidth: "700px",
      margin: 0,
      opacity: textOpacity,
      fontFamily: "Georgia, serif",
      fontStyle: "italic"
    }}>{noiDung.trichDan}</p> /* @__PURE__ */<p style={{
      color: "#9ca3af",
      fontSize: doc ? 26 : 18,
      fontWeight: 600,
      margin: 0,
      marginTop: "32px",
      opacity: attributionOpacity,
      transform: `translateX(${attributionX}px)`,
      fontFamily: "BVP, sans-serif"
    }}>{noiDung.tacGia ? "\u2014 " + noiDung.tacGia : ""}</p></div>;
}
