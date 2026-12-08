import type { RankiState } from "_config/config.types.mjs";

export type AppStore = AppStoreState & AppStoreMethods;

export interface AppStoreState {
  all: RankiState | null;
  report: any;
}

export interface AppStoreMethods {
  setAll: (s: AppStoreState["all"]) => void;
  setReport: (r: AppStoreState["report"]) => void;
}
