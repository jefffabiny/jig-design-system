import { renderPage } from "./pages";

export class JigFoundationsPage extends HTMLElement {
  static observedAttributes = ["page"];

  private media = [
    window.matchMedia("(prefers-color-scheme: dark)"),
    window.matchMedia("(prefers-contrast: more)"),
    window.matchMedia("(prefers-reduced-motion: reduce)"),
  ];

  private onMedia = () => this.paint();

  connectedCallback() {
    this.paint();
    for (const query of this.media) {
      query.addEventListener("change", this.onMedia);
    }
  }

  disconnectedCallback() {
    for (const query of this.media) {
      query.removeEventListener("change", this.onMedia);
    }
  }

  attributeChangedCallback() {
    if (this.isConnected) this.paint();
  }

  paint() {
    const page = this.getAttribute("page") ?? "intro";
    this.innerHTML = renderPage(page);
  }
}

if (!customElements.get("jig-foundations-page")) {
  customElements.define("jig-foundations-page", JigFoundationsPage);
}
