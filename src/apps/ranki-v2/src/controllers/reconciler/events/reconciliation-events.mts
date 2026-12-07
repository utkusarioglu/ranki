import type { LitElement } from "lit";

import { assertNotNull } from "_error/assertions.mjs";

import type { R2ReconcilerEmit } from "./reconciliation-events.types.mjs";
import type { OnEmitCallback } from "./reconciliation-events.types.mjs";

export class ReconciliationEvents<Instance extends LitElement> {
  static leaveEventName = "r2-reconciler";
  private host: Instance;

  constructor(host: Instance) {
    this.host = host;
  }

  public static emit<Instance extends LitElement>(
    host: Instance,
    detail: R2ReconcilerEmit,
    // type: R2ReconcilerEmitTypes,
  ) {
    // const detail = {
    //   type: "leave" as const,
    // };
    const event = new CustomEvent<R2ReconcilerEmit>(this.leaveEventName, {
      bubbles: true,
      composed: true,
      detail,
    });

    host.dispatchEvent(event);
    // assertTrue(type === "leave", {
    //   details: { type },
    //   why: "Only supported event is leave for now",
    // });
    // host.dispatchEvent(ReconciliationEvents.leaveEvent());
  }

  // private static leaveEvent() {
  //   const detail = {
  //     type: "leave" as const,
  //   };
  //   return new CustomEvent<R2ReconcilerEmit>(this.leaveEventName, {
  //     bubbles: true,
  //     composed: true,
  //     detail,
  //   });
  // }

  emit(detail: R2ReconcilerEmit) {
    ReconciliationEvents.emit(this.host, detail);
  }

  onEmit(cb: OnEmitCallback) {
    return (e: CustomEvent<R2ReconcilerEmit>) => {
      e.stopPropagation();
      const detail = e.detail;
      const target = e.composedPath()[0] as LitElement | null;
      assertNotNull(target, {
        why: "Clear target id needed",
        details: { detail, e },
      });
      return cb({ detail, target });
    };
  }
}
