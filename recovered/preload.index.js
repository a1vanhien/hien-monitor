"use strict";
const o = require("electron"),
  a = {
    danhSach: () => o.ipcRenderer.invoke("ho-tro:danh-sach"),
    moThuMuc: (e) => o.ipcRenderer.invoke("ho-tro:mo-thu-muc", e),
    baoLoi: (e) => o.ipcRenderer.send("ho-tro:loi-renderer", e),
    onCanHuongDan: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("ho-tro:can-huong-dan", r),
        () => o.ipcRenderer.removeListener("ho-tro:can-huong-dan", r)
      );
    },
  },
  p = {
    hoTro: a,
    motionAudio: (e, r) => o.ipcRenderer.invoke("motion:audio", e, r),
    motionDungAudio: (e) => o.ipcRenderer.invoke("motion:audio-dung", e),
    onMotionAudioProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("motion:audio-progress", r),
        () => {
          o.ipcRenderer.removeListener("motion:audio-progress", r);
        }
      );
    },
    motionNenCanh: (e, r) => o.ipcRenderer.invoke("motion:nen-canh", e, r),
    motionXuatCanh: (e, r, n, i) => o.ipcRenderer.invoke("motion:xuat-canh", e, r, n, i),
    motionGoiYMauVideo: (e, r, n) => o.ipcRenderer.invoke("motion:goi-y-mau-video", e, r, n),
    motionMauRieng: () => o.ipcRenderer.invoke("motion:mau-rieng"),
    motionLuuMauRieng: (e, r, n) => o.ipcRenderer.invoke("motion:luu-mau-rieng", e, r, n),
    motionXemMauRieng: (e) => o.ipcRenderer.invoke("motion:xem-mau-rieng", e),
    motionDungXemMauRieng: () => o.ipcRenderer.invoke("motion:dung-xem-mau-rieng"),
    motionMauChu: () => o.ipcRenderer.invoke("motion:mau-chu"),
    motionThuVienCanh: () => o.ipcRenderer.invoke("motion:thu-vien-canh"),
    motionXemMauCanh: (e, r) => o.ipcRenderer.invoke("motion:xem-mau-canh", e, r),
    motionDungXemMau: () => o.ipcRenderer.invoke("motion:dung-xem-mau"),
    motionKhoRieng: () => o.ipcRenderer.invoke("motion:kho-rieng"),
    motionDuyetCanhRieng: (e, r) => o.ipcRenderer.invoke("motion:duyet-canh-rieng", e, r),
    motionXemCanhRieng: (e) => o.ipcRenderer.invoke("motion:xem-canh-rieng", e),
    runMotion: (e, r, n, i, t) => o.ipcRenderer.invoke("motion:run", e, r, n, i, t),
    runMotionMany: (e, r) => o.ipcRenderer.invoke("motion:run-many", e, r),
    motionParts: (e, r) => o.ipcRenderer.invoke("motion:parts", e, r),
    motionFailedParts: (e, r) => o.ipcRenderer.invoke("motion:failed-parts", e, r),
    motionNhapHangLoat: (e, r, n) => o.ipcRenderer.invoke("motion:nhap-hang-loat", e, r, n),
    login: () => o.ipcRenderer.invoke("auth:login"),
    logout: () => o.ipcRenderer.invoke("auth:logout"),
    getStatus: () => o.ipcRenderer.invoke("auth:status"),
    onAuthUpdated: (e) => {
      o.ipcRenderer.on("auth:updated", (r, n) => e(n));
    },
    layThuMauMotion: () => o.ipcRenderer.invoke("app:thu-mau-motion"),
    getAppInfo: () => o.ipcRenderer.invoke("app:info"),
    onXinThoat: (e) => {
      const r = (n, i) => e(i);
      return (o.ipcRenderer.on("app:xin-thoat", r), () => o.ipcRenderer.removeListener("app:xin-thoat", r));
    },
    thoatDaHienModal: () => o.ipcRenderer.send("app:thoat-dang-hoi"),
    thoatTraLoi: (e) => o.ipcRenderer.send("app:thoat-tra-loi", e),
    getPower: () => o.ipcRenderer.invoke("power:get"),
    setPower: (e) => o.ipcRenderer.invoke("power:set", e),
    getNgheBang: () => o.ipcRenderer.invoke("nghe-bang:get"),
    setNgheBang: (e) => o.ipcRenderer.invoke("nghe-bang:set", e),
    getDataDir: () => o.ipcRenderer.invoke("paths:get"),
    chooseDataDir: () => o.ipcRenderer.invoke("paths:choose"),
    resetDataDir: () => o.ipcRenderer.invoke("paths:reset"),
    openDataDir: (e) => o.ipcRenderer.invoke("paths:open", e ?? "current"),
    chromeState: () => o.ipcRenderer.invoke("chrome:state"),
    chromeAdd: (e) => o.ipcRenderer.invoke("chrome:add", e),
    chromeRename: (e, r) => o.ipcRenderer.invoke("chrome:rename", e, r),
    chromeRemove: (e) => o.ipcRenderer.invoke("chrome:remove", e),
    chromeOpen: (e) => o.ipcRenderer.invoke("chrome:open", e),
    chromeQuit: (e) => o.ipcRenderer.invoke("chrome:quit", e),
    chromeHealth: (e) => o.ipcRenderer.invoke("chrome:health", e),
    listModels: () => o.ipcRenderer.invoke("models:list"),
    downloadModel: (e) => o.ipcRenderer.invoke("models:download", e),
    cancelModelDownload: () => o.ipcRenderer.invoke("models:cancel"),
    useModel: (e) => o.ipcRenderer.invoke("models:use", e),
    deleteModel: (e) => o.ipcRenderer.invoke("models:delete", e),
    xoaAiStatus: (e) => o.ipcRenderer.invoke("models:xoaai-status", e),
    xoaAiDownload: (e) => o.ipcRenderer.invoke("models:xoaai-download", e),
    xoaAiCancel: (e) => o.ipcRenderer.invoke("models:xoaai-cancel", e),
    xoaAiDelete: (e) => o.ipcRenderer.invoke("models:xoaai-delete", e),
    onXoaAiProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("models:xoaai-progress", r),
        () => o.ipcRenderer.removeListener("models:xoaai-progress", r)
      );
    },
    tachGiongStatus: () => o.ipcRenderer.invoke("models:tachgiong-status"),
    tachGiongDownload: () => o.ipcRenderer.invoke("models:tachgiong-download"),
    tachGiongCancel: () => o.ipcRenderer.invoke("models:tachgiong-cancel"),
    tachGiongDelete: () => o.ipcRenderer.invoke("models:tachgiong-delete"),
    onTachGiongProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("models:tachgiong-progress", r),
        () => o.ipcRenderer.removeListener("models:tachgiong-progress", r)
      );
    },
    onModelProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("models:progress", r),
        () => o.ipcRenderer.removeListener("models:progress", r)
      );
    },
    speakerModelStatus: () => o.ipcRenderer.invoke("speaker-model:status"),
    speakerModelDownload: () => o.ipcRenderer.invoke("speaker-model:download"),
    speakerModelCancel: () => o.ipcRenderer.invoke("speaker-model:cancel"),
    speakerModelRemove: () => o.ipcRenderer.invoke("speaker-model:remove"),
    onSpeakerModelProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("speaker-model:progress", r),
        () => o.ipcRenderer.removeListener("speaker-model:progress", r)
      );
    },
    stStatus: () => o.ipcRenderer.invoke("voices:st-status"),
    stDownload: () => o.ipcRenderer.invoke("voices:st-download"),
    stCancel: () => o.ipcRenderer.invoke("voices:st-cancel"),
    stRemove: () => o.ipcRenderer.invoke("voices:st-remove"),
    onStProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("voices:st-progress", r),
        () => o.ipcRenderer.removeListener("voices:st-progress", r)
      );
    },
    mhStatus: () => o.ipcRenderer.invoke("voices:mh-status"),
    mhDownload: (e) => o.ipcRenderer.invoke("voices:mh-download", e),
    mhCancel: () => o.ipcRenderer.invoke("voices:mh-cancel"),
    mhRemove: (e) => o.ipcRenderer.invoke("voices:mh-remove", e),
    onMhProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("voices:mh-progress", r),
        () => o.ipcRenderer.removeListener("voices:mh-progress", r)
      );
    },
    testVoice: (e, r, n) => o.ipcRenderer.invoke("voices:test", e, r, n),
    pickVideoFile: () => o.ipcRenderer.invoke("dialog:pickVideo"),
    pickVideoFiles: () => o.ipcRenderer.invoke("dialog:pickVideos"),
    pickImageFile: () => o.ipcRenderer.invoke("dialog:pickImage"),
    pickAudioFile: () => o.ipcRenderer.invoke("dialog:pickAudio"),
    recentLogos: () => o.ipcRenderer.invoke("logos:recent"),
    rememberLogo: (e) => o.ipcRenderer.invoke("logos:remember", e),
    forgetLogo: (e) => o.ipcRenderer.invoke("logos:forget", e),
    openPath: (e) => o.ipcRenderer.invoke("shell:openPath", e),
    showItem: (e) => o.ipcRenderer.invoke("shell:showItem", e),
    tempInfo: (e) => o.ipcRenderer.invoke("files:tempInfo", e),
    cleanTemp: (e) => o.ipcRenderer.invoke("files:cleanTemp", e),
    openExternal: (e) => o.ipcRenderer.invoke("shell:openExternal", e),
    getNews: (e) => o.ipcRenderer.invoke("news:list", e),
    checkUpdate: () => o.ipcRenderer.invoke("update:check"),
    videoToolkit: () => o.ipcRenderer.invoke("video:toolkit"),
    inspectVideo: (e) => o.ipcRenderer.invoke("video:inspect", e),
    nenXuatLai: (e, r, n, i) => o.ipcRenderer.invoke("video:nen-xuat-lai", e, r, n, i),
    xemChe: (e) => o.ipcRenderer.invoke("video:xem-che", e),
    transcribeVideo: (e, r, n) => o.ipcRenderer.invoke("video:transcribe", e, r, n),
    onTranscribeProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("video:transcribe-progress", r),
        () => o.ipcRenderer.removeListener("video:transcribe-progress", r)
      );
    },
    runVideo: (e, r, n, i, t, d, c) => o.ipcRenderer.invoke("video:run", e, r, n, i, t, d, c),
    reexportVideo: (e, r, n, i, t, d, c, s) => o.ipcRenderer.invoke("video:reexport", e, r, n, i, t, d, c, s),
    cancelVideo: (e) => o.ipcRenderer.invoke("video:cancel", e),
    resumeInfo: (e, r) => o.ipcRenderer.invoke("video:resume-info", e, r),
    remakeMeta: (e, r) => o.ipcRenderer.invoke("video:remake-meta", e, r),
    readReview: (e, r) => o.ipcRenderer.invoke("video:read-review", e, r),
    writeScript: (e, r, n) => o.ipcRenderer.invoke("video:write-script", e, r, n),
    ngheThuCau: (e, r, n, i, t) => o.ipcRenderer.invoke("video:nghe-thu-cau", e, r, n, i, t),
    readCast: (e) => o.ipcRenderer.invoke("video:read-cast", e),
    writeCast: (e, r, n) => o.ipcRenderer.invoke("video:write-cast", e, r, n),
    readRecap: (e) => o.ipcRenderer.invoke("video:read-recap", e),
    writeRecap: (e, r) => o.ipcRenderer.invoke("video:write-recap", e, r),
    recapTxt: (e, r) => o.ipcRenderer.invoke("video:recap-txt", e, r),
    importRecapTxt: (e) => o.ipcRenderer.invoke("video:import-recap-txt", e),
    srtFile: (e, r, n) => o.ipcRenderer.invoke("video:srt-file", e, r, n),
    splitSrt: (e, r, n) => o.ipcRenderer.invoke("video:split-srt", e, r, n),
    importSrt: (e, r) => o.ipcRenderer.invoke("video:import-srt", e, r),
    applySrt: (e, r, n) => o.ipcRenderer.invoke("video:apply-srt", e, r, n),
    onRunProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("video:run-progress", r),
        () => o.ipcRenderer.removeListener("video:run-progress", r)
      );
    },
    dlToolkit: () => o.ipcRenderer.invoke("dl:toolkit"),
    dlInstallTool: () => o.ipcRenderer.invoke("dl:install-tool"),
    dlUpdateTool: () => o.ipcRenderer.invoke("dl:update-tool"),
    dlFetch: (e) => o.ipcRenderer.invoke("dl:fetch", e),
    dlCancel: () => o.ipcRenderer.invoke("dl:cancel"),
    dlDir: () => o.ipcRenderer.invoke("dl:dir"),
    dlChooseDir: () => o.ipcRenderer.invoke("dl:choose-dir"),
    dlResetDir: () => o.ipcRenderer.invoke("dl:reset-dir"),
    dlOpenFolder: () => o.ipcRenderer.invoke("dl:open-folder"),
    onDlProgress: (e) => {
      const r = (n, i) => e(i);
      return (o.ipcRenderer.on("dl:progress", r), () => o.ipcRenderer.removeListener("dl:progress", r));
    },
    onDlToolProgress: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("dl:tool-progress", r),
        () => o.ipcRenderer.removeListener("dl:tool-progress", r)
      );
    },
    acDocCu: (e) => o.ipcRenderer.invoke("autocut:doc-cu", e),
    acLuu: (e) => o.ipcRenderer.invoke("autocut:luu", e),
    acTim: (e, r, n, i) => o.ipcRenderer.invoke("autocut:tim", e, r, n, i),
    acXuat: (e, r) => o.ipcRenderer.invoke("autocut:xuat", e, r),
    acDung: (e) => o.ipcRenderer.invoke("autocut:dung", e),
    onAcTienDo: (e) => {
      const r = (n, i) => e(i);
      return (
        o.ipcRenderer.on("autocut:tien-do", r),
        () => o.ipcRenderer.removeListener("autocut:tien-do", r)
      );
    },
    motionXemNhanVatThuVien: (e, r, n) => o.ipcRenderer.invoke("motion:xem-nhan-vat-thu-vien", e, r, n),
    projectsList: () => o.ipcRenderer.invoke("projects:list"),
    projectGet: (e) => o.ipcRenderer.invoke("projects:get", e),
    projectCreate: (e, r, n, i, t, d) => o.ipcRenderer.invoke("projects:create", e, r, n, i, t, d),
    projectUpdate: (e, r) => o.ipcRenderer.invoke("projects:update", e, r),
    projectDelete: (e, r) => o.ipcRenderer.invoke("projects:delete", e, r),
    videosList: (e) => o.ipcRenderer.invoke("videos:list", e),
    videoGet: (e) => o.ipcRenderer.invoke("videos:get", e),
    historyForVideo: (e) => o.ipcRenderer.invoke("history:forVideo", e),
    historyList: (e) => o.ipcRenderer.invoke("history:list", e),
    historyStats: (e) => o.ipcRenderer.invoke("history:stats", e),
    historyGet: (e) => o.ipcRenderer.invoke("history:get", e),
    historyFiles: (e) => o.ipcRenderer.invoke("history:files", e),
    historyMeta: (e) => o.ipcRenderer.invoke("history:meta", e),
    historyDelete: (e, r) => o.ipcRenderer.invoke("history:delete", e, r),
    videoCreate: (e, r, n) => o.ipcRenderer.invoke("videos:create", e, r, n),
    videoUpdate: (e, r) => o.ipcRenderer.invoke("videos:update", e, r),
    videoDelete: (e, r) => o.ipcRenderer.invoke("videos:delete", e, r),
  };
if (process.contextIsolated)
  try {
    o.contextBridge.exposeInMainWorld("api", p);
  } catch (e) {
    console.error(e);
  }
else window.api = p;
