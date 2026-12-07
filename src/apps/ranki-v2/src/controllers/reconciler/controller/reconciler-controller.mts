import type { LitElement, ReactiveController } from "lit";

import { ReconciliationShapes } from "_controllers/reconciler/utils/shapes.mjs";
import { assertNever } from "_error/assertions.mjs";

import type {
  GetSourceCallback,
  ReconcilerControllerParams,
  ReconcilerEventsCb,
  ReconcilerTypes,
} from "./reconciler-controller.types.mjs";

import { ReconciliationEvents } from "../events/reconciliation-events.mjs";
import {
  type R2ReconcilerEmit,
  type TransducerCallback,
} from "../events/reconciliation-events.types.mjs";
import {
  type ReconcilableSubtree,
  type ReconciliationContainer,
} from "../utils/shapes.types.mjs";
import { LayoutEngines } from "../layout-engines/layout-engines.mjs";
import { waitLayout } from "../utils/wait.mjs";

export class ReconciliationController<
  Instance extends LitElement,
  S,
> implements ReactiveController {
  public curr: ReconcilableSubtree<S> = ReconciliationShapes.emptyState<S>();
  public epoch: number = 0;
  public prev: ReconcilableSubtree<S> | undefined;
  private readonly events: ReconciliationEvents<Instance>;
  private getSource!: GetSourceCallback<Instance, S>;
  private items: LitElement[] = [];

  private host: Instance;
  private transducer!: TransducerCallback<S>;
  private readonly leaving = new Set<number>();
  private on: ReconcilerEventsCb<Instance> | undefined;

  private reconcilerName!: ReconcilerTypes;
  private willLeave = false;

  constructor(host: Instance, params: ReconcilerControllerParams<Instance, S>) {
    host.addController(this);
    this.host = host;
    this.reconcilerName = params.type;
    this.transducer = params.transducer;
    this.getSource = params.source;
    this.on = params.on;
    this.events = new ReconciliationEvents(this.host);
  }

  public static emit(host: LitElement, details: R2ReconcilerEmit) {
    ReconciliationEvents.emit(host, details);
  }

  child(id: number) {
    return this.events.onEmit(({ detail, target }) => {
      // eslint-disable-next-line sonarjs/no-small-switch
      switch (detail.type) {
        case "leave":
          this.leave(this.curr, id);
          break;
        case "connected":
          this.items.push(target);
          break;
        default:
          assertNever({
            details: { detail, target },
            why: "Unrecognized Reconciler emit type",
          });
      }
    });
  }

  emit(details: R2ReconcilerEmit) {
    ReconciliationEvents.emit(this.host, details);
  }

  hostConnected(): void {
    this.events.emit({ type: "connected" });
  }

  hostDisconnected(): void {
    this.events.emit({ type: "disconnected" });
  }

  hostUpdate(): void {
    this.prev = this.curr;
    this.curr = LayoutEngines[this.reconcilerName](
      this.curr,
      this.getSource(this.host),
      this.transducer,
    );
    this.epoch = Date.now();

    const on = this.on;
    if (on) {
      this.curr.list.forEach((p, index) => {
        if (p.leave) {
          const stagger = this.curr.diff.stagger.indices[index];
          on(this.host, "leave", { index, stagger });
        }
      });
    }
    this.host.requestUpdate();
  }

  private async leave(
    subtree: ReconcilableSubtree<S>,
    id: number,
  ): Promise<void> {
    this.leaving.add(id);
    if (this.willLeave) return;

    this.willLeave = true;
    await waitLayout();
    this.willLeave = false;
    this.prev = this.curr;
    if (!this.leaving.size) return;

    const remove = Array.from(this.leaving);
    const list: ReconciliationContainer<S>[] = [];
    const retain: number[] = [];
    subtree.list.forEach((e) => {
      if (!this.leaving.has(e.id)) {
        list.push(e);
      } else {
        retain.push(e.id);
      }
    });
    this.leaving.clear();

    this.setCurr({
      diff: {
        add: [],
        remove,
        retain,
        stagger: {
          first: id,
          indices: subtree.diff.stagger.indices,
        },
        update: [],
      },
      epoch: Date.now(),
      list,
    });
  }

  private setCurr(value: ReconcilableSubtree<S>) {
    this.curr = value;
    this.host.requestUpdate();
  }
}
