const server = document.querySelector('#server')
const serverWindow = document.querySelector('#serverWindow')
const folder = document.querySelector('#folder')
const calc = document.querySelector('#calc')
const explorer = document.querySelector('#browser')
const skype = document.querySelector('#skypeWindow')
const windowBrowser = document.querySelector('#browser')
const desktopFooterItem = document.querySelectorAll('.desktopFooterItem')
const newWindow = document.querySelector('.newWindow')

function trocarTema(tema) {
    document.getElementById('styleWindows').href = `style/${tema}.css`;
    localStorage.setItem('temaEscolhido', tema);
}

function takeId(element) {
  let id = document.getElementById(element.id)
  switch(element.id){
  case "explorer":
    switchWindow(explorer)
  break;
  case "folder":
    switchWindow(folder)
  break;
  case "skype":
    switchWindow(skype)
  break;
  case "server":
    switchWindow(serverWindow)
  }
}

function switchWindow(window) {
  if (window.style.display === "none") {
    window.style.display = "block";
  } else {
    window.style.display = "none";
  }
}

function reduceFolder() {
  reduceWindow(folder)
}

function reduceBrowser() {
  reduceWindow(explorer)
}

function redeWindowButton() {
  const window = document.querySelector(`#${this.element.id}`)
  reduceWindow(window)
}

function reduceWindow(window) { 
  let windowWidth = window.offsetWidth
  if(windowWidth < 900){
      window.style.width = "100%"
      window.style.height = "100%"
  } else {
      window.style.width = "500px"
      window.style.height = "600px"
  }
}

function atualizarRelogio() {
  const agora = new Date();
  const horas = agora.getHours().toString().padStart(2, '0');
  const minutos = agora.getMinutes().toString().padStart(2, '0');
  const segundos = agora.getSeconds().toString().padStart(2, '0');

  const horaFormatada = `${horas}:${minutos}:${segundos}`;
  document.getElementById('relogio').textContent = horaFormatada;
  }
  setInterval(atualizarRelogio, 1000);
  atualizarRelogio();

