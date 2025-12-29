// Recipe Detail Page Script
document.addEventListener('DOMContentLoaded', async function() {
    try {
        // Load recipes
        await recipeManager.loadRecipes();
        
        // Get recipe ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const recipeId = urlParams.get('id');
        
        if (recipeId !== null && recipeId !== undefined && recipeId !== '') {
            displayRecipe(recipeId);
        } else {
            displayError('Recipe ID not provided');
        }
        
        // Setup search
        setupSearch();
    } catch (error) {
        console.error('Error loading recipe detail page:', error);
        displayError('Error loading recipe. Please try again.');
    }
});

// Display recipe details
function displayRecipe(recipeId) {
    // Ensure recipeId is a number
    const id = parseInt(recipeId);
    
    if (isNaN(id)) {
        displayError('Invalid recipe ID');
        return;
    }
    
    const recipe = recipeManager.getRecipeById(id);
    
    if (!recipe) {
        console.error('Recipe not found for ID:', id);
        console.log('Available recipes count:', recipeManager.recipes.length);
        displayError('Recipe not found. Please go back and try another recipe.');
        return;
    }
    
    // Update page title
    document.title = `${recipe.name} - Recipe Finder`;
    
    // Update breadcrumb
    const breadcrumbEl = document.getElementById('recipeBreadcrumb');
    if (breadcrumbEl) {
        breadcrumbEl.textContent = recipe.name;
    }
    
    // Display recipe image
    const recipeImage = document.getElementById('recipeImage');
    recipeImage.innerHTML = `
        <div class="receipe-slider owl-carousel">
            <img src="${recipe.imgSrc}" alt="${recipe.name}" style="width: 100%; height: 500px; object-fit: cover;">
        </div>
    `;
    
    // Initialize owl carousel if available
    if (typeof jQuery !== 'undefined' && jQuery.fn.owlCarousel) {
        jQuery('.receipe-slider').owlCarousel({
            items: 1,
            loop: true,
            autoplay: true,
            autoplayTimeout: 5000,
            nav: true,
            dots: true
        });
    }
    
    // Display recipe header
    const recipeHeader = document.getElementById('recipeHeader');
    recipeHeader.innerHTML = `
        <span>${recipe.timing || 'Recipe Details'}</span>
        <h2>${recipe.name}</h2>
        <div class="receipe-duration">
            ${recipe.prepTime ? `<h6>Prep: ${recipe.prepTime}</h6>` : ''}
            ${recipe.cookTime ? `<h6>Cook: ${recipe.cookTime}</h6>` : ''}
            ${recipe.totalTime ? `<h6>Total: ${recipe.totalTime}</h6>` : ''}
            ${recipe.servings ? `<h6>Servings: ${recipe.servings}</h6>` : ''}
            ${recipe.yield ? `<h6>Yield: ${recipe.yield}</h6>` : ''}
        </div>
    `;
    
    // Display ratings
    const recipeRatings = document.getElementById('recipeRatings');
    recipeRatings.innerHTML = `
        <div class="ratings mb-3">
            ${recipeManager.formatRating(recipe.rating)}
        </div>
        <p class="mb-2"><strong>Rating:</strong> ${recipe.rating.toFixed(1)} / 5.0</p>
        ${recipe.cuisinePath ? `<p class="text-muted">${recipe.cuisinePath.split('/').filter(p => p).join(' > ')}</p>` : ''}
    `;
    
    // Display directions
    const recipeDirections = document.getElementById('recipeDirections');
    const directions = recipe.directions.split('\n').filter(d => d.trim());
    
    recipeDirections.innerHTML = `
        <h4 class="mb-4">Instructions</h4>
        ${directions.map((direction, index) => `
            <div class="single-preparation-step d-flex mb-3">
                <h4>${String(index + 1).padStart(2, '0')}.</h4>
                <p>${direction.trim()}</p>
            </div>
        `).join('')}
    `;
    
    // Display ingredients
    const recipeIngredients = document.getElementById('recipeIngredients');
    const ingredients = recipe.ingredients.split(',').map(i => i.trim()).filter(i => i);
    
    recipeIngredients.innerHTML = `
        <h4>Ingredients</h4>
        ${ingredients.map((ingredient, index) => `
            <div class="custom-control custom-checkbox mb-2">
                <input type="checkbox" class="custom-control-input" id="ingredient${index}">
                <label class="custom-control-label" for="ingredient${index}">${ingredient}</label>
            </div>
        `).join('')}
    `;
    
    // Display nutrition
    const recipeNutrition = document.getElementById('recipeNutrition');
    if (recipe.nutrition) {
        recipeNutrition.innerHTML = `
            <div class="ingredients">
                <h4>Nutrition Information</h4>
                <p class="small">${recipe.nutrition}</p>
            </div>
        `;
    } else {
        recipeNutrition.innerHTML = '';
    }
    
    // Display original recipe link
    const originalRecipeLink = document.getElementById('originalRecipeLink');
    if (recipe.url) {
        originalRecipeLink.href = recipe.url;
        originalRecipeLink.style.display = 'inline-block';
    } else {
        originalRecipeLink.style.display = 'none';
    }
}

// Display error message
function displayError(message) {
    const container = document.querySelector('.receipe-post-area .container');
    if (container) {
        container.innerHTML = `
            <div class="row">
                <div class="col-12 text-center py-5">
                    <h3>${message}</h3>
                    <a href="recipes.html" class="btn delicious-btn mt-3">Back to All Recipes</a>
                </div>
            </div>
        `;
    }
}

// Setup search functionality
function setupSearch() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value;
            if (query) {
                window.location.href = `recipes.html?search=${encodeURIComponent(query)}`;
            }
        });
    }
}

