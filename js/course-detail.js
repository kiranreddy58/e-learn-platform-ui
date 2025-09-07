// ===== COURSE DETAIL PAGE JAVASCRIPT =====

let currentCourse = null;

// Initialize course detail page
document.addEventListener('DOMContentLoaded', function() {
    const courseId = localStorage.getItem('selectedCourseId') || 1;
    loadCourseDetails(courseId);
    initializeVideoModal();
    initializeCurriculum();
    initializeEnrollButton();
});

// Load course details
function loadCourseDetails(courseId) {
    const courses = window.coursesData || [];
    currentCourse = courses.find(course => course.id == courseId) || courses[0];
    
    if (currentCourse) {
        populateCourseInfo();
        loadCurriculum();
        loadReviews();
        loadRelatedCourses();
    }
}

// Populate course information
function populateCourseInfo() {
    // Update course details
    document.getElementById('course-category').textContent = currentCourse.category.replace('-', ' ');
    document.getElementById('course-title').textContent = currentCourse.title;
    document.getElementById('course-description').textContent = currentCourse.description;
    document.getElementById('course-rating').textContent = currentCourse.rating;
    document.getElementById('course-students').textContent = `${currentCourse.students.toLocaleString()} students`;
    document.getElementById('course-duration').textContent = currentCourse.duration;
    document.getElementById('course-level').textContent = currentCourse.level;
    document.getElementById('instructor-name').textContent = currentCourse.instructor;
    document.getElementById('course-price').textContent = `$${currentCourse.price}`;
    
    // Update page title
    document.title = `${currentCourse.title} - EduLearn`;
}

// Load curriculum
function loadCurriculum() {
    const curriculumList = document.getElementById('curriculum-list');
    if (!curriculumList) return;

    const curriculum = [
        {
            title: "Getting Started",
            lectures: 8,
            duration: "2h 30m",
            lessons: [
                { title: "Course Introduction", duration: "5:30", type: "video", preview: true },
                { title: "Setting Up Development Environment", duration: "15:45", type: "video" },
                { title: "Course Resources", duration: "3:20", type: "article" },
                { title: "Community Guidelines", duration: "2:15", type: "article" }
            ]
        },
        {
            title: "HTML Fundamentals",
            lectures: 12,
            duration: "4h 15m",
            lessons: [
                { title: "HTML Structure and Syntax", duration: "12:30", type: "video" },
                { title: "Working with Text Elements", duration: "18:45", type: "video" },
                { title: "Links and Navigation", duration: "14:20", type: "video" },
                { title: "Images and Media", duration: "16:10", type: "video" },
                { title: "HTML Forms", duration: "22:30", type: "video" },
                { title: "Semantic HTML", duration: "19:45", type: "video" }
            ]
        },
        {
            title: "CSS Styling",
            lectures: 15,
            duration: "5h 45m",
            lessons: [
                { title: "CSS Basics and Selectors", duration: "20:15", type: "video" },
                { title: "Box Model and Layout", duration: "25:30", type: "video" },
                { title: "Flexbox Layout", duration: "28:45", type: "video" },
                { title: "CSS Grid", duration: "32:20", type: "video" },
                { title: "Responsive Design", duration: "35:15", type: "video" }
            ]
        }
    ];

    curriculumList.innerHTML = curriculum.map((section, index) => `
        <div class="curriculum-section" data-section="${index}">
            <div class="curriculum-header" onclick="toggleCurriculumSection(${index})">
                <div>
                    <div class="curriculum-title">${section.title}</div>
                    <div class="curriculum-meta">${section.lectures} lectures • ${section.duration}</div>
                </div>
                <i class="fas fa-chevron-down curriculum-toggle"></i>
            </div>
            <div class="curriculum-content">
                ${section.lessons.map(lesson => `
                    <div class="lesson-item">
                        <i class="lesson-icon ${lesson.type === 'video' ? 'fas fa-play-circle' : 'fas fa-file-alt'}"></i>
                        <span class="lesson-title">${lesson.title}</span>
                        <span class="lesson-duration">${lesson.duration}</span>
                        ${lesson.preview ? '<span class="lesson-preview" onclick="openVideoModal()">Preview</span>' : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Toggle curriculum section
function toggleCurriculumSection(index) {
    const section = document.querySelector(`[data-section="${index}"]`);
    if (section) {
        section.classList.toggle('expanded');
    }
}

// Load reviews
function loadReviews() {
    const reviewsList = document.getElementById('reviews-list');
    if (!reviewsList) return;

    const reviews = [
        {
            name: "Emily Johnson",
            rating: 5,
            date: "2 weeks ago",
            text: "Excellent course! The instructor explains everything clearly and the projects are very practical. I've learned so much and feel confident about my web development skills now."
        },
        {
            name: "Michael Chen",
            rating: 5,
            date: "1 month ago",
            text: "This course exceeded my expectations. The content is up-to-date and the teaching style is engaging. Highly recommend for anyone wanting to learn web development."
        },
        {
            name: "Sarah Williams",
            rating: 4,
            date: "1 month ago",
            text: "Great course with lots of practical examples. The only minor issue is that some sections could be a bit more detailed, but overall very satisfied."
        }
    ];

    reviewsList.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <img src="https://via.placeholder.com/50" alt="${review.name}" class="reviewer-avatar">
                <div class="reviewer-info">
                    <div class="reviewer-name">${review.name}</div>
                    <div class="review-date">${review.date}</div>
                </div>
                <div class="review-rating">
                    ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                </div>
            </div>
            <div class="review-text">${review.text}</div>
        </div>
    `).join('');
}

// Load related courses
function loadRelatedCourses() {
    const relatedCoursesContainer = document.getElementById('related-courses');
    if (!relatedCoursesContainer) return;

    const courses = window.coursesData || [];
    const relatedCourses = courses.filter(course => 
        course.id !== currentCourse.id && 
        (course.category === currentCourse.category || course.level === currentCourse.level)
    ).slice(0, 3);

    relatedCoursesContainer.innerHTML = relatedCourses.map(course => `
        <div class="related-course" onclick="viewCourse(${course.id})">
            <div class="related-course-image">
                <i class="${course.image}"></i>
            </div>
            <div class="related-course-info">
                <div class="related-course-title">${course.title}</div>
                <div class="related-course-meta">
                    <span>${course.rating} ★</span>
                    <span>$${course.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize video modal
function initializeVideoModal() {
    const modal = document.getElementById('video-modal');
    const closeBtn = modal?.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeVideoModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeVideoModal();
            }
        });
    }

    // Preview video button
    const previewBtn = document.getElementById('course-preview-video');
    if (previewBtn) {
        previewBtn.addEventListener('click', openVideoModal);
    }
}

// Open video modal
function openVideoModal() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('course-video');
    
    if (modal && video) {
        modal.classList.add('active');
        modal.style.display = 'flex';
        video.play();
        document.body.style.overflow = 'hidden';
    }
}

// Close video modal
function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('course-video');
    
    if (modal && video) {
        modal.classList.remove('active');
        modal.style.display = 'none';
        video.pause();
        video.currentTime = 0;
        document.body.style.overflow = 'auto';
    }
}

// Initialize enroll button
function initializeEnrollButton() {
    const enrollBtn = document.getElementById('enroll-btn');
    if (enrollBtn) {
        enrollBtn.addEventListener('click', enrollInCourse);
    }
}

// Enroll in course
function enrollInCourse() {
    const enrollBtn = document.getElementById('enroll-btn');
    if (enrollBtn) {
        enrollBtn.classList.add('btn-loading');
        enrollBtn.disabled = true;
        
        // Simulate enrollment process
        setTimeout(() => {
            enrollBtn.classList.remove('btn-loading');
            enrollBtn.classList.remove('btn-primary');
            enrollBtn.classList.add('btn-success');
            enrollBtn.textContent = 'Enrolled!';
            enrollBtn.innerHTML = '<i class="fas fa-check"></i> Enrolled!';
            
            // Show success message
            showNotification('Successfully enrolled in course!', 'success');
            
            // Add to user's courses (simulate)
            addToMyCourses(currentCourse);
        }, 2000);
    }
}

// Add course to user's courses
function addToMyCourses(course) {
    let myCourses = JSON.parse(localStorage.getItem('myCourses') || '[]');
    
    // Check if already enrolled
    if (!myCourses.find(c => c.id === course.id)) {
        const enrolledCourse = {
            ...course,
            enrolledDate: new Date().toISOString(),
            progress: 0,
            status: 'in-progress'
        };
        myCourses.push(enrolledCourse);
        localStorage.setItem('myCourses', JSON.stringify(myCourses));
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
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
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// View course function (for related courses)
function viewCourse(courseId) {
    localStorage.setItem('selectedCourseId', courseId);
    window.location.reload();
}

// Initialize curriculum expansion
function initializeCurriculum() {
    // Expand first section by default
    setTimeout(() => {
        const firstSection = document.querySelector('[data-section="0"]');
        if (firstSection) {
            firstSection.classList.add('expanded');
        }
    }, 100);
}
