import { type FC } from "react";
import { HudAddress } from "./address/HudAddress";
import { motion } from "motion/react";
import { HudBg } from "./HudBg";
import { useMidX, type UseXRequiredProps } from "_hooks/x/mid.mts";

interface HudContentProps extends UseXRequiredProps {
  // state: RankiHudState;
}

export const HudContent: FC<HudContentProps> = ({ reportWidth }) => {
  const { width, makeReportWidth, getX } = useMidX({
    reportWidth,
    padding: {
      x: {
        start: 10,
        gap: 15,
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
        },
        {
          Component: HudAddress,
        },
        // {
        //   Component: HudAddress,
        // },
        // {
        //   Component: HudAddress,
        //   state: state.subtree.address,
        // },
      ].map(({ Component }, i) => (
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
          <Component reportWidth={makeReportWidth(i)} />
        </motion.div>
      ))}
    </>
  );
};
