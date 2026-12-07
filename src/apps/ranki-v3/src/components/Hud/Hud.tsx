import { type FC } from "react";
import type { RankiHudState } from "./Hud.types.mts";
import { motion, type Variants } from "motion/react";
import { HudContent } from "./HudContent";
import { useRootX } from "_hooks/x/root.mjs";

interface HudProps {
  state: RankiHudState;
}

const variants: Variants = {
  hidden: {
    y: "-100%",
    transition: {
      type: "tween",
      ease: "easeInOut",
      when: "beforeChildren",
    },
  },
  visible: {
    y: 0,
    transition: {
      type: "tween",
      ease: "easeInOut",
      when: "beforeChildren",
    },
  },
};

export const Hud: FC<HudProps> = ({ state }) => {
  const { width, makeReportWidth } = useRootX();

  return (
    <motion.div
      className="has-scroll-x"
      initial="hidden"
      animate="visible"
      variants={variants}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 10,
        height: 65,
        overflowY: "hidden",
        overflowX: "auto",
        scrollbarGutter: "stable",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <motion.div
        animate={{
          width,
          transition: {
            //   duration: 0.4,
            type: "tween",
            ease: "easeInOut",
          },
        }}
      >
        <HudContent state={state} reportWidth={makeReportWidth} />
      </motion.div>
    </motion.div>
  );
};
