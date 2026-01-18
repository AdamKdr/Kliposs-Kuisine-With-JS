const container = document.getElementById("recipeContainer");
function renderRecipes(){
    container.innerHTML="";
    recipes.forEach(recipe => {
        if (!recipe.id){
            recipe.id = Date.now() + Math.random();
        }
        const card = document.createElement("div");
        card.className = "recipe-card";
        const ingredientsHTML = recipe.ingredients.map(item => `<li>${item}</li>`).join("");
        const stepsHTML = recipe.steps.map(step => `<li>${step}</li>`).join("");
        card.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.title}">
    <div class="recipe-details">
      <h2>${recipe.title}</h2>
      <p>${recipe.description}</p>
        
      <h3>Ingredients</h3>
      <ul>${ingredientsHTML}</ul>
        
      <h3>Steps</h3>
      <ol>${stepsHTML}</ol>
    </div>
  `;
    if (loggedInRole === "admin") {
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "recipe-btn";
        deleteBtn.addEventListener("click", function () {
            recipes = recipes.filter(r => r.id !== recipe.id);
            renderRecipes();
        });
        card.appendChild(deleteBtn);
    }
        container.appendChild(card);
    });
}
const loggedInRole = localStorage.getItem("loggedInRole");
if (loggedInRole === "admin"){
    const createBtn = document.createElement("button");
    createBtn.textContent = "Add New Recipe";
    createBtn.className = "recipe-btn";
    createBtn.style.marginBottom = "20px";
    createBtn.addEventListener("click", () => {
        const formContainer = document.getElementById("recipeFormContainer");
        formContainer.style.display = "block";
    });
        container.parentElement.insertBefore(createBtn, container);
        const submitBtn = document.getElementById("submitRecipe");
    submitBtn.addEventListener("click", () => {
        const title = document.getElementById("newTitle").value.trim();
        const description = document.getElementById("newDescription").value.trim();
        const image = document.getElementById("newImage").value.trim() || "images/default.jpg";
        const ingredients = document.getElementById("newIngredients").value.split(",").map(i => i.trim());
        const steps = document.getElementById("newSteps").value.split(",").map(s => s.trim());
        if (!title || !description) return alert("Title and description are required");
        recipes.push({ id: Date.now(), title, description, image, ingredients, steps });
        renderRecipes();
        document.getElementById("newTitle").value = "";
        document.getElementById("newDescription").value = "";
        document.getElementById("newImage").value = "";
        document.getElementById("newIngredients").value = "";
        document.getElementById("newSteps").value = "";
        document.getElementById("recipeFormContainer").style.display = "none";
    });
    const cancelBtn = document.getElementById("cancelRecipe");
    cancelBtn.addEventListener("click", () => {
        document.getElementById("recipeFormContainer").style.display = "none";
    });
}
renderRecipes();