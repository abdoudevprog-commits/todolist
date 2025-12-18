let ToDoInput = document.querySelector(".ToDoInput");
let subButton = document.querySelector(".subButton");
let todo = document.querySelector(".todo");
let wasDO = document.querySelector(".wasDO");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function createTask(text, done = false) {
    let lediv = document.createElement("div");
    lediv.className = "lediv";
    lediv.innerHTML = `
        <input type="checkbox" class="checkit" ${done ? "checked" : ""}>
        <p>${text}</p>
    `;

    let checkit = lediv.querySelector(".checkit");

    if (done) {
        wasDO.appendChild(lediv);
    } else {
        todo.appendChild(lediv);
    }

    checkit.addEventListener("change", function () {
        let task = tasks.find(t => t.text === text);
        task.done = checkit.checked;

        if (checkit.checked) {
            todo.removeChild(lediv);
            wasDO.appendChild(lediv);
        } else {
            wasDO.removeChild(lediv);
            todo.appendChild(lediv);
        }
        saveTasks();
    });


    lediv.addEventListener("mouseenter", function () {
        let btn = document.createElement("button");
        btn.textContent = "X";
        btn.className = "deleteBtn";
        btn.style.marginLeft = "10px";
        lediv.appendChild(btn);

        btn.addEventListener("click", function () {
            lediv.remove();
            tasks = tasks.filter(t => t.text !== text);
            saveTasks();
        });
    });

    lediv.addEventListener("mouseleave", function () {
        let btn = lediv.querySelector(".deleteBtn");
        if (btn) btn.remove();
    });
}

tasks.forEach(task => {
    createTask(task.text, task.done);
});



subButton.onclick = function () {
    if (ToDoInput.value === "") {
        alert("you have to enter a data");
        return;
    }

    let newTask = {
        text: ToDoInput.value,
        done: false
    };

    tasks.push(newTask);
    saveTasks();
    createTask(newTask.text, false);

    ToDoInput.value = "";
};
