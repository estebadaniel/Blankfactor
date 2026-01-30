/**
 * RetirementPage - Page Object Model
 * Represents the Retirement and Wealth section page
 * 
 * @author Daniel Ortiz - Senior QA Engineer
 */

class RetirementPage {
  
  constructor() {
    this.extractedText = '';
  }

  // Selectors
  get innovationHeading() {
    return 'h2:contains("innovation"), h1:contains("innovation")';
  }

  get tiles() {
    return '[class*="tile"], [class*="card"], [class*="feature"], [class*="service"]';
  }

  get letsGetStartedButton() {
    return 'a:contains("Let\'s get started"), button:contains("Let\'s get started"), a:contains("Get started"), [href*="contact"]';
  }

  // Actions
  scrollToInnovationSection() {
    cy.log('Scrolling to innovation section...');
    cy.wait(2000);
    
    cy.get('body', { timeout: 10000 }).then($body => {
      if ($body.find('h2:contains("innovation")').length > 0) {
        cy.contains('h2', /innovation/i, { timeout: 10000 })
          .scrollIntoView({ duration: 1000, offset: { top: -100 } });
      } else {
        cy.scrollTo('0%', '50%', { duration: 1500 });
      }
    });
    
    cy.wait(1500);
  }

  hoverOver3rdTile() {
    cy.log('Hovering over 3rd tile...');
    
    cy.get(this.tiles, { timeout: 10000 }).then($tiles => {
      if ($tiles.length >= 3) {
        const thirdTile = $tiles.eq(2);
        cy.wrap(thirdTile).scrollIntoView();
        cy.wait(500);
        cy.wrap(thirdTile)
          .trigger('mouseenter', { force: true })
          .trigger('mouseover', { force: true });
        cy.log(`✓ Hovered over 3rd tile (found ${$tiles.length} tiles)`);
      } else {
        cy.log(`⚠ Warning: Only found ${$tiles.length} tiles`);
      }
    });
    
    cy.wait(1000);
  }

  copyTextFrom3rdTile() {
    cy.log('Extracting text from 3rd tile...');
    
    cy.get(this.tiles, { timeout: 10000 }).eq(2).then($tile => {
      const text = $tile.text().trim();
      
      cy.log(`Extracted: ${text.substring(0, 50)}...`);
      console.log('\n' + '='.repeat(60));
      console.log('AI & MACHINE LEARNING TILE TEXT:');
      console.log(text);
      console.log('='.repeat(60) + '\n');
      
      // Validations inline
      expect(text, 'Text should not be empty').to.not.be.empty;
      expect(text.length, 'Text should be > 10 chars').to.be.greaterThan(10);
      cy.log('✓ Text validated successfully');
      
      // Copy to clipboard
      cy.window().then(win => {
        if (win.navigator.clipboard) {
          win.navigator.clipboard.writeText(text);
          cy.log('✓ Text copied to clipboard');
        }
      });
      
      // Log to Node console
      cy.task('log', `\n3rd Tile Text: ${text}\n`);
    });
  }

  extractTextFrom3rdTile() {
    cy.get(this.tiles, { timeout: 10000 }).eq(2).then($tile => {
      this.extractedText = $tile.text().trim();
    });
  }

  scrollToBottom() {
    cy.log('Scrolling to bottom...');
    cy.scrollTo('bottom', { duration: 2000, easing: 'linear' });
    cy.wait(1500);
  }

  clickLetsGetStartedButton() {
    cy.log('Clicking Let\'s get started button...');
    
    cy.get('body', { timeout: 10000 }).then($body => {
      const selectors = [
        'a:contains("Let\'s get started")',
        'button:contains("Let\'s get started")',
        'a:contains("Get started")',
        'a:contains("Contact")',
        '[href*="contact"]',
      ];
      
      for (let selector of selectors) {
        if ($body.find(selector).length > 0) {
          cy.get(selector, { timeout: 10000 })
            .last()
            .scrollIntoView()
            .click({ force: true });
          cy.log(`✓ Clicked CTA using: ${selector}`);
          break;
        }
      }
    });
    
    cy.wait(3000);
  }

  // Assertions
  verifyOnRetirementPage() {
    cy.url({ timeout: 15000 }).should('satisfy', (url) => {
      const urlLower = url.toLowerCase();
      return urlLower.includes('retirement') || urlLower.includes('wealth');
    });
  }

  verifyExtractedTextNotEmpty() {
    expect(this.extractedText, 'Text should not be empty').to.not.be.empty;
  }

  verifyExtractedTextLength(minLength) {
    expect(this.extractedText.length, `Text should be > ${minLength} chars`)
      .to.be.greaterThan(minLength);
  }

  verifyExtractedTextNoHTML() {
    expect(this.extractedText, 'Text should not contain HTML tags')
      .to.not.match(/<[^>]*>/);
  }

  verifyExtractedTextHasKeywords(keywords) {
    const textLower = this.extractedText.toLowerCase();
    const hasKeyword = keywords.some(keyword => textLower.includes(keyword.toLowerCase()));
    expect(hasKeyword, `Text should contain one of: ${keywords.join(', ')}`).to.be.true;
  }

  verifyTileCount(minCount) {
    cy.get(this.tiles, { timeout: 10000 })
      .should('have.length.at.least', minCount)
      .then($tiles => {
        cy.log(`✓ Found ${$tiles.length} tiles (minimum ${minCount} required)`);
      });
  }
}

module.exports = new RetirementPage();
