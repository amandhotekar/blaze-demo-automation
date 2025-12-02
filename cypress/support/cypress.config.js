const { defineConfig } = require('cypress');
const webpackPreprocessor = require('@cypress/webpack-preprocessor');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://blazedemo.com/',
    specPattern: 'cypress/e2e/*.feature',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      const configExt = require('./cypress.config.js')(on, config);
      return configExt;
    },
    env: {
      cities: ['Boston', 'Paris', 'Berlin', 'Buenos Aires']
    }
  },
});
