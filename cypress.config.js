const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.saucedemo.com",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    screenshotOnRunFailure: true,  
    video: true,               
    videosFolder: "cypress/videos",
    screenshotsFolder: "cypress/screenshots"
  }, 
   "chromeWebSecurity" : false
});
