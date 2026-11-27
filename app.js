const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

const counterValue = document.getElementById("counter-value");
const counterStatus = document.getElementById("counter-status");
const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");

const testForm = document.getElementById("test-form");
const formFeedback = document.getElementById("form-feedback");

const itemForm = document.getElementById("item-form");
const newItemInput = document.getElementById("new-item-input");
const itemsList = document.getElementById("items-list");

const modal = document.getElementById("test-modal");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const resetAllBtn = document.getElementById("reset-all-btn");

let count = 0;

function renderCounter() {
  counterValue.textContent = String(count);
  if (count === 0) {
    counterStatus.textContent = "Count is zero.";
  } else if (count > 0) {
    counterStatus.textContent = `Count is positive (${count}).`;
  } else {
    counterStatus.textContent = `Count is negative (${count}).`;
  }
}

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

function createItemRow(text) {
  const li = document.createElement("li");
  li.className = "item-row";

  const label = document.createElement("label");
  label.className = "item-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "item-check";

  const span = document.createElement("span");
  span.textContent = text;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn btn-small btn-danger remove-item-btn";
  removeBtn.textContent = "Remove";

  label.append(checkbox, span);
  li.append(label, removeBtn);
  return li;
}

function openModal() {
  modal.hidden = false;
  closeModalBtn.focus();
}

function closeModal() {
  modal.hidden = true;
  openModalBtn.focus();
}

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
});

incrementBtn.addEventListener("click", () => {
  count += 1;
  renderCounter();
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  renderCounter();
});

testForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(testForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const role = String(data.get("role") || "tester");
  const agreed = data.get("agree") === "on";

  formFeedback.className = "feedback";
  if (!name || !email || !email.includes("@") || !agreed) {
    formFeedback.classList.add("error");
    formFeedback.textContent = "Please enter a valid name, email, and check the confirmation box.";
    return;
  }

  formFeedback.classList.add("success");
  formFeedback.textContent = `Submitted for ${name} (${email}) as ${role}.`;
});

itemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = newItemInput.value.trim();
  if (!text) return;

  itemsList.appendChild(createItemRow(text));
  newItemInput.value = "";
  newItemInput.focus();
});

itemsList.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.classList.contains("item-check")) return;
  const label = target.closest(".item-label");
  if (label) {
    label.classList.toggle("completed", target.checked);
  }
});

itemsList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !target.classList.contains("remove-item-btn")) return;
  target.closest(".item-row")?.remove();
});

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});

resetAllBtn.addEventListener("click", () => {
  count = 0;
  renderCounter();
  testForm.reset();
  formFeedback.className = "feedback";
  formFeedback.textContent = "";
  setTheme("light");
});

renderCounter();
