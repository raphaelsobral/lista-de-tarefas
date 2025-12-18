const addBtn = document.getElementById('btn-criar');
const inputBar = document.getElementById('input');
const errorMsg = document.getElementById('errorMsg');
const tasksList = document.getElementById('tasks');
const LOCAL_STORAGE_KEY = 'myToDoList';
let totalTasks = loadTasks();
let count = document.getElementById('contagem');

function saveTasks(tasks) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
    const stringTasks = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stringTasks ? JSON.parse(stringTasks)  : [];
}

function renderTasks() {
    tasksList.innerHTML = "";
    totalTasks.forEach(task => {
        const newTask = document.createElement('li');
        newTask.dataset.id = task.id;
        newTask.innerHTML = `<div class="item">
                                    <input type="checkbox"
                                    class="checkbox"  id="checkbox-${task.id}" ${task.checked ? 'checked' : ''}>
                                    <div class="list-title">
                                        <p>${task.title}</p>
                                        <span>${task.date}</span>
                                    </div>
                                </div>
                                <button class="del-btn" data-task-id="${task.id}"><i class="fa-solid fa-trash"></i></button>
                            </div>`;

                            const checkbox = newTask.querySelector('.checkbox');
                            checkbox.addEventListener('change', function(e){
                                task.checked = checkbox.checked;
                                saveTasks(totalTasks);
                            })

                            const delBtn = newTask.querySelector('.del-btn');
                            delBtn.addEventListener('click', function(e) {
                                totalTasks = totalTasks.filter(t => t.id !== task.id);
                                saveTasks(totalTasks);
                                renderTasks();
                                updateNotesCount();
                            });

                            tasksList.prepend(newTask);
    });
}

function updateNotesCount(){
    const taskNumbs = totalTasks.length;
    count.innerText = taskNumbs === 1 ? "1 nota" : `${taskNumbs} notas`;
    if (taskNumbs > 0){
        tasksList.classList.add('bottom');
    } else {
        tasksList.classList.remove('bottom');
    }
}

renderTasks();
updateNotesCount();

addBtn.addEventListener('click', function(e){
    e.preventDefault();
    if (inputBar.value.trim() === ''){
        errorMsg.textContent = 'Nada foi adicionado.';
        return;
    } else {
        const editDate = new Date();
        const dateForm = editDate.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });

        const newTask = {
            id: Date.now(),
            title: inputBar.value.trim(),
            date: dateForm,
            checked: false
        };''
        
        totalTasks.push(newTask);
        saveTasks(totalTasks);
        renderTasks();
        updateNotesCount();

        inputBar.value = '';
        errorMsg.textContent = '';
    }
})
