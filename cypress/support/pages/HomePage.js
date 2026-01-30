/**
 * HomePage - Page Object Model
 * Represents the Blankfactor homepage with all its elements and actions
 * 
 * @author Daniel Ortiz - Senior QA Engineer
 */

class HomePage {
  
  // Constructor
  constructor() {
    this.url = '/';
  }

  // Selectors
  get cookieAcceptButton() {
    return 'button:contains("Accept"), button:contains("Aceptar"), [class*="accept"]';
  }

  get industriesMenu() {
    return 'a:contains("Industries"), [href*="industries"]';
  }

  get retirementLink() {
    return 'a:contains("Retirement"), a:contains("Wealth"), [href*="retirement"]';
  }

  get mainNav() {
    return 'nav, header, [role="navigation"]';
  }

  // Actions
  visit() {
    cy.visit(this.url, {
      failOnStatusCode: false,
      timeout: 60000,
      retryOnNetworkFailure: true,
    });
    cy.wait(2000);
    cy.url({ timeout: 15000 }).should('include', 'blankfactor');
  }

  acceptCookiePolicy() {
    cy.log('Accepting cookie policy...');
    cy.wait(2000);
    
    cy.get('body', { timeout: 10000 }).then($body => {
      const strategies = [
        () => $body.find('button:contains("Accept")').length > 0 && 
              cy.contains('button', /accept|aceptar/i, { timeout: 5000 }).first().click({ force: true }),
        () => $body.find('[class*="cookie"] button').length > 0 && 
              cy.get('[class*="cookie"]', { timeout: 5000 }).find('button').first().click({ force: true }),
        () => $body.find('[id*="cookie"] button').length > 0 && 
              cy.get('[id*="cookie"]', { timeout: 5000 }).find('button').first().click({ force: true }),
      ];
      
      for (let strategy of strategies) {
        try {
          if (strategy()) {
            cy.log('✓ Cookie policy accepted');
            break;
          }
        } catch (e) {
          continue;
        }
      }
    });
    
    cy.wait(1000);
  }

  clickIndustriesMenu() {
    cy.log('Clicking Industries menu...');
    cy.get(this.mainNav, { timeout: 15000 }).should('be.visible');
    
    cy.get('body', { timeout: 10000 }).then($body => {
      if ($body.find('a:contains("Industries")').length > 0) {
        cy.contains('a', 'Industries', { timeout: 10000 }).first().click({ force: true });
      } else if ($body.find('[href*="industries"]').length > 0) {
        cy.get('[href*="industries"]', { timeout: 10000 }).first().click({ force: true });
      }
    });
    
    cy.wait(1500);
  }

  clickRetirementAndWealth() {
    cy.log('Clicking Retirement and Wealth...');
    
    cy.get('body', { timeout: 10000 }).then($body => {
      if ($body.find('a:contains("Retirement")').length > 0) {
        cy.contains('a', /Retirement/i, { timeout: 10000 }).first().click({ force: true });
      } else if ($body.find('[href*="retirement"]').length > 0) {
        cy.get('[href*="retirement"]', { timeout: 10000 }).first().click({ force: true });
      }
    });
    
    cy.wait(2000);
  }

  navigateToRetirementSection() {
    this.clickIndustriesMenu();
    this.clickRetirementAndWealth();
  }

  // Assertions
  verifyHomepageLoaded() {
    cy.url({ timeout: 15000 }).should('include', 'blankfactor');
    cy.get('body', { timeout: 15000 }).should('be.visible');
    cy.title({ timeout: 10000 }).should('not.be.empty');
  }
}

module.exports = new HomePage();
