import { useState, type FC } from "react";
import type { HudAddressProps } from "./Hud.types.mts";
import { HudAddressSegment } from "./HudAddressSegment";
import {
  AnimatePresence,
  motion,
  stagger,
  type TargetAndTransition,
  type Variants,
} from "motion/react-sync";

interface HudAddressPropsA {
  state: HudAddressProps;
}

const variants: Variants = {};

export const HudAddress: FC<HudAddressPropsA> = ({ state }) => {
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

  return (
    <motion.div
      style={{
        display: "inline-block",
      }}
      variants={{
        visible: {
          width,
          transition: {
            type: "tween",
            ease: "linear",
            // when: "beforeChildren",
            // delayChildren: stagger(0.2),
          },
        },
        hidden: {
          width: 0,
          transition: {
            type: "tween",
            ease: "linear",
            // delayChildren: stagger(0.2),
            // when: "afterChildren",
          },
        },
      }}
      exit={variants.hidden as TargetAndTransition}
    >
      <AnimatePresence>
        {state.segments.map((s, i) => (
          <motion.div
            key={i}
            style={{ position: "absolute", zIndex: 100 - i }}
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
    </motion.div>
  );
};
