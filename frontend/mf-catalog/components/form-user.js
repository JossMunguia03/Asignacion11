// Web Component - Formulario de Entidad: Usuarios
class UserForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        div {
          background: #020617;
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 12px;
          padding: 16px;
          max-width: 300px;
        }
        h3 {
          color: white;
          margin-bottom: 12px;
        }
        input {
          width: 100%;
          margin-bottom: 10px;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #1e293b;
          background: #020617;
          color: white;
        }
        button {
          width: 100%;
          background: #2563eb;
          border: none;
          padding: 10px;
          border-radius: 8px;
          color: white;
          cursor: pointer;
        }
      </style>

      <div>
        <h3>Registrar usuario</h3>
        <input placeholder="Nombre" />
        <input placeholder="Correo" />
        <button>Guardar</button>
      </div>
    `
  }
}

customElements.define('user-form', UserForm)
