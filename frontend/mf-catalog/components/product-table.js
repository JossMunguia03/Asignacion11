// Web Component - Vista de Entidad: Productos
class ProductTable extends HTMLElement {
  connectedCallback() {
    this.render()
    this.load()
    window.addEventListener('product-changed', () => this.load())
  }

  render() {
    this.innerHTML = `<div id="area"></div>`
  }

  async load() {
    const area = this.querySelector('#area')

    try {
      area.innerHTML = `<div style="color:#94a3b8">Cargando productos...</div>`
      const res = await fetch(`${window.API_BASE}/products`)
      const products = await res.json()

      if (!products.length) {
        area.innerHTML = `<div style="color:#94a3b8">No hay productos</div>`
        return
      }

      area.innerHTML = `
        <style>
          table {
            width: 100%;
            border-collapse: collapse;
            background: linear-gradient(180deg,#020617,#041025);
            border-radius: 8px;
            overflow: hidden;
          }
          th {
            background: #071a2b;
            color: #7dd3fc;
            padding: 12px;
            text-align: left;
          }
          td {
            padding: 12px;
            border-bottom: 1px solid rgba(255,255,255,.05);
            color: #e6eef8;
          }
          tr:hover td {
            background: rgba(255,255,255,.03);
          }
          button {
            background: #dc2626;
            border: none;
            padding: 6px 10px;
            border-radius: 6px;
            color: white;
            cursor: pointer;
          }
        </style>

        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${products.map(p => `
              <tr>
                <td>${p.name}</td>
                <td>$${p.price}</td>
                <td><button onclick="deleteProduct(${p.id})">Eliminar</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `
    } catch {
      area.innerHTML = `<div style="color:red">Error cargando productos</div>`
    }
  }
}

window.deleteProduct = async id => {
  await fetch(`${window.API_BASE}/products/${id}`, { method: 'DELETE' })
  window.dispatchEvent(new Event('product-changed'))
}

customElements.define('product-table', ProductTable)
