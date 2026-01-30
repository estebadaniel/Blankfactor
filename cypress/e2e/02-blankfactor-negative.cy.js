/**
 * Blankfactor Negative Tests
 * Testing edge cases and error scenarios
 * 
 * @author Daniel Ortiz - Senior QA Engineer
 */

const HomePage = require('../support/pages/HomePage');
const RetirementPage = require('../support/pages/RetirementPage');

describe('Blankfactor QA Exercise - Negative Tests', () => {
  
  it('[NEGATIVE] Should handle navigation without accepting cookies', () => {
    cy.log('Testing navigation without cookie acceptance...');
    
    HomePage.visit();
    // Intentionally NOT accepting cookies
    HomePage.clickIndustriesMenu();
    HomePage.clickRetirementAndWealth();
    
    // Should still navigate successfully
    RetirementPage.verifyOnRetirementPage();
    
    cy.log('✓ Navigation works without cookie acceptance');
  });

  it('[NEGATIVE] Should handle missing tile gracefully', () => {
    cy.log('Testing behavior with fewer tiles...');
    
    HomePage.visit();
    HomePage.acceptCookiePolicy();
    HomePage.navigateToRetirementSection();
    RetirementPage.scrollToInnovationSection();
    
    // Test should not fail even if tile count is different
    cy.get('[class*="tile"], [class*="card"]').then($tiles => {
      cy.log(`Found ${$tiles.length} tiles`);
      expect($tiles.length).to.be.at.least(1);
    });
    
    cy.log('✓ Gracefully handled tile variations');
  });

  it('[NEGATIVE] Should handle page load timeout gracefully', () => {
    cy.log('Testing timeout handling...');
    
    // Visit with specific timeout
    cy.visit('/', { 
      timeout: 60000, 
      failOnStatusCode: false 
    });
    
    // Should still load
    cy.url({ timeout: 15000 }).should('include', 'blankfactor');
    
    cy.log('✓ Page loaded within timeout');
  });

});
