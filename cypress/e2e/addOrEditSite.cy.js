describe('Add or edit site', () => {

  beforeEach(() => {
    cy.login('responsible@example.com', 'kaas');
    cy.url().should('include', '/sites'); 
    cy.get('h1').should('exist');
    cy.visit('http://localhost:5173/sites');
  });

  it('should go back', () => {
    cy.get('[data-cy=site_edit_btn]').eq(0).click();
    cy.get('[data-cy=cancel_edit]').click();
    cy.url().should('include', '/sites');
  });

  /*
  it('should edit a site', () => {
    cy.get('[data-cy=site_edit_btn]').eq(0).click();
    cy.get('[data-cy=name_input]').clear();
    cy.get('[data-cy=name_input]').type('new name');
    cy.get('[data-cy=confirm_site]').click();
    cy.get('[data-cy=site_name]').eq(0).contains('new name');
  });*/
});