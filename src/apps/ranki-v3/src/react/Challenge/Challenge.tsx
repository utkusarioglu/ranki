import { useDqm } from "_hooks/dqm/dqm.hook.mjs";
import { AnimatePresence, motion } from "motion/react";
import { Rule } from "./Rule";

export const Challenge = () => {
  const { dqmInputs, registerRef } = useDqm();

  if (!dqmInputs) return <p>none</p>;

  return (
    <div
      className="has-scroll-y"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: "grid",
        justifyContent: "center",
        alignItems: "center",
        overflowY: "scroll",
        overflowX: "hidden",
      }}
    >
      <div style={{ width: 720 }}>
        <AnimatePresence>
          {dqmInputs.map(({ theater }, i) => (
            <>
              <motion.div
                key={theater}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {
                    y: 300,
                    opacity: 0,
                    transition: {
                      type: "tween",
                      ease: "easeInOut",
                    },
                  },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: {
                      type: "tween",
                      ease: "easeInOut",
                    },
                  },
                }}
                exit={{
                  y: 300,
                  opacity: 0,
                  transition: {
                    type: "tween",
                    ease: "easeInOut",
                  },
                }}
              >
                <ranki-face ref={registerRef(theater)} key={theater} />
              </motion.div>

              {dqmInputs.length - i > 1 ? (
                <motion.div
                  key={i}
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {
                      y: 300,
                      opacity: 0,
                      transition: {
                        type: "tween",
                        ease: "easeInOut",
                      },
                    },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        type: "tween",
                        ease: "easeInOut",
                      },
                    },
                  }}
                  exit={{
                    y: 300,
                    opacity: 0,
                    transition: {
                      type: "tween",
                      ease: "easeInOut",
                    },
                  }}
                >
                  <Rule />
                </motion.div>
              ) : null}
            </>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
