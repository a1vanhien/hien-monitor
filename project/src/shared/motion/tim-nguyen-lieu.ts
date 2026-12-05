const CAC_CACH_TIM_VAT = [{
  ma: "kho-canh",
  ten: "Ch\u1ECDn c\u1EA3nh c\xF3 s\u1EB5n"
}, {
  ma: "ten-nguon",
  ten: "Th\u1EED: t\xECm theo t\xEAn ngu\u1ED3n"
}, {
  ma: "tu-khoa",
  ten: "Th\u1EED: t\xECm t\u1EEB kh\xF3a Vi\u1EC7t\u2013Anh"
}, {
  ma: "ai-goi-y",
  ten: "Th\u1EED: AI g\u1EE3i \xFD r\u1ED3i t\xECm"
}, {
  ma: "ai-dan-canh",
  ten: "AI d\xE0n c\u1EA3nh"
}, {
  ma: "ai-gop",
  ten: "Th\u1EED: AI ch\u1ECDn v\xE0 d\xE0n c\u1EA3nh c\xF9ng l\u01B0\u1EE3t"
}, {
  ma: "ai-toan-bai",
  ten: "Th\u1EED: AI l\xEAn k\u1EBF ho\u1EA1ch to\xE0n b\xE0i"
}, {
  ma: "ai-ghep-vat",
  ten: "Th\u1EED: AI vi\u1EBFt c\u1EA5u tr\xFAc gh\xE9p v\u1EADt"
}, {
  ma: "ai-ghep-dong",
  ten: "Th\u1EED: AI gh\xE9p v\u1EADt c\xF3 \u0111\u1ED9ng t\xE1c"
}, {
  ma: "ai-dien-bien",
  ten: "Th\u1EED: AI t\u1EA1o di\u1EC5n bi\u1EBFn trong c\u1EA3nh"
}, {
  ma: "ai-mach-truyen",
  ten: "Th\u1EED: AI d\u1EF1ng m\u1EA1ch chuy\u1EC7n"
}];
const laCachThuMoi = (v?: any) => ["ai-gop", "ai-toan-bai", "ai-ghep-vat", "ai-ghep-dong", "ai-dien-bien", "ai-mach-truyen"].includes(v);
const API_VAT_KHO = 1;
const cachTimVatCua = (v?: any) => {
  var _a;
  return ((_a = CAC_CACH_TIM_VAT.find((x?: any) => x.ma === v)) == null ? void 0 : _a.ma) ?? "kho-canh";
};
function kiemCachTimVat(v?: any) {
  if (v === void 0) return "kho-canh";
  if (!CAC_CACH_TIM_VAT.some((x?: any) => x.ma === v)) throw new Error("C\xE1ch t\xECm nguy\xEAn li\u1EC7u kh\xF4ng h\u1EE3p l\u1EC7. Ch\u1ECDn l\u1EA1i r\u1ED3i th\u1EED l\u1EA1i.");
  return v;
}
const tepHopLe = (v?: any) => typeof v === "string" && /^[\w./ -]+$/.test(v) && !v.startsWith("/") && !v.split("/").some((x?: any) => x === ".." || x === "." || !x);
export function docVatKho(v?: any) {
  var _a;
  const o = v;
  const kiemTep = (x?: any) => !!x && tepHopLe(x.tep) && typeof x.sha256 === "string" && /^[a-f0-9]{64}$/.test(x.sha256);
  if (!o || o.api !== void 0 && o.api !== API_VAT_KHO || !kiemTep(o) || typeof o.id !== "string" || o.id.length > 240 || !((_a = o.tep) == null ? void 0 : _a.endsWith(".glb")) || !Array.isArray(o.tepPhu) || o.tepPhu.length > 32 || !o.tepPhu.every(kiemTep)) throw new Error("V\u1EADt trong b\u1EA3n ph\xE2n c\u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7. T\u1EA1o l\u1EA1i ph\xE2n c\u1EA3nh t\u1EEB kho.");
  return {
    api: API_VAT_KHO,
    id: o.id,
    tep: o.tep,
    sha256: o.sha256,
    tepPhu: o.tepPhu.map((x?: any) => ({
      tep: x.tep,
      sha256: x.sha256
    }))
  };
}
