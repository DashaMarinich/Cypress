describe('login spec', () => {
  it('Positive login', () => {
    cy.visit('/')
    cy.login("test@test.com", "test");
    cy.contains('Добро пожаловать test@test.com').should('be.visible');
  })

  it('Negative login', () => {
    cy.visit('/')
    cy.contains('Log in').click();
    cy.get('#mail').type(' ');
    cy.get('#pass').type('test');
    cy.contains('Submit').click();
    cy.get('#mail').then($el =>$el[0].checkValidity()).should('be.false');
  })

  it('Empty password', () => {
    cy.visit('/')
    cy.contains('Log in').click();
    cy.get('#mail').type('test@test.com');
    cy.contains('Submit').click();
    cy.get('#pass').then($el =>$el[0].checkValidity()).should('be.false');
  })

})

describe('favorite', () => {
  it('add to favorite', () => {
    cy.visit('/')
    cy.login("test@test.com", "test");
    cy.contains('Add to favorite').click();
    cy.contains("Delete from favorite").should('be.visible');
  });

   it('delete to favorite', () => {
    cy.visit('/')
    cy.login("test@test.com", "test");
    cy.contains('Delete from favorite').click();
    cy.contains("Add to favorite").should('be.visible');
  });

  it('books in Favorite', () => {
    cy.visit('/')
    cy.login("test@test.com", "test");
    cy.contains('Favorite').click();
    cy.contains("Война миров").should('be.visible');
  });


  });