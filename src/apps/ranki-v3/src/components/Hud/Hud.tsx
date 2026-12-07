import { useState, type FC } from "react";
import type { RankiHudState } from "./Hud.types.mts";
import { motion, type Variants } from "motion/react";
import { HudContent } from "./HudContent";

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
      // delayChildren: stagger(1),
    },
    // scale: 2,
  },
  visible: {
    y: 0,
    transition: {
      type: "tween",
      ease: "easeInOut",
      when: "beforeChildren",
      // delayChildren: stagger(1),
    },
    // scale: 1,
  },
};

export const Hud: FC<HudProps> = ({ state }) => {
  const [width, setWidth] = useState(0);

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
        <HudContent state={state} reportWidth={(w) => setWidth(w)} />
      </motion.div>
    </motion.div>
  );
};
