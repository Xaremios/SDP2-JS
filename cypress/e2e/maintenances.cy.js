describe('Maintenance detail', () => {
  beforeEach(() => {
    cy.login('responsible@example.com', 'kaas');
  });

  it('should show the maintenance details', () => {
    cy.intercept(
      'GET',
      '/api/maintenances/3',
      { fixture: 'one_maintenance.json' }
    ).as('getMaintenanceDetails');

    cy.visit('http://localhost:5173/maintenances/3');
    cy.wait('@getMaintenanceDetails');

    cy.get('[data-cy=maintenance_details]').should('exist');
    cy.get('[data-cy=maintenance_details_title]').contains('%%Onderhoud 3');
    cy.get('[data-cy=maintenance_details_date]').contains('28 maart 2025');
    cy.get('[data-cy=maintenance_details_starttime]').contains('11u00');
    cy.get('[data-cy=maintenance_details_endtime]').contains('13u00');
    cy.get('[data-cy=maintenance_details_techn]').contains('James Wilson');
    cy.get('[data-cy=maintenance_details_machine]').contains('MCH-000021');
    cy.get('[data-cy=maintenance_details_remark]').contains('Emergency repair after motor fault');
    cy.get('[data-cy=maintenance_details_reason]').contains('Emergency repair due to fault in motor');
  });
})