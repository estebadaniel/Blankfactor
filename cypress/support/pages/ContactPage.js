/**
 * ContactPage - Page Object Model
 * Represents the Contact/Get Started page
 * 
 * @author Daniel Ortiz - Senior QA Engineer
 */

class ContactPage {
  
  // Selectors
  get pageTitle() {
    return 'h1';
  }

  get contactForm() {
    return 'form, [class*="form"], [class*="contact"]';
  }

  // Actions
  printPageTitle() {
    cy.log('Printing page title...');
    
    cy.get(this.pageTitle, { timeout: 15000 })
      .first()
      .should('be.visible')
      .then($title => {
        const titleText = $title.text().trim();
        
        cy.log(`Page Title: ${titleText}`);
        console.log('\n' + '='.repeat(60));
        console.log('CONTACT PAGE TITLE:');
        console.log(titleText);
        console.log('='.repeat(60) + '\n');
        
        cy.task('log', `\nPage Title: ${titleText}\n`);
        
        // Assertions
        expect(titleText, 'Title should not be empty').to.not.be.empty;
        expect(titleText.length, 'Title should be > 3 chars').to.be.greaterThan(3);
      });
  }

  printPageURL() {
    cy.url({ timeout: 15000 }).then(url => {
      cy.log(`Current URL: ${url}`);
      console.log(`\nContact Page URL: ${url}\n`);
      cy.task('log', `\nContact Page URL: ${url}\n`);
    });
  }

  printDocumentTitle() {
    cy.title({ timeout: 10000 }).then(docTitle => {
      cy.log(`Document Title: ${docTitle}`);
      console.log(`Document Title: ${docTitle}\n`);
    });
  }

  // Assertions
  verifyOnContactPage() {
    cy.log('Verifying contact page...');
    cy.url({ timeout: 15000 }).should('satisfy', (url) => {
      const urlLower = url.toLowerCase();
      return urlLower.includes('contact') || 
             urlLower.includes('get-started') || 
             urlLower.includes('start') ||
             urlLower.includes('form');
    });
  }

  verifyPageURLContains(text) {
    cy.url({ timeout: 15000 }).should('include', text.toLowerCase());
  }

  verifyPageTitleVisible() {
    cy.get(this.pageTitle, { timeout: 15000 }).should('be.visible');
  }

  verifyPageTitleNotEmpty() {
    cy.get(this.pageTitle, { timeout: 15000 }).invoke('text').should('not.be.empty');
  }
}

module.exports = new ContactPage();
