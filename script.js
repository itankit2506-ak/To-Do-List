// JavaScript: Interaction Logic
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function addTask() {
    const taskText = input.value;

    // Check if input is empty
    if (taskText.trim() === "") return; 

    // Create a new <li> element
    const li = document.createElement("li");
    
    // Add text and the delete button to the <li>
    li.innerHTML = `
        ${taskText} 
        <button class="delete-btn">X</button>
    `;
    
    // Add the delete functionality to the new button
    li.querySelector(".delete-btn").addEventListener("click", function() {
        li.remove();
    });

    // Append the new task to the list
    taskList.appendChild(li);

    // Clear and focus the input for the next task
    input.value = "";
    input.focus();
}

// Trigger function when button is clicked
addBtn.addEventListener("click", addTask);

// Bonus: Allow pressing "Enter" key to add task
input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});