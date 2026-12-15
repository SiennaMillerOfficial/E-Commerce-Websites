/// <reference types="cypress" />

describe ('To check checkout button is functional', ()=> {
        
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
    cy.get('.header_secondary_container').scrollIntoView()
})
})