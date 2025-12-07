const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavigation() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNavigation);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      const offsetTop = target.offsetTop - 70;
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      
      const navCollapse = document.querySelector('.navbar-collapse');
      if (navCollapse.classList.contains('show')) {
        navCollapse.classList.remove('show');
      }
    }
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(el => {
  observer.observe(el);
});

const animatedElements = document.querySelectorAll(
  '.skill-card, .org-card, .timeline-item, .data-item, .about-image-wrapper'
);

animatedElements.forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const updateCounter = () => {
    start += increment;
    if (start < target) {
      element.textContent = Math.ceil(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };
  
  updateCounter();
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
      const statNumber = entry.target.querySelector('.stat-number');
      const targetValue = statNumber.textContent;
      const numericValue = parseInt(targetValue.replace(/\D/g, ''));
      
      if (!isNaN(numericValue)) {
        statNumber.textContent = '0';
        animateCounter(statNumber, numericValue);
        
        setTimeout(() => {
          if (targetValue.includes('+')) {
            statNumber.textContent = numericValue + '+';
          }
        }, 2100);
      }
      
      entry.target.classList.add('animated');
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
  statObserver.observe(statsSection);
}

const heroParticles = document.querySelector('.hero-particles');

window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  if (heroParticles && scrolled < window.innerHeight) {
    heroParticles.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  
  type();
}

// Uncomment to enable typing effect
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//   const originalText = heroTitle.textContent;
//   typeWriter(heroTitle, originalText, 50);
// }

function addTiltEffect(cards) {
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
}

const skillCards = document.querySelectorAll('.skill-card');
const orgCards = document.querySelectorAll('.org-card');
addTiltEffect([...skillCards, ...orgCards]);

function createParticles() {
  const hero = document.getElementById('hero');
  const particleCount = 50;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: rgba(102, 126, 234, ${Math.random() * 0.5 + 0.2});
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      animation: float ${Math.random() * 10 + 10}s linear infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    
    hero.appendChild(particle);
  }
}

// Uncomment to enable particles
// createParticles();

const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
emailLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const email = link.getAttribute('href').replace('mailto:', '');
      
      navigator.clipboard.writeText(email).then(() => {
        // Show tooltip
        const tooltip = document.createElement('span');
        tooltip.textContent = 'Email copied!';
        tooltip.style.cssText = `
          position: absolute;
          background: #667eea;
          color: white;
          padding: 5px 10px;
          border-radius: 5px;
          font-size: 12px;
          margin-left: 10px;
        `;
        
        link.parentElement.appendChild(tooltip);
        
        setTimeout(() => {
          tooltip.remove();
        }, 2000);
      });
    }
  });
});

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  
  // Trigger initial animations
  setTimeout(() => {
    const heroElements = document.querySelectorAll('#hero .hero-badge, #hero .hero-title, #hero .hero-subtitle, #hero .hero-buttons, #hero .hero-social');
    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }, 100);
});

// ========================================
// Prevent Right Click on Images (Optional)
// ========================================
// Uncomment if you want to protect images
// document.querySelectorAll('img').forEach(img => {
//   img.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
//   });
// });

console.log('%c👨‍💻 Portfolio Website', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cDeveloped by Bryan Abiyyu Reyes', 'color: #764ba2; font-size: 14px;');
console.log('%c💼 Interested in working together? Let\'s connect!', 'color: #4facfe; font-size: 12px;');

let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);
  
  if (konamiCode.join(',') === konamiPattern.join(',')) {
    document.body.style.animation = 'rainbow 2s linear infinite';
    
    setTimeout(() => {
      document.body.style.animation = '';
    }, 5000);
    
    console.log('%c🎮 Konami Code Activated!', 'color: #ff0000; font-size: 24px; font-weight: bold;');
  }
});

const style = document.createElement('style');
style.textContent = `
  @keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
  }
`;
document.head.appendChild(style);