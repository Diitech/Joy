// Joy Theme - Pub/Sub Pattern for Event Communication

window.theme = window.theme || {};

class PubSub {
  constructor() {
    this.events = {};
  }
  
  subscribe(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
    
    // Return unsubscribe function
    return () => {
      this.events[event] = this.events[event].filter(cb => cb !== callback);
    };
  }
  
  publish(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event handler for ${event}:`, error);
        }
      });
    }
  }
  
  once(event, callback) {
    const unsubscribe = this.subscribe(event, (data) => {
      callback(data);
      unsubscribe();
    });
  }
}

// Create global pubsub instance
window.theme.pubsub = new PubSub();

// Convenience methods
window.theme.on = (event, callback) => window.theme.pubsub.subscribe(event, callback);
window.theme.emit = (event, data) => window.theme.pubsub.publish(event, data);
window.theme.once = (event, callback) => window.theme.pubsub.once(event, callback);

// Predefined events
window.theme.events = {
  CART_UPDATED: 'cart:updated',
  CART_ITEM_ADDED: 'cart:item:added',
  CART_ITEM_REMOVED: 'cart:item:removed',
  CART_ITEM_CHANGED: 'cart:item:changed',
  PRODUCT_VARIANT_CHANGED: 'product:variant:changed',
  QUICK_VIEW_OPENED: 'quickview:opened',
  QUICK_VIEW_CLOSED: 'quickview:closed',
  SEARCH_RESULTS: 'search:results',
  FILTER_APPLIED: 'filter:applied',
  INFINITE_SCROLL_LOADED: 'infinitescroll:loaded',
  COUNTDOWN_FINISHED: 'countdown:finished',
  POPUP_OPENED: 'popup:opened',
  POPUP_CLOSED: 'popup:closed',
  AGE_VERIFIED: 'age:verified',
  SCROLL_ANIMATION: 'scroll:animation'
};
