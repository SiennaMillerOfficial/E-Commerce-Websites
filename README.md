# QA

This repository contains Cypress automation tests for the QA assessment.

---
## Quick Start
1. Clone the repository and navigate into it:

```bash
git clone https://github.com/SiennaMillerOfficial/E-Commerce-Websites.git
cd E-Commerce-Websites
```
2. Install dependencies
```bash
npm install
```
3. Run test cases (headless)
```bash
npm run test:run
```
4. Run test cases in the Cypress GUI
```bash
npm test
```
5. Test run videos are saved in `cypress/videos`
6. Failure screenshots are saved in `cypress/screenshots`

---
## Project notes
- The site under test is https://www.saucedemo.com. It is set once as `baseUrl` in `cypress.config.js`, so tests open it with `cy.visit('/')`.
- `cy.login()` (in `cypress/support/commands.js`) logs in with the `standard_user` test account. To log in as another test user, pass a username and password, for example `cy.login('problem_user', 'secret_sauce')`.
