// Recipes Page Script
let currentPage = 1;
const recipesPerPage = 12;

document.addEventListener('DOMContentLoaded', async function() {
    try {
        // Load recipes
        await recipeManager.loadRecipes();
        
        console.log('Loaded recipes:', recipeManager.recipes.length);
        
        // Populate cuisine filter
        populateCuisineFilter();
        
        // Get search query from URL
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('search');
        if (searchQuery) {
            const searchInput = document.getElementById('recipeSearch');
            if (searchInput) {
                searchInput.value = searchQuery;
            }
            recipeManager.searchRecipes(searchQuery);
        }
        
        // Display recipes
        displayRecipes();
        
        // Setup event listeners
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing recipes page:', error);
        const recipesGrid = document.getElementById('recipesGrid');
        if (recipesGrid) {
            recipesGrid.innerHTML = '<div class="col-12"><div class="alert alert-danger">Error loading recipes. Please refresh the page.</div></div>';
        }
    }
});

// Populate cuisine filter dropdown
function populateCuisineFilter() {
    const cuisineFilter = document.getElementById('cuisineFilter');
    const cuisines = recipeManager.getCuisines();
    
    cuisines.forEach(cuisine => {
        const option = document.createElement('option');
        option.value = cuisine.toLowerCase();
        option.textContent = cuisine;
        cuisineFilter.appendChild(option);
    });
}

// Display recipes with pagination
function displayRecipes() {
    const recipesGrid = document.getElementById('recipesGrid');
    const recipeCount = document.getElementById('recipeCount');
    
    if (!recipesGrid) {
        console.error('Recipes grid element not found');
        return;
    }
    
    const recipes = recipeManager.filteredRecipes || [];
    
    // Sort recipes
    sortRecipes(recipes);
    
    // Update count
    if (recipeCount) {
        recipeCount.textContent = `Showing ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''}`;
    }
    
    // Calculate pagination
    const totalPages = Math.ceil(recipes.length / recipesPerPage);
    const startIndex = (currentPage - 1) * recipesPerPage;
    const endIndex = startIndex + recipesPerPage;
    const pageRecipes = recipes.slice(startIndex, endIndex);
    
    // Display recipes
    if (pageRecipes.length === 0) {
        recipesGrid.innerHTML = `
            <div class="col-12">
                <div class="text-center py-5">
                    <h4>No recipes found</h4>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            </div>
        `;
        document.getElementById('pagination').innerHTML = '';
        return;
    }
    
    recipesGrid.innerHTML = pageRecipes.map((recipe, index) => {
        // All recipes have valid imgSrc (filtered during CSV parsing)
        const detailUrl = `recipe-detail.html?id=${recipe.id}`;
        return `
            <div class="col-12 col-sm-6 col-lg-4 mb-4">
                <a href="${detailUrl}" style="display: block; text-decoration: none; color: inherit;">
                    <div class="single-best-receipe-area mb-30" style="cursor: pointer;">
                        <img src="${recipe.imgSrc}" 
                             alt="${recipe.name}" 
                             style="height: 250px; object-fit: cover; width: 100%; cursor: pointer;">
                        <div class="receipe-content">
                            <h5 style="color: inherit;">${recipe.name}</h5>
                            <div class="ratings mb-2">
                                ${recipeManager.formatRating(recipe.rating)}
                                <span class="ml-2">${recipe.rating.toFixed(1)}</span>
                            </div>
                            <p class="mb-1"><strong>Time:</strong> ${recipe.totalTime || (recipe.prepTime && recipe.cookTime ? recipe.prepTime + ' + ' + recipe.cookTime : recipe.prepTime || recipe.cookTime || 'N/A')}</p>
                            <p class="mb-1"><strong>Servings:</strong> ${recipe.servings || 'N/A'}</p>
                            ${recipe.cuisinePath ? `<p class="text-muted small">${recipe.cuisinePath.split('/').filter(p => p).join(' > ')}</p>` : ''}
                        </div>
                    </div>
                </a>
            </div>
        `;
    }).join('');
    
    // Display pagination
    displayPagination(totalPages);
}

// Sort recipes
function sortRecipes(recipes) {
    const sortValue = document.getElementById('sortFilter').value;
    
    switch(sortValue) {
        case 'name':
            recipes.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'time':
            recipes.sort((a, b) => {
                const timeA = parseTime(a.totalTime || a.prepTime || '0');
                const timeB = parseTime(b.totalTime || b.prepTime || '0');
                return timeA - timeB;
            });
            break;
        case 'rating':
        default:
            recipes.sort((a, b) => b.rating - a.rating);
            break;
    }
}

// Parse time string to minutes
function parseTime(timeStr) {
    if (!timeStr) return 0;
    
    let totalMinutes = 0;
    const hoursMatch = timeStr.match(/(\d+)\s*hrs?/i);
    const minsMatch = timeStr.match(/(\d+)\s*mins?/i);
    
    if (hoursMatch) {
        totalMinutes += parseInt(hoursMatch[1]) * 60;
    }
    if (minsMatch) {
        totalMinutes += parseInt(minsMatch[1]);
    }
    
    return totalMinutes;
}

// Display pagination
function displayPagination(totalPages) {
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '<nav><ul class="pagination justify-content-center">';
    
    // Previous button
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1}); return false;">Previous</a>
        </li>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <li class="page-item ${i === currentPage ? 'active' : ''}">
                    <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
                </li>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<li class="page-item disabled"><span class="page-link">...</span></li>';
        }
    }
    
    // Next button
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1}); return false;">Next</a>
        </li>
    `;
    
    paginationHTML += '</ul></nav>';
    pagination.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    const recipes = recipeManager.filteredRecipes;
    const totalPages = Math.ceil(recipes.length / recipesPerPage);
    
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayRecipes();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Setup event listeners
function setupEventListeners() {
    // Filter form
    const filterForm = document.getElementById('filterForm');
    const cuisineFilter = document.getElementById('cuisineFilter');
    const sortFilter = document.getElementById('sortFilter');
    const recipeSearch = document.getElementById('recipeSearch');
    
    // Cuisine filter
    if (cuisineFilter) {
        cuisineFilter.addEventListener('change', function() {
            const cuisine = this.value;
            recipeManager.filterByCuisine(cuisine);
            currentPage = 1;
            displayRecipes();
        });
    }
    
    // Sort filter
    if (sortFilter) {
        sortFilter.addEventListener('change', function() {
            currentPage = 1;
            displayRecipes();
        });
    }
    
    // Search input
    if (recipeSearch) {
        let searchTimeout;
        recipeSearch.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = this.value;
                recipeManager.searchRecipes(query);
                currentPage = 1;
                displayRecipes();
            }, 300);
        });
    }
    
    // Search form
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = document.getElementById('searchInput').value;
            if (query) {
                recipeManager.searchRecipes(query);
                currentPage = 1;
                displayRecipes();
            }
        });
    }
}

