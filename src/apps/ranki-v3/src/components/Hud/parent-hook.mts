import { useEffect, useState } from "react";

export interface UseParentHookRequiredProps {
  reportWidth: (w: number) => void;
}

export interface UseParentHookParams extends UseParentHookRequiredProps {
  pads?: {
    left: number;
    right: number;
  };
}

export function useParentHook({ reportWidth, pads }: UseParentHookParams) {
  const [widths, setWidths] = useState<Record<string, number>>({});
  const leftPad = pads?.left ?? 0;
  const rightPad = pads?.right ?? 0;

  const width =
    Object.values(widths).reduce((a, c) => a + c, 0) + leftPad + rightPad;

  const xs = Object.values(widths)
    .reduce(
      (a, c) => {
        return [...a, a.at(-1)! + c];
      },
      [leftPad],
    )
    .slice(0, -1);

  useEffect(() => {
    reportWidth(width);
    return () => reportWidth(0);
  }, [width]);

  const makeReportWidth = (key: string | number) => (w: number) => {
    setWidths((l) => ({ ...l, [key]: w }));
  };

  return { width, makeReportWidth, xs };
}
