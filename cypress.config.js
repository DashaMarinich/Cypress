const { defineConfig } = require("cypress");

module.exports = defineConfig({
   "retries": 2,
  defaultCommandTimeout: 50000,
  viewportWidth: 1920,
  viewportHeight: 1200,
  e2e: {
    "baseUrl": "http://localhost:3000/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
