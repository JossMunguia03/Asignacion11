class MFNavbar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        nav a {
          display: block;
          padding: 14px;
          margin-bottom: 10px;
          border-radius: 8px;
          color: white;
          text-decoration: none;
          font-weight: 500;
        }

        nav a:hover {
          background-color: #2954c7;
        }
      </style>

      <h2>Ventas WEB Express </h2>

      <nav>
        <a href="/" data-link="/">🏠 Home</a>
        <a href="/catalog" data-link="/catalog">📦 Catálogo</a>
        <a href="/profile" data-link="/profile">👤 Perfil</a>
      </nav>
    `;

    this.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        window.navigate(link.dataset.link);
      });
    });
  }
}

customElements.define("mf-navbar", MFNavbar);
