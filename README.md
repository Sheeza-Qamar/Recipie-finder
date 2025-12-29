# Recipe Finder Website

A complete recipe website built similar to the Delicious Master template, populated with recipes from a CSV file.

## Features

- **Home Page**: Displays featured recipes, top categories, and best recipes
- **All Recipes Page**: Browse all recipes with search and filter functionality
- **Recipe Detail Page**: View complete recipe details including ingredients, directions, and nutrition information
- **Search Functionality**: Search recipes by name, ingredients, or cuisine
- **Filter by Cuisine**: Filter recipes by different cuisine types
- **Sort Options**: Sort recipes by rating, name, or cooking time
- **Responsive Design**: Works on all devices (desktop, tablet, mobile)

## File Structure

```
recipe-website/
├── index.html          # Home page
├── recipes.html        # All recipes listing page
├── recipe-detail.html  # Individual recipe detail page
├── about.html          # About page
├── contact.html        # Contact page
├── recipes.csv         # Recipe data file
├── css/                # Stylesheets
├── js/                 # JavaScript files
│   ├── recipes.js      # Recipe data manager
│   ├── index.js        # Home page script
│   ├── recipes-page.js # Recipes listing page script
│   └── recipe-detail.js # Recipe detail page script
├── img/                # Images
└── fonts/              # Font files
```

## How to Use

### Running the Website

1. **Using a Local Server** (Recommended):
   - The website needs to be run from a web server due to CORS restrictions when loading the CSV file
   - You can use Python's built-in server:
     ```bash
     cd recipe-website
     python -m http.server 8000
     ```
   - Then open your browser and go to: `http://localhost:8000`

2. **Using Node.js http-server**:
   ```bash
   npx http-server recipe-website -p 8000
   ```

3. **Using VS Code Live Server**:
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

### CSV File Format

The `recipes.csv` file should have the following columns:
- `recipe_name`: Name of the recipe
- `prep_time`: Preparation time
- `cook_time`: Cooking time
- `total_time`: Total time
- `servings`: Number of servings
- `yield`: Recipe yield
- `ingredients`: Comma-separated list of ingredients
- `directions`: Step-by-step directions (can be multi-line)
- `rating`: Recipe rating (0-5)
- `url`: Link to original recipe
- `cuisine_path`: Cuisine category path
- `nutrition`: Nutrition information
- `timing`: Timing information
- `img_src`: Image URL for the recipe

## Features Explained

### Home Page (index.html)
- Hero slider with featured recipes
- Top category showcase
- Best recipes grid
- Small recipe cards

### All Recipes Page (recipes.html)
- Search bar for finding recipes
- Filter by cuisine type
- Sort by rating, name, or time
- Pagination for browsing through recipes
- Recipe cards with images, ratings, and basic info

### Recipe Detail Page (recipe-detail.html)
- Large recipe image
- Complete recipe information
- Step-by-step directions
- Checkable ingredient list
- Nutrition information
- Link to original recipe source

## Customization

### Adding More Recipes
Simply update the `recipes.csv` file with new recipe data following the same column structure.

### Changing Colors/Styles
Modify the `style.css` file or the CSS files in the `css/` directory.

### Modifying Layout
Edit the HTML files directly. The structure follows Bootstrap grid system.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The website requires a web server to run due to browser security restrictions when loading CSV files
- Recipe images are loaded from URLs in the CSV. If images fail to load, default placeholder images are used
- The CSV parsing handles quoted fields and multi-line values automatically

## License

This project uses the Delicious Master template structure. Please refer to the original template license for usage terms.

