import { create } from "zustand";

type GlobalModeType = "playMode" | "editMode" | "startMode";

interface ModeGlobal {
    mode: GlobalModeType;
    setModeState: (mode: GlobalModeType) => void;
}

export const useModeGlobal = create<ModeGlobal>((set) => ({
    mode: "startMode",
    setModeState: (mode) => set({ mode }),
}));