const Khung = (0, react.createContext)(khungMotion("9:16"));
const useKhungMotion = () => (0, react.useContext)(Khung);
function KhungHinhMotion({
  children
}: any) {
  const {
    width,
    height
  }: any = (0, esm.useVideoConfig)();
  return (0, react.createElement)(Khung.Provider, {
    value: khungMotion(width > height ? "16:9" : "9:16")
  }, children);
}
