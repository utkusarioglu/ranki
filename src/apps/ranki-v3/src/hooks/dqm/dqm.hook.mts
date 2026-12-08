import { renderDqm } from "./vendor/render-dqm.mjs";
import { useAppStore } from "_/store/app/app.store.mjs";
import type { RankiFace } from "_wc/ranki-face.wc.mjs";
import { useLayoutEffect, useRef } from "react";

export function useDqm() {
  const refs = useRef(new Map<string, RankiFace>());
  const state = useAppStore((s) => s.all?.challenge || null);
  const setReport = useAppStore((s) => s.setReport);

  const registerRef = (id: string) => (element: RankiFace | null) => {
    if (element) {
      refs.current.set(id, element);
    } else {
      refs.current.delete(id);
    }
  };

  useLayoutEffect(() => {
    if (!state) return;
    const theaters = Object.fromEntries(
      state.dqm.inputs.map(({ theater }) => [
        theater,
        () => refs.current!.get(theater)?.getContentElement()!,
      ]),
    );
    renderDqm(state.dqm, { theaters }).then((report) => setReport(report));
  }, [state?.dqm.inputs]);

  return { registerRef, dqmInputs: state?.dqm.inputs || [] };
}
