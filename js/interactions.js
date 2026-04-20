// Interactions - Animations and Micro-interactions

document.addEventListener('DOMContentLoaded', () => {

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(el => observer.observe(el));

  // Parallax effect on hero images
  const heroImages = document.querySelectorAll('.hero__image');
  let ticking = false;

  const updateParallax = () => {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.15;

    heroImages.forEach((img, index) => {
      const movement = scrolled * parallaxSpeed * (index + 1) * 0.5;
      img.style.transform = `translateY(${movement}px) rotate(${index % 2 === 0 ? -5 : 5}deg)`;
    });

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  // Product card 3D tilt effect
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Add to Cart button functionality
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  const cartCount = document.querySelector('.cart-count');

  // Load cart from localStorage
  let cart = JSON.parse(localStorage.getItem('novaBeautyCart')) || [];

  // Update cart count on page load
  if (cartCount) {
    cartCount.textContent = cart.length;
  }

  // Product prices
  const productPrices = {
    'Vitamin C Serum': '45.00',
    'Hydrating Cream': '38.00',
    'Rose Water Toner': '28.00',
    'Night Repair Oil': '52.00',
    'Gentle Cleanser': '32.00',
    'Eye Cream': '42.00',
    'Face Mask': '35.00',
    'Sunscreen': '30.00'
  };

  addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const productName = this.getAttribute('data-product');
      const productCard = this.closest('.product-card');
      const productImage = productCard.querySelector('.product-card__image').src;
      const originalText = this.textContent;
      const originalBg = this.style.backgroundColor;

      // Create ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);

      // Change button state
      this.textContent = '✓ Added!';
      this.style.backgroundColor = 'var(--color-success)';
      this.disabled = true;

      // Add to cart
      const cartItem = {
        name: productName,
        price: productPrices[productName] || '35.00',
        image: productImage
      };
      cart.push(cartItem);
      localStorage.setItem('novaBeautyCart', JSON.stringify(cart));

      // Update cart count
      if (cartCount) {
        cartCount.textContent = cart.length;
        cartCount.classList.add('updated');
        setTimeout(() => cartCount.classList.remove('updated'), 500);
      }

      // Reset after 2 seconds
      setTimeout(() => {
        this.textContent = originalText;
        this.style.backgroundColor = originalBg;
        this.disabled = false;
      }, 2000);

      console.log(`Added to cart: ${productName}`);
    });
  });

  // Cart button click - navigate to cart page
  const cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      window.location.href = 'cart.html';
    });
    cartBtn.style.cursor = 'pointer';
  }

  // Lazy loading for images
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // Preload hero images for instant display
  const heroImageElements = document.querySelectorAll('.hero__image');
  heroImageElements.forEach(img => {
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.as = 'image';
    preloadLink.href = img.src;
    document.head.appendChild(preloadLink);
  });

  // Add subtle animation to social icons
  const socialIcons = document.querySelectorAll('.social-icon');
  socialIcons.forEach((icon, index) => {
    icon.style.animationDelay = `${index * 0.1}s`;
  });

  // Header background on scroll
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      header.style.boxShadow = '0 4px 20px rgba(249, 208, 208, 0.25)';
    } else {
      header.style.boxShadow = '0 4px 20px rgba(249, 208, 208, 0.15)';
    }

    lastScroll = currentScroll;
  }, { passive: true });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }

  @keyframes ripple-animation {
    to {
      transform: scale(2);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
