import { useEffect } from "react";
import { Collect } from "../../collect/collect.mts";
import { AppConfig } from "_/config/app/app.mjs";
import { ConfigStream } from "_config/stream/config-stream.mjs";
import { onReady } from "_/bootstrap/startup.mjs";
import { useAppStore } from "_/store/app/app.store.mjs";

async function buildState() {
  const raw = await Collect.template();
  const collected = ConfigStream.collect(raw);
  const app = AppConfig.create({ collected, raw });
  return app;
}

export function useOnReady() {
  const setAll = useAppStore((s) => s.setAll);
  const all = useAppStore((s) => s.all);

  useEffect(() => {
    onReady(() => {
      try {
        buildState().then((app) => setAll(app));
      } catch (e: any) {
        console.log("e", e);
        setAll(null);
      }
    });
  }, []);
  return all;
}
