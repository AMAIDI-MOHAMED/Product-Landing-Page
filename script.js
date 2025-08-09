/**
 * GizmoPro Smart Watch Landing Page
 * Professional JavaScript Module with Modern ES6+ Features
 * 
 * Features:
 * - Intersection Observer API for performance-optimized animations
 * - Advanced form validation with user feedback
 * - Modular code architecture for maintainability
 * - Error handling and accessibility considerations
 * 
 * @author Professional Frontend Developer
 * @version 2.0.0
 */

'use strict';

/**
 * Main Application Module
 * Encapsulates all functionality to prevent global namespace pollution
 */
const GizmoProApp = (() => {
  
  // Configuration constants
  const CONFIG = {
    ANIMATION_THRESHOLD: 0.1,
    ANIMATION_DELAY: 100,
    SUCCESS_MESSAGE: 'Thank you! We will contact you soon.',
    ERROR_MESSAGE: 'Please enter a valid email address.',
    COLORS: {
      SUCCESS: '#40c057',
      ERROR: '#ff4c4c'
    }
  };

  // DOM element cache for performance
  const DOM = {
    fadeElements: null,
    form: null,
    emailInput: null,
    formMessage: null
  };

  /**
   * Initialize DOM element references
   * Caches DOM queries for better performance
   */
  const initDOMReferences = () => {
    DOM.fadeElements = document.querySelectorAll('.fade-in');
    DOM.form = document.getElementById('form');
    DOM.emailInput = document.getElementById('email');
    DOM.formMessage = document.getElementById('form-message');
  };

  /**
   * Advanced email validation with comprehensive regex
   * Supports international domains and modern email formats
   * @param {string} email - Email address to validate
   * @returns {boolean} - Validation result
   */
  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return emailRegex.test(email) && email.length <= 254; // RFC 5322 compliant
  };

  /**
   * Display form feedback message with appropriate styling
   * @param {string} message - Message to display
   * @param {boolean} isSuccess - Whether this is a success or error message
   */
  const displayFormMessage = (message, isSuccess = false) => {
    if (!DOM.formMessage) return;
    
    DOM.formMessage.textContent = message;
    DOM.formMessage.style.color = isSuccess ? CONFIG.COLORS.SUCCESS : CONFIG.COLORS.ERROR;
    DOM.formMessage.setAttribute('aria-live', 'polite');
    
    // Add smooth opacity transition
    DOM.formMessage.style.opacity = '0';
    DOM.formMessage.style.transition = 'opacity 0.3s ease';
    
    requestAnimationFrame(() => {
      DOM.formMessage.style.opacity = '1';
    });
  };

  /**
   * Handle form submission with validation and user feedback
   * @param {Event} event - Form submission event
   */
  const handleFormSubmission = (event) => {
    event.preventDefault();
    
    if (!DOM.emailInput || !DOM.form) {
      console.error('Form elements not found');
      return;
    }

    const email = DOM.emailInput.value.trim();
    
    // Clear previous messages
    DOM.formMessage.textContent = '';
    
    // Validate email
    if (!email) {
      displayFormMessage('Email address is required.', false);
      DOM.emailInput.focus();
      return;
    }
    
    if (!validateEmail(email)) {
      displayFormMessage(CONFIG.ERROR_MESSAGE, false);
      DOM.emailInput.focus();
      DOM.emailInput.select();
      return;
    }

    // Simulate successful submission with loading state
    const submitButton = DOM.form.querySelector('#submit');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Processing...';
    submitButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
      displayFormMessage(CONFIG.SUCCESS_MESSAGE, true);
      DOM.form.reset();
      submitButton.textContent = originalText;
      submitButton.disabled = false;
      
      // Optional: Analytics tracking would go here
      // gtag('event', 'form_submission', { email_provided: true });
    }, 1000);
  };

  /**
   * Initialize smooth scroll animations using Intersection Observer API
   * Provides better performance than scroll event listeners
   */
  const initScrollAnimations = () => {
    if (!DOM.fadeElements.length) return;

    const animationObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Stagger animations for visual appeal
            setTimeout(() => {
              entry.target.style.animationPlayState = 'running';
              entry.target.classList.add('animate-in');
            }, index * CONFIG.ANIMATION_DELAY);
            
            // Stop observing once animated
            animationObserver.unobserve(entry.target);
          }
        });
      },
      { 
        threshold: CONFIG.ANIMATION_THRESHOLD,
        rootMargin: '50px 0px -50px 0px' // Trigger slightly before element enters viewport
      }
    );

    // Initialize all fade elements
    DOM.fadeElements.forEach(element => {
      element.style.animationPlayState = 'paused';
      animationObserver.observe(element);
    });
  };

  /**
   * Initialize form event listeners and validation
   */
  const initFormHandlers = () => {
    if (!DOM.form) {
      console.warn('Form element not found');
      return;
    }

    DOM.form.addEventListener('submit', handleFormSubmission);
    
    // Real-time validation feedback
    if (DOM.emailInput) {
      DOM.emailInput.addEventListener('blur', (event) => {
        const email = event.target.value.trim();
        if (email && !validateEmail(email)) {
          displayFormMessage('Please check your email format.', false);
        } else if (email) {
          DOM.formMessage.textContent = '';
        }
      });

      // Clear error messages on input
      DOM.emailInput.addEventListener('input', () => {
        if (DOM.formMessage.textContent.includes('email')) {
          DOM.formMessage.textContent = '';
        }
      });
    }
  };

  /**
   * Application initialization
   * Called when DOM is ready
   */
  const init = () => {
    try {
      initDOMReferences();
      initScrollAnimations();
      initFormHandlers();
      
      console.log('🚀 GizmoPro App initialized successfully');
    } catch (error) {
      console.error('❌ Error initializing GizmoPro App:', error);
    }
  };

  /**
   * Public API
   * Expose only necessary methods for external use
   */
  return {
    init,
    validateEmail // Expose for potential external validation needs
  };
})();

/**
 * Initialize application when DOM is ready
 * Supports both DOMContentLoaded and immediate execution
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', GizmoProApp.init);
} else {
  GizmoProApp.init();
}
