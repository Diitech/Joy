// Joy Theme - Product Form Handler

class ProductForm {
  constructor(form) {
    this.form = form;
    this.variantSelects = form.querySelectorAll('[name="id"]');
    this.quantityInput = form.querySelector('[name="quantity"]');
    this.addToCartButton = form.querySelector('[type="submit"]');
    this.priceDisplay = form.querySelector('[data-product-price]');
    this.comparePriceDisplay = form.querySelector('[data-compare-price]');
    this.availabilityDisplay = form.querySelector('[data-availability]');
    this.skuDisplay = form.querySelector('[data-sku]');
    
    this.productData = null;
    this.currentVariant = null;
    
    this.init();
  }
  
  async init() {
    // Get product data
    const productJson = document.querySelector('[data-product-json]');
    if (productJson) {
      this.productData = JSON.parse(productJson.textContent);
    }
    
    // Bind events
    this.bindEvents();
    
    // Set initial variant
    this.updateVariant();
  }
  
  bindEvents() {
    // Variant selection change
    this.variantSelects.forEach(select => {
      select.addEventListener('change', () => this.updateVariant());
    });
    
    // Quantity change
    if (this.quantityInput) {
      this.quantityInput.addEventListener('change', () => this.validateQuantity());
    }
    
    // Form submission
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }
  
  updateVariant() {
    if (!this.productData) return;
    
    const selectedId = this.getSelectedVariantId();
    this.currentVariant = this.productData.variants.find(v => v.id === selectedId);
    
    if (this.currentVariant) {
      this.updatePrice();
      this.updateAvailability();
      this.updateSKU();
      this.updateAddToCartButton();
      this.updateURL();
      
      // Emit event
      if (window.theme && window.theme.emit) {
        window.theme.emit(window.theme.events.PRODUCT_VARIANT_CHANGED, {
          variant: this.currentVariant,
          product: this.productData
        });
      }
    }
  }
  
  getSelectedVariantId() {
    const select = this.form.querySelector('[name="id"]');
    if (select) {
      return parseInt(select.value);
    }
    
    // For radio buttons or other inputs
    const checked = this.form.querySelector('[name="id"]:checked');
    if (checked) {
      return parseInt(checked.value);
    }
    
    return null;
  }
  
  updatePrice() {
    if (this.priceDisplay && this.currentVariant) {
      this.priceDisplay.textContent = this.formatMoney(this.currentVariant.price);
    }
    
    if (this.comparePriceDisplay && this.currentVariant) {
      if (this.currentVariant.compare_at_price > this.currentVariant.price) {
        this.comparePriceDisplay.textContent = this.formatMoney(this.currentVariant.compare_at_price);
        this.comparePriceDisplay.style.display = 'inline';
      } else {
        this.comparePriceDisplay.style.display = 'none';
      }
    }
  }
  
  updateAvailability() {
    if (this.availabilityDisplay && this.currentVariant) {
      let text = '';
      if (!this.currentVariant.available) {
        text = window.theme.strings?.soldOut || 'Sold out';
      } else if (this.currentVariant.inventory_quantity > 0 && this.currentVariant.inventory_quantity <= 5) {
        text = `Only ${this.currentVariant.inventory_quantity} left`;
      } else {
        text = 'In stock';
      }
      this.availabilityDisplay.textContent = text;
    }
  }
  
  updateSKU() {
    if (this.skuDisplay && this.currentVariant) {
      this.skuDisplay.textContent = this.currentVariant.sku || '';
    }
  }
  
  updateAddToCartButton() {
    if (this.addToCartButton && this.currentVariant) {
      if (!this.currentVariant.available) {
        this.addToCartButton.disabled = true;
        this.addToCartButton.textContent = window.theme.strings?.soldOut || 'Sold out';
      } else {
        this.addToCartButton.disabled = false;
        this.addToCartButton.textContent = window.theme.strings?.addToCart || 'Add to cart';
      }
    }
  }
  
  updateURL() {
    if (this.currentVariant && history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('variant', this.currentVariant.id);
      history.replaceState({}, '', url.toString());
    }
  }
  
  validateQuantity() {
    if (this.quantityInput) {
      let value = parseInt(this.quantityInput.value);
      if (isNaN(value) || value < 1) {
        value = 1;
      }
      this.quantityInput.value = value;
    }
  }
  
  async handleSubmit(e) {
    e.preventDefault();
    
    if (!this.currentVariant || !this.currentVariant.available) {
      return;
    }
    
    const formData = new FormData(this.form);
    
    // Disable button during submission
    if (this.addToCartButton) {
      this.addToCartButton.disabled = true;
      this.addToCartButton.textContent = 'Adding...';
    }
    
    try {
      const response = await fetch(window.theme.routes.cart_add_url + '.js', {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        const item = await response.json();
        
        // Emit event
        if (window.theme && window.theme.emit) {
          window.theme.emit(window.theme.events.CART_ITEM_ADDED, { item });
          window.theme.emit(window.theme.events.CART_UPDATED);
        }
        
        // Open cart drawer if enabled
        if (window.theme.settings?.cartType === 'drawer' && window.cartDrawer) {
          window.cartDrawer.open();
        }
        
        // Reset button
        if (this.addToCartButton) {
          this.addToCartButton.textContent = 'Added!';
          setTimeout(() => {
            this.addToCartButton.disabled = false;
            this.updateAddToCartButton();
          }, 1500);
        }
      } else {
        const error = await response.json();
        console.error('Error adding to cart:', error);
        alert(error.description || 'Error adding to cart');
        
        if (this.addToCartButton) {
          this.addToCartButton.disabled = false;
          this.updateAddToCartButton();
        }
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      
      if (this.addToCartButton) {
        this.addToCartButton.disabled = false;
        this.updateAddToCartButton();
      }
    }
  }
  
  formatMoney(cents) {
    const format = window.theme.moneyFormat || '${{amount}}';
    const value = (cents / 100).toFixed(2);
    return format.replace('{{amount}}', value);
  }
}

// Product Info Handler
class ProductInfo {
  constructor(container) {
    this.container = container;
    this.mediaGallery = container.querySelector('[data-media-gallery]');
    this.thumbnailList = container.querySelector('[data-thumbnail-list]');
    
    this.init();
  }
  
  init() {
    this.bindEvents();
  }
  
  bindEvents() {
    // Thumbnail clicks
    if (this.thumbnailList) {
      this.thumbnailList.addEventListener('click', (e) => {
        const thumbnail = e.target.closest('[data-thumbnail]');
        if (thumbnail) {
          e.preventDefault();
          this.selectMedia(thumbnail.dataset.thumbnail);
        }
      });
    }
    
    // Variant change - update media
    if (window.theme && window.theme.on) {
      window.theme.on(window.theme.events.PRODUCT_VARIANT_CHANGED, (data) => {
        if (data.variant.featured_media) {
          this.selectMedia(data.variant.featured_media.id);
        }
      });
    }
  }
  
  selectMedia(mediaId) {
    if (!this.mediaGallery) return;
    
    const media = this.mediaGallery.querySelector(`[data-media-id="${mediaId}"]`);
    if (media) {
      // Hide all media
      this.mediaGallery.querySelectorAll('[data-media-id]').forEach(m => {
        m.style.display = 'none';
      });
      
      // Show selected media
      media.style.display = 'block';
      
      // Update active thumbnail
      if (this.thumbnailList) {
        this.thumbnailList.querySelectorAll('[data-thumbnail]').forEach(t => {
          t.classList.remove('thumbnail--active');
        });
        const thumbnail = this.thumbnailList.querySelector(`[data-thumbnail="${mediaId}"]`);
        if (thumbnail) {
          thumbnail.classList.add('thumbnail--active');
        }
      }
    }
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize product forms
  document.querySelectorAll('form[action="/cart/add"]').forEach(form => {
    new ProductForm(form);
  });
  
  // Initialize product info
  document.querySelectorAll('[data-product-info]').forEach(container => {
    new ProductInfo(container);
  });
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ProductForm,
    ProductInfo
  };
}
