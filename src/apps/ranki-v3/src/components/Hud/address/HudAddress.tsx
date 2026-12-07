import { type FC } from "react";
import type { HudAddressProps } from "../Hud.types.mts";
import { HudAddressSegment } from "./HudAddressSegment";
import { AnimatePresence, motion } from "motion/react-sync";
import { HudBg } from "../HudBg";
import { useMidX, type UseXRequiredProps } from "_hooks/x/mid.mts";

interface HudAddressPropsA extends UseXRequiredProps {
  state: HudAddressProps;
}

export const HudAddress: FC<HudAddressPropsA> = ({ state, reportWidth }) => {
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
    <AnimatePresence>
      <HudBg width={width} background="gray" height={35} />
      {state.segments.map((s, i) => (
        <motion.div
          key={i}
          style={{ position: "absolute", zIndex: 100 - i, top: 5 }}
          variants={{
            hidden: {
              x: getX(i - 1),
              transition: {
                type: "tween",
                ease: "easeInOut",
              },
            },
            visible: {
              x: getX(i),
              transition: {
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
  );
};
