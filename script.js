// Create and append back to top button
const backToTop = document.createElement('a');
backToTop.href = '#home';   // ✅ point to #home instead of #
backToTop.className = 'back-to-top';
backToTop.innerHTML = '↑';  // simple arrow (no fontawesome needed unless included)
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.style.display = 'none';
document.body.appendChild(backToTop);

// Show/hide button on scroll
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }
});

// Smooth scroll to top
backToTop.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scrolling for other anchor links
document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || anchor === backToTop) return;
    
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        e.preventDefault();
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }
});

// Add active class to current nav item
const sections = document.querySelectorAll('div[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = `#${section.id}`;
    }
  });

  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
    }
  });
});

// Last modified date script
const lastModified = new Date(document.lastModified);
const formattedDate = lastModified.toLocaleString('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});

// Update last updated element if it exists
const lastUpdatedElement = document.getElementById("lastUpdated");
if (lastUpdatedElement) {
  lastUpdatedElement.innerHTML += formattedDate;
  lastUpdatedElement.classList.add('fade-in');
}

// Clock function
function startTime() {
  const today = new Date();
  let h = today.getHours();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  h = h ? h : 12; // Convert 0 to 12 for 12-hour format
  let m = today.getMinutes();
  let s = today.getSeconds();
  m = checkTime(m);
  s = checkTime(s);
  const timeString = `${h}:${m}:${s} ${ampm}`;
  const dateString = today.toDateString();
  const timeElement = document.getElementById('txt');
  if (timeElement) {
    timeElement.innerHTML = `${dateString} | ${timeString}`;
    timeElement.classList.add('fade-in');
  }
  setTimeout(startTime, 1000);
}

function checkTime(i) {
  return i < 10 ? '0' + i : i;
}

// Add animation to tables
function animateTables() {
  const tables = document.querySelectorAll('table');
  tables.forEach((table, index) => {
    setTimeout(() => {
      table.classList.add('fade-in');
    }, index * 100);
  });
}

// Initialize tooltips for links with title attribute
document.addEventListener('DOMContentLoaded', () => {
  // Initialize tooltips
  const tooltipElements = document.querySelectorAll('[title]');
  tooltipElements.forEach(el => {
    el.setAttribute('data-tooltip', el.getAttribute('title'));
    el.removeAttribute('title');
  });

  // Add animation to cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('fade-in');
    }, index * 100);
  });

  // Initialize any other components
  animateTables();
});

// Add loading animation for external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.addEventListener('click', function() {
    const loading = document.createElement('div');
    loading.className = 'loading-overlay';
    loading.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loading);
    
    // Remove loading after delay (in case page doesn't unload)
    setTimeout(() => {
      if (document.body.contains(loading)) {
        document.body.removeChild(loading);
      }
    }, 5000);
  });
});

// Add loading animation styles
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
  .loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }
  
  .spinner {
    width: 50px;
    height: 50px;
    border: 5px solid #f3f3f3;
    border-top: 5px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(loadingStyles);

// Start the clock when the page loads
window.onload = function() {
  startTime();
  
  // Add animation to page load
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in-out';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
};