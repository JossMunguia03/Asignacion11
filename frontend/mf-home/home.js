class MFHome extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .card {
          background: #fff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }

        .card h3 {
          margin-bottom: 10px;
          color: #1f3c88;
        }
      </style>

      <h1>Dashboard</h1>
      <p>Resumen general del sistema</p>

      <div class="cards">
        <div class="card">
          <h3>Usuarios</h3>
          <p>25 registrados</p>
        </div>
        <div class="card">
          <h3>Productos</h3>
          <p>120 disponibles</p>
        </div>
        <div class="card">
          <h3>Movimientos</h3>
          <p>35 esta semana</p>
        </div>
      </div>
    `;
  }
}

customElements.define("mf-home", MFHome);
