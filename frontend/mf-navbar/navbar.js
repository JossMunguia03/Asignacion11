const nav = document.getElementById('navbar')

nav.innerHTML = `
  <nav style="background:#1976d2;padding:10px">
    <a href="/" style="color:white;margin-right:15px">Home</a>
    <a href="/catalog" style="color:white;margin-right:15px">Catálogo</a>
    <a href="/profile" style="color:white">Perfil</a>
  </nav>
`

document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault()
    history.pushState({}, '', link.getAttribute('href'))
    window.dispatchEvent(new PopStateEvent('popstate'))
  })
})
