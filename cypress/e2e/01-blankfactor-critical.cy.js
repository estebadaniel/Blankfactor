/**
 * Blankfactor Main Test - CRITICAL
 * Uses Page Object Model for maintainability and scalability
 * 
 * @author Daniel Ortiz - Senior QA Engineer
 */

const HomePage = require('../support/pages/HomePage');
const RetirementPage = require('../support/pages/RetirementPage');
const ContactPage = require('../support/pages/ContactPage');

describe('Blankfactor QA Exercise - Complete Flow (CRITICAL)', () => {
  
  before(() => {
    cy.log('='.repeat(60));
    cy.log('STARTING CRITICAL TEST: Complete User Journey');
    cy.log('='.repeat(60));
  });

  it('[CRITICAL] Should complete the full exercise from homepage to contact page', () => {
    
    // ==========================================
    // STEP 1: Navigate to homepage
    // ==========================================
    cy.log('═══ STEP 1: Navigating to Blankfactor homepage ═══');
    HomePage.visit();
    HomePage.verifyHomepageLoaded();
    cy.log('✓ Homepage loaded successfully');
    
    // ==========================================
    // STEP 2: Accept cookie policy
    // ==========================================
    cy.log('═══ STEP 2: Accepting cookie policy ═══');
    HomePage.acceptCookiePolicy();
    cy.log('✓ Cookie policy handled');
    
    // ==========================================
    // STEP 3: Navigate to Industries menu
    // ==========================================
    cy.log('═══ STEP 3: Navigating to Industries menu ═══');
    HomePage.clickIndustriesMenu();
    cy.log('✓ Industries menu clicked');
    
    // ==========================================
    // STEP 4: Click Retirement and Wealth
    // ==========================================
    cy.log('═══ STEP 4: Opening Retirement and Wealth section ═══');
    HomePage.clickRetirementAndWealth();
    RetirementPage.verifyOnRetirementPage();
    cy.log('✓ Retirement page loaded');
    
    // ==========================================
    // STEP 5: Scroll to innovation section
    // ==========================================
    cy.log('═══ STEP 5: Scrolling to innovation section ═══');
    RetirementPage.scrollToInnovationSection();
    cy.log('✓ Innovation section in view');
    
    // ==========================================
    // STEP 6: Hover over 3rd tile
    // ==========================================
    cy.log('═══ STEP 6: Hovering over 3rd tile (AI & Machine Learning) ═══');
    RetirementPage.hoverOver3rdTile();
    cy.log('✓ 3rd tile hovered');
    
    // ==========================================
    // STEP 7: Extract and copy text from 3rd tile
    // ==========================================
    cy.log('═══ STEP 7: Extracting text from 3rd tile ═══');
    RetirementPage.copyTextFrom3rdTile();
    cy.log('✓ Text extracted and validated');
    
    // ==========================================
    // STEP 8: Scroll to bottom
    // ==========================================
    cy.log('═══ STEP 8: Scrolling to bottom of page ═══');
    RetirementPage.scrollToBottom();
    cy.log('✓ Scrolled to bottom');
    
    // ==========================================
    // STEP 9: Click "Let's get started"
    // ==========================================
    cy.log('═══ STEP 9: Clicking "Let\'s get started" button ═══');
    RetirementPage.clickLetsGetStartedButton();
    cy.log('✓ CTA button clicked');
    
    // ==========================================
    // STEP 10: Verify contact page
    // ==========================================
    cy.log('═══ STEP 10: Verifying contact page ═══');
    ContactPage.verifyOnContactPage();
    cy.log('✓ Contact page loaded');
    
    // ==========================================
    // STEP 11: Print page title and URL
    // ==========================================
    cy.log('═══ STEP 11: Printing page title and URL ═══');
    ContactPage.printPageURL();
    ContactPage.printPageTitle();
    ContactPage.printDocumentTitle();
    cy.log('✓ Page information printed');
    
    // ==========================================
    // FINAL VALIDATION
    // ==========================================
    cy.log('═'.repeat(60));
    cy.log('✅ ALL STEPS COMPLETED SUCCESSFULLY!');
    cy.log('═'.repeat(60));
    
    cy.task('log', '\n' + '═'.repeat(60));
    cy.task('log', '✅ CRITICAL TEST PASSED - ALL REQUIREMENTS MET');
    cy.task('log', '═'.repeat(60) + '\n');
  });

});
