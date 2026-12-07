import { type FC } from "react";
import type { HudAddressProps } from "./Hud.types.mts";
import { HudAddressSegment } from "./HudAddressSegment";
import { AnimatePresence, motion } from "motion/react-sync";
import { HudBg } from "./HudBg";
import {
  useParentHook,
  type UseParentHookRequiredProps,
} from "./parent-hook.mts";

interface HudAddressPropsA extends UseParentHookRequiredProps {
  state: HudAddressProps;
}

export const HudAddress: FC<HudAddressPropsA> = ({ state, reportWidth }) => {
  const { width, makeReportWidth, xs } = useParentHook({
    reportWidth,
    pads: {
      left: 10,
      right: 10,
    },
  });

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
            <HudAddressSegment state={s} reportWidth={makeReportWidth(i)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
};
