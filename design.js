// Design.js - Handles all design-related functionality
class DesignManager {
  constructor() {
    // Initialize design features
    this.initDesignFeatures();
  }

  // Initialize all design features
  initDesignFeatures() {
    this.addHoverEffects();
    this.addLoadingAnimations();
    this.addFormAnimations();
    this.addCardAnimations();
    this.addButtonEffects();
  }

  // Add hover effects to cards and buttons
  addHoverEffects() {
    // Balance card hover effect
    const balanceCard = document.querySelector('.balance-card');
    if (balanceCard) {
      balanceCard.addEventListener('mouseenter', () => {
        this.addHoverClass(balanceCard, 'hover-effect');
      });
      
      balanceCard.addEventListener('mouseleave', () => {
        this.removeHoverClass(balanceCard, 'hover-effect');
      });
    }

    // Stat cards hover effects
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        this.addHoverClass(card, 'stat-hover');
      });
      
      card.addEventListener('mouseleave', () => {
        this.removeHoverClass(card, 'stat-hover');
      });
    });

    // Form cards hover effects
    const formCards = document.querySelectorAll('.form-card');
    formCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        this.addHoverClass(card, 'form-hover');
      });
      
      card.addEventListener('mouseleave', () => {
        this.removeHoverClass(card, 'form-hover');
      });
    });
  }

  // Add loading animations
  addLoadingAnimations() {
    // Add loading animation to buttons
    const buttons = document.querySelectorAll('.action-btn, .login-btn');
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        this.addLoadingState(button);
      });
    });
  }

  // Add form animations
  addFormAnimations() {
    // Input focus animations
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        this.addFocusClass(input);
      });
      
      input.addEventListener('blur', () => {
        this.removeFocusClass(input);
      });
    });
  }

  // Add card animations
  addCardAnimations() {
    // Animate cards on page load
    const cards = document.querySelectorAll('.stat-card, .form-card, .balance-card');
    cards.forEach((card, index) => {
      setTimeout(() => {
        this.addAnimationClass(card, 'fade-in-up');
      }, index * 100);
    });
  }

  // Add button effects
  addButtonEffects() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.action-btn, .login-btn, .toggle-btn');
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        this.createRippleEffect(e, button);
      });
    });
  }

  // Utility methods
  addHoverClass(element, className) {
    element.classList.add(className);
  }

  removeHoverClass(element, className) {
    element.classList.remove(className);
  }

  addFocusClass(element) {
    element.classList.add('input-focus');
  }

  removeFocusClass(element) {
    element.classList.remove('input-focus');
  }

  addAnimationClass(element, className) {
    element.classList.add(className);
  }

  addLoadingState(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    setTimeout(() => {
      button.innerHTML = originalText;
      button.disabled = false;
    }, 2000);
  }

  createRippleEffect(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // Add smooth scrolling
  addSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // Add theme switching functionality
  addThemeSwitcher() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.addEventListener('click', () => {
      this.toggleTheme();
    });
    
    document.body.appendChild(themeToggle);
  }

  toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const icon = document.querySelector('.theme-toggle i');
    if (document.body.classList.contains('dark-theme')) {
      icon.className = 'fas fa-sun';
    } else {
      icon.className = 'fas fa-moon';
    }
  }

  // Add notification system
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-${this.getNotificationIcon(type)}"></i>
        <span>${message}</span>
      </div>
      <button class="notification-close" onclick="this.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 3000);
  }

  getNotificationIcon(type) {
    switch (type) {
      case 'success': return 'check-circle';
      case 'error': return 'exclamation-circle';
      case 'warning': return 'exclamation-triangle';
      default: return 'info-circle';
    }
  }

  // Add progress bar animation
  animateProgressBar(progressBar, targetPercentage) {
    let currentPercentage = 0;
    const increment = targetPercentage / 100;
    
    const animation = setInterval(() => {
      currentPercentage += increment;
      progressBar.style.width = currentPercentage + '%';
      
      if (currentPercentage >= targetPercentage) {
        clearInterval(animation);
        progressBar.style.width = targetPercentage + '%';
      }
    }, 20);
  }

  // Add typing animation
  addTypingAnimation(element, text, speed = 100) {
    element.textContent = '';
    let index = 0;
    
    const typeWriter = () => {
      if (index < text.length) {
        element.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
      }
    };
    
    typeWriter();
  }

  // Add parallax effect
  addParallaxEffect() {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax');
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });
  }
}

// Initialize design manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const designManager = new DesignManager();
  
  // Make design manager globally available
  window.designManager = designManager;
});

// Add CSS for design effects
const designCSS = `
  /* Hover Effects */
  .hover-effect {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
  }

  .stat-hover {
    transform: scale(1.05);
    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
  }

  .form-hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    border-color: #667eea;
  }

  /* Input Focus Effects */
  .input-focus {
    border-color: #667eea !important;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
    transform: scale(1.02);
  }

  /* Animations */
  .fade-in-up {
    animation: fadeInUp 0.6s ease-out;
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Ripple Effect */
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple 0.6s linear;
    pointer-events: none;
  }

  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }

  /* Theme Toggle */
  .theme-toggle {
    position: fixed;
    top: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    z-index: 1000;
    transition: all 0.3s ease;
  }

  .theme-toggle:hover {
    transform: scale(1.1);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }

  /* Dark Theme */
  .dark-theme {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    color: #ffffff;
  }

  .dark-theme .header {
    background: #1a1a2e;
    color: #ffffff;
  }

  .dark-theme .bank-container {
    background: #1a1a2e;
    color: #ffffff;
  }

  /* Notifications */
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #ffffff;
    border: 1px solid #e1e5e9;
    border-radius: 10px;
    padding: 1rem 1.5rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    display: flex;
    align-items: center;
    gap: 1rem;
    min-width: 300px;
    animation: slideInRight 0.3s ease;
  }

  .notification-success {
    border-color: #28a745;
  }

  .notification-error {
    border-color: #dc3545;
  }

  .notification-warning {
    border-color: #ffc107;
  }

  .notification-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: 1;
  }

  .notification-content i {
    font-size: 1.2rem;
  }

  .notification-success .notification-content i {
    color: #28a745;
  }

  .notification-error .notification-content i {
    color: #dc3545;
  }

  .notification-warning .notification-content i {
    color: #ffc107;
  }

  .notification-close {
    background: none;
    border: none;
    color: #666;
    cursor: pointer;
    font-size: 1rem;
    padding: 0.25rem;
  }

  .notification-close:hover {
    color: #333;
  }

  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  /* Loading Spinner */
  .fa-spinner {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

// Inject CSS
const style = document.createElement('style');
style.textContent = designCSS;
document.head.appendChild(style);