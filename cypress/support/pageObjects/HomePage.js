class HomePage {
  // Selectors
  get departureCitySelect() { return 'select[name="fromPort"]'; }
  get destinationCitySelect() { return 'select[name="toPort"]'; }
  get findFlightsButton() { return 'input[type="submit"]'; }

  /**
   * Select departure city from dropdown
   * @param {string} city - Departure city name
   */
  selectDepartureCity(city) {
    cy.get(this.departureCitySelect).select(city);
    cy.log(`Selected departure city: ${city}`);
  }

  /**
   * Select destination city from dropdown
   * @param {string} city - Destination city name
   */
  selectDestinationCity(city) {
    cy.get(this.destinationCitySelect).select(city);
    cy.log(`Selected destination city: ${city}`);
  }

  /**
   * Click Find Flights button
   */
  clickFindFlights() {
    cy.get(this.findFlightsButton).click();
    // Explicit wait for flights page to load
    cy.url().should('include', 'choose');
  }
}

module.exports = new HomePage();
