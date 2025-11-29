// Web Component - Formulario de Entidad: Productos
class ProductForm extends HTMLElement {
  connectedCallback() {
    this.render()
  }

  render() {
    this.innerHTML = `
      <style>
        form {
          background: #020617;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 16px;
          display: grid;
          gap: 12px;
        }

        h3 {
          margin: 0;
          color: #e5e7eb;
        }

        input {
          background: #020617;
          border: 1px solid #1e293b;
          padding: 10px;
          border-radius: 8px;
          color: white;
        }

        button {
          background: #2563eb;
          border: none;
          padding: 10px;
          border-radius: 8px;
          color: white;
          cursor: pointer;
        }

        button:hover {
          background: #1d4ed8;
        }
      </style>

      <form>
        <h3>Registrar producto</h3>
        <input id="name" placeholder="Nombre del producto" required />
        <input id="price" type="number" placeholder="Precio" required />
        <button>Guardar</button>
      </form>
    `

    this.querySelector('form').addEventListener('submit', e => {
      e.preventDefault()
      this.save()
    })
  }

  async save() {
    const name = this.querySelector('#name').value
    const price = this.querySelector('#price').value

    await fetch(`${window.API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price })
    })

    window.dispatchEvent(new Event('product-changed'))
    this.querySelector('form').reset()
  }
}

customElements.define('product-form', ProductForm)
