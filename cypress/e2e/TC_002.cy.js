/// <reference types="cypress" />

describe ('To check if items can be added to cart', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()
        
    })
it('Shopping cart', ()=> {
    

    
   
    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get ('#add-to-cart-sauce-labs-bike-light').click()
    cy.wait(1000)
    cy.get('#shopping_cart_container').scrollIntoView()
    
})
})