import { AnimatePresence, motion } from "motion/react-sync";
import { useEffect, useState, type FC } from "react";
import {
  type UseLeafLayoutSizeParams,
  useLeafLayoutSize,
} from "./layout-size.hook";

interface TextProps {
  reportWidth: (w: number) => void;
  // pos: {
  //   x: number;
  //   y: number;
  // };
  state: {
    text: string;
  };
}

interface TextInternal {
  text: string;
  isLeaving: boolean;
}

interface TextSpanProps extends UseLeafLayoutSizeParams {
  state: {
    text: string;
  };
}

const TextSpan: FC<TextSpanProps> = ({ state, report, reportRect }) => {
  const { ref } = useLeafLayoutSize({ report, reportRect });
  return (
    <motion.span
      ref={ref}
      style={{ position: "absolute", top: 0, left: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {state.text}
    </motion.span>
  );
};

export const Text: FC<TextProps> = ({ state, reportWidth }) => {
  const [list, setList] = useState<TextInternal[]>([]);
  const [width, setWidth] = useState<number>(0);

  useEffect(() => {
    setList((l) => [
      ...l.map(({ text }) => ({ text, isLeaving: true })),
      {
        text: state.text,
        isLeaving: false,
      },
    ]);
  }, [state.text]);

  useEffect(() => {
    reportWidth(width);
  }, [width]);

  return (
    <motion.div
      exit={{ width: 0, opacity: 0 }}
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-block",
        height: 15,
        margin: 0,
        padding: 0,
      }}
      animate={{
        width,
        transition: {
          type: "tween",
          ease: "easeInOut",
        },
      }}
    >
      <AnimatePresence>
        {list.map((e, i) =>
          e.isLeaving ? null : (
            <TextSpan
              key={i}
              reportRect={({ width }) => {
                setWidth(width + 1);
              }}
              report={list.length - i === 1}
              state={e}
            />
          ),
        )}
      </AnimatePresence>
    </motion.div>
  );
};
