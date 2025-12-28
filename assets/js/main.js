// Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load data
    loadData();
    
    // Setup search
    setupSearch();
    
    // Setup filters
    setupFilters();
});

async function loadData() {
    try {
        const response = await fetch('/data/data.json');
        const data = await response.json();
        
        // Render items
        renderItems(data.items || []);
        
        // Setup categories
        if (data.categories) {
            setupCategories(data.categories);
        }
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function renderItems(items, containerId = 'items-container') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    items.forEach(item => {
        const card = createItemCard(item);
        container.appendChild(card);
    });
}

function createItemCard(item) {
    const card = document.createElement('div');
    card.className = 'item-card';
    card.innerHTML = `
        <h3><a href="/${item.slug}.html">${item.name}</a></h3>
        <p>${item.description}</p>
        <div class="item-meta">
            <span class="category">${item.category}</span>
        </div>
    `;
    return card;
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        filterItems(query);
    });
}

function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    if (!categoryFilter) return;
    
    categoryFilter.addEventListener('change', function(e) {
        const category = e.target.value;
        filterItemsByCategory(category);
    });
}

function filterItems(query) {
    // Implement search logic
    console.log('Searching for:', query);
}

function filterItemsByCategory(category) {
    // Implement category filter logic
    console.log('Filtering by category:', category);
}

function setupCategories(categories) {
    const select = document.getElementById('category-filter');
    if (!select) return;
    
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.slug;
        option.textContent = cat.name;
        select.appendChild(option);
    });
}