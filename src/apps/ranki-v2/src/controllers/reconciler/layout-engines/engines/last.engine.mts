import type {
  ReconcileSingle,
  ReconciliationAction,
} from "../../events/reconciliation-events.types.mjs";
import type {
  ReconcilableSubtree,
  ReconciliationContainer,
} from "../../utils/shapes.types.mjs";

import { IdCounter } from "../../utils/id-counter.mjs";

export function last<G>(
  prev: ReconcilableSubtree<G>,
  curr: G[],
  transducer: ReconcileSingle<G>,
): ReconcilableSubtree<G> {
  const list: ReconciliationContainer<G>[] = [...prev.list];

  const remove: number[] = [];
  const add: number[] = [];
  const retain: number[] = [];

  const currLast = curr.at(-1);
  const prevLast = list.at(-1)?.props;
  const isCurr = currLast !== undefined;
  const isPrev = prevLast !== undefined;

  let action: ReconciliationAction | "none" = "none";
  if (isCurr && isPrev) {
    action = transducer(currLast, prevLast) as unknown as ReconciliationAction;
  } else if (isCurr && !isPrev) {
    action = "add";
  } else if (!isCurr && isPrev) {
    action = "remove";
  }

  const i = list.length;
  switch (action) {
    case "add":
      add.push(i);
      list.push({
        id: IdCounter.getNewId(),
        leave: false,
        props: currLast!,
      });
      break;
    case "retain":
      retain.push(i);
      break;
    case "remove":
      remove.push(i);
      list.push({ ...prev.list[i], leave: true });
      break;
  }

  if (list.length > 1) {
    for (let i = 0; i < list.length - 1; i++) {
      list[i].leave = true;
    }
  }

  const indices = Array.from({ length: list.length }, (_) => 0);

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
