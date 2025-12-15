const recipesContainer = document.getElementById('recipesContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

async function fetchRecipes(query = '') {
    let url = 'https://dummyjson.com/recipes';
    if (query) {
        url = `https://dummyjson.com/recipes/search?q=${query}`;
    }
    let response = await fetch(url);
    let data = await response.json();
    let recipes = data.recipes;
    recipesContainer.innerHTML = '';
    if (!recipes || recipes.length === 0) {
        recipesContainer.innerHTML = '<p>No recipes found.</p>';
        return;
    }
    recipes.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.classList.add('recipie');

        recipeCard.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <h3>${recipe.name}</h3>
            <p><strong>Cuisine:</strong> ${recipe.cuisine}</p>
            <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
            <p><strong>Rating:</strong> ${recipe.rating} (${recipe.reviewCount})</p>
        `;
        recipesContainer.appendChild(recipeCard);
    });

}

searchBtn.addEventListener('click', () => {
    let query = searchInput.value.trim();
    fetchRecipes(query);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        let query = searchInput.value.trim();
        fetchRecipes(query);
    }
});

fetchRecipes();
