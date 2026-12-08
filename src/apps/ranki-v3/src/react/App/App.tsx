import { Hud } from "../Hud/Hud";
import { Challenge } from "../Challenge/Challenge";
import { useOnReady } from "_hooks/ready/ready.mjs";

function App() {
  const all = useOnReady();
  if (!all) return null;

  return (
    <>
      <Challenge />
      <Hud />
    </>
  );
}

export default App;
