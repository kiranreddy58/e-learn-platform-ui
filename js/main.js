// ===== MAIN JAVASCRIPT FILE =====

// Sample course data
const coursesData = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        category: "web-development",
        level: "beginner",
        duration: "52 hours",
        price: 89.99,
        originalPrice: 199.99,
        rating: 4.8,
        students: 15234,
        instructor: "John Smith",
        image: "fas fa-code",
        description: "Master modern web development with HTML, CSS, JavaScript, React, Node.js, and more.",
        popular: true
    },
    {
        id: 2,
        title: "Data Science with Python",
        category: "data-science",
        level: "intermediate",
        duration: "45 hours",
        price: 79.99,
        originalPrice: 149.99,
        rating: 4.7,
        students: 12890,
        instructor: "Sarah Johnson",
        image: "fas fa-chart-line",
        description: "Learn data analysis, machine learning, and visualization with Python.",
        popular: true
    },
    {
        id: 3,
        title: "UI/UX Design Masterclass",
        category: "design",
        level: "beginner",
        duration: "38 hours",
        price: 69.99,
        originalPrice: 129.99,
        rating: 4.9,
        students: 9876,
        instructor: "Mike Chen",
        image: "fas fa-palette",
        description: "Create beautiful and user-friendly designs with modern tools and techniques.",
        popular: true
    },
    {
        id: 4,
        title: "Digital Marketing Strategy",
        category: "marketing",
        level: "intermediate",
        duration: "32 hours",
        price: 59.99,
        originalPrice: 119.99,
        rating: 4.6,
        students: 8765,
        instructor: "Lisa Brown",
        image: "fas fa-bullhorn",
        description: "Master digital marketing channels and grow your business online."
    },
    {
        id: 5,
        title: "Business Analytics",
        category: "business",
        level: "advanced",
        duration: "48 hours",
        price: 99.99,
        originalPrice: 199.99,
        rating: 4.8,
        students: 6543,
        instructor: "David Wilson",
        image: "fas fa-chart-bar",
        description: "Make data-driven business decisions with advanced analytics techniques."
    },
    {
        id: 6,
        title: "Mobile App Development",
        category: "web-development",
        level: "intermediate",
        duration: "42 hours",
        price: 84.99,
        originalPrice: 169.99,
        rating: 4.7,
        students: 7890,
        instructor: "Alex Rodriguez",
        image: "fas fa-mobile-alt",
        description: "Build native mobile apps for iOS and Android platforms."
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializePopularCourses();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = 'white';
                navbar.style.backdropFilter = 'none';
            }
        }
    });
}

// Initialize popular courses on homepage
function initializePopularCourses() {
    const popularCoursesGrid = document.getElementById('popular-courses-grid');
    if (popularCoursesGrid) {
        const popularCourses = coursesData.filter(course => course.popular).slice(0, 3);
        popularCoursesGrid.innerHTML = popularCourses.map(course => createCourseCard(course)).join('');
    }
}

// Create course card HTML
function createCourseCard(course) {
    const discount = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);
    
    return `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <div class="course-image">
                <i class="${course.image}"></i>
                <div class="course-badge">${course.level}</div>
            </div>
            <div class="course-content">
                <div class="course-category">${course.category.replace('-', ' ')}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <div class="meta-item">
                        <i class="fas fa-star"></i>
                        <span>${course.rating}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-users"></i>
                        <span>${course.students.toLocaleString()}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${course.duration}</span>
                    </div>
                </div>
                <div class="course-price">
                    <div class="price-info">
                        <span class="current-price">$${course.price}</span>
                        <span class="original-price">$${course.originalPrice}</span>
                        <span class="discount">${discount}% off</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// View course function
function viewCourse(courseId) {
    // Store course ID in localStorage for course detail page
    localStorage.setItem('selectedCourseId', courseId);
    window.location.href = 'course-detail.html';
}

// Initialize animations
function initializeAnimations() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .course-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Counter animation for stats
    animateCounters();
}

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format the number
            let displayValue = Math.floor(current);
            if (counter.textContent.includes('K')) {
                displayValue = (displayValue / 1000).toFixed(1) + 'K';
            } else if (counter.textContent.includes('%')) {
                displayValue = displayValue + '%';
            } else if (counter.textContent.includes('+')) {
                displayValue = displayValue + '+';
            }
            
            counter.textContent = displayValue;
        }, 20);
    });
}

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatRating(rating) {
    return '★'.repeat(Math.floor(rating)) + (rating % 1 ? '☆' : '');
}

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

// Export for use in other files
window.coursesData = coursesData;
window.createCourseCard = createCourseCard;
window.viewCourse = viewCourse;
