export function trackThuVien(model?: any, tracks?: any, names?: any) {
  return tracks.filter((t?: any) => {
    const bone = t.name.slice(0, t.name.lastIndexOf("."));
    if (names.has(bone)) return true;
    if (model === "human-zombie" && /^(middle|pinky|ring)_0[1-4](_leaf)?_[lr]$/.test(bone)) return false;
    throw new Error("Chuy\u1EC3n \u0111\u1ED9ng kh\xF4ng kh\u1EDBp x\u01B0\u01A1ng c\u1EE7a nh\xE2n v\u1EADt " + model + ": " + bone);
  });
}
