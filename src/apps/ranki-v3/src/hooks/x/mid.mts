import { useEffect, useState } from "react";

export interface UseXRequiredProps {
  reportWidth: (w: number) => void;
}

export interface UseMidXHookParams extends UseXRequiredProps {
  padding?: {
    x?: {
      start?: number;
      gap?: number;
      end?: number;
    };
  };
}

export function useMidX({ reportWidth, padding }: UseMidXHookParams) {
  const [widths, setWidths] = useState<Record<string, number>>({});
  const padStart = padding?.x?.start ?? 0;
  const padEnd = padding?.x?.gap ?? 0;
  const padMid = padding?.x?.end ?? 0;

  const vals = Object.values(widths);
  const len = vals.length;
  const padMidTotal = len > 0 ? (len - 1) * padEnd : 0;
  const pads = padStart + padMid + padMidTotal;
  const width = vals.reduce((a, c) => a + c, 0) + pads;

  const xs = Object.values(widths)
    .reduce(
      (a, c, i) => {
        const gap = len - i > 1 ? padEnd : 0;
        return [...a, a.at(-1)! + c + gap];
      },
      [padStart],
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
