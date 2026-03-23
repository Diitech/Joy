// Joy Theme - Global JavaScript

window.theme = window.theme || {};

// Utility Functions
const debounce = (fn, wait) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
};

const throttle = (fn, wait) => {
  let lastTime = 0;
  return (...args) => {
    const now = new Date().getTime();
    if (now - lastTime >= wait) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
};

// Cart Functions
class CartDrawer {
  constructor() {
    this.drawer = document.querySelector('.cart-drawer');
    this.overlay = document.querySelector('.cart-drawer__overlay');
    this.closeButton = document.querySelector('.cart-drawer__close');
    this.cartLink = document.querySelectorAll('a[href="/cart"]');
    
    this.init();
  }
  
  init() {
    if (!this.drawer) return;
    
    // Open cart drawer
    this.cartLink.forEach(link => {
      link.addEventListener('click', (e) => {
        if (window.theme.settings.cartType === 'drawer') {
          e.preventDefault();
          this.open();
        }
      });
    });
    
    // Close cart drawer
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
    
    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => this.close());
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });
    
    // Update cart on changes
    document.addEventListener('cart:updated', () => {
      this.refresh();
    });
  }
  
  open() {
    this.drawer.classList.add('cart-drawer--open');
    document.body.style.overflow = 'hidden';
    this.refresh();
  }
  
  close() {
    this.drawer.classList.remove('cart-drawer--open');
    document.body.style.overflow = '';
  }
  
  isOpen() {
    return this.drawer.classList.contains('cart-drawer--open');
  }
  
  async refresh() {
    try {
      const response = await fetch('/cart.js');
      const cart = await response.json();
      this.updateCartUI(cart);
    } catch (error) {
      console.error('Error refreshing cart:', error);
    }
  }
  
  updateCartUI(cart) {
    // Update cart count
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
      count.textContent = cart.item_count;
      count.style.display = cart.item_count > 0 ? 'flex' : 'none';
    });
    
    // Update cart items
    const itemsContainer = document.querySelector('.cart-drawer__items');
    if (itemsContainer) {
      itemsContainer.innerHTML = cart.items.map(item => this.renderCartItem(item)).join('');
    }
    
    // Update subtotal
    const subtotal = document.querySelector('.cart-drawer__subtotal-value');
    if (subtotal) {
      subtotal.textContent = formatMoney(cart.total_price);
    }
  }
  
  renderCartItem(item) {
    return `
      <div class="cart-item" data-line-item-key="${item.key}">
        <img class="cart-item__image" src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="cart-item__details">
          <div class="cart-item__name">${item.product_title}</div>
          ${item.variant_title ? `<div class="cart-item__options">${item.variant_title}</div>` : ''}
          <div class="cart-item__price">${formatMoney(item.final_line_price)}</div>
          <div class="cart-item__quantity">
            <button class="cart-item__quantity-button" data-action="decrease">-</button>
            <input class="cart-item__quantity-input" type="number" value="${item.quantity}" min="0">
            <button class="cart-item__quantity-button" data-action="increase">+</button>
          </div>
          <button class="cart-item__remove" data-action="remove">Remove</button>
        </div>
      </div>
    `;
  }
}

// Quick View Modal
class QuickViewModal {
  constructor() {
    this.modal = document.querySelector('.quick-view-modal');
    this.overlay = document.querySelector('.quick-view-modal__overlay');
    this.closeButton = document.querySelector('.quick-view-modal__close');
    this.content = document.querySelector('.quick-view-modal__content');
    
    this.init();
  }
  
  init() {
    if (!this.modal) return;
    
    // Close modal
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
    
    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => this.close());
    }
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });
    
    // Open on quick view button click
    document.addEventListener('click', (e) => {
      const quickViewBtn = e.target.closest('[data-quick-view]');
      if (quickViewBtn) {
        e.preventDefault();
        const productHandle = quickViewBtn.dataset.quickView;
        this.open(productHandle);
      }
    });
  }
  
  async open(productHandle) {
    try {
      const response = await fetch(`/products/${productHandle}.js`);
      const product = await response.json();
      this.renderProduct(product);
      this.modal.classList.add('quick-view-modal--open');
      document.body.style.overflow = 'hidden';
    } catch (error) {
      console.error('Error loading product:', error);
    }
  }
  
  close() {
    this.modal.classList.remove('quick-view-modal--open');
    document.body.style.overflow = '';
  }
  
  isOpen() {
    return this.modal.classList.contains('quick-view-modal--open');
  }
  
  renderProduct(product) {
    const mediaHtml = product.images.length > 0 
      ? `<img class="quick-view-modal__image" src="${product.images[0]}" alt="${product.title}">`
      : '';
    
    const variantsHtml = product.variants.map(variant => `
      <option value="${variant.id}" ${!variant.available ? 'disabled' : ''}>
        ${variant.title} ${!variant.available ? '- Sold out' : ''}
      </option>
    `).join('');
    
    const priceHtml = product.compare_at_price > product.price
      ? `<span class="sale-price">${formatMoney(product.price)}</span>
         <span class="compare-price">${formatMoney(product.compare_at_price)}</span>`
      : `<span>${formatMoney(product.price)}</span>`;
    
    this.content.innerHTML = `
      <button class="quick-view-modal__close" aria-label="Close">&times;</button>
      <div class="quick-view-modal__media">${mediaHtml}</div>
      <div class="quick-view-modal__info">
        <h2 class="quick-view-modal__title">${product.title}</h2>
        <div class="quick-view-modal__price">${priceHtml}</div>
        <div class="quick-view-modal__description">${product.description.substring(0, 200)}...</div>
        <form class="quick-view-modal__form" action="/cart/add" method="post">
          <select name="id" class="field__input">
            ${variantsHtml}
          </select>
          <button type="submit" class="button button--primary">Add to Cart</button>
        </form>
        <a href="${product.url}" class="quick-view-modal__link">View full details</a>
      </div>
    `;
  }
}

// Sticky Header
class StickyHeader {
  constructor() {
    this.header = document.querySelector('.header-wrapper');
    this.lastScrollY = 0;
    this.ticking = false;
    
    this.init();
  }
  
  init() {
    if (!this.header) return;
    
    window.addEventListener('scroll', () => {
      if (!this.ticking) {
        window.requestAnimationFrame(() => {
          this.handleScroll();
          this.ticking = false;
        });
        this.ticking = true;
      }
    }, { passive: true });
  }
  
  handleScroll() {
    const currentScrollY = window.scrollY;
    const headerHeight = this.header.offsetHeight;
    
    if (currentScrollY > headerHeight) {
      if (currentScrollY < this.lastScrollY) {
        // Scrolling up
        this.header.classList.add('header--sticky');
      } else {
        // Scrolling down
        this.header.classList.remove('header--sticky');
      }
    } else {
      this.header.classList.remove('header--sticky');
    }
    
    this.lastScrollY = currentScrollY;
  }
}

// Back to Top Button
class BackToTop {
  constructor() {
    this.button = document.querySelector('.back-to-top');
    
    this.init();
  }
  
  init() {
    if (!this.button) return;
    
    window.addEventListener('scroll', throttle(() => {
      if (window.scrollY > 500) {
        this.button.classList.add('back-to-top--visible');
      } else {
        this.button.classList.remove('back-to-top--visible');
      }
    }, 100), { passive: true });
    
    this.button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// Scroll Animations
class ScrollAnimations {
  constructor() {
    this.elements = document.querySelectorAll('[data-animate]');
    this.observer = null;
    
    this.init();
  }
  
  init() {
    if (!this.elements.length) return;
    
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate--visible');
          this.observer.unobserve(entry.target);
        }
      });
    }, options);
    
    this.elements.forEach(el => {
      el.classList.add('animate');
      this.observer.observe(el);
    });
  }
}

// Infinite Scroll
class InfiniteScroll {
  constructor() {
    this.container = document.querySelector('[data-infinite-scroll]');
    this.loading = false;
    this.currentPage = 1;
    
    this.init();
  }
  
  init() {
    if (!this.container) return;
    
    const loadMoreButton = document.querySelector('[data-load-more]');
    if (loadMoreButton) {
      loadMoreButton.addEventListener('click', () => this.loadMore());
    } else {
      // Auto infinite scroll
      window.addEventListener('scroll', throttle(() => {
        if (this.loading) return;
        
        const scrollPosition = window.scrollY + window.innerHeight;
        const containerBottom = this.container.offsetTop + this.container.offsetHeight;
        
        if (scrollPosition > containerBottom - 500) {
          this.loadMore();
        }
      }, 200), { passive: true });
    }
  }
  
  async loadMore() {
    if (this.loading) return;
    
    this.loading = true;
    this.currentPage++;
    
    const url = new URL(window.location.href);
    url.searchParams.set('page', this.currentPage);
    
    try {
      const response = await fetch(url.toString());
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const newProducts = doc.querySelectorAll('[data-infinite-scroll] .grid__item');
      
      if (newProducts.length === 0) {
        const loadMoreButton = document.querySelector('[data-load-more]');
        if (loadMoreButton) {
          loadMoreButton.style.display = 'none';
        }
        return;
      }
      
      newProducts.forEach(product => {
        this.container.appendChild(product.cloneNode(true));
      });
    } catch (error) {
      console.error('Error loading more products:', error);
    } finally {
      this.loading = false;
    }
  }
}

// Countdown Timer
class CountdownTimer {
  constructor(element) {
    this.element = element;
    this.endDate = new Date(element.dataset.endDate).getTime();
    
    this.init();
  }
  
  init() {
    this.update();
    setInterval(() => this.update(), 1000);
  }
  
  update() {
    const now = new Date().getTime();
    const distance = this.endDate - now;
    
    if (distance < 0) {
      this.element.innerHTML = '<div class="countdown__expired">Offer Expired</div>';
      return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    this.element.innerHTML = `
      <div class="countdown__item">
        <div class="countdown__number">${String(days).padStart(2, '0')}</div>
        <div class="countdown__label">Days</div>
      </div>
      <div class="countdown__item">
        <div class="countdown__number">${String(hours).padStart(2, '0')}</div>
        <div class="countdown__label">Hours</div>
      </div>
      <div class="countdown__item">
        <div class="countdown__number">${String(minutes).padStart(2, '0')}</div>
        <div class="countdown__label">Mins</div>
      </div>
      <div class="countdown__item">
        <div class="countdown__number">${String(seconds).padStart(2, '0')}</div>
        <div class="countdown__label">Secs</div>
      </div>
    `;
  }
}

// Promo Popup
class PromoPopup {
  constructor() {
    this.popup = document.querySelector('.promo-popup');
    this.overlay = document.querySelector('.promo-popup__overlay');
    this.closeButton = document.querySelector('.promo-popup__close');
    
    this.init();
  }
  
  init() {
    if (!this.popup) return;
    
    // Check if popup was already shown
    const popupShown = sessionStorage.getItem('promoPopupShown');
    if (!popupShown) {
      setTimeout(() => {
        this.open();
      }, 5000);
    }
    
    // Close popup
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
    
    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => this.close());
    }
  }
  
  open() {
    this.popup.classList.add('promo-popup--open');
  }
  
  close() {
    this.popup.classList.remove('promo-popup--open');
    sessionStorage.setItem('promoPopupShown', 'true');
  }
}

// Age Verifier
class AgeVerifier {
  constructor() {
    this.verifier = document.querySelector('.age-verifier');
    this.enterButton = document.querySelector('.age-verifier__button--enter');
    this.exitButton = document.querySelector('.age-verifier__button--exit');
    
    this.init();
  }
  
  init() {
    if (!this.verifier) return;
    
    // Check if already verified
    const verified = localStorage.getItem('ageVerified');
    if (verified) {
      this.verifier.style.display = 'none';
      return;
    }
    
    // Enter button
    if (this.enterButton) {
      this.enterButton.addEventListener('click', () => {
        localStorage.setItem('ageVerified', 'true');
        this.verifier.style.display = 'none';
      });
    }
    
    // Exit button
    if (this.exitButton) {
      this.exitButton.addEventListener('click', () => {
        window.location.href = 'https://www.google.com';
      });
    }
  }
}

// Format Money Helper
function formatMoney(cents) {
  const format = window.theme.moneyFormat || '${{amount}}';
  const value = (cents / 100).toFixed(2);
  return format.replace('{{amount}}', value);
}

// Predictive Search
class PredictiveSearch {
  constructor() {
    this.input = document.querySelector('[data-predictive-search-input]');
    this.results = document.querySelector('[data-predictive-search-results]');
    this.timeout = null;
    
    this.init();
  }
  
  init() {
    if (!this.input) return;
    
    this.input.addEventListener('input', debounce(() => {
      this.search();
    }, 300));
    
    // Close results when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-predictive-search]')) {
        this.hideResults();
      }
    });
  }
  
  async search() {
    const query = this.input.value.trim();
    
    if (query.length < 2) {
      this.hideResults();
      return;
    }
    
    try {
      const response = await fetch(`${window.theme.routes.predictive_search_url}?q=${encodeURIComponent(query)}&resources[type]=product,collection,article,page&resources[limit]=5`);
      const data = await response.json();
      this.renderResults(data.resources.results);
    } catch (error) {
      console.error('Error searching:', error);
    }
  }
  
  renderResults(results) {
    if (!this.results) return;
    
    let html = '';
    
    if (results.products && results.products.length > 0) {
      html += '<div class="predictive-search__section"><h3>Products</h3>';
      results.products.forEach(product => {
        html += `
          <a href="${product.url}" class="predictive-search__item">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
            <div>
              <div class="predictive-search__title">${product.title}</div>
              <div class="predictive-search__price">${formatMoney(product.price)}</div>
            </div>
          </a>
        `;
      });
      html += '</div>';
    }
    
    this.results.innerHTML = html;
    this.results.style.display = 'block';
  }
  
  hideResults() {
    if (this.results) {
      this.results.style.display = 'none';
    }
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize cart drawer
  window.cartDrawer = new CartDrawer();
  
  // Initialize quick view modal
  window.quickViewModal = new QuickViewModal();
  
  // Initialize sticky header
  new StickyHeader();
  
  // Initialize back to top
  new BackToTop();
  
  // Initialize scroll animations
  new ScrollAnimations();
  
  // Initialize infinite scroll
  new InfiniteScroll();
  
  // Initialize countdown timers
  document.querySelectorAll('[data-countdown]').forEach(el => {
    new CountdownTimer(el);
  });
  
  // Initialize promo popup
  new PromoPopup();
  
  // Initialize age verifier
  new AgeVerifier();
  
  // Initialize predictive search
  new PredictiveSearch();
  
  // Initialize product forms
  document.querySelectorAll('form[action="/cart/add"]').forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      
      try {
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          body: formData
        });
        
        if (response.ok) {
          const item = await response.json();
          document.dispatchEvent(new CustomEvent('cart:updated'));
          
          if (window.theme.settings.cartType === 'drawer') {
            window.cartDrawer.open();
          }
        }
      } catch (error) {
        console.error('Error adding to cart:', error);
      }
    });
  });
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CartDrawer,
    QuickViewModal,
    StickyHeader,
    BackToTop,
    ScrollAnimations,
    InfiniteScroll,
    CountdownTimer,
    PromoPopup,
    AgeVerifier,
    PredictiveSearch
  };
}
