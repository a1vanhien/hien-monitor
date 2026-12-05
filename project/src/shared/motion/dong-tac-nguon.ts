export const DOAN_DONG_TAC = {
  "dung-thu-gian": "Idle",
  "di-bo": "Walk",
  chay: "Run",
  "vui-mung": "Victory"
};
const VAT_CO_DONG_TAC = ["BaseCharacter", "BlueSoldier_Female", "BlueSoldier_Male", "Casual_Bald", "Casual2_Female", "Casual2_Male", "Casual3_Female", "Casual3_Male", "Casual_Female", "Casual_Male", "Chef_Female", "Chef_Hat", "Chef_Male", "Cow", "Cowboy_Female", "Cowboy_Hair", "Cowboy_Male", "Doctor_Female_Old", "Doctor_Female_Young", "Doctor_Male_Old", "Doctor_Male_Young", "Elf", "Goblin_Female", "Goblin_Male", "Kimono_Female", "Kimono_Male", "Knight_Golden_Female", "Knight_Golden_Male", "Knight_Male", "Ninja_Female", "Ninja_Male", "Ninja_Male_Hair", "Ninja_Sand", "Ninja_Sand_Female", "OldClassy_Female", "OldClassy_Male", "Pirate_Female", "Pirate_Male", "Pug", "Soldier_Female", "Soldier_Male", "Suit_Female", "Suit_Male", "VikingHelmet", "Viking_Female", "Viking_Male", "Witch", "Wizard", "Worker_Female", "Worker_Male"];
function dongTacHoTro(tep?: any) {
  const ten = VAT_CO_DONG_TAC.find((ten2?: any) => tep.endsWith(`quaternius-ultimatedanimatedcharacter/${ten2}.glb`));
  if (!ten) return [];
  return Object.keys(DOAN_DONG_TAC).filter((k?: any) => !(ten === "BaseCharacter" && k === "vui-mung") && !(ten === "Casual_Bald" && k === "chay"));
}
export function docDongTacNguon(v?: any, tep?: any) {
  if (v === void 0) return void 0;
  if (!dongTacHoTro(tep).includes(v)) throw new Error("\u0110\u1ED9ng t\xE1c kh\xF4ng c\xF3 s\u1EB5n cho v\u1EADt \u0111\xE3 ch\u1ECDn.");
  return v;
}
