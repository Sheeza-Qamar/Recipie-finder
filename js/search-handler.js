// Global search handler for the search wrapper
document.addEventListener('DOMContentLoaded', function() {
    // Handle search form in search-wrapper
    const searchWrapperForm = document.querySelector('.search-wrapper form');
    const searchWrapperInput = document.querySelector('.search-wrapper #searchInput');
    
    if (searchWrapperForm && searchWrapperInput) {
        searchWrapperForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchWrapperInput.value.trim();
            if (query) {
                window.location.href = `recipes.html?search=${encodeURIComponent(query)}`;
            }
        });
    }
});

