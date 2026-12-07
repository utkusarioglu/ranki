import { useEffect, useState, type FC } from "react";
import type { HudAddressProps } from "./Hud.types.mts";
import { HudAddressSegment } from "./HudAddressSegment";
import { AnimatePresence, motion } from "motion/react-sync";
import { HudBg } from "./HudBg";

interface HudAddressPropsA {
  state: HudAddressProps;
  reportWidth: (w: number) => void;
}

export const HudAddress: FC<HudAddressPropsA> = ({ state, reportWidth }) => {
  const [widths, setWidths] = useState<Record<string, number>>({});

  const leftPad = 10;
  const rightPad = 10;
  const width =
    Object.values(widths).reduce((a, c) => a + c, 0) + leftPad + rightPad;
  const xs = Object.values(widths).reduce(
    (a, c) => {
      return [...a, a.at(-1)! + c];
    },
    [leftPad],
  );

  useEffect(() => {
    reportWidth(width);
    return () => reportWidth(0);
  }, [width]);

  return (
    <>
      <HudBg width={width} background="gray" height={35} />
      <AnimatePresence>
        {state.segments.map((s, i) => (
          <motion.div
            key={i}
            style={{ position: "absolute", zIndex: 100 - i, top: 5 }}
            variants={{
              hidden: {
                x: xs[i - 1] || 0,
                y: 0,
                transition: {
                  //   duration: 0.4,
                  type: "tween",
                  ease: "easeInOut",
                },
              },
              visible: {
                x: xs[i],
                y: 0,
                transition: {
                  //   duration: 0.4,
                  type: "tween",
                  ease: "easeInOut",
                },
              },
            }}
          >
            <HudAddressSegment
              state={s}
              reportWidth={(w) => setWidths((l) => ({ ...l, [i]: w }))}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
};
