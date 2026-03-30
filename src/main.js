import { nanoid } from "nanoid";
import './style.css'
import copy from 'clipboard-copy';
//console.log(nanoid());

//console.log('Hello world');

const passwordBtnEl = document.querySelector('button')
const displayPasswordEl = document.querySelector('h2')
const btnCopy = document.querySelector('#copy')

passwordBtnEl.addEventListener('click', () =>{
    const randomPassword = nanoid()
    displayPasswordEl.innerHTML = randomPassword;
    
})

displayPasswordEl.addEventListener('click', (event) => {
  copy(event.target.innerHTML);
  alert('Senha copiada!');
});


btnCopy.addEventListener('click', (event) => {
    const senha = displayPasswordEl.innerText

    if (senha === '...') {
      alert('Gere uma senha primeiro!')
      return
      }

    copy(senha)
    // Se não tivesse a biblioteca, ficaria 
    // navigator.clipboard.writeText(senha)

    btnCopy.innerText = 'Copiado!'

    setTimeout(() => {
      btnCopy.innerText = 'Copiar'
    }, 2000)
})

