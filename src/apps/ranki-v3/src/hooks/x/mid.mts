import { useEffect, useState } from "react";

export interface UseXRequiredProps {
  reportWidth: (w: number) => void;
}

export interface UseMidXHookParams extends UseXRequiredProps {
  padding?: {
    x?: {
      start: number;
      end: number;
    };
  };
}

export function useMidX({ reportWidth, padding }: UseMidXHookParams) {
  const [widths, setWidths] = useState<Record<string, number>>({});
  const leftPad = padding?.x?.start ?? 0;
  const rightPad = padding?.x?.end ?? 0;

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

  const getX = (key: number) => {
    return xs[key] ?? 0;
  };

  return { width, makeReportWidth, getX };
}
