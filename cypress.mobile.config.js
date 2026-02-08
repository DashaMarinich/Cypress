const { defineConfig } = require('cypress')

module.exports = defineConfig({
    "retries": 2,
  defaultCommandTimeout: 50000,
  viewportWidth: 2532,
  viewportHeight: 1170,
  e2e: {
    "baseUrl": "http://localhost:3000/",
    defaultCommandTimeout: 10000,
  },
})