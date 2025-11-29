// Micro-Frontend: Catálogo
// Orquestador de componentes (Formulario + Vista)
// Web Components Architecture

class MFCatalog extends HTMLElement {
  connectedCallback() {
    this.render()
  }

  render() {
    this.innerHTML = `
      <style>
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        h1 {
          margin: 0;
          color: #e5e7eb;
        }

        .small {
          font-size: 13px;
          color: #94a3b8;
        }

        .section {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 20px;
          align-items: start;
        }

        @media(max-width: 900px) {
          .section {
            grid-template-columns: 1fr;
          }
        }
      </style>

      <div class="page-header">
        <div>
          <h1>Catálogo</h1>
          <div class="small">Gestión de productos</div>
        </div>
        <div class="small">Acciones</div>
      </div>

      <div class="section">
        <product-form></product-form>
        <product-table></product-table>
      </div>
    `
  }
}

customElements.define('mf-catalog', MFCatalog)
