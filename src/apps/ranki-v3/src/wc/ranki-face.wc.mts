import { createRoot, type Root } from "react-dom/client";
import styles from "./ranki-face.css?inline";

export class RankiFace extends HTMLElement {
  private root?: Root;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    const mountPoint = document.createElement("div");
    shadow.appendChild(mountPoint);
    const style = document.createElement("style");
    style.textContent = styles;
    shadow.prepend(style);
    this.root = createRoot(mountPoint);
  }

  getContentElement(): HTMLDivElement {
    return this.shadowRoot!.querySelector("div")!;
  }

  disconnectedCallback() {
    this.root?.unmount();
  }
}
