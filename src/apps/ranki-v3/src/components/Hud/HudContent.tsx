import { type FC } from "react";
import type { RankiHudState } from "./Hud.types.mts";
import { HudAddress } from "./address/HudAddress";
import { motion, stagger } from "motion/react";
import { HudBg } from "./HudBg";
import { useMidX, type UseXRequiredProps } from "_hooks/x/mid.mts";

interface HudContentProps extends UseXRequiredProps {
  state: RankiHudState;
}

export const HudContent: FC<HudContentProps> = ({ state, reportWidth }) => {
  const { width, makeReportWidth, getX } = useMidX({
    reportWidth,
    padding: {
      x: {
        start: 10,
        end: 10,
      },
    },
  });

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
              x: getX(i - 1),
              // y: 10,
              transition: {
                //   duration: 0.4,
                type: "tween",
                ease: "easeInOut",
              },
            },
            visible: {
              x: getX(i),
              // y: 10,
              transition: {
                //   duration: 0.4,
                type: "tween",
                ease: "easeInOut",
                // delayChildren: stagger(0.1),
              },
            },
          }}
        >
          <Component state={state} reportWidth={makeReportWidth(i)} />
        </motion.div>
      ))}
    </>
  );
};
