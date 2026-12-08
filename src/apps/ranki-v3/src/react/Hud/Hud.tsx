import { type FC } from "react";
import { motion, type Variants } from "motion/react";
import { HudContent } from "./HudContent";
import { useRootX } from "_hooks/x/root.mjs";

interface HudProps {}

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

export const Hud: FC<HudProps> = () => {
  const { width, reportWidth } = useRootX();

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
        variants={{
          visible: {
            width,
            transition: {
              type: "tween",
              ease: "easeInOut",
            },
          },
        }}
      >
        <HudContent reportWidth={reportWidth} />
      </motion.div>
    </motion.div>
  );
};
