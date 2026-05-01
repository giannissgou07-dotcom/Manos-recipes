let isAdmin = false;

// μυστικός τρόπος ενεργοποίησης
document.addEventListener("dblclick", () => {
  let pass = prompt("Admin code:");

  if (pass === "6790") {
    isAdmin = true;
    alert("Admin mode ενεργό!");

    document.getElementById("addBtn").style.display = "inline-block";
  }
});
let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function save() {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

function showForm() {
  document.getElementById("formBox").classList.remove("hidden");
}

function hideForm() {
  document.getElementById("formBox").classList.add("hidden");
}

function addRecipe() {
  let title = document.getElementById("title").value;
  let category = document.getElementById("category").value;
  let ingredients = document.getElementById("ingredients").value;
  let steps = document.getElementById("steps").value;

  if (!title || !ingredients || !steps) return;

  recipes.push({
    id: Date.now(),
    title,
    category,
    ingredients,
    steps
  });

  save();
  renderRecipes();
  hideForm();
}

function deleteRecipe(id) {
  recipes = recipes.filter(r => r.id !== id);
  save();
  renderRecipes();
}

function renderRecipes(filter = "") {
  let box = document.getElementById("recipes");
  box.innerHTML = "";

  let filtered = recipes.filter(r =>
    r.title.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach(r => {
    box.innerHTML += `
      <div class="card">
        <h3>${r.title}</h3>
        <p><b>Κατηγορία:</b> ${r.category}</p>
        <p><b>Υλικά:</b><br>${r.ingredients}</p>
        <p><b>Εκτέλεση:</b><br>${r.steps}</p>

        <button onclick="deleteRecipe(${r.id})">🗑️ Διαγραφή</button>
      </div>
    `;
  });
}

function searchRecipes(value) {
  renderRecipes(value);
}

renderRecipes();