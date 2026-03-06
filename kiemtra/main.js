let tasks = ["Quét nhà", "Giặt quần áo"];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const btnAdd = document.querySelector("#btn");

let renderList = () => {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  });
};

let addTask = () => {
  let taskName = taskInput.value.trim();

  if (taskName === "") {
    alert("Vui lòng nhập tên công việc!");
    return;
  }

  tasks.push(taskName);

  renderList();

  taskInput.value = "";
};

btnAdd.addEventListener("click", addTask);

renderList();
