/// <reference types="cypress" />

describe ('To check if cart with items can be accessed', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
   
        
    })
it('Shopping cart', ()=> {
    cy.wait(1000)
    // For False output
    cy.get('.shopping_cart_link').click()
   
    cy.get('#shopping_cart_container').click()
})
})