/* =========================
   Todo App
========================= */

let taskInput = document.getElementById("task-input");
let addButton = document.getElementById("add-button");
let taskList = document.getElementById("task-list");


/* =========================
   Load Tasks
========================= */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


/* =========================
   Display Saved Tasks
========================= */

tasks.forEach(function (task) {

    createTask(task.text, task.completed);

});


/* =========================
   Add Task
========================= */

addButton.addEventListener("click", function () {

    let taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task.");

        return;
    }


    let task = {

        text: taskText,

        completed: false

    };


    tasks.push(task);

    saveTasks();

    createTask(task.text, task.completed);


    taskInput.value = "";

    taskInput.focus();

});


/* =========================
   Enter Key
========================= */

taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addButton.click();

    }

});


/* =========================
   Create Task
========================= */

function createTask(taskText, completed) {

    let taskItem = document.createElement("li");

    taskItem.className = "task-item";


    if (completed) {

        taskItem.classList.add("completed");

    }


    let taskTextElement =
        document.createElement("span");

    taskTextElement.className = "task-text";

    taskTextElement.textContent = taskText;


    /* =========================
       Task Actions
    ========================= */

    let taskActions =
        document.createElement("div");

    taskActions.className = "task-actions";


    /* Complete Button */

    let completeButton =
        document.createElement("button");

    completeButton.className =
        "complete-button";

    completeButton.textContent = "✓";


    completeButton.addEventListener(
        "click",
        function () {

            let taskIndex =
                [...taskList.children]
                .indexOf(taskItem);


            tasks[taskIndex].completed =
                !tasks[taskIndex].completed;


            taskItem.classList.toggle(
                "completed"
            );


            saveTasks();

        }
    );


    /* Edit Button */

    let editButton =
        document.createElement("button");

    editButton.className =
        "edit-button";

    editButton.textContent = "Edit";


    editButton.addEventListener(
        "click",
        function () {

            let newTask =
                prompt(
                    "Edit your task:",
                    taskTextElement.textContent
                );


            if (
                newTask !== null &&
                newTask.trim() !== ""
            ) {

                let taskIndex =
                    [...taskList.children]
                    .indexOf(taskItem);


                tasks[taskIndex].text =
                    newTask.trim();


                taskTextElement.textContent =
                    newTask.trim();


                saveTasks();

            }

        }
    );


    /* Delete Button */

    let deleteButton =
        document.createElement("button");

    deleteButton.className =
        "delete-button";

    deleteButton.textContent = "Delete";


    deleteButton.addEventListener(
        "click",
        function () {

            let taskIndex =
                [...taskList.children]
                .indexOf(taskItem);


            tasks.splice(taskIndex, 1);


            saveTasks();


            taskItem.remove();

        }
    );


    /* Add Buttons */

    taskActions.appendChild(
        completeButton
    );

    taskActions.appendChild(
        editButton
    );

    taskActions.appendChild(
        deleteButton
    );


    /* Add Task */

    taskItem.appendChild(
        taskTextElement
    );

    taskItem.appendChild(
        taskActions
    );


    taskList.appendChild(
        taskItem
    );

}


/* =========================
   Save Tasks
========================= */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}