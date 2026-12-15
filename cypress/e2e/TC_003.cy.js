/// <reference types="cypress" />

describe ('To check if items can be added to cart via description pages', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()
        
    })
it('Shopping cart', ()=> {
    
    cy.get('#item_4_title_link').click()
   
    cy.wait(1000)
    cy.get('[data-test="add-to-cart-1"]').click() // For False Output
    cy.get('[data-test="add-to-cart"]').click()
    
})
})