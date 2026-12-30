/// <reference types="cypress" />

describe ('To check if empty checkout form is submitted', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
   
        
    })
it('Checkout buttons', ()=> {
    cy.wait(500)

   
   
    cy.get('#shopping_cart_container').click()

    cy.wait(500)
    cy.get('#checkout').click()
   
    cy.get("#continue").click()
    cy.get('.header_secondary_container').scrollIntoView()
    cy.get('[data-test="error"]').should('have.text', 'Error: First Name is required')
})
})