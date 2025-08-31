// Birthday Surprise Webpage
class BirthdaySurprise {
    constructor() {
        this.correctAnswer = "23/july/2025";
        this.init();
    }

    init() {
        this.bindEvents();
        this.createSparkles();
        this.startBackgroundAnimations();
    }

    bindEvents() {
        // Unlock button click
        const unlockBtn = document.getElementById('unlock-btn');
        if (unlockBtn) {
            unlockBtn.addEventListener('click', () => this.checkBirthday());
        }

        // Enter key press on input
        const birthdayInput = document.getElementById('birthday-input');
        if (birthdayInput) {
            birthdayInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.checkBirthday();
                }
            });
        }

        // Continue button click
        const continueBtn = document.getElementById('continue-btn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => this.continueJourney());
        }

        // Next buttons for journey pages
        const nextButtons = document.querySelectorAll('.next-button');
        nextButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const nextPage = e.target.getAttribute('data-next');
                if (nextPage) {
                    this.navigateToPage(nextPage);
                }
            });
        });

        // Restart button
        const restartBtn = document.getElementById('restart-journey');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restartJourney());
        }
    }

    checkBirthday() {
        const input = document.getElementById('birthday-input');
        const userAnswer = input.value.trim().toLowerCase();
        const errorMessage = document.getElementById('error-message');

        // Hide any previous error message
        this.hideErrorMessage();

        if (userAnswer === this.correctAnswer.toLowerCase()) {
            this.showSuccess();
        } else {
            this.showError();
        }
    }

    showSuccess() {
        // Hide the unlock section
        const unlockSection = document.querySelector('.unlock-section');
        if (unlockSection) {
            unlockSection.style.opacity = '0';
            unlockSection.style.transform = 'scale(0.8)';
            setTimeout(() => {
                unlockSection.style.display = 'none';
            }, 500);
        }

        // Show success message
        const successMessage = document.getElementById('success-message');
        if (successMessage) {
            successMessage.classList.remove('hidden');
            
            // Add glowing background effect
            this.addGlowingEffect();
            
            // Add celebration sparkles
            this.createCelebrationSparkles();
        }
    }

    showError() {
        const errorMessage = document.getElementById('error-message');
        if (errorMessage) {
            errorMessage.textContent = "❌ Try again thapa pota serupu varum";
            errorMessage.style.display = 'block';
            
            // Add shake animation
            errorMessage.style.animation = 'none';
            setTimeout(() => {
                errorMessage.style.animation = 'error-shake 0.5s ease-in-out';
            }, 10);

            // Hide error message after 3 seconds
            setTimeout(() => {
                this.hideErrorMessage();
            }, 3000);
        }
    }

    hideErrorMessage() {
        const errorMessage = document.getElementById('error-message');
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    }

    addGlowingEffect() {
        // Create glowing light effect
        const body = document.body;
        body.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.4) 0%, rgba(255, 105, 180, 0.3) 50%, rgba(147, 112, 219, 0.2) 100%)';
        
        // Add transition for smooth background change
        body.style.transition = 'background 2s ease-in-out';
    }

    createCelebrationSparkles() {
        const container = document.querySelector('.sparkles-container');
        if (!container) return;

        // Create extra celebration sparkles
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createSingleSparkle(container);
            }, i * 100);
        }
    }

    createSingleSparkle(container) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle celebration-sparkle';
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.background = this.getRandomColor();
        sparkle.style.boxShadow = `0 0 20px ${this.getRandomColor()}`;
        sparkle.style.animation = 'celebration-sparkle 2s ease-out forwards';
        
        container.appendChild(sparkle);

        // Remove sparkle after animation
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }

    getRandomColor() {
        const colors = ['#FF69B4', '#9370DB', '#FFD700', '#00CED1', '#FF6347', '#32CD32'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    createSparkles() {
        const container = document.querySelector('.sparkles-container');
        if (!container) return;

        // Create initial sparkles
        const sparkles = container.querySelectorAll('.sparkle');
        sparkles.forEach((sparkle, index) => {
            sparkle.style.animationDelay = `${index * 0.5}s`;
        });
    }

    startBackgroundAnimations() {
        // Start cloud animations
        this.animateClouds();
        
        // Start sparkle animations
        this.animateSparkles();
    }

    animateClouds() {
        const clouds = document.querySelectorAll('.cloud');
        clouds.forEach((cloud, index) => {
            cloud.style.animationDelay = `${index * 4}s`;
        });
    }

    animateSparkles() {
        const sparkles = document.querySelectorAll('.sparkle');
        sparkles.forEach((sparkle, index) => {
            sparkle.style.animationDelay = `${index * 0.5}s`;
        });
    }

    continueJourney() {
        // Hide success message
        const successMessage = document.getElementById('success-message');
        if (successMessage) {
            successMessage.classList.add('hidden');
        }
        
        // Show first journey page
        this.showPage('page-1');
    }

    showPage(pageId) {
        // Hide all pages
        const allPages = document.querySelectorAll('.page');
        allPages.forEach(page => {
            page.classList.remove('active');
            page.classList.add('hidden');
        });

        // Show the requested page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            setTimeout(() => {
                targetPage.classList.add('active');
            }, 100);
        }
    }

    navigateToPage(pageId) {
        this.showPage(pageId);
    }

    restartJourney() {
        // Hide all pages
        const allPages = document.querySelectorAll('.page');
        allPages.forEach(page => {
            page.classList.remove('active');
            page.classList.add('hidden');
        });

        // Reset the page
        this.resetPage();
    }

    resetPage() {
        // Show unlock section again
        const unlockSection = document.querySelector('.unlock-section');
        if (unlockSection) {
            unlockSection.style.display = 'flex';
            unlockSection.style.opacity = '1';
            unlockSection.style.transform = 'scale(1)';
        }

        // Clear input
        const input = document.getElementById('birthday-input');
        if (input) {
            input.value = '';
        }

        // Reset background
        document.body.style.background = 'linear-gradient(135deg, #87CEEB 0%, #B0E0E6 25%, #E0F6FF 50%, #F0F8FF 75%, #FFFFFF 100%)';
    }
}

// Add celebration sparkle animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes celebration-sparkle {
        0% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.5) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
    
    .celebration-sparkle {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        position: absolute;
        pointer-events: none;
    }
`;
document.head.appendChild(style);

// Initialize the birthday surprise when page loads
document.addEventListener('DOMContentLoaded', () => {
    new BirthdaySurprise();
});

// Add some interactive sparkles on mouse move
document.addEventListener('mousemove', (e) => {
    // Create a small sparkle at mouse position occasionally
    if (Math.random() < 0.1) {
        createMouseSparkle(e.clientX, e.clientY);
    }
});

function createMouseSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = '#FFD700';
    sparkle.style.borderRadius = '50%';
    sparkle.style.boxShadow = '0 0 10px #FFD700';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1000';
    sparkle.style.animation = 'mouse-sparkle 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 1000);
}

// Add mouse sparkle animation
const mouseStyle = document.createElement('style');
mouseStyle.textContent = `
    @keyframes mouse-sparkle {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-20px);
        }
    }
`;
document.head.appendChild(mouseStyle);
