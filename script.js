// Recipe data
const recipes = [
    {
        id: 1,
        title: "Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, pancetta, and pepper.",
        category: "Italian",
        difficulty: "Medium",
        time: 30,
        servings: 4,
        image: "img1.jpg",
        ingredients: [
            "400g spaghetti",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "2 cloves garlic, minced",
            "Black pepper, to taste",
            "Salt, to taste"
        ],
        instructions: [
            "Bring a large pot of salted water to boil and cook spaghetti according to package instructions.",
            "While pasta cooks, heat a large pan over medium heat and cook pancetta until crispy.",
            "In a bowl, whisk together eggs, grated cheeses, and black pepper.",
            "Drain pasta, reserving 1 cup of pasta water.",
            "Add hot pasta to the pan with pancetta, remove from heat.",
            "Quickly stir in egg mixture, adding pasta water gradually until creamy.",
            "Serve immediately with extra cheese and pepper."
        ]
    },
    {
        id: 2,
        title: "Vegetable Stir Fry",
        description: "A quick and healthy vegetable stir fry with tofu and soy sauce.",
        category: "Asian",
        difficulty: "Easy",
        time: 25,
        servings: 2,
        image: "img2.jpg",
        ingredients: [
            "200g firm tofu, cubed",
            "2 cups mixed vegetables (bell peppers, broccoli, carrots, snap peas)",
            "2 cloves garlic, minced",
            "1 tbsp ginger, grated",
            "3 tbsp soy sauce",
            "1 tbsp sesame oil",
            "1 tbsp vegetable oil",
            "1 tsp cornstarch",
            "2 green onions, sliced",
            "Sesame seeds for garnish"
        ],
        instructions: [
            "Press tofu to remove excess water, then cube.",
            "Heat vegetable oil in a wok or large pan over high heat.",
            "Add tofu and cook until golden brown on all sides. Remove and set aside.",
            "In the same pan, add garlic and ginger, stir for 30 seconds.",
            "Add vegetables and stir fry for 4-5 minutes until crisp-tender.",
            "Mix soy sauce and cornstarch, then add to the pan along with tofu.",
            "Cook for 1-2 minutes until sauce thickens.",
            "Drizzle with sesame oil, garnish with green onions and sesame seeds."
        ]
    },
    {
        id: 3,
        title: "Chocolate Lava Cake",
        description: "Decadent chocolate cake with a molten chocolate center.",
        category: "Dessert",
        difficulty: "Medium",
        time: 40,
        servings: 4,
        image: "img3.webp",
        ingredients: [
            "100g dark chocolate, chopped",
            "100g butter",
            "2 eggs",
            "2 egg yolks",
            "50g granulated sugar",
            "30g all-purpose flour",
            "Butter and cocoa powder for ramekins",
            "Powdered sugar for dusting",
            "Vanilla ice cream for serving"
        ],
        instructions: [
            "Preheat oven to 220°C (425°F). Butter 4 ramekins and dust with cocoa powder.",
            "Melt chocolate and butter in a double boiler or microwave, stir until smooth.",
            "In a bowl, whisk eggs, egg yolks, and sugar until pale and thick.",
            "Fold melted chocolate into egg mixture, then sift in flour and fold gently.",
            "Divide batter among prepared ramekins.",
            "Bake for 10-12 minutes until edges are set but center is still soft.",
            "Let rest for 1 minute, then invert onto plates.",
            "Dust with powdered sugar and serve immediately with ice cream."
        ]
    },
    {
        id: 4,
        title: "Chicken Tacos",
        description: "Flavorful chicken tacos with fresh toppings and homemade seasoning.",
        category: "Mexican",
        difficulty: "Easy",
        time: 35,
        servings: 4,
        image: "img4.jpg",
        ingredients: [
            "500g chicken breast, diced",
            "8 small tortillas",
            "1 onion, diced",
            "2 cloves garlic, minced",
            "1 bell pepper, sliced",
            "2 tsp chili powder",
            "1 tsp cumin",
            "1 tsp paprika",
            "1/2 tsp oregano",
            "Salt and pepper to taste",
            "Toppings: lettuce, tomato, cheese, sour cream, salsa"
        ],
        instructions: [
            "Heat oil in a pan over medium-high heat.",
            "Add chicken and cook until no longer pink, about 5-7 minutes.",
            "Add onion, garlic, and bell pepper, cook until softened.",
            "Stir in spices and cook for 1 minute until fragrant.",
            "Warm tortillas according to package instructions.",
            "Fill tortillas with chicken mixture and desired toppings.",
            "Serve immediately with lime wedges."
        ]
    },
    {
        id: 5,
        title: "Caprese Salad",
        description: "Simple Italian salad with tomatoes, fresh mozzarella, and basil.",
        category: "Italian",
        difficulty: "Easy",
        time: 15,
        servings: 4,
        image: "img5.jpg",
        ingredients: [
            "4 large ripe tomatoes",
            "250g fresh mozzarella cheese",
            "Fresh basil leaves",
            "3 tbsp extra virgin olive oil",
            "1 tbsp balsamic vinegar",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Slice tomatoes and mozzarella into 1/4-inch thick slices.",
            "Arrange alternating slices of tomato and mozzarella on a platter.",
            "Tuck basil leaves between the slices.",
            "Drizzle with olive oil and balsamic vinegar.",
            "Season with salt and pepper to taste.",
            "Let sit for 5-10 minutes before serving to allow flavors to meld."
        ]
    },
    {
        id: 6,
        title: "Vegetable Curry",
        description: "Hearty vegetable curry with coconut milk and aromatic spices.",
        category: "Vegetarian",
        difficulty: "Medium",
        time: 45,
        servings: 4,
        image: "img6.jpg",
        ingredients: [
            "2 tbsp vegetable oil",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "1 tbsp ginger, grated",
            "2 tbsp curry powder",
            "1 can (400ml) coconut milk",
            "3 cups mixed vegetables (potatoes, carrots, cauliflower, peas)",
            "2 cups vegetable broth",
            "1 tbsp soy sauce",
            "Fresh cilantro for garnish",
            "Cooked rice for serving"
        ],
        instructions: [
            "Heat oil in a large pot over medium heat.",
            "Add onion and cook until softened, about 5 minutes.",
            "Add garlic, ginger, and curry powder, cook for 1 minute until fragrant.",
            "Add vegetables and stir to coat with spices.",
            "Pour in coconut milk and vegetable broth, bring to a simmer.",
            "Cook for 20-25 minutes until vegetables are tender.",
            "Stir in soy sauce and adjust seasoning.",
            "Garnish with cilantro and serve over rice."
        ]
    }
];

// DOM elements
const recipesContainer = document.getElementById('recipesContainer');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const categoryFilter = document.getElementById('categoryFilter');
const difficultyFilter = document.getElementById('difficultyFilter');
const timeFilter = document.getElementById('timeFilter');
const resetFilters = document.getElementById('resetFilters');
const recipeModal = new bootstrap.Modal(document.getElementById('recipeModal'));

// Display recipes
function displayRecipes(recipesToShow) {
    if (recipesToShow.length === 0) {
        recipesContainer.innerHTML = `
            <div class="col-12 no-recipes">
                <i class="fas fa-search"></i>
                <h3>No recipes found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    recipesContainer.innerHTML = recipesToShow.map(recipe => `
        <div class="col-lg-4 col-md-6">
            <div class="recipe-card" data-id="${recipe.id}">
                <img src="${recipe.image}" alt="${recipe.title}">
                <div class="recipe-card-body">
                    <span class="recipe-category">${recipe.category}</span>
                    <span class="recipe-difficulty difficulty-${recipe.difficulty.toLowerCase()}">${recipe.difficulty}</span>
                    <h3 class="recipe-title">${recipe.title}</h3>
                    <p class="recipe-description">${recipe.description}</p>
                    <div class="recipe-meta">
                        <span><i class="fas fa-clock"></i> ${recipe.time} min</span>
                        <span><i class="fas fa-user"></i> ${recipe.servings} servings</span>
                    </div>
                    <button class="btn btn-primary mt-3 view-recipe-btn" data-id="${recipe.id}">View Recipe</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to view recipe buttons
    document.querySelectorAll('.view-recipe-btn').forEach(button => {
        button.addEventListener('click', function() {
            const recipeId = parseInt(this.getAttribute('data-id'));
            showRecipeDetails(recipeId);
        });
    });
}

// Filter recipes based on search and filters
function filterRecipes() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const difficulty = difficultyFilter.value;
    const time = timeFilter.value;
    
    const filteredRecipes = recipes.filter(recipe => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchTerm) || 
                             recipe.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === '' || recipe.category === category;
        const matchesDifficulty = difficulty === '' || recipe.difficulty === difficulty;
        const matchesTime = time === '' || recipe.time <= parseInt(time);
        
        return matchesSearch && matchesCategory && matchesDifficulty && matchesTime;
    });
    
    displayRecipes(filteredRecipes);
}

// Show recipe details in modal
function showRecipeDetails(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    document.getElementById('recipeModalTitle').textContent = recipe.title;
    document.getElementById('recipeModalBody').innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${recipe.image}" alt="${recipe.title}" class="recipe-detail-img">
            </div>
            <div class="col-md-6">
                <div class="recipe-info">
                    <span><i class="fas fa-clock"></i> ${recipe.time} minutes</span>
                    <span><i class="fas fa-user"></i> ${recipe.servings} servings</span>
                    <span class="recipe-difficulty difficulty-${recipe.difficulty.toLowerCase()}">${recipe.difficulty}</span>
                </div>
                <p>${recipe.description}</p>
            </div>
        </div>
        <div class="row mt-4">
            <div class="col-md-6">
                <h5>Ingredients</h5>
                <ul class="ingredients-list">
                    ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                </ul>
            </div>
            <div class="col-md-6">
                <h5>Instructions</h5>
                <ol class="instructions-list">
                    ${recipe.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                </ol>
            </div>
        </div>
    `;
    
    recipeModal.show();
}

// Event listeners
searchInput.addEventListener('input', filterRecipes);
searchButton.addEventListener('click', filterRecipes);
categoryFilter.addEventListener('change', filterRecipes);
difficultyFilter.addEventListener('change', filterRecipes);
timeFilter.addEventListener('change', filterRecipes);

resetFilters.addEventListener('click', function() {
    searchInput.value = '';
    categoryFilter.value = '';
    difficultyFilter.value = '';
    timeFilter.value = '';
    filterRecipes();
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayRecipes(recipes);
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});