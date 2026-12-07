import { useEffect, useState, type FC } from "react";
import type { RankiHudState } from "./Hud.types.mts";
import { HudAddress } from "./HudAddress";
import { motion } from "motion/react";
import { HudBg } from "./HudBg";

interface HudContentProps {
  state: RankiHudState;
  reportWidth: (w: number) => void;
}

export const HudContent: FC<HudContentProps> = ({ state, reportWidth }) => {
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
      <HudBg width={width} background="green" height={45} />
      {[
        {
          Component: HudAddress,
          state: state.subtree.address,
        },
        // {
        //   Component: HudAddress,
        //   state: state.subtree.address,
        // },
        // {
        //   Component: HudAddress,
        //   state: state.subtree.address,
        // },
        // {
        //   Component: HudAddress,
        //   state: state.subtree.address,
        // },
      ].map(({ Component, state }, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", zIndex: 100 - i, top: 5 }}
          variants={{
            hidden: {
              x: xs[i - 1] || 0,
              // y: 10,
              transition: {
                //   duration: 0.4,
                type: "tween",
                ease: "easeInOut",
              },
            },
            visible: {
              x: xs[i],
              // y: 10,
              transition: {
                //   duration: 0.4,
                type: "tween",
                ease: "easeInOut",
              },
            },
          }}
        >
          <Component
            state={state}
            reportWidth={(w) => setWidths((l) => ({ ...l, [i]: w }))}
          />
        </motion.div>
      ))}
    </>
  );
};
