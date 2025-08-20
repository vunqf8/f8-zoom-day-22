const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// Button
const addBtn = $(".add-btn");
const addTaskModal = $("#addTaskModal");
const cancelModalBtn = $(".cancel-btn");
const closeBtn = $(".modal-close");
const submitFormBtn = addTaskModal.querySelector('button[type="submit"]');

const tabList = $(".tab-list");
const searchInput = $(".search-input");

// Form
const todoForm = $(".todo-app-form");
const taskTitle = $("#taskTitle");
const todoList = $(".task-grid");

let editIndex = null;

function openModal() {
  addTaskModal.classList.add("show");

  setTimeout(() => {
    taskTitle.focus();
  }, 500);
}

function closeModal() {
  addTaskModal.classList.remove("show");

  addTaskModal.querySelector(".modal").scrollTop = 0;

  editIndex = null;
  todoForm.reset();
}

addTaskModal.addEventListener("click", (event) => {
  // nếu click không nằm trong phần tử (.modal), thì đóng modal
  const isOutsideClick = !event.target.closest(".modal");
  if (isOutsideClick) {
    closeModal(); // Gọi hàm đóng modal
  }
});

addBtn.onclick = openModal;
closeBtn.onclick = closeModal;
cancelModalBtn.onclick = closeModal;

btnTab.forEach((element) => {
  element.addEventListener("click", () => {
    btnTab.forEach((btn) => {
      btn.classList.remove("active");
    });
    element.classList.add("active");

    const tabName = element.textContent.trim().toLowerCase();
    const tabType = tabName.includes("completed") ? "completed" : "active";
    btn.classList.toggle("active", tabType === currentTab);

    currentTab = tabName.includes("completed") ? "completed" : "active";
    localStorage.setItem("currentTab", currentTab);

    renderFilteredTasks();
  });
});

function renderFilteredTasks() {
  if (currentTab === "completed") {
    const completedTasks = todoTasks.filter(
      (task) => task.isCompleted === true
    );
    renderTask(completedTasks);
  } else {
    const activeTasks = todoTasks.filter((task) => task.isCompleted !== true);
    renderTask(activeTasks);
  }
}

renderTask(todoTasks);
renderFilteredTasks();

todoForm.onsubmit = (event) => {
  event.preventDefault();

  const formData = Object.fromEntries(new FormData(todoForm));
  formData.id = Date.now();

  if (editIndex !== null) {
    todoTasks[editIndex] = formData;
    renderTask(todoTasks);
  } else {
    formData.isCompleted = false;
    formData.id = Date.now();
    todoTasks.unshift(formData);
    renderFilteredTasks();

    renderTask(todoTasks);
  }

  saveTask();

  todoForm.reset();
  closeModal();
};

todoList.onclick = (event) => {
  const editBtn = event.target.closest(".edit");
  const deleteBtn = event.target.closest(".delete");
  const completed = event.target.closest(".complete");

  if (editBtn) {
    const taskId = +editBtn.dataset.id;
    const taskIndex = todoTasks.findIndex((task) => task.id === taskId);
    const task = todoTasks[taskIndex];

    editIndex = taskIndex;

    for (const key in task) {
      const value = task[key];
      const input = $(`[name="${key}"]`);

      if (input) {
        input.value = value;
      }
    }

    if (submitFormBtn) {
      submitFormBtn.textContent = "Save Task";
    }

    openModal();
  }

  if (deleteBtn) {
    const taskId = +deleteBtn.dataset.id;
    const taskIndex = todoTasks.findIndex((task) => task.id === taskId);
    const task = todoTasks[taskIndex];

    if (confirm(`Do you want to delete ${task.title} task?`)) {
      todoTasks.splice(taskIndex, 1);
      renderTask(todoTasks);
      saveTask();
    }
  }

  if (completed) {
    const taskId = +completed.dataset.id;
    const taskIndex = todoTasks.findIndex((task) => task.id === taskId);

    if (taskIndex !== -1) {
      todoTasks[taskIndex].isCompleted = !todoTasks[taskIndex].isCompleted;
      saveTask();
      renderFilteredTasks();
    }
  }
};

function saveTask() {
  localStorage.setItem("todoTasks", JSON.stringify(todoTasks));
}

function escapeHTML(html) {
  const div = document.createElement("div");
  div.textContent = html;
  return div.innerHTML;
}

function renderTask(task) {
  if (!task.length) {
    todoList.innerHTML = `<p>No Task</p>`;
    return;
  }

  const html = task
    .map(
      (task, index) => `
      <div class="task-card ${escapeHTML(task.taskColor)} ${
        task.isCompleted ? "completed" : ""
      }">
        <div class="task-header">
          <h3 class="task-title">${escapeHTML(task.title)}</h3>
          <button class="task-menu">
            <i class="fa-solid fa-ellipsis fa-icon"></i>
            <div class="dropdown-menu">
              <div class="dropdown-item edit" data-id="${task.id}">
                <i class="fa-solid fa-pen-to-square fa-icon"></i>
                Edit
              </div>
              <div class="dropdown-item complete" data-id="${task.id}">
                <i class="fa-solid fa-check fa-icon"></i>
                ${task.isCompleted ? "Mark as Active" : "Mask as complete"}
              </div>
              <div class="dropdown-item delete" data-id="${task.id}">
                <i class="fa-solid fa-trash fa-icon"></i>
                Delete
              </div>
            </div>
          </button>
        </div>
        <p class="task-description">
          ${escapeHTML(task.description)}
        </p>
        <div class="task-time">${escapeHTML(task.startTime)} - ${escapeHTML(
        task.endTime
      )}</div>
      </div>
  `
    )
    .join("");
  todoList.innerHTML = html;
}

renderTask(todoTasks);

const btnTab = $$(".tab-button");
let currentTab = "active";

btnTab.forEach((element) => {
  element.addEventListener("click", () => {
    btnTab.forEach((btn) => {
      btn.classList.remove("active");
    });
    element.classList.add("active");

    const tabName = element.textContent.trim().toLowerCase();
    const tabType = tabName.includes("completed") ? "completed" : "active";
    btn.classList.toggle("active", tabType === currentTab);

    currentTab = tabName.includes("completed") ? "completed" : "active";
    localStorage.setItem("currentTab", currentTab);

    renderFilteredTasks();
  });
});

function renderFilteredTasks() {
  if (currentTab === "completed") {
    const completedTasks = todoTasks.filter(
      (task) => task.isCompleted === true
    );
    renderTask(completedTasks);
  } else {
    const activeTasks = todoTasks.filter((task) => task.isCompleted !== true);
    renderTask(activeTasks);
  }
}

renderTask(todoTasks);
renderFilteredTasks();
