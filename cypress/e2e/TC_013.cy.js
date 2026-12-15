/// <reference types="cypress" />

describe ('To Check out with invalid first name', ()=> {
        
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
    cy.get('[placeholder="First Name"][type="text"]').type("!@#$%6")
    cy.get('[placeholder="Last Name"][type="text"]').type("sauce")
    cy.get('[placeholder="Zip/Postal Code"][type="text"]').type("54810")
    cy.get('.header_secondary_container').scrollIntoView()
    cy.get("#continue").click()
    
})
})