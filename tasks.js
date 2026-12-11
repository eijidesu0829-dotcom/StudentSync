let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
console.log(tasks);
let editingTaskId = null;

const addTask = document.getElementById("addTask");
const taskModal = document.getElementById("taskModal");
const closeBtn = document.getElementById("closeBtn");
const addTaskConfirm = document.getElementById("addTaskConfirm")
const taskPriority = document.getElementById("taskPriority")
const taskDate = document.getElementById("taskDate")
const taskSubject = document.getElementById("taskSubject")
const taskTitle = document.getElementById("taskTitle")
const taskForm = document.getElementById("taskForm")
const taskContainer = document.getElementById("taskContainer");

tasks.forEach(task => {

    const card = document.createElement("div");

    card.classList.add("task-card");

});


addTask.addEventListener("click", () => {
    taskModal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    taskModal.style.display = "none";
});
taskForm.addEventListener("submit", function(e){

    e.preventDefault();

    const task = {
        id: Date.now(),
        title: taskTitle.value,
        subject: taskSubject.value,
        dueDate: taskDate.value,
        priority: taskPriority.value,
        status: "Pending"
    };

   if(editingTaskId === null){

    tasks.push(task);

}else{

    const index = tasks.findIndex(task => task.id === editingTaskId);

    tasks[index] = {

        ...task,

        id: editingTaskId

    };

    editingTaskId = null;

}

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    taskForm.reset();

    taskModal.style.display = "none";

});

function displayTasks() {

    taskContainer.innerHTML = "";

    tasks.forEach(task => {

        const card = document.createElement("div"); // <-- ADD THIS

        card.classList.add("task-card");

        card.innerHTML = `
            <h3>${task.title}</h3>
            <p><strong>Subject:</strong> ${task.subject}</p>
            <p><strong>Due Date:</strong> ${task.dueDate}</p>
            <p><strong>Priority:</strong> ${task.priority}</p>
            <p><strong>Status:</strong> ${task.status}</p>

            <button onclick="editTask(${task.id})">✏ Edit</button>
            <button onclick="deleteTask(${task.id})">🗑 Delete</button>
            <button onclick="finishTask(${task.id})">✅ Finished</button>

        `;

        taskContainer.appendChild(card);
        
            if(task.status === "Completed"){
    card.classList.add("completed");}

            })};

function deleteTask(id) {
tasks = tasks.filter(task => task.id !== id);

localStorage.setItem("tasks", JSON.stringify(tasks));

displayTasks();
}
function editTask(id){

    const task = tasks.find(task => task.id === id);

    taskTitle.value = task.title;
    taskSubject.value = task.subject;
    taskDate.value = task.dueDate;
    taskPriority.value = task.priority;

    editingTaskId = id;

    taskModal.style.display = "flex";

}
function finishTask(id){

    const task = tasks.find(task => task.id === id);

    task.status = "Completed";

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}
console.log("Saving:", tasks);
console.log(typeof tasks);
localStorage.setItem("tasks", JSON.stringify(tasks));

taskForm.reset();

taskModal.style.display = "none";

document.addEventListener("DOMContentLoaded", () => {
    displayTasks()
});