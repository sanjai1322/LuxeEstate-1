/* 
   ==========================================================================
   UTILS JS
   - Helpful utility functions
   - DOM helpers
   - Formatting utilities
   ========================================================================== 
*/

/**
 * Select an element from the DOM
 * @param {string} selector - CSS Selector
 * @param {boolean} all - Select all elements
 * @returns {Element|NodeList}
 */
const $ = (selector, all = false) => {
    return all ? document.querySelectorAll(selector) : document.querySelector(selector);
};

/**
 * Delay function (useful for async/await sequences)
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise}
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Format currency to USD
 * @param {number} amount
 * @returns {string}
 */
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};
