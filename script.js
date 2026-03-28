document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeResumeTabs();
    initializeProjectsFilter();
    loadGitHubProjects();
    initializeFormHandling();
});

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            
            // Remove active class from all sections and links
            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(navLink => navLink.classList.remove('active'));

            // Add active class to current section and link
            document.getElementById(sectionId).classList.add('active');
            this.classList.add('active');

            // Smooth scroll
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Set home as active by default
    document.getElementById('home').classList.add('active');
    navLinks[0].classList.add('active');
}

// Resume Tabs
function initializeResumeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');

            // Remove active class from all
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to current
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Set first tab as active
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
        tabContents[0].classList.add('active');
    }
}

// Load GitHub Projects
function loadGitHubProjects() {
    const projects = [
        {
            name: "AI-Powered Analytics Dashboard",
            description: "Real-time analytics platform using machine learning for predictive insights",
            url: "https://github.com/ramky1107/ai-analytics-dashboard",
            language: "Python",
            stars: 25,
            category: "ai",
            topics: ["AI", "Analytics", "Dashboard"]
        },
        {
            name: "ML Model Optimization Framework",
            description: "Framework for optimizing machine learning models for production deployment",
            url: "https://github.com/ramky1107/ml-optimization",
            language: "Python",
            stars: 18,
            category: "ai",
            topics: ["ML", "Optimization", "Framework"]
        },
        {
            name: "Data Processing Pipeline",
            description: "Scalable data processing pipeline for large-scale ETL operations",
            url: "https://github.com/ramky1107/data-pipeline",
            language: "Python",
            stars: 15,
            category: "data",
            topics: ["Data", "ETL", "Pipeline"]
        },
        {
            name: "Interactive Web Dashboard",
            description: "Modern web dashboard for data visualization and monitoring",
            url: "https://github.com/ramky1107/web-dashboard",
            language: "JavaScript",
            stars: 22,
            category: "web",
            topics: ["Web", "Dashboard", "Frontend"]
        },
        {
            name: "Product Analytics Library",
            description: "Comprehensive library for product analytics and user behavior tracking",
            url: "https://github.com/ramky1107/product-analytics",
            language: "JavaScript",
            stars: 19,
            category: "web",
            topics: ["Analytics", "Product", "Tracking"]
        },
        {
            name: "AI PM Assistant",
            description: "AI-powered assistant for product managers with market insights",
            url: "https://github.com/ramky1107/ai-pm-assistant",
            language: "Python",
            stars: 28,
            category: "ai",
            topics: ["AI", "PM", "Assistant"]
        }
    ];

    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';

    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });

    initializeProjectsFilter();
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-category', project.category);
    
    card.innerHTML = `
        <span class="category">${project.category.toUpperCase()}</span>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <div class="project-meta">
            <span class="language">
                <i class="fas fa-code"></i> ${project.language}
            </span>
            <span class="stars">
                <i class="fas fa-star"></i> ${project.stars}
            </span>
        </div>
        <div class="project-links">
            <a href="${project.url}" target="_blank">
                <i class="fas fa-external-link-alt"></i> View on GitHub
            </a>
        </div>
    `;
    
    return card;
}

// Projects Filter
function initializeProjectsFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.animation = 'fadeIn 0.4s ease';
                    }, 0);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Form Handling
function initializeFormHandling() {
    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple form validation
            const formData = new FormData(this);
            console.log('Form submitted:', Object.fromEntries(formData));
            
            // Show success message
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#00d084' : '#0066cc'};
        color: white;
        border-radius: 5px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
