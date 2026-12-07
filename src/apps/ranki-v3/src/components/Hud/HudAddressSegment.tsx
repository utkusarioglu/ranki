import { type FC } from "react";
import type { HudAddressSegment as T } from "./Hud.types.mts";
import { motion } from "motion/react-sync";
import { Text } from "../Text/Text";
import { HudBg } from "./HudBg";
import {
  useParentHook,
  type UseParentHookRequiredProps,
} from "./parent-hook.mts";

interface HudAddressSegmentProps extends UseParentHookRequiredProps {
  state: T;
}

export const HudAddressSegment: FC<HudAddressSegmentProps> = ({
  state,
  reportWidth,
}) => {
  const { width, makeReportWidth, xs } = useParentHook({
    reportWidth,
    pads: {
      left: state.type === "segment" ? 10 : 2,
      right: state.type === "segment" ? 10 : 2,
    },
  });

  return (
    <>
      <HudBg
        width={width}
        background={state.type === "divider" ? "transparent" : "purple"}
        height={25}
      />
      <motion.div
        layout
        exit={{
          width: 0,
          transition: {
            //   duration: 0.4,
            type: "tween",
            ease: "easeInOut",
          },
        }}
        style={{
          position: "absolute",
          top: 5,
          left: 0,
        }}
        variants={{
          hidden: {
            x: 0,
            width: 0,
            opacity: 0,
            transition: {
              type: "tween",
              ease: "easeInOut",
            },
          },
          visible: {
            // x: leftPad,
            width,
            opacity: 1,
            transition: {
              //   duration: 0.4,
              type: "tween",
              ease: "easeInOut",
            },
          },
        }}
      >
        {state.shown.map((text, i) => (
          <motion.div
            key={i}
            style={{ position: "absolute", zIndex: 100 - i }}
            variants={{
              initial: {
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
            <Text state={{ text }} reportWidth={makeReportWidth(i)} />
          </motion.div>
        ))}
      </motion.div>
    </>
  );
};
