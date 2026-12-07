import type { FC } from "react";
import type { RankiHudState } from "./Hud.types.mts";
import { HudAddress } from "./HudAddress";
import { motion, stagger, type Variants } from "motion/react";

interface HudProps {
  state: RankiHudState;
}

const variants: Variants = {
  hidden: {
    y: "-100%",
    transition: {
      type: "tween",
      ease: "linear",
      when: "beforeChildren",
      delayChildren: stagger(1),
    },
    // scale: 2,
  },
  visible: {
    y: 0,
    transition: {
      type: "tween",
      ease: "linear",
      when: "beforeChildren",
      delayChildren: stagger(1),
    },
    // scale: 1,
  },
};

export const Hud: FC<HudProps> = ({ state }) => {
  return (
    <motion.div initial="hidden" animate="visible" variants={variants}>
      <div
        className="has-scroll"
        style={{
          background: "#151515",
          // paddingInline: 10,
          paddingTop: 10,
          overflowY: "hidden",
          overflowX: "scroll",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div>
          <HudAddress state={state.subtree.address} />
          {/* <HudAddress state={state.subtree.address} /> */}
          {/* <div
            style={{
              width: 1000,
              background: "gray",
              height: 2,
            }}
          /> */}
        </div>
      </div>
      {/* <HudAddress state={state.subtree.address} /> */}
    </motion.div>
  );
};
