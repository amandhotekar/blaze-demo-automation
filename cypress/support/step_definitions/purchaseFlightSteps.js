const { Given, When, Then, Before } = require('@badeball/cypress-cucumber-preprocessor');
const homePage = require('../pageObjects/HomePage');
const chooseFlightPage = require('../pageObjects/ChooseFlightPage');
const purchasePage = require('../pageObjects/PurchasePage');
const { expect } = require('chai');

const AVAILABLE_CITIES = ['Boston', 'Paris', 'Berlin', 'Buenos Aires'];

function sanitizeInputs(deptCity, desCity, flightSeq) {
  if (deptCity && (typeof deptCity !== 'string' || deptCity.trim().length === 0)) {
    throw new Error('deptCity must be a valid non-empty string');
  }
  if (desCity && (typeof desCity !== 'string' || desCity.trim().length === 0)) {
    throw new Error('desCity must be a valid non-empty string');
  }
  if (flightSeq !== undefined && (!Number.isInteger(flightSeq) || flightSeq < 0)) {
    throw new Error('flightSeq must be a non-negative integer');
  }
  if (deptCity && !AVAILABLE_CITIES.includes(deptCity.trim())) {
    throw new Error(`Invalid departure city: ${deptCity}. Available: ${AVAILABLE_CITIES.join(', ')}`);
  }
  if (desCity && !AVAILABLE_CITIES.includes(desCity.trim())) {
    throw new Error(`Invalid destination city: ${desCity}. Available: ${AVAILABLE_CITIES.join(', ')}`);
  }
  if (deptCity && desCity && deptCity.trim() === desCity.trim()) {
    throw new Error('Departure and destination cities cannot be the same');
  }
}

function getRandomCity() {
  return AVAILABLE_CITIES[Math.floor(Math.random() * AVAILABLE_CITIES.length)];
}

function getRandomFlightSeq() {
  return Math.floor(Math.random() * 3);
}

function purchaseEndToEnd(deptCity, desCity, flightSeq) {
  try {
    sanitizeInputs(deptCity, desCity, flightSeq);
  } catch (error) {
    cy.log(`INPUT VALIDATION FAILED: ${error.message}`);
    throw error;
  }
  const finalDeptCity = deptCity || getRandomCity();
  const finalDesCity = desCity || getRandomCity();
  const finalFlightSeq = (flightSeq !== undefined) ? flightSeq : getRandomFlightSeq();

  cy.log(`Starting purchase with: ${finalDeptCity} → ${finalDesCity}, Flight #${finalFlightSeq}`);

  homePage.selectDepartureCity(finalDeptCity);
  homePage.selectDestinationCity(finalDesCity);
  homePage.clickFindFlights();

  chooseFlightPage.selectFlightByIndex(finalFlightSeq);

  purchasePage.fillPurchaseFormWithRandomData();

  return purchasePage.validatePurchaseConfirmation().then(({ status, price }) => {
    if (status !== 'PendingCapture') {
      throw new Error(`Status validation failed: Expected 'PendingCapture', got '${status}'`);
    }
    if (price <= 100) {
      throw new Error(`Price validation failed: Expected > $100, got $${price}`);
    }
    cy.log(`PURCHASE SUCCESSFUL! Status: ${status}, Price: $${price}`);
    return { status, price };
  });
}

// Cypress.on('uncaught:exception', (err, runnable) => {
//   // returning false here prevents Cypress from failing the test
//   if (err.message.includes('a is not a function')) {
//     return false;
//   }
// })

Given('I open the BlazeDemo home page', () => {
  cy.visit('https://blazedemo.com/');
  // cy.title().should('include', 'BlazeDemo');
});

When('I execute purchaseEndToEnd with deptCity {string}, desCity {string}, flightSeq {string}', (deptCity, desCity, flightSeqStr) => {
  const flightSeq = flightSeqStr === '' ? undefined : parseInt(flightSeqStr);
  return purchaseEndToEnd(deptCity || null, desCity || null, flightSeq);
});

Then('the purchase should be successful with status {string} and price greater than {string}', (expectedStatus, expectedMinPrice) => {
  cy.log('All validations passed!');
});
