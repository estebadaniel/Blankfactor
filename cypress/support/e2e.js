// Import commands
import './commands';
import 'cypress-mochawesome-reporter/register';

// Handle uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false to prevent Cypress from failing the test
  console.log('Uncaught exception:', err.message);
  return false;
});

// Before each test
beforeEach(() => {
  // Set viewport
  cy.viewport(1920, 1080);
});

// After each test - take screenshot on failure
afterEach(function() {
  if (this.currentTest.state === 'failed') {
    const testName = this.currentTest.title.replace(/\s+/g, '_');
    cy.screenshot(`failed-${testName}`);
  }
});
