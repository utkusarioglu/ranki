import { useAppStore } from "_/store/app/app.store.mjs";
import type { FC } from "react";

interface ChallengeProps {}

export const Challenge: FC<ChallengeProps> = () => {
  const state = useAppStore((s) => s.all?.challenge || "undefined");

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
        // justifyContent: "center",
        alignItems: "center",
        overflowY: "scroll",
        overflowX: "hidden",
      }}
    >
      <pre>{JSON.stringify(state, null, 2)}</pre>
    </div>
  );
};
