/**
 * Test suaBienChuaKhaiBao voi chinh code AI that su gay loi.
 */
const { suaBienChuaKhaiBao } = require("../recovered/tu-sua-bien-chua-khai-bao.js");

// Code that su cua AI (canh 3) — ham S dung bien `r` chua khai bao.
const codeThat = `function taoCanh({frame,fps,duration,t,k}){const vat=[];const M=m=>({mau:m,nham:.85,kimLoai:0,van:'tron'});const B=(id,w,h,d,x,y,z,m,r='chinh')=>vat.push({id,hinh:'box',thamSo:[w,h,d],vatLieu:M(m),viTri:[x,y,z],goc:[0,0,0],tiLe:[1,1,1],mo:1,vaiTro:r});const S=(id,a,x,y,z,m)=>vat.push({id,hinh:'sphere',thamSo:[a],vatLieu:M(m),viTri:[x,y,z],goc:[0,0,0],tiLe:[1,1,1],mo:1,vaiTro:r});B('nen-tuong',8,5,.06,0,2.5,-1,'#E9DDCB','trang-tri');S('avatar',.22,-2.4,3.05,-.3,'#3686B8');return {vat,mayQuay:{viTri:[0,2.25,8],nhin:[0,2.25,0]}}}`;

console.log("=== TRUOC khi sua ===");
const loi = (() => {
  try {
    // eslint-disable-next-line no-new-func
    new Function(codeThat + "; return taoCanh({t:0,fps:30,duration:1,k:0,frame:0});")();
    return "KHONG LOI (không mong đợi)";
  } catch (e) {
    return e.name + ": " + e.message;
  }
})();
console.log(loi);

const phanCanh = { canh: [{ cau: [3], maNguon: codeThat }] };
const kq = suaBienChuaKhaiBao(phanCanh);
console.log("\n=== KET QUA TU SUA ===");
console.log("daSua:", kq.daSua);
console.log("chiTiet:", kq.chiTiet.join(" | "));

console.log("\n=== SAU khi sua ===");
console.log(phanCanh.canh[0].maNguon.slice(0, 900));

const loi2 = (() => {
  try {
    const f = new Function(
      phanCanh.canh[0].maNguon +
        "; return taoCanh({t:0,fps:30,duration:1,k:0,frame:0});",
    );
    const ketQua = f();
    console.log("CHAY THANH CONG. So vat:", ketQua.vat.length);
    console.log("Vai tro vat dau:", ketQua.vat.map((v) => v.vaiTro).join(","));
    return null;
  } catch (e) {
    return e.name + ": " + e.message;
  }
})();
if (loi2) {
  console.log("VAN LOI:", loi2);
  process.exitCode = 1;
} else {
  console.log("\n=== OK: loi da duoc sua ===");
}
