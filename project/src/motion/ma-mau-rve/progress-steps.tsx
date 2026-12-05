"use client";

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
export function ProgressSteps({
  noiDung
}: any) {
  const frame = useCurrentFrame();
  const {
    fps,
    durationInFrames,
    width,
    height
  }: any = useVideoConfig();
  const doc = height > width;
  const steps = noiDung.nhan;
  const framesPerStep = Math.max(1, Math.floor(durationInFrames / steps.length));
  return /* @__PURE__ */<div style={{
    width: "100%",
    height: "100%",
    background: "linear-gradient(180deg, #111827, #1f2937)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    fontFamily: "BVP, sans-serif"
  }}> /* @__PURE__ */<h2 style={{
      color: "white",
      fontSize: doc ? 44 : 32,
      fontWeight: 600,
      marginBottom: "60px",
      margin: 0,
      marginTop: 0,
      paddingBottom: "60px"
    }}>{noiDung.tieuDe}</h2> /* @__PURE__ */<div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0px",
      flexDirection: doc ? "column" : "row",
      position: "relative"
    }}>{steps.map((label?: any, i?: any) => {
        const stepStart = i * framesPerStep;
        const fillProgress = interpolate(frame, [stepStart, stepStart + framesPerStep * 0.6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        });
        const isActive = frame >= stepStart && frame < stepStart + framesPerStep;
        const isComplete = frame >= stepStart + framesPerStep * 0.6;
        const pulse = isActive ? spring({
          frame: frame - stepStart,
          fps,
          config: {
            damping: 8,
            stiffness: 150,
            mass: 0.4
          }
        }) : 1;
        const circleScale = isActive ? 0.9 + pulse * 0.2 : isComplete ? 1.1 : 1;
        const lineProgress = i < steps.length - 1 ? interpolate(frame, [stepStart + framesPerStep * 0.5, stepStart + framesPerStep], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        }) : 0;
        return /* @__PURE__ */<div key={i} style={{
          display: "flex",
          alignItems: "center",
          flexDirection: doc ? "column" : "row"
        }}> /* @__PURE__ */<div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: doc ? 320 : 80
          }}> /* @__PURE__ */<div style={{
              width: doc ? 72 : 48,
              height: doc ? 72 : 48,
              borderRadius: "50%",
              border: `3px solid ${fillProgress > 0 ? "#3b82f6" : "#4b5563"}`,
              background: fillProgress > 0 ? `linear-gradient(135deg, #3b82f6, #7209b7)` : "transparent",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transform: `scale(${circleScale})`,
              transition: "border-color 0.1s"
            }}> /* @__PURE__ */<span style={{
                color: fillProgress > 0 ? "white" : "#6b7280",
                fontSize: doc ? 28 : 16,
                fontWeight: 600
              }}>{i + 1}</span></div> /* @__PURE__ */<span style={{
              color: fillProgress > 0 ? "#93c5fd" : "#6b7280",
              fontSize: doc ? 28 : 14,
              fontWeight: 600,
              marginTop: "10px",
              whiteSpace: "normal",
              textAlign: "center",
              overflowWrap: "anywhere"
            }}>{label}</span></div>{i < steps.length - 1 && /* @__PURE__ */<div style={{
            width: doc ? 3 : 80,
            height: doc ? 64 : 3,
            background: "#374151",
            borderRadius: "2px",
            position: "relative",
            overflow: "hidden",
            marginBottom: doc ? 0 : 24
          }}> /* @__PURE__ */<div style={{
              width: doc ? "100%" : `${lineProgress * 100}%`,
              height: doc ? `${lineProgress * 100}%` : "100%",
              background: "linear-gradient(90deg, #3b82f6, #a855f7)",
              borderRadius: "2px"
            }}></div></div>}</div>;
      })}</div></div>;
}
