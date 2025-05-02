describe('Maintenances list - responsible', () => {
  beforeEach(() => {
    cy.login('responsible@example.com', 'kaas');
  });

  it('should show the maintenances', () => {
    cy.intercept(
      'GET',
      '/api/sites/1/maintenances*',
      { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();

    cy.get('[data-cy=maintenance]').should('have.length', 7);
    cy.get('[data-cy=maintenance_date]').eq(0).contains('28/03/2025');
  });
})

// describe('Maintenances list - technician', () => {
//   beforeEach(() => {
//     cy.login('technician@example.com', 'kaas');
//   });
// });