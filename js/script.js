const localStorageKey = 'ultrafocus-tasks'

const lists = document.getElementById('list')

const botao = document.getElementById('btn')


function createTaskElement(tarefa) {

    const lista = document.createElement('li')

    lista.textContent = tarefa.nome

    if (tarefa.concluida) {
        lista.classList.add('concluida')
    }


    // 3. Criar o botão de concluir
    const buttonConcluir = document.createElement('button')
    buttonConcluir.innerHTML += `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check2-circle" viewBox="0 0 16 16">
  <path d="M2.5 8a5.5 5.5 0 0 1 8.25-4.764.5.5 0 0 0 .5-.866A6.5 6.5 0 1 0 14.5 8a.5.5 0 0 0-1 0 5.5 5.5 0 1 1-11 0"/>
  <path d="M15.354 3.354a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0z"/>
</svg>`
    buttonConcluir.type = 'button'
    lista.appendChild(buttonConcluir)
    buttonConcluir.addEventListener('click', function () {
        lista.classList.toggle('concluida')

        tarefa.concluida = !tarefa.concluida

        updateTaskStatus(tarefa)
    })
    // 4. Criar o botão de excluir
    const dbutton = document.createElement('button')
    dbutton.innerHTML += `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
</svg>`
    dbutton.type = 'button'
    dbutton.setAttribute('aria-label', 'Excluir tarefa')

    lista.appendChild(dbutton)
    dbutton.addEventListener('click', function () {
        lista.remove()
        deleteButton(tarefa)

    })

    // 5. Devolver o elemento criado
    return lista
}

function clickbtn() {
    let input = document.getElementById('inputNewValue')
    let valor = input.value.trim()

    if (valor === '') {
        return
    }

    let novaTarefa = {
        nome: valor,
        concluida: false
    }

    const novaLista = createTaskElement(novaTarefa)

    lists.appendChild(novaLista)

    input.value = ''
    saveTasks(novaTarefa)
}

function saveTasks(novaTarefa) {
    const values = JSON.parse(
        localStorage.getItem(localStorageKey) || "[]"
    )

    values.push(novaTarefa)

    localStorage.setItem(
        localStorageKey,
        JSON.stringify(values)
    )
}

function loadTasks() {
    const values = JSON.parse(
        localStorage.getItem(localStorageKey) || "[]"
    )

    values.forEach(function(tarefa) {
        const novaLista = createTaskElement(tarefa)
        lists.appendChild(novaLista)
    })
}

function deleteButton(novaTarefa) {
    const values = JSON.parse(
        localStorage.getItem(localStorageKey) || "[]"
    )

    const novasTarefas = values.filter(function(tarefa) {
        return tarefa.nome !== novaTarefa.nome
    })

    localStorage.setItem(
        localStorageKey,
        JSON.stringify(novasTarefas)
    )
}

function updateTaskStatus(tarefaAtualizada) {
    const values = JSON.parse(
        localStorage.getItem(localStorageKey) || "[]"
    )

    values.forEach(function(tarefa) {
        if (tarefa.nome === tarefaAtualizada.nome) {
            tarefa.concluida = tarefaAtualizada.concluida
        }
    })

    localStorage.setItem(
        localStorageKey,
        JSON.stringify(values)
    )
}

botao.addEventListener('click', clickbtn)
loadTasks()