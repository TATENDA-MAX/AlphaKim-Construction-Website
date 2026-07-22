// AlphaKim Construction Website Logic

document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Navigation & Active Link Highlight ---
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar sticky state
    if (window.scrollY > 50) {
      header.classList.add('glass-panel', 'shadow-lg', 'py-3');
      header.classList.remove('py-5', 'bg-transparent');
    } else {
      header.classList.remove('glass-panel', 'shadow-lg', 'py-3');
      header.classList.add('py-5', 'bg-transparent');
    }

    // Scroll spy: update active links
    let current = '';
    const scrollPosition = window.scrollY + 120; // offset for navbar height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-industrial-gold', 'border-b-2', 'border-industrial-gold');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-industrial-gold', 'border-b-2', 'border-industrial-gold');
      }
    });
  });

  // --- Mobile Menu Toggle ---
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileMenuLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuBtn && mobileMenu) {
    const toggleMobileMenu = (forceState) => {
      const isHidden = mobileMenu.classList.contains('hidden');
      const shouldOpen = forceState !== undefined ? forceState : isHidden;

      if (shouldOpen) {
        mobileMenu.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
        if (hamburgerIcon && closeIcon) {
          hamburgerIcon.classList.add('hidden');
          hamburgerIcon.classList.remove('block');
          closeIcon.classList.remove('hidden');
          closeIcon.classList.add('block');
        }
      } else {
        mobileMenu.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
        if (hamburgerIcon && closeIcon) {
          hamburgerIcon.classList.remove('hidden');
          hamburgerIcon.classList.add('block');
          closeIcon.classList.add('hidden');
          closeIcon.classList.remove('block');
        }
      }
    };

    menuBtn.addEventListener('click', () => toggleMobileMenu());

    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });
  }

  // --- Stats Counter Animation ---
  const stats = document.querySelectorAll('.stat-counter');
  let animated = false;

  const animateStats = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const suffix = stat.getAttribute('data-suffix') || '';
      let currentVal = 0;
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      
      const timer = setInterval(() => {
        currentVal += Math.ceil(target / (duration / stepTime));
        if (currentVal >= target) {
          stat.textContent = target + suffix;
          clearInterval(timer);
        } else {
          stat.textContent = currentVal + suffix;
        }
      }, stepTime);
    });
  };

  // Intersection Observer for Stats
  const statsSection = document.getElementById('about');
  if (statsSection && stats.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animateStats();
          animated = true;
        }
      });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
  }

  // --- Interactive Portfolio Filter ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active classes
      filterButtons.forEach(btn => {
        btn.classList.remove('bg-industrial-gold', 'text-industrial-950', 'font-semibold');
        btn.classList.add('bg-industrial-800', 'text-industrial-200');
      });

      // Add active class to clicked button
      button.classList.add('bg-industrial-gold', 'text-industrial-950', 'font-semibold');
      button.classList.remove('bg-industrial-800', 'text-industrial-200');

      const filterValue = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.classList.add('hidden');
          }, 300);
        }
      });
    });
  });

  // --- Interactive Quote Estimator & Form Submission ---
  const selectService = document.getElementById('quote-service');
  const inputQuantity = document.getElementById('quote-quantity');
  const quantityContainer = document.getElementById('quantity-container');
  const quantityLabel = document.getElementById('quantity-label');
  const quantityUnit = document.getElementById('quantity-unit');
  const estimateDisplay = document.getElementById('estimate-display');
  const estimateValue = document.getElementById('estimate-value');
  const quoteForm = document.getElementById('quote-form');

  // Rates for calculation
  const rates = {
    steel: { price: 120, label: 'Estimated Structural Area', unit: 'sqm' },
    fencing: { price: 45, label: 'Total Fencing Length', unit: 'meters' },
    gold: { price: 50000, label: 'Plant Initial Processing Capacity (Daily)', unit: 'tons', isFlat: true },
    mining: { price: 150, label: 'Duration of Equipment Hire', unit: 'hours' },
    paving: { price: 35, label: 'Paving Coverage Area', unit: 'sqm' },
    civil: { price: 180, label: 'Road Segment Length', unit: 'meters' },
    utilities: { price: 50, label: 'Estimated Work Duration', unit: 'hours' },
    solar: { price: 1200, label: 'Solar Array Target Capacity', unit: 'kW' }
  };

  const updateQuantityConfig = () => {
    const selected = selectService.value;
    if (!selected || !rates[selected]) {
      quantityContainer.classList.add('hidden');
      estimateDisplay.classList.add('hidden');
      return;
    }

    const config = rates[selected];
    quantityLabel.textContent = config.label;
    quantityUnit.textContent = config.unit;
    quantityContainer.classList.remove('hidden');
    calculateEstimate();
  };

  const calculateEstimate = () => {
    const selected = selectService.value;
    const qty = parseFloat(inputQuantity.value) || 0;

    if (!selected || !rates[selected] || qty <= 0) {
      estimateDisplay.classList.add('hidden');
      return;
    }

    const config = rates[selected];
    let price = 0;

    if (config.isFlat) {
      // flat fee starter + scaling factor
      price = config.price + (qty * 1200);
    } else {
      price = config.price * qty;
    }

    // Format currency
    const formattedPrice = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);

    estimateValue.textContent = formattedPrice;
    estimateDisplay.classList.remove('hidden');
  };

  if (selectService && inputQuantity) {
    selectService.addEventListener('change', updateQuantityConfig);
    inputQuantity.addEventListener('input', calculateEstimate);
  }

  // Handle Form Submit (Simulated)
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-industrial-950 inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Processing Request...
      `;

      setTimeout(() => {
        // Success Toast Notification
        showToast('Thank you! Your quote request has been submitted. A team member will contact you shortly.', 'success');
        
        // Reset form
        quoteForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        if (quantityContainer) quantityContainer.classList.add('hidden');
        if (estimateDisplay) estimateDisplay.classList.add('hidden');
      }, 1500);
    });
  }

  // Toast Helper
  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-5 right-5 z-50 px-6 py-4 rounded-lg shadow-xl text-white font-medium transform translate-y-10 opacity-0 transition-all duration-300 ${
      type === 'success' ? 'bg-industrial-gold text-industrial-950 border-l-4 border-industrial-amber' : 'bg-red-600'
    }`;
    toast.innerHTML = message;
    document.body.appendChild(toast);

    // Slide up & fade in
    setTimeout(() => {
      toast.classList.remove('translate-y-10', 'opacity-0');
    }, 50);

    // Slide down & remove
    setTimeout(() => {
      toast.classList.add('translate-y-10', 'opacity-0');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  };
});
