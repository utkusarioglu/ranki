import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "./components/App/App.tsx";
import styles from "./main.css?inline";

class RankiV3 extends HTMLElement {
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

customElements.define("ranki-v3", RankiV3);

let root = document.getElementById("root");
if (!root) {
  root = document.createElement("ranki-v3");
  root.id = "root";
  document.body.appendChild(root);
}
