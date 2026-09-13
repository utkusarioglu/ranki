import { assertNever, assertTrue } from "_error/assertions.mjs";

import type {
  TransducerCallback,
  ReconciliationActionRec,
} from "../../events/reconciliation-events.types.mjs";
import type {
  ReconcilableSubtree,
  ReconciliationContainer,
} from "../../utils/shapes.types.mjs";

import { IdCounter } from "../../utils/id-counter.mjs";
import { RankiAppError } from "_error/ranki-app-error.mjs";

// eslint-disable-next-line sonarjs/cognitive-complexity
export function flat2<G>(
  prev: ReconcilableSubtree<G>,
  curr: G[],
  transducer: TransducerCallback<G>,
): ReconcilableSubtree<G> {
  const curLen = curr.length;
  const prevLen = prev.list.length;
  const update: number[] = [];
  const remove: number[] = [];
  const add: number[] = [];
  const retain: number[] = [];
  const list: ReconciliationContainer<G>[] = [];

  let ci = 0;
  let pi = 0;
  let iterCount = 0;
  while (ci < curLen || pi < prevLen) {
    if (iterCount++ > 100) {
      throw new RankiAppError({
        code: "TOO_LONG",
        why: "layout engine ran longer than allowed",
        details: { ci, pi, iterCount, prev, curr },
        cause: null,
      });
    }
    const hasCurr = curr[ci] !== undefined;
    const hasPrev = prev.list[pi] !== undefined;

    const actions: ReconciliationActionRec[] = [];
    if (hasCurr && hasPrev) {
      actions.push(...transducer(curr[ci], prev.list[pi].props));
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
      break;
    }

    assertTrue(actions.filter((v) => v.source === "curr").length < 2, {
      why: "cannot have more than 1 curr action",
    });
    assertTrue(actions.filter((v) => v.source === "prev").length < 2, {
      why: "cannot have more than 1 prev action",
    });

    actions.forEach(({ source, action }) => {
      switch (source) {
        case "curr":
          switch (action) {
            case "add":
              add.push(list.length);
              list.push({
                id: IdCounter.getNewId(),
                leave: false,
                props: curr[ci],
              });
              break;
            case "update":
              update.push(list.length - 1);
              list.push({ ...prev.list[pi], props: curr[ci] });
              break;
            case "skip":
              break;
            default:
              assertNever({
                why: "Unrecognized curr action",
                details: { action: action, actions },
              });
          }
          ci++;
          break;
        case "prev":
          switch (action) {
            case "keep":
              list.push(prev.list[pi]);
              break;
            case "remove":
              list.push({ ...prev.list[pi], leave: true });
          }
          pi++;
          break;
        default:
          assertNever({
            why: "Unrecognized source",
            details: { action: action, actions },
          });
      }
    });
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
