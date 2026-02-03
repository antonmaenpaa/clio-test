import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import type { Person } from "../types";
import "../style.css";

@customElement("sw-card")
export class SwCard extends LitElement {
  @property({ type: Object })
  person!: Person;

  @property({ type: Boolean })
  modalOpen = false;

  static styles = css`
  .sw-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sw-modal-content {
    position: relative;
    background: #1e293b;
    border-radius: 8px;
    color: white;
    width: 300px;
    height: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .sw-modal-close {
    position: absolute;
    top: 4px;
    right: 4px;
    cursor: pointer;
  }

  .sw-modal-close:hover {
    color: #646cff;
  }

  .sw-card {
    width: 200px;
    height: 200px;
    aspect-ratio: 1/1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    overflow: hidden;
    background: #1e293b;
    color: #fff;
    cursor: pointer;
  }

  .sw-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
  }

  .sw-name {
    font-size: 1.5rem;
    letter-spacing: 0.03em;
  }

  h2 {
    margin: 0;
    padding-top: 0rem;
  }
    
  `;


  handleClick() {
    this.modalOpen = true;
  }

  handleCloseModal() {
    this.modalOpen = false;
  }

  render() {
    if (!this.person) return html``;

    return html`
      <div class="sw-card" @click=${this.handleClick}>
        <div class="sw-header">
          <div>
            <h2 class="sw-name">${this.person.name}</h2>
          </div>
          <span class="sw-badge">${this.person.birth_year}</span>
        </div>
      </div>

      ${this.modalOpen ? html`
       <div class="sw-modal" @click=${this.handleCloseModal}>
        <div class="sw-modal-content">
          <h2>${this.person.name}</h2>
          <p>${this.person.birth_year}</p>
          <p>${this.person.gender}</p>
          <button class="sw-modal-close" @click=${this.handleCloseModal}>X</button>
        </div>
      </div> ` : html``}
    `;
  }
}
