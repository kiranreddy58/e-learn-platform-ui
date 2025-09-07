// ===== COURSES PAGE JAVASCRIPT =====

let allCourses = [];
let filteredCourses = [];
let currentPage = 1;
const coursesPerPage = 6;

// Initialize courses page
document.addEventListener('DOMContentLoaded', function() {
    allCourses = window.coursesData || [];
    filteredCourses = [...allCourses];
    
    initializeFilters();
    initializeSearch();
    displayCourses();
    updateResultsCount();
});

// Initialize filter functionality
function initializeFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const levelFilter = document.getElementById('level-filter');
    const durationFilter = document.getElementById('duration-filter');
    const sortFilter = document.getElementById('sort-filter');

    [categoryFilter, levelFilter, durationFilter, sortFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('course-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(applyFilters, 300));
    }
}

// Apply all filters
function applyFilters() {
    const searchTerm = document.getElementById('course-search')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('category-filter')?.value || '';
    const levelFilter = document.getElementById('level-filter')?.value || '';
    const durationFilter = document.getElementById('duration-filter')?.value || '';
    const sortFilter = document.getElementById('sort-filter')?.value || 'popular';

    // Filter courses
    filteredCourses = allCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                            course.description.toLowerCase().includes(searchTerm) ||
                            course.instructor.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !categoryFilter || course.category === categoryFilter;
        const matchesLevel = !levelFilter || course.level === levelFilter;
        const matchesDuration = !durationFilter || checkDurationFilter(course.duration, durationFilter);

        return matchesSearch && matchesCategory && matchesLevel && matchesDuration;
    });

    // Sort courses
    sortCourses(sortFilter);

    // Reset to first page
    currentPage = 1;

    // Display filtered courses
    displayCourses();
    updateResultsCount();
}

// Check duration filter
function checkDurationFilter(duration, filter) {
    const hours = parseInt(duration);
    switch (filter) {
        case 'short':
            return hours <= 5;
        case 'medium':
            return hours > 5 && hours <= 20;
        case 'long':
            return hours > 20;
        default:
            return true;
    }
}

// Sort courses
function sortCourses(sortBy) {
    switch (sortBy) {
        case 'newest':
            // Simulate newest by reversing the array
            filteredCourses.reverse();
            break;
        case 'rating':
            filteredCourses.sort((a, b) => b.rating - a.rating);
            break;
        case 'price-low':
            filteredCourses.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredCourses.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
        default:
            filteredCourses.sort((a, b) => b.students - a.students);
            break;
    }
}

// Display courses
function displayCourses() {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;

    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    const coursesToShow = filteredCourses.slice(0, endIndex);

    if (coursesToShow.length === 0) {
        coursesGrid.innerHTML = `
            <div class="no-courses">
                <i class="fas fa-search" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3>No courses found</h3>
                <p>Try adjusting your search criteria or filters.</p>
            </div>
        `;
        return;
    }

    coursesGrid.innerHTML = coursesToShow.map(course => window.createCourseCard(course)).join('');

    // Update load more button
    updateLoadMoreButton();
}

// Update load more button
function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (!loadMoreBtn) return;

    const totalShown = currentPage * coursesPerPage;
    if (totalShown >= filteredCourses.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.onclick = loadMoreCourses;
    }
}

// Load more courses
function loadMoreCourses() {
    currentPage++;
    displayCourses();
}

// Update results count
function updateResultsCount() {
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
        const totalCourses = filteredCourses.length;
        const shownCourses = Math.min(currentPage * coursesPerPage, totalCourses);
        
        if (totalCourses === 0) {
            resultsCount.textContent = 'No courses found';
        } else if (totalCourses === allCourses.length) {
            resultsCount.textContent = `Showing ${shownCourses} of ${totalCourses} courses`;
        } else {
            resultsCount.textContent = `Showing ${shownCourses} of ${totalCourses} filtered courses`;
        }
    }
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
