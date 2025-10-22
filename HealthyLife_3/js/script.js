document.addEventListener("DOMContentLoaded", () => {

  // ----------- Detect current page -----------
  const currentPage = location.pathname.split("/").pop() || "index.html";

  // ============================================
  // 1. FORM VALIDATION (contact.html)
  // ============================================
  if (currentPage === "contact.html") {
    const form = document.querySelector("form.needs-validation");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = true;
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        // clear previous errors
        form.querySelectorAll(".text-danger").forEach(el => el.remove());

        function showError(field, text) {
          const div = document.createElement("div");
          div.className = "text-danger small mt-1";
          div.textContent = text;
          field.after(div);
          valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.value.trim() === "") showError(name, "Please enter your name");
        if (!emailPattern.test(email.value)) showError(email, "Invalid email address");
        if (message.value.trim().length < 10) showError(message, "Message must be at least 10 characters");

        if (valid) {
          alert("✅ Thank you! Your message has been submitted.");
          form.reset();
        }
      });
    }
  }

  // ============================================
  // 2. TO-DO LIST (mental.html)
  // ============================================
  if (currentPage === "mental.html") {
    const todoSection = document.getElementById("todo-section");
    if (todoSection) {
      todoSection.innerHTML = `
        <h3 class="text-center text-warning mb-3">My Daily Habits</h3>
        <div class="input-group mb-3">
          <input id="todo-input" type="text" class="form-control" placeholder="Add a new habit...">
          <button id="add-btn" class="btn btn-warning text-dark fw-semibold">Add</button>
        </div>
        <ul id="todo-list" class="list-group"></ul>
      `;

      const input = document.getElementById("todo-input");
      const list = document.getElementById("todo-list");
      const addBtn = document.getElementById("add-btn");

      function addTask() {
        const text = input.value.trim();
        if (!text) {
          alert("Please enter a habit or goal!");
          return;
        }
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
          <span>${text}</span>
          <div>
            <button class="btn btn-sm btn-success me-1 complete">✔</button>
            <button class="btn btn-sm btn-danger delete">✖</button>
          </div>
        `;
        list.appendChild(li);
        input.value = "";
      }

      list.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete")) {
          e.target.closest("li").remove();
        } else if (e.target.classList.contains("complete")) {
          const span = e.target.closest("li").querySelector("span");
          span.style.textDecoration = "line-through";
          span.style.color = "gray";
        }
      });

      addBtn.addEventListener("click", addTask);
    }
  }

  // ============================================
  // 3. NUMBER SORTING TOOL (fitness.html)
  // ============================================
  if (currentPage === "fitness.html") {
    const fitnessPage = document.querySelector("main.container");
    if (fitnessPage) {
      const sortSection = document.createElement("section");
      sortSection.id = "sort-section";
      sortSection.className = "card shadow-sm p-4 mt-4";
      sortSection.innerHTML = `
        <h3 class="text-center text-warning mb-3">Number Sorting Tool</h3>
        <p>Enter numbers separated by commas:</p>
        <input id="numbers-input" class="form-control mb-2" placeholder="e.g. 45, 12, 78, 3, 9">
        <div class="text-center mb-3">
          <button id="asc-btn" class="btn btn-success me-2">Sort Ascending</button>
          <button id="desc-btn" class="btn btn-danger">Sort Descending</button>
        </div>
        <p class="text-center fw-semibold">Result: <span id="result"></span></p>
      `;
      fitnessPage.appendChild(sortSection);

      const input = document.getElementById("numbers-input");
      const result = document.getElementById("result");

      function sortNumbers(order = "asc") {
        const nums = input.value.split(",").map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
        if (nums.length === 0) {
          alert("Please enter valid numbers separated by commas.");
          return;
        }
        nums.sort((a, b) => (order === "asc" ? a - b : b - a));
        result.textContent = nums.join(", ");
      }

      document.getElementById("asc-btn").addEventListener("click", () => sortNumbers("asc"));
      document.getElementById("desc-btn").addEventListener("click", () => sortNumbers("desc"));
    }
  }

  // ============================================
  // 4. CHANGE BACKGROUND COLOR (all pages)
  // ============================================
  const colorBtn = document.createElement("button");
  colorBtn.textContent = "🎨 Change Background";
  colorBtn.className = "btn btn-outline-dark position-fixed bottom-0 end-0 m-3";
  document.body.appendChild(colorBtn);

  const colors = ["#FFF8E1", "#E8F5E9", "#E3F2FD", "#F3E5F5", "#FFEBEE", "#FFFDE7"];
  colorBtn.addEventListener("click", () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
  });

  // ============================================
  // 5. DISPLAY CURRENT DATE & TIME
  // ============================================
  function updateDateTime() {
    const now = new Date();
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = now.getFullYear();

    const dateEl = document.getElementById("today-date") || document.querySelector("time[data-today]");
    if (dateEl) {
      const formatted = now.toLocaleString(undefined, {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
      dateEl.textContent = formatted;
    }
  }
  updateDateTime();
  setInterval(updateDateTime, 60000);

  // ============================================
  // 6. RANDOM NUMBER GUESSING GAME (index.html)
  // ============================================
  if (currentPage === "index.html") {
    const container = document.querySelector("main.container");
    const gameSection = document.createElement("section");
    gameSection.className = "card shadow-sm p-4 mt-4";
    gameSection.innerHTML = `
      <h3 class="text-center text-warning mb-3">🎯 Guess the Number (1–100)</h3>
      <input id="guess-input" type="number" min="1" max="100" class="form-control mb-2" placeholder="Enter your guess">
      <button id="guess-btn" class="btn btn-warning text-dark w-100 mb-2">Check</button>
      <p id="guess-feedback" class="text-center fw-semibold"></p>
    `;
    container.appendChild(gameSection);

    const randomNum = Math.floor(Math.random() * 100) + 1;
    let attempts = 0;

    document.getElementById("guess-btn").addEventListener("click", () => {
      const val = parseInt(document.getElementById("guess-input").value);
      const feedback = document.getElementById("guess-feedback");
      if (isNaN(val) || val < 1 || val > 100) {
        feedback.textContent = "Enter a number between 1 and 100!";
        feedback.style.color = "red";
        return;
      }
      attempts++;
      if (val === randomNum) {
        feedback.textContent = `🎉 Correct! You guessed it in ${attempts} attempts.`;
        feedback.style.color = "green";
      } else if (val < randomNum) {
        feedback.textContent = "Too low! Try again.";
        feedback.style.color = "orange";
      } else {
        feedback.textContent = "Too high! Try again.";
        feedback.style.color = "orange";
      }
    });
  }

});
