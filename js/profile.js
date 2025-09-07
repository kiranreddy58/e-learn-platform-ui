// ===== PROFILE PAGE JAVASCRIPT =====

let userCourses = [];
let userProgress = {};

// Initialize profile page
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    loadUserData();
    loadMyCourses();
    loadProgressData();
    loadCertificates();
    loadAchievements();
    initializeProgressCircle();
});

// Initialize tab functionality
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Load user data
function loadUserData() {
    // Simulate user data
    const userData = {
        name: "John Doe",
        title: "Full Stack Developer",
        coursesEnrolled: 12,
        coursesCompleted: 8,
        certificatesEarned: 5,
        learningHours: 156
    };

    document.getElementById('user-name').textContent = userData.name;
    document.getElementById('user-title').textContent = userData.title;
    document.getElementById('courses-enrolled').textContent = userData.coursesEnrolled;
    document.getElementById('courses-completed').textContent = userData.coursesCompleted;
    document.getElementById('certificates-earned').textContent = userData.certificatesEarned;
    document.getElementById('learning-hours').textContent = userData.learningHours;
}

// Load my courses
function loadMyCourses() {
    userCourses = JSON.parse(localStorage.getItem('myCourses') || '[]');
    
    // Add some sample courses if none exist
    if (userCourses.length === 0) {
        const sampleCourses = [
            {
                id: 1,
                title: "Complete Web Development Bootcamp",
                category: "web-development",
                progress: 75,
                status: "in-progress",
                image: "fas fa-code",
                enrolledDate: "2024-01-15"
            },
            {
                id: 2,
                title: "Data Science with Python",
                category: "data-science",
                progress: 100,
                status: "completed",
                image: "fas fa-chart-line",
                enrolledDate: "2024-01-01"
            },
            {
                id: 3,
                title: "UI/UX Design Masterclass",
                category: "design",
                progress: 45,
                status: "in-progress",
                image: "fas fa-palette",
                enrolledDate: "2024-02-01"
            }
        ];
        userCourses = sampleCourses;
        localStorage.setItem('myCourses', JSON.stringify(userCourses));
    }

    displayMyCourses();
    initializeCourseFilters();
}

// Display my courses
function displayMyCourses(filter = 'all') {
    const myCoursesGrid = document.getElementById('my-courses-grid');
    if (!myCoursesGrid) return;

    let coursesToShow = userCourses;
    
    if (filter !== 'all') {
        coursesToShow = userCourses.filter(course => course.status === filter);
    }

    myCoursesGrid.innerHTML = coursesToShow.map(course => `
        <div class="my-course-card">
            <div class="my-course-image">
                <i class="${course.image}"></i>
                <div class="course-status-badge ${course.status}">${course.status.replace('-', ' ')}</div>
            </div>
            <div class="my-course-content">
                <h3 class="my-course-title">${course.title}</h3>
                <div class="my-course-progress">
                    <div class="course-progress-header">
                        <span class="progress-info">Progress</span>
                        <span class="progress-percentage-text">${course.progress}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                </div>
                <div class="my-course-actions">
                    <button class="btn btn-primary btn-small" onclick="continueCourse(${course.id})">
                        ${course.status === 'completed' ? 'Review' : 'Continue'}
                    </button>
                    <button class="btn btn-secondary btn-small" onclick="viewCourse(${course.id})">
                        Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize course filters
function initializeCourseFilters() {
    const filterBtns = document.querySelectorAll('.courses-filter .filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Display filtered courses
            displayMyCourses(filter);
        });
    });
}

// Load progress data
function loadProgressData() {
    // Load recommended courses
    loadRecommendedCourses();
    
    // Initialize learning chart placeholder
    initializeLearningChart();
}

// Load recommended courses
function loadRecommendedCourses() {
    const recommendedContainer = document.getElementById('recommended-courses');
    if (!recommendedContainer) return;

    const allCourses = window.coursesData || [];
    const enrolledIds = userCourses.map(c => c.id);
    const recommended = allCourses.filter(course => !enrolledIds.includes(course.id)).slice(0, 3);

    recommendedContainer.innerHTML = recommended.map(course => `
        <div class="recommended-course" onclick="viewCourse(${course.id})">
            <div class="recommended-course-image">
                <i class="${course.image}"></i>
            </div>
            <div class="recommended-course-info">
                <div class="recommended-course-title">${course.title}</div>
                <div class="recommended-course-meta">
                    <span>${course.rating} ★</span>
                    <span>$${course.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize learning chart
function initializeLearningChart() {
    const chartContainer = document.querySelector('.chart-container');
    if (chartContainer) {
        chartContainer.innerHTML = `
            <div style="text-align: center; color: #666;">
                <i class="fas fa-chart-line" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p>Learning analytics chart would be displayed here</p>
                <p style="font-size: 0.875rem; opacity: 0.7;">Weekly learning activity visualization</p>
            </div>
        `;
    }
}

// Load certificates
function loadCertificates() {
    const certificatesGrid = document.getElementById('certificates-grid');
    if (!certificatesGrid) return;

    const certificates = [
        {
            id: 1,
            title: "Web Development Fundamentals",
            course: "Complete Web Development Bootcamp",
            date: "March 15, 2024",
            icon: "fas fa-code"
        },
        {
            id: 2,
            title: "JavaScript Mastery",
            course: "Advanced JavaScript Course",
            date: "February 28, 2024",
            icon: "fab fa-js-square"
        },
        {
            id: 3,
            title: "React Development",
            course: "React.js Complete Guide",
            date: "January 20, 2024",
            icon: "fab fa-react"
        }
    ];

    certificatesGrid.innerHTML = certificates.map(cert => `
        <div class="certificate-card">
            <div class="certificate-icon">
                <i class="${cert.icon}"></i>
            </div>
            <h3 class="certificate-title">${cert.title}</h3>
            <p class="certificate-course">${cert.course}</p>
            <p class="certificate-date">Earned on ${cert.date}</p>
            <button class="btn btn-primary btn-small" onclick="downloadCertificate(${cert.id})">
                <i class="fas fa-download"></i> Download
            </button>
        </div>
    `).join('');
}

// Load achievements
function loadAchievements() {
    const achievementsGrid = document.getElementById('achievements-grid');
    if (!achievementsGrid) return;

    const achievements = [
        {
            id: 1,
            title: "First Course",
            description: "Complete your first course",
            icon: "fas fa-trophy",
            unlocked: true
        },
        {
            id: 2,
            title: "Quick Learner",
            description: "Complete 3 courses in a month",
            icon: "fas fa-bolt",
            unlocked: true
        },
        {
            id: 3,
            title: "Streak Master",
            description: "Learn for 7 days straight",
            icon: "fas fa-fire",
            unlocked: true
        },
        {
            id: 4,
            title: "Knowledge Seeker",
            description: "Complete 10 courses",
            icon: "fas fa-book",
            unlocked: false
        },
        {
            id: 5,
            title: "Expert Level",
            description: "Complete 20 courses",
            icon: "fas fa-star",
            unlocked: false
        },
        {
            id: 6,
            title: "Master Student",
            description: "Complete 50 courses",
            icon: "fas fa-crown",
            unlocked: false
        }
    ];

    achievementsGrid.innerHTML = achievements.map(achievement => `
        <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
            <div class="achievement-icon">
                <i class="${achievement.icon}"></i>
            </div>
            <h3 class="achievement-title">${achievement.title}</h3>
            <p class="achievement-description">${achievement.description}</p>
        </div>
    `).join('');
}

// Initialize progress circle
function initializeProgressCircle() {
    const progressRing = document.querySelector('.progress-ring-fill');
    if (progressRing) {
        const radius = progressRing.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        const progress = 70; // 70% progress
        
        progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
        progressRing.style.strokeDashoffset = circumference - (progress / 100) * circumference;
    }
}

// Continue course function
function continueCourse(courseId) {
    localStorage.setItem('selectedCourseId', courseId);
    window.location.href = 'course-detail.html';
}

// View course function
function viewCourse(courseId) {
    localStorage.setItem('selectedCourseId', courseId);
    window.location.href = 'course-detail.html';
}

// Download certificate function
function downloadCertificate(certId) {
    // Simulate certificate download
    showNotification('Certificate download started!', 'success');
}

// Show notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 2000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}
