import { khungMotion } from "../../shared/motion/ti-le-khung";
import { createContext, createElement, useContext } from "react";
import { useVideoConfig } from "remotion";
const Khung = createContext(khungMotion("9:16"));
export const useKhungMotion = () => useContext(Khung);
export function KhungHinhMotion({
  children
}: any) {
  const {
    width,
    height
  }: any = useVideoConfig();
  return createElement(Khung.Provider, {
    value: khungMotion(width > height ? "16:9" : "9:16")
  }, children);
}
