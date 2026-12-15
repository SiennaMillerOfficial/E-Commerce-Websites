/// <reference types="cypress" />

describe ('Verify order can be cancelled', ()=> {
        
    beforeEach('Login form', ()=> {
    
        cy.login()

        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
        cy.wait(1000)

    //cy.get('.shopping_cart_link').click()
   
    cy.get('#shopping_cart_container').click()

    cy.wait(1000)
    cy.get('#checkout').click()
    cy.get('[placeholder="First Name"][type="text"]').type("secret")
    cy.get('[placeholder="Last Name"][type="text"]').type("sauce")
    cy.get('[placeholder="Zip/Postal Code"][type="text"]').type("54810")
    cy.get("#continue").click()
    
    
        
    })
it('order', ()=> {
    cy.wait(1000)

   
    cy.wait(500)
    cy.get('#cancel').click()
    

})
})