let todoArrays = []

if(!localStorage.getItem('todos')){
    localStorage.setItem('todos', JSON.stringify(todoArrays))
}

function getItemFromStorage(id){
    return localStorage.getItem(id)
}
function setItemFromStorage(id, item){
    localStorage.setItem(id, JSON.stringify(item))
}

function validate(selector){
    let errCount = 0;
    const inputSection = document.querySelector(selector)
    const inputs = inputSection.querySelectorAll('input')
    inputs.forEach((input) => {
        console.log(input.parentElement.querySelectorAll('.error'))
        if(input.parentElement.querySelectorAll('.error').length > 0){
            input.parentElement.querySelectorAll('.error').forEach((err) => {
                err.remove()
            })
        }
        if(input.value === ''){
            const errorP = document.createElement('p')
            errorP.textContent = 'input must not be empty'
            errorP.classList.add('error')
            errorP.style.color = 'red'
            errorP.style.fontSize = '12px'

            const inputParent = input.parentElement
            inputParent.appendChild(errorP)
            errCount = errCount + 1;
            console.log(`count is ${errCount}`)
        }
    })

    return errCount
}

document.querySelector('.submit').addEventListener('click', addTodo)
function addTodo() {
    const textInput = document.querySelector('#todo-input')
    const dateInput = document.querySelector('#date')
    const randoId = crypto.randomUUID()

    const todoObject = {
        id: randoId,
        text: textInput.value,
        date: dateInput.value
    }

    const isValid = validate('.holder')
    if(isValid === 0){
        const errors = document.querySelectorAll('.error')
        errors.forEach((error) => {
            error.remove()
        })
        todoArrays.push(todoObject)
        setItemFromStorage('todos', todoArrays)
        
        console.log(todoArrays)
    
        renderTodo(randoId)
    
        textInput.value = ''
        dateInput.value = ''
    }

}

function renderTodo(randoId) {
    const textInput = document.querySelector('#todo-input')
    const dateInput = document.querySelector('#date')

    const li = document.createElement('li');
    li.classList.add('todo');

    const p = document.createElement('p');
    p.classList.add('title')
    p.textContent = textInput.value;

    const pDate = document.createElement('p')
    pDate.classList.add('todo-date')
    pDate.textContent = dateInput.value

    const deleteBtn = document.createElement('button')
    deleteBtn.classList.add('delete')
    deleteBtn.textContent = 'delete'
    deleteBtn.setAttribute('data-id', randoId)
    deleteBtn.addEventListener('click', deleteTodo)

    const modify = document.createElement('button')
    modify.classList.add('modify')
    modify.textContent = 'modify'
    modify.addEventListener('click', modifyBtn)

    li.appendChild(p)
    li.appendChild(pDate)
    li.appendChild(deleteBtn)
    li.appendChild(modify)

    document.querySelector('.todos').appendChild(li)
}


function deleteTodo() {
    const id = this.getAttribute('data-id')
    todoArrays.forEach((todo) => {
        if(todo.id === id) {
            const index = todoArrays.indexOf(todo)
            todoArrays.splice(index, 1)
            const li = this.parentElement
            li.remove()
        }
    })
    setItemFromStorage('todos', todoArrays)
}

function removeOverLay(){
    const btn = document.querySelector('.close')
    btn.addEventListener('click', closeOverLay)
}
removeOverLay()
function closeOverLay(){
    const overLay = document.querySelector('.floater')
    overLay.classList.toggle('d-none')
    overLay.removeAttribute('data-id')
}


function modifyBtn(){
    const overLay = document.querySelector('.floater')
    const todoTitle = document.getElementById('todo-title')
    const todoDate = document.getElementById('todo-date')

    if(overLay.classList.contains('d-none')) {
        overLay.classList.toggle('d-none')
    }

    const li = this.closest('li')
    todoTitle.innerText = li.querySelector('.title').innerText
    todoDate.innerText = li.querySelector('.todo-date').innerText

    const deleteBtnDataSet = li.querySelector('.delete').getAttribute('data-id')
    overLay.setAttribute('data-id', deleteBtnDataSet)

}



document.querySelector('.overlay-submit').addEventListener('click', () => {
    const overLayDataset = document.querySelector('.floater').getAttribute('data-id')

    const holder = document.querySelector('.relbase')
    const inputText = holder.querySelector('#todo-input')
    const inputDate = holder.querySelector('#date')

    const lis = document.querySelectorAll('.todo')
    lis.forEach((li) => {
        const deleteBtn = li.querySelector('.delete')
        if(overLayDataset === deleteBtn.getAttribute('data-id')){

            const isValid = validate('.editor')
            if(isValid === 0){
                li.querySelector('.title').innerText = inputText.value
                li.querySelector('.todo-date').innerText = inputDate.value
    
                todoArrays.forEach((todo) => {
                    if(todo.id === overLayDataset) {
                        todo.text = inputText.value
                        todo.date = inputDate.value
                    }
                })
    
                setItemFromStorage('todos', todoArrays)
    
                inputText.value = ''
                inputDate.value = ''
    
                closeOverLay()
            }
        }
    })

    console.log(todoArrays)
})

window.onload = () => {
    const todosFromStorage = JSON.parse(getItemFromStorage('todos'))

    todoArrays = todosFromStorage
    todosFromStorage.forEach((todo) => {
        const li = document.createElement('li');
        li.classList.add('todo');
        const p = document.createElement('p');
        p.classList.add('title')
        p.textContent = todo.text

        const pDate = document.createElement('p')
        pDate.classList.add('todo-date')
        pDate.textContent = todo.date

        const deleteBtn = document.createElement('button')
        deleteBtn.classList.add('delete')
        deleteBtn.textContent = 'delete'
        deleteBtn.setAttribute('data-id', todo.id)
        deleteBtn.addEventListener('click', deleteTodo)

        const modify = document.createElement('button')
        modify.classList.add('modify')
        modify.textContent = 'modify'
        modify.addEventListener('click', modifyBtn)

        li.appendChild(p)
        li.appendChild(pDate)
        li.appendChild(deleteBtn)
        li.appendChild(modify)

        document.querySelector('.todos').appendChild(li)
    })
}

// console.log(document.querySelectorAll("input"))