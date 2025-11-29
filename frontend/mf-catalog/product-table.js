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
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const products = await res.json()
      if (!products.length) { area.innerHTML = `<div style="color:#94a3b8">No hay productos.</div>`; return }
      area.innerHTML = `
        <style>
          table { width:100%; border-collapse:collapse; background:linear-gradient(180deg,#020617,#041025); border-radius:12px; overflow:hidden }
          th { background:#071a2b; color:#7dd3fc; text-align:left; padding:12px; font-size:13px }
          td { padding:12px; border-bottom:1px solid rgba(255,255,255,0.03); color:#e6eef8 }
          tr:hover td { background: rgba(255,255,255,0.02) }
          .delete { background:#dc2626; color:white; border:0; padding:6px 8px; border-radius:6px; cursor:pointer }
        </style>

        <table>
          <thead><tr><th>ID</th><th>Nombre</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            ${products.map(p => `<tr><td>${p.id}</td><td>${p.name}</td><td>${p.stock}</td><td><button data-id="${p.id}" class="delete">Eliminar</button></td></tr>`).join('')}
          </tbody>
        </table>
      `
      this.querySelectorAll('button.delete').forEach(b => b.addEventListener('click', () => this.remove(b.dataset.id)))
    } catch (err) {
      area.innerHTML = `<div style="color:#b00020">Error: ${err.message}</div>`
    }
  }

  async remove(id) {
    if (!confirm('Eliminar producto?')) return
    await fetch(`${window.API_BASE}/products/${id}`, { method:'DELETE' })
    window.dispatchEvent(new Event('product-changed'))
  }
}
customElements.define('product-table', ProductTable)
