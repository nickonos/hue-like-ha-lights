import { LitElement, html, css } from "lit";

import { customElement, property } from "lit/decorators.js";

@customElement("room-element")
export class RoomElement extends LitElement {
    static override styles = css`
    `;

    @property()
    name = "world";

    @property()
    count = 0;

    override render() {
        console.log("render")
        return html`
      <h1>${this.sayHello(this.name)}!</h1>
        <button @click=${this._onClick} part="button">
            Click Count: ${this.count}
        </button>
      <slot></slot>
    `;
    }

    private _onClick() {
        this.count++;
        this.dispatchEvent(new CustomEvent('count-changed'));
    }

    /**
     * Formats a greeting
     * @param name The name to say "Hello" to
     */
    sayHello(name: string): string {
        return `Hello, ${name}`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'room-element': RoomElement;
    }
}