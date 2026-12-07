class WordInput extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>
        form { display: flex; gap: 8px; }
        input {
          flex: 1;
          padding: 10px;
          font-size: 16px;
          border: 2px solid #334155;
          border-radius: 8px;
          background: #0b1220;
          color: #e2e8f0;
          outline: none;
        }
        input:focus { border-color: #60a5fa; }
        button {
          padding: 10px 20px;
          font-size: 16px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }
        button:hover { background: #1d4ed8; }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
      </style>
      <form>
        <input type="text" placeholder="Введите город..." autocomplete="off" />
        <button type="submit">Отправить</button>
      </form>
    `;

    this.form = this.shadowRoot.querySelector("form");
    this.input = this.shadowRoot.querySelector("input");
  }

  connectedCallback() {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = this.input.value.trim();
      if (!value) return;

      this.dispatchEvent(
        new CustomEvent("citysubmit", {
          detail: { city: value },
          bubbles: true,
          composed: true,
        }),
      );

      this.input.value = "";
    });
  }

  focus() {
    this.input.focus();
  }

  disable() {
    this.input.disabled = true;
    this.form.querySelector("button").disabled = true;
  }

  enable() {
    this.input.disabled = false;
    this.form.querySelector("button").disabled = false;
  }
}

customElements.define("word-input", WordInput);
