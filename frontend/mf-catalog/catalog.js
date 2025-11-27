class MFCatalog extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
          background: #fff;
          border-radius: 10px;
          overflow: hidden;
        }

        th, td {
          padding: 12px;
          text-align: left;
        }

        th {
          background-color: #1f3c88;
          color: white;
        }

        tr:nth-child(even) {
          background-color: #f2f2f2;
        }
      </style>

      <h1>Catálogo</h1>
      <p>Listado de productos</p>

      <table>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Stock</th>
        </tr>
        <tr>
          <td>1</td>
          <td>Producto A</td>
          <td>10</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Producto B</td>
          <td>5</td>
        </tr>
      </table>
    `;
  }
}

customElements.define("mf-catalog", MFCatalog);
