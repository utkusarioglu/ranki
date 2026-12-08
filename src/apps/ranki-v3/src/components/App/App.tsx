import { Hud } from "../Hud/Hud";
import { Challenge } from "../Challenge/Challenge";
import { AnimatePresence } from "motion/react";
import { useOnReady } from "_hooks/ready/ready.mjs";

function App() {
  const all = useOnReady();
  if (!all) return null;

  return (
    <AnimatePresence>
      <Challenge />
      <Hud />
    </AnimatePresence>
  );
}

export default App;
