import { type FC } from "react";
import type { HudAddressSegment as T } from "../Hud.types.mts";
import { motion } from "motion/react-sync";
import { Text } from "../../Text/Text";
import { HudBg } from "../HudBg";
import { useMidX, type UseXRequiredProps } from "_hooks/x/mid.mts";

interface HudAddressSegmentProps extends UseXRequiredProps {
  state: T;
}

export const HudAddressSegment: FC<HudAddressSegmentProps> = ({
  state,
  reportWidth,
}) => {
  const { width, makeReportWidth, getX } = useMidX({
    reportWidth,
    padding: {
      x: {
        start: state.type === "segment" ? 10 : 2,
        end: state.type === "segment" ? 10 : 2,
      },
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
            width: 0,
            opacity: 0,
            transition: {
              type: "tween",
              ease: "easeInOut",
            },
          },
          visible: {
            width,
            opacity: 1,
            transition: {
              type: "tween",
              ease: "easeInOut",
            },
          },
        }}
      >
        {state.shown.map((text, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              zIndex: 100 - i,
            }}
            variants={{
              initial: {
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
            <Text state={{ text }} reportWidth={makeReportWidth(i)} />
          </motion.div>
        ))}
      </motion.div>
    </>
  );
};
