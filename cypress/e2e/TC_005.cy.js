/// <reference types="cypress" />

describe ('To check if items can be removed from cart via description pages', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()
        cy.get('#add-to-cart-sauce-labs-backpack').click()
        
    })
it('Shopping cart', ()=> {
    
    cy.get('#item_4_title_link').click()
   // cy.get ('#add-to-cart-sauce-labs-bike-light').click()
    cy.wait(1000)
    
    cy.get('[data-test="remove"]').click()
    
})
})