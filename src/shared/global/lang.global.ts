import { IncludesLangType } from "@/config/lang/interface/includesLang.interface";
import { create } from "zustand";

interface LangGlobal {
  lang: IncludesLangType;
  setLang: (lang: IncludesLangType) => void;
}

export const languageGlobal = create<LangGlobal>((set) => ({
  lang: "en",
  setLang: (lang) => set({ lang }),
}));