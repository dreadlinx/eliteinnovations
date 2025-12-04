// ============================================
// ELITE INNOVATION - MAIN JAVASCRIPT
// Core Functionality & Navigation
// ============================================

// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1000);
  }
});

// ============================================
// STICKY HEADER
// ============================================
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
  // Close menu when clicking nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ============================================
// DARK MODE TOGGLE
// ============================================
const themeToggle = document.querySelector('.theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

// ============================================
// COOKIE CONSENT
// ============================================
function initCookieConsent() {
  const cookieConsent = localStorage.getItem('cookieConsent');
  
  if (!cookieConsent) {
    const consentHTML = `
      <div class="cookie-consent" style="
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: rgba(10, 22, 40, 0.98);
        color: white;
        padding: 1.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 2rem;
        z-index: 9998;
        backdrop-filter: blur(10px);
        animation: fadeInUp 0.5s ease-out;
      ">
        <p style="margin: 0; flex: 1;">
          We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
        </p>
        <div style="display: flex; gap: 1rem;">
          <button class="btn btn-primary" onclick="acceptCookies()">Accept</button>
          <button class="btn btn-outline" onclick="declineCookies()" style="color: white; border-color: white;">Decline</button>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', consentHTML);
  }
}

function acceptCookies() {
  localStorage.setItem('cookieConsent', 'accepted');
  document.querySelector('.cookie-consent').remove();
}

function declineCookies() {
  localStorage.setItem('cookieConsent', 'declined');
  document.querySelector('.cookie-consent').remove();
}

// Initialize cookie consent on page load
initCookieConsent();

// ============================================
// FORM VALIDATION
// ============================================
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    
    inputs.forEach(input => {
      const errorElement = input.nextElementSibling;
      
      // Remove previous errors
      if (errorElement && errorElement.classList.contains('form-error')) {
        errorElement.remove();
      }
      
      // Validate required fields
      if (input.hasAttribute('required') && !input.value.trim()) {
        isValid = false;
        showError(input, 'This field is required');
      }
      
      // Validate email
      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          isValid = false;
          showError(input, 'Please enter a valid email address');
        }
      }
      
      // Validate phone
      if (input.type === 'tel' && input.value.trim()) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
          isValid = false;
          showError(input, 'Please enter a valid phone number');
        }
      }
    });
    
    if (isValid) {
      showSuccess(form);
      // Here you would normally send the form data to a server
      console.log('Form is valid and ready to submit');
      form.reset();
    }
  });
}

function showError(input, message) {
  const error = document.createElement('div');
  error.className = 'form-error';
  error.textContent = message;
  input.parentNode.insertBefore(error, input.nextSibling);
  input.style.borderColor = '#dc3545';
}

function showSuccess(form) {
  const success = document.createElement('div');
  success.className = 'form-success';
  success.textContent = 'Thank you! Your message has been sent successfully.';
  success.style.padding = '1rem';
  success.style.background = '#d4edda';
  success.style.color = '#155724';
  success.style.borderRadius = '0.5rem';
  success.style.marginTop = '1rem';
  
  form.appendChild(success);
  
  setTimeout(() => {
    success.remove();
  }, 5000);
}

// Initialize form validation for contact form
document.addEventListener('DOMContentLoaded', () => {
  validateForm('contact-form');
});

// ============================================
// AI CHATBOT
// ============================================
function initChatbot() {
  const chatbotHTML = `
    <div class="chatbot-widget" style="
      position: fixed;
      bottom: 100px;
      right: 20px;
      z-index: 9997;
    ">
      <button class="chatbot-toggle" onclick="toggleChatbot()" style="
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00d4ff 0%, #00a8cc 100%);
        color: white;
        font-size: 1.5rem;
        box-shadow: 0 4px 15px rgba(0, 212, 255, 0.4);
        cursor: pointer;
        border: none;
        animation: pulse 2s ease-in-out infinite;
      ">💬</button>
      
      <div class="chatbot-window" style="
        position: absolute;
        bottom: 80px;
        right: 0;
        width: 350px;
        height: 500px;
        background: white;
        border-radius: 1rem;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        display: none;
        flex-direction: column;
        overflow: hidden;
      ">
        <div class="chatbot-header" style="
          background: linear-gradient(135deg, #00d4ff 0%, #00a8cc 100%);
          color: white;
          padding: 1rem;
          font-weight: 600;
        ">
          Elite Innovation Assistant
          <button onclick="toggleChatbot()" style="
            float: right;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
          ">×</button>
        </div>
        
        <div class="chatbot-messages" id="chatbot-messages" style="
          flex: 1;
          padding: 1rem;
          overflow-y: auto;
          background: #f8f9fa;
        ">
          <div class="bot-message" style="
            background: white;
            padding: 0.75rem;
            border-radius: 0.5rem;
            margin-bottom: 0.5rem;
            max-width: 80%;
          ">
            Hi! I'm your Elite Innovation assistant. How can I help you today?
          </div>
        </div>
        
        <div class="chatbot-input" style="
          padding: 1rem;
          border-top: 1px solid #dee2e6;
          background: white;
        ">
          <input type="text" id="chatbot-input" placeholder="Type your message..." style="
            width: 100%;
            padding: 0.75rem;
            border: 1px solid #dee2e6;
            border-radius: 0.5rem;
            font-size: 0.875rem;
          " onkeypress="handleChatbotEnter(event)">
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', chatbotHTML);
}

function toggleChatbot() {
  const chatWindow = document.querySelector('.chatbot-window');
  chatWindow.style.display = chatWindow.style.display === 'none' ? 'flex' : 'none';
}

function handleChatbotEnter(event) {
  if (event.key === 'Enter') {
    sendChatbotMessage();
  }
}

function sendChatbotMessage() {
  const input = document.getElementById('chatbot-input');
  const message = input.value.trim();
  
  if (!message) return;
  
  // Add user message
  const messagesContainer = document.getElementById('chatbot-messages');
  messagesContainer.innerHTML += `
    <div class="user-message" style="
      background: linear-gradient(135deg, #00d4ff 0%, #00a8cc 100%);
      color: white;
      padding: 0.75rem;
      border-radius: 0.5rem;
      margin-bottom: 0.5rem;
      max-width: 80%;
      margin-left: auto;
      text-align: right;
    ">${message}</div>
  `;
  
  input.value = '';
  
  // Simulate bot response
  setTimeout(() => {
    const response = getChatbotResponse(message.toLowerCase());
    messagesContainer.innerHTML += `
      <div class="bot-message" style="
        background: white;
        padding: 0.75rem;
        border-radius: 0.5rem;
        margin-bottom: 0.5rem;
        max-width: 80%;
      ">${response}</div>
    `;
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }, 1000);
  
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getChatbotResponse(message) {
  const responses = {
    'dstv': 'We offer professional DStv installation services including Explora Ultra, Explora, and HD decoders. Would you like to know more about our packages?',
    'tv': 'We provide expert TV mounting services with various bracket types. Our team ensures perfect installation with hidden cable management.',
    'cctv': 'We install high-quality CCTV systems for both residential and commercial properties. Contact us for a free consultation!',
    'solar': 'We offer complete solar solutions including panels, inverters, and battery systems. Get a free quote today!',
    'price': 'Our pricing varies based on the service and requirements. Please call us at 082 748 7019 for a detailed quote.',
    'contact': 'You can reach us at 082 748 7019 or fill out our contact form. We serve all areas in Gauteng.',
    'hours': 'We operate Monday to Saturday, 8:00 AM - 6:00 PM. Sunday by appointment only.',
  };
  
  for (const [key, value] of Object.entries(responses)) {
    if (message.includes(key)) {
      return value;
    }
  }
  
  return 'Thank you for your message! For specific inquiries, please call us at 082 748 7019 or fill out our contact form.';
}

// Initialize chatbot
initChatbot();

// ============================================
// WHATSAPP BUTTON
// ============================================
function initWhatsAppButton() {
  const whatsappHTML = `
    <a href="https://wa.me/27827487019" target="_blank" class="whatsapp-button" style="
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 60px;
      height: 60px;
      background: #25D366;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 2rem;
      box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
      z-index: 9996;
      animation: bounce 2s ease-in-out infinite;
    ">📱</a>
  `;
  
  document.body.insertAdjacentHTML('beforeend', whatsappHTML);
}

// Add bounce animation
const style = document.createElement('style');
style.textContent = `
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
`;
document.head.appendChild(style);

initWhatsAppButton();

// ============================================
// BACK TO TOP BUTTON
// ============================================
function initBackToTop() {
  const backToTopHTML = `
    <button class="back-to-top" onclick="scrollToTop()" style="
      position: fixed;
      bottom: 180px;
      right: 20px;
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
      border-radius: 50%;
      color: #0a1628;
      font-size: 1.5rem;
      box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
      cursor: pointer;
      border: none;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      z-index: 9995;
    ">↑</button>
  `;
  
  document.body.insertAdjacentHTML('beforeend', backToTopHTML);
  
  const backToTopBtn = document.querySelector('.back-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.visibility = 'visible';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.visibility = 'hidden';
    }
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

initBackToTop();

// ============================================
// OFFLINE DETECTION
// ============================================
window.addEventListener('online', () => {
  console.log('Connection restored');
});

window.addEventListener('offline', () => {
  alert('You are currently offline. Some features may not be available.');
});

// ============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================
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
