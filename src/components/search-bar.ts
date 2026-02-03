import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("search-bar")
export class Searchbar extends LitElement {
  @property({ type: String })
  value = "";

  handleInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
  }

  render() {
    return html`<input type="text" @input=${this.handleInput} />`;
  }
}
