import type { LitElement } from "lit";

export type OnEmitCallback = (e: OnEmitCallbackParams) => void;

export type R2ReconcilerEmit =
  | R2ReconcilerEmitLeave
  | R2ReconcilerEmitConnected
  | R2ReconcilerEmitDisconnected;

// export type R2ReconcilerEmitTypes = R2ReconcilerEmit["type"];

export interface R2ReconcilerEmitLeave {
  type: "leave";
}

export interface R2ReconcilerEmitConnected {
  type: "connected";
}

export interface R2ReconcilerEmitDisconnected {
  type: "disconnected";
}

// export type ReconcileSingle<G> = (curr: G, prev: G) => ReconciliationAction;

export type TransducerCallback<G> = (curr: G, prev: G) => ReconciliationAction;

// export type TransducerCallback<G> = (
//   curr: G,
//   prev: G,
// ) => ReconciliationActionRec[];

export type ReconciliationActionRec =
  | ReconciliationActionPrev
  | ReconciliationActionCurr;

interface ReconciliationActionPrev {
  source: "prev";
  advance?: boolean;
  action: "keep" | "remove" | "skip";
}

interface ReconciliationActionCurr {
  source: "curr";
  advance?: boolean;
  action: "add" | "update" | "skip";
}

export type ReconciliationAction = "add" | "remove" | "retain" | "update";

interface OnEmitCallbackParams {
  detail: R2ReconcilerEmit;
  target: LitElement;
}
