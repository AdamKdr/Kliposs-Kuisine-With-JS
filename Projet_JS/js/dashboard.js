const totalRecipesEl = document.getElementById("totalRecipes");
const totalIngredientsEl = document.getElementById("totalIngredients");

const totalRecipes = recipes.length;
const totalIngredients = recipes.reduce((sum, r) => sum + r.ingredients.length, 0);

totalRecipesEl.textContent = `Total Recipes: ${totalRecipes}`;
totalIngredientsEl.textContent = `Total Ingredients: ${totalIngredients}`;
const ctx1 = document.getElementById('ingredientsChart').getContext('2d');
const ingredientsChart = new Chart(ctx1, {
    type: 'bar',
    data: {
        labels: recipes.map(r => r.title),
        datasets: [{
            label: 'Number of Ingredients',
            data: recipes.map(r => r.ingredients.length),
            backgroundColor: '#f44336'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: { display: true, text: 'Ingredients per Recipe' }
        }
    }
});
const ctx2 = document.getElementById('recipesChart').getContext('2d');
const recipesChart = new Chart(ctx2, {
    type: 'pie',
    data: {
        labels: recipes.map(r => r.title),
        datasets: [{
            label: 'Recipes',
            data: recipes.map(r => r.ingredients.length), 
            backgroundColor: recipes.map(() => `hsl(${Math.random()*360},70%,60%)`)
        }]
    },
    options: {
        responsive: true,
        plugins: {
            title: { display: true, text: 'Recipe Distribution' }
        }
    }
});
