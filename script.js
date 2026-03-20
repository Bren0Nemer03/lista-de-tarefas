let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function salvarLocalStorage() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function renderizar() {
  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = tarefa;

    const btn = document.createElement('button');
    btn.textContent = 'X';
    btn.className = 'remove';
    btn.onclick = () => removerTarefa(index);

    li.appendChild(span);
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function adicionarTarefa() {
  const input = document.getElementById('tarefa');
  const texto = input.value.trim();

  if (texto === '') {
    alert('Digite uma tarefa!');
    return;
  }

  tarefas.push(texto);
  salvarLocalStorage();
  renderizar();
  input.value = '';
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  salvarLocalStorage();
  renderizar();
}

function limparTudo() {
  tarefas = [];
  salvarLocalStorage();
  renderizar();
}

renderizar();