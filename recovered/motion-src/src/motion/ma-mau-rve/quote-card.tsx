"use client";

function QuoteCard({
  noiDung
}: any) {
  const frame = (0, esm.useCurrentFrame)();
  const {
    width,
    height
  }: any = (0, esm.useVideoConfig)();
  const doc = height > width;
  const quoteMarkOpacity = (0, esm.interpolate)(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const textOpacity = (0, esm.interpolate)(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const attributionOpacity = (0, esm.interpolate)(frame, [30, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const attributionX = (0, esm.interpolate)(frame, [30, 45], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  return /* @__PURE__ */React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      backgroundColor: "#111827",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "48px",
      overflow: "hidden"
    }
  }, /* @__PURE__ */React.createElement("span", {
    style: {
      color: "#3b82f6",
      fontSize: "96px",
      fontWeight: 600,
      lineHeight: 1,
      opacity: quoteMarkOpacity,
      fontFamily: "Georgia, serif",
      marginBottom: "16px"
    }
  }, "\u201C"), /* @__PURE__ */React.createElement("p", {
    style: {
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
    }
  }, noiDung.trichDan), /* @__PURE__ */React.createElement("p", {
    style: {
      color: "#9ca3af",
      fontSize: doc ? 26 : 18,
      fontWeight: 600,
      margin: 0,
      marginTop: "32px",
      opacity: attributionOpacity,
      transform: `translateX(${attributionX}px)`,
      fontFamily: "BVP, sans-serif"
    }
  }, noiDung.tacGia ? "\u2014 " + noiDung.tacGia : ""));
}
