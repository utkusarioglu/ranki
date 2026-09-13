import { assertNever } from "_error/assertions.mjs";

import type {
  ReconcileSingle,
  ReconciliationAction,
  // TransducerCallback,
} from "../../events/reconciliation-events.types.mjs";
import type {
  ReconcilableSubtree,
  ReconciliationContainer,
} from "../../utils/shapes.types.mjs";

import { IdCounter } from "../../utils/id-counter.mjs";

/**
 * @dev
 * #1 Why do we need this? Sometimes an update due to a late loading icon and
 * alike may cause a reconcilliation that throws off the mutation index. in
 * those cases, using the previous index so far shows to be the best option to
 * maintain functionality. It's possible that this is a hack. not maybe due
 * to the reconcilliation mechanism but due to the how updates are being
 * handled.
 */
// eslint-disable-next-line sonarjs/cognitive-complexity
export function flat<G>(
  prev: ReconcilableSubtree<G>,
  curr: G[],
  transducer: ReconcileSingle<G>,
): ReconcilableSubtree<G> {
  const curLen = curr.length;
  const prevLen = prev.list.length;
  const update: number[] = [];
  const remove: number[] = [];
  const add: number[] = [];
  const retain: number[] = [];
  const list: ReconciliationContainer<G>[] = [];
  const end = Math.max(curLen, prevLen);

  for (let i = 0; i < end; i++) {
    const isCurr = curr[i] !== undefined;
    const isPrev = prev.list[i] !== undefined;
    let action: ReconciliationAction;
    if (isCurr && isPrev) {
      action = transducer(
        curr[i],
        prev.list[i].props,
      ) as unknown as ReconciliationAction;
    } else if (isCurr && !isPrev) {
      action = "add";
    } else if (!isCurr && isPrev) {
      action = "remove";
    } else {
      assertNever({
        details: {
          curr,
          isCurr,
          isPrev,
          prev,
        },
        why: "Impossible reconciliation state",
      });
    }

    switch (action) {
      case "add":
        add.push(i);
        list.push({
          id: IdCounter.getNewId(),
          leave: false,
          props: curr[i],
        });
        break;
      case "remove":
        remove.push(i);
        list.push({ ...prev.list[i], leave: true });
        break;
      case "retain":
        retain.push(i);
        list.push(prev.list[i]);
        break;
      case "update":
        update.push(i);
        list.push({
          id: IdCounter.getNewId(),
          leave: false,
          props: curr[i],
        });
        break;
      default:
        assertNever({
          details: { action: action },
          why: "unrecognized change option",
        });
    }
  }

  // #1
  let mutateIndices = [remove[0], add[0]].filter((v) => v !== undefined);
  mutateIndices = !mutateIndices.length
    ? [prev.diff.stagger.first]
    : mutateIndices;
  const mutateIndex = Math.min(...mutateIndices);

  let indices = Array.from(
    { length: Math.max(curLen, prevLen) },
    () => Number.NaN,
  );
  if (curLen > prevLen) {
    for (let i = mutateIndex; i < curLen; i++) {
      indices[i] = i - mutateIndex;
    }
  } else if (curLen < prevLen) {
    for (let i = prevLen - 1; i >= mutateIndex; i--) {
      indices[i] = prevLen - i - 1;
    }
  } else {
    indices = prev.diff.stagger.indices;
  }

  return {
    diff: {
      add,
      remove,
      retain,
      stagger: {
        first: mutateIndex,
        indices,
      },
      update,
    },
    epoch: Date.now(),
    list,
  };
}
