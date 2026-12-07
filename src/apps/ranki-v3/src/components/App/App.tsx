import { useEffect, useState } from "react";
import { Collect } from "../../collect/collect.mts";
import { AppConfig } from "_/config/app/app.mjs";
import { ConfigStream } from "_config/stream/config-stream.mjs";
import { Hud } from "../Hud/Hud";
import { onReady } from "_/bootstrap/startup.mjs";

async function buildState() {
  const raw = await Collect.template();
  const collected = ConfigStream.collect(raw);
  const app = AppConfig.create({ collected, raw });
  return app;
}

function useOnReady() {
  const [state, setState] = useState<any>(undefined);
  useEffect(() => {
    onReady(() => {
      try {
        buildState().then((app) => setState(app));
      } catch (e: any) {
        console.log("e", e);
        setState(null);
      }
    });
  }, []);
  return state;
}

function App() {
  const state = useOnReady();

  if (!state) return null;

  return (
    <>
      <Hud state={state.hud} />
    </>
  );
}

export default App;
