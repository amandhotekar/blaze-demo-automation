const faker = require('faker');

class PurchasePage {
  // Form field selectors
  get nameField() { return '#inputName'; }
  get addressField() { return '#address'; }
  get cityField() { return '#city'; }
  get stateField() { return '#state'; }
  get zipCodeField() { return '#zipCode'; }
  get cardTypeSelect() { return '#cardType'; }
  get cardNumberField() { return '#creditCardNumber'; }
  get cardMonthField() { return '#creditCardMonth'; }
  get cardYearField() { return '#creditCardYear'; }
  get cardNameField() { return '#nameOnCard'; }
  get submitButton() { return 'input[type="submit"]'; }

  /**
   * Generate and fill purchase form with random dummy data
   */
  fillPurchaseFormWithRandomData() {
    const randomName = faker.name.findName();
    const randomAddress = faker.address.streetAddress();
    const randomCity = faker.address.city();
    const randomState = faker.address.state();
    const randomZip = faker.address.zipCode('#####');
    const randomCardNumber = faker.finance.creditCardNumber('visa');
    const randomCardName = faker.name.findName();

    cy.log(`Filling form with random data for: ${randomName}`);

    cy.get(this.nameField).type(randomName);
    cy.get(this.addressField).type(randomAddress);
    cy.get(this.cityField).type(randomCity);
    cy.get(this.stateField).type(randomState);
    cy.get(this.zipCodeField).type(randomZip);
    cy.get(this.cardTypeSelect).select('Visa');
    cy.get(this.cardNumberField).type(randomCardNumber);
    cy.get(this.cardMonthField).type('12');
    cy.get(this.cardYearField).type('2025');
    cy.get(this.cardNameField).type(randomCardName);

    cy.get(this.submitButton).click();
    cy.url().should('include', 'confirmation');
  }

  /**
   * Validate purchase confirmation
   * @returns {Promise<{status: string, price: number}>} - Purchase details
   */
  validatePurchaseConfirmation() {
    return cy.get('body').then($body => {
      const pageText = $body.text();
      const statusMatch = pageText.match(/Status:\s*(\w+)/i);
      const priceMatch = pageText.match(/Amount:\s*\$?([\d,]+\.?\d*)/i);
      if (!statusMatch || !priceMatch) {
        throw new Error('Could not extract status or price from confirmation page');
      }
      const status = statusMatch[1];
      const price = parseFloat(priceMatch[1].replace(/,/g, ''));
      cy.log(`Purchase Status: ${status}, Price: $${price}`);
      return { status, price };
    });
  }
}

module.exports = new PurchasePage();
