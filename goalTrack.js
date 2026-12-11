let goals = JSON.parse(localStorage.getItem("goals")) || [];
console.log(goals);
if (!Array.isArray(goals)) {
    goals = [];
}
let editingGoalsId = null;

const addGoal = document.getElementById("addGoal");
const goalModal = document.getElementById("goalModal");
const closeBtn = document.getElementById("closeBtn");
const addGoalConfirm = document.getElementById("addGoalConfirm")
const goalPriority = document.getElementById("goalPriority")
const goalDate = document.getElementById("goalDate")
const goalCategory = document.getElementById("goalCategory")
const goalTitle = document.getElementById("goalTitle")
const goalForm = document.getElementById("goalForm")
const goalContainer = document.getElementById("goalContainer");


addGoal.addEventListener("click", () => {
    goalModal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    goalModal.style.display = "none";
});
goalForm.addEventListener("submit", function(e){

    e.preventDefault();

   const goal = {

    id: Date.now(),

    title: goalTitle.value,

    category: goalCategory.value,

    targetDate: goalDate.value,

    priority: goalPriority.value,

    status: "Pending"
    };

   if(editingGoalsId === null){

    goals.push(goal);

}else{

    const index = goals.findIndex(goal => goal.id === editingGoalsId);

    goals[index] = {

        ...goal,

        id: editingGoalsId

    };

    editingGoalsId = null;

}

    localStorage.setItem("goals", JSON.stringify(goals)) ;

    displayGoals();

    goalForm.reset();

    goalModal.style.display = "none";

});

function displayGoals() {

    goalContainer.innerHTML = "";

    goals.forEach(goal => {

        const card = document.createElement("div"); // <-- ADD THIS

        card.classList.add("goal-card");

        card.innerHTML = `
            <h3>${goal.title}</h3>
            <p><strong>Category:</strong> ${goal.category}</p>
            <p><strong>Tagret Date:</strong> ${goal.targetDate}</p>
            <p><strong>Priority:</strong> ${goal.priority}</p>
            <p><strong>Status:</strong> ${goal.status}</p>

            <button onclick="editGoal(${goal.id})">✏ Edit</button>
            <button onclick="deleteGoal(${goal.id})">🗑 Delete</button>
            <button onclick="finishGoal(${goal.id})">✅ Finished</button>
        `;

        goalContainer.appendChild(card);
        
            if(goal.status === "Completed"){
    card.classList.add("completed");}

            })};

function deleteGoal(id) {
goals = goals.filter(goal => goal.id !== id);

localStorage.setItem("goals", JSON.stringify(goals));

displayGoals();
}
function editGoal(id){

    const goal = goals.find(goal => goal.id === id);

    goalTitle.value = goal.title;
    goalCategory.value = goal.category;
    goalDate.value = goal.targetDate;
    goalPriority.value = goal.priority;

    editingGoalsId = id;

    goalModal.style.display = "flex";

}
function finishGoal(id){

    const goal = goals.find(goal => goal.id === id);

    goal.status = "Completed";

    localStorage.setItem("goals", JSON.stringify(goals));

    displayGoals();
}

document.addEventListener("DOMContentLoaded", () => {
    displayGoals()
});