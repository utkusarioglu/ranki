import { type FC } from "react";
import type { RankiHudState } from "./Hud.types.mts";
import { HudAddress } from "./HudAddress";
import { motion } from "motion/react";
import { HudBg } from "./HudBg";
import {
  useParentHook,
  type UseParentHookRequiredProps,
} from "./parent-hook.mts";

interface HudContentProps extends UseParentHookRequiredProps {
  state: RankiHudState;
}

export const HudContent: FC<HudContentProps> = ({ state, reportWidth }) => {
  const { width, makeReportWidth, xs } = useParentHook({
    reportWidth,
    pads: {
      left: 10,
      right: 10,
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
          <Component state={state} reportWidth={makeReportWidth(i)} />
        </motion.div>
      ))}
    </>
  );
};
