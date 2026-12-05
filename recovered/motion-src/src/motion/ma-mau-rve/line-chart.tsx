"use client";

function LineChart({
  noiDung
}: any) {
  const frame = (0, esm.useCurrentFrame)();
  const {
    width,
    height
  }: any = (0, esm.useVideoConfig)();
  const doc = height > width;
  const data = noiDung.giaTri.map((y?: any, x?: any) => ({
    x,
    y,
    label: noiDung.nhan[x]
  }));
  const yMax = Math.max(1, ...noiDung.giaTri);
  const chartWidth = 900;
  const chartHeight = doc ? 900 : 500;
  const padding = doc ? 110 : 70;
  const xScale = (x?: any) => x / (data.length - 1) * (chartWidth - padding * 2) + padding;
  const yScale = (y?: any) => chartHeight - padding - y / yMax * (chartHeight - padding * 2);
  const points = data.map((d?: any) => `${xScale(d.x)},${yScale(d.y)}`).join(" ");
  let totalLength = 0;
  for (let i = 1; i < data.length; i++) {
    const dx = xScale(data[i].x) - xScale(data[i - 1].x);
    const dy = yScale(data[i].y) - yScale(data[i - 1].y);
    totalLength += Math.sqrt(dx * dx + dy * dy);
  }
  const dashOffset = (0, esm.interpolate)(frame, [0, 60], [totalLength, 0], {
    extrapolateRight: "clamp"
  });
  return /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "BVP, sans-serif",
      background: "linear-gradient(to bottom right, #111827, #1f2937)"
    }
  }, /* @__PURE__ */React.createElement("div", {
    style: {
      position: "relative",
      width: `${chartWidth}px`,
      height: `${chartHeight}px`,
      backgroundColor: "rgba(0, 0, 0, 0.2)",
      borderRadius: "16px",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
      overflow: "hidden",
      padding: "20px"
    }
  }, /* @__PURE__ */React.createElement("svg", {
    width: chartWidth,
    height: chartHeight
  }, [0, yMax * 0.25, yMax * 0.5, yMax * 0.75, yMax].map((val?: any) => /* @__PURE__ */React.createElement("line", {
    key: `grid-${val}`,
    x1: padding,
    y1: yScale(val),
    x2: chartWidth - padding,
    y2: yScale(val),
    stroke: "rgba(255,255,255,0.1)",
    strokeWidth: "1"
  })), [0, yMax * 0.25, yMax * 0.5, yMax * 0.75, yMax].map((val?: any) => /* @__PURE__ */React.createElement("text", {
    key: `y-${val}`,
    x: padding - 15,
    y: yScale(val) + 5,
    textAnchor: "end",
    fill: "rgba(255,255,255,0.6)",
    fontSize: doc ? 22 : 12
  }, Number(val.toPrecision(4)))), /* @__PURE__ */React.createElement("line", {
    x1: padding,
    y1: chartHeight - padding,
    x2: chartWidth - padding,
    y2: chartHeight - padding,
    stroke: "rgba(255,255,255,0.2)",
    strokeWidth: "2"
  }), /* @__PURE__ */React.createElement("line", {
    x1: padding,
    y1: padding,
    x2: padding,
    y2: chartHeight - padding,
    stroke: "rgba(255,255,255,0.2)",
    strokeWidth: "2"
  }), data.map((point?: any, i?: any) => /* @__PURE__ */React.createElement("text", {
    key: `x-label-${i}`,
    x: xScale(point.x),
    y: chartHeight - padding + 25,
    textAnchor: "middle",
    fill: "rgba(255,255,255,0.8)",
    fontSize: doc ? 22 : 13,
    fontWeight: "400"
  }, point.label)), /* @__PURE__ */React.createElement("polyline", {
    points,
    fill: "none",
    stroke: "#4361ee",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeDasharray: totalLength,
    strokeDashoffset: dashOffset
  }), data.map((point?: any, i?: any) => {
    const pointProgress = (0, esm.interpolate)(frame, [5 + i * 6, 10 + i * 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    });
    return /* @__PURE__ */React.createElement("circle", {
      key: `point-${i}`,
      cx: xScale(point.x),
      cy: yScale(point.y),
      r: 5 * pointProgress,
      fill: "#f72585",
      stroke: "white",
      strokeWidth: "2",
      opacity: pointProgress
    });
  })), /* @__PURE__ */React.createElement("div", {
    style: {
      position: "absolute",
      top: "25px",
      left: "50%",
      transform: "translateX(-50%)",
      fontSize: doc ? 40 : 28,
      fontWeight: 600,
      color: "white",
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
      letterSpacing: "-0.5px"
    }
  }, noiDung.tieuDe)));
}
