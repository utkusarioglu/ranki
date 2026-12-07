import { useEffect, useState, type FC } from "react";
import type { HudAddressSegment as T } from "./Hud.types.mts";
import { motion } from "motion/react-sync";
import { Text } from "../Text/Text";

interface HudAddressSegmentProps {
  state: T;
  reportWidth: (w: number) => void;
  // pos: {
  //   x: number;
  //   y: number;
  // };
}

export const HudAddressSegment: FC<HudAddressSegmentProps> = ({
  state,
  reportWidth,
}) => {
  const [widths, setWidths] = useState<Record<string, number>>({});

  const leftPad = state.type === "segment" ? 10 : 2;
  const rightPad = state.type === "segment" ? 10 : 2;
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
    <div
      style={{
        position: "relative",
      }}
    >
      <motion.div
        style={{
          backgroundColor: state.type === "divider" ? "transparent" : "purple",
          height: 25,
          borderRadius: 5,
        }}
        // initial={{ width: 0 }}
        variants={{
          visible: {
            width,
            transition: {
              // duration: 1,
              type: "tween",
              ease: "linear",
            },
          },
          hidden: {
            width: 0,
            transition: {
              type: "tween",
              ease: "linear",
            },
          },
        }}
        exit={{
          width: 0,
          transition: {
            type: "tween",
            ease: "linear",
          },
        }}
      />
      <motion.div
        layout
        exit={{
          width: 0,
          transition: {
            //   duration: 0.4,
            type: "tween",
            ease: "linear",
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
              ease: "linear",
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
            <Text
              state={{ text }}
              reportWidth={(w) => setWidths((l) => ({ ...l, [i]: w }))}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
