// register.js

class UserRegister extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {
        this.render();
        this.addEvents();
    }

    addEvents() {
        const form = this.shadowRoot.querySelector("#formRegister");

        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const userData = {
                nombre: this.shadowRoot.querySelector("#nombre").value,
                email: this.shadowRoot.querySelector("#email").value,
                password: this.shadowRoot.querySelector("#password").value
            };

            try {
                const res = await fetch("http://localhost:3000/usuarios/registro", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(userData)
                });

                const data = await res.json();

                if (!res.ok) {
                    alert("Error: " + data.message);
                    return;
                }

                alert("Usuario registrado con éxito");

                this.dispatchEvent(
                    new CustomEvent("registro-exitoso", {
                        detail: data,
                        bubbles: true,
                        composed: true
                    })
                );

                form.reset();

            } catch (err) {
                alert("Error al registrar usuario: " + err.message);
            }
        });
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    width: 100%;
                    background: linear-gradient(135deg, #4f46e5, #3b82f6);
                    font-family: "Segoe UI", sans-serif;
                }

                .card {
                    background: white;
                    padding: 35px;
                    border-radius: 16px;
                    width: 360px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
                    animation: fadeIn 0.7s ease;
                }

                h2 {
                    text-align: center;
                    margin-bottom: 20px;
                    color: #1f2937;
                    font-size: 26px;
                    letter-spacing: 1px;
                }

                label {
                    font-weight: 600;
                    color: #374151;
                    margin-bottom: 6px;
                    display: block;
                }

                input {
                    width: 100%;
                    padding: 10px;
                    border-radius: 8px;
                    border: 1px solid #9ca3af;
                    margin-bottom: 15px;
                    transition: all 0.2s ease;
                    font-size: 14px;
                }

                input:focus {
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 3px rgba(59,130,246,0.3);
                    outline: none;
                }

                button {
                    width: 100%;
                    padding: 12px;
                    background: #2563eb;
                    border: none;
                    color: white;
                    font-size: 16px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.2s ease;
                }

                button:hover {
                    background: #1d4ed8;
                    transform: translateY(-2px);
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            </style>

            <div class="card">
                <h2>Registro de Usuario</h2>
                <form id="formRegister">
                    <label>Nombre</label>
                    <input type="text" id="nombre" required />

                    <label>Email</label>
                    <input type="email" id="email" required />

                    <label>Contraseña</label>
                    <input type="password" id="password" required />

                    <button type="submit">Registrar</button>
                </form>
            </div>
        `;
    }
}

customElements.define("user-register", UserRegister);

