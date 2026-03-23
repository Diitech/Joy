// Joy Theme - Constants

window.theme = window.theme || {};

window.theme.constants = {
  // Cart
  CART_ADD_URL: '/cart/add.js',
  CART_CHANGE_URL: '/cart/change.js',
  CART_UPDATE_URL: '/cart/update.js',
  CART_URL: '/cart.js',
  
  // Search
  PREDICTIVE_SEARCH_URL: '/search/suggest',
  
  // Routes (will be overridden by theme.liquid)
  routes: {
    cart_add_url: '/cart/add',
    cart_change_url: '/cart/change',
    cart_update_url: '/cart/update',
    cart_url: '/cart',
    predictive_search_url: '/search/suggest'
  },
  
  // Strings (will be overridden by theme.liquid)
  strings: {
    addToCart: 'Add to cart',
    soldOut: 'Sold out',
    unavailable: 'Unavailable',
    unavailable_with_option: '[value] is unavailable'
  },
  
  // Money format (will be overridden by theme.liquid)
  moneyFormat: '${{amount}}',
  currency: 'USD',
  
  // Settings
  settings: {
    cartType: 'drawer',
    enablePredictiveSearch: true,
    enableQuickView: true,
    enableInfiniteScroll: true,
    enableScrollAnimations: true,
    enableStickyHeader: true,
    enableBackToTop: true,
    enableAgeVerifier: false,
    enablePromoPopup: true
  }
};

// Merge with existing theme object
Object.assign(window.theme, window.theme.constants);
