import type { TransducerCallback } from "../events/reconciliation-events.types.mjs";
import type { LayoutEngines } from "../layout-engines/layout-engines.mjs";

export type GetSourceCallback<Instance, S> = (instance: Instance) => S[];

export type ReconcilerControllerParams<Instance, S> = {
  on?: ReconcilerEventsCb<Instance>;
  transducer: TransducerCallback<S>;
  source: GetSourceCallback<Instance, S>;
  type: ReconcilerTypes;
};

export type ReconcilerEventsCb<Instance> = (
  host: Instance,
  event: "leave",
  detail: {
    index: number;
    stagger: number;
  },
) => void;

export type ReconcilerTypes = keyof typeof LayoutEngines;
