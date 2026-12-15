/// <reference types="cypress" />

describe ('to remove items from a cart at time of checkout', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
 
        
    })
it('Shopping cart', ()=> {
    cy.wait(1000)

    //cy.get('.shopping_cart_link').click()
   
    cy.get('#shopping_cart_container').click()

    cy.wait(4000)
    cy.get('#remove-sauce-labs-backpack').click()
})
})