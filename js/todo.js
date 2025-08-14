async function displaytodos() {
    const todos = await fetch('https://jsonplaceholder.typicode.com/todos');
    const data = await todos.json();

    let todocontainer = document.getElementById('todo-container');
    todocontainer.innerHTML = "";

    data.forEach(todo => {
        todocontainer.innerHTML += `
        <div class="col-sm-12 col-md-6 col-lg-4 mb-3">
            <div class="card text-bg-light h-100 shadow-sm">
                <div class="card-header">Todo ID: ${todo.id}</div>
                <div class="card-body">
                    <h5 class="card-title">${todo.title}</h5>
                    <p class="card-text">Todo details go here.</p>
                    <input type="checkbox" class="checkbox" ${todo.completed ? 'checked' : ''}>
                </div>
            </div>
        </div>`;
    });

    let checkboxes = todocontainer.querySelectorAll("input[type='checkbox']");
    let countcheckbox = 0; 

    function checkFiveTasks() {
        return new Promise((resolve) => {
            checkboxes.forEach(checkbox => {
                checkbox.addEventListener("change", function () {
                    if (this.checked && !this.dataset.counted) {
                        countcheckbox++;
                        this.dataset.counted = "true";
                    } else if (!this.checked && this.dataset.counted) {
                        countcheckbox--;
                        this.dataset.counted = "";
                    }

                    if (countcheckbox === 5) {
                        resolve();
                    }
                });
            });
        });
    }

    checkFiveTasks().then(() => {
        let myModal = new bootstrap.Modal(document.getElementById('exampleModalToggle'));
        myModal.show();
    });
}

displaytodos();
