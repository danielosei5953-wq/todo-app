const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Mark completed when clicked
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  // Delete task when button clicked
  deleteBtn.addEventListener("click", function (event) {
    event.stopPropagation(); // prevents marking completed
    li.remove();
  });

  // Add button to list item
  li.appendChild(deleteBtn);

  // Add list item to list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
}

// Add task when button clicked
addTaskBtn.addEventListener("click", addTask);

// Add task when Enter key pressed
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});