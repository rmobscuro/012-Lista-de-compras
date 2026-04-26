// Variáveis para selecionar elementos
const form = document.querySelector('form');
const input = document.getElementById('item');
const list = document.getElementById('List');
const alertDiv = document.querySelector('.alertRemove');
const closeBtn = alertDiv.querySelector('img[alt="Ícone de fechar"]');

// Evento para adicionar item
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const itemText = input.value.trim();
  if (itemText === '') return; // Impede itens vazios

  // Capitalizar primeira letra e deixar o resto minúsculo
  const capitalizedText = itemText.charAt(0).toUpperCase() + itemText.slice(1).toLowerCase();

  // Criar novo item
  const li = document.createElement('li');
  li.className = 'itemList';
  li.innerHTML = `
    <input type="checkbox">
    <span>${capitalizedText}</span>
    <img src="assets/recycle.svg" alt="Lixeira">
  `;

  // Adicionar à lista
  list.appendChild(li);

  // Limpar input
  input.value = '';
});

// Evento para marcar/desmarcar item como concluído
list.addEventListener('change', (event) => {  // O 'change' detecta a mudança no checkbox
  if (event.target.type === 'checkbox') { // O .target identifica qual checkbox foi alterado
    const li = event.target.parentElement; // O .parentElement seleciona o elemento pai do checkbox, que é o <li>
    if (event.target.checked) {
      li.classList.add('completed');
    } else {
      li.classList.remove('completed');
    }
  }
});

// Função para mostrar alerta
function showAlert() {
  alertDiv.classList.remove('hide');
  setTimeout(() => {
    alertDiv.classList.add('hide');
  }, 3000); // Esconde após 3 segundos
}

// Evento para remover item ao clicar na lixeira
list.addEventListener('click', (event) => {
  if (event.target.alt === 'Lixeira') {
    event.target.parentElement.remove();
    showAlert(); // Chama a função para mostrar o alerta de remoção
  }
});

// Evento para fechar alerta ao clicar no X
closeBtn.addEventListener('click', () => {
  alertDiv.classList.add('hide');
});