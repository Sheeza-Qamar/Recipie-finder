// Recipe Data Manager
class RecipeManager {
    constructor() {
        this.recipes = [];
        this.filteredRecipes = [];
    }

    // Parse CSV file
    async loadRecipes() {
        try {
            const response = await fetch('recipes.csv');
            const csvText = await response.text();
            this.parseCSV(csvText);
            return this.recipes;
        } catch (error) {
            console.error('Error loading recipes:', error);
            return [];
        }
    }

    // Parse CSV text into recipe objects
    parseCSV(csvText) {
        // Split by lines but handle quoted multi-line fields
        const rows = this.parseCSVRows(csvText);
        if (rows.length < 2) return; // Need at least header and one row
        
        const headers = rows[0].map(h => h.trim());
        
        // Find indices of columns
        const recipeNameIdx = headers.indexOf('recipe_name');
        const prepTimeIdx = headers.indexOf('prep_time');
        const cookTimeIdx = headers.indexOf('cook_time');
        const totalTimeIdx = headers.indexOf('total_time');
        const servingsIdx = headers.indexOf('servings');
        const yieldIdx = headers.indexOf('yield');
        const ingredientsIdx = headers.indexOf('ingredients');
        const directionsIdx = headers.indexOf('directions');
        const ratingIdx = headers.indexOf('rating');
        const urlIdx = headers.indexOf('url');
        const cuisinePathIdx = headers.indexOf('cuisine_path');
        const nutritionIdx = headers.indexOf('nutrition');
        const timingIdx = headers.indexOf('timing');
        const imgSrcIdx = headers.indexOf('img_src');

        // Parse each row (skip header)
        for (let i = 1; i < rows.length; i++) {
            const values = rows[i];
            
            if (values.length <= recipeNameIdx || !values[recipeNameIdx]) continue;

            const imgSrc = (values[imgSrcIdx] || '').trim();
            
            // Only include recipes with valid image URLs
            if (!imgSrc || imgSrc === '' || imgSrc === 'img/bg-img/bg1.jpg') {
                continue; // Skip recipes without valid image URLs
            }
            
            const recipe = {
                id: this.recipes.length, // Use actual index instead of row index
                name: (values[recipeNameIdx] || '').trim(),
                prepTime: (values[prepTimeIdx] || '').trim(),
                cookTime: (values[cookTimeIdx] || '').trim(),
                totalTime: (values[totalTimeIdx] || '').trim(),
                servings: (values[servingsIdx] || '').trim(),
                yield: (values[yieldIdx] || '').trim(),
                ingredients: (values[ingredientsIdx] || '').trim(),
                directions: (values[directionsIdx] || '').trim(),
                rating: parseFloat(values[ratingIdx]) || 0,
                url: (values[urlIdx] || '').trim(),
                cuisinePath: (values[cuisinePathIdx] || '').trim(),
                nutrition: (values[nutritionIdx] || '').trim(),
                timing: (values[timingIdx] || '').trim(),
                imgSrc: imgSrc
            };
            
            if (recipe.name) {
                this.recipes.push(recipe);
            }
        }
        
        this.filteredRecipes = [...this.recipes];
    }
    
    // Parse CSV rows handling quoted fields and multi-line values
    parseCSVRows(csvText) {
        const rows = [];
        let currentRow = [];
        let currentField = '';
        let inQuotes = false;
        let i = 0;
        
        while (i < csvText.length) {
            const char = csvText[i];
            const nextChar = csvText[i + 1];
            
            if (char === '"') {
                if (inQuotes && nextChar === '"') {
                    // Escaped quote
                    currentField += '"';
                    i += 2;
                    continue;
                } else {
                    // Toggle quote state
                    inQuotes = !inQuotes;
                    i++;
                    continue;
                }
            }
            
            if (char === ',' && !inQuotes) {
                // End of field
                currentRow.push(currentField);
                currentField = '';
                i++;
                continue;
            }
            
            if ((char === '\n' || char === '\r') && !inQuotes) {
                // End of row
                if (currentField || currentRow.length > 0) {
                    currentRow.push(currentField);
                    rows.push(currentRow);
                    currentRow = [];
                    currentField = '';
                }
                // Skip \r\n combination
                if (char === '\r' && nextChar === '\n') {
                    i += 2;
                } else {
                    i++;
                }
                continue;
            }
            
            currentField += char;
            i++;
        }
        
        // Add last field and row if any
        if (currentField || currentRow.length > 0) {
            currentRow.push(currentField);
            if (currentRow.length > 0) {
                rows.push(currentRow);
            }
        }
        
        return rows;
    }


    // Get recipe by ID
    getRecipeById(id) {
        const recipeId = parseInt(id);
        if (isNaN(recipeId)) {
            console.error('Invalid recipe ID:', id);
            return null;
        }
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (!recipe) {
            console.warn('Recipe not found for ID:', recipeId, 'Total recipes:', this.recipes.length);
        }
        return recipe;
    }

    // Search recipes
    searchRecipes(query) {
        if (!query || query.trim() === '') {
            this.filteredRecipes = [...this.recipes];
            return this.filteredRecipes;
        }
        
        const lowerQuery = query.toLowerCase().trim();
        this.filteredRecipes = this.recipes.filter(recipe => 
            recipe.name.toLowerCase().includes(lowerQuery) ||
            recipe.ingredients.toLowerCase().includes(lowerQuery) ||
            recipe.cuisinePath.toLowerCase().includes(lowerQuery)
        );
        
        return this.filteredRecipes;
    }

    // Filter by cuisine
    filterByCuisine(cuisine) {
        if (!cuisine || cuisine === 'all') {
            this.filteredRecipes = [...this.recipes];
            return this.filteredRecipes;
        }
        
        this.filteredRecipes = this.recipes.filter(recipe => 
            recipe.cuisinePath.toLowerCase().includes(cuisine.toLowerCase())
        );
        
        return this.filteredRecipes;
    }

    // Get featured recipes (top rated)
    getFeaturedRecipes(count = 6) {
        return [...this.recipes]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, count);
    }

    // Get random recipes
    getRandomRecipes(count = 6) {
        const shuffled = [...this.recipes].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    // Get all unique cuisines
    getCuisines() {
        const cuisines = new Set();
        this.recipes.forEach(recipe => {
            if (recipe.cuisinePath) {
                const parts = recipe.cuisinePath.split('/').filter(p => p);
                if (parts.length > 0) {
                    cuisines.add(parts[0]);
                }
            }
        });
        return Array.from(cuisines).sort();
    }

    // Format rating stars
    formatRating(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fa fa-star" aria-hidden="true"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fa fa-star-half-o" aria-hidden="true"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="fa fa-star-o" aria-hidden="true"></i>';
        }
        
        return stars;
    }
}

// Initialize Recipe Manager
const recipeManager = new RecipeManager();

