import type { CueRecord } from "_config/config.types.mjs";

import { R2C } from "_components/r2c/r2c.mjs";
import {
  geometry,
  GeometryController,
  LayoutUtils,
} from "_controllers/geometry/geometry.mjs";
import {
  reconciler,
  ReconciliationController,
} from "_controllers/reconciler/reconciler.mjs";
import { store, StoreController } from "_controllers/store/store.mjs";
import { getAnimationCollection } from "_store/store.mjs";
import { html, unsafeCSS } from "lit";
import { customElement, queryAll } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { styleMap } from "lit/directives/style-map.js";

import style from "./notification-list.css?inline";

type R2NotificationListState = CueRecord;

@customElement("r2-notification-list")
export class R2NotificationList extends R2C {
  static override styles = unsafeCSS(style);

  @queryAll("r2-chip")
  private accessor chips!: NodeListOf<R2C>;

  @geometry({
    children: {
      diff: (r) => r.subtree.curr.diff,
      layout: () =>
        LayoutUtils.row({
          cross: {
            end: 2,
            start: 2,
          },
          main: {
            end: 10,
            gap: 4,
            start: 10,
          },
        }),
    },
    collection: getAnimationCollection,
    role: "badge-list",
  })
  private readonly geo!: GeometryController<R2NotificationList>;

  @store("notification", (s) => s.list.map((v) => v.record))
  private readonly store!: StoreController<"notification", CueRecord[]>;

  @reconciler<R2NotificationList, R2NotificationListState>({
    on: (s, type, { index }) => {
      if (type === "leave") {
        s.chips[index]!.leave();
      }
    },
    transducer: (c, p) => (c.icon === p.icon ? "retain" : "update"),
    // transducer: (c, p) =>
    //   c.icon === p.icon
    //     ? [{ source: "prev", action: "keep" }]
    //     : [{ source: "curr", action: "update" }],
    source: (s) => s.store.curr || [],
    type: "flat",
  })
  private readonly subtree!: ReconciliationController<
    R2NotificationList,
    R2NotificationListState
  >;

  override render() {
    const base = this.subtree.curr.list;
    return html`
      <r2-hud-bg
        @r2-geometry=${this.geo.watcher()}
        style="${styleMap({
          "--bg": "rgb(var(--scheme-tone-0))",
          "--z-index": -2,
        })}"
      ></r2-hud-bg>

      ${repeat(
        Array.from({ length: base.length }, (_, i) => i),
        (i) => i,
        (i) => {
          const list = base.map((v) => v.props);
          const leave = base[i].leave;
          const id = base[i].id;
          return html`
            <r2-chip
              style=${styleMap({
                "--bg": "rgb(var(--scheme-surface-2))",
                "z-index": base.length - i,
              })}
              .index=${i}
              .list=${list}
              ?leave=${leave}
              @r2-geometry=${this.geo.child()}
              @r2-reconciler=${this.subtree.child(id)}
            ></r2-chip>
          `;
        },
      )}
    `;
  }
}
