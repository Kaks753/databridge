// Global state management
        const state = {
            user: JSON.parse(localStorage.getItem('user')) || null,
            darkMode: localStorage.getItem('darkMode') === 'true',
            courses: {
                'excel-business': {
                    title: 'Excel Power User to Business Analyst',
                    duration: '4-6 weeks',
                    lessons: 24,
                    price: 199,
                    description: 'Transform your Excel skills from basic functions to advanced business analysis capabilities.',
                    modules: [
                        {
                            title: 'Advanced Excel Functions & Formulas',
                            lessons: ['VLOOKUP & HLOOKUP Mastery', 'INDEX & MATCH Functions', 'Array Formulas', 'Conditional Logic with IF Statements', 'Date & Time Functions', 'Text Manipulation Functions'],
                            duration: '1 week'
                        },
                        {
                            title: 'PivotTables & Dynamic Charts',
                            lessons: ['PivotTable Fundamentals', 'Advanced PivotTable Features', 'Dynamic Chart Creation', 'Slicers & Timelines', 'PivotChart Mastery', 'Data Model Integration'],
                            duration: '1 week'
                        },
                        {
                            title: 'Data Visualization & Dashboards',
                            lessons: ['Chart Design Principles', 'Interactive Dashboards', 'Conditional Formatting', 'Data Validation', 'Form Controls', 'Dashboard Best Practices'],
                            duration: '1-2 weeks'
                        },
                        {
                            title: 'Business Analysis & Reporting',
                            lessons: ['Financial Modeling Basics', 'KPI Development', 'Automated Reporting', 'Data Interpretation', 'Business Case Studies', 'Presentation Skills'],
                            duration: '1-2 weeks'
                        }
                    ],
                    projects: [
                        'Sales Performance Dashboard',
                        'Financial Budget Model',
                        'Customer Analysis Report',
                        'KPI Tracking System'
                    ]
                },
                'business-intelligence': {
                    title: 'Business Intelligence with Excel & SQL',
                    duration: '6-8 weeks',
                    lessons: 36,
                    price: 299,
                    description: 'Master SQL database queries and Power BI to create comprehensive business intelligence solutions.',
                    modules: [
                        {
                            title: 'SQL Fundamentals',
                            lessons: ['Database Concepts', 'SELECT Statements', 'WHERE Clauses', 'JOINs & Relationships', 'GROUP BY & Aggregations', 'Subqueries & CTEs'],
                            duration: '2 weeks'
                        },
                        {
                            title: 'Advanced SQL & Data Manipulation',
                            lessons: ['Window Functions', 'Stored Procedures', 'Views & Indexes', 'Data Import/Export', 'Query Optimization', 'Database Design'],
                            duration: '2 weeks'
                        },
                        {
                            title: 'Power Query & Power BI',
                            lessons: ['Power Query Basics', 'Data Transformation', 'Power BI Desktop', 'DAX Formulas', 'Report Creation', 'Publishing & Sharing'],
                            duration: '2 weeks'
                        },
                        {
                            title: 'BI Implementation & Strategy',
                            lessons: ['Data Modeling', 'ETL Processes', 'KPI Framework', 'Dashboard Design', 'Performance Optimization', 'BI Best Practices'],
                            duration: '2 weeks'
                        }
                    ],
                    projects: [
                        'Sales Analytics Dashboard',
                        'Customer Segmentation Analysis',
                        'Financial Performance BI System',
                        'Operational Metrics Platform'
                    ]
                },
                'python-data-analysis': {
                    title: 'From Excel to Python Data Analysis',
                    duration: '8-12 weeks',
                    lessons: 48,
                    price: 399,
                    description: 'Complete transition from Excel to Python for data analysis, visualization, and machine learning.',
                    modules: [
                        {
                            title: 'Python Fundamentals',
                            lessons: ['Python Syntax & Variables', 'Data Types & Structures', 'Control Flow', 'Functions & Modules', 'File Handling', 'Error Handling'],
                            duration: '2 weeks'
                        },
                        {
                            title: 'Data Manipulation with Pandas',
                            lessons: ['DataFrames & Series', 'Data Loading & Saving', 'Data Cleaning', 'Data Transformation', 'Grouping & Aggregation', 'Merging & Joining'],
                            duration: '2-3 weeks'
                        },
                        {
                            title: 'Data Visualization',
                            lessons: ['Matplotlib Basics', 'Seaborn for Statistical Plots', 'Interactive Visualizations', 'Dashboard Creation', 'Plot Customization', 'Storytelling with Data'],
                            duration: '2 weeks'
                        },
                        {
                            title: 'Machine Learning Basics',
                            lessons: ['ML Concepts', 'Scikit-learn Introduction', 'Regression Analysis', 'Classification Models', 'Model Evaluation', 'Feature Engineering'],
                            duration: '2-3 weeks'
                        },
                        {
                            title: 'Real-world Projects',
                            lessons: ['Project Planning', 'Data Collection', 'Analysis Pipeline', 'Model Deployment', 'Documentation', 'Portfolio Development'],
                            duration: '2-2 weeks'
                        }
                    ],
                    projects: [
                        'Sales Forecasting Model',
                        'Customer Churn Prediction',
                        'Financial Risk Analysis',
                        'Marketing Campaign Optimization',
                        'Supply Chain Analytics'
                    ]
                },
                'financial-modeling': {
                    title: 'Financial Modeling & Analysis Mastery',
                    duration: '6 weeks',
                    lessons: 30,
                    price: 249,
                    description: 'Advanced financial modeling, valuation techniques, and investment analysis for finance professionals.',
                    modules: [
                        {
                            title: 'Financial Statement Analysis',
                            lessons: ['Income Statement Modeling', 'Balance Sheet Dynamics', 'Cash Flow Analysis', 'Ratio Analysis', 'Trend Analysis', 'Comparative Analysis'],
                            duration: '1.5 weeks'
                        },
                        {
                            title: 'Valuation Models',
                            lessons: ['DCF Modeling', 'Comparable Company Analysis', 'Precedent Transactions', 'LBO Models', 'Option Valuation', 'Sensitivity Analysis'],
                            duration: '2 weeks'
                        },
                        {
                            title: 'Risk Analysis & Monte Carlo',
                            lessons: ['Risk Metrics', 'Scenario Analysis', 'Monte Carlo Simulation', 'Value at Risk', 'Stress Testing', 'Portfolio Optimization'],
                            duration: '1.5 weeks'
                        },
                        {
                            title: 'Investment Analytics',
                            lessons: ['Capital Budgeting', 'Project Valuation', 'Real Options', 'Portfolio Theory', 'Performance Attribution', 'Reporting & Presentation'],
                            duration: '1 week'
                        }
                    ],
                    projects: [
                        'Corporate Valuation Model',
                        'Investment Portfolio Analyzer',
                        'Risk Management Dashboard',
                        'Budget Planning System'
                    ]
                },
                'complete-bundle': {
                    title: 'Complete Data Science Transformation Bundle',
                    duration: '12-16 weeks',
                    lessons: 138,
                    price: 699,
                    originalPrice: 1146,
                    description: 'Complete learning path from Excel basics to advanced data science with all courses included.',
                    includes: ['All 4 individual courses', '1-on-1 mentoring sessions', 'Career guidance', 'Job placement assistance', 'Certificate of completion', 'Lifetime access to updates']
                }
            }
        };

        // Theme management
        function initTheme() {
            const toggles = document.querySelectorAll('.theme-toggle');
            toggles.forEach(toggle => {
                if (state.darkMode) {
                    toggle.classList.add('dark');
                    document.documentElement.classList.add('dark');
                }
                toggle.addEventListener('click', toggleTheme);
            });
        }

        function toggleTheme() {
            state.darkMode = !state.darkMode;
            localStorage.setItem('darkMode', state.darkMode);
            document.documentElement.classList.toggle('dark');
            document.querySelectorAll('.theme-toggle').forEach(toggle => {
                toggle.classList.toggle('dark');
            });
        }

        // Mobile menu
        function initMobileMenu() {
            const menuBtn = document.getElementById('mobileMenuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
                const icon = menuBtn.querySelector('i');
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            });

            // Close menu when clicking menu items
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    menuBtn.querySelector('i').classList.add('fa-bars');
                    menuBtn.querySelector('i').classList.remove('fa-times');
                });
            });
        }

        // Modal management
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Notification system
        function showNotification(message, type = 'success') {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.className = `notification ${type}`;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 5000);
        }

        // Course management
        function startCourse(courseId) {
            if (!state.user) {
                openModal('authModal');
                return;
            }
            
            const course = state.courses[courseId];
            if (!course) return;
            
            // Update course modal content
            document.getElementById('courseTitle').textContent = course.title;
            document.getElementById('courseContent').innerHTML = generateCourseContent(course);
            openModal('courseModal');
            
            // Save progress
            if (!state.user.courses) state.user.courses = {};
            if (!state.user.courses[courseId]) {
                state.user.courses[courseId] = {
                    started: new Date().toISOString(),
                    progress: 0,
                    completedLessons: []
                };
                localStorage.setItem('user', JSON.stringify(state.user));
                showNotification(`Started course: ${course.title}`);
            }
        }

        function generateCourseContent(course) {
            let content = `
                <div class="mb-8">
                    <div class="course-video">
                        <i class="fas fa-play-circle"></i>
                    </div>
                    <h3 class="text-2xl font-bold mb-4">${course.title}</h3>
                    <p class="text-gray-600 mb-4">${course.description}</p>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div class="bg-blue-50 p-4 rounded-lg text-center">
                            <i class="fas fa-clock text-blue-500 text-2xl mb-2"></i>
                            <div class="font-semibold">${course.duration}</div>
                            <div class="text-sm text-gray-600">Duration</div>
                        </div>
                        <div class="bg-green-50 p-4 rounded-lg text-center">
                            <i class="fas fa-graduation-cap text-green-500 text-2xl mb-2"></i>
                            <div class="font-semibold">${course.lessons} Lessons</div>
                            <div class="text-sm text-gray-600">Total Content</div>
                        </div>
                        <div class="bg-purple-50 p-4 rounded-lg text-center">
                            <i class="fas fa-certificate text-purple-500 text-2xl mb-2"></i>
                            <div class="font-semibold">Certificate</div>
                            <div class="text-sm text-gray-600">Upon Completion</div>
                        </div>
                    </div>
            `;
            
            if (course.modules) {
                content += `
                    <div class="mb-8">
                        <h4 class="text-xl font-bold mb-4">Course Modules</h4>
                        <div class="space-y-4">
                `;
                
                course.modules.forEach((module, index) => {
                    content += `
                        <div class="border border-gray-200 rounded-lg p-4">
                            <div class="flex justify-between items-center mb-3">
                                <h5 class="font-semibold text-lg">Module ${index + 1}: ${module.title}</h5>
                                <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">${module.duration}</span>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                                ${module.lessons.map(lesson => `
                                    <div class="flex items-center p-2 bg-gray-50 rounded">
                                        <i class="fas fa-play-circle text-green-500 mr-2"></i>
                                        <span class="text-sm">${lesson}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                });
                
                content += `</div></div>`;
            }
            
            if (course.projects) {
                content += `
                    <div class="mb-8">
                        <h4 class="text-xl font-bold mb-4">Hands-on Projects</h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${course.projects.map(project => `
                                <div class="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg">
                                    <i class="fas fa-project-diagram text-purple-500 text-xl mb-2"></i>
                                    <div class="font-semibold">${project}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
            
            if (course.includes) {
                content += `
                    <div class="mb-8">
                        <h4 class="text-xl font-bold mb-4">What's Included</h4>
                        <div class="space-y-2">
                            ${course.includes.map(item => `
                                <div class="flex items-center">
                                    <i class="fas fa-check-circle text-green-500 mr-3"></i>
                                    <span>${item}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
            
            content += `
                <div class="text-center">
                    <div class="mb-4">
                        <span class="text-3xl font-bold text-purple-600">$${course.price}</span>
                        ${course.originalPrice ? `<span class="text-lg text-gray-500 line-through ml-2">$${course.originalPrice}</span>` : ''}
                    </div>
                    <button onclick="enrollInCourse('${course.title}')" class="btn-primary text-white px-8 py-3 rounded-full font-semibold text-lg">
                        <i class="fas fa-credit-card mr-2"></i>Enroll Now
                    </button>
                </div>
            `;
            
            return content;
        }

        function enrollInCourse(courseTitle) {
            showNotification(`Redirecting to payment for: ${courseTitle}`, 'success');
            // In a real implementation, this would redirect to payment processor
            window.open('https://paypal.me/musyokas753', '_blank');
        }

        function startFreeTrial() {
            if (!state.user) {
                openModal('authModal');
                return;
            }
            showNotification('Welcome to your 7-day free trial! Check your email for access details.', 'success');
        }

        function openTemplateStore() {
            showNotification('Template store coming soon! Contact Stephen directly for premium templates.', 'success');
        }

        // Authentication
        function initAuth() {
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            const switchBtn = document.getElementById('switchAuthMode');
            let isLoginMode = true;

            switchBtn.addEventListener('click', () => {
                isLoginMode = !isLoginMode;
                if (isLoginMode) {
                    loginForm.style.display = 'block';
                    registerForm.style.display = 'none';
                    document.getElementById('authTitle').textContent = 'Sign In';
                    switchBtn.textContent = "Don't have an account? Sign up";
                } else {
                    loginForm.style.display = 'none';
                    registerForm.style.display = 'block';
                    document.getElementById('authTitle').textContent = 'Create Account';
                    switchBtn.textContent = 'Already have an account? Sign in';
                }
            });

            loginForm.addEventListener('submit', handleLogin);
            registerForm.addEventListener('submit', handleRegister);
        }

        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Simple validation - in production, this would authenticate with a server
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                state.user = user;
                localStorage.setItem('user', JSON.stringify(user));
                showNotification(`Welcome back, ${user.name}!`, 'success');
                closeModal('authModal');
                updateUIForLoggedInUser();
            } else {
                showNotification('Invalid email or password', 'error');
            }
        }

        function handleRegister(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validation
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            if (!validatePassword(password)) {
                showNotification('Password must be at least 8 characters with uppercase, lowercase, and number', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.find(u => u.email === email)) {
                showNotification('Email already registered', 'error');
                return;
            }
            
            // Create new user
            const newUser = {
                id: Date.now(),
                name,
                email,
                password, // In production, this should be hashed
                joined: new Date().toISOString(),
                courses: {}
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            state.user = newUser;
            localStorage.setItem('user', JSON.stringify(newUser));
            
            showNotification(`Welcome to DataBridge Academy, ${name}!`, 'success');
            closeModal('authModal');
            updateUIForLoggedInUser();
        }

        function validateEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function validatePassword(password) {
            return password.length >= 8 && 
                   /[A-Z]/.test(password) && 
                   /[a-z]/.test(password) && 
                   /\d/.test(password);
        }

        function updateUIForLoggedInUser() {
            // Update UI to show user is logged in
            // This would typically update navigation, show user dashboard, etc.
        }

        // Newsletter subscription
        function initNewsletter() {
            document.getElementById('newsletterForm').addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('newsletterEmail').value;
                
                if (!validateEmail(email)) {
                    showNotification('Please enter a valid email address', 'error');
                    return;
                }
                
                // Store newsletter subscription
                const subscribers = JSON.parse(localStorage.getItem('newsletter') || '[]');
                if (subscribers.includes(email)) {
                    showNotification('You are already subscribed!', 'error');
                    return;
                }
                
                subscribers.push(email);
                localStorage.setItem('newsletter', JSON.stringify(subscribers));
                
                showNotification('Successfully subscribed to our newsletter!', 'success');
                document.getElementById('newsletterEmail').value = '';
            });
        }

        // Contact form
        function initContactForm() {
            document.getElementById('contactForm').addEventListener('submit', (e) => {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    skillLevel: document.getElementById('skillLevel').value,
                    learningGoal: document.getElementById('learningGoal').value,
                    message: document.getElementById('message').value,
                    submitted: new Date().toISOString()
                };
                
                if (!validateEmail(formData.email)) {
                    showNotification('Please enter a valid email address', 'error');
                    return;
                }
                
                // Store contact form submission
                const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
                contacts.push(formData);
                localStorage.setItem('contacts', JSON.stringify(contacts));
                
                showNotification('Message sent successfully! Stephen will contact you within 24 hours.', 'success');
                document.getElementById('contactForm').reset();
                
                // In production, this would send email to Stephen
                const mailtoLink = `mailto:musyokas753@gmail.com?subject=New Contact from DataBridge Academy&body=Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0ASkill Level: ${formData.skillLevel}%0ALearning Goal: ${formData.learningGoal}%0AMessage: ${formData.message}`;
                window.open(mailtoLink);
            });
        }

        // Smooth scrolling for navigation links
        function initSmoothScrolling() {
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
        }

        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            initTheme();
            initMobileMenu();
            initAuth();
            initNewsletter();
            initContactForm();
            initSmoothScrolling();
            
            // Update UI if user is already logged in
            if (state.user) {
                updateUIForLoggedInUser();
            }
            
            // Add loading animations
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            });
            
            document.querySelectorAll('.card-hover').forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        });

        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                closeModal(e.target.id);
            }
        });

        // Keyboard navigation for modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(modal => {
                    closeModal(modal.id);
                });
            }
        });

        // Progress tracking for courses
        function updateProgress(courseId, lessonId) {
            if (!state.user || !state.user.courses[courseId]) return;
            
            const course = state.user.courses[courseId];
            if (!course.completedLessons.includes(lessonId)) {
                course.completedLessons.push(lessonId);
                course.progress = Math.round((course.completedLessons.length / state.courses[courseId].lessons) * 100);
                localStorage.setItem('user', JSON.stringify(state.user));
                
                showNotification(`Lesson completed! Progress: ${course.progress}%`, 'success');
            }
        }

        // SEO and Analytics (placeholders for production)
        function initAnalytics() {
            // Google Analytics would be initialized here
            // Facebook Pixel would be initialized here
            // Other tracking codes would be added here
        }

        // Service Worker registration for PWA capabilities
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(console.error);
        }