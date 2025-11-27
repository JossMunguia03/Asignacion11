class MFProfile extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .box {
          background: white;
          padding: 25px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
          max-width: 400px;
        }
      </style>

      <h1>Perfil</h1>

      <div class="box">
        <p><strong>Nombre:</strong> Juan Pérez</p>
        <p><strong>Email:</strong> juan@email.com</p>
      </div>
    `;
  }
}

customElements.define("mf-profile", MFProfile);
