/// <reference types="cypress" />

describe ('To Check out with valid first name', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
    
        
    })
it('Checkout buttons', ()=> {
    cy.wait(1000)

   
    cy.get('#shopping_cart_container').click()

    cy.wait(1000)
    cy.get('#checkout').click()
    cy.get('[placeholder="First Name"][type="text"]').type("secret_sauce")
    cy.get("#continue").click()
    cy.get('.header_secondary_container').scrollIntoView()
    cy.get('[data-test="error"]').should('have.text', 'Error: Last Name is required')
})
})