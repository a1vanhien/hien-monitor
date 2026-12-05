const MEDIA_SCHEME = "app-media";
function isLicensedTier(tier?: any) {
  return tier === "BASIC" || tier === "PRO";
}
function tierLabelVi(tier?: any) {
  if (tier === "PRO") return "Pro";
  if (tier === "BASIC") return "C\u01A1 b\u1EA3n";
  return "Ch\u01B0a c\xF3 g\xF3i";
}
const STT_MODEL_MAC_DINH = "base";
const FIX_VCREDIST = {
  label: "\u2B07 T\u1EA3i b\u1ED9 Visual C++ (Microsoft)",
  url: "https://aka.ms/vs/17/release/vc_redist.x64.exe"
};
const E_FIX_VCREDIST = "[E_FIX_VCREDIST]";
const E_REVIEW = "E_REVIEW";
const DL_HOSTS = ["bilibili.com", "b23.tv"];
function chromiumKhongPhatDuoc(codec?: any) {
  const c = (codec || "").toLowerCase();
  return c === "hevc" || c === "h265" || c === "hev1" || c === "hvc1";
}
const laXoaAi = (k?: any) => k === "xoaai" || k === "xoaailama";
const modelCuaKieuChe = (k?: any) => k === "xoaai" ? "migan" : k === "xoaailama" ? "lama" : null;
const W_NO_META = "Ch\u01B0a t\u1EA1o \u0111\u01B0\u1EE3c n\u1ED9i dung \u0111\u0103ng b\xE0i";
const W_STT_LOOP = "M\xE1y nghe b\u1ECB treo l\u1EB7p";
const DEFAULT_SETTINGS = {
  defaultMode: "dich",
  defaultTargetLang: "vi",
  defaultSourceLang: "auto",
  defaultTranslateEngine: "aistudio",
  defaultVoice: {
    engine: "capcut",
    voice: "",
    rate: 1,
    pitch: 0
  },
  defaultDubSync: "auto",
  defaultTargetHeight: 1080,
  defaultAspect: "",
  defaultAutoRun: false,
  defaultPlatforms: [],
  sttModel: "medium",
  sttDevice: "auto",
  outputDir: "",
  theme: "dark"
};
