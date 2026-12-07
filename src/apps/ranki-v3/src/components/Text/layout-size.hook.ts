import { useState, useRef, useLayoutEffect } from "react";

export interface UseLeafLayoutSizeParams {
  report: boolean;
  reportRect: (r: DOMRect) => void;
}

export function useLeafLayoutSize({
  report,
  reportRect,
}: UseLeafLayoutSizeParams) {
  const [rect, setRect] = useState<DOMRect>();
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!ref) return;
    if (!report) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) throw new Error("no rect");
    setRect(r);
    reportRect(r);
  }, []);
  return { ref, rect };
}
