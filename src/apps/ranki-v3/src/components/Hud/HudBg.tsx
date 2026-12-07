import { motion } from "motion/react";
import type { FC } from "react";

interface HudBgProps {
  width: number;
  height: number;
  background: string;
}

export const HudBg: FC<HudBgProps> = ({ width, background, height }) => {
  return (
    <motion.div
      style={{
        position: "absolute",
        background,
        height,
        borderRadius: 5,
      }}
      // initial={{ width: 0 }}
      variants={{
        visible: {
          width,
          transition: {
            // duration: 1,
            type: "tween",
            ease: "easeInOut",
          },
        },
        hidden: {
          width: 0,
          transition: {
            type: "tween",
            ease: "easeInOut",
          },
        },
      }}
      exit={{
        width: 0,
        transition: {
          type: "tween",
          ease: "easeInOut",
        },
      }}
    />
  );
};
