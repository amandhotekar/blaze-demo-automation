class ChooseFlightPage {
  // Selectors - flights are in table rows
  get flightRows() { return 'table tbody tr'; }

  /**
   * Select flight by row index (0-based)
   * @param {number} index - Flight sequence number (0,1,2...)
   */
  selectFlightByIndex(index) {
    // Wait for flight table to be visible
    cy.get(this.flightRows).should('have.length.greaterThan', 0);
    
    // Validate index is within available flights
    cy.get(this.flightRows).then($rows => {
      if (index >= $rows.length) {
        throw new Error(`Flight index ${index} is out of range. Only ${$rows.length} flights available.`);
      }
      
      // Click the radio button in the specified row
      cy.wrap($rows).eq(index).find('input[type="radio"]').click();
      cy.log(`Selected flight at index: ${index}`);
    });

    // Wait for purchase form to load
    cy.url().should('include', 'purchase');
  }
}

module.exports = new ChooseFlightPage();
