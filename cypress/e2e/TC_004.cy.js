/// <reference types="cypress" />

describe ('To check if items can be removed from cart', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
 
        
    })
it('Shopping cart', ()=> {
   

   
    cy.get('#shopping_cart_container').click()
    cy.wait(4000)
    cy.get('#remove-sauce-labs-backpack').click()
})
})