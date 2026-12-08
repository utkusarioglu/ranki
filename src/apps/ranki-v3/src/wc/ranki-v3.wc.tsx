import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "_/react/App/App";
import styles from "./ranki-v3.css?inline";

export class RankiV3 extends HTMLElement {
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

  connectedCallback() {
    this.root?.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  }

  disconnectedCallback() {
    this.root?.unmount();
  }
}
