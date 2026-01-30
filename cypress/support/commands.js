/**
 * Custom Cypress Commands
 * Reusable commands for common operations
 * 
 * @author Daniel Ortiz - Senior QA Engineer
 */

// Wait for page to be fully loaded
Cypress.Commands.add('waitForPageLoad', (timeout = 30000) => {
  cy.window({ timeout }).should('have.property', 'document');
  cy.document({ timeout }).should('have.property', 'readyState', 'complete');
});

// Accept cookies with multiple strategies
Cypress.Commands.add('acceptCookies', () => {
  cy.get('body', { timeout: 10000 }).then($body => {
    const selectors = [
      'button:contains("Accept")',
      'button:contains("Aceptar")',
      '[class*="cookie"] button',
      '[id*="cookie"] button',
      'button[class*="accept"]',
    ];
    
    for (let selector of selectors) {
      if ($body.find(selector).length > 0) {
        cy.get(selector, { timeout: 5000 }).first().click({ force: true });
        break;
      }
    }
  });
});

// Hover over element
Cypress.Commands.add('hoverElement', (selector) => {
  cy.get(selector).trigger('mouseenter', { force: true });
  cy.get(selector).trigger('mouseover', { force: true });
});

// Check if element is in viewport
Cypress.Commands.add('isInViewport', (selector) => {
  cy.get(selector).then($el => {
    const bottom = Cypress.$(cy.state('window')).height();
    const rect = $el[0].getBoundingClientRect();
    
    expect(rect.top).to.be.lessThan(bottom);
    expect(rect.bottom).to.be.greaterThan(0);
  });
});

// Get text and log to console
Cypress.Commands.add('getTextAndLog', (selector, label = 'Text') => {
  cy.get(selector).invoke('text').then(text => {
    const trimmedText = text.trim();
    cy.log(`${label}: ${trimmedText}`);
    cy.task('log', `${label}: ${trimmedText}`);
    return trimmedText;
  });
});

// Safe click with retries
Cypress.Commands.add('safeClick', (selector, options = {}) => {
  cy.get(selector, options).should('be.visible').click({ force: true });
});

// Take screenshot with custom name
Cypress.Commands.add('screenshotWithName', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  cy.screenshot(`${name}-${timestamp}`);
});

// Measure page load time
Cypress.Commands.add('measurePageLoad', () => {
  cy.window().then(win => {
    const perfData = win.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    cy.log(`Page load time: ${pageLoadTime}ms`);
    cy.task('log', `Page load time: ${pageLoadTime}ms`);
    return pageLoadTime;
  });
});

// Test responsive breakpoints
Cypress.Commands.add('testResponsive', (sizes = ['iphone-6', 'ipad-2', [1920, 1080]]) => {
  sizes.forEach(size => {
    if (typeof size === 'string') {
      cy.viewport(size);
    } else {
      cy.viewport(size[0], size[1]);
    }
    cy.wait(500);
  });
});

// Wait for animations to complete
Cypress.Commands.add('waitForAnimations', (duration = 1000) => {
  cy.wait(duration);
});

// Verify element contains keywords
Cypress.Commands.add('verifyContainsKeywords', (selector, keywords) => {
  cy.get(selector).invoke('text').then(text => {
    const textLower = text.toLowerCase();
    const hasKeyword = keywords.some(keyword => textLower.includes(keyword.toLowerCase()));
    expect(hasKeyword, `Text should contain one of: ${keywords.join(', ')}`).to.be.true;
  });
});

// Navigate and verify URL
Cypress.Commands.add('navigateAndVerify', (path, urlPattern) => {
  cy.visit(path);
  cy.url().should('match', urlPattern);
});

// Clear and type with verification
Cypress.Commands.add('clearAndType', (selector, text) => {
  cy.get(selector).clear().type(text).should('have.value', text);
});

// Get element count
Cypress.Commands.add('getCount', (selector) => {
  return cy.get(selector).its('length');
});
