const ep = (n?: any) => Math.max(0, Math.min(1, n));
const tien = (f?: any, d?: any, tre: any = 0) => {
  const t = ep((f / Math.max(1, d - 1) - tre) / Math.max(0.1, 0.65 - tre));
  return 1 - (1 - t) ** 3;
};
const net = (bang?: any) => ({
  fill: "none",
  stroke: bang.nhan,
  strokeWidth: 7,
  strokeLinecap: "round",
  strokeLinejoin: "round"
});
function Nhan({
  x = 140,
  y = 90,
  w = 800,
  h = 110,
  co = 38,
  mau = "white",
  children
}: any) {
  return /* @__PURE__ */react.createElement("foreignObject", {
    x,
    y,
    width: w,
    height: h,
    "data-nhan-2d": ""
  }, /* @__PURE__ */react.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      color: mau,
      fontFamily: PHONG.dam,
      fontSize: co,
      lineHeight: 1.25,
      whiteSpace: "pre-wrap",
      overflowWrap: "anywhere"
    }
  }, children));
}
function net_2d_San({
  bang,
  children,
  hatGiong
}: any) {
  const {
    rong: W2,
    boCuc: BO_CUC2
  }: any = useKhungMotion();
  return /* @__PURE__ */react.createElement("svg", {
    "data-san-2d": "",
    width: W2,
    height: BO_CUC2.sanKhauCao,
    viewBox: "0 0 1080 1000",
    style: {
      position: "absolute",
      left: 0,
      top: BO_CUC2.sanKhauTop
    }
  }, /* @__PURE__ */react.createElement("rect", {
    x: "80",
    y: "55",
    width: "920",
    height: "870",
    rx: "48",
    fill: bang.toi,
    fillOpacity: ".2",
    stroke: bang.nhan,
    strokeOpacity: ".2",
    strokeWidth: "2"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M120 810H960",
    stroke: bang.nhan,
    strokeOpacity: ".2",
    strokeWidth: "3"
  }), Array.from({
    length: 6
  }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("circle", {
    key: i,
    cx: i % 2 ? 970 : 110,
    cy: 230 + hatGiongTuChuoi(`${hatGiong ?? 0}:${i}`) % 500,
    r: 3 + i % 3,
    fill: bang.nhan,
    opacity: ".5"
  })), children);
}
function net_2d_Vat({
  x,
  y,
  loai,
  bang,
  tyLe = 1
}: any) {
  return /* @__PURE__ */react.createElement("g", {
    transform: `translate(${x} ${y}) scale(${tyLe})`
  }, loai === "xu" ? /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("circle", {
    r: "28",
    ...net(bang),
    fill: bang.toi
  }), /* @__PURE__ */react.createElement("path", {
    d: "M-10 -12H8M0 -18V18M-8 12H10",
    ...net(bang),
    strokeWidth: "4"
  })) : /* @__PURE__ */react.createElement("rect", {
    x: loai === "thoi" ? -38 : -26,
    y: "-24",
    width: loai === "thoi" ? 76 : 52,
    height: "48",
    rx: "8",
    fill: bang.toi,
    stroke: bang.nhan,
    strokeWidth: "5"
  }));
}
const HINH_NET = {
  "dong-ho": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("circle", {
    r: "80"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M0 -52V0L38 25"
  })),
  "bong-den": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("path", {
    d: "M-30 38C-30 12 -65 5 -65 -35A65 65 0 0 1 65 -35C65 5 30 12 30 38ZM-25 55H25M-16 72H16M0 -65V-20M-20 -40L0 -20 20 -40"
  })),
  "o-khoa": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("rect", {
    x: "-65",
    y: "-10",
    width: "130",
    height: "100",
    rx: "16"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M-42 -10V-48A42 42 0 0 1 42 -48V-10M0 20V55"
  })),
  "muc-tieu": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("circle", {
    r: "80"
  }), /* @__PURE__ */react.createElement("circle", {
    r: "50"
  }), /* @__PURE__ */react.createElement("circle", {
    r: "18"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M0 0L85 -85M85 -85L55 -82M85 -85L82 -55"
  })),
  "kim-cuong": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("path", {
    d: "M-90 -30L-50 -75H50L90 -30 0 90ZM-90 -30H90M-50 -75L-30 -30 0 90 30 -30 50 -75M-30 -30L0 -75 30 -30"
  })),
  "trai-tim": /* @__PURE__ */react.createElement("path", {
    d: "M0 80C-130 -2 -90 -110 -22 -65L0 -42 22 -65C90 -110 130 -2 0 80Z"
  }),
  "dia-cau": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("circle", {
    r: "80"
  }), /* @__PURE__ */react.createElement("ellipse", {
    rx: "35",
    ry: "80"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M-80 0H80M-68 -42H68M-68 42H68"
  })),
  "dong-xu": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("circle", {
    r: "80"
  }), /* @__PURE__ */react.createElement("circle", {
    r: "63"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M25 -38H-12Q-40 -38 -30 -9L25 12Q40 40 10 40H-28M0 -55V55"
  })),
  "dien-thoai": /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("rect", {
    x: "-50",
    y: "-90",
    width: "100",
    height: "180",
    rx: "18"
  }), /* @__PURE__ */react.createElement("path", {
    d: "M-18 -68H18M-12 68H12M-25 -20H25M-25 0H25M-25 20H10"
  })),
  nao: /* @__PURE__ */react.createElement(react.Fragment, null, /* @__PURE__ */react.createElement("path", {
    d: "M0 -65C-30 -105 -68 -70 -65 -42C-105 -30 -90 15 -70 22C-85 60 -40 90 -15 65L0 75 15 65C40 90 85 60 70 22C90 15 105 -30 65 -42C68 -70 30 -105 0 -65ZM0 -65V75M-65 -42Q-30 -55 -28 -20M-70 22Q-38 5 -30 35M65 -42Q30 -55 28 -20M70 22Q38 5 30 35"
  }))
};
const KHO_NET_2D = {
  chong: ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d),
      max = Math.max(1, ...p.cot.map((c?: any) => c.cao)),
      rong = 800 / p.cot.length;
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, p.cot.map((c?: any, i?: any) => {
      const x = 140 + (i + 0.5) * rong,
        cao = c.cao / max * 480 * t;
      return /* @__PURE__ */react.createElement("g", {
        key: i
      }, /* @__PURE__ */react.createElement("rect", {
        x: x - rong * 0.27,
        y: 780 - cao,
        width: rong * 0.54,
        height: cao,
        rx: "15",
        fill: bang.toi,
        stroke: bang.nhan,
        strokeWidth: "5"
      }), cao > 60 && /* @__PURE__ */react.createElement(net_2d_Vat, {
        x,
        y: 780 - cao + 32,
        loai: p.vat,
        bang,
        tyLe: 0.7
      }), /* @__PURE__ */react.createElement(Nhan, {
        x: x - rong / 2 + 8,
        y: 805,
        w: rong - 16,
        h: 110,
        co: p.cot.length >= 4 ? 21 : 27
      }, c.nhan));
    }));
  },
  "ho-sau": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => /* @__PURE__ */react.createElement(net_2d_San, {
    bang,
    hatGiong
  }, /* @__PURE__ */react.createElement(Nhan, null, p.nhan), /* @__PURE__ */react.createElement("ellipse", {
    cx: "540",
    cy: "700",
    rx: "220",
    ry: "75",
    fill: NEN,
    stroke: p.nhanh ? bang.canhBao : bang.nhan,
    strokeWidth: "8"
  }), Array.from({
    length: p.nhanh ? 8 : 4
  }, (_?: any, i?: any) => {
    const t = (f / Math.max(1, d) * (p.nhanh ? 3 : 1.5) + i / 8) % 1;
    return /* @__PURE__ */react.createElement("g", {
      key: i,
      opacity: 1 - ep((t - 0.75) * 4)
    }, /* @__PURE__ */react.createElement(net_2d_Vat, {
      x: 480 + i % 3 * 60,
      y: 270 + t * 430,
      loai: p.vat,
      bang,
      tyLe: 1 - t * 0.65
    }));
  })),
  "con-duong": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d);
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement("path", {
      d: "M540 800V550",
      ...net(bang),
      strokeWidth: "18"
    }), (p.nhanh ? [0, 1] : [0]).map((i?: any) => {
      const x = p.nhanh ? 300 + i * 480 : 540,
        chon = !p.nhanh || p.chon === i;
      return /* @__PURE__ */react.createElement("g", {
        key: i
      }, /* @__PURE__ */react.createElement("path", {
        d: `M540 550L${x} 300`,
        fill: "none",
        stroke: chon ? bang.nhan : "white",
        strokeOpacity: chon ? 1 : 0.3,
        strokeWidth: "18",
        pathLength: "1",
        strokeDasharray: "1",
        strokeDashoffset: 1 - t
      }), /* @__PURE__ */react.createElement("circle", {
        cx: x,
        cy: "300",
        r: chon ? 24 : 16,
        fill: chon ? bang.nhan : bang.toi
      }), p.nhanh && /* @__PURE__ */react.createElement(Nhan, {
        x: x - 200,
        y: 180,
        w: 400,
        h: 95,
        co: 32
      }, p.nhanh[i]));
    }), /* @__PURE__ */react.createElement(Nhan, {
      y: 840,
      h: 70,
      co: 34,
      mau: bang.nhan
    }, p.chuCuoi));
  },
  "so-nhay": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d),
      n = p.tu + (p.den - p.tu) * t,
      chu = p.tienTo + Math.round(n).toLocaleString("vi-VN");
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement(Nhan, {
      y: 180
    }, p.nhan), /* @__PURE__ */react.createElement(Nhan, {
      x: 120,
      y: 350,
      w: 840,
      h: 160,
      co: Math.min(120, 1100 / Math.max(1, chu.length)),
      mau: p.den < p.tu ? bang.canhBao : bang.nhan
    }, chu), /* @__PURE__ */react.createElement(Nhan, {
      y: 520,
      co: 45
    }, p.donVi), /* @__PURE__ */react.createElement("path", {
      d: "M240 720H840",
      ...net(bang),
      strokeOpacity: ".2",
      strokeWidth: "16"
    }), /* @__PURE__ */react.createElement("path", {
      d: `M240 720H${240 + 600 * t}`,
      ...net(bang),
      strokeWidth: "16"
    }));
  },
  "bieu-do": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d),
      min = Math.min(...p.diem),
      max = Math.max(...p.diem),
      doRong = max - min || 1;
    const xy = p.diem.map((v?: any, i?: any) => [180 + i / (p.diem.length - 1) * 720, 730 - (v - min) / doRong * 420]);
    const dinh = p.diem.indexOf(max),
      path = xy.map(([x, y]: any, i?: any) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement("path", {
      d: "M180 260V760H900M180 520H900M180 310H900",
      stroke: bang.nhan,
      strokeOpacity: ".18",
      fill: "none",
      strokeWidth: "3"
    }), /* @__PURE__ */react.createElement("path", {
      d: path,
      ...net(bang),
      strokeWidth: "10",
      pathLength: "1",
      strokeDasharray: "1",
      strokeDashoffset: 1 - t
    }), t > 0.98 && /* @__PURE__ */react.createElement("circle", {
      cx: xy.at(-1)[0],
      cy: xy.at(-1)[1],
      r: "14",
      fill: bang.nhan
    }), /* @__PURE__ */react.createElement(Nhan, {
      x: 120,
      y: 790,
      w: 350,
      co: 30
    }, p.nhanDau), /* @__PURE__ */react.createElement(Nhan, {
      x: 610,
      y: 790,
      w: 350,
      co: 30
    }, p.nhanCuoi), /* @__PURE__ */react.createElement(Nhan, {
      x: Math.max(120, Math.min(610, xy[dinh][0] - 175)),
      y: 180,
      w: 350,
      h: 100,
      co: 30,
      mau: bang.nhan
    }, p.nhanDinh));
  },
  "so-sanh": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d),
      max = Math.max(1, p.trai.giaTri, p.phai.giaTri);
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, [p.trai, p.phai].map((ben?: any, i?: any) => {
      const x = 310 + i * 460,
        cao = ben.giaTri / max * 420 * t;
      return /* @__PURE__ */react.createElement("g", {
        key: i
      }, /* @__PURE__ */react.createElement("rect", {
        x: x - 105,
        y: 750 - cao,
        width: "210",
        height: cao,
        rx: "18",
        fill: bang.toi,
        stroke: bang.nhan,
        strokeWidth: "6"
      }), /* @__PURE__ */react.createElement(Nhan, {
        x: x - 180,
        y: 750 - cao - 95,
        w: 360,
        h: 80,
        co: 32,
        mau: bang.nhan
      }, ben.chu), /* @__PURE__ */react.createElement(Nhan, {
        x: x - 190,
        y: 785,
        w: 380,
        co: 30
      }, ben.nhan));
    }), /* @__PURE__ */react.createElement(Nhan, {
      x: 480,
      y: 440,
      w: 120,
      h: 80,
      co: 34
    }, "VS"));
  },
  "can-bang": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const lech = (p.nghieng === "can" ? 0 : p.nghieng === "trai" ? -1 : 1) * 70 * tien(f, d);
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement("path", {
      d: "M540 470V790M410 790H670",
      ...net(bang)
    }), /* @__PURE__ */react.createElement("path", {
      d: `M270 ${470 - lech}L810 ${470 + lech}`,
      ...net(bang),
      strokeWidth: "16"
    }), [p.trai, p.phai].map((chu?: any, i?: any) => {
      const x = 270 + i * 540,
        y = 470 + (i ? lech : -lech);
      return /* @__PURE__ */react.createElement("g", {
        key: i
      }, /* @__PURE__ */react.createElement("path", {
        d: `M${x} ${y}L${x - 105} ${y + 180}H${x + 105}Z`,
        ...net(bang),
        fill: bang.toi
      }), /* @__PURE__ */react.createElement(Nhan, {
        x: x - 165,
        y: y + 210,
        w: 330,
        h: 100,
        co: 30
      }, chu));
    }));
  },
  "vong-lap": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const chay = f / Math.max(1, d) * p.buoc.length;
    const diem = p.buoc.map((_?: any, i?: any) => {
      const a = -Math.PI / 2 + i * Math.PI * 2 / p.buoc.length;
      return [540 + Math.cos(a) * 285, 500 + Math.sin(a) * 260];
    });
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement("ellipse", {
      cx: "540",
      cy: "500",
      rx: "285",
      ry: "260",
      ...net(bang),
      strokeOpacity: ".35"
    }), diem.map(([x, y]: any, i?: any) => {
      const a = -Math.PI / 2 + (i + 0.5) * Math.PI * 2 / p.buoc.length;
      return /* @__PURE__ */react.createElement("g", {
        key: i
      }, /* @__PURE__ */react.createElement("path", {
        d: "M-15 -12L0 10 15 -12",
        transform: `translate(${540 + Math.cos(a) * 285} ${500 + Math.sin(a) * 260}) rotate(${a * 180 / Math.PI})`,
        ...net(bang)
      }), /* @__PURE__ */react.createElement("circle", {
        cx: x,
        cy: y,
        r: "24",
        fill: Math.floor(chay) % p.buoc.length === i ? bang.nhan : bang.toi,
        stroke: bang.nhan,
        strokeWidth: "5"
      }), /* @__PURE__ */react.createElement(Nhan, {
        x: x - 150,
        y: y + 35,
        w: 300,
        h: 85,
        co: 28
      }, p.buoc[i]));
    }));
  },
  "bac-thang": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d),
      rong = 800 / p.muc.length;
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, p.muc.map((chu?: any, i?: any) => {
      const x = 140 + i * rong,
        cao = (i + 1) / p.muc.length * 450,
        hien = ep(t * p.muc.length - i);
      return /* @__PURE__ */react.createElement("g", {
        key: i,
        opacity: hien
      }, /* @__PURE__ */react.createElement("rect", {
        x: x + 8,
        y: 780 - cao,
        width: rong - 16,
        height: cao,
        rx: "12",
        fill: bang.toi,
        stroke: bang.nhan,
        strokeWidth: "5"
      }), /* @__PURE__ */react.createElement(Nhan, {
        x,
        y: 780 - cao - 90,
        w: rong,
        h: 70,
        co: 42,
        mau: bang.nhan
      }, i + 1), /* @__PURE__ */react.createElement(Nhan, {
        x: x + 5,
        y: 805,
        w: rong - 10,
        h: 110,
        co: p.muc.length >= 4 ? 21 : 26
      }, chu));
    }));
  },
  "chu-lon": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d),
      mau = p.mau === "nhan" ? bang.nhan : p.mau === "canh-bao" ? bang.canhBao : "white";
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement("circle", {
      cx: "540",
      cy: "480",
      r: 100 + 260 * t,
      fill: "none",
      stroke: bang.nhan,
      strokeWidth: "3",
      opacity: 1 - t * 0.8
    }), /* @__PURE__ */react.createElement("g", {
      opacity: t,
      transform: `translate(540 500) scale(${0.8 + 0.2 * t}) translate(-540 -500)`
    }, /* @__PURE__ */react.createElement(Nhan, {
      x: 140,
      y: 230,
      w: 800,
      h: 500,
      co: 70,
      mau
    }, p.chu)));
  },
  "bieu-tuong": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => /* @__PURE__ */react.createElement(net_2d_San, {
    bang,
    hatGiong
  }, /* @__PURE__ */react.createElement("g", {
    transform: `translate(540 460) scale(${2.2 * (0.8 + 0.2 * tien(f, d))})`,
    ...net(bang),
    strokeWidth: "6"
  }, HINH_NET[p.hinh]), /* @__PURE__ */react.createElement(Nhan, {
    y: 760,
    mau: bang.nhan
  }, p.nhan)),
  "dam-dong": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const cot = 10,
      hang = Math.ceil(p.tong / cot),
      t = tien(f, d);
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement(Nhan, {
      mau: bang.nhan
    }, p.nhan), Array.from({
      length: p.tong
    }, (_?: any, i?: any) => {
      const x = 230 + i % cot * 69,
        y = 280 + Math.floor(i / cot) * Math.min(90, 500 / Math.max(1, hang - 1));
      return /* @__PURE__ */react.createElement("g", {
        key: i,
        transform: `translate(${x} ${y})`,
        opacity: ep(t * 3 - i / p.tong),
        fill: i < p.noiBat ? bang.nhan : "white",
        fillOpacity: i < p.noiBat ? 1 : 0.28
      }, /* @__PURE__ */react.createElement("circle", {
        cy: "-10",
        r: "10"
      }), /* @__PURE__ */react.createElement("path", {
        d: "M-14 7Q0 -2 14 7L18 38H8V62H-8V38H-18Z"
      }));
    }));
  },
  "khinh-khi-cau": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = tien(f, d, 0.2),
      nang = p.buong ? t * 180 : 0;
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement(Nhan, {
      y: 820,
      h: 85,
      co: 34
    }, p.nhan), /* @__PURE__ */react.createElement("g", {
      transform: `translate(540 ${540 - nang})`
    }, /* @__PURE__ */react.createElement("ellipse", {
      cy: "-130",
      rx: "150",
      ry: "175",
      fill: bang.toi,
      stroke: bang.nhan,
      strokeWidth: "7"
    }), /* @__PURE__ */react.createElement("ellipse", {
      cy: "-130",
      rx: "65",
      ry: "175",
      ...net(bang),
      strokeWidth: "4"
    }), /* @__PURE__ */react.createElement("path", {
      d: "M-80 20L-65 110M80 20L65 110",
      ...net(bang),
      strokeWidth: "4"
    }), /* @__PURE__ */react.createElement("rect", {
      x: "-75",
      y: "110",
      width: "150",
      height: "85",
      rx: "12",
      fill: bang.toi,
      stroke: bang.nhan,
      strokeWidth: "6"
    }), Array.from({
      length: p.tai
    }, (_?: any, i?: any) => {
      const x = -115 + i * 230 / Math.max(1, p.tai - 1);
      return /* @__PURE__ */react.createElement("g", {
        key: i,
        transform: `translate(${x} ${150 + (p.buong ? t * (320 + i * 30) : 0)})`,
        opacity: p.buong ? 1 - t : 1
      }, /* @__PURE__ */react.createElement("path", {
        d: "M-15 -20H15L30 30Q0 50 -30 30Z",
        fill: bang.canhBao
      }), /* @__PURE__ */react.createElement("path", {
        d: "M-12 -20L0 -35 12 -20",
        ...net(bang),
        strokeWidth: "3"
      }));
    })));
  },
  "thap-rui-ro": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => /* @__PURE__ */react.createElement(net_2d_San, {
    bang,
    hatGiong
  }, /* @__PURE__ */react.createElement(Nhan, null, p.nhan), /* @__PURE__ */react.createElement("g", {
    transform: `rotate(${tien(f, d, 0.25) * 5} 540 790)`
  }, Array.from({
    length: p.tang
  }, (_?: any, i?: any) => {
    const y = 790 - (i + 1) * 60,
      yeu = i === p.yeu;
    return /* @__PURE__ */react.createElement("g", {
      key: i
    }, /* @__PURE__ */react.createElement("rect", {
      x: yeu ? 430 : 380,
      y,
      width: yeu ? 270 : 320,
      height: "48",
      rx: "7",
      fill: yeu ? bang.canhBao : bang.toi,
      stroke: yeu ? bang.canhBao : bang.nhan,
      strokeWidth: "5"
    }), yeu && /* @__PURE__ */react.createElement("path", {
      d: `M385 ${y + 24}H420`,
      stroke: bang.canhBao,
      strokeWidth: "5",
      strokeDasharray: "5 6"
    }));
  }))),
  domino: ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const t = ep(f / Math.max(1, d) * 1.6),
      rong = 720 / (p.so - 1);
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, Array.from({
      length: p.so
    }, (_?: any, i?: any) => {
      const goc = (0, esm.interpolate)(ep(t * (p.so + 1) - i), [0, 1], [0, 65]);
      return /* @__PURE__ */react.createElement("g", {
        key: i,
        transform: `translate(${150 + i * rong} 730) rotate(${goc})`
      }, /* @__PURE__ */react.createElement("rect", {
        x: "-17",
        y: "-170",
        width: "34",
        height: "170",
        rx: "7",
        fill: i === p.so - 1 ? bang.nhan : bang.toi,
        stroke: bang.nhan,
        strokeWidth: "5"
      }), /* @__PURE__ */react.createElement("circle", {
        cy: "-125",
        r: "5",
        fill: bang.nhan
      }), /* @__PURE__ */react.createElement("circle", {
        cy: "-45",
        r: "5",
        fill: bang.nhan
      }));
    }), /* @__PURE__ */react.createElement(Nhan, {
      x: 100,
      y: 805,
      w: 400,
      co: 30
    }, p.nhanDau), /* @__PURE__ */react.createElement(Nhan, {
      x: 580,
      y: 805,
      w: 400,
      co: 30
    }, p.nhanCuoi));
  },
  "binh-tich-luy": ({
    p,
    f,
    d,
    bang,
    hatGiong
  }: any) => {
    const muc = p.muc * tien(f, d),
      y = 790 - 460 * muc,
      nguong = 790 - 460 * p.nguong;
    return /* @__PURE__ */react.createElement(net_2d_San, {
      bang,
      hatGiong
    }, /* @__PURE__ */react.createElement(Nhan, null, p.nhan), /* @__PURE__ */react.createElement("rect", {
      x: "365",
      y,
      width: "350",
      height: 790 - y,
      rx: "12",
      fill: bang.nhan,
      fillOpacity: ".7"
    }), /* @__PURE__ */react.createElement("path", {
      d: "M360 290V800H720V290",
      ...net(bang),
      strokeWidth: "10"
    }), /* @__PURE__ */react.createElement("path", {
      d: `M330 ${nguong}H750`,
      stroke: muc >= p.nguong ? bang.nhan : "white",
      strokeWidth: "5",
      strokeDasharray: "12 10"
    }), Array.from({
      length: 3
    }, (_?: any, i?: any) => /* @__PURE__ */react.createElement("circle", {
      key: i,
      cx: 490 + i * 50,
      cy: 260 + (f * 4 + i * 90) % 200,
      r: "10",
      fill: bang.nhan,
      opacity: tien(f, d) < 0.99 ? 0.9 : 0
    })));
  }
};
