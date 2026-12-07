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

type Key = string | number;

type Size = { width: number; height: number };

export function useParentLayoutSize() {
  const direction = "row";
  const [total, setTotal] = useState<Record<Key, DOMRect>>({});
  const size: Size = { width: 0, height: 0 };

  const buildUseLayoutSize = (key: Key) => {
    return () =>
      useLeafLayoutSize({
        report: true,
        reportRect: (r) => {
          setTotal((t) => ({ ...t, [key]: r }));
        },
      });
  };

  switch (direction) {
    case "row":
      size.width = Object.values(total).reduce((a, c) => a + c.width, 0);
      size.height = Object.values(total).reduce(
        (a, c) => Math.max(a, c.height),
        0,
      );
  }

  return { buildUseLayoutSize, size };
}
