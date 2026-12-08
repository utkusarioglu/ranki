import { create } from "zustand";
import type { AppStore } from "./app.store.types.mts";

export const useAppStore = create<AppStore>((set) => ({
  all: null,
  setAll: (all) => set((curr) => ({ ...curr, all })),

  report: null,
  setReport: (report) => set((curr) => ({ ...curr, report })),
}));
