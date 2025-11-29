class ProductForm extends HTMLElement {
  connectedCallback() {
    this.render()
  }

  render() {
    this.innerHTML = `
      <style>
        form { display:flex; gap:12px; align-items:center; margin-bottom:16px; }
        input { background:#020617; color:#e6eef8; border:1px solid #122235; padding:10px 12px; border-radius:8px; width:100% }
        button { background:#2563eb; color:white; padding:10px 14px; border-radius:8px; border:0; cursor:pointer }
        button:active { transform:translateY(1px) }
      </style>
      <form id="form">
        <input name="name" placeholder="Nombre producto" required />
        <input name="stock" type="number" placeholder="Stock" required />
        <button type="submit">Guardar</button>
      </form>
      <div id="msg" style="color:#94a3b8;font-size:13px"></div>
    `
    this.querySelector('#form').addEventListener('submit', e => this.onSubmit(e))
  }

  async onSubmit(e) {
    e.preventDefault()
    const form = e.target
    const name = form.name.value.trim()
    const stock = Number(form.stock.value)
    if (!name) return
    try {
      this.querySelector('#msg').textContent = 'Guardando...'
      const res = await fetch(`${window.API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ name, stock })
      })
      if (!res.ok) throw new Error('Error al guardar')
      form.reset()
      this.querySelector('#msg').textContent = 'Guardado ✔'
      window.dispatchEvent(new Event('product-changed'))
      setTimeout(()=> this.querySelector('#msg').textContent = '', 1400)
    } catch(err) {
      this.querySelector('#msg').textContent = 'Error: ' + err.message
    }
  }
}
customElements.define('product-form', ProductForm)
