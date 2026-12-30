/// <reference types="cypress" />

describe ('To Check out with valid last name', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
    
    })
it('Checkout buttons', ()=> {
    cy.wait(1000)


    cy.get('[data-test="shopping-cart-link"]').click()
   
    cy.wait(1000)
    cy.get('#checkout').click()
    cy.get('[placeholder="First Name"][type="text"]').type("secret")
    cy.get('[placeholder="Last Name"][type="text"]').type("sauce")
    cy.get("#continue").click()
    cy.get('.header_secondary_container').scrollIntoView()
    cy.get('[data-test="error"]').should('have.text', 'Error: Postal Code is required')
})
})