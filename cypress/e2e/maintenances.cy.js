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

  it('should show all maintenances containing "haas" in machinename', () => {
    cy.intercept(
      'GET',
      '/api/sites/1/maintenances*',
      { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/sites/1/maintenances?filterLatest=false&filterString=haas&status=&page=1&amount=10',
      { fixture: 'maintenances_filter_search.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();

    cy.get('[data-cy=maintenance_search_input]').clear();
    cy.get('[data-cy=maintenance_search_input]').type('haas');

    cy.wait('@getFilteredMaintenances');

    cy.get('[data-cy=maintenance]').should('have.length', 3);
  });

  it('should show all maintenances with status "in progress"', () => {
    cy.intercept(
      'GET',
      '/api/sites/1/maintenances*',
      { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/sites/1/maintenances?filterLatest=false&filterString=&status=IN_PROGRESS&page=1&amount=10',
      { fixture: 'maintenances_filter_status.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('[data-cy=maintenance_status_input]').select('IN_PROGRESS');
    cy.wait('@getFilteredMaintenances');
    cy.get('[data-cy=maintenance]').should('have.length', 1);
  });

  it('should show all latest maintenances of each machine', () => {
    cy.intercept(
      'GET',
      '/api/sites/1/maintenances*',
      { fixture: 'maintenances.json' }
    ).as('getMaintenances');

    cy.intercept(
        'GET',
        '/api/sites/1/maintenances?filterLatest=true&filterString=&status=&page=1&amount=10',
      { fixture: 'maintenances_filter_machine.json' }
    ).as('getFilteredMaintenances');

    cy.visit('http://localhost:5173/sites/1?page=1&amount=10');
    cy.wait('@getMaintenances');

    cy.get('[data-cy=maintenance_tab]').click();
    cy.get('[data-cy=maintenance_checkbox]').click({ force: true });
    cy.wait('@getFilteredMaintenances');
    cy.get('[data-cy=maintenance]').should('have.length', 3);
  });
})

// describe('Maintenances list - technician', () => {
//   beforeEach(() => {
//     cy.login('technician@example.com', 'kaas');
//   });
// });