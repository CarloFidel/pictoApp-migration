import { create } from "zustand";

type GlobalScreenType = "profile" | "article" | "schedule" | null;

interface ScreenGlobal {
  screen: GlobalScreenType;
  setScreenState: (screen: GlobalScreenType) => void;
}

export const useScreenGlobal = create<ScreenGlobal>((set) => ({
  screen: null,
  setScreenState: (screen) => set({ screen }),
}));