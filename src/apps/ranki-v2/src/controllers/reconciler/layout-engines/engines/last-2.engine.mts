import type {
  ReconciliationActionRec,
  TransducerCallback,
} from "../../events/reconciliation-events.types.mjs";
import type {
  ReconcilableSubtree,
  ReconciliationContainer,
} from "../../utils/shapes.types.mjs";

import { IdCounter } from "../../utils/id-counter.mjs";
import { assertNever, assertTrue } from "_error/assertions.mjs";

export function last2<G>(
  prev: ReconcilableSubtree<G>,
  curr: G[],
  transducer: TransducerCallback<G>,
): ReconcilableSubtree<G> {
  const list: ReconciliationContainer<G>[] = [...prev.list];

  const currLast = curr.at(-1)!;
  const prevLast = prev.list.at(-1)?.props;
  const hasCurr = currLast !== undefined;
  const hasPrev = prevLast !== undefined;

  if (hasPrev) {
  }

  const actions: ReconciliationActionRec[] = [];
  if (hasCurr && hasPrev) {
    actions.push(...transducer(currLast, prevLast));
  } else if (hasCurr && !hasPrev) {
    actions.push({
      source: "curr",
      action: "add",
    });
  } else if (!hasCurr && hasPrev) {
    actions.push({
      source: "prev",
      action: "keep",
    });
  } else {
    assertNever({ why: "No prev, no curr", details: { prev, curr } });
  }

  assertTrue(actions.length === 1, {
    why: "This engine requires the action return to be of length 1",
  });

  const remove: number[] = [];
  const add: number[] = [];
  const retain: number[] = [];

  const { source, action } = actions[0];
  switch (source) {
    case "curr":
      list.push({
        id: IdCounter.getNewId(),
        leave: false,
        props: currLast,
      });
      add.push(list.length - 1);
      break;
    case "prev":
      retain.push(list.length - 1);
      // list.at(-1)!.leave = false;
      break;
    default:
      assertNever({
        why: "Unrecognized source",
        details: { action: action, actions },
      });
  }

  const indices = Array.from({ length: list.length }, (_) => 0);

  if (list.length > 1) {
    for (let i = 0; i < list.length - 1; i++) {
      list[i].leave = true;
      remove.push(i);
    }
  }

  return {
    diff: {
      add,
      remove,
      retain,
      stagger: {
        first: 0,
        indices,
      },
      update: [],
    },
    epoch: Date.now(),
    list,
  };
}
