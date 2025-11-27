const content = document.getElementById('content')

window.navigate = (path) => {
  history.pushState({}, '', path)
  render()
}

function render() {
  content.innerHTML = ''

  switch (location.pathname) {
    case '/':
      content.innerHTML = `<mf-home></mf-home>`
      break
    case '/catalog':
      content.innerHTML = `<mf-catalog></mf-catalog>`
      break
    case '/profile':
      content.innerHTML = `<mf-profile></mf-profile>`
      break
  }
}

render()
