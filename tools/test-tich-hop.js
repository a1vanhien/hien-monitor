/**
 * Kiem tra app.asar da chua dung cac sua doi:
 *   1. Module tu-sua-bien-chua-khai-bao.js co nam trong asar.
 *   2. main/index.js require module do va goi suaBienChuaKhaiBao.
 *   3. Prompt da co quy tac "chi tra ve JSON" va "khai bao bien".
 *   4. goiYSuaLoi da co quy tac ReferenceError.
 */
const asar = require("@electron/asar");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const ASAR = path.join(ROOT, "app", "resources", "app.asar");

function doc(rel) {
  for (const r of [rel, "\\" + rel, rel.replace(/\//g, "\\")]) {
    try {
      return asar.extractFile(ASAR, r).toString("utf8");
    } catch {}
  }
  return null;
}

let ok = true;
function kiem(ten, dieukien) {
  console.log((dieukien ? "  OK " : "  XX ") + ten);
  if (!dieukien) ok = false;
}

console.log("=== Module tu sua ===");
const moduleBien = doc("out/main/tu-sua-bien-chua-khai-bao.js");
kiem("tu-sua-bien-chua-khai-bao.js co trong asar", moduleBien !== null);
kiem("module xuat suaBienChuaKhaiBao", (moduleBien || "").includes("suaBienChuaKhaiBao"));

console.log("\n=== main/index.js ===");
const main = doc("out/main/index.js") || "";
kiem("require module tu sua bien", main.includes('require("./tu-sua-bien-chua-khai-bao.js")'));
kiem("goi suaBienChuaKhaiBao trong vong lap sua", main.includes("suaBienChuaKhaiBao(_)"));
kiem("prompt co quy tac CHI TRA VE JSON", main.includes("CHI TRA VE JSON: khong them bo dan doc"));
kiem("prompt co quy tac bien phai khai bao", main.includes("Moi bien dung trong ham phai duoc khai bao day du"));
kiem("goiYSuaLoi co quy tac ReferenceError", main.includes("ReferenceError|is not defined"));

console.log("\n=== chunk three.core (huong dan code) ===");
const chunk = doc("out/main/chunks/three.core-DPVtk_x9.js") || "";
kiem("chunk co quy tac dau ra JSON", chunk.includes("QUY TAC DAU RA: chi tra ve MOT khoi JSON hop le"));
kiem("chunk co quy tac bien", chunk.includes("QUY TAC BIEN: moi bien dung trong ham"));

console.log("\n=== Module chay duoc ===");
try {
  // Node khong require truc tiep tu asar — dung ban recovered (cung noi dung
  // da duoc dung de pack).
  const mod = require(path.join(ROOT, "recovered", "tu-sua-bien-chua-khai-bao.js"));
  const code = `function taoCanh({t,k}){const vat=[];const B=(id,w,h,d,x,y,z,m,r='chinh')=>vat.push({id,hinh:'box',thamSo:[w,h,d],viTri:[x,y,z],goc:[0,0,0],tiLe:[1,1,1],mo:1,vaiTro:r});const S=(id,a,x,y,z,m)=>vat.push({id,hinh:'sphere',thamSo:[a],viTri:[x,y,z],goc:[0,0,0],tiLe:[1,1,1],mo:1,vaiTro:r});S('a',.2,0,0,0,'#fff');return {vat};}`;
  const pc = { canh: [{ cau: [3], maNguon: code }] };
  const kq = mod.suaBienChuaKhaiBao(pc);
  kiem("suaBienChuaKhaiBao sua duoc bien 'r'", kq.daSua > 0);
  const f = new Function(pc.canh[0].maNguon + "; return taoCanh({t:0,k:0});");
  f();
  kiem("code sau khi sua chay duoc", true);
} catch (e) {
  kiem("module chay duoc: " + e.message, false);
}

console.log(ok ? "\nTAT CA KIEM TRA DAT." : "\nCO KIEM TRA KHONG DAT.");
if (!ok) process.exitCode = 1;
