// Index Page Script
document.addEventListener('DOMContentLoaded', async function() {
    // Load recipes
    await recipeManager.loadRecipes();
    
    // Populate hero slides
    populateHeroSlides();
    
    // Populate top categories
    populateTopCategories();
    
    // Populate best recipes
    populateBestRecipes();
    
    // Populate small recipes
    populateSmallRecipes();
    
    // Setup search functionality
    setupSearch();
});

// Populate hero slides with featured recipes
function populateHeroSlides() {
    const heroSlides = document.getElementById('heroSlides');
    const featuredRecipes = recipeManager.getFeaturedRecipes(3);
    
    if (featuredRecipes.length === 0) {
        // Default slides if no recipes
        heroSlides.innerHTML = `
            <div class="single-hero-slide bg-img" style="background-image: url(img/bg-img/bg1.jpg);">
                <div class="container h-100">
                    <div class="row h-100 align-items-center">
                        <div class="col-12 col-md-9 col-lg-7 col-xl-6">
                            <div class="hero-slides-content" data-animation="fadeInUp" data-delay="100ms">
                                <h2 data-animation="fadeInUp" data-delay="300ms">Delicious Recipes</h2>
                                <p data-animation="fadeInUp" data-delay="700ms">Discover amazing recipes from around the world</p>
                                <a href="recipes.html" class="btn delicious-btn" data-animation="fadeInUp" data-delay="1000ms">See Recipes</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return;
    }
    
    heroSlides.innerHTML = featuredRecipes.map((recipe, index) => {
        return `
            <div class="single-hero-slide bg-img" style="background-image: url(${recipe.imgSrc});">
                <div class="container h-100">
                    <div class="row h-100 align-items-center">
                        <div class="col-12 col-md-9 col-lg-7 col-xl-6">
                            <div class="hero-slides-content" data-animation="fadeInUp" data-delay="100ms">
                                <h2 data-animation="fadeInUp" data-delay="300ms">${recipe.name}</h2>
                                <p data-animation="fadeInUp" data-delay="700ms">${recipe.ingredients.substring(0, 100)}...</p>
                                <a href="recipe-detail.html?id=${recipe.id}" class="btn delicious-btn" data-animation="fadeInUp" data-delay="1000ms">See Recipe</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Reinitialize owl carousel if it exists
    if (typeof jQuery !== 'undefined' && jQuery.fn.owlCarousel) {
        jQuery('.hero-slides').owlCarousel({
            items: 1,
            loop: true,
            autoplay: true,
            autoplayTimeout: 5000,
            nav: true,
            dots: true
        });
    }
}

// Populate top categories
function populateTopCategories() {
    const topCategories = document.getElementById('topCategories');
    const randomRecipes = recipeManager.getRandomRecipes(2);
    
    if (randomRecipes.length === 0) {
        topCategories.innerHTML = '';
        return;
    }
    
    topCategories.innerHTML = randomRecipes.map((recipe, index) => {
        const detailUrl = `recipe-detail.html?id=${recipe.id}`;
        return `
            <div class="col-12 col-lg-6">
                <a href="${detailUrl}" style="display: block; text-decoration: none; position: relative;">
                    <div class="single-top-catagory" style="cursor: pointer;">
                        <img src="${recipe.imgSrc}" alt="${recipe.name}" style="width: 100%; height: auto; cursor: pointer;">
                        <div class="top-cta-content">
                            <h3 style="color: inherit;">${recipe.name}</h3>
                            <h6>Rating: ${recipe.rating.toFixed(1)}/5.0</h6>
                            <span class="btn delicious-btn">See Full Recipe</span>
                        </div>
                    </div>
                </a>
            </div>
        `;
    }).join('');
}

// Populate best recipes
function populateBestRecipes() {
    const bestRecipes = document.getElementById('bestRecipes');
    // Get featured recipes - these already have images filtered
    const featuredRecipes = recipeManager.getFeaturedRecipes(6);
    
    if (featuredRecipes.length === 0) {
        bestRecipes.innerHTML = '<div class="col-12"><p>No recipes available.</p></div>';
        return;
    }
    
    bestRecipes.innerHTML = featuredRecipes.map((recipe, index) => {
        const detailUrl = `recipe-detail.html?id=${recipe.id}`;
        return `
            <div class="col-12 col-sm-6 col-lg-4">
                <a href="${detailUrl}" style="display: block; text-decoration: none; color: inherit;">
                    <div class="single-best-receipe-area mb-30" style="cursor: pointer;">
                        <img src="${recipe.imgSrc}" alt="${recipe.name}" style="width: 100%; height: auto; cursor: pointer;">
                        <div class="receipe-content">
                            <h5 style="color: inherit;">${recipe.name}</h5>
                            <div class="ratings">
                                ${recipeManager.formatRating(recipe.rating)}
                            </div>
                        </div>
                    </div>
                </a>
            </div>
        `;
    }).join('');
}

// Populate small recipes
function populateSmallRecipes() {
    const smallRecipes = document.getElementById('smallRecipes');
    const randomRecipes = recipeManager.getRandomRecipes(9);
    
    if (randomRecipes.length === 0) {
        smallRecipes.innerHTML = '';
        return;
    }
    
    smallRecipes.innerHTML = randomRecipes.map((recipe, index) => {
        const detailUrl = `recipe-detail.html?id=${recipe.id}`;
        return `
            <div class="col-12 col-sm-6 col-lg-4">
                <a href="${detailUrl}" style="display: flex; text-decoration: none; color: inherit;">
                    <div class="single-small-receipe-area d-flex" style="cursor: pointer; width: 100%;">
                        <div class="receipe-thumb" style="cursor: pointer;">
                            <img src="${recipe.imgSrc}" alt="${recipe.name}" style="width: 100%; height: auto; cursor: pointer;">
                        </div>
                        <div class="receipe-content">
                            <span>${recipe.totalTime || 'N/A'}</span>
                            <h5 style="color: inherit;">${recipe.name}</h5>
                            <div class="ratings">
                                ${recipeManager.formatRating(recipe.rating)}
                            </div>
                            <p>${recipe.servings || 'N/A'} Servings</p>
                        </div>
                    </div>
                </a>
            </div>
        `;
    }).join('');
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

